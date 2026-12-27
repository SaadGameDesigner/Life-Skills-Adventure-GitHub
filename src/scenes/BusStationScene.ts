import { player } from '../services/PlayerService';
import Phaser from 'phaser';
import { COLORS } from '../data/gameData';
import {
  BUS_ACTIVITIES,
  BUS_BACKGROUNDS,
  BUS_FINALE_LINES,
  BUS_INTRO_LINES,
  BUS_STATIC_SPRITES,
  type BusActivityDef,
  type BusEnvironmentId,
} from '../data/busStationData';
import type { CompletionData } from '../types';
import { audioManager } from '../audio';
import { updateGameState } from '../gameState';
import {
  FONT_BODY,
  FONT_DISPLAY,
  createPillButton,
  createSettingsModal,
  drawRoundedBox,
  fadeInScene,
  fitCoverBackground,
  transitionToScene,
} from '../ui/UiHelpers';
import { MascotCharacter } from '../ui/MascotHelper';
import { EllieCharacter, registerEllieAnimations } from '../ui/EllieHelper';
import { MascotSpeechBubble, type SpeechBubbleSpeaker } from '../ui/MascotSpeechBubble';

type BusPhase =
  | 'intro'
  | 'decision'
  | 'incorrect_feedback'
  | 'consequence'
  | 'ready_continue'
  | 'finale'
  | 'paused';

interface NpcSpeakerProxy extends SpeechBubbleSpeaker {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  bodyHeight: number;
  getBodyHeight(): number;
}

const ENV_BG_MAP: Record<BusEnvironmentId, string> = {
  entrance: 'bus_env_entrance',
  interior: 'bus_env_interior',
  boarding: 'bus_env_boarding',
  bus_interior: 'bus_env_bus_interior',
  town_park: 'bus_env_town_park',
};


export class BusStationScene extends Phaser.Scene {
  public _transitioning = false;

  // Core isolated Bus Station state
  private phase: BusPhase = 'intro';
  private phaseBeforePause: BusPhase = 'decision';
  private introIndex = 0;
  private finaleIndex = 0;
  private currentActivityIndex = 0;
  private completedActivities = new Set<number>();
  private hasTicket = false;
  private mistakes = 0;
  private inputLocked = false;
  private currentEnv: BusEnvironmentId = 'entrance';

  // Background & Environment layers
  private bgImage!: Phaser.GameObjects.Image;
  private envTransitionOverlay!: Phaser.GameObjects.Rectangle;
  private stageLayer!: Phaser.GameObjects.Container;
  private fxLayer!: Phaser.GameObjects.Container;

  // Main characters
  private pip!: MascotCharacter;
  private ellie!: EllieCharacter;
  private pipBubble!: MascotSpeechBubble;
  private ellieBubble!: MascotSpeechBubble;
  private npcBubble: MascotSpeechBubble | null = null;

  // Dynamic environment objects (rebuilt cleanly per activity/environment)
  private envObjects: Phaser.GameObjects.GameObject[] = [];
  private envTimers: Phaser.Time.TimerEvent[] = [];
  private activeCarSprites: { sprite: Phaser.GameObjects.Image; speed: number; dir: 1 | -1 }[] = [];
  private trafficStopped = false;
  private trafficLightRed: Phaser.GameObjects.Arc | null = null;
  private trafficLightGreen: Phaser.GameObjects.Arc | null = null;
  private trafficLightLabel: Phaser.GameObjects.Text | null = null;
  private busSprite: Phaser.GameObjects.Image | null = null;
  private busDoorGlow: Phaser.GameObjects.Graphics | null = null;
  private queuePassengers: Phaser.GameObjects.Image[] = [];
  private ticketClerk: Phaser.GameObjects.Image | null = null;
  private signProp: Phaser.GameObjects.Image | null = null;
  private binProp: Phaser.GameObjects.Image | null = null;
  private toyProp: Phaser.GameObjects.Image | null = null;
  private wrapperProp: Phaser.GameObjects.Image | null = null;
  private youngNpc: NpcSpeakerProxy | null = null;
  private elderlyNpc: NpcSpeakerProxy | null = null;
  private busWindowSignText: Phaser.GameObjects.Text | null = null;
  private busWindowSignBg: Phaser.GameObjects.Graphics | null = null;
  private busWindowTrees: Phaser.GameObjects.Container[] = [];
  private busMoving = false;
  private busSwayTime = 0;

  // Top Navigation Bar
  private topBarBg!: Phaser.GameObjects.Graphics;
  private backBtn!: Phaser.GameObjects.Container;
  private titleText!: Phaser.GameObjects.Text;
  private progressContainer!: Phaser.GameObjects.Container;
  private progressText!: Phaser.GameObjects.Text;
  private progressBarBg!: Phaser.GameObjects.Graphics;
  private progressBarFill!: Phaser.GameObjects.Graphics;
  private ticketHudBadge!: Phaser.GameObjects.Container;
  private pauseBtn!: Phaser.GameObjects.Container;

  // Bottom Decision Panel
  private bottomPanelBg!: Phaser.GameObjects.Graphics;
  private bottomActionContainer!: Phaser.GameObjects.Container;
  private choiceButtons: Phaser.GameObjects.Container[] = [];
  private statusLabel: Phaser.GameObjects.Text | null = null;

  // Modals
  private pauseModal: Phaser.GameObjects.Container | null = null;
  private settingsModal: Phaser.GameObjects.Container | null = null;
  private pausedTweens: Phaser.Tweens.Tween[] = [];

  // Cached layout metrics
  private topBarH = 64;
  private bottomBarH = 108;

  constructor() {
    super({ key: 'BusStationScene' });
  }

  init(): void {
    this._transitioning = false;
  }

  preload(): void {
    const needsLoad =
      !this.textures.exists('bus_env_entrance') ||
      !this.textures.exists('ellie_happy') ||
      !this.textures.exists('prop_town_bus');

    if (needsLoad) {
      const { width, height } = this.scale;
      this.cameras.main.setBackgroundColor(COLORS.creamPanel);
      this.add
        .text(width / 2, height / 2, 'Arriving at the Bus Station...', {
          fontFamily: FONT_DISPLAY,
          fontSize: '30px',
          color: '#5c3a21',
        })
        .setOrigin(0.5);
    }

    const queueImage = (key: string, url: string) => {
      if (!this.textures.exists(key)) {
        this.load.image(key, url);
      }
    };
    const queueSheet = (key: string, url: string) => {
      if (!this.textures.exists(key)) {
        this.load.spritesheet(key, url, { frameWidth: 512, frameHeight: 512 });
      }
    };

    for (const bgKey of BUS_BACKGROUNDS) {
      queueImage(bgKey, `assets/backgrounds/${bgKey}.png`);
    }
    for (const spriteKey of BUS_STATIC_SPRITES) {
      queueImage(spriteKey, `assets/sprites/${spriteKey}.png`);
    }
    queueSheet('ellie_idle_anim', 'assets/sprites/ellie_idle_anim_8x4.png');
    queueSheet('ellie_celebrate_anim', 'assets/sprites/ellie_celebrate_anim_8x4.png');
    queueSheet('ellie_expressions_sheet', 'assets/sprites/ellie_expressions_sheet_4x2.png');
  }

