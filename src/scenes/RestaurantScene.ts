import { player } from '../services/PlayerService';
import Phaser from 'phaser';
import { COLORS, SHELF_TIER_Y, computeStars } from '../data/gameData';
import {
  RESTAURANT_CONTEXTUAL_TIPS,
  RESTAURANT_DISPLAY_ITEMS,
  RESTAURANT_INTRO_LINES,
  RESTAURANT_ITEM_TEXTURES,
  RESTAURANT_ORDER_ITEMS,
  RESTAURANT_POSITIVE_FEEDBACK,
  RESTAURANT_SECTION_LABELS,
} from '../data/restaurantData';
import type {
  CompletedListSummary,
  CompletionData,
  ShelfItemDef,
  ShoppingListEntryDef,
} from '../types';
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
import { ChefBrunoCharacter } from '../ui/ChefBrunoHelper';
import { MascotSpeechBubble } from '../ui/MascotSpeechBubble';

interface FoodItemNode {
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

interface OrderRowView {
  def: ShoppingListEntryDef;
  container: Phaser.GameObjects.Container;
  bg: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  qtyText: Phaser.GameObjects.Text;
  checkBadge: Phaser.GameObjects.Container;
}

interface SectionSignView {
  rackIndex: 0 | 1;
  tierIndex: 0 | 1 | 2;
  container: Phaser.GameObjects.Container;
}


export class RestaurantScene extends Phaser.Scene {
  public _transitioning = false;
  private phase: 'intro' | 'playing' | 'edu_card' | 'paused' | 'celebrating' = 'intro';

  private pauseModal: Phaser.GameObjects.Container | null = null;
  private settingsModal: Phaser.GameObjects.Container | null = null;
  private eduCardModal: Phaser.GameObjects.Container | null = null;

  private bgImage!: Phaser.GameObjects.Image;
  private leftShelf!: Phaser.GameObjects.Image;
  private rightShelf!: Phaser.GameObjects.Image;
  private sectionSigns: SectionSignView[] = [];
  private foodNodes: FoodItemNode[] = [];

  // Mission tracking (completely separate from Grocery Store)
  private collectedCounts: Record<string, number> = {};
  private shownEduCards = new Set<string>();
  private totalUnitsCollected = 0;
  private mistakes = 0;
  private feedbackIdx = 0;
  private tipIdx = 0;
  private pendingCompletionAfterCard = false;
  private eduCardPending = false;
  private pendingPostCardSpeech: { speaker: 'pip' | 'bruno'; msg: string } | null = null;

  // Top Navigation Bar
  private topBarBg!: Phaser.GameObjects.Graphics;
  private backBtn!: Phaser.GameObjects.Container;
  private missionTitleText!: Phaser.GameObjects.Text;
  private progressPillContainer!: Phaser.GameObjects.Container;
  private progressPillBg!: Phaser.GameObjects.Graphics;
  private progressPillText!: Phaser.GameObjects.Text;
  private pauseBtn!: Phaser.GameObjects.Container;

  // Left Side — Scrollable Customer Order List
  private listPanelRoot!: Phaser.GameObjects.Container;
  private listPanelBg!: Phaser.GameObjects.Graphics;
  private listTitleText!: Phaser.GameObjects.Text;
  private listRowsContainer!: Phaser.GameObjects.Container;
  private listMaskGraphics!: Phaser.GameObjects.Graphics;
  private listRows: OrderRowView[] = [];
  private listScrollY = 0;
  private listMaxScrollY = 0;
  private listPanelW = 240;
  private listPanelH = 400;
  private listScrollHint!: Phaser.GameObjects.Text;

  // Bottom-Left — Pip Mascot & Chef Bruno + Comic Speech Bubbles (one speaker at a time)
  private mascot!: MascotCharacter;
  private chefBruno!: ChefBrunoCharacter;
  private pipBubble!: MascotSpeechBubble;
  private brunoBubble!: MascotSpeechBubble;
  private idleHintTimer: Phaser.Time.TimerEvent | null = null;

  // Bottom-Right — Serving Tray Drop Target
  private trayContainer!: Phaser.GameObjects.Container;
  private trayDropRing!: Phaser.GameObjects.Graphics;
  private traySprite!: Phaser.GameObjects.Image;
  private trayIconsContainer!: Phaser.GameObjects.Container;
  private trayBadge!: Phaser.GameObjects.Container;
  private trayHovering = false;

  // Story Intro State (3 dialogues = 6 lines, comic bubbles above active speaker)
  private introActive = false;
  private introIndex = 0;
  private introLockUntil = 0;
  private introBackdrop: Phaser.GameObjects.Rectangle | null = null;
  private introMascot: MascotCharacter | null = null;
  private introChef: ChefBrunoCharacter | null = null;
  private introPipBubble: MascotSpeechBubble | null = null;
  private introBrunoBubble: MascotSpeechBubble | null = null;
  private introControlsGroup: Phaser.GameObjects.Container | null = null;
  private introActionBtn: Phaser.GameObjects.Container | null = null;
  private introStepDots: Phaser.GameObjects.Arc[] = [];

  constructor() {
    super({ key: 'RestaurantScene' });
  }

  init(): void {
    this._transitioning = false;
  }

