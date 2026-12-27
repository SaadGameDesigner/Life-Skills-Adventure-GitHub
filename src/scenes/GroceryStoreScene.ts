import { player } from '../services/PlayerService';
import Phaser from 'phaser';
import {
  COLORS,
  SHELF_ITEMS,
  SHELF_SECTION_LABELS,
  SHELF_TIER_Y,
  SHOPPING_LIST_ITEMS,
  computeStars,
} from '../data/gameData';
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
import { MascotSpeechBubble } from '../ui/MascotSpeechBubble';

interface ShelfItemNode {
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

interface ShoppingListRowView {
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

export class GroceryStoreScene extends Phaser.Scene {
  public _transitioning = false;
  private phase: 'intro' | 'playing' | 'edu_card' | 'paused' | 'celebrating' = 'intro';

  private pauseModal: Phaser.GameObjects.Container | null = null;
  private settingsModal: Phaser.GameObjects.Container | null = null;
  private eduCardModal: Phaser.GameObjects.Container | null = null;

  private bgImage!: Phaser.GameObjects.Image;
  private leftShelf!: Phaser.GameObjects.Image;
  private rightShelf!: Phaser.GameObjects.Image;
  private sectionSigns: SectionSignView[] = [];
  private shelfNodes: ShelfItemNode[] = [];

  // Mission tracking
  private collectedCounts: Record<string, number> = {};
  private shownEduCards = new Set<string>();
  private totalUnitsCollected = 0;
  private mistakes = 0;
  private pendingCompletionAfterCard = false;
  private eduCardPending = false;

  // Top Navigation Bar
  private topBarBg!: Phaser.GameObjects.Graphics;
  private backBtn!: Phaser.GameObjects.Container;
  private missionTitleText!: Phaser.GameObjects.Text;
  private progressPillContainer!: Phaser.GameObjects.Container;
  private progressPillBg!: Phaser.GameObjects.Graphics;
  private progressPillText!: Phaser.GameObjects.Text;
  private pauseBtn!: Phaser.GameObjects.Container;

  // Left Side — Scrollable Shopping List Panel
  private listPanelRoot!: Phaser.GameObjects.Container;
  private listPanelBg!: Phaser.GameObjects.Graphics;
  private listTitleText!: Phaser.GameObjects.Text;
  private listRowsContainer!: Phaser.GameObjects.Container;
  private listMaskGraphics!: Phaser.GameObjects.Graphics;
  private listRows: ShoppingListRowView[] = [];
  private listScrollY = 0;
  private listMaxScrollY = 0;
  private listPanelW = 240;
  private listPanelH = 400;
  private listScrollHint!: Phaser.GameObjects.Text;

  // Lower-Left — Mascot & Comic Speech Bubble
  private mascot!: MascotCharacter;
  private speechBubble!: MascotSpeechBubble;
  private idleHintTimer: Phaser.Time.TimerEvent | null = null;

  // Bottom-Right — Shopping Basket Drop Target
  private basketContainer!: Phaser.GameObjects.Container;
  private basketDropRing!: Phaser.GameObjects.Graphics;
  private basketSprite!: Phaser.GameObjects.Image;
  private basketIconsContainer!: Phaser.GameObjects.Container;
  private basketBadge!: Phaser.GameObjects.Container;
  private basketHovering = false;

  // Intro state
  private introActive = false;
  private introStep: 0 | 1 = 0;
  private introBackdrop: Phaser.GameObjects.Rectangle | null = null;
  private introBubbleGroup: Phaser.GameObjects.Container | null = null;
  private introGrocer: Phaser.GameObjects.Image | null = null;
  private introMascot: MascotCharacter | null = null;
  private introBubbleBg!: Phaser.GameObjects.Graphics;
  private introSpeakerBg!: Phaser.GameObjects.Graphics;
  private introSpeakerText!: Phaser.GameObjects.Text;
  private introDialogText!: Phaser.GameObjects.Text;
  private introActionBtn: Phaser.GameObjects.Container | null = null;

  constructor() {
    super({ key: 'GroceryStoreScene' });
  }

