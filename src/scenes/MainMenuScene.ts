import { chooseExplorer } from '../ui/AdventureUi';
import Phaser from 'phaser';
import { COLORS } from '../data/gameData';
import { audioManager } from '../audio';
import { updateGameState } from '../gameState';
import {
  FONT_DISPLAY,
  createPillButton,
  createSettingsModal,
  drawRoundedBox,
  fadeInScene,
  fitCoverBackground,
  transitionToScene,
} from '../ui/UiHelpers';
import { MascotCharacter } from '../ui/MascotHelper';
import { MascotSpeechBubble } from '../ui/MascotSpeechBubble';

export class MainMenuScene extends Phaser.Scene {
  public _transitioning = false;
  private settingsModal: Phaser.GameObjects.Container | null = null;
  private bgImage!: Phaser.GameObjects.Image;
  private titleGroup!: Phaser.GameObjects.Container;
  private playBtn!: Phaser.GameObjects.Container;
  private settingsBtn!: Phaser.GameObjects.Container;
  private mascot!: MascotCharacter;
  private speechBubble!: MascotSpeechBubble;
  private clouds: Phaser.GameObjects.Graphics[] = [];

  constructor() {
    super({ key: 'MainMenuScene' });
  }

  create(): void {
    this._transitioning = false;
    this.settingsModal = null;
    this.clouds = [];
    audioManager.initForScene(this);

    updateGameState({
      screen: 'title',
      sceneName: 'MainMenu',
      score: 0,
      progress: '0/6',
      collected: [],
      mistakes: 0,
      stars: 0,
    });

    const { width, height } = this.scale;

    this.bgImage = this.add.image(width / 2, height / 2, 'menu_town_bg');
    fitCoverBackground(this.bgImage, width, height);

    // Friendly waving explorer mascot + unified comic speech bubble
    this.mascot = new MascotCharacter(this, 0, 0, 25);
    this.mascot.setMood('happy');
    this.speechBubble = new MascotSpeechBubble(this, this.mascot, 35);

    // Title Plaque
    this.titleGroup = this.add.container(0, 0);
    const plaque = this.add.graphics();
    const pW = 620;
    const pH = 158;
    plaque.fillStyle(0x4a2c15, 0.2);
    plaque.fillRoundedRect(-pW / 2 + 5, -pH / 2 + 8, pW, pH, 36);
    drawRoundedBox(plaque, -pW / 2, -pH / 2, pW, pH, 36, COLORS.creamPanel, COLORS.creamBorder, 6);

    const titleText = this.add
      .text(0, -24, 'Life Skills Adventure', {
        fontFamily: FONT_DISPLAY,
        fontSize: '54px',
        color: '#ff7043',
        stroke: '#5c3a21',
        strokeThickness: 7,
      })
      .setOrigin(0.5);

    const subPill = this.add.graphics();
    drawRoundedBox(subPill, -190, 16, 380, 44, 22, 0xfff0b8, 0xf2b749, 3);

    const subText = this.add
      .text(0, 38, 'Little Town Learning', {
        fontFamily: FONT_DISPLAY,
        fontSize: '26px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);

    this.titleGroup.add([plaque, titleText, subPill, subText]);

    // Play & Settings buttons
    this.playBtn = createPillButton(this, {
      x: 0,
      y: 0,
      width: 260,
      height: 76,
      label: 'Play',
      fillColor: COLORS.greenBtn,
      shadowColor: COLORS.greenBtnDark,
      fontSize: 38,
      onClick: () => {
        if (this.settingsModal) return;
        chooseExplorer(this, () => transitionToScene(this, 'TownMapScene'));
      },
    });

    // Subtle inviting pulse on Play button
    this.tweens.add({
      targets: this.playBtn,
      scaleX: 1.04,
      scaleY: 1.04,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.InOut',
    });

    this.settingsBtn = createPillButton(this, {
      x: 0,
      y: 0,
      width: 210,
      height: 58,
      label: 'Settings',
      fillColor: COLORS.blueBtn,
      shadowColor: COLORS.blueBtnDark,
      fontSize: 26,
      onClick: () => {
        if (this.settingsModal || this._transitioning) return;
        this.settingsModal = createSettingsModal(this, () => {
          this.settingsModal = null;
        });
      },
    });

    const onResize = () => this.layout();
    this.scale.on('resize', onResize);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', onResize);
    });

    this.layout();
    this.speechBubble.show('Hello, friend! Ready for an adventure?', { autoHideMs: null });
    fadeInScene(this);
  }

  private layout(): void {
    const { width, height } = this.scale;
    fitCoverBackground(this.bgImage, width, height);

    const uiScale = Math.min(1, (width - 32) / 640, height / 620);
    const titleY = Math.max(96, height * 0.24);
    this.titleGroup.setScale(uiScale);
    this.titleGroup.setPosition(width / 2, titleY);

    const btnScale = Math.min(1, (width - 40) / 340, height / 520);
    this.playBtn.setScale(btnScale);
    this.playBtn.setPosition(width / 2, height * 0.54);

    this.settingsBtn.setScale(btnScale);
    this.settingsBtn.setPosition(width / 2, height * 0.54 + 92 * btnScale);

    // Explorer mascot anchored on left meadow
    const helperTargetH = Math.min(height * 0.34, 240);
    const hx = width < 680 ? width * 0.17 : width * 0.18;
    const hy = height * 0.94;
    this.mascot.setLayout(hx, hy, helperTargetH);

    // Keep comic speech bubble directly above mascot, clear of Title Plaque and Play button
    const titleBottom = titleY + (158 / 2) * uiScale;
    const playBtnLeft = width / 2 - (260 / 2) * btnScale;
    this.speechBubble.setAvoidRects({
      minTop: titleBottom + 8,
      maxRight: Math.max(190, playBtnLeft - 14),
      maxWidth: 276,
      allowSideFallback: false,
    });
    this.speechBubble.syncToMascot(true);

    updateGameState({
      player: { x: Math.round(hx), y: Math.round(hy) },
    });
  }

  update(_time: number, delta: number): void {
    const { width } = this.scale;
    const dt = delta / 1000;
    for (const cloud of this.clouds) {
      const speed = cloud.getData('speed') as number;
      cloud.x += speed * dt;
      if (cloud.x > width + 110) {
        cloud.x = -120;
      }
    }
    this.speechBubble?.syncToMascot();
  }
}