  create(): void {
    player.begin('bus_station');
    if (!this.textures.exists('bus_env_entrance') || !this.textures.exists('ellie_happy')) {
      this.cameras.main.setBackgroundColor(COLORS.creamPanel);
      // A required texture failed. The next map entry runs preload again.
      this.scene.start('TownMapScene');
      return;
    }
    // Full per-run reset (singleton scene safeguard)
    this._transitioning = false;
    this.phase = 'intro';
    this.phaseBeforePause = 'decision';
    this.introIndex = 0;
    this.finaleIndex = 0;
    this.currentActivityIndex = 0;
    this.completedActivities = new Set<number>();
    this.hasTicket = false;
    this.mistakes = 0;
    this.inputLocked = false;
    this.currentEnv = 'entrance';

    this.envObjects = [];
    this.envTimers = [];
    this.activeCarSprites = [];
    this.trafficStopped = false;
    this.trafficLightRed = null;
    this.trafficLightGreen = null;
    this.trafficLightLabel = null;
    this.busSprite = null;
    this.busDoorGlow = null;
    this.queuePassengers = [];
    this.ticketClerk = null;
    this.signProp = null;
    this.binProp = null;
    this.toyProp = null;
    this.wrapperProp = null;
    this.youngNpc = null;
    this.elderlyNpc = null;
    this.busWindowSignText = null;
    this.busWindowSignBg = null;
    this.busWindowTrees = [];
    this.busMoving = false;
    this.busSwayTime = 0;
    this.choiceButtons = [];
    this.statusLabel = null;
    this.pauseModal = null;
    this.settingsModal = null;
    this.npcBubble = null;

    audioManager.initForScene(this);
    registerEllieAnimations(this);

    const { width, height } = this.scale;

    // Background image
    this.bgImage = this.add.image(width / 2, height / 2, ENV_BG_MAP.entrance).setDepth(0);
    fitCoverBackground(this.bgImage, width, height);

    // Stage & FX layers
    this.stageLayer = this.add.container(0, 0).setDepth(15);
    this.fxLayer = this.add.container(0, 0).setDepth(48);

    // Environment crossfade overlay
    this.envTransitionOverlay = this.add
      .rectangle(width / 2, height / 2, width, height, 0xfff8e7, 0)
      .setDepth(55);

    // Main characters: Pip (existing mascot) & Ellie (new bus station guide)
    this.pip = new MascotCharacter(this, width * 0.35, height * 0.78, 32);
    this.ellie = new EllieCharacter(this, width * 0.65, height * 0.78, 32);
    this.pipBubble = new MascotSpeechBubble(this, this.pip, 64);
    this.ellieBubble = new MascotSpeechBubble(this, this.ellie, 64);

    // Build HUD
    this.buildTopBar();
    this.buildBottomPanel();

    // Resize listener with clean teardown
    const onResize = () => this.layout();
    this.scale.on('resize', onResize);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', onResize);
      this.clearEnvObjects();
      this.time.paused = false;
      this.tweens.resumeAll();
    });

    this.layout();
    this.setupEnvironmentForIntro();
    this.showIntroStep(0);
    this.syncGameState();
    fadeInScene(this);
  }

  // =========================================================================
  // TOP BAR & BOTTOM DECISION PANEL
  // =========================================================================

  private buildTopBar(): void {
    this.topBarBg = this.add.graphics().setDepth(70);

    this.backBtn = createPillButton(this, {
      x: 0,
      y: 0,
      width: 112,
      height: 44,
      label: 'Back',
      fillColor: COLORS.orangeBtn,
      shadowColor: COLORS.orangeBtnDark,
      fontSize: 20,
      onClick: () => {
        if (this.phase === 'paused' || this._transitioning) return;
        transitionToScene(this, 'TownMapScene');
      },
    }).setDepth(75);

    this.titleText = this.add
      .text(0, 0, 'Bus Station Adventure', {
        fontFamily: FONT_DISPLAY,
        fontSize: '26px',
        color: '#5c3a21',
      })
      .setOrigin(0, 0.5)
      .setDepth(75);

    this.progressContainer = this.add.container(0, 0).setDepth(75);
    this.progressText = this.add
      .text(0, -11, 'Activity 1 of 10', {
        fontFamily: FONT_DISPLAY,
        fontSize: '18px',
        color: '#2a6f97',
      })
      .setOrigin(0.5);
    this.progressBarBg = this.add.graphics();
    this.progressBarFill = this.add.graphics();
    this.progressContainer.add([this.progressBarBg, this.progressBarFill, this.progressText]);

    // Ticket HUD Badge (hidden until Activity 3 is completed)
    this.ticketHudBadge = this.add.container(0, 0).setDepth(76).setVisible(false);
    const tBg = this.add.graphics();
    drawRoundedBox(tBg, -52, -19, 104, 38, 16, 0xfff3c4, COLORS.orangeBtn, 2.5);
    const tIcon = this.add.image(-28, 0, 'prop_bus_ticket').setScale(34 / 256);
    const tLabel = this.add
      .text(14, 0, 'Ticket', {
        fontFamily: FONT_DISPLAY,
        fontSize: '16px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    this.ticketHudBadge.add([tBg, tIcon, tLabel]);

    this.pauseBtn = createPillButton(this, {
      x: 0,
      y: 0,
      width: 112,
      height: 44,
      label: 'Pause',
      fillColor: COLORS.blueBtn,
      shadowColor: COLORS.blueBtnDark,
      fontSize: 20,
      onClick: () => {
        if (this.phase === 'paused' || this._transitioning) return;
        this.openPauseModal();
      },
    }).setDepth(75);

    this.updateProgressHud();
  }

  private buildBottomPanel(): void {
    this.bottomPanelBg = this.add.graphics().setDepth(70);
    this.bottomActionContainer = this.add.container(0, 0).setDepth(75);
  }

  private updateProgressHud(): void {
    const completed = this.completedActivities.size;
    const displayNum = Math.min(BUS_ACTIVITIES.length, this.currentActivityIndex + 1);
    const label =
      this.phase === 'intro'
        ? 'Getting Ready!'
        : this.phase === 'finale'
          ? '10 of 10 Completed!'
          : `Activity ${displayNum} of ${BUS_ACTIVITIES.length}`;
    this.progressText.setText(label);

    const barW = 186;
    const barH = 14;
    this.progressBarBg.clear();
    drawRoundedBox(this.progressBarBg, -barW / 2, 6, barW, barH, 7, 0xe8dfd1, COLORS.creamBorder, 2);

    this.progressBarFill.clear();
    if (completed > 0) {
      const fillW = Math.max(12, ((barW - 4) * completed) / BUS_ACTIVITIES.length);
      this.progressBarFill.fillStyle(COLORS.greenBtn, 1);
      this.progressBarFill.fillRoundedRect(-barW / 2 + 2, 8, fillW, barH - 4, 5);
    }

    this.ticketHudBadge.setVisible(this.hasTicket);
  }

  private clearBottomActions(): void {
    this.bottomActionContainer.removeAll(true);
    this.choiceButtons = [];
    this.statusLabel = null;
  }

  private showBottomSingleButton(
    label: string,
    fillColor: number,
    shadowColor: number,
    onClick: () => void
  ): void {
    this.clearBottomActions();
    const { width } = this.scale;
    const btnW = Math.min(280, width - 48);
    const btnH = Math.max(48, Math.min(58, this.bottomBarH - 28));
    const btn = createPillButton(this, {
      x: 0,
      y: 0,
      width: btnW,
      height: btnH,
      label,
      fillColor,
      shadowColor,
      fontSize: width < 900 ? 22 : 25,
      onClick: () => {
        if (this.phase === 'paused' || this.inputLocked || this._transitioning) return;
        onClick();
      },
    });
    this.bottomActionContainer.add(btn);
  }

  private showBottomStatusMessage(text: string): void {
    this.clearBottomActions();
    const lbl = this.add
      .text(0, 0, text, {
        fontFamily: FONT_DISPLAY,
        fontSize: this.scale.width < 900 ? '20px' : '23px',
        color: '#5c3a21',
        align: 'center',
      })
      .setOrigin(0.5);
    this.statusLabel = lbl;
    this.bottomActionContainer.add(lbl);
  }

  private showDecisionChoices(activity: BusActivityDef): void {
    this.clearBottomActions();
    const { width } = this.scale;
    const gap = Math.max(16, Math.min(28, width * 0.025));
    const maxTotalW = Math.min(860, width - 36);
    const btnW = Math.floor((maxTotalW - gap) / 2);
    const btnH = Math.max(54, Math.min(72, this.bottomBarH - 22));
    const fontSize = width < 880 ? 17 : 20;

    activity.choices.forEach((choice, idx) => {
      const xOff = idx === 0 ? -(btnW / 2 + gap / 2) : btnW / 2 + gap / 2;
      const btn = this.createChoiceCardButton(xOff, 0, btnW, btnH, choice.label, fontSize, () => {
        this.handleChoiceSelected(activity, choice.id);
      });
      this.choiceButtons.push(btn);
      this.bottomActionContainer.add(btn);
    });
  }

  /**
   * Identically styled rounded choice button so neither choice visually reveals the correct answer.
   */
  private createChoiceCardButton(
    x: number,
    y: number,
    width: number,
    height: number,
    label: string,
    fontSize: number,
    onClick: () => void
  ): Phaser.GameObjects.Container {
    const container = this.add.container(x, y);
    const radius = 22;

    const g = this.add.graphics();
    // Soft bottom shadow
    g.fillStyle(0x2a6f97, 1);
    g.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, radius);
    // Identical friendly sky-blue button fill
    g.fillStyle(0x4aa3df, 1);
    g.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
    // Subtle glossy top sheen
    g.fillStyle(0xffffff, 0.22);
    g.fillRoundedRect(-width / 2 + 10, -height / 2 + 4, width - 20, height * 0.34, radius * 0.6);
    // Crisp white border
    g.lineStyle(3.5, 0xffffff, 0.92);
    g.strokeRoundedRect(-width / 2, -height / 2, width, height, radius);

    const txt = this.add
      .text(0, -1, label, {
        fontFamily: FONT_BODY,
        fontSize: `${fontSize}px`,
        color: '#ffffff',
        fontStyle: 'bold',
        stroke: '#244661',
        strokeThickness: 3,
        align: 'center',
        wordWrap: { width: width - 28, useAdvancedWrap: true },
      })
      .setOrigin(0.5);

    container.add([g, txt]);
    container.setSize(width, height + 6);
    container.setInteractive({ useHandCursor: true });

    let pressed = false;
    container.on('pointerover', () => {
      if (this.inputLocked || this.phase !== 'decision') return;
      this.tweens.add({
        targets: container,
        scaleX: 1.03,
        scaleY: 1.03,
        duration: 100,
        ease: 'Back.Out',
      });
    });

    container.on('pointerout', () => {
      if (pressed) return;
      this.tweens.add({
        targets: container,
        scaleX: 1,
        scaleY: 1,
        duration: 100,
        ease: 'Sine.Out',
      });
    });

    container.on('pointerdown', () => {
      if (pressed || this.inputLocked || this.phase !== 'decision' || this._transitioning) return;
      pressed = true;
      // Immediately lock input and disable all choice buttons to prevent double-tapping
      this.inputLocked = true;
      for (const b of this.choiceButtons) {
        b.disableInteractive();
      }
      audioManager.playClick();
      this.tweens.add({
        targets: container,
        scaleX: 0.95,
        scaleY: 0.95,
        duration: 75,
        yoyo: true,
        ease: 'Sine.InOut',
        onComplete: () => {
          onClick();
        },
      });
    });

    return container;
  }

  // =========================================================================
  // SPEECH BUBBLE HELPERS (STRICTLY ONE SPEAKER AT A TIME)
  // =========================================================================

  private hideAllBubbles(immediate = false): void {
    this.pipBubble?.hide(immediate);
    this.ellieBubble?.hide(immediate);
    this.npcBubble?.hide(immediate);
  }

  private speakEllie(text: string): void {
    this.pipBubble.hide(true);
    this.npcBubble?.hide(true);
    this.ellieBubble.show(text, { autoHideMs: null });
    this.ellieBubble.syncToMascot(true);
  }

  private speakPip(text: string): void {
    this.ellieBubble.hide(true);
    this.npcBubble?.hide(true);
    this.pipBubble.show(text, { autoHideMs: null });
    this.pipBubble.syncToMascot(true);
  }

  private speakNpc(proxy: NpcSpeakerProxy, text: string): void {
    this.pipBubble.hide(true);
    this.ellieBubble.hide(true);
    if (this.npcBubble) {
      this.npcBubble.container.destroy(true);
      this.npcBubble = null;
    }
    this.npcBubble = new MascotSpeechBubble(this, proxy, 66);
    this.applyBubbleBounds(this.npcBubble);
    this.npcBubble.show(text, { autoHideMs: null });
    this.npcBubble.syncToMascot(true);
  }

  private applyBubbleBounds(bubble: MascotSpeechBubble): void {
    const { width } = this.scale;
    bubble.setAvoidRects({
      minTop: this.topBarH + 8,
      maxRight: width - 16,
      maxWidth: Math.min(340, Math.max(220, width * 0.38)),
      allowSideFallback: false,
    });
  }

  // =========================================================================
  // INTRODUCTION SEQUENCE
  // =========================================================================

  private setupEnvironmentForIntro(): void {
    this.setEnvironmentImmediate('entrance');
    this.buildEntranceEnvironment(false);
    this.positionCharactersForActivity(0);
  }

  private showIntroStep(idx: number): void {
    this.phase = 'intro';
    this.introIndex = idx;
    this.inputLocked = false;
    const line = BUS_INTRO_LINES[idx];
    if (!line) {
      this.startActivity(0);
      return;
    }

    if (line.ellieMood) this.ellie.setMood(line.ellieMood);
    if (line.pipMood) this.pip.setMood(line.pipMood);

    if (line.speaker === 'ellie') {
      this.speakEllie(line.text);
    } else {
      this.speakPip(line.text);
    }

    const isLast = idx >= BUS_INTRO_LINES.length - 1;
    this.showBottomSingleButton(
      isLast ? "Let's Go!" : 'Next',
      isLast ? COLORS.greenBtn : COLORS.blueBtn,
      isLast ? COLORS.greenBtnDark : COLORS.blueBtnDark,
      () => {
        if (isLast) {
          this.startActivity(0);
        } else {
          this.showIntroStep(idx + 1);
        }
      }
    );

    this.updateProgressHud();
    this.syncGameState();
  }

  // =========================================================================
  // SEQUENTIAL ACTIVITY ENGINE (ACTIVITIES 1..10)
  // =========================================================================

  private startActivity(index: number): void {
    if (index >= BUS_ACTIVITIES.length) {
      this.startFinaleSequence();
      return;
    }

    const activity = BUS_ACTIVITIES[index];
    this.currentActivityIndex = index;
    this.inputLocked = false;

    const envChanged = this.currentEnv !== activity.envId;
    if (envChanged) {
      this.inputLocked = true;
      this.hideAllBubbles(true);
      this.clearBottomActions();
      this.transitionEnvironment(activity.envId, () => {
        this.stageActivityScene(activity);
      });
    } else {
      this.stageActivityScene(activity);
    }
  }

  private stageActivityScene(activity: BusActivityDef): void {
    this.phase = 'decision';
    this.inputLocked = false;

    this.buildActivityStageProps(activity.id);
    this.positionCharactersForActivity(activity.id);

    this.pip.setMood('happy');
    this.ellie.setMood(activity.ellieQuestionMood);

    this.updateProgressHud();
    this.speakEllie(activity.question);
    this.showDecisionChoices(activity);
    this.syncGameState();
  }

  private handleChoiceSelected(activity: BusActivityDef, choiceId: string): void {
    const isCorrect = choiceId === activity.correctChoiceId;
    this.clearBottomActions();

    if (!isCorrect) {
      this.phase = 'incorrect_feedback';
      this.mistakes += 1;
      audioManager.playWrong();

      // Never execute dangerous actions — keep Pip & Ellie safely in place
      this.ellie.setMood(activity.incorrectEllieMood);
      this.pip.setMood('thinking');
      this.speakEllie(activity.incorrectFeedback);

      this.inputLocked = false;
      this.showBottomSingleButton('Try Again', COLORS.orangeBtn, COLORS.orangeBtnDark, () => {
        this.phase = 'decision';
        this.pip.setMood('happy');
        this.ellie.setMood(activity.ellieQuestionMood);
        this.speakEllie(activity.question);
        this.showDecisionChoices(activity);
        this.syncGameState();
      });

      this.syncGameState();
      return;
    }

    // Responsible decision selected!
    this.phase = 'consequence';
    this.inputLocked = true;
    audioManager.playCorrect();

    this.ellie.setMood(activity.correctEllieMood);
    this.pip.setMood('excited');
    this.speakEllie(activity.correctFeedback);
    this.showBottomStatusMessage('Great choice! Watch what happens...');
    this.syncGameState();

    // Play the visual consequence animation, then mark completed and unlock Continue
    this.playVisualConsequence(activity, () => {
      if (this._transitioning) return;
      // Guard against duplicate completion
      if (!this.completedActivities.has(activity.id)) {
        this.completedActivities.add(activity.id);
      }
      this.updateProgressHud();

      this.phase = 'ready_continue';
      this.inputLocked = false;

      const isLastActivity = this.currentActivityIndex >= BUS_ACTIVITIES.length - 1;
      this.showBottomSingleButton(
        isLastActivity ? 'Arrive at Town Park!' : 'Continue',
        COLORS.greenBtn,
        COLORS.greenBtnDark,
        () => {
          this.startActivity(this.currentActivityIndex + 1);
        }
      );
      this.syncGameState();
    });
  }

  // =========================================================================
  // ENVIRONMENT STAGING & PROPS
  // =========================================================================

  private clearEnvObjects(): void {
    for (const t of this.envTimers) {
      t.remove(false);
    }
    this.envTimers = [];

    for (const obj of this.envObjects) {
      if (obj && obj.active) {
        obj.destroy();
      }
    }
    this.envObjects = [];
    this.activeCarSprites = [];
    this.trafficStopped = false;
    this.trafficLightRed = null;
    this.trafficLightGreen = null;
    this.trafficLightLabel = null;
    this.busSprite = null;
    this.busDoorGlow = null;
    this.queuePassengers = [];
    this.ticketClerk = null;
    this.signProp = null;
    this.binProp = null;
    this.toyProp = null;
    this.wrapperProp = null;
    this.youngNpc = null;
    this.elderlyNpc = null;
    this.busWindowSignText = null;
    this.busWindowSignBg = null;
    this.busWindowTrees = [];
    this.busMoving = false;
    if (this.npcBubble) {
      this.npcBubble.container.destroy(true);
      this.npcBubble = null;
    }
  }

  private setEnvironmentImmediate(envId: BusEnvironmentId): void {
    this.currentEnv = envId;
    this.bgImage.setTexture(ENV_BG_MAP[envId]);
    this.fitStageBackground();
  }

  private transitionEnvironment(nextEnv: BusEnvironmentId, onReady: () => void): void {
    this.tweens.add({
      targets: this.envTransitionOverlay,
      alpha: 1,
      duration: 240,
      ease: 'Sine.InOut',
      onComplete: () => {
        this.clearEnvObjects();
        this.setEnvironmentImmediate(nextEnv);
        onReady();
        this.tweens.add({
          targets: this.envTransitionOverlay,
          alpha: 0,
          duration: 280,
          ease: 'Sine.InOut',
        });
      },
    });
  }

  private addEnvTimer(delayMs: number, callback: () => void): Phaser.Time.TimerEvent {
    const t = this.time.delayedCall(delayMs, callback);
    this.envTimers.push(t);
    return t;
  }

  private stageX(rx: number): number {
    return this.scale.width * rx;
  }

  private stageY(ry: number): number {
    const playH = this.scale.height - this.topBarH - this.bottomBarH;
    return this.topBarH + playH * ry;
  }

  private charHeight(mult = 1): number {
    const playH = this.scale.height - this.topBarH - this.bottomBarH;
    return Math.min(188, Math.max(96, playH * 0.36)) * mult;
  }

  private buildActivityStageProps(activityId: number): void {
    this.clearEnvObjects();

    if (activityId === 1) {
      this.buildEntranceEnvironment(true);
    } else if (activityId === 2) {
      this.buildInteriorQueueEnvironment();
    } else if (activityId === 3) {
      this.buildInteriorTicketEnvironment();
    } else if (activityId === 4) {
      this.buildInteriorSignsEnvironment();
    } else if (activityId === 5) {
      this.buildInteriorLostToyEnvironment();
    } else if (activityId === 6) {
      this.buildInteriorCleanEnvironment();
    } else if (activityId === 7) {
      this.buildBoardingWaitEnvironment();
    } else if (activityId === 8) {
      this.buildBoardingExitEnvironment();
    } else if (activityId === 9) {
      this.buildBusInteriorSeatEnvironment();
    } else if (activityId === 10) {
      this.buildBusInteriorDestinationEnvironment();
    }
  }

  private positionCharactersForActivity(activityId: number): void {
    const h = this.charHeight();
    this.pip.container.setScale(1).setAngle(0).setAlpha(1);
    this.ellie.container.setScale(1).setAngle(0).setAlpha(1);
    if (activityId === 0 || activityId === 1) {
      // Standing safely on the foreground sidewalk
      this.pip.setLayout(this.stageX(0.36), this.stageY(0.95), h);
      this.ellie.setLayout(this.stageX(0.62), this.stageY(0.95), h * 1.04);
    } else if (activityId === 2) {
      // Near entrance to the queue on the right
      this.pip.setLayout(this.stageX(0.62), this.stageY(0.88), h);
      this.ellie.setLayout(this.stageX(0.76), this.stageY(0.88), h * 1.04);
    } else if (activityId === 3) {
      // At the ticket counter
      this.pip.setLayout(this.stageX(0.34), this.stageY(0.86), h);
      this.ellie.setLayout(this.stageX(0.50), this.stageY(0.88), h * 1.04);
    } else if (activityId === 4) {
      // Near the No Littering sign in the waiting area
      this.pip.setLayout(this.stageX(0.28), this.stageY(0.88), h);
      this.ellie.setLayout(this.stageX(0.46), this.stageY(0.88), h * 1.04);
    } else if (activityId === 5) {
      // Near the waiting bench with the superhero action figure
      this.pip.setLayout(this.stageX(0.26), this.stageY(0.88), h);
      this.ellie.setLayout(this.stageX(0.45), this.stageY(0.88), h * 1.04);
    } else if (activityId === 6) {
      // Holding snack wrapper near the waiting area & rubbish bin
      this.pip.setLayout(this.stageX(0.28), this.stageY(0.88), h);
      this.ellie.setLayout(this.stageX(0.46), this.stageY(0.88), h * 1.04);
    } else if (activityId === 7 || activityId === 8) {
      // Behind the yellow safety line on the platform
      this.pip.setLayout(this.stageX(0.27), this.stageY(0.95), h);
      this.ellie.setLayout(this.stageX(0.43), this.stageY(0.95), h * 1.04);
    } else if (activityId === 9) {
      // Inside stationary bus: Pip seated on seat, Ellie nearby
      this.pip.setLayout(this.stageX(0.34), this.stageY(0.86), h * 0.96);
      this.ellie.setLayout(this.stageX(0.54), this.stageY(0.92), h * 1.02);
    } else if (activityId === 10) {
      // Inside traveling bus looking out at destination signs
      this.pip.setLayout(this.stageX(0.34), this.stageY(0.90), h * 0.96);
      this.ellie.setLayout(this.stageX(0.64), this.stageY(0.90), h * 1.02);
    }

    this.pip.setVisible(true);
    this.ellie.setVisible(true);
    this.pipBubble.syncToMascot(true);
    this.ellieBubble.syncToMascot(true);
  }

  // --- Environment A: Bus Station Entrance ---
  private buildEntranceEnvironment(withTraffic: boolean): void {
    const { width } = this.scale;

    // Illustrated Pedestrian Traffic Signal Post beside the crossing
    const sigX = this.stageX(0.75);
    const sigY = this.stageY(0.76);
    const sigContainer = this.add.container(sigX, sigY).setDepth(22);
    const post = this.add.graphics();
    post.fillStyle(0x5b6770, 1);
    post.fillRoundedRect(-5, -92, 10, 96, 4);
    post.lineStyle(2.5, 0x3b2412, 1);
    post.strokeRoundedRect(-5, -92, 10, 96, 4);

    // Signal housing box
    drawRoundedBox(post, -22, -148, 44, 72, 12, 0x3b424c, 0x261a10, 3);
    this.trafficLightRed = this.add.circle(0, -128, 12, 0xff4d4d, 1);
    this.trafficLightGreen = this.add.circle(0, -96, 12, 0x2a5738, 0.55);
    this.trafficLightLabel = this.add
      .text(0, -162, 'WAIT', {
        fontFamily: FONT_DISPLAY,
        fontSize: '15px',
        color: '#ffffff',
        backgroundColor: '#d94848',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5);

    sigContainer.add([post, this.trafficLightRed, this.trafficLightGreen, this.trafficLightLabel]);
    this.stageLayer.add(sigContainer);
    this.envObjects.push(sigContainer);

    if (withTraffic) {
      // Animated cars cruising along the town road
      const carScale = Math.min(0.42, Math.max(0.24, width / 3200));
      const car1 = this.add
        .image(this.stageX(0.15), this.stageY(0.74), 'prop_town_car')
        .setOrigin(0.5, 1)
        .setScale(carScale)
        .setDepth(20);
      const car2 = this.add
        .image(this.stageX(0.86), this.stageY(0.67), 'prop_town_car')
        .setOrigin(0.5, 1)
        .setScale(carScale * 0.92)
        .setFlipX(true)
        .setTint(0xffd26a)
        .setDepth(18);
      this.stageLayer.add([car2, car1]);
      this.envObjects.push(car1, car2);
      this.activeCarSprites = [
        { sprite: car1, speed: width * 0.14, dir: 1 },
        { sprite: car2, speed: width * 0.12, dir: -1 },
      ];
    }
  }

  // --- Environment B: Bus Station Interior (Activities 2-6) ---
  private buildInteriorQueueEnvironment(): void {
    const h = this.charHeight();
    // Ticket clerk behind the left counter
    this.ticketClerk = this.add
      .image(this.stageX(0.21), this.stageY(0.66), 'npc_ticket_clerk')
      .setOrigin(0.5, 1)
      .setScale((h * 0.78) / 500)
      .setDepth(16);

    // Waiting passengers in a tidy queue
    const p1 = this.add
      .image(this.stageX(0.32), this.stageY(0.82), 'npc_passenger_1')
      .setOrigin(0.5, 1)
      .setScale((h * 0.94) / 500)
      .setDepth(22);
    const p2 = this.add
      .image(this.stageX(0.45), this.stageY(0.84), 'npc_passenger_2')
      .setOrigin(0.5, 1)
      .setScale((h * 0.94) / 500)
      .setDepth(24);

    this.queuePassengers = [p1, p2];
    this.stageLayer.add([this.ticketClerk, p1, p2]);
    this.envObjects.push(this.ticketClerk, p1, p2);
  }

  private buildInteriorTicketEnvironment(): void {
    const h = this.charHeight();
    this.ticketClerk = this.add
      .image(this.stageX(0.21), this.stageY(0.66), 'npc_ticket_clerk')
      .setOrigin(0.5, 1)
      .setScale((h * 0.8) / 500)
      .setDepth(16);

    const deskTicket = this.add
      .image(this.stageX(0.25), this.stageY(0.67), 'prop_bus_ticket')
      .setScale(0.22)
      .setDepth(26);
    this.tweens.add({
      targets: deskTicket,
      y: deskTicket.y - 6,
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.InOut',
    });

    this.stageLayer.add([this.ticketClerk, deskTicket]);
    this.envObjects.push(this.ticketClerk, deskTicket);
    this.toyProp = deskTicket; // reuse prop slot for ticket flight animation
  }

  private buildInteriorSignsEnvironment(): void {
    const h = this.charHeight();
    this.signProp = this.add
      .image(this.stageX(0.68), this.stageY(0.84), 'prop_no_littering_sign')
      .setOrigin(0.5, 1)
      .setScale((h * 0.78) / 248)
      .setDepth(24);

    this.binProp = this.add
      .image(this.stageX(0.82), this.stageY(0.86), 'prop_rubbish_bin')
      .setOrigin(0.5, 1)
      .setScale((h * 0.56) / 246)
      .setDepth(24);

    this.stageLayer.add([this.signProp, this.binProp]);
    this.envObjects.push(this.signProp, this.binProp);
  }

  private buildInteriorLostToyEnvironment(): void {
    const h = this.charHeight();
    // Station employee at center Lost-and-Found desk
    this.ticketClerk = this.add
      .image(this.stageX(0.50), this.stageY(0.67), 'npc_ticket_clerk')
      .setOrigin(0.5, 1)
      .setScale((h * 0.72) / 500)
      .setDepth(16);

    // Lost-and-Found desk label
    const deskSign = this.add
      .text(this.stageX(0.50), this.stageY(0.68), 'Lost & Found', {
        fontFamily: FONT_DISPLAY,
        fontSize: '15px',
        color: '#ffffff',
        backgroundColor: '#2a7ec2',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(22);

    // Colorful superhero action figure sitting on the right wooden bench
    this.toyProp = this.add
      .image(this.stageX(0.75), this.stageY(0.72), 'prop_action_figure')
      .setOrigin(0.5, 1)
      .setScale((h * 0.52) / 248)
      .setDepth(26);
    this.tweens.add({
      targets: this.toyProp,
      y: this.toyProp.y - 6,
      duration: 650,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.InOut',
    });

    // Young squirrel passenger (enters during visual consequence!)
    const youngH = h * 0.82;
    const youngContainer = this.add.container(this.stageX(1.12), this.stageY(0.86)).setDepth(30);
    const youngSprite = this.add
      .image(0, 0, 'npc_young_passenger')
      .setOrigin(0.5, 1)
      .setScale(youngH / 448);
    youngContainer.add(youngSprite);
    this.youngNpc = {
      container: youngContainer,
      sprite: youngSprite,
      bodyHeight: youngH,
      getBodyHeight: () => youngH,
    };

    this.stageLayer.add([this.ticketClerk, deskSign, this.toyProp, youngContainer]);
    this.envObjects.push(this.ticketClerk, deskSign, this.toyProp, youngContainer);
  }

  private buildInteriorCleanEnvironment(): void {
    const h = this.charHeight();
    // Green rubbish bin on the right
    this.binProp = this.add
      .image(this.stageX(0.76), this.stageY(0.86), 'prop_rubbish_bin')
      .setOrigin(0.5, 1)
      .setScale((h * 0.58) / 246)
      .setDepth(24);

    // Crinkled snack wrapper held next to Ellie
    this.wrapperProp = this.add
      .image(this.stageX(0.53), this.stageY(0.74), 'prop_snack_wrapper')
      .setScale((h * 0.28) / 248)
      .setAngle(-12)
      .setDepth(36);
    this.tweens.add({
      targets: this.wrapperProp,
      angle: { from: -16, to: -6 },
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.InOut',
    });

    this.stageLayer.add([this.binProp, this.wrapperProp]);
    this.envObjects.push(this.binProp, this.wrapperProp);
  }

  // --- Environment C: Bus Boarding Area (Activities 7-8) ---
  private buildBoardingWaitEnvironment(): void {
    const busScale = Math.min(0.86, Math.max(0.48, this.scale.width / 1500));
    // Bus approaching slowly from the right edge
    this.busSprite = this.add
      .image(this.stageX(0.95), this.stageY(0.75), 'prop_town_bus')
      .setOrigin(0.5, 1)
      .setScale(busScale)
      .setDepth(18);

    // Subtle approach bob
    this.tweens.add({
      targets: this.busSprite,
      x: this.stageX(0.84),
      duration: 1800,
      ease: 'Sine.Out',
    });

    this.stageLayer.add(this.busSprite);
    this.envObjects.push(this.busSprite);
  }

  private buildBoardingExitEnvironment(): void {
    const h = this.charHeight();
    const busScale = Math.min(0.88, Math.max(0.5, this.scale.width / 1450));
    // Stopped bus at the platform
    this.busSprite = this.add
      .image(this.stageX(0.62), this.stageY(0.75), 'prop_town_bus')
      .setOrigin(0.5, 1)
      .setScale(busScale)
      .setDepth(18);

    // Passengers waiting inside/by the open bus door to exit
    const p1 = this.add
      .image(this.stageX(0.55), this.stageY(0.75), 'npc_passenger_1')
      .setOrigin(0.5, 1)
      .setScale((h * 0.84) / 500)
      .setDepth(22);
    const p2 = this.add
      .image(this.stageX(0.63), this.stageY(0.75), 'npc_passenger_2')
      .setOrigin(0.5, 1)
      .setScale((h * 0.84) / 500)
      .setDepth(21);

    this.queuePassengers = [p1, p2];
    this.stageLayer.add([this.busSprite, p1, p2]);
    this.envObjects.push(this.busSprite, p1, p2);
  }

  // --- Environment D: Bus Interior (Activities 9-10) ---
  private buildBusInteriorSeatEnvironment(): void {
    const h = this.charHeight();
    const elderH = h * 1.0;
    const elderContainer = this.add.container(this.stageX(0.78), this.stageY(0.93)).setDepth(34);
    const elderSprite = this.add
      .image(0, 0, 'npc_elderly_passenger')
      .setOrigin(0.5, 1)
      .setScale(elderH / 465);
    elderContainer.add(elderSprite);
    this.elderlyNpc = {
      container: elderContainer,
      sprite: elderSprite,
      bodyHeight: elderH,
      getBodyHeight: () => elderH,
    };

    this.stageLayer.add(elderContainer);
    this.envObjects.push(elderContainer);
  }

  private buildBusInteriorDestinationEnvironment(): void {
    // Stylized scrolling scenery bushes visible through the upper bus windows
    const winY = this.stageY(0.41);
    for (let i = 0; i < 4; i++) {
      const treeC = this.add.container(this.stageX(0.2 + i * 0.22), winY).setDepth(10);
      const g = this.add.graphics();
      g.fillStyle(0x7ac76c, 0.85);
      g.fillCircle(0, 0, 24);
      g.fillCircle(-16, 8, 18);
      g.fillCircle(16, 8, 18);
      g.fillStyle(0x8d5b34, 0.85);
      g.fillRect(-5, 16, 10, 18);
      treeC.add(g);
      this.stageLayer.add(treeC);
      this.envObjects.push(treeC);
      this.busWindowTrees.push(treeC);
    }

    // Clear Destination Stop Sign visible through the bus window!
    const signX = this.stageX(0.50);
    const signY = this.stageY(0.28);
    const signContainer = this.add.container(signX, signY).setDepth(24);
    this.busWindowSignBg = this.add.graphics();
    drawRoundedBox(this.busWindowSignBg, -118, -32, 236, 64, 16, 0xfff8e7, 0xe07a32, 4);
    const stopTag = this.add
      .text(0, -15, 'BUS STOP', {
        fontFamily: FONT_BODY,
        fontSize: '12px',
        color: '#8c5a32',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);
    this.busWindowSignText = this.add
      .text(0, 9, 'SCHOOL', {
        fontFamily: FONT_DISPLAY,
        fontSize: '26px',
        color: '#d9532f',
      })
      .setOrigin(0.5);
    signContainer.add([this.busWindowSignBg, stopTag, this.busWindowSignText]);

    this.stageLayer.add(signContainer);
    this.envObjects.push(signContainer);
    this.busMoving = false;
  }

  // =========================================================================
  // VISUAL CONSEQUENCE ANIMATIONS (ALL 10 ACTIVITIES)
  // =========================================================================

  private playVisualConsequence(activity: BusActivityDef, onDone: () => void): void {
    switch (activity.id) {
      case 1:
        this.consequenceCrossRoad(onDone);
        break;
      case 2:
        this.consequenceJoinQueue(onDone);
        break;
      case 3:
        this.consequenceBuyTicket(onDone);
        break;
      case 4:
        this.consequenceHighlightSign(onDone);
        break;
      case 5:
        this.consequenceReturnToy(activity, onDone);
        break;
      case 6:
        this.consequenceThrowWrapper(onDone);
        break;
      case 7:
        this.consequenceBusArrives(onDone);
        break;
      case 8:
        this.consequencePassengersExitAndBoard(onDone);
        break;
      case 9:
        this.consequenceOfferSeat(activity, onDone);
        break;
      case 10:
        this.consequenceReachTownPark(onDone);
        break;
      default:
        this.addEnvTimer(700, onDone);
        break;
    }
  }

  private consequenceCrossRoad(onDone: () => void): void {
    // 1. Traffic signal changes to Green WALK and cars stop before crosswalk
    this.trafficStopped = true;
    this.trafficLightRed?.setFillStyle(0x5c2626, 0.45);
    this.trafficLightGreen?.setFillStyle(0x3ec46d, 1);
    this.trafficLightLabel?.setText('WALK').setStyle({ backgroundColor: '#269b4e' });

    // Move cars cleanly off the crosswalk to stop safely
    for (const c of this.activeCarSprites) {
      const stopX = c.dir === 1 ? this.stageX(0.18) : this.stageX(0.84);
      this.tweens.add({
        targets: c.sprite,
        x: stopX,
        duration: 500,
        ease: 'Quad.Out',
      });
    }

    // 2. Pip & Ellie look both ways (gentle tilt left then right)
    this.addEnvTimer(450, () => {
      this.tweens.add({
        targets: [this.pip.container, this.ellie.container],
        angle: -5,
        duration: 200,
        yoyo: true,
        onComplete: () => {
          this.tweens.add({
            targets: [this.pip.container, this.ellie.container],
            angle: 5,
            duration: 200,
            yoyo: true,
            onComplete: () => {
              this.pip.container.setAngle(0);
              this.ellie.container.setAngle(0);
              // 3. Cross safely across the zebra crossing together!
              this.tweens.add({
                targets: this.pip.container,
                x: this.stageX(0.44),
                y: this.stageY(0.56),
                scaleX: 0.78,
                scaleY: 0.78,
                duration: 1100,
                ease: 'Sine.InOut',
              });
              this.tweens.add({
                targets: this.ellie.container,
                x: this.stageX(0.56),
                y: this.stageY(0.56),
                scaleX: 0.78,
                scaleY: 0.78,
                duration: 1100,
                ease: 'Sine.InOut',
                onComplete: () => {
                  this.spawnSparkles(this.stageX(0.5), this.stageY(0.45), 6);
                  onDone();
                },
              });
            },
          });
        },
      });
    });
  }

  private consequenceJoinQueue(onDone: () => void): void {
    // Pip & Ellie step neatly to the end of the queue
    this.tweens.add({
      targets: this.pip.container,
      x: this.stageX(0.57),
      y: this.stageY(0.86),
      duration: 550,
      ease: 'Sine.Out',
    });
    this.tweens.add({
      targets: this.ellie.container,
      x: this.stageX(0.70),
      y: this.stageY(0.87),
      duration: 550,
      ease: 'Sine.Out',
      onComplete: () => {
        // Passengers move forward naturally and leave after getting tickets
        const [p1, p2] = this.queuePassengers;
        if (p1) {
          this.tweens.add({
            targets: p1,
            x: this.stageX(-0.08),
            alpha: 0,
            duration: 650,
            ease: 'Sine.In',
          });
        }
        if (p2) {
          this.tweens.add({
            targets: p2,
            x: this.stageX(0.32),
            duration: 500,
            delay: 200,
            ease: 'Sine.InOut',
            onComplete: () => {
              this.tweens.add({
                targets: p2,
                x: this.stageX(-0.08),
                alpha: 0,
                duration: 600,
                delay: 200,
                ease: 'Sine.In',
              });
            },
          });
        }

        // Pip & Ellie reach the ticket counter
        this.addEnvTimer(850, () => {
          this.tweens.add({
            targets: this.pip.container,
            x: this.stageX(0.34),
            y: this.stageY(0.85),
            duration: 650,
            ease: 'Sine.InOut',
          });
          this.tweens.add({
            targets: this.ellie.container,
            x: this.stageX(0.50),
            y: this.stageY(0.87),
            duration: 650,
            ease: 'Sine.InOut',
            onComplete: () => {
              this.spawnSparkles(this.stageX(0.34), this.stageY(0.7), 6);
              onDone();
            },
          });
        });
      },
    });
  }

  private consequenceBuyTicket(onDone: () => void): void {
    const ticket = this.toyProp;
    if (ticket) {
      this.tweens.killTweensOf(ticket);
      // Ticket pops from clerk to Pip, then flies into the top HUD Ticket Badge!
      this.tweens.add({
        targets: ticket,
        x: this.pip.container.x,
        y: this.pip.container.y - this.charHeight() * 0.55,
        scale: 0.36,
        duration: 550,
        ease: 'Back.Out',
        onComplete: () => {
          this.spawnSparkles(ticket.x, ticket.y, 7);
          audioManager.playStar();
          this.tweens.add({
            targets: ticket,
            x: this.ticketHudBadge.x,
            y: this.ticketHudBadge.y,
            scale: 0.14,
            alpha: 0.2,
            duration: 550,
            delay: 250,
            ease: 'Quad.InOut',
            onComplete: () => {
              ticket.setVisible(false);
              this.hasTicket = true;
              this.updateProgressHud();
              this.tweens.add({
                targets: this.ticketHudBadge,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 180,
                yoyo: true,
                ease: 'Back.Out',
              });
              onDone();
            },
          });
        },
      });
    } else {
      this.hasTicket = true;
      this.updateProgressHud();
      this.addEnvTimer(600, onDone);
    }
  }

  private consequenceHighlightSign(onDone: () => void): void {
    if (this.signProp) {
      this.tweens.add({
        targets: this.signProp,
        scaleX: this.signProp.scaleX * 1.16,
        scaleY: this.signProp.scaleY * 1.16,
        duration: 320,
        yoyo: true,
        repeat: 1,
        ease: 'Sine.InOut',
      });
      const meaningTag = this.add
        .text(this.signProp.x, this.signProp.y - this.charHeight() * 0.85, 'No Littering!', {
          fontFamily: FONT_DISPLAY,
          fontSize: '20px',
          color: '#ffffff',
          backgroundColor: '#d94848',
          padding: { x: 10, y: 4 },
        })
        .setOrigin(0.5)
        .setDepth(45);
      this.stageLayer.add(meaningTag);
      this.envObjects.push(meaningTag);
      this.spawnSparkles(this.signProp.x, this.signProp.y - 50, 6);
    }

    // Highlight the nearby rubbish bin too
    this.addEnvTimer(550, () => {
      if (this.binProp) {
        const ring = this.add
          .circle(this.binProp.x, this.binProp.y - 45, 52, COLORS.greenBtn, 0.22)
          .setStrokeStyle(4, COLORS.greenBtn, 0.9)
          .setDepth(23);
        this.stageLayer.add(ring);
        this.envObjects.push(ring);
        this.tweens.add({
          targets: ring,
          scaleX: 1.18,
          scaleY: 1.18,
          alpha: 0.6,
          duration: 420,
          yoyo: true,
          repeat: 1,
          onComplete: () => onDone(),
        });
      } else {
        onDone();
      }
    });
  }

  private consequenceReturnToy(activity: BusActivityDef, onDone: () => void): void {
    const toy = this.toyProp;
    if (toy) {
      this.tweens.killTweensOf(toy);
      // 1. Move action figure to the Lost-and-Found desk
      this.tweens.add({
        targets: toy,
        x: this.stageX(0.50),
        y: this.stageY(0.66),
        duration: 650,
        ease: 'Sine.InOut',
      });
    }

    // 2. Pip & Ellie walk toward Lost-and-Found
    this.tweens.add({
      targets: this.pip.container,
      x: this.stageX(0.32),
      y: this.stageY(0.84),
      duration: 600,
      ease: 'Sine.Out',
    });
    this.tweens.add({
      targets: this.ellie.container,
      x: this.stageX(0.45),
      y: this.stageY(0.86),
      duration: 600,
      ease: 'Sine.Out',
    });

    // 3. Young squirrel passenger arrives happily at Lost-and-Found
    this.addEnvTimer(650, () => {
      if (this.youngNpc) {
        this.tweens.add({
          targets: this.youngNpc.container,
          x: this.stageX(0.68),
          duration: 700,
          ease: 'Back.Out',
          onComplete: () => {
            // Return toy to young passenger with sparkles
            if (toy && this.youngNpc) {
              this.tweens.add({
                targets: toy,
                x: this.youngNpc.container.x - 24,
                y: this.youngNpc.container.y - this.youngNpc.bodyHeight * 0.45,
                duration: 420,
                ease: 'Back.Out',
                onComplete: () => {
                  this.spawnSparkles(toy.x, toy.y, 8);
                  audioManager.playStar();
                  this.pip.setMood('celebrating');
                  if (activity.npcThankYou && this.youngNpc) {
                    this.speakNpc(this.youngNpc, activity.npcThankYou.text);
                  }
                  onDone();
                },
              });
            } else {
              onDone();
            }
          },
        });
      } else {
        onDone();
      }
    });
  }

  private consequenceThrowWrapper(onDone: () => void): void {
    const binX = this.binProp ? this.binProp.x : this.stageX(0.76);
    const binY = this.binProp ? this.binProp.y : this.stageY(0.86);

    // Ellie walks over to the rubbish bin with the wrapper
    this.tweens.add({
      targets: this.ellie.container,
      x: binX - 74,
      duration: 650,
      ease: 'Sine.InOut',
    });

    if (this.wrapperProp) {
      this.tweens.killTweensOf(this.wrapperProp);
      this.tweens.add({
        targets: this.wrapperProp,
        x: binX,
        y: binY - this.charHeight() * 0.56,
        duration: 650,
        ease: 'Sine.InOut',
        onComplete: () => {
          // Drop cleanly into the bin
          this.tweens.add({
            targets: this.wrapperProp,
            y: binY - 34,
            scale: 0.04,
            alpha: 0,
            duration: 320,
            ease: 'Quad.In',
            onComplete: () => {
              this.spawnSparkles(binX, binY - 64, 8);
              audioManager.playStar();
              onDone();
            },
          });
        },
      });
    } else {
      this.addEnvTimer(700, onDone);
    }
  }

  private consequenceBusArrives(onDone: () => void): void {
    // Pip & Ellie remain safely behind the yellow line while bus pulls in and stops completely
    if (this.busSprite) {
      this.tweens.killTweensOf(this.busSprite);
      this.tweens.add({
        targets: this.busSprite,
        x: this.stageX(0.64),
        duration: 1100,
        ease: 'Cubic.Out',
        onComplete: () => {
          // Doors open glow after complete stop
          const doorTag = this.add
            .text(this.stageX(0.58), this.stageY(0.56), 'Doors Open!', {
              fontFamily: FONT_DISPLAY,
              fontSize: '18px',
              color: '#ffffff',
              backgroundColor: '#269b4e',
              padding: { x: 10, y: 4 },
            })
            .setOrigin(0.5)
            .setDepth(42);
          this.stageLayer.add(doorTag);
          this.envObjects.push(doorTag);
          this.spawnSparkles(this.stageX(0.58), this.stageY(0.62), 7);
          onDone();
        },
      });
    } else {
      this.addEnvTimer(700, onDone);
    }
  }

  private consequencePassengersExitAndBoard(onDone: () => void): void {
    // 1. Pip & Ellie wait politely beside the boarding area while passengers exit
    const [p1, p2] = this.queuePassengers;
    if (p1) {
      this.tweens.add({
        targets: p1,
        x: this.stageX(0.95),
        y: this.stageY(0.88),
        alpha: 0,
        duration: 850,
        ease: 'Sine.InOut',
      });
    }
    if (p2) {
      this.tweens.add({
        targets: p2,
        x: this.stageX(0.98),
        y: this.stageY(0.88),
        alpha: 0,
        duration: 850,
        delay: 240,
        ease: 'Sine.InOut',
      });
    }

    // 2. Once doorway is clear, Pip & Ellie board smoothly side-by-side
    this.addEnvTimer(950, () => {
      this.tweens.add({
        targets: this.pip.container,
        x: this.stageX(0.51),
        y: this.stageY(0.77),
        scaleX: 0.84,
        scaleY: 0.84,
        duration: 750,
        ease: 'Sine.InOut',
      });
      this.tweens.add({
        targets: this.ellie.container,
        x: this.stageX(0.62),
        y: this.stageY(0.77),
        scaleX: 0.84,
        scaleY: 0.84,
        duration: 750,
        ease: 'Sine.InOut',
        onComplete: () => {
          this.spawnSparkles(this.stageX(0.56), this.stageY(0.64), 7);
          onDone();
        },
      });
    });
  }

  private consequenceOfferSeat(activity: BusActivityDef, onDone: () => void): void {
    // Pip moves warmly to another available seat while elderly passenger sits down
    this.tweens.add({
      targets: this.pip.container,
      x: this.stageX(0.18),
      y: this.stageY(0.86),
      duration: 600,
      ease: 'Sine.InOut',
    });

    if (this.elderlyNpc) {
      this.tweens.add({
        targets: this.elderlyNpc.container,
        x: this.stageX(0.36),
        y: this.stageY(0.86),
        duration: 750,
        delay: 180,
        ease: 'Sine.InOut',
        onComplete: () => {
          this.spawnSparkles(this.stageX(0.36), this.stageY(0.66), 8);
          audioManager.playStar();
          this.pip.setMood('celebrating');
          if (activity.npcThankYou && this.elderlyNpc) {
            this.speakNpc(this.elderlyNpc, activity.npcThankYou.text);
          }
          onDone();
        },
      });
    } else {
      this.addEnvTimer(700, onDone);
    }
  }

  private consequenceReachTownPark(onDone: () => void): void {
    // Bus resumes traveling gently, scenery scrolls, sign changes to TOWN PARK, bus stops!
    this.busMoving = true;
    this.addEnvTimer(1050, () => {
      if (this.busWindowSignText && this.busWindowSignBg) {
        this.busWindowSignBg.clear();
        drawRoundedBox(this.busWindowSignBg, -118, -32, 236, 64, 16, 0xdcf7e3, COLORS.greenBtn, 4);
        this.busWindowSignText.setText('TOWN PARK').setColor('#1f7a3f');
      }
      this.busMoving = false;
      this.spawnSparkles(this.stageX(0.5), this.stageY(0.3), 10);
      audioManager.playStar();
      this.pip.setMood('celebrating');
      this.ellie.setMood('celebrating');
      onDone();
    });
  }

  // =========================================================================
  // TOWN PARK FINALE & VICTORY TRANSITION
  // =========================================================================

  private startFinaleSequence(): void {
    this.phase = 'finale';
    this.inputLocked = true;
    this.hideAllBubbles(true);
    this.clearBottomActions();
    this.updateProgressHud();

    this.transitionEnvironment('town_park', () => {
      const h = this.charHeight(1.06);
      this.pip.setLayout(this.stageX(0.36), this.stageY(0.93), h);
      this.ellie.setLayout(this.stageX(0.64), this.stageY(0.93), h * 1.04);
      this.pip.setVisible(true);
      this.ellie.setVisible(true);
      this.spawnSparkles(this.stageX(0.5), this.stageY(0.45), 14);
      audioManager.playComplete();
      this.showFinaleStep(0);
    });
  }

  private showFinaleStep(idx: number): void {
    this.phase = 'finale';
    this.finaleIndex = idx;
    this.inputLocked = false;

    const line = BUS_FINALE_LINES[idx];
    if (!line) {
      this.goToVictoryScreen();
      return;
    }

    if (line.ellieMood) this.ellie.setMood(line.ellieMood, { loop: line.ellieMood === 'celebrating' });
    if (line.pipMood) this.pip.setMood(line.pipMood, { loop: line.pipMood === 'celebrating' });

    if (line.speaker === 'ellie') {
      this.speakEllie(line.text);
    } else {
      this.speakPip(line.text);
    }

    const isLast = idx >= BUS_FINALE_LINES.length - 1;
    this.showBottomSingleButton(
      isLast ? 'See My Award!' : 'Next',
      COLORS.greenBtn,
      COLORS.greenBtnDark,
      () => {
        if (isLast) {
          this.goToVictoryScreen();
        } else {
          this.showFinaleStep(idx + 1);
        }
      }
    );
    this.syncGameState();
  }

  private goToVictoryScreen(): void {
    const completionData: CompletionData = {
      level: 'bus_station',
      mistakes: this.mistakes,
      stars: 3,
      totalUnitsCollected: this.completedActivities.size,
      tasksCompleted: this.completedActivities.size,
      totalTasks: BUS_ACTIVITIES.length,
      completedList: [],
    };
    transitionToScene(this, 'CompletionScene', completionData);
  }

  // =========================================================================
  // SPARKLE FX
  // =========================================================================

  private spawnSparkles(cx: number, cy: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const star = this.add
        .image(
          cx + Phaser.Math.Between(-36, 36),
          cy + Phaser.Math.Between(-24, 24),
          'gold_star'
        )
        .setScale(0.06)
        .setDepth(50);
      this.fxLayer.add(star);
      this.tweens.add({
        targets: star,
        y: star.y - Phaser.Math.Between(28, 64),
        x: star.x + Phaser.Math.Between(-28, 28),
        scale: Phaser.Math.FloatBetween(0.11, 0.17),
        alpha: 0,
        duration: Phaser.Math.Between(520, 820),
        ease: 'Quad.Out',
        onComplete: () => star.destroy(),
      });
    }
  }

  // =========================================================================
  // PAUSE / RESUME / RESTART MODAL
  // =========================================================================

  private openPauseModal(): void {
    if (this.pauseModal || this._transitioning) return;
    this.phaseBeforePause = this.phase;
    this.phase = 'paused';

    // Pause only existing stage/character tweens so Pause Modal buttons still animate & fire!
    this.pausedTweens = this.tweens.getTweens().filter((tw) => tw.isPlaying());
    for (const tw of this.pausedTweens) {
      tw.pause();
    }
    this.time.paused = true;
    this.pipBubble.setPaused(true);
    this.ellieBubble.setPaused(true);
    this.npcBubble?.setPaused(true);
    this.syncGameState();

    const { width, height } = this.scale;
    const root = this.add.container(0, 0).setDepth(420);
    const backdrop = this.add
      .rectangle(width / 2, height / 2, width, height, 0x2d4a62, 0.5)
      .setInteractive();
    root.add(backdrop);

    const cardW = Math.min(410, width - 36);
    const cardH = Math.min(390, height - 40);
    const card = this.add.container(width / 2, height / 2);
    root.add(card);

    const g = this.add.graphics();
    g.fillStyle(0x472f1a, 0.25);
    g.fillRoundedRect(-cardW / 2 + 4, -cardH / 2 + 8, cardW, cardH, 28);
    drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 28, COLORS.creamPanel, COLORS.creamBorder, 5);
    card.add(g);

    const title = this.add
      .text(0, -cardH / 2 + 42, 'Paused', {
        fontFamily: FONT_DISPLAY,
        fontSize: '36px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    card.add(title);

    const btnW = Math.min(250, cardW - 60);
    const btnH = 48;

    const resumeBtn = createPillButton(this, {
      x: 0,
      y: -58,
      width: btnW,
      height: btnH,
      label: 'Resume',
      fillColor: COLORS.greenBtn,
      shadowColor: COLORS.greenBtnDark,
      fontSize: 23,
      onClick: () => this.closePauseModal(),
    });

    const restartBtn = createPillButton(this, {
      x: 0,
      y: 6,
      width: btnW,
      height: btnH,
      label: 'Restart Adventure',
      fillColor: COLORS.orangeBtn,
      shadowColor: COLORS.orangeBtnDark,
      fontSize: 22,
      onClick: () => {
        this.resumePausedTweens();
        this.time.paused = false;
        root.destroy(true);
        this.pauseModal = null;
        this.scene.restart();
      },
    });

    const settingsBtn = createPillButton(this, {
      x: 0,
      y: 70,
      width: btnW,
      height: btnH,
      label: 'Settings',
      fillColor: COLORS.blueBtn,
      shadowColor: COLORS.blueBtnDark,
      fontSize: 22,
      onClick: () => {
        if (this.settingsModal) return;
        this.settingsModal = createSettingsModal(this, () => {
          this.settingsModal = null;
        });
      },
    });

    const mapBtn = createPillButton(this, {
      x: 0,
      y: 134,
      width: btnW,
      height: btnH,
      label: 'Town Map',
      fillColor: 0x9c8b7a,
      shadowColor: 0x766758,
      fontSize: 21,
      onClick: () => {
        this.resumePausedTweens();
        this.time.paused = false;
        root.destroy(true);
        this.pauseModal = null;
        transitionToScene(this, 'TownMapScene');
      },
    });

    card.add([resumeBtn, restartBtn, settingsBtn, mapBtn]);
    this.pauseModal = root;
  }

  private resumePausedTweens(): void {
    for (const tw of this.pausedTweens) {
      if (tw && tw.isPaused()) {
        tw.resume();
      }
    }
    this.pausedTweens = [];
  }

  private closePauseModal(): void {
    if (this.pauseModal) {
      this.pauseModal.destroy(true);
      this.pauseModal = null;
    }
    if (this.settingsModal) {
      this.settingsModal.destroy(true);
      this.settingsModal = null;
    }
    this.phase = this.phaseBeforePause;
    this.time.paused = false;
    this.resumePausedTweens();
    this.pipBubble.setPaused(false);
    this.ellieBubble.setPaused(false);
    this.npcBubble?.setPaused(false);
    this.syncGameState();
  }

  // =========================================================================
  // RESPONSIVE LAYOUT & UPDATE LOOP
  // =========================================================================

  private fitStageBackground(): void {
    const { width, height } = this.scale;
    const playH = Math.max(200, height - this.topBarH - this.bottomBarH);
    const centerY = this.topBarH + playH / 2;
    this.bgImage.setPosition(width / 2, centerY);
    const scaleX = width / this.bgImage.width;
    const scaleY = playH / this.bgImage.height;
    this.bgImage.setScale(Math.max(scaleX, scaleY));
  }

  private layout(): void {
    const { width, height } = this.scale;
    this.topBarH = Math.max(54, Math.min(68, Math.round(height * 0.11)));
    this.bottomBarH = Math.max(84, Math.min(114, Math.round(height * 0.18)));
    this.fitStageBackground();
    this.envTransitionOverlay.setPosition(width / 2, height / 2).setSize(width, height);

    // Top bar plate
    this.topBarBg.clear();
    this.topBarBg.fillStyle(COLORS.creamPanel, 0.96);
    this.topBarBg.fillRect(0, 0, width, this.topBarH);
    this.topBarBg.lineStyle(3, COLORS.creamBorder, 1);
    this.topBarBg.lineBetween(0, this.topBarH, width, this.topBarH);

    const compact = width < 920;
    const btnScale = compact ? 0.84 : 1;
    const midY = this.topBarH / 2;

    this.backBtn.setScale(btnScale).setPosition(14 + 56 * btnScale, midY);
    this.pauseBtn.setScale(btnScale).setPosition(width - 14 - 56 * btnScale, midY);

    this.titleText
      .setFontSize(compact ? '20px' : '26px')
      .setPosition(this.backBtn.x + 68 * btnScale, midY);

    const progScale = compact ? 0.85 : 1;
    const progX = compact ? width * 0.64 : width * 0.62;
    this.progressContainer.setScale(progScale).setPosition(progX, midY);

    const ticketX = compact
      ? this.pauseBtn.x - 98 * btnScale
      : progX + 162 * progScale;
    this.ticketHudBadge.setScale(compact ? 0.8 : 0.95).setPosition(ticketX, midY);

    // Bottom decision tray
    const bottomY = height - this.bottomBarH;
    this.bottomPanelBg.clear();
    this.bottomPanelBg.fillStyle(COLORS.creamPanel, 0.97);
    this.bottomPanelBg.fillRect(0, bottomY, width, this.bottomBarH);
    this.bottomPanelBg.lineStyle(4, COLORS.creamBorder, 1);
    this.bottomPanelBg.lineBetween(0, bottomY, width, bottomY);

    this.bottomActionContainer.setPosition(width / 2, bottomY + this.bottomBarH / 2);

    // Reposition characters and re-sync bubbles cleanly
    if (this.phase === 'intro') {
      this.positionCharactersForActivity(0);
    } else if (this.phase === 'finale') {
      const h = this.charHeight(1.06);
      this.pip.setLayout(this.stageX(0.36), this.stageY(0.93), h);
      this.ellie.setLayout(this.stageX(0.64), this.stageY(0.93), h * 1.04);
    } else if (this.phase === 'decision' || this.phase === 'incorrect_feedback') {
      const act = BUS_ACTIVITIES[this.currentActivityIndex];
      if (act) {
        this.positionCharactersForActivity(act.id);
        if (this.phase === 'decision') {
          this.showDecisionChoices(act);
        }
      }
    }

    this.applyBubbleBounds(this.pipBubble);
    this.applyBubbleBounds(this.ellieBubble);
    if (this.npcBubble) this.applyBubbleBounds(this.npcBubble);
    this.pipBubble.syncToMascot(true);
    this.ellieBubble.syncToMascot(true);
    this.npcBubble?.syncToMascot(true);
  }

  private syncGameState(): void {
    const act = BUS_ACTIVITIES[this.currentActivityIndex];
    updateGameState({
      screen: 'playing',
      sceneName: 'BusStation',
      score: this.completedActivities.size,
      progress: `${this.completedActivities.size}/${BUS_ACTIVITIES.length}`,
      mistakes: this.mistakes,
      phase:
        this.phase === 'paused'
          ? 'paused'
          : this.phase === 'intro'
            ? 'intro'
            : this.phase === 'finale'
              ? 'celebrating'
              : 'playing',
      player: {
        x: Math.round(this.pip?.container.x ?? 0),
        y: Math.round(this.pip?.container.y ?? 0),
      },
      collected: this.hasTicket ? ['bus_ticket'] : [],
      stars: act ? act.id : 10,
    });
  }

  update(_time: number, delta: number): void {
    if (this.phase === 'paused') return;
    const dt = delta / 1000;
    const { width } = this.scale;

    // Animated traffic in Environment A (Bus Station Entrance)
    if (this.currentEnv === 'entrance' && !this.trafficStopped) {
      for (const car of this.activeCarSprites) {
        if (!car.sprite.active) continue;
        car.sprite.x += car.speed * car.dir * dt;
        if (car.dir === 1 && car.sprite.x > width + 140) {
          car.sprite.x = -140;
        } else if (car.dir === -1 && car.sprite.x < -140) {
          car.sprite.x = width + 140;
        }
      }
    }

    // Gentle traveling motion in Environment D (Bus Interior — Activity 10)
    if (this.currentEnv === 'bus_interior' && this.busMoving) {
      this.busSwayTime += dt * 7;
      const playH = Math.max(200, this.scale.height - this.topBarH - this.bottomBarH);
      this.bgImage.y = this.topBarH + playH / 2 + Math.sin(this.busSwayTime) * 2.5;
      for (const tree of this.busWindowTrees) {
        if (!tree.active) continue;
        tree.x -= width * 0.24 * dt;
        if (tree.x < width * 0.08) {
          tree.x = width * 0.92;
        }
      }
    }

    this.pipBubble?.syncToMascot();
    this.ellieBubble?.syncToMascot();
    this.npcBubble?.syncToMascot();
  }
}