  create(): void {
    player.begin('grocery_store');
    this._transitioning = false;
    this.phase = 'intro';
    this.pauseModal = null;
    this.settingsModal = null;
    this.eduCardModal = null;
    this.introActive = false;
    this.introBackdrop = null;
    this.introBubbleGroup = null;
    this.introGrocer = null;
    this.introMascot = null;
    this.introActionBtn = null;
    this.shelfNodes = [];
    this.sectionSigns = [];
    this.listRows = [];
    this.collectedCounts = {};
    this.shownEduCards = new Set<string>();
    this.totalUnitsCollected = 0;
    this.mistakes = 0;
    this.pendingCompletionAfterCard = false;
    this.eduCardPending = false;
    this.listScrollY = 0;
    this.listMaxScrollY = 0;
    this.basketHovering = false;
    this.idleHintTimer = null;

    for (const item of SHOPPING_LIST_ITEMS) {
      this.collectedCounts[item.productId] = 0;
    }

    audioManager.initForScene(this);

    const { width, height } = this.scale;
    this.bgImage = this.add.image(width / 2, height / 2, 'grocery_interior_bg');
    fitCoverBackground(this.bgImage, width, height);

    // Center Shelves & Section Signs
    this.leftShelf = this.add.image(0, 0, 'wooden_shelf').setOrigin(0.5, 0.5).setDepth(10);
    this.rightShelf = this.add.image(0, 0, 'wooden_shelf').setOrigin(0.5, 0.5).setDepth(10);
    this.createSectionSigns();

    // Create all draggable shelf items
    this.createShelfItems();

    // Top Navigation Bar
    this.createTopNavBar();

    // Left Shopping List Panel
    this.createShoppingListPanel();

    // Lower-Left Mascot & Comic Speech Bubble
    this.mascot = new MascotCharacter(this, 0, 0, 48);
    this.mascot.setMood('happy');
    this.speechBubble = new MascotSpeechBubble(this, this.mascot, 62);

    // Bottom-Right Shopping Basket
    this.createShoppingBasket();

    // Global drag handlers
    this.bindDragEvents();

    // Story Introduction Overlay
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
      .text(0, 0, 'Grocery Store', {
        fontFamily: FONT_DISPLAY,
        fontSize: '30px',
        color: '#5c3a21',
      })
      .setOrigin(0.5)
      .setDepth(72);

    this.progressPillContainer = this.add.container(0, 0).setDepth(72);
    this.progressPillBg = this.add.graphics();
    this.progressPillText = this.add
      .text(0, 0, '0/6', {
        fontFamily: FONT_DISPLAY,
        fontSize: '21px',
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
    const completed = this.getCompletedListCount();
    const total = SHOPPING_LIST_ITEMS.length;
    this.progressPillText.setText(`${completed}/${total}`);
    this.progressPillBg.clear();
    const fill = completed >= total ? COLORS.greenBtn : COLORS.orangeBtn;
    drawRoundedBox(this.progressPillBg, -42, -18, 84, 36, 18, fill, 0xffffff, 3);
  }

  private getCompletedListCount(): number {
    let count = 0;
    for (const item of SHOPPING_LIST_ITEMS) {
      if ((this.collectedCounts[item.productId] ?? 0) >= item.requiredQty) {
        count += 1;
      }
    }
    return count;
  }

  // =========================================================================
  // LEFT SIDE — SCROLLABLE SHOPPING LIST PANEL
  // =========================================================================
  private createShoppingListPanel(): void {
    this.listPanelRoot = this.add.container(0, 0).setDepth(58);
    this.listPanelBg = this.add.graphics();
    this.listPanelRoot.add(this.listPanelBg);

    this.listTitleText = this.add
      .text(0, 22, 'Your Shopping List', {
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

    // Create the 6 shopping list rows
    const rowW = 216;
    const rowH = 50;
    const rowGap = 7;

    SHOPPING_LIST_ITEMS.forEach((entry, idx) => {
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

    // Mouse wheel scroll when cursor is over the left list panel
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
          this.scrollShoppingList(deltaY * 0.45);
        }
      }
    );
  }

  private scrollShoppingList(deltaY: number): void {
    this.listScrollY = Phaser.Math.Clamp(this.listScrollY + deltaY, 0, this.listMaxScrollY);
    this.listRowsContainer.setPosition(this.listPanelW / 2, 46 - this.listScrollY);
  }

  private updateShoppingListRow(productId: string): void {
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
  // SHELF SECTION SIGNS & DRAGGABLE SHELF ITEMS
  // =========================================================================
  private createSectionSigns(): void {
    for (const s of SHELF_SECTION_LABELS) {
      const c = this.add.container(0, 0).setDepth(15);
      const txt = this.add
        .text(0, -0.5, s.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: '14px',
          color: '#ffffff',
          stroke: '#194a2e',
          strokeThickness: 3,
          letterSpacing: 1,
        })
        .setOrigin(0.5);

      const w = Math.max(96, Math.ceil(txt.width) + 28);
      const h = 24;
      const g = this.add.graphics();
      // Subtle warm drop shadow behind header sign
      g.fillStyle(0x2a180a, 0.28);
      g.fillRoundedRect(-w / 2 + 1.5, -h / 2 + 2.5, w, h, 10);
      // Contrasting cozy grocery-green sign plaque matching the store awning
      drawRoundedBox(g, -w / 2, -h / 2, w, h, 10, 0x2d7d4f, 0xfff6dc, 2.2);
      // Subtle top highlight strip for cartoon polish
      g.fillStyle(0x4eb074, 0.45);
      g.fillRoundedRect(-w / 2 + 8, -h / 2 + 3, w - 16, 4, 2);
      // Tiny warm wood/gold corner pins
      g.fillStyle(0xffe699, 0.9);
      g.fillCircle(-w / 2 + 7, 0, 2);
      g.fillCircle(w / 2 - 7, 0, 2);

      c.add([g, txt]);
      this.sectionSigns.push({
        rackIndex: s.rackIndex,
        tierIndex: s.tierIndex,
        container: c,
      });
    }
  }

  private createShelfItems(): void {
    for (const def of SHELF_ITEMS) {
      const container = this.add.container(0, 0).setDepth(22);

      const glowRing = this.add.circle(0, -32, 38, COLORS.goldGlow, 0);
      container.add(glowRing);

      const sprite = this.add.image(0, 0, def.textureKey).setOrigin(0.5, 1);
      container.add(sprite);

      const hitW = def.productId === 'eggs' ? 54 : def.productId === 'apples' ? 62 : 90;
      const hitH = def.productId === 'eggs' ? 68 : 96;
      container.setInteractive(
        new Phaser.Geom.Rectangle(-hitW / 2, -hitH + 10, hitW, hitH),
        Phaser.Geom.Rectangle.Contains
      );
      if (container.input) {
        container.input.cursor = 'grab';
      }
      this.input.setDraggable(container);

      const node: ShelfItemNode = {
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
      container.setData('shelfNode', node);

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

      this.shelfNodes.push(node);
    }
  }

  // =========================================================================
  // BOTTOM-RIGHT — SHOPPING BASKET DROP TARGET
  // =========================================================================
  private createShoppingBasket(): void {
    this.basketContainer = this.add.container(0, 0).setDepth(44);

    // Drop target highlight ring behind basket
    this.basketDropRing = this.add.graphics();
    this.redrawBasketDropRing(false, false);

    this.basketIconsContainer = this.add.container(0, -40);
    this.basketSprite = this.add.image(0, 0, 'shopping_basket').setOrigin(0.5, 1);

    const basketLabelBg = this.add.graphics();
    drawRoundedBox(basketLabelBg, -86, -15, 172, 30, 15, COLORS.creamPanel, COLORS.creamBorder, 3);
    const basketLabel = this.add
      .text(0, 0, 'Shopping Basket', {
        fontFamily: FONT_DISPLAY,
        fontSize: '17px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    this.basketBadge = this.add.container(0, 12);
    this.basketBadge.add([basketLabelBg, basketLabel]);

    this.basketContainer.add([
      this.basketDropRing,
      this.basketIconsContainer,
      this.basketSprite,
      this.basketBadge,
    ]);
  }

  private redrawBasketDropRing(dragging: boolean, hovered: boolean): void {
    this.basketDropRing.clear();
    if (!dragging) {
      // Subtle always-visible warm drop-zone halo so players recognize it as a target
      this.basketDropRing.fillStyle(COLORS.goldGlow, 0.16);
      this.basketDropRing.fillCircle(0, -56, 76);
      this.basketDropRing.lineStyle(3, COLORS.creamBorder, 0.45);
      this.basketDropRing.strokeCircle(0, -56, 76);
      return;
    }

    const fill = hovered ? COLORS.greenBtn : COLORS.goldGlow;
    const alpha = hovered ? 0.34 : 0.24;
    const strokeColor = hovered ? COLORS.greenBtn : COLORS.orangeBtn;
    this.basketDropRing.fillStyle(fill, alpha);
    this.basketDropRing.fillCircle(0, -56, hovered ? 92 : 84);
    this.basketDropRing.lineStyle(4, strokeColor, 0.95);
    this.basketDropRing.strokeCircle(0, -56, hovered ? 92 : 84);
  }

  private isInsideBasketDropZone(x: number, y: number): boolean {
    const bx = this.basketContainer.x;
    const by = this.basketContainer.y - 54;
    const dx = x - bx;
    const dy = y - by;
    return Math.hypot(dx, dy) <= 118;
  }

  // =========================================================================
  // DRAG-AND-DROP CORE MECHANIC
  // =========================================================================
  private bindDragEvents(): void {
    this.input.on(
      'dragstart',
      (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.GameObject) => {
        if (this.phase !== 'playing' || this.eduCardPending) return;
        const container = gameObject as Phaser.GameObjects.Container;
        const node = container.getData('shelfNode') as ShelfItemNode | undefined;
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
        const node = container.getData('shelfNode') as ShelfItemNode | undefined;
        if (!node || !node.isDragging) return;

        container.setPosition(dragX, dragY);

        const overBasket = this.isInsideBasketDropZone(dragX, dragY - 24);
        if (overBasket !== this.basketHovering) {
          this.basketHovering = overBasket;
          this.redrawBasketDropRing(true, overBasket);
          this.tweens.add({
            targets: this.basketContainer,
            scaleX: overBasket ? 1.08 : 1,
            scaleY: overBasket ? 1.08 : 1,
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
        const node = container.getData('shelfNode') as ShelfItemNode | undefined;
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

        const droppedInBasket =
          this.phase === 'playing' && this.isInsideBasketDropZone(container.x, container.y - 24);

        if (!droppedInBasket) {
          // Smoothly return to shelf if released outside basket (no penalty)
          this.returnNodeToShelf(node);
          if (this.mascot.getMood() === 'thinking') {
            this.mascot.setMood('happy');
          }
          // Gentle reminder if they just tapped without dragging
          const movedDist = Math.hypot(container.x - node.homeX, container.y - node.homeY);
          if (movedDist < 22 && this.totalUnitsCollected === 0) {
            this.setMascotSpeech('Drag items from the shelves and drop them into the Shopping Basket!');
          }
          return;
        }

        // Dropped inside Shopping Basket — validate!
        this.handleBasketDrop(node);
      }
    );
  }

  private handleBasketDrop(node: ShelfItemNode): void {
    const listEntry = SHOPPING_LIST_ITEMS.find((e) => e.productId === node.def.productId);
    const currentQty = listEntry ? (this.collectedCounts[listEntry.productId] ?? 0) : 0;
    const isValidNeeded = Boolean(listEntry && currentQty < listEntry.requiredQty);

    if (isValidNeeded && listEntry) {
      this.handleCorrectDrop(node, listEntry);
    } else {
      this.handleIncorrectDrop(node);
    }
  }

  private handleCorrectDrop(node: ShelfItemNode, entry: ShoppingListEntryDef): void {
    // Mark this specific unit collected so it cannot be counted twice
    node.collected = true;
    node.container.disableInteractive();
    this.input.setDraggable(node.container, false);

    this.collectedCounts[entry.productId] = (this.collectedCounts[entry.productId] ?? 0) + 1;
    this.totalUnitsCollected += 1;

    const newQty = this.collectedCounts[entry.productId];
    const entryJustCompleted = newQty >= entry.requiredQty;
    const allCompleted = this.getCompletedListCount() >= SHOPPING_LIST_ITEMS.length;

    audioManager.playCorrect();
    this.updateShoppingListRow(entry.productId);
    this.redrawProgressPill();
    this.syncState();

    // Animate item popping into the basket
    const targetX = this.basketContainer.x;
    const targetY = this.basketContainer.y - 54;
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

    // Mascot reaction & speech
    if (allCompleted) {
      this.mascot.setMood('celebrating', { loop: true });
      this.setMascotSpeech('Amazing work! We completed our mission!', { autoHideMs: null });
    } else if (entryJustCompleted) {
      this.mascot.setMood('excited', { revertAfterMs: 2800 });
      this.setMascotSpeech(
        entry.requiredQty > 1
          ? `Awesome! We collected all ${entry.requiredQty} ${entry.name.toLowerCase()}!`
          : entry.foundMessage
      );
    } else {
      this.mascot.setMood('encouraging', { revertAfterMs: 2400 });
      const remaining = entry.requiredQty - newQty;
      this.setMascotSpeech(
        `Great job! ${newQty}/${entry.requiredQty} ${entry.name.toLowerCase()} collected! ${remaining} more to go!`
      );
    }

    // Educational Information Card — show ONCE per product type
    const shouldShowEduCard = !this.shownEduCards.has(entry.productId);
    if (shouldShowEduCard) {
      this.shownEduCards.add(entry.productId);
      this.pendingCompletionAfterCard = allCompleted;
      this.eduCardPending = true;
      this.time.delayedCall(260, () => {
        this.eduCardPending = false;
        if (!this._transitioning) {
          this.showEducationalCard(entry);
        }
      });
    } else if (allCompleted) {
      this.triggerMissionCompletion();
    } else {
      this.resetIdleHintTimer();
    }
  }

  private handleIncorrectDrop(node: ShelfItemNode): void {
    // 1. Return smoothly to original shelf position
    this.returnNodeToShelf(node);

    // 2. Track mistake (only for stars — never remove lives or deduct points)
    this.mistakes += 1;
    this.syncState();

    // 3. Quick, subtle screen shake
    this.cameras.main.shake(170, 0.0045);

    // 4. Gentle wrong sound
    audioManager.playWrong();

    // 5. Mascot switches to cute confused expression
    this.mascot.setMood('confused', { revertAfterMs: 3600 });

    // 6. Display exact required message in speech bubble
    this.setMascotSpeech("Oops! That's the wrong one. Try again!");
    this.resetIdleHintTimer();
  }

  private returnNodeToShelf(node: ShelfItemNode): void {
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
    const row = Math.floor(idx / 5);
    const col = idx % 5;
    const offsetX = -38 + col * 19 + (row % 2) * 8;
    const offsetY = -12 - row * 12;

    const peek = this.add.image(offsetX, offsetY, textureKey);
    peek.setScale(34 / 256);
    peek.setAlpha(0);
    this.basketIconsContainer.add(peek);

    this.tweens.add({
      targets: peek,
      alpha: 1,
      scaleX: 38 / 256,
      scaleY: 38 / 256,
      duration: 200,
      ease: 'Back.Out',
    });
  }

  private playBasketSuccessFeedback(targetX: number, targetY: number): void {
    this.tweens.add({
      targets: this.basketContainer,
      scaleX: 1.12,
      scaleY: 0.9,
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
        y: targetY - 12 + Math.sin(angle) * 40,
        alpha: 0,
        scale: 0.03,
        duration: 420,
        ease: 'Quad.Out',
        onComplete: () => star.destroy(),
      });
    }
  }

  // =========================================================================
  // EDUCATIONAL INFORMATION CARD
  // =========================================================================
  private showEducationalCard(entry: ShoppingListEntryDef): void {
    if (this.eduCardModal) {
      this.eduCardModal.destroy(true);
      this.eduCardModal = null;
    }

    this.phase = 'edu_card';
    this.speechBubble.setPaused(true);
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

    // Header pill ("Food Fact!")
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

    // Product illustration medallion
    const medallion = this.add.graphics();
    medallion.fillStyle(0xfff1c9, 1);
    medallion.fillCircle(0, -56, 48);
    medallion.lineStyle(3, COLORS.creamBorder, 1);
    medallion.strokeCircle(0, -56, 48);
    const itemIcon = this.add.image(0, -56, entry.iconTextureKey);
    itemIcon.setScale(74 / 256);
    card.add([medallion, itemIcon]);

    // Product Name
    const nameTxt = this.add
      .text(0, 12, entry.name, {
        fontFamily: FONT_DISPLAY,
        fontSize: '30px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);
    card.add(nameTxt);

    // Short Child-Friendly Explanation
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

    // Dismiss Button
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
          this.speechBubble.setPaused(false);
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
            }
          },
        });
      },
    });
    card.add(gotItBtn);

    // Pop-in animation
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
  // STORY INTRODUCTION OVERLAY (BUNNY GROCER + EXPLORER MASCOT)
  // =========================================================================
  private createStoryIntro(): void {
    this.introActive = true;
    this.introStep = 0;
    this.phase = 'intro';

    // Hide lower-left gameplay mascot & basket during the story intro so characters never duplicate
    this.mascot.setVisible(false);
    this.basketContainer.setVisible(false);

    const { width, height } = this.scale;
    this.introBackdrop = this.add
      .rectangle(width / 2, height / 2, width, height, 0x3b2c1d, 0.44)
      .setDepth(300)
      .setInteractive();

    // Explorer Mascot (left)
    this.introMascot = new MascotCharacter(this, 0, 0, 310);
    this.introMascot.setMood('happy');

    // Lop-eared Bunny Grocer (right)
    this.introGrocer = this.add
      .image(0, 0, 'grocer_bunny_happy')
      .setOrigin(0.5, 1)
      .setDepth(310);

    // Story Speech Bubble Card (top-level container above backdrop so button hits directly)
    this.introBubbleGroup = this.add.container(0, 0).setDepth(320);
    this.introBubbleBg = this.add.graphics();
    this.introSpeakerBg = this.add.graphics();
    this.introSpeakerText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '20px',
        color: '#ffffff',
        stroke: '#2f1d0e',
        strokeThickness: 2,
      })
      .setOrigin(0.5);

    this.introDialogText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '23px',
        color: '#5c3a21',
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: 500 },
      })
      .setOrigin(0.5);

