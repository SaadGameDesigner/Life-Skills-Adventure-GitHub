import { mapProgress } from '../ui/AdventureUi';
import Phaser from 'phaser';
import { COLORS, TOWN_BUILDINGS } from '../data/gameData';
import type { BuildingDef } from '../types';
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

interface BuildingView {
  def: BuildingDef;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  badgeContainer: Phaser.GameObjects.Container;
  labelPlate: Phaser.GameObjects.Container;
}

const DEFAULT_TOWN_GUIDE_MSG =
  'Tap the Grocery Store, Restaurant, Family House, or Bus Station to play!';

export class TownMapScene extends Phaser.Scene {
  public _transitioning = false;
  private enteringBuilding = false;
  private settingsModal: Phaser.GameObjects.Container | null = null;
  private bgImage!: Phaser.GameObjects.Image;
  private headerBanner!: Phaser.GameObjects.Container;
  private backBtn!: Phaser.GameObjects.Container;
  private settingsBtn!: Phaser.GameObjects.Container;
  private buildingViews: BuildingView[] = [];
  private mascot!: MascotCharacter;
  private speechBubble!: MascotSpeechBubble;
  private messageTimer: Phaser.Time.TimerEvent | null = null;

  constructor() {
    super({ key: 'TownMapScene' });
  }

  create(): void {
    this._transitioning = false;
    this.enteringBuilding = false;
    this.settingsModal = null;
    this.buildingViews = [];
    this.messageTimer = null;
    audioManager.initForScene(this);

    updateGameState({
      screen: 'playing',
      sceneName: 'TownMap',
      score: 0,
      progress: '0/6',
      collected: [],
      mistakes: 0,
    });

    const { width, height } = this.scale;
    this.bgImage = this.add.image(width / 2, height / 2, 'town_map_bg');
    fitCoverBackground(this.bgImage, width, height);

    // Create interactive buildings
    for (const def of TOWN_BUILDINGS) {
      const container = this.add.container(0, 0).setDepth(20);
      const sprite = this.add.image(0, 0, def.textureKey).setOrigin(0.5, 1);
      if (!def.unlocked) {
        sprite.setAlpha(0.92);
      }

      // Playable highlight glow behind unlocked Grocery Store
      if (def.unlocked) {
        const glow = this.add.circle(0, -110, 125, COLORS.goldGlow, 0.35);
        container.add(glow);
        this.tweens.add({
          targets: glow,
          scaleX: 1.09,
          scaleY: 1.09,
          alpha: 0.55,
          duration: 1000,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.InOut',
        });
      }

      container.add(sprite);

      // Status badge above building ("Play!" or "Coming Soon")
      const badgeContainer = this.add.container(0, 0);
      const badgeBg = this.add.graphics();
      const bW = def.unlocked ? 104 : 138;
      const bH = 34;
      const fill = def.unlocked ? COLORS.greenBtn : 0x7d8a97;
      const border = def.unlocked ? 0xffffff : 0xf4efe6;
      drawRoundedBox(badgeBg, -bW / 2, -bH / 2, bW, bH, 17, fill, border, 3);
      const badgeTxt = this.add
        .text(0, 0, def.unlocked ? 'Play!' : 'Coming Soon', {
          fontFamily: FONT_DISPLAY,
          fontSize: '18px',
          color: '#ffffff',
          stroke: '#2f1d0e',
          strokeThickness: 2,
        })
        .setOrigin(0.5);
      badgeTxt.setName('progress');
      badgeContainer.add([badgeBg, badgeTxt]);
      container.add(badgeContainer);

      // Building nameplate underneath
      const labelPlate = this.add.container(0, 18);
      const lBg = this.add.graphics();
      const lW = 190;
      const lH = 42;
      drawRoundedBox(
        lBg,
        -lW / 2,
        -lH / 2,
        lW,
        lH,
        18,
        def.unlocked ? COLORS.creamPanel : 0xf2ece1,
        def.unlocked ? COLORS.orangeBtn : 0xbba995,
        4
      );
      const lTxt = this.add
        .text(0, 0, def.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: '21px',
          color: def.unlocked ? '#5c3a21' : '#776759',
        })
        .setOrigin(0.5);
      labelPlate.add([lBg, lTxt]);
      container.add(labelPlate);

      // Make whole building container interactive (omit setSize so hitArea uses container origin)
      container.setInteractive(
        new Phaser.Geom.Rectangle(-115, -210, 230, 250),
        Phaser.Geom.Rectangle.Contains
      );
      if (container.input) {
        container.input.cursor = 'pointer';
      }

      container.on('pointerover', () => {
        if (this.settingsModal || this._transitioning) return;
        this.tweens.add({
          targets: container,
          scaleX: container.getData('baseScale') * 1.06,
          scaleY: container.getData('baseScale') * 1.06,
          duration: 120,
          ease: 'Back.Out',
        });
      });

      container.on('pointerout', () => {
        const base = (container.getData('baseScale') as number) || 1;
        this.tweens.add({
          targets: container,
          scaleX: base,
          scaleY: base,
          duration: 120,
          ease: 'Sine.Out',
        });
      });

      container.on('pointerdown', () => {
        if (this.settingsModal || this._transitioning) return;
        this.handleBuildingTap(def, container);
      });

      this.buildingViews.push({
        def,
        container,
        sprite,
        badgeContainer,
        labelPlate,
      });
    }

