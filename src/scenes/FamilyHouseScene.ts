import { player } from '../services/PlayerService';
import Phaser from 'phaser';
import { COLORS, SHELF_TIER_Y, computeStars } from '../data/gameData';
import {
  HOUSE_DISPLAY_ITEMS,
  HOUSE_INTRO_LINES,
  HOUSE_ITEM_TEXTURES,
  HOUSE_OBJECT_CARDS,
  HOUSE_POSITIVE_FEEDBACK,
  HOUSE_REQUIRED_OBJECT_ORDER,
  HOUSE_SECTION_LABELS,
  HOUSE_TASKS,
  type HouseObjectCardDef,
  type HouseTaskDef,
} from '../data/familyHouseData';
import type { CompletedListSummary, CompletionData, ShelfItemDef } from '../types';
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
import { BellaCharacter } from '../ui/BellaHelper';
import { MascotSpeechBubble } from '../ui/MascotSpeechBubble';

interface HouseItemNode {
  def: ShelfItemDef;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  glowRing: Phaser.GameObjects.Arc;
  homeX: number;
  homeY: number;
  baseScale: number;
  collected: boolean;
  isDragging: boolean;
}

interface SectionSignView {
  rackIndex: 0 | 1;
  tierIndex: 0 | 1 | 2;
  container: Phaser.GameObjects.Container;
}

type HousePhase =
  | 'intro'
  | 'task_intro'
  | 'playing'
  | 'edu_card'
  | 'task_complete'
  | 'paused'
  | 'celebrating';

const queuedHouseTextures = new Set<string>();

export class FamilyHouseScene extends Phaser.Scene {
  public _transitioning = false;
  private phase: HousePhase = 'intro';
  private phaseBeforePause: HousePhase = 'playing';

  private pauseModal: Phaser.GameObjects.Container | null = null;
  private settingsModal: Phaser.GameObjects.Container | null = null;
  private eduCardModal: Phaser.GameObjects.Container | null = null;
  private taskBanner: Phaser.GameObjects.Container | null = null;

  private bgImage!: Phaser.GameObjects.Image;
  private leftShelf!: Phaser.GameObjects.Image;
  private rightShelf!: Phaser.GameObjects.Image;
  private sectionSigns: SectionSignView[] = [];
  private itemNodes: HouseItemNode[] = [];

  // Family House isolated mission state
  private currentTaskIndex = 0;
  private completedTasksCount = 0;
  private collectedForCurrentTask = new Set<string>();
  private collectedAllObjects = new Set<string>();
  private shownEduCards = new Set<string>();
  private totalObjectsCollected = 0;
  private mistakes = 0;
  private wrongAttemptsOnCurrentTask = 0;
  private hintCycleIdx = 0;
  private lastHintTime = 0;
  private feedbackIdx = 0;
  private eduCardPending = false;
  private pendingTaskCompleteAfterCard = false;
  private pendingPostCardSpeech: string | null = null;

  // Top Navigation Bar
  private topBarBg!: Phaser.GameObjects.Graphics;
  private backBtn!: Phaser.GameObjects.Container;
  private missionTitleText!: Phaser.GameObjects.Text;
  private progressPillContainer!: Phaser.GameObjects.Container;
  private progressPillBg!: Phaser.GameObjects.Graphics;
  private progressPillText!: Phaser.GameObjects.Text;
  private pauseBtn!: Phaser.GameObjects.Container;

  // Left Side — Current Task Panel
  private taskPanelRoot!: Phaser.GameObjects.Container;
  private taskPanelBg!: Phaser.GameObjects.Graphics;
  private taskPanelContent!: Phaser.GameObjects.Container;
  private taskStepPillBg!: Phaser.GameObjects.Graphics;
  private taskStepPillText!: Phaser.GameObjects.Text;
  private taskTitleText!: Phaser.GameObjects.Text;
  private taskSituationText!: Phaser.GameObjects.Text;
  private taskInstructionBg!: Phaser.GameObjects.Graphics;
  private taskInstructionText!: Phaser.GameObjects.Text;
  private taskObjProgressBg!: Phaser.GameObjects.Graphics;
  private taskObjProgressText!: Phaser.GameObjects.Text;
  private taskSlotsContainer!: Phaser.GameObjects.Container;
  private taskOverallText!: Phaser.GameObjects.Text;
  private hintBtn!: Phaser.GameObjects.Container;
  private taskPanelW = 248;
  private taskPanelH = 380;

  // Bottom-Left — Pip Mascot & Bella + Comic Speech Bubbles (one speaker at a time)
  private mascot!: MascotCharacter;
  private bella!: BellaCharacter;
  private pipBubble!: MascotSpeechBubble;
  private bellaBubble!: MascotSpeechBubble;

  // Bottom-Right — Visually Distinct Task Collection Basket
  private basketContainer!: Phaser.GameObjects.Container;
  private basketDropRing!: Phaser.GameObjects.Graphics;
  private basketSprite!: Phaser.GameObjects.Image;
  private basketIconsContainer!: Phaser.GameObjects.Container;
  private basketBadge!: Phaser.GameObjects.Container;
  private basketHovering = false;

  // Level Introduction Overlay (Bella & Pip)
  private introActive = false;
  private introIndex = 0;
  private introLockUntil = 0;
  private introBackdrop: Phaser.GameObjects.Rectangle | null = null;
  private introMascot: MascotCharacter | null = null;
  private introBella: BellaCharacter | null = null;
  private introPipBubble: MascotSpeechBubble | null = null;
  private introBellaBubble: MascotSpeechBubble | null = null;
  private introControlsGroup: Phaser.GameObjects.Container | null = null;
  private introActionBtn: Phaser.GameObjects.Container | null = null;
  private introStepDots: Phaser.GameObjects.Arc[] = [];

  constructor() {
    super({ key: 'FamilyHouseScene' });
  }

  init(): void {
    this._transitioning = false;
  }

  preload(): void {
    const needsLoad =
      !this.textures.exists('house_interior_bg') ||
      !this.textures.exists('bella_idle_anim') ||
      !this.textures.exists('task_organizer_box');

    if (needsLoad) {
      const { width, height } = this.scale;
      this.cameras.main.setBackgroundColor(COLORS.creamPanel);
      this.add
        .text(width / 2, height / 2, 'Entering Family House...', {
          fontFamily: FONT_DISPLAY,
          fontSize: '30px',
          color: '#5c3a21',
        })
        .setOrigin(0.5);
    }

    const isQueued = (key: string) =>
      Array.from(this.load.list).some((f) => f.key === key) ||
      Array.from(this.load.inflight).some((f) => f.key === key);

    const qImg = (key: string, url: string) => {
      if (!this.textures.exists(key) && !isQueued(key)) {
        this.load.image(key, url);
      }
    };
    const qSheet = (key: string, url: string) => {
      if (!this.textures.exists(key) && !isQueued(key)) {
        this.load.spritesheet(key, url, { frameWidth: 512, frameHeight: 512 });
      }
    };

    qImg('house_interior_bg', 'assets/backgrounds/house_interior_bg.png');
    qImg('task_organizer_box', 'assets/sprites/task_organizer_box.png');
    qSheet('bella_idle_anim', 'assets/sprites/bella_idle_anim_8x4.png');
    qSheet('bella_celebrate_anim', 'assets/sprites/bella_celebrate_anim_8x4.png');
    const bellaPoses = ['bella_happy', 'bella_greeting', 'bella_talking'];
    for (const key of bellaPoses) {
      qImg(key, `assets/sprites/${key}.png`);
    }
    for (const texKey of HOUSE_ITEM_TEXTURES) {
      qImg(texKey, `assets/sprites/${texKey}.png`);
    }
  }