    this.introBubbleGroup.add([
      this.introBubbleBg,
      this.introSpeakerBg,
      this.introSpeakerText,
      this.introDialogText,
    ]);

    this.renderIntroStep();
  }

  private renderIntroStep(): void {
    if (!this.introBubbleGroup) return;
    const isStep1 = this.introStep === 0;
    const speakerName = isStep1 ? 'Clover the Grocer' : 'Your Guide';
    const speakerColor = isStep1 ? COLORS.greenBtn : COLORS.orangeBtn;
    const message = isStep1
      ? "Oh, hello! I'm preparing groceries for our neighborhood picnic. Could you help me collect everything on my shopping list?"
      : "Let's help! We'll find each item and put it in our shopping basket.";
    const btnLabel = isStep1 ? 'Next →' : 'Start Shopping!';

    const cardW = 580;
    const cardH = 230;

    this.introBubbleBg.clear();
    this.introBubbleBg.fillStyle(0x472f1a, 0.22);
    this.introBubbleBg.fillRoundedRect(-cardW / 2 + 5, -cardH / 2 + 8, cardW, cardH, 30);
    drawRoundedBox(
      this.introBubbleBg,
      -cardW / 2,
      -cardH / 2,
      cardW,
      cardH,
      30,
      COLORS.creamPanel,
      COLORS.creamBorder,
      5
    );

    const pillW = 210;
    this.introSpeakerBg.clear();
    drawRoundedBox(
      this.introSpeakerBg,
      -pillW / 2,
      -cardH / 2 - 20,
      pillW,
      40,
      20,
      speakerColor,
      0xffffff,
      3
    );
    this.introSpeakerText.setPosition(0, -cardH / 2);
    this.introSpeakerText.setText(speakerName);

    this.introDialogText.setPosition(0, -16);
    this.introDialogText.setWordWrapWidth(cardW - 60);
    this.introDialogText.setText(message);

    if (this.introActionBtn) {
      this.introActionBtn.destroy(true);
      this.introActionBtn = null;
    }

    const btn = createPillButton(this, {
      x: 0,
      y: cardH / 2 - 42,
      width: isStep1 ? 180 : 240,
      height: 54,
      label: btnLabel,
      fillColor: COLORS.greenBtn,
      shadowColor: COLORS.greenBtnDark,
      fontSize: 24,
      onClick: () => {
        if (!this.introActive) return;
        if (this.introStep === 0) {
          this.introStep = 1;
          this.introMascot?.setMood('excited');
          this.renderIntroStep();
        } else {
          this.finishStoryIntro();
        }
      },
    });
    this.introActionBtn = btn;
    this.introBubbleGroup.add(btn);

    // Subtle highlight on active speaker
    this.introGrocer?.setAlpha(isStep1 ? 1 : 0.85);
    this.introMascot?.container.setAlpha(isStep1 ? 0.85 : 1);
  }