    // Friendly guide mascot + unified comic speech bubble
    this.mascot = new MascotCharacter(this, 0, 0, 30);
    this.mascot.setMood('happy');
    this.speechBubble = new MascotSpeechBubble(this, this.mascot, 38);

    // Top Header Bar
    this.headerBanner = this.add.container(0, 0).setDepth(40);
    const hBg = this.add.graphics();
    drawRoundedBox(hBg, -195, -30, 390, 60, 28, COLORS.creamPanel, COLORS.creamBorder, 4);
    const hTitle = this.add
      .text(0, -1, 'Little Town Map', {
        fontFamily: FONT_DISPLAY,
        fontSize: '30px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    this.headerBanner.add([hBg, hTitle]);

    this.backBtn = createPillButton(this, {
      x: 0,
      y: 0,
      width: 124,
      height: 48,
      label: 'Menu',
      fillColor: COLORS.orangeBtn,
      shadowColor: COLORS.orangeBtnDark,
      fontSize: 22,
      onClick: () => {
        if (this.settingsModal) return;
        transitionToScene(this, 'MainMenuScene');
      },
    }).setDepth(45);

    this.settingsBtn = createPillButton(this, {
      x: 0,
      y: 0,
      width: 136,
      height: 48,
      label: 'Settings',
      fillColor: COLORS.blueBtn,
      shadowColor: COLORS.blueBtnDark,
      fontSize: 21,
      onClick: () => {
        if (this.settingsModal || this._transitioning) return;
        this.settingsModal = createSettingsModal(this, () => {
          this.settingsModal = null;
        });
      },
    }).setDepth(45);

    const onResize = () => this.layout();
    this.scale.on('resize', onResize);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', onResize);
      if (this.messageTimer) {
        this.messageTimer.remove(false);
        this.messageTimer = null;
      }
    });