  create(): void {
    player.begin('family_house');
    if (!this.textures.exists('house_interior_bg') || !this.textures.exists('task_organizer_box')) {
      this.cameras.main.setBackgroundColor(COLORS.creamPanel);
      this.load.once(Phaser.Loader.Events.COMPLETE, () => {
        if (this.scene.isActive('FamilyHouseScene')) {
          this.scene.restart();
        }
      });
      if (!this.load.isLoading()) {
        this.load.start();
      }
      return;
    }
    this._transitioning = false;
    this.phase = 'intro';
    this.phaseBeforePause = 'playing';
    this.time.paused = false;
    this.pauseModal = null;
    this.settingsModal = null;
    this.eduCardModal = null;
    this.taskBanner = null;

    this.introActive = false;
    this.introIndex = 0;
    this.introLockUntil = 0;
    this.introBackdrop = null;
    this.introMascot = null;
    this.introBella = null;
    this.introPipBubble = null;
    this.introBellaBubble = null;
    this.introControlsGroup = null;
    this.introActionBtn = null;
    this.introStepDots = [];

    this.itemNodes = [];
    this.sectionSigns = [];
    this.currentTaskIndex = 0;
    this.completedTasksCount = 0;
    this.collectedForCurrentTask = new Set<string>();
    this.collectedAllObjects = new Set<string>();
    this.shownEduCards = new Set<string>();
    this.totalObjectsCollected = 0;
    this.mistakes = 0;
    this.wrongAttemptsOnCurrentTask = 0;
    this.hintCycleIdx = 0;
    this.lastHintTime = 0;
    this.feedbackIdx = 0;
    this.eduCardPending = false;
    this.pendingTaskCompleteAfterCard = false;
    this.pendingPostCardSpeech = null;
    this.basketHovering = false;

    audioManager.initForScene(this);

    const { width, height } = this.scale;
    this.bgImage = this.add.image(width / 2, height / 2, 'house_interior_bg');
    fitCoverBackground(this.bgImage, width, height);

    // Center Household Storage Shelves & Non-Overlapping Category Plaques
    this.leftShelf = this.add.image(0, 0, 'wooden_shelf').setOrigin(0.5, 0.5).setDepth(10);
    this.rightShelf = this.add.image(0, 0, 'wooden_shelf').setOrigin(0.5, 0.5).setDepth(10);
    this.createSectionSigns();

    // All 14 Interactive Draggable Household Objects
    this.createHouseholdItems();

    // Top Navigation Bar
    this.createTopNavBar();

    // Left-Side Sequential Task Panel (with Hint button)
    this.createTaskPanel();

    // Bottom-Left Characters (Pip + Bella) & Anchored Comic Speech Bubbles
    this.mascot = new MascotCharacter(this, 0, 0, 48);
    this.mascot.setMood('happy');
    this.bella = new BellaCharacter(this, 0, 0, 47);
    this.bella.setMood('idle');
    this.pipBubble = new MascotSpeechBubble(this, this.mascot, 62);
    this.bellaBubble = new MascotSpeechBubble(this, this.bella, 62);

    // Bottom-Right Task Collection Area (visually distinct from draggable Laundry Basket)
    this.createTaskBasket();

    // Drag-and-Drop Handlers
    this.bindDragEvents();

    // Level Introduction Dialogue
    this.createStoryIntro();

    const onResize = () => this.layout();
    this.scale.on('resize', onResize);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', onResize);
      this.time.paused = false;
    });

    this.refreshTaskPanel();
    this.layout();
    this.syncState();
    fadeInScene(this);
  }

  private getCurrentTask(): HouseTaskDef {
    return HOUSE_TASKS[Math.min(this.currentTaskIndex, HOUSE_TASKS.length - 1)];
  }

  // =========================================================================
  // TOP NAVIGATION BAR
  // =========================================================================
  private createTopNavBar(): void {
    this.topBarBg = this.add.graphics().setDepth(68);

    this.backBtn = createPillButton(this, {
      x: 0,
      y: 0,
      width: 118,
      height: 44,
      label: '← Back',
      fillColor: COLORS.orangeBtn,
      shadowColor: COLORS.orangeBtnDark,
      fontSize: 20,
      onClick: () => {
        if (
          this.phase === 'intro' ||
          this.phase === 'celebrating' ||
          this.eduCardModal ||
          this.eduCardPending ||
          this.pauseModal ||
          this._transitioning
        ) {
          return;
        }
        transitionToScene(this, 'TownMapScene');
      },
    }).setDepth(72);

    this.missionTitleText = this.add
      .text(0, 0, 'Family House', {
        fontFamily: FONT_DISPLAY,
        fontSize: '30px',
        color: '#5c3a21',
      })
      .setOrigin(0.5)
      .setDepth(72);

    this.progressPillContainer = this.add.container(0, 0).setDepth(72);
    this.progressPillBg = this.add.graphics();
    this.progressPillText = this.add
      .text(0, 0, 'Tasks: 0/4', {
        fontFamily: FONT_DISPLAY,
        fontSize: '20px',
        color: '#ffffff',
        stroke: '#2f1d0e',
        strokeThickness: 2,
      })
      .setOrigin(0.5);
    this.progressPillContainer.add([this.progressPillBg, this.progressPillText]);
    this.redrawProgressPill();

    this.pauseBtn = createPillButton(this, {
      x: 0,
      y: 0,
      width: 118,
      height: 44,
      label: 'Pause',
      fillColor: COLORS.blueBtn,
      shadowColor: COLORS.blueBtnDark,
      fontSize: 20,
      onClick: () => {
        if (
          this.phase === 'intro' ||
          this.phase === 'celebrating' ||
          this.eduCardModal ||
          this.eduCardPending ||
          this.pauseModal ||
          this._transitioning
        ) {
          return;
        }
        this.openPauseModal();
      },
    }).setDepth(72);
  }

  private redrawProgressPill(): void {
    const total = HOUSE_TASKS.length;
    this.progressPillText.setText(`Tasks: ${this.completedTasksCount}/${total}`);
    this.progressPillBg.clear();
    const fill = this.completedTasksCount >= total ? COLORS.greenBtn : 0x9b7ede;
    drawRoundedBox(this.progressPillBg, -68, -18, 136, 36, 18, fill, 0xffffff, 3);
  }

  // =========================================================================
  // LEFT SIDE — CURRENT TASK PANEL & HINT BUTTON
  // =========================================================================
  private createTaskPanel(): void {
    this.taskPanelRoot = this.add.container(0, 0).setDepth(58);
    this.taskPanelBg = this.add.graphics();
    this.taskPanelRoot.add(this.taskPanelBg);

    // Content container designed in fixed 240x366 local coordinates and scaled cleanly to fit panel
    this.taskPanelContent = this.add.container(0, 0);
    this.taskPanelRoot.add(this.taskPanelContent);

    // 1. Task X of 4 pill
    this.taskStepPillBg = this.add.graphics();
    drawRoundedBox(this.taskStepPillBg, -72, 8, 144, 28, 14, 0x9b7ede, 0xffffff, 2.5);
    this.taskStepPillText = this.add
      .text(0, 22, 'Task 1 of 4', {
        fontFamily: FONT_DISPLAY,
        fontSize: '15.5px',
        color: '#ffffff',
        stroke: '#432d73',
        strokeThickness: 2,
      })
      .setOrigin(0.5);

    // 2. Current task title
    this.taskTitleText = this.add
      .text(0, 56, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '20.5px',
        color: '#5c3a21',
        align: 'center',
        wordWrap: { width: 214 },
      })
      .setOrigin(0.5);

    // 3. Short household situation
    this.taskSituationText = this.add
      .text(0, 95, '', {
        fontFamily: FONT_BODY,
        fontSize: '13px',
        color: '#7c5436',
        fontStyle: 'bold',
        align: 'center',
        lineSpacing: 2,
        wordWrap: { width: 210 },
      })
      .setOrigin(0.5);

    // 4. Instruction card
    this.taskInstructionBg = this.add.graphics();
    drawRoundedBox(this.taskInstructionBg, -108, 120, 216, 58, 14, 0xfffdf6, 0xe3b97b, 2.5);
    this.taskInstructionText = this.add
      .text(0, 149, '', {
        fontFamily: FONT_BODY,
        fontSize: '13.5px',
        color: '#4a2d16',
        fontStyle: 'bold',
        align: 'center',
        lineSpacing: 2,
        wordWrap: { width: 196 },
      })
      .setOrigin(0.5);

    // 5. Objects Found progress card (does NOT reveal object names or icons!)
    this.taskObjProgressBg = this.add.graphics();
    drawRoundedBox(this.taskObjProgressBg, -108, 186, 216, 66, 14, 0xf3ecff, 0xb89ef2, 2.5);
    this.taskObjProgressText = this.add
      .text(0, 204, 'Objects Found: 0/2', {
        fontFamily: FONT_DISPLAY,
        fontSize: '15.5px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    this.taskSlotsContainer = this.add.container(0, 232);

    // 6. Overall task progress summary
    this.taskOverallText = this.add
      .text(0, 268, 'Completed Tasks: 0/4', {
        fontFamily: FONT_BODY,
        fontSize: '13px',
        color: '#269b4e',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    // 7. Free Unlimited Hint Button
    this.hintBtn = createPillButton(this, {
      x: 0,
      y: 310,
      width: 176,
      height: 42,
      label: 'Hint',
      fillColor: COLORS.blueBtn,
      shadowColor: COLORS.blueBtnDark,
      fontSize: 20,
      onClick: () => {
        this.handleHintClick();
      },
    });

    this.taskPanelContent.add([
      this.taskStepPillBg,
      this.taskStepPillText,
      this.taskTitleText,
      this.taskSituationText,
      this.taskInstructionBg,
      this.taskInstructionText,
      this.taskObjProgressBg,
      this.taskObjProgressText,
      this.taskSlotsContainer,
      this.taskOverallText,
      this.hintBtn,
    ]);
  }

  private refreshTaskPanel(): void {
    const task = this.getCurrentTask();
    const foundCount = this.collectedForCurrentTask.size;
    const reqCount = task.requiredObjectIds.length;

    this.taskStepPillText.setText(`Task ${task.taskNumber} of ${HOUSE_TASKS.length}`);
    this.taskTitleText.setText(task.title);
    this.taskSituationText.setText(task.situation);
    this.taskInstructionText.setText(task.instruction);
    this.taskObjProgressText.setText(`Objects Found: ${foundCount}/${reqCount}`);
    this.taskOverallText.setText(
      `Completed Tasks: ${this.completedTasksCount}/${HOUSE_TASKS.length}`
    );

    // Draw clean mystery-slot indicators (filled green check for found, soft dashed/empty circle for remaining)
    this.taskSlotsContainer.removeAll(true);
    const spacing = 42;
    const startX = -((reqCount - 1) * spacing) / 2;
    for (let i = 0; i < reqCount; i++) {
      const sx = startX + i * spacing;
      const filled = i < foundCount;
      const g = this.add.graphics();
      if (filled) {
        g.fillStyle(COLORS.greenBtn, 1);
        g.fillCircle(sx, 0, 14);
        g.lineStyle(2.5, 0xffffff, 1);
        g.strokeCircle(sx, 0, 14);
      } else {
        g.fillStyle(0xffffff, 0.9);
        g.fillCircle(sx, 0, 14);
        g.lineStyle(2.5, 0xb89ef2, 1);
        g.strokeCircle(sx, 0, 14);
      }
      const sym = this.add
        .text(sx, 0, filled ? '✓' : '?', {
          fontFamily: FONT_DISPLAY,
          fontSize: '16px',
          color: filled ? '#ffffff' : '#8d72c9',
        })
        .setOrigin(0.5);
      this.taskSlotsContainer.add([g, sym]);
    }
  }

  private handleHintClick(): void {
    if (
      this.phase !== 'playing' ||
      this.eduCardModal ||
      this.eduCardPending ||
      this.pauseModal ||
      this._transitioning
    ) {
      return;
    }
    const now = this.time.now;
    if (now - this.lastHintTime < 250) return;
    this.lastHintTime = now;

    const clue = this.getNextHintClue();
    if (!clue) return;

    this.mascot.setMood('thinking', { revertAfterMs: 3600 });
    this.speakAs('pip', clue, { autoHideMs: 6500 });
  }

  private getNextHintClue(): string | null {
    const task = this.getCurrentTask();
    const remaining = task.requiredObjectIds.filter((id) => !this.collectedForCurrentTask.has(id));
    if (remaining.length === 0) return null;
    const targetId = remaining[this.hintCycleIdx % remaining.length];
    this.hintCycleIdx += 1;
    return task.hintsByObjectId[targetId] ?? `Look carefully at the shelves for this task!`;
  }

  // =========================================================================
  // CATEGORY HEADERS & INTERACTIVE HOUSEHOLD OBJECTS
  // =========================================================================
  private createSectionSigns(): void {
    for (const s of HOUSE_SECTION_LABELS) {
      const c = this.add.container(0, 0).setDepth(15);
      const txt = this.add
        .text(0, -0.5, s.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: '13.5px',
          color: '#ffffff',
          stroke: '#432d73',
          strokeThickness: 3,
          letterSpacing: 0.8,
        })
        .setOrigin(0.5);

      const w = Math.max(106, Math.ceil(txt.width) + 28);
      const h = 24;
      const g = this.add.graphics();
      g.fillStyle(0x2a180a, 0.24);
      g.fillRoundedRect(-w / 2 + 1.5, -h / 2 + 2.5, w, h, 11);
      // Warm pastel-lavender plaque matching Bella's cozy home palette
      drawRoundedBox(g, -w / 2, -h / 2, w, h, 11, 0x8f73d4, 0xfff8e7, 2.4);
      g.fillStyle(0xbba6f0, 0.48);
      g.fillRoundedRect(-w / 2 + 8, -h / 2 + 3, w - 16, 4, 2);
      g.fillStyle(0xffe699, 0.92);
      g.fillCircle(-w / 2 + 8, 0, 2);
      g.fillCircle(w / 2 - 8, 0, 2);

      c.add([g, txt]);
      this.sectionSigns.push({
        rackIndex: s.rackIndex,
        tierIndex: s.tierIndex,
        container: c,
      });
    }
  }

  private createHouseholdItems(): void {
    for (const def of HOUSE_DISPLAY_ITEMS) {
      const container = this.add.container(0, 0).setDepth(22);

      const glowRing = this.add.circle(0, -32, 38, COLORS.goldGlow, 0);
      container.add(glowRing);

      const sprite = this.add.image(0, 0, def.textureKey).setOrigin(0.5, 1);
      container.add(sprite);

      const hitW = 86;
      const hitH = 92;
      container.setInteractive(
        new Phaser.Geom.Rectangle(-hitW / 2, -hitH + 10, hitW, hitH),
        Phaser.Geom.Rectangle.Contains
      );
      if (container.input) {
        container.input.cursor = 'grab';
      }
      this.input.setDraggable(container);

      const node: HouseItemNode = {
        def,
        container,
        sprite,
        glowRing,
        homeX: 0,
        homeY: 0,
        baseScale: 0.35,
        collected: false,
        isDragging: false,
      };
      container.setData('houseNode', node);

      container.on('pointerover', () => {
        if (node.collected || node.isDragging || this.phase !== 'playing') return;
        glowRing.setFillStyle(COLORS.goldGlow, 0.55);
        this.tweens.add({
          targets: sprite,
          scaleX: node.baseScale * 1.12,
          scaleY: node.baseScale * 1.12,
          duration: 100,
          ease: 'Back.Out',
        });
      });

      container.on('pointerout', () => {
        if (node.isDragging) return;
        glowRing.setFillStyle(COLORS.goldGlow, 0);
        this.tweens.add({
          targets: sprite,
          scaleX: node.baseScale,
          scaleY: node.baseScale,
          duration: 100,
          ease: 'Sine.Out',
        });
      });

      this.itemNodes.push(node);
    }
  }

  // =========================================================================
  // BOTTOM-RIGHT — TASK COLLECTION BASKET (DISTINCT FROM LAUNDRY BASKET)
  // =========================================================================
  private createTaskBasket(): void {
    this.basketContainer = this.add.container(0, 0).setDepth(44);

    this.basketDropRing = this.add.graphics();
    this.redrawBasketDropRing(false, false);

    this.basketSprite = this.add.image(0, 0, 'task_organizer_box').setOrigin(0.5, 1);
    this.basketIconsContainer = this.add.container(0, -48);

    const labelBg = this.add.graphics();
    drawRoundedBox(labelBg, -78, -15, 156, 30, 15, COLORS.creamPanel, 0x8f73d4, 3);
    const labelTxt = this.add
      .text(0, 0, 'Task Basket', {
        fontFamily: FONT_DISPLAY,
        fontSize: '17px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    this.basketBadge = this.add.container(0, 12);
    this.basketBadge.add([labelBg, labelTxt]);

    this.basketContainer.add([
      this.basketDropRing,
      this.basketSprite,
      this.basketIconsContainer,
      this.basketBadge,
    ]);
  }

  private redrawBasketDropRing(dragging: boolean, hovered: boolean): void {
    this.basketDropRing.clear();
    if (!dragging) {
      this.basketDropRing.fillStyle(COLORS.goldGlow, 0.16);
      this.basketDropRing.fillEllipse(0, -48, 198, 122);
      this.basketDropRing.lineStyle(3, 0x9b7ede, 0.48);
      this.basketDropRing.strokeEllipse(0, -48, 198, 122);
      return;
    }

    const fill = hovered ? COLORS.greenBtn : COLORS.goldGlow;
    const alpha = hovered ? 0.34 : 0.24;
    const strokeColor = hovered ? COLORS.greenBtn : COLORS.orangeBtn;
    this.basketDropRing.fillStyle(fill, alpha);
    this.basketDropRing.fillEllipse(0, -48, hovered ? 228 : 212, hovered ? 144 : 132);
    this.basketDropRing.lineStyle(4, strokeColor, 0.95);
    this.basketDropRing.strokeEllipse(0, -48, hovered ? 228 : 212, hovered ? 144 : 132);
  }

  private isInsideBasketDropZone(x: number, y: number): boolean {
    const bx = this.basketContainer.x;
    const by = this.basketContainer.y - 48;
    const nx = (x - bx) / 136;
    const ny = (y - by) / 100;
    return nx * nx + ny * ny <= 1;
  }

  private clearTaskBasket(): void {
    const children = [...this.basketIconsContainer.list];
    if (children.length === 0) return;
    this.tweens.add({
      targets: children,
      alpha: 0,
      scaleX: 0.01,
      scaleY: 0.01,
      duration: 200,
      ease: 'Sine.In',
      onComplete: () => {
        this.basketIconsContainer.removeAll(true);
      },
    });
  }

  // =========================================================================
  // DRAG-AND-DROP MECHANICS
  // =========================================================================
  private bindDragEvents(): void {
    this.input.on(
      'dragstart',
      (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.GameObject) => {
        if (this.phase !== 'playing' || this.eduCardPending || this.eduCardModal || this.pauseModal) {
          return;
        }
        const container = gameObject as Phaser.GameObjects.Container;
        const node = container.getData('houseNode') as HouseItemNode | undefined;
        if (!node || node.collected) return;

        node.isDragging = true;
        audioManager.playClick();

        container.setDepth(140);
        node.glowRing.setFillStyle(COLORS.goldGlow, 0.65);

        this.tweens.killTweensOf(container);
        this.tweens.add({
          targets: node.sprite,
          scaleX: node.baseScale * 1.18,
          scaleY: node.baseScale * 1.18,
          angle: -5,
          duration: 110,
          ease: 'Back.Out',
        });

        this.basketHovering = false;
        this.redrawBasketDropRing(true, false);

        if (this.mascot.getMood() === 'happy') {
          this.mascot.setMood('thinking');
        }
      }
    );

    this.input.on(
      'drag',
      (
        _pointer: Phaser.Input.Pointer,
        gameObject: Phaser.GameObjects.GameObject,
        dragX: number,
        dragY: number
      ) => {
        if (this.phase !== 'playing') return;
        const container = gameObject as Phaser.GameObjects.Container;
        const node = container.getData('houseNode') as HouseItemNode | undefined;
        if (!node || !node.isDragging) return;

        container.setPosition(dragX, dragY);

        const overBasket = this.isInsideBasketDropZone(dragX, dragY - 20);
        if (overBasket !== this.basketHovering) {
          this.basketHovering = overBasket;
          this.redrawBasketDropRing(true, overBasket);
          this.tweens.add({
            targets: this.basketContainer,
            scaleX: overBasket ? 1.07 : 1,
            scaleY: overBasket ? 1.07 : 1,
            duration: 110,
            ease: 'Back.Out',
          });
        }
      }
    );

    this.input.on(
      'dragend',
      (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.GameObject) => {
        const container = gameObject as Phaser.GameObjects.Container;
        const node = container.getData('houseNode') as HouseItemNode | undefined;
        if (!node || !node.isDragging) return;

        node.isDragging = false;
        node.glowRing.setFillStyle(COLORS.goldGlow, 0);
        this.basketHovering = false;
        this.redrawBasketDropRing(false, false);
        this.tweens.add({
          targets: this.basketContainer,
          scaleX: 1,
          scaleY: 1,
          duration: 120,
          ease: 'Sine.Out',
        });

        const droppedOnBasket =
          this.phase === 'playing' && this.isInsideBasketDropZone(container.x, container.y - 20);

        if (!droppedOnBasket) {
          this.returnNodeToShelf(node);
          if (this.mascot.getMood() === 'thinking') {
            this.mascot.setMood('happy');
          }
          const movedDist = Math.hypot(container.x - node.homeX, container.y - node.homeY);
          if (movedDist < 22 && this.totalObjectsCollected === 0) {
            this.speakAs('pip', 'Drag the right objects from the shelves into the Task Basket!');
          }
          return;
        }

        this.handleBasketDrop(node);
      }
    );
  }

  private handleBasketDrop(node: HouseItemNode): void {
    const task = this.getCurrentTask();
    const productId = node.def.productId;

    // Objects for later tasks or distractors do NOT count toward the current task
    if (!task.requiredObjectIds.includes(productId)) {
      this.handleIncorrectDrop(node);
      return;
    }

    // Prevent duplicate collection
    if (this.collectedForCurrentTask.has(productId) || this.collectedAllObjects.has(productId)) {
      this.returnNodeToShelf(node);
      return;
    }

    this.handleCorrectDrop(node, task);
  }

  private handleCorrectDrop(node: HouseItemNode, task: HouseTaskDef): void {
    const productId = node.def.productId;

    // Lock this item immediately so it can never be double-collected
    node.collected = true;
    node.container.disableInteractive();
    this.input.setDraggable(node.container, false);

    this.collectedForCurrentTask.add(productId);
    this.collectedAllObjects.add(productId);
    this.totalObjectsCollected += 1;
    this.wrongAttemptsOnCurrentTask = 0;

    const taskNowComplete =
      this.collectedForCurrentTask.size >= task.requiredObjectIds.length;

    audioManager.playCorrect();
    this.refreshTaskPanel();
    this.syncState();

    // Animate item smoothly into the Task Basket
    const targetX = this.basketContainer.x;
    const targetY = this.basketContainer.y - 48;
    this.tweens.add({
      targets: node.container,
      x: targetX,
      y: targetY,
      scaleX: 0.45,
      scaleY: 0.45,
      alpha: 0,
      duration: 240,
      ease: 'Back.In',
      onComplete: () => {
        node.container.setVisible(false);
        this.addIconToBasket(node.def.textureKey);
        this.playBasketSuccessFeedback(targetX, targetY);
      },
    });

    const positiveMsg =
      HOUSE_POSITIVE_FEEDBACK[this.feedbackIdx % HOUSE_POSITIVE_FEEDBACK.length];
    this.feedbackIdx += 1;

    this.mascot.setMood('excited', { revertAfterMs: 2400 });
    this.bella.setMood('happy', { revertAfterMs: 2200 });

    const cardDef = HOUSE_OBJECT_CARDS[productId];
    const shouldShowEduCard = cardDef && !this.shownEduCards.has(productId);

    if (shouldShowEduCard) {
      this.shownEduCards.add(productId);
      this.pendingTaskCompleteAfterCard = taskNowComplete;
      this.eduCardPending = true;

      this.hideAllBubbles(true);
      this.pendingPostCardSpeech = taskNowComplete ? null : positiveMsg;

      this.time.delayedCall(260, () => {
        this.eduCardPending = false;
        if (!this._transitioning) {
          this.showEducationalCard(cardDef);
        }
      });
    } else if (taskNowComplete) {
      this.triggerTaskCompleted(task);
    } else {
      this.speakAs('pip', positiveMsg);
    }
  }

  private handleIncorrectDrop(node: HouseItemNode): void {
    this.returnNodeToShelf(node);
    this.mistakes += 1;
    this.wrongAttemptsOnCurrentTask += 1;
    this.syncState();

    this.cameras.main.shake(170, 0.0045);
    audioManager.playWrong();

    this.mascot.setMood('confused', { revertAfterMs: 3600 });

    // After repeated incorrect attempts (3+), offer a helpful clue automatically
    if (this.wrongAttemptsOnCurrentTask >= 3) {
      const clue = this.getNextHintClue();
      if (clue) {
        this.speakAs('pip', `Not that one! Clue: ${clue}`, { autoHideMs: 6500 });
        return;
      }
    }

    this.speakAs('pip', "Oops! We don't need that for this task. Try again!");
  }

  private returnNodeToShelf(node: HouseItemNode): void {
    this.tweens.add({
      targets: node.container,
      x: node.homeX,
      y: node.homeY,
      duration: 320,
      ease: 'Back.Out',
      onComplete: () => {
        node.container.setDepth(22);
      },
    });
    this.tweens.add({
      targets: node.sprite,
      scaleX: node.baseScale,
      scaleY: node.baseScale,
      angle: 0,
      duration: 240,
      ease: 'Sine.Out',
    });
  }

  private addIconToBasket(textureKey: string): void {
    const idx = this.basketIconsContainer.length;
    const offsetX = idx === 0 ? -24 : 24;
    const offsetY = 4;

    const icon = this.add.image(offsetX, offsetY, textureKey);
    icon.setScale(28 / 256);
    icon.setAlpha(0);
    this.basketIconsContainer.add(icon);

    this.tweens.add({
      targets: icon,
      alpha: 1,
      scaleX: 44 / 256,
      scaleY: 44 / 256,
      duration: 210,
      ease: 'Back.Out',
    });
  }

  private playBasketSuccessFeedback(targetX: number, targetY: number): void {
    this.tweens.add({
      targets: this.basketContainer,
      scaleX: 1.1,
      scaleY: 0.92,
      duration: 110,
      yoyo: true,
      ease: 'Sine.Out',
    });

    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 * i) / 6;
      const star = this.add
        .image(targetX, targetY - 12, 'gold_star')
        .setScale(0.1)
        .setDepth(160);
      this.tweens.add({
        targets: star,
        x: targetX + Math.cos(angle) * 52,
        y: targetY - 12 + Math.sin(angle) * 38,
        alpha: 0,
        scale: 0.03,
        duration: 420,
        ease: 'Quad.Out',
        onComplete: () => star.destroy(),
      });
    }
  }

  // =========================================================================
  // EDUCATIONAL INFORMATION CARDS (REUSED DESIGN LANGUAGE)
  // =========================================================================
  private showEducationalCard(entry: HouseObjectCardDef): void {
    if (this.eduCardModal) {
      this.eduCardModal.destroy(true);
      this.eduCardModal = null;
    }

    this.phase = 'edu_card';
    this.pipBubble.setPaused(true);
    this.bellaBubble.setPaused(true);
    this.syncState();

    const { width, height } = this.scale;
    const root = this.add.container(0, 0).setDepth(250);
    this.eduCardModal = root;

    const backdrop = this.add
      .rectangle(width / 2, height / 2, width, height, 0x2d4a62, 0.42)
      .setInteractive();
    root.add(backdrop);

    const cardW = Math.min(480, width - 36);
    const cardH = Math.min(350, height - 48);
    const card = this.add.container(width / 2, height / 2);
    root.add(card);

    const g = this.add.graphics();
    g.fillStyle(0x472f1a, 0.24);
    g.fillRoundedRect(-cardW / 2 + 5, -cardH / 2 + 8, cardW, cardH, 30);
    drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 30, COLORS.creamPanel, COLORS.creamBorder, 5);
    card.add(g);

    const catBg = this.add.graphics();
    const catW = Math.max(160, entry.category.length * 10.5 + 34);
    drawRoundedBox(catBg, -catW / 2, -cardH / 2 + 18, catW, 32, 16, COLORS.mintBadge, COLORS.greenBtn, 2.5);
    const catText = this.add
      .text(0, -cardH / 2 + 34, entry.category, {
        fontFamily: FONT_DISPLAY,
        fontSize: '17px',
        color: '#1f6e3a',
      })
      .setOrigin(0.5);
    card.add([catBg, catText]);

    const medallion = this.add.graphics();
    medallion.fillStyle(0xfff1c9, 1);
    medallion.fillCircle(0, -56, 48);
    medallion.lineStyle(3, COLORS.creamBorder, 1);
    medallion.strokeCircle(0, -56, 48);
    const itemIcon = this.add.image(0, -56, entry.iconTextureKey);
    itemIcon.setScale(74 / 256);
    card.add([medallion, itemIcon]);

    const nameTxt = this.add
      .text(0, 12, entry.name, {
        fontFamily: FONT_DISPLAY,
        fontSize: '30px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    card.add(nameTxt);

    const descTxt = this.add
      .text(0, 62, entry.explanation, {
        fontFamily: FONT_BODY,
        fontSize: '18px',
        color: '#5c3a21',
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: cardW - 56 },
      })
      .setOrigin(0.5);
    card.add(descTxt);

    let dismissed = false;
    const gotItBtn = createPillButton(this, {
      x: 0,
      y: cardH / 2 - 42,
      width: 190,
      height: 52,
      label: 'Got It!',
      fillColor: COLORS.greenBtn,
      shadowColor: COLORS.greenBtnDark,
      fontSize: 24,
      onClick: () => {
        if (dismissed) return;
        dismissed = true;
        const shouldCompleteTask = this.pendingTaskCompleteAfterCard;
        if (!shouldCompleteTask) {
          this.phase = 'playing';
          this.pipBubble.setPaused(false);
          this.bellaBubble.setPaused(false);
          this.syncState();
        }
        this.tweens.add({
          targets: card,
          scaleX: 0.88,
          scaleY: 0.88,
          alpha: 0,
          duration: 110,
          ease: 'Sine.In',
          onComplete: () => {
            root.destroy(true);
            this.eduCardModal = null;
            if (shouldCompleteTask) {
              this.pendingTaskCompleteAfterCard = false;
              this.triggerTaskCompleted(this.getCurrentTask());
            } else if (this.pendingPostCardSpeech) {
              const queued = this.pendingPostCardSpeech;
              this.pendingPostCardSpeech = null;
              this.speakAs('pip', queued);
            }
          },
        });
      },
    });
    card.add(gotItBtn);

    card.setScale(0.8);
    card.setAlpha(0);
    this.tweens.add({
      targets: card,
      scaleX: 1,
      scaleY: 1,
      alpha: 1,
      duration: 210,
      ease: 'Back.Out',
    });
  }

  // =========================================================================
  // SEQUENTIAL TASK TRANSITIONS
  // =========================================================================
  private triggerTaskCompleted(completedTask: HouseTaskDef): void {
    this.phase = 'task_complete';
    this.completedTasksCount += 1;
    this.redrawProgressPill();
    this.refreshTaskPanel();
    this.syncState();

    audioManager.playStar();

    // Small cheerful "Task Completed!" banner animation
    this.showTaskCompletedBanner(completedTask.title);

    // Bella positive celebration reaction + completion dialogue
    this.bella.setMood('celebrating', { revertAfterMs: 1700 });
    this.mascot.setMood('celebrating', { revertAfterMs: 1500 });
    this.speakAs('bella', completedTask.bellaComplete, { autoHideMs: null });

    const allTasksDone = this.completedTasksCount >= HOUSE_TASKS.length;

    if (allTasksDone) {
      this.time.delayedCall(1650, () => {
        if (!this.scene.isActive()) return;
        this.clearTaskBasket();
        this.triggerMissionCompletion();
      });
      return;
    }

    // Transition smoothly to the next task without restarting the scene
    this.time.delayedCall(1750, () => {
      if (!this.scene.isActive() || this._transitioning) return;
      this.clearTaskBasket();
      this.currentTaskIndex += 1;
      this.collectedForCurrentTask.clear();
      this.wrongAttemptsOnCurrentTask = 0;
      this.hintCycleIdx = 0;
      this.refreshTaskPanel();
      this.introduceCurrentTask();
    });
  }

  private introduceCurrentTask(): void {
    const task = this.getCurrentTask();
    this.phase = 'task_intro';
    this.syncState();

    this.bella.setMood('talking', { revertAfterMs: 4200 });
    this.mascot.setMood('happy');
    this.speakAs('bella', task.bellaIntro, { autoHideMs: 7500 });

    // Resume gameplay once the task introduction beat settles
    this.time.delayedCall(700, () => {
      if (!this.scene.isActive() || this._transitioning) return;
      if (this.phase === 'task_intro') {
        this.phase = 'playing';
        this.syncState();
      }
    });
  }

  private showTaskCompletedBanner(taskTitle: string): void {
    if (this.taskBanner) {
      this.taskBanner.destroy(true);
      this.taskBanner = null;
    }

    const { width, height } = this.scale;
    const banner = this.add.container(width / 2, height * 0.24).setDepth(210);
    this.taskBanner = banner;

    const bw = Math.min(370, width - 48);
    const bh = 74;
    const g = this.add.graphics();
    g.fillStyle(0x472f1a, 0.22);
    g.fillRoundedRect(-bw / 2 + 4, -bh / 2 + 6, bw, bh, 24);
    drawRoundedBox(g, -bw / 2, -bh / 2, bw, bh, 24, COLORS.mintBadge, COLORS.greenBtn, 4);

    const title = this.add
      .text(0, -12, 'Task Completed!', {
        fontFamily: FONT_DISPLAY,
        fontSize: '26px',
        color: '#269b4e',
      })
      .setOrigin(0.5);

    const sub = this.add
      .text(0, 16, taskTitle, {
        fontFamily: FONT_BODY,
        fontSize: '16px',
        color: '#5c3a21',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    banner.add([g, title, sub]);
    banner.setScale(0.6);
    banner.setAlpha(0);

    this.tweens.add({
      targets: banner,
      scaleX: 1,
      scaleY: 1,
      alpha: 1,
      duration: 220,
      ease: 'Back.Out',
      onComplete: () => {
        this.time.delayedCall(1100, () => {
          if (!banner.active) return;
          this.tweens.add({
            targets: banner,
            y: banner.y - 18,
            alpha: 0,
            duration: 240,
            ease: 'Sine.In',
            onComplete: () => {
              banner.destroy(true);
              if (this.taskBanner === banner) {
                this.taskBanner = null;
              }
            },
          });
        });
      },
    });
  }

  // =========================================================================
  // LEVEL INTRODUCTION (BELLA & PIP)
  // =========================================================================
  private createStoryIntro(): void {
    this.introActive = true;
    this.introIndex = 0;
    this.introLockUntil = 0;
    this.phase = 'intro';

    // Hide gameplay characters & basket during intro so characters never duplicate
    this.mascot.setVisible(false);
    this.bella.setVisible(false);
    this.basketContainer.setVisible(false);

    const { width, height } = this.scale;
    this.introBackdrop = this.add
      .rectangle(width / 2, height / 2, width, height, 0x3b2c1d, 0.44)
      .setDepth(300)
      .setInteractive();

    // Pip on left, Bella on right
    this.introMascot = new MascotCharacter(this, 0, 0, 310);
    this.introBella = new BellaCharacter(this, 0, 0, 310);

    this.introPipBubble = new MascotSpeechBubble(this, this.introMascot, 325);
    this.introBellaBubble = new MascotSpeechBubble(this, this.introBella, 325);

    this.introControlsGroup = this.add.container(0, 0).setDepth(335);
    this.introStepDots = [];
    const totalSteps = HOUSE_INTRO_LINES.length;
    for (let i = 0; i < totalSteps; i++) {
      const dotX = (i - (totalSteps - 1) / 2) * 18;
      const dot = this.add.circle(dotX, -42, 5, 0xfff8e7, 0.55).setStrokeStyle(1.5, 0x5c3a21, 0.8);
      this.introStepDots.push(dot);
      this.introControlsGroup.add(dot);
    }

    this.layoutIntro();
    this.renderIntroLine();
  }

  private renderIntroLine(): void {
    if (!this.introActive || !this.introControlsGroup) return;
    const line = HOUSE_INTRO_LINES[this.introIndex];
    if (!line) {
      this.finishStoryIntro();
      return;
    }

    this.introStepDots.forEach((dot, idx) => {
      dot.setFillStyle(
        idx === this.introIndex ? COLORS.goldStar : 0xfff8e7,
        idx <= this.introIndex ? 1 : 0.45
      );
      dot.setScale(idx === this.introIndex ? 1.3 : 1);
    });

    this.introBella?.setMood(line.bellaMood);
    this.introMascot?.setMood(line.pipMood);

    // Strictly ONE character speaks at a time
    if (line.speaker === 'bella') {
      this.introPipBubble?.hide(true);
      this.introBellaBubble?.show(line.text, { autoHideMs: null });
      this.introBella?.container.setAlpha(1);
      this.introMascot?.container.setAlpha(0.84);
    } else {
      this.introBellaBubble?.hide(true);
      this.introPipBubble?.show(line.text, { autoHideMs: null });
      this.introMascot?.container.setAlpha(1);
      this.introBella?.container.setAlpha(0.84);
    }

    if (this.introActionBtn) {
      this.introActionBtn.destroy(true);
      this.introActionBtn = null;
    }

    const isFinal = this.introIndex >= HOUSE_INTRO_LINES.length - 1;
    const btn = createPillButton(this, {
      x: 0,
      y: 0,
      width: isFinal ? 210 : 180,
      height: 54,
      label: line.buttonLabel,
      fillColor: isFinal ? COLORS.greenBtn : COLORS.orangeBtn,
      shadowColor: isFinal ? COLORS.greenBtnDark : COLORS.orangeBtnDark,
      fontSize: 24,
      onClick: () => {
        if (!this.introActive) return;
        const now = this.time.now;
        if (now < this.introLockUntil) return;
        this.introLockUntil = now + 180;

        if (this.introIndex < HOUSE_INTRO_LINES.length - 1) {
          this.introIndex += 1;
          this.renderIntroLine();
        } else {
          this.finishStoryIntro();
        }
      },
    });
    this.introActionBtn = btn;
    this.introControlsGroup.add(btn);
  }

  private layoutIntro(): void {
    if (!this.introActive) return;
    const { width, height } = this.scale;
    this.introBackdrop?.setPosition(width / 2, height / 2).setSize(width, height);

    const charH = Math.min(height * 0.42, 275);
    const charY = height - Math.max(92, height * 0.14);
    const pipX = Math.max(110, width * 0.27);
    const bellaX = Math.min(width - 110, width * 0.73);

    this.introMascot?.setLayout(pipX, charY, charH);
    this.introBella?.setLayout(bellaX, charY, charH);

    this.introPipBubble?.setAvoidRects({
      minTop: 20,
      maxRight: Math.min(width - 20, width * 0.56),
      maxWidth: Math.min(340, width * 0.44),
      allowSideFallback: false,
    });
    this.introBellaBubble?.setAvoidRects({
      minTop: 20,
      maxRight: width - 20,
      maxWidth: Math.min(340, width * 0.44),
      allowSideFallback: false,
    });

    this.introPipBubble?.syncToMascot(true);
    this.introBellaBubble?.syncToMascot(true);

    this.introControlsGroup?.setPosition(width / 2, height - 46);
  }

  private finishStoryIntro(): void {
    if (!this.introActive) return;
    this.introActive = false;

    const targets: Phaser.GameObjects.GameObject[] = [];
    if (this.introBackdrop) targets.push(this.introBackdrop);
    if (this.introMascot) targets.push(this.introMascot.container);
    if (this.introBella) targets.push(this.introBella.container);
    if (this.introPipBubble) targets.push(this.introPipBubble.container);
    if (this.introBellaBubble) targets.push(this.introBellaBubble.container);
    if (this.introControlsGroup) targets.push(this.introControlsGroup);

    const backdropRef = this.introBackdrop;
    const mascotRef = this.introMascot;
    const bellaRef = this.introBella;
    const pipBubbleRef = this.introPipBubble;
    const bellaBubbleRef = this.introBellaBubble;
    const controlsRef = this.introControlsGroup;

    this.introBackdrop = null;
    this.introMascot = null;
    this.introBella = null;
    this.introPipBubble = null;
    this.introBellaBubble = null;
    this.introControlsGroup = null;
    this.introActionBtn = null;
    this.introStepDots = [];

    if (targets.length > 0) {
      this.tweens.add({
        targets,
        alpha: 0,
        duration: 200,
        ease: 'Sine.Out',
        onComplete: () => {
          backdropRef?.destroy();
          mascotRef?.container.destroy(true);
          bellaRef?.container.destroy(true);
          pipBubbleRef?.container.destroy(true);
          bellaBubbleRef?.container.destroy(true);
          controlsRef?.destroy(true);
        },
      });
    }

    this.mascot.setVisible(true);
    this.bella.setVisible(true);
    this.basketContainer.setVisible(true);
    this.introduceCurrentTask();
  }

  // =========================================================================
  // PAUSE MODAL (REUSED SYSTEM)
  // =========================================================================
  private openPauseModal(): void {
    if (this.pauseModal) return;
    this.phaseBeforePause = this.phase === 'paused' ? 'playing' : this.phase;
    this.phase = 'paused';
    this.time.paused = true;
    this.pipBubble.setPaused(true);
    this.bellaBubble.setPaused(true);
    this.syncState();

    const { width, height } = this.scale;
    const root = this.add.container(0, 0).setDepth(280);
    this.pauseModal = root;

    const backdrop = this.add
      .rectangle(width / 2, height / 2, width, height, 0x2d4a62, 0.48)
      .setInteractive();
    root.add(backdrop);

    const cardW = Math.min(400, width - 36);
    const cardH = Math.min(370, height - 48);
    const card = this.add.container(width / 2, height / 2);
    root.add(card);

    const g = this.add.graphics();
    g.fillStyle(0x472f1a, 0.25);
    g.fillRoundedRect(-cardW / 2 + 4, -cardH / 2 + 8, cardW, cardH, 28);
    drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 28, COLORS.creamPanel, COLORS.creamBorder, 5);
    card.add(g);

    const title = this.add
      .text(0, -cardH / 2 + 44, 'Game Paused', {
        fontFamily: FONT_DISPLAY,
        fontSize: '34px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    card.add(title);

    const closePause = () => {
      root.destroy(true);
      this.pauseModal = null;
      this.phase = this.phaseBeforePause;
      this.time.paused = false;
      this.pipBubble.setPaused(false);
      this.bellaBubble.setPaused(false);
      this.syncState();
    };

    const resumeBtn = createPillButton(this, {
      x: 0,
      y: -52,
      width: 220,
      height: 52,
      label: 'Resume',
      fillColor: COLORS.greenBtn,
      shadowColor: COLORS.greenBtnDark,
      fontSize: 24,
      onClick: closePause,
    });

    const settingsBtn = createPillButton(this, {
      x: 0,
      y: 14,
      width: 220,
      height: 50,
      label: 'Sound Settings',
      fillColor: COLORS.blueBtn,
      shadowColor: COLORS.blueBtnDark,
      fontSize: 21,
      onClick: () => {
        if (this.settingsModal) return;
        this.settingsModal = createSettingsModal(this, () => {
          this.settingsModal = null;
        });
      },
    });

    const restartBtn = createPillButton(this, {
      x: 0,
      y: 78,
      width: 220,
      height: 50,
      label: 'Restart Level',
      fillColor: COLORS.orangeBtn,
      shadowColor: COLORS.orangeBtnDark,
      fontSize: 21,
      onClick: () => {
        root.destroy(true);
        this.pauseModal = null;
        this.scene.restart();
      },
    });

    const townBtn = createPillButton(this, {
      x: 0,
      y: 140,
      width: 220,
      height: 48,
      label: 'Return to Town Map',
      fillColor: COLORS.pinkAccent,
      shadowColor: 0xd14b68,
      fontSize: 18,
      onClick: () => {
        root.destroy(true);
        this.pauseModal = null;
        transitionToScene(this, 'TownMapScene');
      },
    });

    card.add([resumeBtn, settingsBtn, restartBtn, townBtn]);

    card.setScale(0.85);
    this.tweens.add({
      targets: card,
      scaleX: 1,
      scaleY: 1,
      duration: 180,
      ease: 'Back.Out',
    });
  }

  // =========================================================================
  // MISSION COMPLETION SEQUENCE
  // =========================================================================
  private triggerMissionCompletion(): void {
    if (this._transitioning) return;
    this.phase = 'celebrating';
    this._transitioning = true;
    this.syncState();

    audioManager.playComplete();

    const { width, height } = this.scale;
    const colors = [0xff708d, 0x3ec46d, 0x4da8f0, 0xffcf33, 0xffa73b, 0xa87ffb];
    for (let i = 0; i < 30; i++) {
      const piece = this.add
        .rectangle(
          Phaser.Math.Between(width * 0.22, width * 0.86),
          Phaser.Math.Between(height * 0.14, height * 0.45),
          12,
          8,
          colors[i % colors.length]
        )
        .setDepth(220);
      this.tweens.add({
        targets: piece,
        y: piece.y + Phaser.Math.Between(120, 260),
        x: piece.x + Phaser.Math.Between(-80, 80),
        angle: Phaser.Math.Between(-240, 240),
        alpha: 0,
        duration: 1050,
        ease: 'Quad.Out',
        onComplete: () => piece.destroy(),
      });
    }

    // Step 1: Bella celebration dialogue
    this.bella.setMood('celebrating', { loop: true });
    this.mascot.setMood('celebrating', { loop: true });
    this.speakAs(
      'bella',
      'Thank you so much for helping me! Our home is clean and organized!',
      { autoHideMs: null }
    );

    const stars = computeStars(this.mistakes);
    const completedList: CompletedListSummary[] = HOUSE_REQUIRED_OBJECT_ORDER.map((id) => {
      const card = HOUSE_OBJECT_CARDS[id];
      return {
        productId: id,
        name: card.name,
        iconTextureKey: card.iconTextureKey,
        collectedQty: this.collectedAllObjects.has(id) ? 1 : 0,
        requiredQty: 1,
      };
    });

    const payload: CompletionData = {
      level: 'house',
      mistakes: this.mistakes,
      stars,
      totalUnitsCollected: this.totalObjectsCollected,
      completedList,
      tasksCompleted: this.completedTasksCount,
      totalTasks: HOUSE_TASKS.length,
    };

    // Step 2: Pip celebration dialogue, then smooth transition to Victory Screen
    this.time.delayedCall(1600, () => {
      if (!this.scene.isActive()) return;
      this.speakAs('pip', 'Amazing! We learned how to take care of ourselves and our home!', {
        autoHideMs: null,
      });

      this.time.delayedCall(1500, () => {
        if (!this.scene.isActive()) return;
        this._transitioning = false;
        transitionToScene(this, 'CompletionScene', payload);
      });
    });
  }

  // =========================================================================
  // SINGLE-SPEAKER COMIC SPEECH BUBBLE MANAGEMENT
  // =========================================================================
  private speakAs(
    speaker: 'pip' | 'bella',
    msg: string,
    options?: { autoHideMs?: number | null }
  ): void {
    if (speaker === 'pip') {
      this.bellaBubble.hide(true);
      this.pipBubble.show(msg, options);
    } else {
      this.pipBubble.hide(true);
      this.bellaBubble.show(msg, options);
    }
  }

  private hideAllBubbles(immediate = false): void {
    this.pipBubble.hide(immediate);
    this.bellaBubble.hide(immediate);
  }

  // =========================================================================
  // RESPONSIVE 16:9 LANDSCAPE LAYOUT
  // =========================================================================
  private layout(): void {
    const { width, height } = this.scale;
    fitCoverBackground(this.bgImage, width, height);

    // 1. Top Navigation Bar
    const navH = 60;
    this.topBarBg.clear();
    this.topBarBg.fillStyle(0x472f1a, 0.12);
    this.topBarBg.fillRect(0, navH, width, 4);
    this.topBarBg.fillStyle(COLORS.creamPanel, 0.96);
    this.topBarBg.fillRect(0, 0, width, navH);
    this.topBarBg.lineStyle(3, COLORS.creamBorder, 1);
    this.topBarBg.lineBetween(0, navH, width, navH);

    const navBtnScale = Math.min(1, width / 900);
    this.backBtn.setScale(navBtnScale);
    this.backBtn.setPosition(14 + 59 * navBtnScale, navH / 2);

    this.pauseBtn.setScale(navBtnScale);
    this.pauseBtn.setPosition(width - 14 - 59 * navBtnScale, navH / 2);

    const titleScale = Math.min(1, width / 960);
    this.missionTitleText.setScale(titleScale);
    this.missionTitleText.setPosition(width / 2 - 72 * titleScale, navH / 2);

    this.progressPillContainer.setScale(titleScale);
    this.progressPillContainer.setPosition(
      this.missionTitleText.x + this.missionTitleText.displayWidth / 2 + 82 * titleScale,
      navH / 2
    );

    // 2. Left Side — Current Task Panel
    const helperH = Math.min(height * 0.21, 146);
    const panelX = 14;
    const panelY = navH + 12;
    const panelW = Math.min(252, Math.max(210, width * 0.205));
    const maxAvailH = Math.max(180, height - panelY - helperH - 18);
    const designContentW = 240;
    const designContentH = 344;
    const contentScale = Math.min(1, panelW / designContentW, maxAvailH / designContentH);
    const panelH = Math.min(maxAvailH, Math.ceil(designContentH * contentScale + 8));

    this.taskPanelW = panelW;
    this.taskPanelH = panelH;

    this.taskPanelRoot.setPosition(panelX, panelY);
    this.taskPanelBg.clear();
    this.taskPanelBg.fillStyle(0x472f1a, 0.16);
    this.taskPanelBg.fillRoundedRect(3, 5, panelW, panelH, 22);
    drawRoundedBox(this.taskPanelBg, 0, 0, panelW, panelH, 22, COLORS.creamPanel, COLORS.creamBorder, 4);

    this.taskPanelContent.setPosition(panelW / 2, 4);
    this.taskPanelContent.setScale(contentScale);

    // 3. Center — Household Storage Shelves
    const stageLeft = panelX + panelW + 18;
    const stageRight = width - 18;
    const stageW = Math.max(360, stageRight - stageLeft);
    const stageCenterX = stageLeft + stageW / 2;

    const topClear = navH + 14;
    const bottomClear = Math.min(height * 0.23, 156);
    const stageH = Math.max(240, height - topClear - bottomClear);

    const gap = Math.min(34, stageW * 0.04);
    const shelfScaleX = Math.min((stageW - gap) * 0.5, 435) / 512;
    const visibleRackTexH = 350;
    const maxRackVisualH = Math.max(210, stageH - 20);
    const shelfScaleY = Math.min(maxRackVisualH / visibleRackTexH, shelfScaleX * 1.32);
    const rackW = 512 * shelfScaleX;
    const visualCenterY = topClear + stageH * 0.51;
    const shelfSpriteY = visualCenterY - (323 - 256) * shelfScaleY;
    const rackBottomY = shelfSpriteY + (498 - 256) * shelfScaleY;

    const leftRackX = stageCenterX - rackW / 2 - gap / 2;
    const rightRackX = stageCenterX + rackW / 2 + gap / 2;

    this.leftShelf.setScale(shelfScaleX, shelfScaleY).setPosition(leftRackX, shelfSpriteY);
    this.rightShelf.setScale(shelfScaleX, shelfScaleY).setPosition(rightRackX, shelfSpriteY);

    // Non-overlapping Category Plaques cleanly positioned above each tier's objects
    const signOffsetsY = [148, 285, 397];
    const signScale = Math.max(0.7, Math.min(1, shelfScaleY / 1.02));
    for (const sign of this.sectionSigns) {
      const rackX = sign.rackIndex === 0 ? leftRackX : rightRackX;
      const sy = shelfSpriteY + (signOffsetsY[sign.tierIndex] - 256) * shelfScaleY;
      sign.container.setPosition(rackX, sy);
      sign.container.setScale(signScale);
    }

    // Position all 14 interactive household items cleanly on their shelf ledges
    const baseItemVisualH = Math.min(68 * shelfScaleX, 56 * shelfScaleY);
    for (const node of this.itemNodes) {
      const rackX = node.def.rackIndex === 0 ? leftRackX : rightRackX;
      const tierYTex = SHELF_TIER_Y[node.def.tierIndex] + (node.def.slotYOffset ?? 0);
      const worldX = rackX + (node.def.slotXNorm - 256) * shelfScaleX;
      const worldY = shelfSpriteY + (tierYTex - 256) * shelfScaleY;

      node.homeX = worldX;
      node.homeY = worldY;

      const mult = node.def.visualScaleMult ?? 1;
      const itemScale = (baseItemVisualH * mult) / node.def.bodyHeightPx;
      node.baseScale = itemScale;

      if (!node.collected && !node.isDragging) {
        node.container.setPosition(worldX, worldY);
        node.sprite.setScale(itemScale);
      }
    }

    // 4. Bottom-Left — Pip Mascot & Bella side-by-side below the Task Panel
    const pipX = Math.max(60, panelX + panelW * 0.28);
    const bellaX = Math.max(pipX + Math.max(82, helperH * 0.72), panelX + panelW * 0.80);
    const charY = height - 6;
    this.mascot.setLayout(pipX, charY, helperH);
    this.bella.setLayout(bellaX, charY, helperH * 1.04);

    // 5. Bottom-Right — Visually Distinct Task Basket
    const basketW = Math.min(width * 0.18, 200);
    const basketScale = basketW / 512;
    this.basketSprite.setScale(basketScale);
    this.basketIconsContainer.setPosition(0, -basketScale * 145);
    const basketX = width - Math.max(114, basketW * 0.62);
    this.basketContainer.setPosition(basketX, height - 34);

    // 6. Sync Comic Speech Bubbles with exact non-overlapping avoidance bounds
    const commonAvoid = {
      listRight: panelX + panelW,
      listBottom: panelY + panelH,
      shelfLeft: leftRackX - rackW / 2,
      shelfBottom: rackBottomY,
      basketLeft: basketX - Math.max(108, basketW * 0.6),
    };
    this.pipBubble.setAvoidRects(commonAvoid);
    this.bellaBubble.setAvoidRects({
      ...commonAvoid,
      maxRight: basketX - Math.max(114, basketW * 0.62),
    });
    this.pipBubble.syncToMascot(true);
    this.bellaBubble.syncToMascot(true);

    // 7. Intro Overlay Layout (if active)
    if (this.introActive) {
      this.layoutIntro();
    }

    this.syncState();
  }

  private syncState(): void {
    updateGameState({
      screen: 'playing',
      sceneName: 'FamilyHouse',
      score: this.totalObjectsCollected,
      progress: `${this.completedTasksCount}/${HOUSE_TASKS.length}`,
      collected: Array.from(this.collectedAllObjects),
      mistakes: this.mistakes,
      stars: computeStars(this.mistakes),
      phase: this.phase,
      player: {
        x: Math.round(this.mascot.container.x),
        y: Math.round(this.mascot.container.y),
      },
    });
  }

  update(): void {
    this.pipBubble?.syncToMascot();
    this.bellaBubble?.syncToMascot();
    if (this.introActive) {
      this.introPipBubble?.syncToMascot();
      this.introBellaBubble?.syncToMascot();
    }
  }
}