  private finishStoryIntro(): void {
    if (!this.introActive) return;
    this.introActive = false;

    const targets: Phaser.GameObjects.GameObject[] = [];
    if (this.introBackdrop) targets.push(this.introBackdrop);
    if (this.introBubbleGroup) targets.push(this.introBubbleGroup);
    if (this.introGrocer) targets.push(this.introGrocer);
    if (this.introMascot) targets.push(this.introMascot.container);

    const backdropRef = this.introBackdrop;
    const bubbleRef = this.introBubbleGroup;
    const grocerRef = this.introGrocer;
    const mascotRef = this.introMascot;

    this.introBackdrop = null;
    this.introBubbleGroup = null;
    this.introGrocer = null;
    this.introMascot = null;
    this.introActionBtn = null;

    if (targets.length > 0) {
      this.tweens.add({
        targets,
        alpha: 0,
        duration: 200,
        ease: 'Sine.Out',
        onComplete: () => {
          backdropRef?.destroy();
          bubbleRef?.destroy(true);
          grocerRef?.destroy();
          mascotRef?.container.destroy(true);
        },
      });
    }

    this.phase = 'playing';
    this.mascot.setVisible(true);
    this.basketContainer.setVisible(true);
    this.mascot.setMood('happy');
    this.setMascotSpeech('Find the items on your shopping list and drag them into the basket.');
    this.resetIdleHintTimer();
    this.syncState();
  }