    this.layout();
    this.speechBubble.show(DEFAULT_TOWN_GUIDE_MSG, { autoHideMs: null });
    mapProgress(this, (level, label) => {
      const view = this.buildingViews.find(v => v.def.id === level);
      view?.badgeContainer.getByName<Phaser.GameObjects.Text>('progress')?.setText(label);
    }, () => !this.settingsModal && !this._transitioning && !this.enteringBuilding);
    fadeInScene(this);
  }

  private handleBuildingTap(def: BuildingDef, container: Phaser.GameObjects.Container): void {
    if (this.enteringBuilding || this._transitioning) return;
    if (def.unlocked) {
      this.enteringBuilding = true;
      audioManager.playCorrect();
      this.mascot.setMood('celebrating', { loop: true });
      this.speechBubble.show(def.enterMsg || "Let's go!", { autoHideMs: null });
      const base = (container.getData('baseScale') as number) || 1;
      const targetScene = def.targetScene ?? 'GroceryStoreScene';
      this.tweens.add({
        targets: container,
        scaleX: base * 1.1,
        scaleY: base * 1.1,
        duration: 140,
        yoyo: true,
        onComplete: () => {
          transitionToScene(this, targetScene);
        },
      });
    } else {
      audioManager.playClick();
      this.mascot.setMood('encouraging', { revertAfterMs: 4500 });
      const base = (container.getData('baseScale') as number) || 1;
      this.tweens.add({
        targets: container,
        angle: { from: -3, to: 3 },
        duration: 70,
        yoyo: true,
        repeat: 2,
        onComplete: () => {
          container.setAngle(0);
          container.setScale(base);
        },
      });
      this.showGuideMessage(def.comingSoonMsg);
    }
  }

  private showGuideMessage(msg: string): void {
    this.speechBubble.show(msg, { autoHideMs: null });

    if (this.messageTimer) {
      this.messageTimer.remove(false);
    }
    this.messageTimer = this.time.delayedCall(4500, () => {
      this.messageTimer = null;
      this.speechBubble.show(DEFAULT_TOWN_GUIDE_MSG, { autoHideMs: null });
      this.mascot.setMood('happy');
    });
  }

  private layout(): void {
    const { width, height } = this.scale;
    fitCoverBackground(this.bgImage, width, height);

    const topMargin = 16;
    const btnScale = Math.min(1, (width - 32) / 720);
    this.backBtn.setScale(btnScale);
    this.backBtn.setPosition(topMargin + 62 * btnScale, topMargin + 26);

    this.settingsBtn.setScale(btnScale);
    this.settingsBtn.setPosition(width - topMargin - 68 * btnScale, topMargin + 26);

    const headerScale = Math.min(1, (width - 310 * btnScale) / 410);
    this.headerBanner.setScale(Math.max(0.65, headerScale));
    this.headerBanner.setPosition(width / 2, topMargin + 30);

    const topClear = topMargin + 58;
    const isShort = height < 520;
    const desiredBodyH = Math.min(
      isShort ? height * 0.21 : height * 0.25,
      width * 0.16,
      170
    );
    const uiMiniScale = Math.min(1, Math.max(0.68, height / 620, 0.72));

    let groceryBottom = topClear + desiredBodyH + 78;
    let houseLeft = width * 0.42;

    for (const bv of this.buildingViews) {
      const spriteScale = desiredBodyH / bv.def.bodyHeightPx;
      bv.sprite.setScale(spriteScale);

      const bx = width * bv.def.relX;
      let by = Math.max(topClear + desiredBodyH + 38, height * bv.def.relY);
      if (isShort) {
        if (bv.def.id === 'grocery' || bv.def.id === 'restaurant') {
          by = topClear + desiredBodyH + 38;
        } else if (bv.def.id === 'house') {
          by = height * 0.64;
        } else if (bv.def.id === 'bus_station') {
          by = height - 42;
        }
      }

      bv.container.setPosition(bx, by);
      bv.container.setData('baseScale', 1);
      bv.container.setScale(1);

      bv.badgeContainer.setScale(uiMiniScale);
      const badgeBaseY = -desiredBodyH - 20 * uiMiniScale;
      this.tweens.killTweensOf(bv.badgeContainer);
      bv.badgeContainer.setPosition(0, badgeBaseY);
      if (bv.def.unlocked) {
        this.tweens.add({
          targets: bv.badgeContainer,
          y: { from: badgeBaseY, to: badgeBaseY - 6 * uiMiniScale },
          duration: 750,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.InOut',
        });
      }
      const labelScale = Math.min(1, Math.max(0.72, Math.min(width / 960, height / 560)));
      bv.labelPlate.setScale(labelScale);
      bv.labelPlate.setPosition(0, 20 * labelScale);

      if (bv.def.id === 'grocery') {
        groceryBottom = by + (20 + 21) * labelScale;
      } else if (bv.def.id === 'house') {
        houseLeft = bx - 102 * labelScale;
      }
    }

    // Explorer mascot bottom-left
    const helperTargetH = Math.min(height * 0.25, 175);
    const hx = Math.max(68, width * 0.10);
    const hy = height - 10;
    this.mascot.setLayout(hx, hy, helperTargetH);

    // Position comic speech bubble directly above mascot's head, clear of Grocery Store & Family House
    this.speechBubble.setAvoidRects({
      minTop: groceryBottom + 8,
      maxRight: Math.max(220, houseLeft - 14),
      maxWidth: 280,
      allowSideFallback: false,
    });
    this.speechBubble.syncToMascot(true);

    updateGameState({
      player: { x: Math.round(hx), y: Math.round(hy) },
    });
  }

  update(): void {
    this.speechBubble?.syncToMascot();
  }
}