  preload(): void {
    const needsLoad =
      !this.textures.exists('restaurant_interior_bg') ||
      !this.textures.exists('chef_bruno_idle_anim') ||
      !this.textures.exists('serving_tray');

    if (needsLoad) {
      const { width, height } = this.scale;
      this.cameras.main.setBackgroundColor(COLORS.creamPanel);
      this.add
        .text(width / 2, height / 2, 'Entering Restaurant...', {
          fontFamily: FONT_DISPLAY,
          fontSize: '30px',
          color: '#5c3a21',
        })
        .setOrigin(0.5);
    }

    const qImg = (key: string, url: string) => {
      if (!this.textures.exists(key)) {
        this.load.image(key, url);
      }
    };
    const qSheet = (key: string, url: string) => {
      if (!this.textures.exists(key)) {
        this.load.spritesheet(key, url, { frameWidth: 512, frameHeight: 512 });
      }
    };

    qImg('restaurant_interior_bg', 'assets/backgrounds/restaurant_interior_bg.png');
    qImg('serving_tray', 'assets/sprites/serving_tray.png');
    qSheet('chef_bruno_idle_anim', 'assets/sprites/chef_bruno_idle_anim_8x4.png');
    qSheet('chef_bruno_celebrate_anim', 'assets/sprites/chef_bruno_celebrate_anim_8x4.png');
    const chefPoses = ['chef_bruno_happy', 'chef_bruno_talking', 'chef_bruno_excited', 'chef_bruno_thankful'];
    for (const key of chefPoses) {
      qImg(key, `assets/sprites/${key}.png`);
    }
    for (const texKey of RESTAURANT_ITEM_TEXTURES) {
      qImg(texKey, `assets/sprites/${texKey}.png`);
    }
  }

  create(): void {
    player.begin('restaurant');
    if (
      !this.textures.exists('restaurant_interior_bg') ||
      !this.textures.exists('serving_tray') ||
      !this.textures.exists('chef_bruno_idle_anim')
    ) {
      this.cameras.main.setBackgroundColor(COLORS.creamPanel);
      // A required texture failed. The next map entry runs preload again.
      this.scene.start('TownMapScene');
      return;
    }
    this._transitioning = false;
    this.phase = 'intro';
    this.pauseModal = null;
    this.settingsModal = null;
    this.eduCardModal = null;
    this.introActive = false;
    this.introIndex = 0;
    this.introLockUntil = 0;
    this.introBackdrop = null;
    this.introMascot = null;
    this.introChef = null;
    this.introPipBubble = null;
    this.introBrunoBubble = null;
    this.introControlsGroup = null;
    this.introActionBtn = null;
    this.introStepDots = [];

    this.foodNodes = [];
    this.sectionSigns = [];
    this.listRows = [];
    this.collectedCounts = {};
    this.shownEduCards = new Set<string>();
    this.totalUnitsCollected = 0;
    this.mistakes = 0;
    this.feedbackIdx = 0;
    this.tipIdx = 0;
    this.pendingCompletionAfterCard = false;
    this.eduCardPending = false;
    this.pendingPostCardSpeech = null;
    this.listScrollY = 0;
    this.listMaxScrollY = 0;
    this.trayHovering = false;
    this.idleHintTimer = null;

    for (const item of RESTAURANT_ORDER_ITEMS) {
      this.collectedCounts[item.productId] = 0;
    }

    audioManager.initForScene(this);

    const { width, height } = this.scale;
    this.bgImage = this.add.image(width / 2, height / 2, 'restaurant_interior_bg');
    fitCoverBackground(this.bgImage, width, height);

    // Center Food Display Shelves & Category Headers
    this.leftShelf = this.add.image(0, 0, 'wooden_shelf').setOrigin(0.5, 0.5).setDepth(10);
    this.rightShelf = this.add.image(0, 0, 'wooden_shelf').setOrigin(0.5, 0.5).setDepth(10);
    this.createSectionSigns();

    // Create all interactive draggable restaurant food & drink products
    this.createFoodItems();

    // Top Navigation Bar
    this.createTopNavBar();

    // Left Scrollable Customer Order Panel
    this.createOrderListPanel();

    // Bottom Characters (Pip + Chef Bruno) & Comic Speech Bubbles
    this.mascot = new MascotCharacter(this, 0, 0, 48);
    this.mascot.setMood('happy');
    this.chefBruno = new ChefBrunoCharacter(this, 0, 0, 47);
    this.chefBruno.setMood('idle');
    this.pipBubble = new MascotSpeechBubble(this, this.mascot, 62);
    this.brunoBubble = new MascotSpeechBubble(this, this.chefBruno, 62);

    // Bottom-Right Serving Tray Drop Target
    this.createServingTray();

    // Drag-and-Drop Handlers
    this.bindDragEvents();

    // Interactive 3-Dialogue Story Introduction
    this.createStoryIntro();

    const onResize = () => this.layout();
    this.scale.on('resize', onResize);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', onResize);
      if (this.idleHintTimer) {
        this.idleHintTimer.remove(false);
        this.idleHintTimer = null;
      }
    });