  // =========================================================================
  // PAUSE MODAL
  // =========================================================================
  private openPauseModal(): void {
    if (this.pauseModal) return;
    this.phase = 'paused';
    this.speechBubble.setPaused(true);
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
      this.speechBubble.setPaused(false);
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
      label: 'Restart Mission',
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
      label: 'Town Map',
      fillColor: COLORS.pinkAccent,
      shadowColor: 0xd14b68,
      fontSize: 20,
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

    this.mascot.setMood('celebrating', { loop: true });
    this.setMascotSpeech('Amazing work! We completed our mission!', { autoHideMs: null });
    audioManager.playComplete();

    // Quick burst of celebratory confetti inside the store before transition
    const { width, height } = this.scale;
    const colors = [0xff708d, 0x3ec46d, 0x4da8f0, 0xffcf33, 0xffa73b];
    for (let i = 0; i < 24; i++) {
      const piece = this.add
        .rectangle(
          Phaser.Math.Between(width * 0.25, width * 0.85),
          Phaser.Math.Between(height * 0.15, height * 0.45),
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
        duration: 950,
        ease: 'Quad.Out',
        onComplete: () => piece.destroy(),
      });
    }

    const stars = computeStars(this.mistakes);
    const completedList: CompletedListSummary[] = SHOPPING_LIST_ITEMS.map((item) => ({
      productId: item.productId,
      name: item.name,
      iconTextureKey: item.iconTextureKey,
      collectedQty: this.collectedCounts[item.productId] ?? item.requiredQty,
      requiredQty: item.requiredQty,
    }));

