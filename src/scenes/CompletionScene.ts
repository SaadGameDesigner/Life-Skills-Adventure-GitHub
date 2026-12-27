import { victoryStatus } from '../ui/AdventureUi';
import Phaser from 'phaser';
import { COLORS, SHOPPING_LIST_ITEMS } from '../data/gameData';
import { RESTAURANT_ORDER_ITEMS } from '../data/restaurantData';
import { HOUSE_OBJECT_CARDS, HOUSE_REQUIRED_OBJECT_ORDER } from '../data/familyHouseData';
import { BUS_LEARNING_SUMMARY } from '../data/busStationData';
import type { CompletedListSummary, CompletionData } from '../types';
import { audioManager } from '../audio';
import { updateGameState } from '../gameState';
import { saveBestStars } from '../platform';
import {
  FONT_BODY,
  FONT_DISPLAY,
  createPillButton,
  drawRoundedBox,
  fadeInScene,
  fitCoverBackground,
  transitionToScene,
} from '../ui/UiHelpers';
import { MascotCharacter } from '../ui/MascotHelper';
import { ChefBrunoCharacter } from '../ui/ChefBrunoHelper';
import { BellaCharacter } from '../ui/BellaHelper';
import { EllieCharacter } from '../ui/EllieHelper';
import { MascotSpeechBubble } from '../ui/MascotSpeechBubble';

interface ConfettiPiece {
  obj: Phaser.GameObjects.Rectangle | Phaser.GameObjects.Image;
  vy: number;
  vx: number;
  rot: number;
}

export class CompletionScene extends Phaser.Scene {
  public _transitioning = false;
  private level: 'grocery' | 'restaurant' | 'house' | 'bus_station' = 'grocery';
  private bgImage!: Phaser.GameObjects.Image;
  private overlayRect!: Phaser.GameObjects.Rectangle;
  private cardContainer!: Phaser.GameObjects.Container;
  private mascot!: MascotCharacter;
  private speechBubble!: MascotSpeechBubble;
  private grocerSprite: Phaser.GameObjects.Image | null = null;
  private chefBruno: ChefBrunoCharacter | null = null;
  private bella: BellaCharacter | null = null;
  private ellie: EllieCharacter | null = null;
  private basketContainer!: Phaser.GameObjects.Container;
  private confettiPieces: ConfettiPiece[] = [];
  private starsEarned = 3;
  private totalUnitsCollected = 13;
  private tasksCompleted = 4;
  private totalTasks = 4;
  private completedList: CompletedListSummary[] = [];

  constructor() {
    super({ key: 'CompletionScene' });
  }

  init(data?: CompletionData): void {
    this.level = data?.level ?? 'grocery';
    this.starsEarned = data?.stars ?? 3;
    this.tasksCompleted = data?.tasksCompleted ?? (this.level === 'bus_station' ? 10 : 4);
    this.totalTasks = data?.totalTasks ?? (this.level === 'bus_station' ? 10 : 4);

    if (this.level === 'bus_station') {
      this.totalUnitsCollected = data?.totalUnitsCollected ?? 10;
      this.completedList = [];
      return;
    }

    if (this.level === 'house') {
      this.totalUnitsCollected = data?.totalUnitsCollected ?? 7;
      this.completedList =
        data?.completedList && data.completedList.length > 0
          ? data.completedList
          : HOUSE_REQUIRED_OBJECT_ORDER.map((id) => ({
              productId: id,
              name: HOUSE_OBJECT_CARDS[id].name,
              iconTextureKey: HOUSE_OBJECT_CARDS[id].iconTextureKey,
              collectedQty: 1,
              requiredQty: 1,
            }));
      return;
    }

    const defaultList =
      this.level === 'restaurant' ? RESTAURANT_ORDER_ITEMS : SHOPPING_LIST_ITEMS;
    const defaultUnits = this.level === 'restaurant' ? 8 : 13;
    this.totalUnitsCollected = data?.totalUnitsCollected ?? defaultUnits;
    this.completedList =
      data?.completedList && data.completedList.length > 0
        ? data.completedList
        : defaultList.map((item) => ({
            productId: item.productId,
            name: item.name,
            iconTextureKey: item.iconTextureKey,
            collectedQty: item.requiredQty,
            requiredQty: item.requiredQty,
          }));
  }

