import Phaser from 'phaser';
import { COLORS } from '../data/gameData';
import { audioManager } from '../audio';

export const FONT_DISPLAY = '"Lilita One", sans-serif';
export const FONT_BODY = '"Varela Round", sans-serif';

export function fitCoverBackground(
  bg: Phaser.GameObjects.Image,
  width: number,
  height: number
): void {
  bg.setPosition(width / 2, height / 2);
  const scaleX = width / bg.width;
  const scaleY = height / bg.height;
  const scale = Math.max(scaleX, scaleY);
  bg.setScale(scale);
}

export function drawRoundedBox(
  g: Phaser.GameObjects.Graphics,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  fillColor: number,
  borderColor?: number,
  borderWidth = 4,
  fillAlpha = 1
): void {
  g.fillStyle(fillColor, fillAlpha);
  g.fillRoundedRect(x, y, w, h, radius);
  if (borderColor !== undefined && borderWidth > 0) {
    g.lineStyle(borderWidth, borderColor, 1);
    g.strokeRoundedRect(x, y, w, h, radius);
  }
}

export interface PillButtonOptions {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  fillColor?: number;
  shadowColor?: number;
  textColor?: string;
  fontSize?: number;
  fontFamily?: string;
  onClick: () => void;
}

export function createPillButton(
  scene: Phaser.Scene,
  opts: PillButtonOptions
): Phaser.GameObjects.Container {
  const {
    x,
    y,
    width,
    height,
    label,
    fillColor = COLORS.greenBtn,
    shadowColor = COLORS.greenBtnDark,
    textColor = '#ffffff',
    fontSize = 26,
    fontFamily = FONT_DISPLAY,
    onClick,
  } = opts;

  const container = scene.add.container(x, y);
  const radius = Math.min(height / 2, 26);

  const g = scene.add.graphics();
  // Bottom 3D lip shadow
  g.fillStyle(shadowColor, 1);
  g.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, radius);
  // Main pill body
  g.fillStyle(fillColor, 1);
  g.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
  // Glossy top highlight
  g.fillStyle(0xffffff, 0.25);
  g.fillRoundedRect(-width / 2 + 8, -height / 2 + 4, width - 16, height * 0.36, radius * 0.65);
  // Subtle crisp outline
  g.lineStyle(3, 0xffffff, 0.85);
  g.strokeRoundedRect(-width / 2, -height / 2, width, height, radius);

  const txt = scene.add
    .text(0, -1, label, {
      fontFamily,
      fontSize: `${fontSize}px`,
      color: textColor,
      stroke: '#2f1d0e',
      strokeThickness: 4,
      align: 'center',
    })
    .setOrigin(0.5);

  container.add([g, txt]);
  container.setSize(width, height + 6);
  container.setInteractive({ useHandCursor: true });

  let baseScale = 1;
  let isHovered = false;
  let isPressed = false;

  container.on('pointerover', () => {
    if (!isHovered && !isPressed) {
      baseScale = container.scaleX || 1;
    }
    isHovered = true;
    if (isPressed) return;
    scene.tweens.add({
      targets: container,
      scaleX: baseScale * 1.05,
      scaleY: baseScale * 1.05,
      duration: 110,
      ease: 'Back.Out',
    });
  });

  container.on('pointerout', () => {
    isHovered = false;
    if (isPressed) return;
    scene.tweens.add({
      targets: container,
      scaleX: baseScale,
      scaleY: baseScale,
      duration: 110,
      ease: 'Sine.Out',
    });
  });

  container.on('pointerdown', () => {
    if (isPressed) return;
    if (!isHovered) {
      baseScale = container.scaleX || 1;
    }
    isPressed = true;
    audioManager.playClick();
    scene.tweens.add({
      targets: container,
      scaleX: baseScale * 0.94,
      scaleY: baseScale * 0.94,
      duration: 70,
      yoyo: true,
      ease: 'Sine.InOut',
      onComplete: () => {
        isPressed = false;
        if (container.active) {
          container.setScale(baseScale);
        }
        onClick();
      },
    });
  });

  return container;
}

export function transitionToScene(
  scene: Phaser.Scene & { _transitioning?: boolean },
  targetKey: string,
  data?: object
): void {
  if (scene._transitioning) return;
  scene._transitioning = true;

  const cam = scene.cameras.main;
  cam.fadeOut(260, 255, 248, 231);
  cam.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
    scene.scene.start(targetKey, data);
  });
}

export function fadeInScene(scene: Phaser.Scene): void {
  scene.cameras.main.fadeIn(260, 255, 248, 231);
}