    const payload: CompletionData = {
      mistakes: this.mistakes,
      stars,
      totalUnitsCollected: this.totalUnitsCollected,
      completedList,
    };

    this.time.delayedCall(1050, () => {
      this._transitioning = false;
      transitionToScene(this, 'CompletionScene', payload);
    });
  }

  // =========================================================================
  // MASCOT COMIC SPEECH BUBBLE & GENTLE IDLE HINTS
  // =========================================================================
  private setMascotSpeech(msg: string, options?: { autoHideMs?: number | null }): void {
    this.speechBubble.show(msg, options);
  }

  private resetIdleHintTimer(): void {
    if (this.idleHintTimer) {
      this.idleHintTimer.remove(false);
      this.idleHintTimer = null;
    }
    this.idleHintTimer = this.time.delayedCall(14000, () => {
      if (this.phase !== 'playing') return;
      const nextNeeded = SHOPPING_LIST_ITEMS.find(
        (item) => (this.collectedCounts[item.productId] ?? 0) < item.requiredQty
      );
      if (nextNeeded) {
        this.mascot.setMood('thinking', { revertAfterMs: 3200 });
        this.setMascotSpeech(
          `Hint: Look on the shelves for ${nextNeeded.name.toLowerCase()} and drag it into the basket!`
        );
      }
    });
  }