    this.layout();
    this.syncState();
    fadeInScene(this);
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
        if (this.phase === 'intro' || this.eduCardModal || this.eduCardPending || this.pauseModal || this._transitioning) return;
        transitionToScene(this, 'TownMapScene');
      },
    }).setDepth(72);

    this.missionTitleText = this.add
      .text(0, 0, 'Restaurant', {
        fontFamily: FONT_DISPLAY,
        fontSize: '30px',
        color: '#5c3a21',
      })
      .setOrigin(0.5)
      .setDepth(72);

    this.progressPillContainer = this.add.container(0, 0).setDepth(72);
    this.progressPillBg = this.add.graphics();
    this.progressPillText = this.add
      .text(0, 0, 'Order: 0/6', {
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
        if (this.phase === 'intro' || this.eduCardModal || this.eduCardPending || this.pauseModal || this._transitioning) return;
        this.openPauseModal();
      },
    }).setDepth(72);
  }

  private redrawProgressPill(): void {
    const completed = this.getCompletedOrderCount();
    const total = RESTAURANT_ORDER_ITEMS.length;
    this.progressPillText.setText(`Order: ${completed}/${total}`);
    this.progressPillBg.clear();
    const fill = completed >= total ? COLORS.greenBtn : COLORS.orangeBtn;
    drawRoundedBox(this.progressPillBg, -66, -18, 132, 36, 18, fill, 0xffffff, 3);
  }

  private getCompletedOrderCount(): number {
    let count = 0;
    for (const item of RESTAURANT_ORDER_ITEMS) {
      if ((this.collectedCounts[item.productId] ?? 0) >= item.requiredQty) {
        count += 1;
      }
    }
    return count;
  }

  // =========================================================================
  // LEFT SIDE — SCROLLABLE CUSTOMER ORDER LIST
  // =========================================================================
  private createOrderListPanel(): void {
    this.listPanelRoot = this.add.container(0, 0).setDepth(58);
    this.listPanelBg = this.add.graphics();
    this.listPanelRoot.add(this.listPanelBg);

    this.listTitleText = this.add
      .text(0, 22, 'Customer Order', {
        fontFamily: FONT_DISPLAY,
        fontSize: '21px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    this.listPanelRoot.add(this.listTitleText);

    this.listRowsContainer = this.add.container(0, 0);
    this.listPanelRoot.add(this.listRowsContainer);

    this.listMaskGraphics = this.add.graphics().setVisible(false);
    const mask = this.listMaskGraphics.createGeometryMask();
    this.listRowsContainer.setMask(mask);

    this.listScrollHint = this.add
      .text(0, 0, 'Scroll ↕', {
        fontFamily: FONT_BODY,
        fontSize: '12px',
        color: '#8a6646',
        fontStyle: 'bold',
      })
      .setOrigin(0.5)
      .setVisible(false);
    this.listPanelRoot.add(this.listScrollHint);

    const rowW = 216;
    const rowH = 50;
    const rowGap = 7;

    RESTAURANT_ORDER_ITEMS.forEach((entry, idx) => {
      const rowY = idx * (rowH + rowGap) + rowH / 2;
      const rowC = this.add.container(0, rowY);

      const bg = this.add.graphics();
      drawRoundedBox(bg, -rowW / 2, -rowH / 2, rowW, rowH, 14, 0xfffdf5, 0xe8c47d, 2.5);

      const icon = this.add.image(-rowW / 2 + 24, 0, entry.iconTextureKey);
      icon.setScale(34 / 256);

      const nameText = this.add
        .text(-rowW / 2 + 46, 0, entry.name, {
          fontFamily: FONT_BODY,
          fontSize: '15px',
          color: '#5c3a21',
          fontStyle: 'bold',
        })
        .setOrigin(0, 0.5);

      const qtyText = this.add
        .text(rowW / 2 - 14, 0, `0/${entry.requiredQty}`, {
          fontFamily: FONT_DISPLAY,
          fontSize: '16px',
          color: '#d97d16',
        })
        .setOrigin(1, 0.5);

      const checkBadge = this.add.container(rowW / 2 - 18, 0).setVisible(false);
      const cBg = this.add.graphics();
      cBg.fillStyle(COLORS.greenBtn, 1);
      cBg.fillCircle(0, 0, 13);
      cBg.lineStyle(2, 0xffffff, 1);
      cBg.strokeCircle(0, 0, 13);
      const cTxt = this.add
        .text(0, 0, '✓', {
          fontFamily: FONT_DISPLAY,
          fontSize: '15px',
          color: '#ffffff',
        })
        .setOrigin(0.5);
      checkBadge.add([cBg, cTxt]);

      rowC.add([bg, icon, nameText, qtyText, checkBadge]);
      this.listRowsContainer.add(rowC);

      this.listRows.push({
        def: entry,
        container: rowC,
        bg,
        nameText,
        qtyText,
        checkBadge,
      });
    });

    this.input.on(
      'wheel',
      (
        pointer: Phaser.Input.Pointer,
        _currentlyOver: Phaser.GameObjects.GameObject[],
        _deltaX: number,
        deltaY: number
      ) => {
        if (this.phase !== 'playing' || this.listMaxScrollY <= 0) return;
        const left = this.listPanelRoot.x;
        const top = this.listPanelRoot.y;
        if (
          pointer.x >= left &&
          pointer.x <= left + this.listPanelW &&
          pointer.y >= top &&
          pointer.y <= top + this.listPanelH
        ) {
          this.scrollOrderList(deltaY * 0.45);
        }
      }
    );
  }

  private scrollOrderList(deltaY: number): void {
    this.listScrollY = Phaser.Math.Clamp(this.listScrollY + deltaY, 0, this.listMaxScrollY);
    this.listRowsContainer.setPosition(this.listPanelW / 2, 46 - this.listScrollY);
  }

  private updateOrderListRow(productId: string): void {
    const row = this.listRows.find((r) => r.def.productId === productId);
    if (!row) return;
    const collected = this.collectedCounts[productId] ?? 0;
    const required = row.def.requiredQty;
    const isComplete = collected >= required;

    const rowW = 216;
    const rowH = 50;
    row.bg.clear();
    if (isComplete) {
      drawRoundedBox(row.bg, -rowW / 2, -rowH / 2, rowW, rowH, 14, COLORS.mintBadge, COLORS.greenBtn, 2.5);
      row.nameText.setColor('#1f6e3a');
      row.qtyText.setPosition(rowW / 2 - 36, 0);
      row.qtyText.setColor('#269b4e');
      row.qtyText.setText(`${collected}/${required}`);
      if (!row.checkBadge.visible) {
        row.checkBadge.setVisible(true);
        row.checkBadge.setScale(0);
        this.tweens.add({
          targets: row.checkBadge,
          scaleX: 1,
          scaleY: 1,
          duration: 240,
          ease: 'Back.Out',
        });
      }
    } else {
      drawRoundedBox(row.bg, -rowW / 2, -rowH / 2, rowW, rowH, 14, 0xfff8dc, COLORS.orangeBtn, 2.5);
      row.qtyText.setText(`${collected}/${required}`);
      this.tweens.add({
        targets: row.qtyText,
        scaleX: 1.25,
        scaleY: 1.25,
        duration: 120,
        yoyo: true,
        ease: 'Back.Out',
      });
    }
  }

  // =========================================================================
  // CATEGORY HEADERS & INTERACTIVE FOOD DISPLAY
  // =========================================================================
  private createSectionSigns(): void {
    for (const s of RESTAURANT_SECTION_LABELS) {
      const c = this.add.container(0, 0).setDepth(15);
      const txt = this.add
        .text(0, -0.5, s.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: '14px',
          color: '#ffffff',
          stroke: '#632018',
          strokeThickness: 3,
          letterSpacing: 1,
        })
        .setOrigin(0.5);

      const w = Math.max(108, Math.ceil(txt.width) + 32);
      const h = 25;
      const g = this.add.graphics();
      g.fillStyle(0x2a180a, 0.28);
      g.fillRoundedRect(-w / 2 + 1.5, -h / 2 + 2.5, w, h, 11);
      // Warm cozy restaurant terracotta-red plaque matching the red-and-cream awning
      drawRoundedBox(g, -w / 2, -h / 2, w, h, 11, 0xc84b31, 0xfff6dc, 2.4);
      g.fillStyle(0xe87458, 0.48);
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

  private createFoodItems(): void {
    for (const def of RESTAURANT_DISPLAY_ITEMS) {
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

      const node: FoodItemNode = {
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
      container.setData('foodNode', node);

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

      this.foodNodes.push(node);
    }
  }

  // =========================================================================
  // BOTTOM-RIGHT — SERVING TRAY DROP TARGET
  // =========================================================================
  private createServingTray(): void {
    this.trayContainer = this.add.container(0, 0).setDepth(44);

    this.trayDropRing = this.add.graphics();
    this.redrawTrayDropRing(false, false);

    this.traySprite = this.add.image(0, 0, 'serving_tray').setOrigin(0.5, 1);
    this.trayIconsContainer = this.add.container(0, -44);

    const trayLabelBg = this.add.graphics();
    drawRoundedBox(trayLabelBg, -78, -15, 156, 30, 15, COLORS.creamPanel, COLORS.creamBorder, 3);
    const trayLabel = this.add
      .text(0, 0, 'Serving Tray', {
        fontFamily: FONT_DISPLAY,
        fontSize: '17px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    this.trayBadge = this.add.container(0, 12);
    this.trayBadge.add([trayLabelBg, trayLabel]);

    this.trayContainer.add([
      this.trayDropRing,
      this.traySprite,
      this.trayIconsContainer,
      this.trayBadge,
    ]);
  }

  private redrawTrayDropRing(dragging: boolean, hovered: boolean): void {
    this.trayDropRing.clear();
    if (!dragging) {
      this.trayDropRing.fillStyle(COLORS.goldGlow, 0.16);
      this.trayDropRing.fillEllipse(0, -44, 194, 118);
      this.trayDropRing.lineStyle(3, COLORS.creamBorder, 0.45);
      this.trayDropRing.strokeEllipse(0, -44, 194, 118);
      return;
    }

    const fill = hovered ? COLORS.greenBtn : COLORS.goldGlow;
    const alpha = hovered ? 0.34 : 0.24;
    const strokeColor = hovered ? COLORS.greenBtn : COLORS.orangeBtn;
    this.trayDropRing.fillStyle(fill, alpha);
    this.trayDropRing.fillEllipse(0, -44, hovered ? 226 : 210, hovered ? 142 : 130);
    this.trayDropRing.lineStyle(4, strokeColor, 0.95);
    this.trayDropRing.strokeEllipse(0, -44, hovered ? 226 : 210, hovered ? 142 : 130);
  }

  private isInsideTrayDropZone(x: number, y: number): boolean {
    const tx = this.trayContainer.x;
    const ty = this.trayContainer.y - 46;
    const nx = (x - tx) / 132;
    const ny = (y - ty) / 96;
    return nx * nx + ny * ny <= 1;
  }

  // =========================================================================
  // DRAG-AND-DROP MECHANICS
  // =========================================================================
  private bindDragEvents(): void {
    this.input.on(
      'dragstart',
      (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.GameObject) => {
        if (this.phase !== 'playing' || this.eduCardPending || this.eduCardModal || this.pauseModal) return;
        const container = gameObject as Phaser.GameObjects.Container;
        const node = container.getData('foodNode') as FoodItemNode | undefined;
        if (!node || node.collected) return;

        node.isDragging = true;
        this.resetIdleHintTimer();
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

        this.trayHovering = false;
        this.redrawTrayDropRing(true, false);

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
        const node = container.getData('foodNode') as FoodItemNode | undefined;
        if (!node || !node.isDragging) return;

        container.setPosition(dragX, dragY);

        const overTray = this.isInsideTrayDropZone(dragX, dragY - 20);
        if (overTray !== this.trayHovering) {
          this.trayHovering = overTray;
          this.redrawTrayDropRing(true, overTray);
          this.tweens.add({
            targets: this.trayContainer,
            scaleX: overTray ? 1.07 : 1,
            scaleY: overTray ? 1.07 : 1,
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
        const node = container.getData('foodNode') as FoodItemNode | undefined;
        if (!node || !node.isDragging) return;

        node.isDragging = false;
        node.glowRing.setFillStyle(COLORS.goldGlow, 0);
        this.trayHovering = false;
        this.redrawTrayDropRing(false, false);
        this.tweens.add({
          targets: this.trayContainer,
          scaleX: 1,
          scaleY: 1,
          duration: 120,
          ease: 'Sine.Out',
        });

        const droppedOnTray =
          this.phase === 'playing' && this.isInsideTrayDropZone(container.x, container.y - 20);

        if (!droppedOnTray) {
          this.returnNodeToShelf(node);
          if (this.mascot.getMood() === 'thinking') {
            this.mascot.setMood('happy');
          }
          const movedDist = Math.hypot(container.x - node.homeX, container.y - node.homeY);
          if (movedDist < 22 && this.totalUnitsCollected === 0) {
            this.speakAs('pip', 'Drag items from the display onto the Serving Tray!');
          }
          return;
        }

        this.handleTrayDrop(node);
      }
    );
  }

  private handleTrayDrop(node: FoodItemNode): void {
    const orderEntry = RESTAURANT_ORDER_ITEMS.find((e) => e.productId === node.def.productId);
    if (!orderEntry) {
      this.handleIncorrectDrop(node);
      return;
    }

    const currentQty = this.collectedCounts[orderEntry.productId] ?? 0;
    if (currentQty >= orderEntry.requiredQty) {
      this.handleExcessDrop(node);
      return;
    }

    this.handleCorrectDrop(node, orderEntry);
  }

  private handleCorrectDrop(node: FoodItemNode, entry: ShoppingListEntryDef): void {
    // Prevent this instance from ever being counted twice
    node.collected = true;
    node.container.disableInteractive();
    this.input.setDraggable(node.container, false);

    this.collectedCounts[entry.productId] = (this.collectedCounts[entry.productId] ?? 0) + 1;
    this.totalUnitsCollected += 1;

    const allCompleted = this.getCompletedOrderCount() >= RESTAURANT_ORDER_ITEMS.length;

    audioManager.playCorrect();
    this.updateOrderListRow(entry.productId);
    this.redrawProgressPill();
    this.syncState();

    // Animate item smoothly onto the serving tray
    const targetX = this.trayContainer.x;
    const targetY = this.trayContainer.y - 46;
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
        this.addIconToTray(node.def.textureKey);
        this.playTraySuccessFeedback(targetX, targetY);
      },
    });

    const positiveMsg =
      RESTAURANT_POSITIVE_FEEDBACK[this.feedbackIdx % RESTAURANT_POSITIVE_FEEDBACK.length];
    this.feedbackIdx += 1;

    this.mascot.setMood('excited', { revertAfterMs: 2400 });
    this.chefBruno.setMood('excited', { revertAfterMs: 2200 });

    // Educational card appears ONCE per product type
    const shouldShowEduCard = !this.shownEduCards.has(entry.productId);
    if (shouldShowEduCard) {
      this.shownEduCards.add(entry.productId);
      this.pendingCompletionAfterCard = allCompleted;
      this.eduCardPending = true;

      // Avoid competing speech bubble while card opens; queue encouraging/contextual message for after card closes
      this.hideAllBubbles(true);
      if (!allCompleted) {
        if (this.shownEduCards.size % 2 === 0 && this.tipIdx < RESTAURANT_CONTEXTUAL_TIPS.length) {
          this.pendingPostCardSpeech = {
            speaker: 'bruno',
            msg: RESTAURANT_CONTEXTUAL_TIPS[this.tipIdx++],
          };
        } else {
          this.pendingPostCardSpeech = {
            speaker: 'pip',
            msg: positiveMsg,
          };
        }
      }

      this.time.delayedCall(260, () => {
        this.eduCardPending = false;
        if (!this._transitioning) {
          this.showEducationalCard(entry);
        }
      });
    } else if (allCompleted) {
      this.triggerMissionCompletion();
    } else {
      // Repeat unit of Sandwich or Orange Juice — immediate positive feedback without repeating edu card
      this.speakAs('pip', positiveMsg);
      this.resetIdleHintTimer();
    }
  }

  private handleIncorrectDrop(node: FoodItemNode): void {
    this.returnNodeToShelf(node);
    this.mistakes += 1;
    this.syncState();

    this.cameras.main.shake(170, 0.0045);
    audioManager.playWrong();

    this.mascot.setMood('confused', { revertAfterMs: 3600 });
    this.speakAs('pip', "Oops! That's not on our customer's order. Try again!");
    this.resetIdleHintTimer();
  }

  private handleExcessDrop(node: FoodItemNode): void {
    this.returnNodeToShelf(node);
    this.cameras.main.shake(130, 0.003);
    audioManager.playWrong();

    this.mascot.setMood('encouraging', { revertAfterMs: 3000 });
    this.speakAs('pip', 'We already have enough of that one!');
    this.resetIdleHintTimer();
  }

  private returnNodeToShelf(node: FoodItemNode): void {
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

  private addIconToTray(textureKey: string): void {
    // Arrange up to 8 collected products neatly in 2 tidy rows of 4 across the tray surface
    const idx = this.trayIconsContainer.length;
    const row = Math.floor(idx / 4);
    const col = idx % 4;
    const offsetX = -48 + col * 32 + (row === 1 ? 4 : 0);
    const offsetY = 4 - row * 22;

    const icon = this.add.image(offsetX, offsetY, textureKey);
    icon.setScale(28 / 256);
    icon.setAlpha(0);
    this.trayIconsContainer.add(icon);

    this.tweens.add({
      targets: icon,
      alpha: 1,
      scaleX: 34 / 256,
      scaleY: 34 / 256,
      duration: 210,
      ease: 'Back.Out',
    });
  }

  private playTraySuccessFeedback(targetX: number, targetY: number): void {
    this.tweens.add({
      targets: this.trayContainer,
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
  // EDUCATIONAL INFORMATION CARD (REUSED DESIGN LANGUAGE)
  // =========================================================================
  private showEducationalCard(entry: ShoppingListEntryDef): void {
    if (this.eduCardModal) {
      this.eduCardModal.destroy(true);
      this.eduCardModal = null;
    }

    this.phase = 'edu_card';
    this.pipBubble.setPaused(true);
    this.brunoBubble.setPaused(true);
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
    const catW = Math.max(150, entry.category.length * 11 + 34);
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
        if (!this.pendingCompletionAfterCard) {
          this.phase = 'playing';
          this.pipBubble.setPaused(false);
          this.brunoBubble.setPaused(false);
          this.syncState();
          this.resetIdleHintTimer();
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
            if (this.pendingCompletionAfterCard) {
              this.pendingCompletionAfterCard = false;
              this.triggerMissionCompletion();
            } else if (this.pendingPostCardSpeech) {
              const queued = this.pendingPostCardSpeech;
              this.pendingPostCardSpeech = null;
              if (queued.speaker === 'bruno') {
                this.chefBruno.setMood('talking', { revertAfterMs: 3600 });
              }
              this.speakAs(queued.speaker, queued.msg);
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
  // INTERACTIVE 3-DIALOGUE STORY INTRODUCTION (CHEF BRUNO & PIP)
  // =========================================================================
  private createStoryIntro(): void {
    this.introActive = true;
    this.introIndex = 0;
    this.introLockUntil = 0;
    this.phase = 'intro';

    // Hide gameplay characters & tray during intro so characters never duplicate
    this.mascot.setVisible(false);
    this.chefBruno.setVisible(false);
    this.trayContainer.setVisible(false);

    const { width, height } = this.scale;
    this.introBackdrop = this.add
      .rectangle(width / 2, height / 2, width, height, 0x3b2c1d, 0.44)
      .setDepth(300)
      .setInteractive();

    // Pip on left, Chef Bruno on right
    this.introMascot = new MascotCharacter(this, 0, 0, 310);
    this.introChef = new ChefBrunoCharacter(this, 0, 0, 310);

    // Comic speech bubbles anchored directly above each speaker's head
    this.introPipBubble = new MascotSpeechBubble(this, this.introMascot, 325);
    this.introBrunoBubble = new MascotSpeechBubble(this, this.introChef, 325);

    // Bottom-center navigation controls (progress dots + Next / Let's Go button)
    this.introControlsGroup = this.add.container(0, 0).setDepth(335);
    this.introStepDots = [];
    const totalSteps = RESTAURANT_INTRO_LINES.length;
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
    const line = RESTAURANT_INTRO_LINES[this.introIndex];
    if (!line) {
      this.finishStoryIntro();
      return;
    }

    this.introStepDots.forEach((dot, idx) => {
      dot.setFillStyle(idx === this.introIndex ? COLORS.goldStar : 0xfff8e7, idx <= this.introIndex ? 1 : 0.45);
      dot.setScale(idx === this.introIndex ? 1.3 : 1);
    });

    this.introChef?.setMood(line.brunoMood);
    this.introMascot?.setMood(line.pipMood);

    // Only ONE character speaks at a time, with comic bubble directly above that speaker's head
    if (line.speaker === 'bruno') {
      this.introPipBubble?.hide(true);
      this.introBrunoBubble?.show(line.text, { autoHideMs: null });
      this.introChef?.container.setAlpha(1);
      this.introMascot?.container.setAlpha(0.84);
    } else {
      this.introBrunoBubble?.hide(true);
      this.introPipBubble?.show(line.text, { autoHideMs: null });
      this.introMascot?.container.setAlpha(1);
      this.introChef?.container.setAlpha(0.84);
    }

    if (this.introActionBtn) {
      this.introActionBtn.destroy(true);
      this.introActionBtn = null;
    }

    const isFinal = this.introIndex >= RESTAURANT_INTRO_LINES.length - 1;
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

        if (this.introIndex < RESTAURANT_INTRO_LINES.length - 1) {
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
    const brunoX = Math.min(width - 110, width * 0.73);

    this.introMascot?.setLayout(pipX, charY, charH);
    this.introChef?.setLayout(brunoX, charY, charH);

    this.introPipBubble?.setAvoidRects({
      minTop: 20,
      maxRight: Math.min(width - 20, width * 0.56),
      maxWidth: Math.min(340, width * 0.44),
      allowSideFallback: false,
    });
    this.introBrunoBubble?.setAvoidRects({
      minTop: 20,
      maxRight: width - 20,
      maxWidth: Math.min(340, width * 0.44),
      allowSideFallback: false,
    });

    this.introPipBubble?.syncToMascot(true);
    this.introBrunoBubble?.syncToMascot(true);

    this.introControlsGroup?.setPosition(width / 2, height - 46);
  }

  private finishStoryIntro(): void {
    if (!this.introActive) return;
    this.introActive = false;

    const targets: Phaser.GameObjects.GameObject[] = [];
    if (this.introBackdrop) targets.push(this.introBackdrop);
    if (this.introMascot) targets.push(this.introMascot.container);
    if (this.introChef) targets.push(this.introChef.container);
    if (this.introPipBubble) targets.push(this.introPipBubble.container);
    if (this.introBrunoBubble) targets.push(this.introBrunoBubble.container);
    if (this.introControlsGroup) targets.push(this.introControlsGroup);

    const backdropRef = this.introBackdrop;
    const mascotRef = this.introMascot;
    const chefRef = this.introChef;
    const pipBubbleRef = this.introPipBubble;
    const brunoBubbleRef = this.introBrunoBubble;
    const controlsRef = this.introControlsGroup;

    this.introBackdrop = null;
    this.introMascot = null;
    this.introChef = null;
    this.introPipBubble = null;
    this.introBrunoBubble = null;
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
          chefRef?.container.destroy(true);
          pipBubbleRef?.container.destroy(true);
          brunoBubbleRef?.container.destroy(true);
          controlsRef?.destroy(true);
        },
      });
    }

    this.phase = 'playing';
    this.mascot.setVisible(true);
    this.chefBruno.setVisible(true);
    this.trayContainer.setVisible(true);
    this.mascot.setMood('happy');
    this.chefBruno.setMood('idle');
    this.speakAs('bruno', 'An order tells us what a customer wants to eat.');
    this.resetIdleHintTimer();
    this.syncState();
  }

  // =========================================================================
  // PAUSE MODAL
  // =========================================================================
  private openPauseModal(): void {
    if (this.pauseModal) return;
    this.phase = 'paused';
    this.pipBubble.setPaused(true);
    this.brunoBubble.setPaused(true);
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
      this.phase = 'playing';
      this.pipBubble.setPaused(false);
      this.brunoBubble.setPaused(false);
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

    // Celebration confetti burst inside the restaurant
    const { width, height } = this.scale;
    const colors = [0xff708d, 0x3ec46d, 0x4da8f0, 0xffcf33, 0xffa73b];
    for (let i = 0; i < 28; i++) {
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

    // Step 1: Chef Bruno's thankful expression + thank-you dialogue
    this.chefBruno.setMood('thankful');
    this.mascot.setMood('celebrating', { loop: true });
    this.speakAs('bruno', 'Thank you so much for your help! The customer loved the food!', {
      autoHideMs: null,
    });

    const stars = computeStars(this.mistakes);
    const completedList: CompletedListSummary[] = RESTAURANT_ORDER_ITEMS.map((item) => ({
      productId: item.productId,
      name: item.name,
      iconTextureKey: item.iconTextureKey,
      collectedQty: this.collectedCounts[item.productId] ?? item.requiredQty,
      requiredQty: item.requiredQty,
    }));

    const payload: CompletionData = {
      level: 'restaurant',
      mistakes: this.mistakes,
      stars,
      totalUnitsCollected: this.totalUnitsCollected,
      completedList,
    };

    // Step 2: Pip's final celebration dialogue, then smooth transition to Victory Screen
    this.time.delayedCall(1550, () => {
      if (!this.scene.isActive()) return;
      this.chefBruno.setMood('celebrating', { loop: true });
      this.speakAs('pip', 'Amazing work! We prepared the perfect order!', {
        autoHideMs: null,
      });

      this.time.delayedCall(1450, () => {
        if (!this.scene.isActive()) return;
        this._transitioning = false;
        transitionToScene(this, 'CompletionScene', payload);
      });
    });
  }

  // =========================================================================
  // SINGLE-SPEAKER COMIC SPEECH BUBBLE MANAGEMENT & IDLE HINTS
  // =========================================================================
  private speakAs(
    speaker: 'pip' | 'bruno',
    msg: string,
    options?: { autoHideMs?: number | null }
  ): void {
    if (speaker === 'pip') {
      this.brunoBubble.hide(true);
      this.pipBubble.show(msg, options);
    } else {
      this.pipBubble.hide(true);
      this.brunoBubble.show(msg, options);
    }
  }

  private hideAllBubbles(immediate = false): void {
    this.pipBubble.hide(immediate);
    this.brunoBubble.hide(immediate);
  }

  private resetIdleHintTimer(): void {
    if (this.idleHintTimer) {
      this.idleHintTimer.remove(false);
      this.idleHintTimer = null;
    }
    this.idleHintTimer = this.time.delayedCall(14000, () => {
      if (this.phase !== 'playing') return;
      const nextNeeded = RESTAURANT_ORDER_ITEMS.find(
        (item) => (this.collectedCounts[item.productId] ?? 0) < item.requiredQty
      );
      if (nextNeeded) {
        this.mascot.setMood('thinking', { revertAfterMs: 3200 });
        this.speakAs(
          'pip',
          `Hint: Look for ${nextNeeded.name.toLowerCase()} and drag it onto the Serving Tray!`
        );
      }
    });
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
    this.missionTitleText.setPosition(width / 2 - 68 * titleScale, navH / 2);

    this.progressPillContainer.setScale(titleScale);
    this.progressPillContainer.setPosition(
      this.missionTitleText.x + this.missionTitleText.displayWidth / 2 + 78 * titleScale,
      navH / 2
    );

    // 2. Left Side — Scrollable Customer Order Panel
    const helperH = Math.min(height * 0.21, 146);
    const listX = 14;
    const listY = navH + 12;
    const panelW = Math.min(242, Math.max(210, width * 0.2));
    const maxAvailH = Math.max(180, height - listY - helperH - 18);
    const unscaledRowsH = RESTAURANT_ORDER_ITEMS.length * 57 - 7;
    const rowScale = Math.min(
      1,
      (panelW - 18) / 216,
      Math.max(0.72, (maxAvailH - 56) / unscaledRowsH)
    );
    const rowsTotalH = unscaledRowsH * rowScale;
    const fullContentH = Math.ceil(rowsTotalH + 56);
    const panelH = Math.min(fullContentH, maxAvailH);
    this.listPanelW = panelW;
    this.listPanelH = panelH;

    this.listPanelRoot.setPosition(listX, listY);
    this.listPanelBg.clear();
    this.listPanelBg.fillStyle(0x472f1a, 0.16);
    this.listPanelBg.fillRoundedRect(3, 5, panelW, panelH, 22);
    drawRoundedBox(this.listPanelBg, 0, 0, panelW, panelH, 22, COLORS.creamPanel, COLORS.creamBorder, 4);

    this.listTitleText.setPosition(panelW / 2, 22);
    this.listTitleText.setScale(Math.min(1, panelW / 236));

    const needsScroll = rowsTotalH > panelH - 54;
    const innerViewportH = needsScroll ? panelH - 68 : panelH - 50;
    this.listMaxScrollY = needsScroll ? Math.max(0, rowsTotalH - innerViewportH) : 0;
    this.listScrollY = Phaser.Math.Clamp(this.listScrollY, 0, this.listMaxScrollY);
    this.listRowsContainer.setPosition(panelW / 2, 46 - this.listScrollY);
    this.listRowsContainer.setScale(rowScale);

    this.listMaskGraphics.clear();
    this.listMaskGraphics.fillStyle(0xffffff, 1);
    this.listMaskGraphics.fillRect(listX + 6, listY + 42, panelW - 12, innerViewportH + 2);

    this.listScrollHint.setVisible(needsScroll && this.listMaxScrollY > 2);
    this.listScrollHint.setPosition(panelW / 2, panelH - 11);

    // 3. Center — Restaurant Food Display Shelves
    const stageLeft = listX + panelW + 18;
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

    // Position Category Header Signs cleanly above their corresponding products
    const signOffsetsY = [148, 285, 397];
    const signScale = Math.max(0.7, Math.min(1, shelfScaleY / 1.02));
    for (const sign of this.sectionSigns) {
      const rackX = sign.rackIndex === 0 ? leftRackX : rightRackX;
      const sy = shelfSpriteY + (signOffsetsY[sign.tierIndex] - 256) * shelfScaleY;
      sign.container.setPosition(rackX, sy);
      sign.container.setScale(signScale);
    }

    // Position every draggable food item cleanly on its ledge
    const baseItemVisualH = Math.min(68 * shelfScaleX, 56 * shelfScaleY);
    for (const node of this.foodNodes) {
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

    // 4. Bottom-Left — Pip Mascot & Chef Bruno side-by-side below the Order List
    const pipX = Math.max(60, listX + panelW * 0.28);
    const brunoX = Math.max(pipX + Math.max(82, helperH * 0.72), listX + panelW * 0.80);
    const charY = height - 6;
    this.mascot.setLayout(pipX, charY, helperH);
    this.chefBruno.setLayout(brunoX, charY, helperH * 1.04);

    // 5. Bottom-Right — Serving Tray
    const trayW = Math.min(width * 0.18, 200);
    const trayScale = trayW / 512;
    this.traySprite.setScale(trayScale);
    this.trayIconsContainer.setPosition(0, -trayScale * 126);
    const trayX = width - Math.max(114, trayW * 0.62);
    this.trayContainer.setPosition(trayX, height - 24);

    // 6. Sync Comic Speech Bubbles with exact non-overlapping avoidance bounds
    const commonAvoid = {
      listRight: listX + panelW,
      listBottom: listY + panelH,
      shelfLeft: leftRackX - rackW / 2,
      shelfBottom: rackBottomY,
      basketLeft: trayX - Math.max(108, trayW * 0.6),
    };
    this.pipBubble.setAvoidRects(commonAvoid);
    this.brunoBubble.setAvoidRects({
      ...commonAvoid,
      maxRight: trayX - Math.max(114, trayW * 0.62),
    });
    this.pipBubble.syncToMascot(true);
    this.brunoBubble.syncToMascot(true);

    // 7. Intro Overlay Layout (if active)
    if (this.introActive) {
      this.layoutIntro();
    }

    this.syncState();
  }

  private syncState(): void {
    const collectedSummary: string[] = [];
    for (const item of RESTAURANT_ORDER_ITEMS) {
      const qty = this.collectedCounts[item.productId] ?? 0;
      if (qty > 0) {
        collectedSummary.push(`${item.productId}:${qty}/${item.requiredQty}`);
      }
    }
    updateGameState({
      screen: 'playing',
      sceneName: 'Restaurant',
      score: this.totalUnitsCollected,
      progress: `${this.getCompletedOrderCount()}/${RESTAURANT_ORDER_ITEMS.length}`,
      collected: collectedSummary,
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
    this.brunoBubble?.syncToMascot();
    if (this.introActive) {
      this.introPipBubble?.syncToMascot();
      this.introBrunoBubble?.syncToMascot();
    }
  }
}