export function createSettingsModal(
  scene: Phaser.Scene,
  onClose?: () => void
): Phaser.GameObjects.Container {
  const { width, height } = scene.scale;
  const root = scene.add.container(0, 0).setDepth(500);

  // Dim backdrop blocking clicks underneath
  const backdrop = scene.add
    .rectangle(width / 2, height / 2, width, height, 0x2d4a62, 0.48)
    .setInteractive();
  root.add(backdrop);

  const cardW = 440;
  const cardH = 340;
  const cardAnchor = scene.add.container(width / 2, height / 2);
  const card = scene.add.container(0, 0);
  root.add(cardAnchor);
  cardAnchor.add(card);

  const layout = () => {
    const { width, height } = scene.scale;
    backdrop.setPosition(width / 2, height / 2).setSize(width, height);
    cardAnchor.setPosition(width / 2, height / 2);
    cardAnchor.setScale(Math.min(1, (width - 36) / cardW, (height - 48) / cardH));
  };
  layout();
  scene.scale.on('resize', layout);
  root.once(Phaser.GameObjects.Events.DESTROY, () => scene.scale.off('resize', layout));

  const g = scene.add.graphics();
  // Drop shadow
  g.fillStyle(0x472f1a, 0.25);
  g.fillRoundedRect(-cardW / 2 + 4, -cardH / 2 + 8, cardW, cardH, 28);
  // Warm storybook card
  drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 28, COLORS.creamPanel, COLORS.creamBorder, 5);
  card.add(g);

  const title = scene.add
    .text(0, -cardH / 2 + 46, 'Settings', {
      fontFamily: FONT_DISPLAY,
      fontSize: '36px',
      color: '#5c3a21',
    })
    .setOrigin(0.5);
  card.add(title);

  const settings = audioManager.getSettings();

  const makeToggleRow = (
    rowY: number,
    rowLabel: string,
    initialOn: boolean,
    onToggle: (next: boolean) => void
  ) => {
    let isOn = initialOn;
    const lbl = scene.add
      .text(-cardW / 2 + 34, rowY, rowLabel, {
        fontFamily: FONT_BODY,
        fontSize: '23px',
        color: '#5c3a21',
        fontStyle: 'bold',
      })
      .setOrigin(0, 0.5);
    card.add(lbl);

    const btnContainer = scene.add.container(cardW / 2 - 86, rowY);
    const btnBg = scene.add.graphics();
    const btnTxt = scene.add
      .text(0, 0, isOn ? 'ON' : 'OFF', {
        fontFamily: FONT_DISPLAY,
        fontSize: '22px',
        color: '#ffffff',
        stroke: '#2f1d0e',
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    const redraw = () => {
      btnBg.clear();
      const fill = isOn ? COLORS.greenBtn : 0xb8aca0;
      const dark = isOn ? COLORS.greenBtnDark : 0x8f8377;
      btnBg.fillStyle(dark, 1);
      btnBg.fillRoundedRect(-56, -22 + 4, 112, 44, 22);
      btnBg.fillStyle(fill, 1);
      btnBg.fillRoundedRect(-56, -22, 112, 44, 22);
      btnBg.lineStyle(3, 0xffffff, 0.85);
      btnBg.strokeRoundedRect(-56, -22, 112, 44, 22);
      btnTxt.setText(isOn ? 'ON' : 'OFF');
    };
    redraw();

    btnContainer.add([btnBg, btnTxt]);
    btnContainer.setSize(116, 48);
    btnContainer.setInteractive({ useHandCursor: true });
    btnContainer.on('pointerdown', () => {
      isOn = !isOn;
      redraw();
      onToggle(isOn);
      audioManager.playClick();
    });
    card.add(btnContainer);
  };

  makeToggleRow(-26, 'Music', settings.musicEnabled, (next) => {
    audioManager.setMusicEnabled(next);
  });

  makeToggleRow(44, 'Sound Effects', settings.sfxEnabled, (next) => {
    audioManager.setSfxEnabled(next);
  });

  const closeBtn = createPillButton(scene, {
    x: 0,
    y: cardH / 2 - 48,
    width: 170,
    height: 52,
    label: 'Done',
    fillColor: COLORS.blueBtn,
    shadowColor: COLORS.blueBtnDark,
    fontSize: 25,
    onClick: () => {
      root.destroy(true);
      if (onClose) onClose();
    },
  });
  card.add(closeBtn);

  card.setScale(0.85);
  scene.tweens.add({
    targets: card,
    scaleX: 1,
    scaleY: 1,
    duration: 180,
    ease: 'Back.Out',
  });

  return root;
}