  // =========================================================================
  // RESPONSIVE LANDSCAPE LAYOUT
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

    this.missionTitleText.setScale(Math.min(1, width / 960));
    this.missionTitleText.setPosition(width / 2 - 44, navH / 2);

    this.progressPillContainer.setScale(Math.min(1, width / 960));
    this.progressPillContainer.setPosition(
      this.missionTitleText.x + this.missionTitleText.displayWidth / 2 + 58,
      navH / 2
    );

    // 2. Left Side — Shopping List Panel (stops above lower-left Mascot)
    const helperH = Math.min(height * 0.21, 148);
    const listX = 14;
    const listY = navH + 12;
    const panelW = Math.min(242, Math.max(210, width * 0.2));
    const maxAvailH = Math.max(180, height - listY - helperH - 18);
    const unscaledRowsH = SHOPPING_LIST_ITEMS.length * 57 - 7;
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

    // Update mask rectangle for clean vertical scrolling
    this.listMaskGraphics.clear();
    this.listMaskGraphics.fillStyle(0xffffff, 1);
    this.listMaskGraphics.fillRect(listX + 6, listY + 42, panelW - 12, innerViewportH + 2);

    this.listScrollHint.setVisible(needsScroll && this.listMaxScrollY > 2);
    this.listScrollHint.setPosition(panelW / 2, panelH - 11);