  create(data?: CompletionData): void {
    if (data) victoryStatus(this, data);
    this._transitioning = false;
    this.confettiPieces = [];
    this.grocerSprite = null;
    this.chefBruno = null;
    this.bella = null;
    this.ellie = null;
    audioManager.initForScene(this);
    audioManager.playComplete();

    void saveBestStars(this.starsEarned);

    const isRestaurant = this.level === 'restaurant';
    const isHouse = this.level === 'house';
    const isBus = this.level === 'bus_station';

    updateGameState({
      screen: 'gameover',
      sceneName: isBus
        ? 'BusStationCompletion'
        : isHouse
          ? 'FamilyHouseCompletion'
          : isRestaurant
            ? 'RestaurantCompletion'
            : 'Completion',
      score: this.starsEarned,
      stars: this.starsEarned,
      progress: isBus
        ? `${this.tasksCompleted}/${this.totalTasks}`
        : isHouse
          ? `${this.tasksCompleted}/${this.totalTasks}`
          : '6/6',
      phase: 'celebrating',
    });

    const { width, height } = this.scale;
    const bgKey =
      isBus && this.textures.exists('bus_env_town_park')
        ? 'bus_env_town_park'
        : isHouse
          ? 'house_interior_bg'
          : isRestaurant
            ? 'restaurant_interior_bg'
            : 'grocery_interior_bg';
    this.bgImage = this.add.image(width / 2, height / 2, bgKey);
    fitCoverBackground(this.bgImage, width, height);

    // Warm cheerful sunlit overlay
    this.overlayRect = this.add
      .rectangle(width / 2, height / 2, width, height, 0xfff5d6, 0.52)
      .setDepth(5);

    // Colorful celebratory confetti + gold stars
    const confettiColors = [0xff708d, 0x3ec46d, 0x4da8f0, 0xffcf33, 0xffa73b, 0xa87ffb];
    for (let i = 0; i < 36; i++) {
      const x = Phaser.Math.Between(20, Math.max(120, width - 20));
      const y = Phaser.Math.Between(-120, height);
      if (i % 3 === 0) {
        const star = this.add
          .image(x, y, 'gold_star')
          .setScale(Phaser.Math.FloatBetween(0.08, 0.14))
          .setAlpha(0.85)
          .setDepth(12);
        this.confettiPieces.push({
          obj: star,
          vy: Phaser.Math.FloatBetween(36, 72),
          vx: Phaser.Math.FloatBetween(-16, 16),
          rot: Phaser.Math.FloatBetween(-1.6, 1.6),
        });
      } else {
        const rect = this.add
          .rectangle(
            x,
            y,
            Phaser.Math.Between(10, 16),
            Phaser.Math.Between(6, 11),
            confettiColors[i % confettiColors.length],
            0.9
          )
          .setDepth(12);
        this.confettiPieces.push({
          obj: rect,
          vy: Phaser.Math.FloatBetween(48, 96),
          vx: Phaser.Math.FloatBetween(-24, 24),
          rot: Phaser.Math.FloatBetween(-3.2, 3.2),
        });
      }
    }

    // Celebration Card
    this.cardContainer = this.add.container(0, 0).setDepth(30);
    const cardW = 660;
    const cardH = isBus ? 616 : isHouse ? 604 : isRestaurant ? 580 : 540;
    const cardBg = this.add.graphics();
    cardBg.fillStyle(0x472f1a, 0.22);
    cardBg.fillRoundedRect(-cardW / 2 + 5, -cardH / 2 + 9, cardW, cardH, 36);
    drawRoundedBox(cardBg, -cardW / 2, -cardH / 2, cardW, cardH, 36, COLORS.creamPanel, COLORS.creamBorder, 6);
    this.cardContainer.add(cardBg);

    const headline = this.add
      .text(0, -cardH / 2 + 42, 'MISSION COMPLETED!', {
        fontFamily: FONT_DISPLAY,
        fontSize: '42px',
        color: '#ff7043',
        stroke: '#5c3a21',
        strokeThickness: 6,
        align: 'center',
      })
      .setOrigin(0.5);
    this.cardContainer.add(headline);

    const subText = this.add
      .text(
        0,
        -cardH / 2 + 86,
        isBus
          ? 'You learned how to travel safely and responsibly!'
          : isHouse
            ? 'You helped Bella complete her daily household tasks!'
            : isRestaurant
              ? 'You helped Chef Bruno prepare a delicious customer order!'
              : 'Fantastic work! You helped prepare the groceries for the neighborhood picnic!',
        {
          fontFamily: FONT_BODY,
          fontSize: '19px',
          color: '#5c3a21',
          fontStyle: 'bold',
          align: 'center',
          wordWrap: { width: cardW - 64 },
        }
      )
      .setOrigin(0.5);
    this.cardContainer.add(subText);

    if (isBus) {
      // Smart Traveler Achievement Banner & Medal Icon
      const badgeRowY = -cardH / 2 + 150;
      const badgePill = this.add.graphics();
      drawRoundedBox(badgePill, -210, badgeRowY - 34, 420, 68, 24, 0xfff3c4, COLORS.orangeBtn, 4);
      this.cardContainer.add(badgePill);

      if (this.textures.exists('badge_smart_traveler')) {
        const medal = this.add
          .image(-164, badgeRowY, 'badge_smart_traveler')
          .setScale(0);
        this.tweens.add({
          targets: medal,
          scaleX: 0.28,
          scaleY: 0.28,
          duration: 340,
          delay: 120,
          ease: 'Back.Out',
          onStart: () => audioManager.playStar(),
        });
        this.cardContainer.add(medal);
      }

      const achLabel = this.add
        .text(14, badgeRowY - 12, 'ACHIEVEMENT UNLOCKED', {
          fontFamily: FONT_BODY,
          fontSize: '13px',
          color: '#9c5a1a',
          fontStyle: 'bold',
        })
        .setOrigin(0.5);
      const achTitle = this.add
        .text(14, badgeRowY + 12, 'SMART TRAVELER', {
          fontFamily: FONT_DISPLAY,
          fontSize: '30px',
          color: '#2a6f97',
          stroke: '#ffffff',
          strokeThickness: 4,
        })
        .setOrigin(0.5);
      this.cardContainer.add([achLabel, achTitle]);
    } else {
      // 3 Stars Reward Row
      for (let i = 0; i < 3; i++) {
        const sx = -96 + i * 96;
        const sy = -cardH / 2 + 148;
        const targetScale = 0.27;
        const slotStar = this.add.image(sx, sy, 'gold_star');
        slotStar.setScale(targetScale * 0.9);
        slotStar.setTint(0x9a8f80);
        slotStar.setAlpha(0.24);
        this.cardContainer.add(slotStar);

        if (i < this.starsEarned) {
          const star = this.add.image(sx, sy, 'gold_star');
          star.setScale(0);
          this.tweens.add({
            targets: star,
            scaleX: targetScale,
            scaleY: targetScale,
            duration: 280,
            delay: 120 + i * 160,
            ease: 'Back.Out',
            onStart: () => {
              audioManager.playStar();
            },
          });
          this.cardContainer.add(star);
        }
      }
    }

    // Completed Summary Box
    const listBoxW = 580;
    const listBoxH = isBus ? 242 : isHouse ? 216 : 194;
    const listBoxY = isBus ? 34 : isHouse ? 10 : isRestaurant ? 14 : 42;
    const listBg = this.add.graphics();
    drawRoundedBox(
      listBg,
      -listBoxW / 2,
      listBoxY - listBoxH / 2,
      listBoxW,
      listBoxH,
      22,
      0xfffdf6,
      COLORS.creamBorder,
      3
    );
    this.cardContainer.add(listBg);

    const summaryLabel = isBus
      ? `${this.tasksCompleted}/${this.totalTasks} Activities Completed  •  What You Learned`
      : isHouse
        ? `${this.tasksCompleted}/${this.totalTasks} Tasks Completed  •  ${this.totalUnitsCollected}/7 Objects Collected`
        : isRestaurant
          ? `Completed Customer Order  •  6/6 Types  •  ${this.totalUnitsCollected}/8 Items`
          : `Completed Shopping List  •  Total Collected: ${this.totalUnitsCollected} items`;
    const summaryHeader = this.add
      .text(0, listBoxY - listBoxH / 2 + 22, summaryLabel, {
        fontFamily: FONT_DISPLAY,
        fontSize: '19px',
        color: '#269b4e',
      })
      .setOrigin(0.5);
    this.cardContainer.add(summaryHeader);

    if (isBus) {
      BUS_LEARNING_SUMMARY.forEach((skill, idx) => {
        const isLastOdd = idx === BUS_LEARNING_SUMMARY.length - 1 && BUS_LEARNING_SUMMARY.length % 2 === 1;
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cellX = isLastOdd ? 0 : col === 0 ? -138 : 138;
        const cellY = listBoxY - 62 + row * 44;

        const pill = this.add.graphics();
        drawRoundedBox(pill, cellX - 130, cellY - 17, 260, 34, 14, COLORS.mintBadge, COLORS.greenBtn, 2);

        const checkTxt = this.add
          .text(cellX - 114, cellY, '✓', {
            fontFamily: FONT_DISPLAY,
            fontSize: '18px',
            color: '#269b4e',
          })
          .setOrigin(0.5);

        const skillTxt = this.add
          .text(cellX - 96, cellY, skill, {
            fontFamily: FONT_BODY,
            fontSize: '15px',
            color: '#1f5e34',
            fontStyle: 'bold',
          })
          .setOrigin(0, 0.5);

        this.cardContainer.add([pill, checkTxt, skillTxt]);
      });
    } else if (isHouse) {
      this.completedList.forEach((entry, idx) => {
        const isLastOdd = idx === this.completedList.length - 1 && this.completedList.length % 2 === 1;
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cellX = isLastOdd ? 0 : col === 0 ? -136 : 136;
        const cellY = listBoxY - 54 + row * 40;

        const pill = this.add.graphics();
        drawRoundedBox(pill, cellX - 126, cellY - 16, 252, 32, 13, COLORS.mintBadge, COLORS.greenBtn, 2);

        const icon = this.add.image(cellX - 102, cellY, entry.iconTextureKey);
        icon.setScale(24 / 256);

        const nameTxt = this.add
          .text(cellX - 80, cellY, entry.name, {
            fontFamily: FONT_BODY,
            fontSize: '16px',
            color: '#1f5e34',
            fontStyle: 'bold',
          })
          .setOrigin(0, 0.5);

        const checkTxt = this.add
          .text(cellX + 106, cellY, '✓', {
            fontFamily: FONT_DISPLAY,
            fontSize: '19px',
            color: '#269b4e',
          })
          .setOrigin(0.5);

        this.cardContainer.add([pill, icon, nameTxt, checkTxt]);
      });
    } else {
      this.completedList.forEach((entry, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cellX = col === 0 ? -136 : 136;
        const cellY = listBoxY - 34 + row * 48;

        const pill = this.add.graphics();
        drawRoundedBox(pill, cellX - 126, cellY - 19, 252, 38, 14, COLORS.mintBadge, COLORS.greenBtn, 2);

        const icon = this.add.image(cellX - 100, cellY, entry.iconTextureKey);
        icon.setScale(28 / 256);

        const nameTxt = this.add
          .text(cellX - 78, cellY, entry.name, {
            fontFamily: FONT_BODY,
            fontSize: '17px',
            color: '#1f5e34',
            fontStyle: 'bold',
          })
          .setOrigin(0, 0.5);

        const qtyTxt = this.add
          .text(cellX + 86, cellY, `${entry.collectedQty}/${entry.requiredQty}`, {
            fontFamily: FONT_DISPLAY,
            fontSize: '17px',
            color: '#269b4e',
          })
          .setOrigin(1, 0.5);

        const checkTxt = this.add
          .text(cellX + 106, cellY, '✓', {
            fontFamily: FONT_DISPLAY,
            fontSize: '20px',
            color: '#269b4e',
          })
          .setOrigin(0.5);

        this.cardContainer.add([pill, icon, nameTxt, qtyTxt, checkTxt]);
      });
    }

    if (isRestaurant || isHouse) {
      const learnBg = this.add.graphics();
      drawRoundedBox(
        learnBg,
        -listBoxW / 2,
        listBoxY + listBoxH / 2 + 12,
        listBoxW,
        56,
        16,
        isHouse ? 0xf3ecff : 0xfff3d6,
        isHouse ? 0x9b7ede : COLORS.orangeBtn,
        2.5
      );
      const learnTxt = this.add
        .text(
          0,
          listBoxY + listBoxH / 2 + 40,
          isHouse
            ? 'You learned about personal hygiene, household cleaning, handwashing, and keeping things organized!'
            : 'You learned how to read a customer order, recognize food and drinks, and collect the correct quantities!',
          {
            fontFamily: FONT_BODY,
            fontSize: '15px',
            color: '#5c3a21',
            fontStyle: 'bold',
            align: 'center',
            wordWrap: { width: listBoxW - 36 },
          }
        )
        .setOrigin(0.5);
      this.cardContainer.add([learnBg, learnTxt]);
    }

    // Buttons: Continue & Replay
    const continueBtn = createPillButton(this, {
      x: -116,
      y: cardH / 2 - 44,
      width: 210,
      height: 54,
      label: 'Continue',
      fillColor: COLORS.greenBtn,
      shadowColor: COLORS.greenBtnDark,
      fontSize: 26,
      onClick: () => {
        transitionToScene(this, 'TownMapScene');
      },
    });

    const replayTarget = isBus
      ? 'BusStationScene'
      : isHouse
        ? 'FamilyHouseScene'
        : isRestaurant
          ? 'RestaurantScene'
          : 'GroceryStoreScene';

    const replayBtn = createPillButton(this, {
      x: 116,
      y: cardH / 2 - 44,
      width: 210,
      height: 54,
      label: 'Replay',
      fillColor: COLORS.blueBtn,
      shadowColor: COLORS.blueBtnDark,
      fontSize: 26,
      onClick: () => {
        transitionToScene(this, replayTarget);
      },
    });

    this.cardContainer.add([continueBtn, replayBtn]);

    // Explorer Mascot celebrating on the left + unified comic speech bubble
    this.mascot = new MascotCharacter(this, 0, 0, 35);
    this.mascot.setMood('celebrating', { loop: true });
    this.speechBubble = new MascotSpeechBubble(this, this.mascot, 45);

    // Right character & collection prop
    this.basketContainer = this.add.container(0, 0).setDepth(36);
    if (isBus && this.textures.exists('ellie_happy')) {
      this.ellie = new EllieCharacter(this, 0, 0, 35);
      this.ellie.setMood('celebrating', { loop: true });
    } else if (isHouse) {
      this.bella = new BellaCharacter(this, 0, 0, 35);
      this.bella.setMood('celebrating', { loop: true });

      const boxImg = this.add.image(0, 0, 'task_organizer_box').setOrigin(0.5, 1).setScale(0.32);
      this.basketContainer.add(boxImg);
      const peekIcons = ['item_toothbrush', 'item_broom', 'item_soap', 'item_towel', 'item_laundry_basket'];
      peekIcons.forEach((key, idx) => {
        const icon = this.add.image(-36 + idx * 18, -36 - (idx % 2) * 10, key);
        icon.setScale(34 / 256);
        this.basketContainer.add(icon);
      });
    } else if (isRestaurant) {
      this.chefBruno = new ChefBrunoCharacter(this, 0, 0, 35);
      this.chefBruno.setMood('celebrating', { loop: true });

      const trayImg = this.add.image(0, 0, 'serving_tray').setOrigin(0.5, 1).setScale(0.32);
      this.basketContainer.add(trayImg);
      const peekIcons = ['item_sandwich', 'item_burger', 'item_salad', 'item_fries', 'item_juice', 'item_cupcake'];
      peekIcons.forEach((key, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const icon = this.add.image(-30 + col * 30, -34 - row * 18, key);
        icon.setScale(34 / 256);
        this.basketContainer.add(icon);
      });
    } else {
      this.grocerSprite = this.add
        .image(0, 0, 'grocer_bunny_celebrating')
        .setOrigin(0.5, 1)
        .setDepth(35);

      const peekIcons = ['item_milk', 'item_bread', 'item_apple_single', 'item_cheese', 'item_juice', 'item_egg_single'];
      peekIcons.forEach((key, idx) => {
        const icon = this.add.image(-38 + idx * 15, -52 - (idx % 2) * 10, key);
        icon.setScale(44 / 256);
        this.basketContainer.add(icon);
      });
      const basketImg = this.add.image(0, 0, 'shopping_basket').setOrigin(0.5, 1).setScale(0.46);
      this.basketContainer.add(basketImg);
    }

    const onResize = () => this.layout();
    this.scale.on('resize', onResize);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', onResize);
    });

    this.layout();
    this.speechBubble.show(
      isBus
        ? 'Hooray! We are Smart Travelers!'
        : isHouse
          ? 'Amazing! We learned how to take care of ourselves and our home!'
          : isRestaurant
            ? 'Amazing work! We prepared the perfect order!'
            : 'Hooray! You did an amazing job!',
      { autoHideMs: null }
    );
    this.speechBubble.syncToMascot(true);
    fadeInScene(this);
  }

  private layout(): void {
    const { width, height } = this.scale;
    fitCoverBackground(this.bgImage, width, height);
    this.overlayRect.setPosition(width / 2, height / 2).setSize(width, height);

    const isRestaurant = this.level === 'restaurant';
    const isHouse = this.level === 'house';
    const isBus = this.level === 'bus_station';
    const showSideChars = width >= 920;
    const cardDesignH = isBus ? 636 : isHouse ? 624 : isRestaurant ? 600 : 560;
    const cardScale = Math.min(1, (width - 32) / 680, (height - 24) / cardDesignH);
    this.cardContainer.setScale(cardScale);
    this.cardContainer.setPosition(width / 2, height / 2);

    this.mascot.setVisible(showSideChars);
    this.grocerSprite?.setVisible(showSideChars);
    this.chefBruno?.setVisible(showSideChars);
    this.bella?.setVisible(showSideChars);
    this.ellie?.setVisible(showSideChars);
    this.basketContainer.setVisible(showSideChars && !isBus);

    if (showSideChars) {
      const charH = Math.min(height * 0.34, 235);
      const cardLeftEdge = width / 2 - (660 * cardScale) / 2;
      const cardRightEdge = width / 2 + (660 * cardScale) / 2;

      const leftX = Math.max(82, cardLeftEdge * 0.5);
      this.mascot.setLayout(leftX, height - 14, charH);

      this.speechBubble.setAvoidRects({
        minTop: 18,
        maxRight: Math.max(170, cardLeftEdge - 10),
        maxWidth: 256,
        allowSideFallback: false,
      });

      const rightX = Math.min(width - 82, cardRightEdge + (width - cardRightEdge) * 0.55);
      if (this.ellie) {
        this.ellie.setLayout(rightX, height - 14, charH);
      } else if (this.bella) {
        this.bella.setLayout(rightX, height - 14, charH);
      } else if (this.chefBruno) {
        this.chefBruno.setLayout(rightX, height - 14, charH);
      } else if (this.grocerSprite) {
        const grocerBaseY = height - 16;
        this.tweens.killTweensOf(this.grocerSprite);
        this.grocerSprite.setPosition(rightX, grocerBaseY);
        this.grocerSprite.setScale(charH / 504);
        this.tweens.add({
          targets: this.grocerSprite,
          y: { from: grocerBaseY, to: grocerBaseY - 10 },
          duration: 420,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.InOut',
        });
      }

      this.basketContainer.setPosition(rightX - 64, height - 14);
      this.basketContainer.setScale(Math.min(1, charH / 220));
    } else if (this.grocerSprite) {
      this.tweens.killTweensOf(this.grocerSprite);
    }
    this.speechBubble.syncToMascot(true);
  }

  update(_time: number, delta: number): void {
    const { width, height } = this.scale;
    const dt = delta / 1000;
    for (const p of this.confettiPieces) {
      p.obj.y += p.vy * dt;
      p.obj.x += p.vx * dt;
      p.obj.rotation += p.rot * dt;
      if (p.obj.y > height + 30) {
        p.obj.y = -30;
        p.obj.x = Phaser.Math.Between(20, Math.max(100, width - 20));
      }
    }
    this.speechBubble?.syncToMascot();
  }
}