    // 3. Center — Grocery Store Shelves (to the right of Shopping List, above bottom strip)
    const stageLeft = listX + panelW + 18;
    const stageRight = width - 18;
    const stageW = Math.max(360, stageRight - stageLeft);
    const stageCenterX = stageLeft + stageW / 2;

    const topClear = navH + 14;
    const bottomClear = Math.min(height * 0.23, 156);
    const stageH = Math.max(240, height - topClear - bottomClear);

    // Visible wooden rack in wooden_shelf.png spans yTex = 148..498 (350 texels tall, visual center yTex = 323)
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

    // Position Category Header Signs in a dedicated header band at the TOP of each shelf tier
    const signOffsetsY = [148, 285, 397];
    const signScale = Math.max(0.68, Math.min(1, shelfScaleY / 1.02));
    for (const sign of this.sectionSigns) {
      const rackX = sign.rackIndex === 0 ? leftRackX : rightRackX;
      const sy = shelfSpriteY + (signOffsetsY[sign.tierIndex] - 256) * shelfScaleY;
      sign.container.setPosition(rackX, sy);
      sign.container.setScale(signScale);
    }

    // Position every draggable shelf item cleanly on its ledge below the category header
    const baseItemVisualH = Math.min(68 * shelfScaleX, 54 * shelfScaleY);
    for (const node of this.shelfNodes) {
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

    // 4. Lower-Left — Explorer Mascot
    const hx = Math.max(66, width * 0.065);
    const hy = height - 6;
    this.mascot.setLayout(hx, hy, helperH);

    // 5. Bottom-Right — Shopping Basket
    const basketH = Math.min(height * 0.21, 142);
    const basketScale = basketH / 256;
    this.basketSprite.setScale(basketScale);
    this.basketIconsContainer.setPosition(0, -basketH * 0.5);
    const basketX = width - Math.max(98, width * 0.095);
    this.basketContainer.setPosition(basketX, height - 26);

    // Sync Comic Speech Bubble above the mascot with exact avoidance bounds
    this.speechBubble.setAvoidRects({
      listRight: listX + panelW,
      listBottom: listY + panelH,
      shelfLeft: leftRackX - rackW / 2,
      shelfBottom: rackBottomY,
      basketLeft: basketX - Math.max(90, basketH * 0.7),
    });
    this.speechBubble.syncToMascot(true);

    // 6. Intro Overlay Layout (if active)
    if (this.introActive) {
      if (this.introBackdrop) {
        this.introBackdrop.setPosition(width / 2, height / 2).setSize(width, height);
      }
      if (this.introBubbleGroup) {
        const bScale = Math.min(1, (width - 40) / 620, (height - 160) / 280);
        this.introBubbleGroup.setScale(bScale);
        this.introBubbleGroup.setPosition(width / 2, Math.max(150, height * 0.34));
      }
      const charH = Math.min(height * 0.38, 255);
      this.introMascot?.setLayout(Math.max(120, width * 0.18), height - 12, charH);
      if (this.introGrocer) {
        const grocerBaseY = height - 12;
        this.tweens.killTweensOf(this.introGrocer);
        this.introGrocer.setPosition(Math.min(width - 120, width * 0.82), grocerBaseY);
        this.introGrocer.setScale(charH / 504);
        this.tweens.add({
          targets: this.introGrocer,
          y: { from: grocerBaseY, to: grocerBaseY - 8 },
          duration: 620,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.InOut',
        });
      }
    }

    updateGameState({
      player: { x: Math.round(hx), y: Math.round(hy) },
    });
  }

  update(): void {
    this.speechBubble?.syncToMascot();
  }

  private syncState(): void {
    const completedEntries = this.getCompletedListCount();
    const collectedList: string[] = [];
    for (const item of SHOPPING_LIST_ITEMS) {
      const qty = this.collectedCounts[item.productId] ?? 0;
      if (qty > 0) {
        collectedList.push(`${item.productId}:${qty}/${item.requiredQty}`);
      }
    }

    updateGameState({
      screen: 'playing',
      sceneName: 'GroceryStore',
      score: this.totalUnitsCollected,
      stars: this.phase === 'celebrating' ? computeStars(this.mistakes) : 0,
      progress: `${completedEntries}/${SHOPPING_LIST_ITEMS.length}`,
      collected: collectedList,
      mistakes: this.mistakes,
      phase: this.phase,
    });
  }
}
