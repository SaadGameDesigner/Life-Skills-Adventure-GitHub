"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // scripts/phaser-global.cjs
  var require_phaser_global = __commonJS({
    "scripts/phaser-global.cjs"(exports, module) {
      "use strict";
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser16 = __toESM(require_phaser_global());

  // src/data/gameData.ts
  var COLORS = {
    skyLight: 10475771,
    creamPanel: 16775399,
    creamBorder: 14924155,
    warmBrown: 6044193,
    softBrown: 8148022,
    greenBtn: 4113517,
    greenBtnDark: 2530126,
    blueBtn: 5089520,
    blueBtnDark: 2784962,
    orangeBtn: 16754491,
    orangeBtnDark: 14253334,
    pinkAccent: 16740493,
    goldStar: 16764723,
    goldGlow: 16770688,
    mintBadge: 14481379,
    mutedBadge: 15591132
  };
  var TOWN_BUILDINGS = [
    {
      id: "grocery",
      label: "Grocery Store",
      textureKey: "building_grocery",
      unlocked: true,
      targetScene: "GroceryStoreScene",
      enterMsg: "Let's go shopping!",
      comingSoonMsg: "",
      relX: 0.26,
      relY: 0.4,
      bodyHeightPx: 260,
      texWidth: 512,
      texHeight: 512
    },
    {
      id: "restaurant",
      label: "Restaurant",
      textureKey: "building_restaurant",
      unlocked: true,
      targetScene: "RestaurantScene",
      enterMsg: "Let's help Chef Bruno!",
      comingSoonMsg: "",
      relX: 0.76,
      relY: 0.4,
      bodyHeightPx: 263,
      texWidth: 512,
      texHeight: 512
    },
    {
      id: "house",
      label: "Family House",
      textureKey: "building_house",
      unlocked: true,
      targetScene: "FamilyHouseScene",
      enterMsg: "Let's help Bella at home!",
      comingSoonMsg: "",
      relX: 0.5,
      relY: 0.59,
      bodyHeightPx: 282,
      texWidth: 512,
      texHeight: 512
    },
    {
      id: "bus_station",
      label: "Bus Station",
      textureKey: "building_bus_station",
      unlocked: true,
      targetScene: "BusStationScene",
      enterMsg: "Let's go on a bus adventure!",
      comingSoonMsg: "",
      relX: 0.76,
      relY: 0.78,
      bodyHeightPx: 231,
      texWidth: 512,
      texHeight: 256
    }
  ];
  var SHELF_TIER_Y = [244, 356, 468];
  var SHOPPING_LIST_ITEMS = [
    {
      productId: "milk",
      name: "Milk",
      iconTextureKey: "item_milk",
      requiredQty: 1,
      category: "Dairy Product",
      explanation: "Milk is a dairy product. It contains calcium, which helps keep our bones strong.",
      foundMessage: "Great job! You found the milk!"
    },
    {
      productId: "bread",
      name: "Bread",
      iconTextureKey: "item_bread",
      requiredQty: 1,
      category: "Bakery Product",
      explanation: "Bread is a bakery product. People often eat it for breakfast or make sandwiches with it.",
      foundMessage: "Awesome! You found the bread!"
    },
    {
      productId: "apples",
      name: "Apples",
      iconTextureKey: "item_apples",
      requiredQty: 3,
      category: "Fruit",
      explanation: "Apples are fruits. They are a nutritious food, and you can count them one by one.",
      foundMessage: "Great job! You collected an apple!"
    },
    {
      productId: "eggs",
      name: "Eggs",
      iconTextureKey: "item_eggs",
      requiredQty: 6,
      category: "Food",
      explanation: "Eggs are common food products. They can be used to prepare many different meals.",
      foundMessage: "Nice work! You collected an egg!"
    },
    {
      productId: "juice",
      name: "Orange Juice",
      iconTextureKey: "item_juice",
      requiredQty: 1,
      category: "Drink",
      explanation: "Orange juice is a drink. It is commonly made from oranges.",
      foundMessage: "Sweet! You found the orange juice!"
    },
    {
      productId: "cheese",
      name: "Cheese",
      iconTextureKey: "item_cheese",
      requiredQty: 1,
      category: "Dairy Product",
      explanation: "Cheese is a dairy product made from milk.",
      foundMessage: "Yay! You found the cheese!"
    }
  ];
  var SHELF_SECTION_LABELS = [
    { rackIndex: 0, tierIndex: 0, label: "DAIRY" },
    { rackIndex: 0, tierIndex: 1, label: "BAKERY" },
    { rackIndex: 0, tierIndex: 2, label: "DRINKS" },
    { rackIndex: 1, tierIndex: 0, label: "FRUITS" },
    { rackIndex: 1, tierIndex: 1, label: "EGGS" },
    { rackIndex: 1, tierIndex: 2, label: "VEGETABLES" }
  ];
  var SHELF_ITEMS = [
    // LEFT RACK (rackIndex: 0)
    // Tier 0: Dairy (Milk, Cheese, Yogurt)
    {
      instanceId: "milk_1",
      productId: "milk",
      name: "Milk",
      textureKey: "item_milk",
      rackIndex: 0,
      tierIndex: 0,
      slotXNorm: 142,
      bodyHeightPx: 248,
      texHeight: 256,
      isTarget: true
    },
    {
      instanceId: "cheese_1",
      productId: "cheese",
      name: "Cheese",
      textureKey: "item_cheese",
      rackIndex: 0,
      tierIndex: 0,
      slotXNorm: 258,
      bodyHeightPx: 201,
      texHeight: 256,
      visualScaleMult: 0.88,
      isTarget: true
    },
    {
      instanceId: "yogurt_1",
      productId: "yogurt",
      name: "Yogurt",
      textureKey: "item_yogurt",
      rackIndex: 0,
      tierIndex: 0,
      slotXNorm: 374,
      bodyHeightPx: 248,
      texHeight: 256,
      isTarget: false
    },
    // Tier 1: Bakery (Bread, Cookies)
    {
      instanceId: "bread_1",
      productId: "bread",
      name: "Bread",
      textureKey: "item_bread",
      rackIndex: 0,
      tierIndex: 1,
      slotXNorm: 175,
      bodyHeightPx: 231,
      texHeight: 256,
      isTarget: true
    },
    {
      instanceId: "cookies_1",
      productId: "cookies",
      name: "Cookies",
      textureKey: "item_cookies",
      rackIndex: 0,
      tierIndex: 1,
      slotXNorm: 340,
      bodyHeightPx: 248,
      texHeight: 256,
      isTarget: false
    },
    // Tier 2: Drinks & Snacks (Orange Juice, Cereal)
    {
      instanceId: "juice_1",
      productId: "juice",
      name: "Orange Juice",
      textureKey: "item_juice",
      rackIndex: 0,
      tierIndex: 2,
      slotXNorm: 175,
      bodyHeightPx: 246,
      texHeight: 256,
      isTarget: true
    },
    {
      instanceId: "cereal_1",
      productId: "cereal",
      name: "Cereal",
      textureKey: "item_cereal",
      rackIndex: 0,
      tierIndex: 2,
      slotXNorm: 340,
      bodyHeightPx: 247,
      texHeight: 256,
      isTarget: false
    },
    // RIGHT RACK (rackIndex: 1)
    // Tier 0: Fruits (3 individual draggable Apples + Bananas distractor)
    {
      instanceId: "apples_1",
      productId: "apples",
      name: "Apple",
      textureKey: "item_apple_single",
      rackIndex: 1,
      tierIndex: 0,
      slotXNorm: 118,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.78,
      isTarget: true
    },
    {
      instanceId: "apples_2",
      productId: "apples",
      name: "Apple",
      textureKey: "item_apple_single",
      rackIndex: 1,
      tierIndex: 0,
      slotXNorm: 186,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.78,
      isTarget: true
    },
    {
      instanceId: "apples_3",
      productId: "apples",
      name: "Apple",
      textureKey: "item_apple_single",
      rackIndex: 1,
      tierIndex: 0,
      slotXNorm: 254,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.78,
      isTarget: true
    },
    {
      instanceId: "bananas_1",
      productId: "bananas",
      name: "Bananas",
      textureKey: "item_bananas",
      rackIndex: 1,
      tierIndex: 0,
      slotXNorm: 368,
      bodyHeightPx: 245,
      texHeight: 256,
      isTarget: false
    },
    // Tier 1: Eggs (6 individual draggable Eggs arranged cleanly across the shelf)
    {
      instanceId: "eggs_1",
      productId: "eggs",
      name: "Egg",
      textureKey: "item_egg_single",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 112,
      slotYOffset: -6,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.66,
      isTarget: true
    },
    {
      instanceId: "eggs_2",
      productId: "eggs",
      name: "Egg",
      textureKey: "item_egg_single",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 168,
      slotYOffset: 4,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.66,
      isTarget: true
    },
    {
      instanceId: "eggs_3",
      productId: "eggs",
      name: "Egg",
      textureKey: "item_egg_single",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 224,
      slotYOffset: -6,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.66,
      isTarget: true
    },
    {
      instanceId: "eggs_4",
      productId: "eggs",
      name: "Egg",
      textureKey: "item_egg_single",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 280,
      slotYOffset: 4,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.66,
      isTarget: true
    },
    {
      instanceId: "eggs_5",
      productId: "eggs",
      name: "Egg",
      textureKey: "item_egg_single",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 336,
      slotYOffset: -6,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.66,
      isTarget: true
    },
    {
      instanceId: "eggs_6",
      productId: "eggs",
      name: "Egg",
      textureKey: "item_egg_single",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 392,
      slotYOffset: 4,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.66,
      isTarget: true
    },
    // Tier 2: More Groceries (Carrots distractor)
    {
      instanceId: "carrots_1",
      productId: "carrots",
      name: "Carrots",
      textureKey: "item_carrots",
      rackIndex: 1,
      tierIndex: 2,
      slotXNorm: 256,
      bodyHeightPx: 248,
      texHeight: 256,
      isTarget: false
    }
  ];
  var ALL_ITEM_TEXTURES = [
    "item_milk",
    "item_bread",
    "item_apples",
    "item_apple_single",
    "item_eggs",
    "item_egg_single",
    "item_juice",
    "item_cheese",
    "item_bananas",
    "item_carrots",
    "item_cereal",
    "item_cookies",
    "item_yogurt"
  ];
  function computeStars(mistakes) {
    if (mistakes <= 1) return 3;
    if (mistakes <= 4) return 2;
    return 1;
  }

  // src/gameState.ts
  var gameState = {
    screen: "title",
    sceneName: "MainMenu",
    score: 0,
    lives: 3,
    player: { x: 0, y: 0 },
    progress: "0/6",
    collected: [],
    mistakes: 0,
    stars: 0,
    phase: "intro"
  };
  function updateGameState(partial) {
    Object.assign(gameState, partial);
  }

  // src/audio.ts
  var import_phaser = __toESM(require_phaser_global());

  // src/platform.ts
  var memory = /* @__PURE__ */ new Map();
  var failedWrites = /* @__PURE__ */ new Set();
  function read(key) {
    if (failedWrites.has(key)) return memory.get(key);
    try {
      const raw = window.localStorage.getItem(key);
      const value = raw === null ? void 0 : JSON.parse(raw);
      memory.set(key, value);
      return value;
    } catch {
      return memory.get(key);
    }
  }
  function write(key, value) {
    memory.set(key, value);
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      failedWrites.delete(key);
    } catch {
      failedWrites.add(key);
    }
  }
  async function loadSettings() {
    const stored = read("lsa_settings");
    if (stored && typeof stored === "object" && "musicEnabled" in stored && typeof stored.musicEnabled === "boolean" && "sfxEnabled" in stored && typeof stored.sfxEnabled === "boolean") {
      return { musicEnabled: stored.musicEnabled, sfxEnabled: stored.sfxEnabled };
    }
    return { musicEnabled: true, sfxEnabled: true };
  }
  async function saveSettings(settings) {
    write("lsa_settings", { ...settings });
  }
  function validStars(value) {
    return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 3;
  }
  function bestStars() {
    const value = read("lsa_bestStars");
    return validStars(value) ? value : 0;
  }
  async function saveBestStars(stars) {
    if (validStars(stars) && stars > bestStars()) write("lsa_bestStars", stars);
  }

  // src/audio.ts
  var AudioManager = class {
    constructor() {
      this.settings = {
        musicEnabled: true,
        sfxEnabled: true
      };
      this.bgm = null;
      this.soundMgr = null;
      this.unlockBound = false;
    }
    applySettings(settings) {
      this.settings = { ...settings };
      this.syncBgmState();
    }
    getSettings() {
      return { ...this.settings };
    }
    initForScene(scene) {
      this.soundMgr = scene.sound;
      if (!this.bgm && scene.cache.audio.exists("bgm_town")) {
        this.bgm = scene.sound.add("bgm_town", {
          loop: true,
          volume: 0.24
        });
      }
      if (!this.unlockBound && scene.sound.locked) {
        this.unlockBound = true;
        scene.sound.once(import_phaser.default.Sound.Events.UNLOCKED, () => {
          this.syncBgmState();
        });
      }
      this.syncBgmState();
    }
    setMusicEnabled(enabled) {
      this.settings.musicEnabled = enabled;
      this.syncBgmState();
      void saveSettings(this.settings);
    }
    setSfxEnabled(enabled) {
      this.settings.sfxEnabled = enabled;
      void saveSettings(this.settings);
    }
    setMasterMuted(muted) {
      this.settings.musicEnabled = !muted;
      this.settings.sfxEnabled = !muted;
      this.syncBgmState();
    }
    syncBgmState() {
      if (!this.bgm) return;
      if (this.settings.musicEnabled) {
        if (!this.bgm.isPlaying && (!this.soundMgr || !this.soundMgr.locked)) {
          try {
            this.bgm.play();
          } catch {
          }
        }
      } else if (this.bgm.isPlaying) {
        this.bgm.pause();
      }
    }
    ensureStartedOnGesture() {
      if (this.soundMgr && this.soundMgr.locked) {
        return;
      }
      if (this.settings.musicEnabled && this.bgm && !this.bgm.isPlaying) {
        try {
          if (this.bgm.isPaused) {
            this.bgm.resume();
          } else {
            this.bgm.play();
          }
        } catch {
        }
      }
    }
    playSfx(key, volume) {
      if (!this.settings.sfxEnabled || !this.soundMgr) return;
      if (!this.soundMgr.game.cache.audio.exists(key)) return;
      try {
        this.soundMgr.play(key, { volume });
      } catch {
      }
    }
    playClick() {
      this.ensureStartedOnGesture();
      this.playSfx("sfx_click", 0.55);
    }
    playCorrect() {
      this.ensureStartedOnGesture();
      this.playSfx("sfx_correct", 0.65);
    }
    playWrong() {
      this.ensureStartedOnGesture();
      this.playSfx("sfx_wrong", 0.5);
    }
    playStar() {
      this.ensureStartedOnGesture();
      this.playSfx("sfx_star", 0.6);
    }
    playComplete() {
      this.ensureStartedOnGesture();
      this.playSfx("sfx_complete", 0.7);
    }
  };
  var audioManager = new AudioManager();

  // src/scenes/BootScene.ts
  var import_phaser3 = __toESM(require_phaser_global());

  // src/ui/MascotHelper.ts
  var import_phaser2 = __toESM(require_phaser_global());
  var MASCOT_TEXTURE_METRICS = {
    mascot_idle_anim: {
      textureKey: "mascot_idle_anim",
      earToFootPx: 428
    },
    mascot_encourage_anim: {
      textureKey: "mascot_encourage_anim",
      earToFootPx: 435
    },
    mascot_celebrate_anim: {
      textureKey: "mascot_celebrate_anim",
      earToFootPx: 336
    },
    mascot_excited: {
      textureKey: "mascot_excited",
      earToFootPx: 504
    },
    mascot_thinking: {
      textureKey: "mascot_thinking",
      earToFootPx: 504
    },
    mascot_confused: {
      textureKey: "mascot_confused",
      earToFootPx: 540
    }
  };
  function registerMascotAnimations(scene) {
    const anims = scene.anims;
    if (!anims.exists("mascot_idle")) {
      anims.create({
        key: "mascot_idle",
        frames: anims.generateFrameNumbers("mascot_idle_anim", { start: 0, end: 24 }),
        frameRate: 10,
        repeat: -1
      });
    }
    if (!anims.exists("mascot_encourage_react")) {
      anims.create({
        key: "mascot_encourage_react",
        frames: anims.generateFrameNumbers("mascot_encourage_anim", { start: 0, end: 20 }),
        frameRate: 12,
        repeat: 0
      });
    }
    if (!anims.exists("mascot_encourage_hold")) {
      anims.create({
        key: "mascot_encourage_hold",
        frames: anims.generateFrameNumbers("mascot_encourage_anim", {
          frames: [15, 16, 17, 18, 19, 20, 19, 18, 17, 16]
        }),
        frameRate: 8,
        repeat: -1
      });
    }
    if (!anims.exists("mascot_celebrate_once")) {
      anims.create({
        key: "mascot_celebrate_once",
        frames: anims.generateFrameNumbers("mascot_celebrate_anim", {
          frames: [0, 2, 4, 6, 8, 10, 12, 14, 15, 22, 24, 25]
        }),
        frameRate: 14,
        repeat: 0
      });
    }
    if (!anims.exists("mascot_celebrate_loop")) {
      anims.create({
        key: "mascot_celebrate_loop",
        frames: anims.generateFrameNumbers("mascot_celebrate_anim", { start: 0, end: 25 }),
        frameRate: 11,
        repeat: -1
      });
    }
  }
  var MascotCharacter = class {
    constructor(scene, x, y, depth = 30) {
      this.mood = "happy";
      this.targetBodyHeight = 180;
      this.currentTextureKey = "mascot_idle_anim";
      this.revertTimer = null;
      this.reactionTween = null;
      this.poseMotionTween = null;
      this.destroyed = false;
      this.scene = scene;
      registerMascotAnimations(scene);
      this.container = scene.add.container(x, y).setDepth(depth);
      this.sprite = scene.add.sprite(0, 0, "mascot_idle_anim", 0).setOrigin(0.5, 1);
      this.container.add(this.sprite);
      this.sprite.setInteractive({ useHandCursor: true });
      this.sprite.on("pointerdown", () => {
        if (this.destroyed) return;
        this.playTapReaction();
      });
      scene.events.once(import_phaser2.default.Scenes.Events.SHUTDOWN, () => {
        this.cleanup();
      });
      this.setMood("happy");
    }
    setLayout(x, y, targetBodyHeight) {
      this.container.setPosition(x, y);
      this.targetBodyHeight = targetBodyHeight;
      this.applyScale();
    }
    setVisible(visible) {
      this.container.setVisible(visible);
      return this;
    }
    setDepth(depth) {
      this.container.setDepth(depth);
      return this;
    }
    getMood() {
      return this.mood;
    }
    getBodyHeight() {
      return this.targetBodyHeight;
    }
    setMood(mood, options) {
      if (this.destroyed) return;
      this.clearRevertTimer();
      this.stopPoseMotion();
      this.sprite.off(import_phaser2.default.Animations.Events.ANIMATION_COMPLETE);
      this.mood = mood;
      if (mood === "happy") {
        this.currentTextureKey = "mascot_idle_anim";
        this.applyScale();
        this.sprite.play("mascot_idle", true);
        return;
      }
      if (mood === "excited") {
        this.sprite.stop();
        this.currentTextureKey = "mascot_excited";
        this.sprite.setTexture("mascot_excited");
        this.applyScale();
        this.playReactionBounce(1.08, 0.93, 120);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          y: { from: 0, to: -6 },
          duration: 280,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      if (mood === "thinking") {
        this.sprite.stop();
        this.currentTextureKey = "mascot_thinking";
        this.sprite.setTexture("mascot_thinking");
        this.applyScale();
        this.playReactionBounce(1.03, 0.98, 120);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          angle: { from: -2.5, to: 2.5 },
          duration: 750,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      if (mood === "confused") {
        this.sprite.stop();
        this.currentTextureKey = "mascot_confused";
        this.sprite.setTexture("mascot_confused");
        this.applyScale();
        this.playReactionBounce(1.04, 0.96, 110);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          angle: { from: -4, to: 4 },
          duration: 240,
          yoyo: true,
          repeat: 2,
          ease: "Sine.InOut",
          onComplete: () => {
            if (!this.destroyed) {
              this.sprite.setAngle(0);
            }
          }
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      if (mood === "encouraging") {
        this.currentTextureKey = "mascot_encourage_anim";
        this.applyScale();
        this.sprite.play("mascot_encourage_react");
        this.playReactionBounce(1.03, 0.97, 130);
        this.sprite.once(
          import_phaser2.default.Animations.Events.ANIMATION_COMPLETE,
          (anim) => {
            if (!this.destroyed && this.mood === "encouraging" && anim.key === "mascot_encourage_react") {
              this.sprite.play("mascot_encourage_hold", true);
            }
          }
        );
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      this.currentTextureKey = "mascot_celebrate_anim";
      this.applyScale();
      this.playReactionBounce(1.07, 0.94, 120);
      if (options?.loop) {
        this.sprite.play("mascot_celebrate_loop", true);
      } else {
        this.sprite.play("mascot_celebrate_once");
        this.sprite.once(
          import_phaser2.default.Animations.Events.ANIMATION_COMPLETE,
          (anim) => {
            if (!this.destroyed && this.mood === "celebrating" && anim.key === "mascot_celebrate_once") {
              this.setMood("happy");
            }
          }
        );
        this.scheduleRevert(mood, options?.revertAfterMs);
      }
    }
    scheduleRevert(expectedMood, revertAfterMs) {
      if (revertAfterMs && revertAfterMs > 0) {
        this.revertTimer = this.scene.time.delayedCall(revertAfterMs, () => {
          if (!this.destroyed && this.mood === expectedMood) {
            this.setMood("happy");
          }
        });
      }
    }
    stopPoseMotion() {
      if (this.poseMotionTween) {
        this.poseMotionTween.stop();
        this.poseMotionTween = null;
      }
      this.sprite.setPosition(0, 0);
      this.sprite.setAngle(0);
    }
    playTapReaction() {
      if (this.mood === "celebrating") {
        this.playReactionBounce(1.08, 0.93, 110);
        return;
      }
      this.setMood("excited", { revertAfterMs: 1100 });
    }
    playReactionBounce(sx, sy, duration) {
      if (this.reactionTween) {
        this.reactionTween.stop();
        this.reactionTween = null;
      }
      this.container.setScale(1, 1);
      this.reactionTween = this.scene.tweens.add({
        targets: this.container,
        scaleX: sx,
        scaleY: sy,
        duration,
        yoyo: true,
        ease: "Sine.Out",
        onComplete: () => {
          if (!this.destroyed) {
            this.container.setScale(1, 1);
          }
          this.reactionTween = null;
        }
      });
    }
    applyScale() {
      const metrics = MASCOT_TEXTURE_METRICS[this.currentTextureKey] ?? MASCOT_TEXTURE_METRICS.mascot_idle_anim;
      const scale = this.targetBodyHeight / metrics.earToFootPx;
      this.sprite.setScale(scale);
    }
    clearRevertTimer() {
      if (this.revertTimer) {
        this.revertTimer.remove(false);
        this.revertTimer = null;
      }
    }
    cleanup() {
      this.destroyed = true;
      this.clearRevertTimer();
      this.stopPoseMotion();
      if (this.reactionTween) {
        this.reactionTween.stop();
        this.reactionTween = null;
      }
      this.sprite.off(import_phaser2.default.Animations.Events.ANIMATION_COMPLETE);
    }
  };

  // src/scenes/BootScene.ts
  var BootScene = class extends import_phaser3.default.Scene {
    constructor() {
      super({ key: "BootScene" });
    }
    preload() {
      const { width, height } = this.scale;
      this.cameras.main.setBackgroundColor(COLORS.skyLight);
      const barW = Math.min(340, width - 80);
      const barH = 26;
      const bx = width / 2 - barW / 2;
      const by = height / 2 + 12;
      const bgBox = this.add.graphics();
      bgBox.fillStyle(16777215, 0.9);
      bgBox.fillRoundedRect(bx, by, barW, barH, 13);
      bgBox.lineStyle(3, COLORS.creamBorder, 1);
      bgBox.strokeRoundedRect(bx, by, barW, barH, 13);
      const fillBox = this.add.graphics();
      const loadingLabel = this.add.text(width / 2, height / 2 - 24, "Loading Little Town...", {
        fontFamily: '"Lilita One", sans-serif',
        fontSize: "28px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.load.on("progress", (val) => {
        fillBox.clear();
        fillBox.fillStyle(COLORS.greenBtn, 1);
        const fillW = Math.max(20, (barW - 8) * val);
        fillBox.fillRoundedRect(bx + 4, by + 4, fillW, barH - 8, 9);
      });
      this.load.on("complete", () => {
        loadingLabel.setText("Ready!");
      });
      this.load.image("menu_town_bg", "assets/backgrounds/menu_town_bg.png");
      this.load.image("town_map_bg", "assets/backgrounds/town_map_bg.png");
      this.load.image("grocery_interior_bg", "assets/backgrounds/grocery_interior_bg.png");
      this.load.image("wooden_shelf", "assets/sprites/wooden_shelf.png");
      this.load.image("shopping_basket", "assets/sprites/shopping_basket.png");
      this.load.image("gold_star", "assets/sprites/gold_star.png");
      this.load.spritesheet("mascot_idle_anim", "assets/sprites/mascot_idle_anim_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("mascot_encourage_anim", "assets/sprites/mascot_encourage_anim_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("mascot_celebrate_anim", "assets/sprites/mascot_celebrate_anim_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("mascot_excited", "assets/sprites/mascot_excited.png");
      this.load.image("mascot_thinking", "assets/sprites/mascot_thinking.png");
      this.load.image("mascot_confused", "assets/sprites/mascot_confused.png");
      this.load.image("mascot_portrait_happy", "assets/sprites/mascot_portrait_happy.png");
      this.load.image("mascot_portrait_encouraging", "assets/sprites/mascot_portrait_encouraging.png");
      this.load.image("mascot_portrait_celebrating", "assets/sprites/mascot_portrait_celebrating.png");
      this.load.image("grocer_bunny_happy", "assets/sprites/grocer_bunny_happy.png");
      this.load.image("grocer_bunny_celebrating", "assets/sprites/grocer_bunny_celebrating.png");
      for (const b of TOWN_BUILDINGS) {
        this.load.image(b.textureKey, `assets/sprites/${b.textureKey}.png`);
      }
      for (const texKey of ALL_ITEM_TEXTURES) {
        this.load.image(texKey, `assets/sprites/${texKey}.png`);
      }
      this.load.audio("bgm_town", "assets/audio/bgm_town.mp3");
      this.load.audio("sfx_click", "assets/audio/sfx_click.wav");
      this.load.audio("sfx_correct", "assets/audio/sfx_correct.wav");
      this.load.audio("sfx_wrong", "assets/audio/sfx_wrong.wav");
      this.load.audio("sfx_star", "assets/audio/sfx_star.wav");
      this.load.audio("sfx_complete", "assets/audio/sfx_complete.wav");
    }
    async create() {
      registerMascotAnimations(this);
      const settings = await loadSettings();
      audioManager.applySettings(settings);
      if (document.fonts && document.fonts.ready) {
        try {
          await Promise.race([
            document.fonts.ready,
            new Promise((resolve) => setTimeout(resolve, 1200))
          ]);
        } catch {
        }
      }
      this.scene.start("MainMenuScene");
    }
  };

  // backend/buildings.json
  var buildings_default = {
    grocery_store: { level: "grocery", name: "Grocery Store", total: 13, unit: "items" },
    restaurant: { level: "restaurant", name: "Restaurant", total: 8, unit: "food_items" },
    family_house: { level: "house", name: "Family House", total: 4, unit: "tasks" },
    bus_station: { level: "bus_station", name: "Bus Station", total: 10, unit: "activities" }
  };

  // src/services/ApiService.ts
  var token = "";
  async function request(route, data, owner) {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 4e3);
    try {
      const headers = { Accept: "application/json" };
      if (owner !== void 0) headers["X-Explorer"] = String(owner);
      if (data) Object.assign(headers, { "Content-Type": "application/json", "X-CSRF-Token": token });
      const response = await fetch("api/" + route + ".php", {
        method: data ? "POST" : "GET",
        headers,
        credentials: "same-origin",
        mode: "same-origin",
        cache: "no-store",
        signal: abort.signal,
        body: data ? JSON.stringify(data) : void 0
      });
      const envelope = await response.json();
      if (!response.ok || envelope.success !== true)
        throw new Error(envelope.error?.message || "Your adventure book is unavailable.");
      return envelope.data;
    } catch (error) {
      if (error instanceof SyntaxError || error instanceof TypeError || abort.signal.aborted)
        throw new Error("Your adventure book is unavailable. You can still play as Guest.");
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }
  async function session(id) {
    const result = await request("session", id === void 0 ? void 0 : { player_id: id });
    token = result.token;
    return result;
  }
  var api = {
    session,
    profiles: () => request("players"),
    create: (nickname) => request("players", { nickname }),
    progress: (id) => request("progress", void 0, id),
    history: (id) => request("history", void 0, id),
    save: (id, result) => request("results", result, id)
  };

  // src/services/PendingResults.ts
  var prefix = "lsa_pending_v1:";
  var uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
  function decode(key, value) {
    if (!value || value.length > 1024) return;
    try {
      const entry = JSON.parse(value);
      const r = entry?.result;
      if (!Number.isSafeInteger(entry?.owner) || entry.owner <= 0 || entry.owner > 4294967295 || !r || typeof r.run_id !== "string" || !uuid.test(r.run_id) || key !== prefix + r.run_id || typeof r.building_id !== "string" || !Object.prototype.hasOwnProperty.call(buildings_default, r.building_id)) return;
      const def = buildings_default[r.building_id];
      if (!Number.isInteger(r.mistakes) || r.mistakes < 0 || r.mistakes > 4294967295 || r.total_units !== def.total || r.completed_units !== def.total || r.unit_type !== def.unit) return;
      const stars = r.building_id === "bus_station" || r.mistakes <= 1 ? 3 : r.mistakes <= 4 ? 2 : 1;
      if (r.stars !== stars || Object.keys(r).length !== 7 || Object.keys(entry).length !== 2) return;
      return entry;
    } catch {
      return;
    }
  }
  var PendingResults = class {
    constructor(onChange) {
      this.entries = /* @__PURE__ */ new Map();
      try {
        for (const key of Object.keys(localStorage)) {
          if (!key.startsWith(prefix)) continue;
          const entry = decode(key, localStorage.getItem(key));
          if (entry) this.entries.set(entry.result.run_id, entry);
        }
      } catch {
      }
      window.addEventListener("storage", (event) => {
        if (!event.key?.startsWith(prefix)) return;
        const entry = decode(event.key, event.newValue);
        if (entry) this.entries.set(entry.result.run_id, entry);
        else if (event.newValue === null) this.entries.delete(event.key.slice(prefix.length));
        onChange();
      });
    }
    forOwner(owner) {
      return [...this.entries.values()].filter((e) => e.owner === owner).map((e) => e.result.run_id);
    }
    get(id) {
      return this.entries.get(id);
    }
    put(owner, result) {
      const entry = { owner, result };
      this.entries.set(result.run_id, entry);
      try {
        localStorage.setItem(prefix + result.run_id, JSON.stringify(entry));
      } catch {
      }
    }
    acknowledge(id) {
      this.entries.delete(id);
      try {
        localStorage.removeItem(prefix + id);
      } catch {
      }
    }
  };

  // src/services/PlayerService.ts
  function uuid2() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = bytes[6] & 15 | 64;
    bytes[8] = bytes[8] & 63 | 128;
    const hex = Array.from(bytes, (x) => x.toString(16).padStart(2, "0")).join("");
    return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
  }
  var PlayerState = class extends EventTarget {
    constructor() {
      super(...arguments);
      this.profile = null;
      this.rows = [];
      this.known = true;
      this.refreshFailed = false;
      this.generation = 0;
      this.revision = 0;
      this.guestRows = /* @__PURE__ */ new Map();
      this.guestHistory = [];
      this.confirmed = /* @__PURE__ */ new Map();
      this.pending = new PendingResults(() => this.changed());
      this.sending = /* @__PURE__ */ new Map();
      this.announced = /* @__PURE__ */ new Set();
    }
    get nickname() {
      return this.profile?.nickname ?? "Guest";
    }
    get pendingIds() {
      return this.pending.forOwner(this.profile?.player_id);
    }
    changed() {
      this.dispatchEvent(new Event("change"));
    }
    activate(profile) {
      this.generation++;
      this.profile = profile;
      this.run = void 0;
      this.rows = profile ? this.confirmed.get(profile.player_id) ?? [] : [...this.guestRows.values()];
      this.known = !profile || this.confirmed.has(profile.player_id);
      this.refreshFailed = false;
      this.changed();
    }
    async refresh() {
      const profile = this.profile;
      if (!profile) return;
      const version = this.generation, revision = ++this.revision;
      try {
        const rows = await api.progress(profile.player_id);
        if (version !== this.generation || revision !== this.revision) return;
        this.rows = rows;
        this.confirmed.set(profile.player_id, rows);
        this.known = true;
        this.refreshFailed = false;
      } catch {
        if (version !== this.generation || revision !== this.revision) return;
        this.refreshFailed = true;
      }
      this.changed();
    }
    history() {
      return this.profile ? api.history(this.profile.player_id) : Promise.resolve(this.guestHistory.slice(0, 20));
    }
    begin(building) {
      this.run = { id: uuid2(), building, owner: this.profile?.player_id ?? null, guestSaved: false };
    }
    complete(data) {
      const run = this.run;
      if (!run || run.owner !== (this.profile?.player_id ?? null)) return;
      const def = buildings_default[run.building];
      const completed = data.level === "house" ? data.tasksCompleted : data.totalUnitsCollected;
      if ((data.level ?? "grocery") !== def.level || completed !== def.total) return;
      const result = {
        run_id: run.id,
        building_id: run.building,
        stars: data.stars,
        mistakes: data.mistakes,
        completed_units: completed,
        total_units: def.total,
        unit_type: def.unit
      };
      if (run.owner !== null) {
        this.pending.put(run.owner, result);
      } else if (!run.guestSaved) {
        run.guestSaved = true;
        const latest = (/* @__PURE__ */ new Date()).toISOString();
        const old = this.guestRows.get(run.building);
        this.guestRows.set(run.building, {
          building_id: run.building,
          best: Math.max(old?.best ?? 0, result.stars),
          attempts: (old?.attempts ?? 0) + 1,
          latest
        });
        this.guestHistory.unshift({ ...result, completed_at: latest });
        this.guestHistory.length = Math.min(this.guestHistory.length, 20);
        this.rows = [...this.guestRows.values()];
        this.changed();
      }
      return run.id;
    }
    save(id) {
      const p = this.pending.get(id);
      if (!p || p.owner !== this.profile?.player_id) return Promise.resolve();
      const existing = this.sending.get(id);
      if (existing) return existing;
      const task = api.save(p.owner, p.result).then(async () => {
        this.pending.acknowledge(id);
        if (this.profile?.player_id === p.owner) await this.refresh();
      }).finally(() => {
        this.sending.delete(id);
        this.changed();
      });
      this.sending.set(id, task);
      return task;
    }
    celebrateOnce() {
      if (this.rows.length !== 4) return false;
      const key = "lsa_champion_" + (this.profile?.player_id ?? "guest");
      if (this.announced.has(key)) return false;
      this.announced.add(key);
      if (this.profile) {
        try {
          if (sessionStorage.getItem(key)) return false;
          sessionStorage.setItem(key, "1");
        } catch {
        }
      }
      return true;
    }
  };
  var player = new PlayerState();

  // src/ui/AdventureUi.ts
  function element(tag, text = "") {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }
  function button(text, action) {
    const node = element("button", text);
    node.type = "button";
    node.onclick = () => {
      audioManager.playClick();
      action();
    };
    return node;
  }
  function picture(file, alt) {
    const img = element("img");
    img.src = "assets/sprites/" + file + ".png";
    img.alt = alt;
    return img;
  }
  function isolateInput(root) {
    for (const type of ["mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"])
      root.addEventListener(type, (event) => event.stopPropagation());
  }
  function dialog(scene, title) {
    const box = element("dialog");
    box.className = "adventure";
    isolateInput(box);
    box.setAttribute("aria-label", title);
    const enabled = scene.input.enabled;
    scene.input.enabled = false;
    document.body.append(box);
    box.append(element("h2", title));
    const close = () => {
      scene.events.off("shutdown", close);
      scene.input.enabled = enabled;
      box.remove();
    };
    box.addEventListener("close", close, { once: true });
    scene.events.once("shutdown", close);
    box.showModal();
    return box;
  }
  function chooseExplorer(scene, done) {
    if (false) {
      player.activate(null);
      done();
      return;
    }
    if (document.querySelector("dialog.adventure")) return;
    const box = dialog(scene, "Welcome, little explorer!");
    const prompt = element("label", "What should Pip call you?");
    prompt.htmlFor = "explorer-name";
    const input = element("input");
    input.id = prompt.htmlFor;
    input.placeholder = "Enter your adventure name";
    input.autocomplete = "off";
    const label = element("label", "Returning explorer");
    label.htmlFor = "explorer-list";
    const list = element("select");
    list.id = label.htmlFor;
    const status = element("p", "Opening your adventure book\u2026");
    status.setAttribute("role", "status");
    const initialSession = api.session();
    let busy = false;
    const back = button("Back", () => box.close());
    const submit = button("Create Profile", () => void select("new"));
    const resume = button("Continue Adventure", () => void select("existing"));
    const guest = button("Play as Guest", () => void select("guest"));
    let profiles = [];
    function loading(locked) {
      busy = locked;
      guest.disabled = back.disabled = locked;
      resume.disabled = locked || !list.value;
      submit.disabled = locked;
    }
    async function select(mode) {
      if (busy) return;
      loading(true);
      status.textContent = "Opening your adventure\u2026";
      try {
        let chosen = null;
        if (mode === "guest") {
          try {
            await initialSession;
            await api.session(null);
          } catch {
          }
        } else {
          chosen = mode === "new" ? await api.create(input.value) : profiles.find((p) => String(p.player_id) === list.value) ?? null;
          if (!chosen) throw new Error("Choose an explorer from the list.");
          await api.session(chosen.player_id);
        }
        if (!box.isConnected) return;
        player.activate(chosen);
        box.close();
        done();
      } catch (error) {
        status.textContent = error.message;
        loading(false);
      }
    }
    box.oncancel = (e) => {
      if (busy) e.preventDefault();
    };
    input.onkeydown = (e) => {
      if (e.key === "Enter" && !submit.disabled) {
        e.preventDefault();
        submit.click();
      }
    };
    box.append(
      picture("mascot_portrait_happy", "Pip the Red Panda"),
      prompt,
      input,
      submit,
      label,
      list,
      resume,
      status,
      element("p", "Guest progress is temporary and will not be saved to your profile."),
      guest,
      back
    );
    input.focus();
    submit.disabled = resume.disabled = true;
    void (async () => {
      try {
        const s = await initialSession;
        profiles = await api.profiles();
        if (!box.isConnected || busy) return;
        for (const p of profiles) list.add(new Option(p.nickname, String(p.player_id)));
        if (s.player_id) list.value = String(s.player_id);
        status.textContent = profiles.length ? "Choose your explorer or create a new one." : "Be the first explorer to create a profile!";
        loading(false);
      } catch (error) {
        if (box.isConnected && !busy) status.textContent = error.message;
      }
    })();
  }
  function showHistory(scene) {
    const box = dialog(scene, "Adventure History");
    const status = element("p", "Opening your adventures\u2026");
    const list = element("ol");
    list.className = "history-list";
    box.append(status, list, button("Close", () => box.close()));
    void player.history().then((rows) => {
      if (!box.isConnected) return;
      status.textContent = rows.length ? "Your most recent adventures" : "Your adventures will appear here after you complete a building!";
      for (const r of rows) {
        const line = element("li");
        line.append(
          element("strong", buildings_default[r.building_id].name + "  " + "\u2605".repeat(r.stars)),
          element("small", r.completed_units + " / " + r.total_units + " " + r.unit_type.replace("_", " ") + " \xB7 " + r.mistakes + " mistakes or retries"),
          element("small", new Date(r.completed_at).toLocaleString())
        );
        list.append(line);
      }
    }).catch((e) => {
      status.textContent = e.message;
    });
  }
  function showChampion(scene) {
    const box = dialog(scene, "Life Skills Champion!");
    const star = picture("gold_star", "Gold star");
    star.className = "star";
    box.append(
      picture("mascot_portrait_celebrating", "Pip celebrating"),
      star,
      element("p", "You've completed all four adventures, little explorer!")
    );
    for (const def of Object.values(buildings_default)) box.append(element("p", "\u2713 " + def.name));
    box.append(button("Continue Exploring", () => box.close()));
    audioManager.playStar();
  }
  function mapProgress(scene, badge, canOpen) {
    const bar = element("nav");
    bar.className = "adventure-tools";
    bar.setAttribute("aria-label", "Explorer progress");
    const name = element("strong"), count = element("span");
    const retry = button("Retry Save", async () => {
      retry.disabled = true;
      try {
        for (const id of player.pendingIds) await player.save(id);
      } catch {
        retry.textContent = "Save unavailable \xB7 Retry";
      } finally {
        retry.disabled = false;
      }
    });
    const history = button("Adventure History", () => {
      if (canOpen()) showHistory(scene);
    });
    const change = button("Switch Player", () => {
      if (canOpen()) chooseExplorer(scene, () => {
        render();
        void player.refresh();
      });
    });
    bar.append(name, count, history);
    if (true) bar.append(change, retry);
    isolateInput(bar);
    document.body.append(bar);
    function render() {
      name.textContent = player.nickname;
      count.textContent = (player.known ? (player.rows.length === 4 ? "\u2605 Champion \xB7 " : "") + player.rows.length + " / 4 Buildings Completed" : "Loading progress\u2026") + (player.refreshFailed ? " \xB7 Refresh unavailable" : "");
      if (!player.known && player.refreshFailed) count.textContent = "Progress unavailable";
      retry.hidden = !player.pendingIds.length;
      for (const [key, def] of Object.entries(buildings_default)) {
        const row = player.rows.find((r) => r.building_id === key);
        badge(def.level, row ? "\u2713 " + "\u2605".repeat(row.best) : "Play!");
      }
      if (!document.querySelector("dialog.adventure") && canOpen() && player.celebrateOnce()) showChampion(scene);
    }
    const visibility = () => {
      bar.hidden = !canOpen();
    };
    scene.events.on("update", visibility);
    player.addEventListener("change", render);
    scene.events.once("shutdown", () => {
      bar.remove();
      player.removeEventListener("change", render);
      scene.events.off("update", visibility);
    });
    render();
    void player.refresh();
  }
  function victoryStatus(scene, data) {
    const id = player.complete(data);
    if (!id) return;
    const note = element("div");
    note.className = "save-note";
    note.setAttribute("role", "status");
    scene.events.once("shutdown", () => note.remove());
    isolateInput(note);
    document.body.append(note);
    async function save() {
      note.textContent = "Saving your adventure\u2026";
      try {
        await player.save(id);
        note.textContent = "Progress saved!";
      } catch {
        note.replaceChildren("Progress could not be saved. ", button("Try Again", () => void save()));
      }
    }
    if (player.profile) void save();
    else note.textContent = "Guest adventure completed!";
  }

  // src/scenes/MainMenuScene.ts
  var import_phaser6 = __toESM(require_phaser_global());

  // src/ui/UiHelpers.ts
  var import_phaser4 = __toESM(require_phaser_global());
  var FONT_DISPLAY = '"Lilita One", sans-serif';
  var FONT_BODY = '"Varela Round", sans-serif';
  function fitCoverBackground(bg, width, height) {
    bg.setPosition(width / 2, height / 2);
    const scaleX = width / bg.width;
    const scaleY = height / bg.height;
    const scale = Math.max(scaleX, scaleY);
    bg.setScale(scale);
  }
  function drawRoundedBox(g, x, y, w, h, radius, fillColor, borderColor, borderWidth = 4, fillAlpha = 1) {
    g.fillStyle(fillColor, fillAlpha);
    g.fillRoundedRect(x, y, w, h, radius);
    if (borderColor !== void 0 && borderWidth > 0) {
      g.lineStyle(borderWidth, borderColor, 1);
      g.strokeRoundedRect(x, y, w, h, radius);
    }
  }
  function createPillButton(scene, opts) {
    const {
      x,
      y,
      width,
      height,
      label,
      fillColor = COLORS.greenBtn,
      shadowColor = COLORS.greenBtnDark,
      textColor = "#ffffff",
      fontSize = 26,
      fontFamily = FONT_DISPLAY,
      onClick
    } = opts;
    const container = scene.add.container(x, y);
    const radius = Math.min(height / 2, 26);
    const g = scene.add.graphics();
    g.fillStyle(shadowColor, 1);
    g.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, radius);
    g.fillStyle(fillColor, 1);
    g.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
    g.fillStyle(16777215, 0.25);
    g.fillRoundedRect(-width / 2 + 8, -height / 2 + 4, width - 16, height * 0.36, radius * 0.65);
    g.lineStyle(3, 16777215, 0.85);
    g.strokeRoundedRect(-width / 2, -height / 2, width, height, radius);
    const txt = scene.add.text(0, -1, label, {
      fontFamily,
      fontSize: `${fontSize}px`,
      color: textColor,
      stroke: "#2f1d0e",
      strokeThickness: 4,
      align: "center"
    }).setOrigin(0.5);
    container.add([g, txt]);
    container.setSize(width, height + 6);
    container.setInteractive({ useHandCursor: true });
    let baseScale = 1;
    let isHovered = false;
    let isPressed = false;
    container.on("pointerover", () => {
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
        ease: "Back.Out"
      });
    });
    container.on("pointerout", () => {
      isHovered = false;
      if (isPressed) return;
      scene.tweens.add({
        targets: container,
        scaleX: baseScale,
        scaleY: baseScale,
        duration: 110,
        ease: "Sine.Out"
      });
    });
    container.on("pointerdown", () => {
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
        ease: "Sine.InOut",
        onComplete: () => {
          isPressed = false;
          if (container.active) {
            container.setScale(baseScale);
          }
          onClick();
        }
      });
    });
    return container;
  }
  function transitionToScene(scene, targetKey, data) {
    if (scene._transitioning) return;
    scene._transitioning = true;
    const cam = scene.cameras.main;
    cam.fadeOut(260, 255, 248, 231);
    cam.once(import_phaser4.default.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
      scene.scene.start(targetKey, data);
    });
  }
  function fadeInScene(scene) {
    scene.cameras.main.fadeIn(260, 255, 248, 231);
  }
  function createSettingsModal(scene, onClose) {
    const { width, height } = scene.scale;
    const root = scene.add.container(0, 0).setDepth(500);
    const backdrop = scene.add.rectangle(width / 2, height / 2, width, height, 2968162, 0.48).setInteractive();
    root.add(backdrop);
    const cardW = 440;
    const cardH = 340;
    const cardAnchor = scene.add.container(width / 2, height / 2);
    const card = scene.add.container(0, 0);
    root.add(cardAnchor);
    cardAnchor.add(card);
    const layout = () => {
      const { width: width2, height: height2 } = scene.scale;
      backdrop.setPosition(width2 / 2, height2 / 2).setSize(width2, height2);
      cardAnchor.setPosition(width2 / 2, height2 / 2);
      cardAnchor.setScale(Math.min(1, (width2 - 36) / cardW, (height2 - 48) / cardH));
    };
    layout();
    scene.scale.on("resize", layout);
    root.once(import_phaser4.default.GameObjects.Events.DESTROY, () => scene.scale.off("resize", layout));
    const g = scene.add.graphics();
    g.fillStyle(4665114, 0.25);
    g.fillRoundedRect(-cardW / 2 + 4, -cardH / 2 + 8, cardW, cardH, 28);
    drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 28, COLORS.creamPanel, COLORS.creamBorder, 5);
    card.add(g);
    const title = scene.add.text(0, -cardH / 2 + 46, "Settings", {
      fontFamily: FONT_DISPLAY,
      fontSize: "36px",
      color: "#5c3a21"
    }).setOrigin(0.5);
    card.add(title);
    const settings = audioManager.getSettings();
    const makeToggleRow = (rowY, rowLabel, initialOn, onToggle) => {
      let isOn = initialOn;
      const lbl = scene.add.text(-cardW / 2 + 34, rowY, rowLabel, {
        fontFamily: FONT_BODY,
        fontSize: "23px",
        color: "#5c3a21",
        fontStyle: "bold"
      }).setOrigin(0, 0.5);
      card.add(lbl);
      const btnContainer = scene.add.container(cardW / 2 - 86, rowY);
      const btnBg = scene.add.graphics();
      const btnTxt = scene.add.text(0, 0, isOn ? "ON" : "OFF", {
        fontFamily: FONT_DISPLAY,
        fontSize: "22px",
        color: "#ffffff",
        stroke: "#2f1d0e",
        strokeThickness: 3
      }).setOrigin(0.5);
      const redraw = () => {
        btnBg.clear();
        const fill = isOn ? COLORS.greenBtn : 12102816;
        const dark = isOn ? COLORS.greenBtnDark : 9405303;
        btnBg.fillStyle(dark, 1);
        btnBg.fillRoundedRect(-56, -22 + 4, 112, 44, 22);
        btnBg.fillStyle(fill, 1);
        btnBg.fillRoundedRect(-56, -22, 112, 44, 22);
        btnBg.lineStyle(3, 16777215, 0.85);
        btnBg.strokeRoundedRect(-56, -22, 112, 44, 22);
        btnTxt.setText(isOn ? "ON" : "OFF");
      };
      redraw();
      btnContainer.add([btnBg, btnTxt]);
      btnContainer.setSize(116, 48);
      btnContainer.setInteractive({ useHandCursor: true });
      btnContainer.on("pointerdown", () => {
        isOn = !isOn;
        redraw();
        onToggle(isOn);
        audioManager.playClick();
      });
      card.add(btnContainer);
    };
    makeToggleRow(-26, "Music", settings.musicEnabled, (next) => {
      audioManager.setMusicEnabled(next);
    });
    makeToggleRow(44, "Sound Effects", settings.sfxEnabled, (next) => {
      audioManager.setSfxEnabled(next);
    });
    const closeBtn = createPillButton(scene, {
      x: 0,
      y: cardH / 2 - 48,
      width: 170,
      height: 52,
      label: "Done",
      fillColor: COLORS.blueBtn,
      shadowColor: COLORS.blueBtnDark,
      fontSize: 25,
      onClick: () => {
        root.destroy(true);
        if (onClose) onClose();
      }
    });
    card.add(closeBtn);
    card.setScale(0.85);
    scene.tweens.add({
      targets: card,
      scaleX: 1,
      scaleY: 1,
      duration: 180,
      ease: "Back.Out"
    });
    return root;
  }

  // src/ui/MascotSpeechBubble.ts
  var import_phaser5 = __toESM(require_phaser_global());
  var OUTLINE_COLOR = 4862237;
  var SHADOW_COLOR = 4073237;
  var INNER_SHADE_COLOR = 16050904;
  var TEXT_COLOR = "#3b2412";
  var MascotSpeechBubble = class {
    constructor(scene, mascot, depth = 62) {
      this.currentMessage = "";
      this.showing = false;
      this.paused = false;
      this.remainingHideMs = null;
      this.hideStartTime = 0;
      this.activeTween = null;
      this.autoHideTimer = null;
      this.avoidRects = {
        listRight: 256,
        listBottom: 466,
        shelfLeft: 320,
        shelfBottom: 520,
        basketLeft: 1060
      };
      this.lastMascotX = Number.NaN;
      this.lastMascotY = Number.NaN;
      this.lastMascotH = Number.NaN;
      this.lastViewportW = 0;
      this.lastViewportH = 0;
      this.destroyed = false;
      this.scene = scene;
      this.mascot = mascot;
      this.container = scene.add.container(0, 0).setDepth(depth).setVisible(false).setAlpha(0);
      this.bg = scene.add.graphics();
      this.textObj = scene.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        color: TEXT_COLOR,
        fontStyle: "bold",
        align: "center",
        lineSpacing: 3,
        wordWrap: { width: 240, useAdvancedWrap: true }
      }).setOrigin(0.5);
      this.container.add([this.bg, this.textObj]);
      scene.events.once(import_phaser5.default.Scenes.Events.SHUTDOWN, () => {
        this.cleanup();
      });
    }
    setAvoidRects(rects) {
      this.avoidRects = { ...rects };
      if (this.showing && this.currentMessage) {
        this.redrawAndPosition();
      }
    }
    show(message, options) {
      if (this.destroyed) return;
      const trimmed = message.trim();
      if (!trimmed) {
        this.hide();
        return;
      }
      const wasVisible = this.showing && this.container.visible && this.container.alpha > 0.2;
      this.currentMessage = trimmed;
      this.showing = true;
      this.cancelTween();
      this.clearAutoHideTimer();
      this.redrawAndPosition();
      this.container.setVisible(true);
      if (wasVisible) {
        this.container.setAlpha(1);
        this.container.setScale(0.86);
        this.activeTween = this.scene.tweens.add({
          targets: this.container,
          scaleX: 1,
          scaleY: 1,
          duration: 190,
          ease: "Back.Out",
          onComplete: () => {
            this.activeTween = null;
          }
        });
      } else {
        this.container.setAlpha(0);
        this.container.setScale(0.38);
        this.activeTween = this.scene.tweens.add({
          targets: this.container,
          scaleX: 1,
          scaleY: 1,
          alpha: 1,
          duration: 230,
          ease: "Back.Out",
          onComplete: () => {
            this.activeTween = null;
          }
        });
      }
      if (options?.autoHideMs === null) {
        this.remainingHideMs = null;
      } else {
        const durationMs = options?.autoHideMs ?? Math.max(4600, Math.min(8200, 2800 + trimmed.length * 55));
        this.remainingHideMs = durationMs;
        if (!this.paused) {
          this.startAutoHideTimer(durationMs);
        }
      }
    }
    hide(immediate = false) {
      if (this.destroyed) return;
      this.clearAutoHideTimer();
      this.remainingHideMs = null;
      if (!this.showing && !this.container.visible) return;
      this.showing = false;
      this.cancelTween();
      if (immediate) {
        this.container.setVisible(false).setAlpha(0).setScale(1);
        return;
      }
      this.activeTween = this.scene.tweens.add({
        targets: this.container,
        scaleX: 0.72,
        scaleY: 0.72,
        alpha: 0,
        duration: 185,
        ease: "Back.In",
        onComplete: () => {
          this.activeTween = null;
          if (!this.destroyed && !this.showing) {
            this.container.setVisible(false);
            this.container.setScale(1);
          }
        }
      });
    }
    setPaused(paused) {
      if (this.destroyed || this.paused === paused) return;
      this.paused = paused;
      if (paused) {
        if (this.autoHideTimer) {
          const elapsed = this.scene.time.now - this.hideStartTime;
          if (this.remainingHideMs !== null) {
            this.remainingHideMs = Math.max(1200, this.remainingHideMs - elapsed);
          }
          this.clearAutoHideTimer();
        }
      } else if (this.showing && this.remainingHideMs !== null && this.remainingHideMs > 0) {
        this.startAutoHideTimer(this.remainingHideMs);
      }
    }
    /**
     * Call from scene `update()` and `layout()` so the bubble automatically
     * follows if the mascot moves, scales, or the viewport resizes.
     */
    syncToMascot(force = false) {
      if (this.destroyed || !this.showing || !this.currentMessage) return;
      if (!this.mascot.container.visible) {
        if (this.container.visible) {
          this.container.setVisible(false);
        }
        return;
      }
      if (!this.container.visible) {
        this.container.setVisible(true);
        force = true;
      }
      const mx = this.mascot.container.x;
      const my = this.mascot.container.y;
      const mh = this.mascot.getBodyHeight();
      const { width, height } = this.scene.scale;
      if (!force && Math.abs(mx - this.lastMascotX) < 0.5 && Math.abs(my - this.lastMascotY) < 0.5 && Math.abs(mh - this.lastMascotH) < 0.5 && width === this.lastViewportW && height === this.lastViewportH) {
        return;
      }
      this.redrawAndPosition();
    }
    getText() {
      return this.currentMessage;
    }
    isVisible() {
      return this.showing && this.container.visible;
    }
    redrawAndPosition() {
      const { width, height } = this.scene.scale;
      const mx = this.mascot.container.x;
      const my = this.mascot.container.y;
      const mh = this.mascot.getBodyHeight();
      this.lastMascotX = mx;
      this.lastMascotY = my;
      this.lastMascotH = mh;
      this.lastViewportW = width;
      this.lastViewportH = height;
      const safeMargin = 12;
      const headTopY = my - mh;
      const earClearance = Math.max(10, Math.round(mh * 0.08));
      const compactScale = import_phaser5.default.Math.Clamp(Math.min(width / 1180, height / 660), 0.78, 1);
      const fontSize = Math.round(15.5 * compactScale);
      const padX = Math.round(16 * compactScale);
      const padY = Math.round(10 * compactScale);
      const radius = Math.round(17 * compactScale);
      const tailH = Math.round(12 * compactScale);
      const explicitMaxRight = this.avoidRects.maxRight;
      const shelfLeft = this.avoidRects.shelfLeft ?? width - safeMargin;
      const maxAboveRight = explicitMaxRight !== void 0 ? Math.max(safeMargin + 144, Math.min(width - safeMargin, explicitMaxRight)) : Math.max(safeMargin + 190, shelfLeft - 10);
      const maxWidthCap = this.avoidRects.maxWidth ?? 304;
      const maxAboveW = import_phaser5.default.Math.Clamp(maxAboveRight - safeMargin, 144, maxWidthCap);
      this.textObj.setFontSize(`${fontSize}px`);
      this.textObj.setLineSpacing(Math.round(2.5 * compactScale));
      this.textObj.setWordWrapWidth(maxAboveW - padX * 2, true);
      this.textObj.setText(this.currentMessage);
      const textW = Math.ceil(this.textObj.width);
      const textH = Math.ceil(this.textObj.height);
      const boxW = import_phaser5.default.Math.Clamp(textW + padX * 2, 118, maxAboveW);
      const boxH = Math.max(Math.round(38 * compactScale), textH + padY * 2);
      const tailTipYAbove = headTopY - earClearance;
      const bubbleTopAbove = tailTipYAbove - tailH - boxH;
      const minTopBound = this.avoidRects.minTop !== void 0 ? this.avoidRects.minTop : (this.avoidRects.listBottom ?? 12) + 2;
      const allowSideFallback = this.avoidRects.allowSideFallback ?? true;
      const fitsDirectlyAbove = !allowSideFallback || bubbleTopAbove >= minTopBound;
      if (fitsDirectlyAbove) {
        const tailTipX2 = import_phaser5.default.Math.Clamp(mx, safeMargin + 22, maxAboveRight - 22);
        const minTailTipY = minTopBound + boxH + tailH;
        const tailTipY2 = Math.max(tailTipYAbove, minTailTipY);
        const desiredCenterX = mx + Math.min(28, boxW * 0.14);
        const minCenterX = safeMargin + boxW / 2;
        const maxCenterX = Math.max(minCenterX, maxAboveRight - boxW / 2);
        const worldCenterX = import_phaser5.default.Math.Clamp(desiredCenterX, minCenterX, maxCenterX);
        this.container.setPosition(tailTipX2, tailTipY2);
        const localCenterX = worldCenterX - tailTipX2;
        const rectX2 = localCenterX - boxW / 2;
        const rectY2 = -tailH - boxH;
        this.drawAboveBubble(rectX2, rectY2, boxW, boxH, radius, tailH);
        this.textObj.setPosition(localCenterX, rectY2 + boxH / 2 - 1);
        return;
      }
      const listRight = this.avoidRects.listRight ?? 256;
      const listBottom = this.avoidRects.listBottom ?? 466;
      const shelfBottom = this.avoidRects.shelfBottom ?? 520;
      const basketLeft = this.avoidRects.basketLeft ?? width - 160;
      const mascotSideAnchor = mx + Math.max(44, mh * 0.48);
      const preliminaryRight = Math.max(mascotSideAnchor + 180, basketLeft - 14);
      const preliminaryMaxW = import_phaser5.default.Math.Clamp(preliminaryRight - mascotSideAnchor, 175, 290);
      this.textObj.setWordWrapWidth(preliminaryMaxW - padX * 2, true);
      this.textObj.setText(this.currentMessage);
      const preTextH = Math.ceil(this.textObj.height);
      const preBoxH = Math.max(Math.round(36 * compactScale), preTextH + padY * 2);
      const desiredRectTop = Math.max(
        shelfBottom + 6,
        Math.min(height - preBoxH - 12, headTopY - preBoxH * 0.35)
      );
      const overlapsList = desiredRectTop < listBottom + 4;
      const sideLeft = overlapsList ? Math.max(listRight + 10, mascotSideAnchor) : mascotSideAnchor + 12;
      const sideRight = Math.max(sideLeft + 180, basketLeft - 14);
      const maxSideW = import_phaser5.default.Math.Clamp(sideRight - sideLeft, 175, 290);
      this.textObj.setWordWrapWidth(maxSideW - padX * 2, true);
      this.textObj.setText(this.currentMessage);
      const sideTextW = Math.ceil(this.textObj.width);
      const sideTextH = Math.ceil(this.textObj.height);
      const sideBoxW = import_phaser5.default.Math.Clamp(sideTextW + padX * 2, 118, maxSideW);
      const sideBoxH = Math.max(Math.round(36 * compactScale), sideTextH + padY * 2);
      const tailTipX = Math.max(
        sideLeft - 36,
        Math.min(sideLeft - 10, mx + Math.max(26, mh * 0.34))
      );
      const tailTipY = Math.max(desiredRectTop + 14, Math.min(desiredRectTop + sideBoxH - 14, headTopY + mh * 0.22));
      this.container.setPosition(tailTipX, tailTipY);
      const rectX = sideLeft - tailTipX;
      const rectY = desiredRectTop - tailTipY;
      this.drawSideBubble(rectX, rectY, sideBoxW, sideBoxH, radius);
      this.textObj.setPosition(rectX + sideBoxW / 2, rectY + sideBoxH / 2 - 1);
    }
    drawAboveBubble(rectX, rectY, boxW, boxH, radius, tailH) {
      const g = this.bg;
      g.clear();
      const bottomY = rectY + boxH;
      const halfBase = 9;
      const minBaseCenter = rectX + radius + halfBase + 2;
      const maxBaseCenter = rectX + boxW - radius - halfBase - 2;
      const baseCenterX = import_phaser5.default.Math.Clamp(0, minBaseCenter, Math.max(minBaseCenter, maxBaseCenter));
      const tailLeftX = baseCenterX - halfBase;
      const tailRightX = baseCenterX + halfBase;
      g.fillStyle(SHADOW_COLOR, 0.18);
      g.fillRoundedRect(rectX + 2, rectY + 4, boxW, boxH, radius);
      g.fillTriangle(tailLeftX + 2, bottomY + 3, tailRightX + 2, bottomY + 3, 2, 4);
      g.fillStyle(16777215, 1);
      g.fillRoundedRect(rectX, rectY, boxW, boxH, radius);
      g.lineStyle(3.5, OUTLINE_COLOR, 1);
      g.strokeRoundedRect(rectX, rectY, boxW, boxH, radius);
      g.fillStyle(INNER_SHADE_COLOR, 0.55);
      g.fillRoundedRect(
        rectX + 6,
        bottomY - 8,
        Math.max(12, boxW - 12),
        5,
        3
      );
      g.fillStyle(15267071, 0.65);
      g.fillRoundedRect(rectX + 12, rectY + 4, Math.min(34, boxW * 0.2), 3.5, 2);
      g.fillStyle(16777215, 1);
      g.fillTriangle(tailLeftX - 1, bottomY - 3, tailRightX + 1, bottomY - 3, 0, -1);
      g.lineStyle(3.5, OUTLINE_COLOR, 1);
      g.beginPath();
      g.moveTo(tailLeftX, bottomY - 0.5);
      g.lineTo(0, 0);
      g.lineTo(tailRightX, bottomY - 0.5);
      g.strokePath();
    }
    drawSideBubble(rectX, rectY, boxW, boxH, radius) {
      const g = this.bg;
      g.clear();
      const tailHalf = 8;
      const minBaseY = rectY + radius + tailHalf + 2;
      const maxBaseY = rectY + boxH - radius - tailHalf - 2;
      const baseY = import_phaser5.default.Math.Clamp(0, minBaseY, Math.max(minBaseY, maxBaseY));
      const tailTopY = baseY - tailHalf;
      const tailBotY = baseY + tailHalf;
      g.fillStyle(SHADOW_COLOR, 0.18);
      g.fillRoundedRect(rectX + 2, rectY + 4, boxW, boxH, radius);
      g.fillTriangle(rectX + 2, tailTopY + 4, rectX + 2, tailBotY + 4, 2, 4);
      g.fillStyle(16777215, 1);
      g.fillRoundedRect(rectX, rectY, boxW, boxH, radius);
      g.lineStyle(3.5, OUTLINE_COLOR, 1);
      g.strokeRoundedRect(rectX, rectY, boxW, boxH, radius);
      g.fillStyle(INNER_SHADE_COLOR, 0.55);
      g.fillRoundedRect(rectX + 6, rectY + boxH - 8, Math.max(12, boxW - 12), 5, 3);
      g.fillStyle(16777215, 1);
      g.fillTriangle(rectX + 3, tailTopY - 1, rectX + 3, tailBotY + 1, 1, 0);
      g.lineStyle(3.5, OUTLINE_COLOR, 1);
      g.beginPath();
      g.moveTo(rectX + 0.5, tailTopY);
      g.lineTo(0, 0);
      g.lineTo(rectX + 0.5, tailBotY);
      g.strokePath();
    }
    startAutoHideTimer(durationMs) {
      this.clearAutoHideTimer();
      this.hideStartTime = this.scene.time.now;
      this.autoHideTimer = this.scene.time.delayedCall(durationMs, () => {
        this.autoHideTimer = null;
        this.hide();
      });
    }
    clearAutoHideTimer() {
      if (this.autoHideTimer) {
        this.autoHideTimer.remove(false);
        this.autoHideTimer = null;
      }
    }
    cancelTween() {
      if (this.activeTween) {
        this.activeTween.stop();
        this.activeTween = null;
      }
    }
    cleanup() {
      this.destroyed = true;
      this.clearAutoHideTimer();
      this.cancelTween();
    }
  };

  // src/scenes/MainMenuScene.ts
  var MainMenuScene = class extends import_phaser6.default.Scene {
    constructor() {
      super({ key: "MainMenuScene" });
      this._transitioning = false;
      this.settingsModal = null;
      this.clouds = [];
    }
    create() {
      this._transitioning = false;
      this.settingsModal = null;
      this.clouds = [];
      audioManager.initForScene(this);
      updateGameState({
        screen: "title",
        sceneName: "MainMenu",
        score: 0,
        progress: "0/6",
        collected: [],
        mistakes: 0,
        stars: 0
      });
      const { width, height } = this.scale;
      this.bgImage = this.add.image(width / 2, height / 2, "menu_town_bg");
      fitCoverBackground(this.bgImage, width, height);
      this.mascot = new MascotCharacter(this, 0, 0, 25);
      this.mascot.setMood("happy");
      this.speechBubble = new MascotSpeechBubble(this, this.mascot, 35);
      this.titleGroup = this.add.container(0, 0);
      const plaque = this.add.graphics();
      const pW = 620;
      const pH = 158;
      plaque.fillStyle(4860949, 0.2);
      plaque.fillRoundedRect(-pW / 2 + 5, -pH / 2 + 8, pW, pH, 36);
      drawRoundedBox(plaque, -pW / 2, -pH / 2, pW, pH, 36, COLORS.creamPanel, COLORS.creamBorder, 6);
      const titleText = this.add.text(0, -24, "Life Skills Adventure", {
        fontFamily: FONT_DISPLAY,
        fontSize: "54px",
        color: "#ff7043",
        stroke: "#5c3a21",
        strokeThickness: 7
      }).setOrigin(0.5);
      const subPill = this.add.graphics();
      drawRoundedBox(subPill, -190, 16, 380, 44, 22, 16773304, 15906633, 3);
      const subText = this.add.text(0, 38, "Little Town Learning", {
        fontFamily: FONT_DISPLAY,
        fontSize: "26px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.titleGroup.add([plaque, titleText, subPill, subText]);
      this.playBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 260,
        height: 76,
        label: "Play",
        fillColor: COLORS.greenBtn,
        shadowColor: COLORS.greenBtnDark,
        fontSize: 38,
        onClick: () => {
          if (this.settingsModal) return;
          chooseExplorer(this, () => transitionToScene(this, "TownMapScene"));
        }
      });
      this.tweens.add({
        targets: this.playBtn,
        scaleX: 1.04,
        scaleY: 1.04,
        duration: 900,
        yoyo: true,
        repeat: -1,
        ease: "Sine.InOut"
      });
      this.settingsBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 210,
        height: 58,
        label: "Settings",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 26,
        onClick: () => {
          if (this.settingsModal || this._transitioning) return;
          this.settingsModal = createSettingsModal(this, () => {
            this.settingsModal = null;
          });
        }
      });
      const onResize = () => this.layout();
      this.scale.on("resize", onResize);
      this.events.once(import_phaser6.default.Scenes.Events.SHUTDOWN, () => {
        this.scale.off("resize", onResize);
      });
      this.layout();
      this.speechBubble.show("Hello, friend! Ready for an adventure?", { autoHideMs: null });
      fadeInScene(this);
    }
    layout() {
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
      const helperTargetH = Math.min(height * 0.34, 240);
      const hx = width < 680 ? width * 0.17 : width * 0.18;
      const hy = height * 0.94;
      this.mascot.setLayout(hx, hy, helperTargetH);
      const titleBottom = titleY + 158 / 2 * uiScale;
      const playBtnLeft = width / 2 - 260 / 2 * btnScale;
      this.speechBubble.setAvoidRects({
        minTop: titleBottom + 8,
        maxRight: Math.max(190, playBtnLeft - 14),
        maxWidth: 276,
        allowSideFallback: false
      });
      this.speechBubble.syncToMascot(true);
      updateGameState({
        player: { x: Math.round(hx), y: Math.round(hy) }
      });
    }
    update(_time, delta) {
      const { width } = this.scale;
      const dt = delta / 1e3;
      for (const cloud of this.clouds) {
        const speed = cloud.getData("speed");
        cloud.x += speed * dt;
        if (cloud.x > width + 110) {
          cloud.x = -120;
        }
      }
      this.speechBubble?.syncToMascot();
    }
  };

  // src/scenes/TownMapScene.ts
  var import_phaser7 = __toESM(require_phaser_global());
  var DEFAULT_TOWN_GUIDE_MSG = "Tap the Grocery Store, Restaurant, Family House, or Bus Station to play!";
  var TownMapScene = class extends import_phaser7.default.Scene {
    constructor() {
      super({ key: "TownMapScene" });
      this._transitioning = false;
      this.enteringBuilding = false;
      this.settingsModal = null;
      this.buildingViews = [];
      this.messageTimer = null;
    }
    create() {
      this._transitioning = false;
      this.enteringBuilding = false;
      this.settingsModal = null;
      this.buildingViews = [];
      this.messageTimer = null;
      audioManager.initForScene(this);
      updateGameState({
        screen: "playing",
        sceneName: "TownMap",
        score: 0,
        progress: "0/6",
        collected: [],
        mistakes: 0
      });
      const { width, height } = this.scale;
      this.bgImage = this.add.image(width / 2, height / 2, "town_map_bg");
      fitCoverBackground(this.bgImage, width, height);
      for (const def of TOWN_BUILDINGS) {
        const container = this.add.container(0, 0).setDepth(20);
        const sprite = this.add.image(0, 0, def.textureKey).setOrigin(0.5, 1);
        if (!def.unlocked) {
          sprite.setAlpha(0.92);
        }
        if (def.unlocked) {
          const glow = this.add.circle(0, -110, 125, COLORS.goldGlow, 0.35);
          container.add(glow);
          this.tweens.add({
            targets: glow,
            scaleX: 1.09,
            scaleY: 1.09,
            alpha: 0.55,
            duration: 1e3,
            yoyo: true,
            repeat: -1,
            ease: "Sine.InOut"
          });
        }
        container.add(sprite);
        const badgeContainer = this.add.container(0, 0);
        const badgeBg = this.add.graphics();
        const bW = def.unlocked ? 104 : 138;
        const bH = 34;
        const fill = def.unlocked ? COLORS.greenBtn : 8227479;
        const border = def.unlocked ? 16777215 : 16052198;
        drawRoundedBox(badgeBg, -bW / 2, -bH / 2, bW, bH, 17, fill, border, 3);
        const badgeTxt = this.add.text(0, 0, def.unlocked ? "Play!" : "Coming Soon", {
          fontFamily: FONT_DISPLAY,
          fontSize: "18px",
          color: "#ffffff",
          stroke: "#2f1d0e",
          strokeThickness: 2
        }).setOrigin(0.5);
        badgeTxt.setName("progress");
        badgeContainer.add([badgeBg, badgeTxt]);
        container.add(badgeContainer);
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
          def.unlocked ? COLORS.creamPanel : 15920353,
          def.unlocked ? COLORS.orangeBtn : 12298645,
          4
        );
        const lTxt = this.add.text(0, 0, def.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: "21px",
          color: def.unlocked ? "#5c3a21" : "#776759"
        }).setOrigin(0.5);
        labelPlate.add([lBg, lTxt]);
        container.add(labelPlate);
        container.setInteractive(
          new import_phaser7.default.Geom.Rectangle(-115, -210, 230, 250),
          import_phaser7.default.Geom.Rectangle.Contains
        );
        if (container.input) {
          container.input.cursor = "pointer";
        }
        container.on("pointerover", () => {
          if (this.settingsModal || this._transitioning) return;
          this.tweens.add({
            targets: container,
            scaleX: container.getData("baseScale") * 1.06,
            scaleY: container.getData("baseScale") * 1.06,
            duration: 120,
            ease: "Back.Out"
          });
        });
        container.on("pointerout", () => {
          const base = container.getData("baseScale") || 1;
          this.tweens.add({
            targets: container,
            scaleX: base,
            scaleY: base,
            duration: 120,
            ease: "Sine.Out"
          });
        });
        container.on("pointerdown", () => {
          if (this.settingsModal || this._transitioning) return;
          this.handleBuildingTap(def, container);
        });
        this.buildingViews.push({
          def,
          container,
          sprite,
          badgeContainer,
          labelPlate
        });
      }
      this.mascot = new MascotCharacter(this, 0, 0, 30);
      this.mascot.setMood("happy");
      this.speechBubble = new MascotSpeechBubble(this, this.mascot, 38);
      this.headerBanner = this.add.container(0, 0).setDepth(40);
      const hBg = this.add.graphics();
      drawRoundedBox(hBg, -195, -30, 390, 60, 28, COLORS.creamPanel, COLORS.creamBorder, 4);
      const hTitle = this.add.text(0, -1, "Little Town Map", {
        fontFamily: FONT_DISPLAY,
        fontSize: "30px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.headerBanner.add([hBg, hTitle]);
      this.backBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 124,
        height: 48,
        label: "Menu",
        fillColor: COLORS.orangeBtn,
        shadowColor: COLORS.orangeBtnDark,
        fontSize: 22,
        onClick: () => {
          if (this.settingsModal) return;
          transitionToScene(this, "MainMenuScene");
        }
      }).setDepth(45);
      this.settingsBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 136,
        height: 48,
        label: "Settings",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 21,
        onClick: () => {
          if (this.settingsModal || this._transitioning) return;
          this.settingsModal = createSettingsModal(this, () => {
            this.settingsModal = null;
          });
        }
      }).setDepth(45);
      const onResize = () => this.layout();
      this.scale.on("resize", onResize);
      this.events.once(import_phaser7.default.Scenes.Events.SHUTDOWN, () => {
        this.scale.off("resize", onResize);
        if (this.messageTimer) {
          this.messageTimer.remove(false);
          this.messageTimer = null;
        }
      });
      this.layout();
      this.speechBubble.show(DEFAULT_TOWN_GUIDE_MSG, { autoHideMs: null });
      mapProgress(this, (level, label) => {
        const view = this.buildingViews.find((v) => v.def.id === level);
        view?.badgeContainer.getByName("progress")?.setText(label);
      }, () => !this.settingsModal && !this._transitioning && !this.enteringBuilding);
      fadeInScene(this);
    }
    handleBuildingTap(def, container) {
      if (this.enteringBuilding || this._transitioning) return;
      if (def.unlocked) {
        this.enteringBuilding = true;
        audioManager.playCorrect();
        this.mascot.setMood("celebrating", { loop: true });
        this.speechBubble.show(def.enterMsg || "Let's go!", { autoHideMs: null });
        const base = container.getData("baseScale") || 1;
        const targetScene = def.targetScene ?? "GroceryStoreScene";
        this.tweens.add({
          targets: container,
          scaleX: base * 1.1,
          scaleY: base * 1.1,
          duration: 140,
          yoyo: true,
          onComplete: () => {
            transitionToScene(this, targetScene);
          }
        });
      } else {
        audioManager.playClick();
        this.mascot.setMood("encouraging", { revertAfterMs: 4500 });
        const base = container.getData("baseScale") || 1;
        this.tweens.add({
          targets: container,
          angle: { from: -3, to: 3 },
          duration: 70,
          yoyo: true,
          repeat: 2,
          onComplete: () => {
            container.setAngle(0);
            container.setScale(base);
          }
        });
        this.showGuideMessage(def.comingSoonMsg);
      }
    }
    showGuideMessage(msg) {
      this.speechBubble.show(msg, { autoHideMs: null });
      if (this.messageTimer) {
        this.messageTimer.remove(false);
      }
      this.messageTimer = this.time.delayedCall(4500, () => {
        this.messageTimer = null;
        this.speechBubble.show(DEFAULT_TOWN_GUIDE_MSG, { autoHideMs: null });
        this.mascot.setMood("happy");
      });
    }
    layout() {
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
          if (bv.def.id === "grocery" || bv.def.id === "restaurant") {
            by = topClear + desiredBodyH + 38;
          } else if (bv.def.id === "house") {
            by = height * 0.64;
          } else if (bv.def.id === "bus_station") {
            by = height - 42;
          }
        }
        bv.container.setPosition(bx, by);
        bv.container.setData("baseScale", 1);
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
            ease: "Sine.InOut"
          });
        }
        const labelScale = Math.min(1, Math.max(0.72, Math.min(width / 960, height / 560)));
        bv.labelPlate.setScale(labelScale);
        bv.labelPlate.setPosition(0, 20 * labelScale);
        if (bv.def.id === "grocery") {
          groceryBottom = by + (20 + 21) * labelScale;
        } else if (bv.def.id === "house") {
          houseLeft = bx - 102 * labelScale;
        }
      }
      const helperTargetH = Math.min(height * 0.25, 175);
      const hx = Math.max(68, width * 0.1);
      const hy = height - 10;
      this.mascot.setLayout(hx, hy, helperTargetH);
      this.speechBubble.setAvoidRects({
        minTop: groceryBottom + 8,
        maxRight: Math.max(220, houseLeft - 14),
        maxWidth: 280,
        allowSideFallback: false
      });
      this.speechBubble.syncToMascot(true);
      updateGameState({
        player: { x: Math.round(hx), y: Math.round(hy) }
      });
    }
    update() {
      this.speechBubble?.syncToMascot();
    }
  };

  // src/scenes/GroceryStoreScene.ts
  var import_phaser8 = __toESM(require_phaser_global());
  var GroceryStoreScene = class extends import_phaser8.default.Scene {
    constructor() {
      super({ key: "GroceryStoreScene" });
      this._transitioning = false;
      this.phase = "intro";
      this.pauseModal = null;
      this.settingsModal = null;
      this.eduCardModal = null;
      this.sectionSigns = [];
      this.shelfNodes = [];
      // Mission tracking
      this.collectedCounts = {};
      this.shownEduCards = /* @__PURE__ */ new Set();
      this.totalUnitsCollected = 0;
      this.mistakes = 0;
      this.pendingCompletionAfterCard = false;
      this.eduCardPending = false;
      this.listRows = [];
      this.listScrollY = 0;
      this.listMaxScrollY = 0;
      this.listPanelW = 240;
      this.listPanelH = 400;
      this.idleHintTimer = null;
      this.basketHovering = false;
      // Intro state
      this.introActive = false;
      this.introStep = 0;
      this.introBackdrop = null;
      this.introBubbleGroup = null;
      this.introGrocer = null;
      this.introMascot = null;
      this.introActionBtn = null;
    }
    create() {
      player.begin("grocery_store");
      this._transitioning = false;
      this.phase = "intro";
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
      this.shownEduCards = /* @__PURE__ */ new Set();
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
      this.bgImage = this.add.image(width / 2, height / 2, "grocery_interior_bg");
      fitCoverBackground(this.bgImage, width, height);
      this.leftShelf = this.add.image(0, 0, "wooden_shelf").setOrigin(0.5, 0.5).setDepth(10);
      this.rightShelf = this.add.image(0, 0, "wooden_shelf").setOrigin(0.5, 0.5).setDepth(10);
      this.createSectionSigns();
      this.createShelfItems();
      this.createTopNavBar();
      this.createShoppingListPanel();
      this.mascot = new MascotCharacter(this, 0, 0, 48);
      this.mascot.setMood("happy");
      this.speechBubble = new MascotSpeechBubble(this, this.mascot, 62);
      this.createShoppingBasket();
      this.bindDragEvents();
      this.createStoryIntro();
      const onResize = () => this.layout();
      this.scale.on("resize", onResize);
      this.events.once(import_phaser8.default.Scenes.Events.SHUTDOWN, () => {
        this.scale.off("resize", onResize);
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
    createTopNavBar() {
      this.topBarBg = this.add.graphics().setDepth(68);
      this.backBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 118,
        height: 44,
        label: "\u2190 Back",
        fillColor: COLORS.orangeBtn,
        shadowColor: COLORS.orangeBtnDark,
        fontSize: 20,
        onClick: () => {
          if (this.phase === "intro" || this.eduCardModal || this.eduCardPending || this.pauseModal || this._transitioning) return;
          transitionToScene(this, "TownMapScene");
        }
      }).setDepth(72);
      this.missionTitleText = this.add.text(0, 0, "Grocery Store", {
        fontFamily: FONT_DISPLAY,
        fontSize: "30px",
        color: "#5c3a21"
      }).setOrigin(0.5).setDepth(72);
      this.progressPillContainer = this.add.container(0, 0).setDepth(72);
      this.progressPillBg = this.add.graphics();
      this.progressPillText = this.add.text(0, 0, "0/6", {
        fontFamily: FONT_DISPLAY,
        fontSize: "21px",
        color: "#ffffff",
        stroke: "#2f1d0e",
        strokeThickness: 2
      }).setOrigin(0.5);
      this.progressPillContainer.add([this.progressPillBg, this.progressPillText]);
      this.redrawProgressPill();
      this.pauseBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 118,
        height: 44,
        label: "Pause",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 20,
        onClick: () => {
          if (this.phase === "intro" || this.eduCardModal || this.eduCardPending || this.pauseModal || this._transitioning) return;
          this.openPauseModal();
        }
      }).setDepth(72);
    }
    redrawProgressPill() {
      const completed = this.getCompletedListCount();
      const total = SHOPPING_LIST_ITEMS.length;
      this.progressPillText.setText(`${completed}/${total}`);
      this.progressPillBg.clear();
      const fill = completed >= total ? COLORS.greenBtn : COLORS.orangeBtn;
      drawRoundedBox(this.progressPillBg, -42, -18, 84, 36, 18, fill, 16777215, 3);
    }
    getCompletedListCount() {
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
    createShoppingListPanel() {
      this.listPanelRoot = this.add.container(0, 0).setDepth(58);
      this.listPanelBg = this.add.graphics();
      this.listPanelRoot.add(this.listPanelBg);
      this.listTitleText = this.add.text(0, 22, "Your Shopping List", {
        fontFamily: FONT_DISPLAY,
        fontSize: "21px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.listPanelRoot.add(this.listTitleText);
      this.listRowsContainer = this.add.container(0, 0);
      this.listPanelRoot.add(this.listRowsContainer);
      this.listMaskGraphics = this.add.graphics().setVisible(false);
      const mask = this.listMaskGraphics.createGeometryMask();
      this.listRowsContainer.setMask(mask);
      this.listScrollHint = this.add.text(0, 0, "Scroll \u2195", {
        fontFamily: FONT_BODY,
        fontSize: "12px",
        color: "#8a6646",
        fontStyle: "bold"
      }).setOrigin(0.5).setVisible(false);
      this.listPanelRoot.add(this.listScrollHint);
      const rowW = 216;
      const rowH = 50;
      const rowGap = 7;
      SHOPPING_LIST_ITEMS.forEach((entry, idx) => {
        const rowY = idx * (rowH + rowGap) + rowH / 2;
        const rowC = this.add.container(0, rowY);
        const bg = this.add.graphics();
        drawRoundedBox(bg, -rowW / 2, -rowH / 2, rowW, rowH, 14, 16776693, 15254653, 2.5);
        const icon = this.add.image(-rowW / 2 + 24, 0, entry.iconTextureKey);
        icon.setScale(34 / 256);
        const nameText = this.add.text(-rowW / 2 + 46, 0, entry.name, {
          fontFamily: FONT_BODY,
          fontSize: "15px",
          color: "#5c3a21",
          fontStyle: "bold"
        }).setOrigin(0, 0.5);
        const qtyText = this.add.text(rowW / 2 - 14, 0, `0/${entry.requiredQty}`, {
          fontFamily: FONT_DISPLAY,
          fontSize: "16px",
          color: "#d97d16"
        }).setOrigin(1, 0.5);
        const checkBadge = this.add.container(rowW / 2 - 18, 0).setVisible(false);
        const cBg = this.add.graphics();
        cBg.fillStyle(COLORS.greenBtn, 1);
        cBg.fillCircle(0, 0, 13);
        cBg.lineStyle(2, 16777215, 1);
        cBg.strokeCircle(0, 0, 13);
        const cTxt = this.add.text(0, 0, "\u2713", {
          fontFamily: FONT_DISPLAY,
          fontSize: "15px",
          color: "#ffffff"
        }).setOrigin(0.5);
        checkBadge.add([cBg, cTxt]);
        rowC.add([bg, icon, nameText, qtyText, checkBadge]);
        this.listRowsContainer.add(rowC);
        this.listRows.push({
          def: entry,
          container: rowC,
          bg,
          nameText,
          qtyText,
          checkBadge
        });
      });
      this.input.on(
        "wheel",
        (pointer, _currentlyOver, _deltaX, deltaY) => {
          if (this.phase !== "playing" || this.listMaxScrollY <= 0) return;
          const left = this.listPanelRoot.x;
          const top = this.listPanelRoot.y;
          if (pointer.x >= left && pointer.x <= left + this.listPanelW && pointer.y >= top && pointer.y <= top + this.listPanelH) {
            this.scrollShoppingList(deltaY * 0.45);
          }
        }
      );
    }
    scrollShoppingList(deltaY) {
      this.listScrollY = import_phaser8.default.Math.Clamp(this.listScrollY + deltaY, 0, this.listMaxScrollY);
      this.listRowsContainer.setPosition(this.listPanelW / 2, 46 - this.listScrollY);
    }
    updateShoppingListRow(productId) {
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
        row.nameText.setColor("#1f6e3a");
        row.qtyText.setPosition(rowW / 2 - 36, 0);
        row.qtyText.setColor("#269b4e");
        row.qtyText.setText(`${collected}/${required}`);
        if (!row.checkBadge.visible) {
          row.checkBadge.setVisible(true);
          row.checkBadge.setScale(0);
          this.tweens.add({
            targets: row.checkBadge,
            scaleX: 1,
            scaleY: 1,
            duration: 240,
            ease: "Back.Out"
          });
        }
      } else {
        drawRoundedBox(row.bg, -rowW / 2, -rowH / 2, rowW, rowH, 14, 16775388, COLORS.orangeBtn, 2.5);
        row.qtyText.setText(`${collected}/${required}`);
        this.tweens.add({
          targets: row.qtyText,
          scaleX: 1.25,
          scaleY: 1.25,
          duration: 120,
          yoyo: true,
          ease: "Back.Out"
        });
      }
    }
    // =========================================================================
    // SHELF SECTION SIGNS & DRAGGABLE SHELF ITEMS
    // =========================================================================
    createSectionSigns() {
      for (const s of SHELF_SECTION_LABELS) {
        const c = this.add.container(0, 0).setDepth(15);
        const txt = this.add.text(0, -0.5, s.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: "14px",
          color: "#ffffff",
          stroke: "#194a2e",
          strokeThickness: 3,
          letterSpacing: 1
        }).setOrigin(0.5);
        const w = Math.max(96, Math.ceil(txt.width) + 28);
        const h = 24;
        const g = this.add.graphics();
        g.fillStyle(2758666, 0.28);
        g.fillRoundedRect(-w / 2 + 1.5, -h / 2 + 2.5, w, h, 10);
        drawRoundedBox(g, -w / 2, -h / 2, w, h, 10, 2981199, 16774876, 2.2);
        g.fillStyle(5156980, 0.45);
        g.fillRoundedRect(-w / 2 + 8, -h / 2 + 3, w - 16, 4, 2);
        g.fillStyle(16770713, 0.9);
        g.fillCircle(-w / 2 + 7, 0, 2);
        g.fillCircle(w / 2 - 7, 0, 2);
        c.add([g, txt]);
        this.sectionSigns.push({
          rackIndex: s.rackIndex,
          tierIndex: s.tierIndex,
          container: c
        });
      }
    }
    createShelfItems() {
      for (const def of SHELF_ITEMS) {
        const container = this.add.container(0, 0).setDepth(22);
        const glowRing = this.add.circle(0, -32, 38, COLORS.goldGlow, 0);
        container.add(glowRing);
        const sprite = this.add.image(0, 0, def.textureKey).setOrigin(0.5, 1);
        container.add(sprite);
        const hitW = def.productId === "eggs" ? 54 : def.productId === "apples" ? 62 : 90;
        const hitH = def.productId === "eggs" ? 68 : 96;
        container.setInteractive(
          new import_phaser8.default.Geom.Rectangle(-hitW / 2, -hitH + 10, hitW, hitH),
          import_phaser8.default.Geom.Rectangle.Contains
        );
        if (container.input) {
          container.input.cursor = "grab";
        }
        this.input.setDraggable(container);
        const node = {
          def,
          container,
          sprite,
          glowRing,
          homeX: 0,
          homeY: 0,
          baseScale: 0.35,
          collected: false,
          isDragging: false
        };
        container.setData("shelfNode", node);
        container.on("pointerover", () => {
          if (node.collected || node.isDragging || this.phase !== "playing") return;
          glowRing.setFillStyle(COLORS.goldGlow, 0.55);
          this.tweens.add({
            targets: sprite,
            scaleX: node.baseScale * 1.12,
            scaleY: node.baseScale * 1.12,
            duration: 100,
            ease: "Back.Out"
          });
        });
        container.on("pointerout", () => {
          if (node.isDragging) return;
          glowRing.setFillStyle(COLORS.goldGlow, 0);
          this.tweens.add({
            targets: sprite,
            scaleX: node.baseScale,
            scaleY: node.baseScale,
            duration: 100,
            ease: "Sine.Out"
          });
        });
        this.shelfNodes.push(node);
      }
    }
    // =========================================================================
    // BOTTOM-RIGHT — SHOPPING BASKET DROP TARGET
    // =========================================================================
    createShoppingBasket() {
      this.basketContainer = this.add.container(0, 0).setDepth(44);
      this.basketDropRing = this.add.graphics();
      this.redrawBasketDropRing(false, false);
      this.basketIconsContainer = this.add.container(0, -40);
      this.basketSprite = this.add.image(0, 0, "shopping_basket").setOrigin(0.5, 1);
      const basketLabelBg = this.add.graphics();
      drawRoundedBox(basketLabelBg, -86, -15, 172, 30, 15, COLORS.creamPanel, COLORS.creamBorder, 3);
      const basketLabel = this.add.text(0, 0, "Shopping Basket", {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.basketBadge = this.add.container(0, 12);
      this.basketBadge.add([basketLabelBg, basketLabel]);
      this.basketContainer.add([
        this.basketDropRing,
        this.basketIconsContainer,
        this.basketSprite,
        this.basketBadge
      ]);
    }
    redrawBasketDropRing(dragging, hovered) {
      this.basketDropRing.clear();
      if (!dragging) {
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
    isInsideBasketDropZone(x, y) {
      const bx = this.basketContainer.x;
      const by = this.basketContainer.y - 54;
      const dx = x - bx;
      const dy = y - by;
      return Math.hypot(dx, dy) <= 118;
    }
    // =========================================================================
    // DRAG-AND-DROP CORE MECHANIC
    // =========================================================================
    bindDragEvents() {
      this.input.on(
        "dragstart",
        (_pointer, gameObject) => {
          if (this.phase !== "playing" || this.eduCardPending) return;
          const container = gameObject;
          const node = container.getData("shelfNode");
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
            ease: "Back.Out"
          });
          this.basketHovering = false;
          this.redrawBasketDropRing(true, false);
          if (this.mascot.getMood() === "happy") {
            this.mascot.setMood("thinking");
          }
        }
      );
      this.input.on(
        "drag",
        (_pointer, gameObject, dragX, dragY) => {
          if (this.phase !== "playing") return;
          const container = gameObject;
          const node = container.getData("shelfNode");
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
              ease: "Back.Out"
            });
          }
        }
      );
      this.input.on(
        "dragend",
        (_pointer, gameObject) => {
          const container = gameObject;
          const node = container.getData("shelfNode");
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
            ease: "Sine.Out"
          });
          const droppedInBasket = this.phase === "playing" && this.isInsideBasketDropZone(container.x, container.y - 24);
          if (!droppedInBasket) {
            this.returnNodeToShelf(node);
            if (this.mascot.getMood() === "thinking") {
              this.mascot.setMood("happy");
            }
            const movedDist = Math.hypot(container.x - node.homeX, container.y - node.homeY);
            if (movedDist < 22 && this.totalUnitsCollected === 0) {
              this.setMascotSpeech("Drag items from the shelves and drop them into the Shopping Basket!");
            }
            return;
          }
          this.handleBasketDrop(node);
        }
      );
    }
    handleBasketDrop(node) {
      const listEntry = SHOPPING_LIST_ITEMS.find((e) => e.productId === node.def.productId);
      const currentQty = listEntry ? this.collectedCounts[listEntry.productId] ?? 0 : 0;
      const isValidNeeded = Boolean(listEntry && currentQty < listEntry.requiredQty);
      if (isValidNeeded && listEntry) {
        this.handleCorrectDrop(node, listEntry);
      } else {
        this.handleIncorrectDrop(node);
      }
    }
    handleCorrectDrop(node, entry) {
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
        ease: "Back.In",
        onComplete: () => {
          node.container.setVisible(false);
          this.addIconToBasket(node.def.textureKey);
          this.playBasketSuccessFeedback(targetX, targetY);
        }
      });
      if (allCompleted) {
        this.mascot.setMood("celebrating", { loop: true });
        this.setMascotSpeech("Amazing work! We completed our mission!", { autoHideMs: null });
      } else if (entryJustCompleted) {
        this.mascot.setMood("excited", { revertAfterMs: 2800 });
        this.setMascotSpeech(
          entry.requiredQty > 1 ? `Awesome! We collected all ${entry.requiredQty} ${entry.name.toLowerCase()}!` : entry.foundMessage
        );
      } else {
        this.mascot.setMood("encouraging", { revertAfterMs: 2400 });
        const remaining = entry.requiredQty - newQty;
        this.setMascotSpeech(
          `Great job! ${newQty}/${entry.requiredQty} ${entry.name.toLowerCase()} collected! ${remaining} more to go!`
        );
      }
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
    handleIncorrectDrop(node) {
      this.returnNodeToShelf(node);
      this.mistakes += 1;
      this.syncState();
      this.cameras.main.shake(170, 45e-4);
      audioManager.playWrong();
      this.mascot.setMood("confused", { revertAfterMs: 3600 });
      this.setMascotSpeech("Oops! That's the wrong one. Try again!");
      this.resetIdleHintTimer();
    }
    returnNodeToShelf(node) {
      this.tweens.add({
        targets: node.container,
        x: node.homeX,
        y: node.homeY,
        duration: 320,
        ease: "Back.Out",
        onComplete: () => {
          node.container.setDepth(22);
        }
      });
      this.tweens.add({
        targets: node.sprite,
        scaleX: node.baseScale,
        scaleY: node.baseScale,
        angle: 0,
        duration: 240,
        ease: "Sine.Out"
      });
    }
    addIconToBasket(textureKey) {
      const idx = this.basketIconsContainer.length;
      const row = Math.floor(idx / 5);
      const col = idx % 5;
      const offsetX = -38 + col * 19 + row % 2 * 8;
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
        ease: "Back.Out"
      });
    }
    playBasketSuccessFeedback(targetX, targetY) {
      this.tweens.add({
        targets: this.basketContainer,
        scaleX: 1.12,
        scaleY: 0.9,
        duration: 110,
        yoyo: true,
        ease: "Sine.Out"
      });
      for (let i = 0; i < 6; i++) {
        const angle = Math.PI * 2 * i / 6;
        const star = this.add.image(targetX, targetY - 12, "gold_star").setScale(0.1).setDepth(160);
        this.tweens.add({
          targets: star,
          x: targetX + Math.cos(angle) * 52,
          y: targetY - 12 + Math.sin(angle) * 40,
          alpha: 0,
          scale: 0.03,
          duration: 420,
          ease: "Quad.Out",
          onComplete: () => star.destroy()
        });
      }
    }
    // =========================================================================
    // EDUCATIONAL INFORMATION CARD
    // =========================================================================
    showEducationalCard(entry) {
      if (this.eduCardModal) {
        this.eduCardModal.destroy(true);
        this.eduCardModal = null;
      }
      this.phase = "edu_card";
      this.speechBubble.setPaused(true);
      this.syncState();
      const { width, height } = this.scale;
      const root = this.add.container(0, 0).setDepth(250);
      this.eduCardModal = root;
      const backdrop = this.add.rectangle(width / 2, height / 2, width, height, 2968162, 0.42).setInteractive();
      root.add(backdrop);
      const cardW = Math.min(480, width - 36);
      const cardH = Math.min(350, height - 48);
      const card = this.add.container(width / 2, height / 2);
      root.add(card);
      const g = this.add.graphics();
      g.fillStyle(4665114, 0.24);
      g.fillRoundedRect(-cardW / 2 + 5, -cardH / 2 + 8, cardW, cardH, 30);
      drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 30, COLORS.creamPanel, COLORS.creamBorder, 5);
      card.add(g);
      const catBg = this.add.graphics();
      const catW = Math.max(150, entry.category.length * 11 + 34);
      drawRoundedBox(catBg, -catW / 2, -cardH / 2 + 18, catW, 32, 16, COLORS.mintBadge, COLORS.greenBtn, 2.5);
      const catText = this.add.text(0, -cardH / 2 + 34, entry.category, {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#1f6e3a"
      }).setOrigin(0.5);
      card.add([catBg, catText]);
      const medallion = this.add.graphics();
      medallion.fillStyle(16773577, 1);
      medallion.fillCircle(0, -56, 48);
      medallion.lineStyle(3, COLORS.creamBorder, 1);
      medallion.strokeCircle(0, -56, 48);
      const itemIcon = this.add.image(0, -56, entry.iconTextureKey);
      itemIcon.setScale(74 / 256);
      card.add([medallion, itemIcon]);
      const nameTxt = this.add.text(0, 12, entry.name, {
        fontFamily: FONT_DISPLAY,
        fontSize: "30px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      card.add(nameTxt);
      const descTxt = this.add.text(0, 62, entry.explanation, {
        fontFamily: FONT_BODY,
        fontSize: "18px",
        color: "#5c3a21",
        fontStyle: "bold",
        align: "center",
        wordWrap: { width: cardW - 56 }
      }).setOrigin(0.5);
      card.add(descTxt);
      let dismissed = false;
      const gotItBtn = createPillButton(this, {
        x: 0,
        y: cardH / 2 - 42,
        width: 190,
        height: 52,
        label: "Got It!",
        fillColor: COLORS.greenBtn,
        shadowColor: COLORS.greenBtnDark,
        fontSize: 24,
        onClick: () => {
          if (dismissed) return;
          dismissed = true;
          if (!this.pendingCompletionAfterCard) {
            this.phase = "playing";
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
            ease: "Sine.In",
            onComplete: () => {
              root.destroy(true);
              this.eduCardModal = null;
              if (this.pendingCompletionAfterCard) {
                this.pendingCompletionAfterCard = false;
                this.triggerMissionCompletion();
              }
            }
          });
        }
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
        ease: "Back.Out"
      });
    }
    // =========================================================================
    // STORY INTRODUCTION OVERLAY (BUNNY GROCER + EXPLORER MASCOT)
    // =========================================================================
    createStoryIntro() {
      this.introActive = true;
      this.introStep = 0;
      this.phase = "intro";
      this.mascot.setVisible(false);
      this.basketContainer.setVisible(false);
      const { width, height } = this.scale;
      this.introBackdrop = this.add.rectangle(width / 2, height / 2, width, height, 3877917, 0.44).setDepth(300).setInteractive();
      this.introMascot = new MascotCharacter(this, 0, 0, 310);
      this.introMascot.setMood("happy");
      this.introGrocer = this.add.image(0, 0, "grocer_bunny_happy").setOrigin(0.5, 1).setDepth(310);
      this.introBubbleGroup = this.add.container(0, 0).setDepth(320);
      this.introBubbleBg = this.add.graphics();
      this.introSpeakerBg = this.add.graphics();
      this.introSpeakerText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "20px",
        color: "#ffffff",
        stroke: "#2f1d0e",
        strokeThickness: 2
      }).setOrigin(0.5);
      this.introDialogText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "23px",
        color: "#5c3a21",
        fontStyle: "bold",
        align: "center",
        wordWrap: { width: 500 }
      }).setOrigin(0.5);
      this.introBubbleGroup.add([
        this.introBubbleBg,
        this.introSpeakerBg,
        this.introSpeakerText,
        this.introDialogText
      ]);
      this.renderIntroStep();
    }
    renderIntroStep() {
      if (!this.introBubbleGroup) return;
      const isStep1 = this.introStep === 0;
      const speakerName = isStep1 ? "Clover the Grocer" : "Your Guide";
      const speakerColor = isStep1 ? COLORS.greenBtn : COLORS.orangeBtn;
      const message = isStep1 ? "Oh, hello! I'm preparing groceries for our neighborhood picnic. Could you help me collect everything on my shopping list?" : "Let's help! We'll find each item and put it in our shopping basket.";
      const btnLabel = isStep1 ? "Next \u2192" : "Start Shopping!";
      const cardW = 580;
      const cardH = 230;
      this.introBubbleBg.clear();
      this.introBubbleBg.fillStyle(4665114, 0.22);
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
        16777215,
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
            this.introMascot?.setMood("excited");
            this.renderIntroStep();
          } else {
            this.finishStoryIntro();
          }
        }
      });
      this.introActionBtn = btn;
      this.introBubbleGroup.add(btn);
      this.introGrocer?.setAlpha(isStep1 ? 1 : 0.85);
      this.introMascot?.container.setAlpha(isStep1 ? 0.85 : 1);
    }
    finishStoryIntro() {
      if (!this.introActive) return;
      this.introActive = false;
      const targets = [];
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
          ease: "Sine.Out",
          onComplete: () => {
            backdropRef?.destroy();
            bubbleRef?.destroy(true);
            grocerRef?.destroy();
            mascotRef?.container.destroy(true);
          }
        });
      }
      this.phase = "playing";
      this.mascot.setVisible(true);
      this.basketContainer.setVisible(true);
      this.mascot.setMood("happy");
      this.setMascotSpeech("Find the items on your shopping list and drag them into the basket.");
      this.resetIdleHintTimer();
      this.syncState();
    }
    // =========================================================================
    // PAUSE MODAL
    // =========================================================================
    openPauseModal() {
      if (this.pauseModal) return;
      this.phase = "paused";
      this.speechBubble.setPaused(true);
      this.syncState();
      const { width, height } = this.scale;
      const root = this.add.container(0, 0).setDepth(280);
      this.pauseModal = root;
      const backdrop = this.add.rectangle(width / 2, height / 2, width, height, 2968162, 0.48).setInteractive();
      root.add(backdrop);
      const cardW = Math.min(400, width - 36);
      const cardH = Math.min(370, height - 48);
      const card = this.add.container(width / 2, height / 2);
      root.add(card);
      const g = this.add.graphics();
      g.fillStyle(4665114, 0.25);
      g.fillRoundedRect(-cardW / 2 + 4, -cardH / 2 + 8, cardW, cardH, 28);
      drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 28, COLORS.creamPanel, COLORS.creamBorder, 5);
      card.add(g);
      const title = this.add.text(0, -cardH / 2 + 44, "Game Paused", {
        fontFamily: FONT_DISPLAY,
        fontSize: "34px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      card.add(title);
      const closePause = () => {
        root.destroy(true);
        this.pauseModal = null;
        this.phase = "playing";
        this.speechBubble.setPaused(false);
        this.syncState();
      };
      const resumeBtn = createPillButton(this, {
        x: 0,
        y: -52,
        width: 220,
        height: 52,
        label: "Resume",
        fillColor: COLORS.greenBtn,
        shadowColor: COLORS.greenBtnDark,
        fontSize: 24,
        onClick: closePause
      });
      const settingsBtn = createPillButton(this, {
        x: 0,
        y: 14,
        width: 220,
        height: 50,
        label: "Sound Settings",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 21,
        onClick: () => {
          if (this.settingsModal) return;
          this.settingsModal = createSettingsModal(this, () => {
            this.settingsModal = null;
          });
        }
      });
      const restartBtn = createPillButton(this, {
        x: 0,
        y: 78,
        width: 220,
        height: 50,
        label: "Restart Mission",
        fillColor: COLORS.orangeBtn,
        shadowColor: COLORS.orangeBtnDark,
        fontSize: 21,
        onClick: () => {
          root.destroy(true);
          this.pauseModal = null;
          this.scene.restart();
        }
      });
      const townBtn = createPillButton(this, {
        x: 0,
        y: 140,
        width: 220,
        height: 48,
        label: "Town Map",
        fillColor: COLORS.pinkAccent,
        shadowColor: 13716328,
        fontSize: 20,
        onClick: () => {
          root.destroy(true);
          this.pauseModal = null;
          transitionToScene(this, "TownMapScene");
        }
      });
      card.add([resumeBtn, settingsBtn, restartBtn, townBtn]);
      card.setScale(0.85);
      this.tweens.add({
        targets: card,
        scaleX: 1,
        scaleY: 1,
        duration: 180,
        ease: "Back.Out"
      });
    }
    // =========================================================================
    // MISSION COMPLETION SEQUENCE
    // =========================================================================
    triggerMissionCompletion() {
      if (this._transitioning) return;
      this.phase = "celebrating";
      this._transitioning = true;
      this.syncState();
      this.mascot.setMood("celebrating", { loop: true });
      this.setMascotSpeech("Amazing work! We completed our mission!", { autoHideMs: null });
      audioManager.playComplete();
      const { width, height } = this.scale;
      const colors = [16740493, 4113517, 5089520, 16764723, 16754491];
      for (let i = 0; i < 24; i++) {
        const piece = this.add.rectangle(
          import_phaser8.default.Math.Between(width * 0.25, width * 0.85),
          import_phaser8.default.Math.Between(height * 0.15, height * 0.45),
          12,
          8,
          colors[i % colors.length]
        ).setDepth(220);
        this.tweens.add({
          targets: piece,
          y: piece.y + import_phaser8.default.Math.Between(120, 260),
          x: piece.x + import_phaser8.default.Math.Between(-80, 80),
          angle: import_phaser8.default.Math.Between(-240, 240),
          alpha: 0,
          duration: 950,
          ease: "Quad.Out",
          onComplete: () => piece.destroy()
        });
      }
      const stars = computeStars(this.mistakes);
      const completedList = SHOPPING_LIST_ITEMS.map((item) => ({
        productId: item.productId,
        name: item.name,
        iconTextureKey: item.iconTextureKey,
        collectedQty: this.collectedCounts[item.productId] ?? item.requiredQty,
        requiredQty: item.requiredQty
      }));
      const payload = {
        mistakes: this.mistakes,
        stars,
        totalUnitsCollected: this.totalUnitsCollected,
        completedList
      };
      this.time.delayedCall(1050, () => {
        this._transitioning = false;
        transitionToScene(this, "CompletionScene", payload);
      });
    }
    // =========================================================================
    // MASCOT COMIC SPEECH BUBBLE & GENTLE IDLE HINTS
    // =========================================================================
    setMascotSpeech(msg, options) {
      this.speechBubble.show(msg, options);
    }
    resetIdleHintTimer() {
      if (this.idleHintTimer) {
        this.idleHintTimer.remove(false);
        this.idleHintTimer = null;
      }
      this.idleHintTimer = this.time.delayedCall(14e3, () => {
        if (this.phase !== "playing") return;
        const nextNeeded = SHOPPING_LIST_ITEMS.find(
          (item) => (this.collectedCounts[item.productId] ?? 0) < item.requiredQty
        );
        if (nextNeeded) {
          this.mascot.setMood("thinking", { revertAfterMs: 3200 });
          this.setMascotSpeech(
            `Hint: Look on the shelves for ${nextNeeded.name.toLowerCase()} and drag it into the basket!`
          );
        }
      });
    }
    // =========================================================================
    // RESPONSIVE LANDSCAPE LAYOUT
    // =========================================================================
    layout() {
      const { width, height } = this.scale;
      fitCoverBackground(this.bgImage, width, height);
      const navH = 60;
      this.topBarBg.clear();
      this.topBarBg.fillStyle(4665114, 0.12);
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
      this.listPanelBg.fillStyle(4665114, 0.16);
      this.listPanelBg.fillRoundedRect(3, 5, panelW, panelH, 22);
      drawRoundedBox(this.listPanelBg, 0, 0, panelW, panelH, 22, COLORS.creamPanel, COLORS.creamBorder, 4);
      this.listTitleText.setPosition(panelW / 2, 22);
      this.listTitleText.setScale(Math.min(1, panelW / 236));
      const needsScroll = rowsTotalH > panelH - 54;
      const innerViewportH = needsScroll ? panelH - 68 : panelH - 50;
      this.listMaxScrollY = needsScroll ? Math.max(0, rowsTotalH - innerViewportH) : 0;
      this.listScrollY = import_phaser8.default.Math.Clamp(this.listScrollY, 0, this.listMaxScrollY);
      this.listRowsContainer.setPosition(panelW / 2, 46 - this.listScrollY);
      this.listRowsContainer.setScale(rowScale);
      this.listMaskGraphics.clear();
      this.listMaskGraphics.fillStyle(16777215, 1);
      this.listMaskGraphics.fillRect(listX + 6, listY + 42, panelW - 12, innerViewportH + 2);
      this.listScrollHint.setVisible(needsScroll && this.listMaxScrollY > 2);
      this.listScrollHint.setPosition(panelW / 2, panelH - 11);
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
      const signOffsetsY = [148, 285, 397];
      const signScale = Math.max(0.68, Math.min(1, shelfScaleY / 1.02));
      for (const sign of this.sectionSigns) {
        const rackX = sign.rackIndex === 0 ? leftRackX : rightRackX;
        const sy = shelfSpriteY + (signOffsetsY[sign.tierIndex] - 256) * shelfScaleY;
        sign.container.setPosition(rackX, sy);
        sign.container.setScale(signScale);
      }
      const baseItemVisualH = Math.min(68 * shelfScaleX, 54 * shelfScaleY);
      for (const node of this.shelfNodes) {
        const rackX = node.def.rackIndex === 0 ? leftRackX : rightRackX;
        const tierYTex = SHELF_TIER_Y[node.def.tierIndex] + (node.def.slotYOffset ?? 0);
        const worldX = rackX + (node.def.slotXNorm - 256) * shelfScaleX;
        const worldY = shelfSpriteY + (tierYTex - 256) * shelfScaleY;
        node.homeX = worldX;
        node.homeY = worldY;
        const mult = node.def.visualScaleMult ?? 1;
        const itemScale = baseItemVisualH * mult / node.def.bodyHeightPx;
        node.baseScale = itemScale;
        if (!node.collected && !node.isDragging) {
          node.container.setPosition(worldX, worldY);
          node.sprite.setScale(itemScale);
        }
      }
      const hx = Math.max(66, width * 0.065);
      const hy = height - 6;
      this.mascot.setLayout(hx, hy, helperH);
      const basketH = Math.min(height * 0.21, 142);
      const basketScale = basketH / 256;
      this.basketSprite.setScale(basketScale);
      this.basketIconsContainer.setPosition(0, -basketH * 0.5);
      const basketX = width - Math.max(98, width * 0.095);
      this.basketContainer.setPosition(basketX, height - 26);
      this.speechBubble.setAvoidRects({
        listRight: listX + panelW,
        listBottom: listY + panelH,
        shelfLeft: leftRackX - rackW / 2,
        shelfBottom: rackBottomY,
        basketLeft: basketX - Math.max(90, basketH * 0.7)
      });
      this.speechBubble.syncToMascot(true);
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
            ease: "Sine.InOut"
          });
        }
      }
      updateGameState({
        player: { x: Math.round(hx), y: Math.round(hy) }
      });
    }
    update() {
      this.speechBubble?.syncToMascot();
    }
    syncState() {
      const completedEntries = this.getCompletedListCount();
      const collectedList = [];
      for (const item of SHOPPING_LIST_ITEMS) {
        const qty = this.collectedCounts[item.productId] ?? 0;
        if (qty > 0) {
          collectedList.push(`${item.productId}:${qty}/${item.requiredQty}`);
        }
      }
      updateGameState({
        screen: "playing",
        sceneName: "GroceryStore",
        score: this.totalUnitsCollected,
        stars: this.phase === "celebrating" ? computeStars(this.mistakes) : 0,
        progress: `${completedEntries}/${SHOPPING_LIST_ITEMS.length}`,
        collected: collectedList,
        mistakes: this.mistakes,
        phase: this.phase
      });
    }
  };

  // src/scenes/RestaurantScene.ts
  var import_phaser10 = __toESM(require_phaser_global());

  // src/data/restaurantData.ts
  var RESTAURANT_INTRO_LINES = [
    {
      speaker: "bruno",
      text: "Hello, little friend! Welcome to my restaurant!",
      buttonLabel: "Next \u2192",
      brunoMood: "happy",
      pipMood: "happy"
    },
    {
      speaker: "pip",
      text: "Wow! Everything smells delicious!",
      buttonLabel: "Next \u2192",
      brunoMood: "idle",
      pipMood: "excited"
    },
    {
      speaker: "bruno",
      text: "A hungry customer is waiting for their food. Can you help me prepare their order?",
      buttonLabel: "Next \u2192",
      brunoMood: "talking",
      pipMood: "happy"
    },
    {
      speaker: "pip",
      text: "Of course! Let's help Chef Bruno!",
      buttonLabel: "Next \u2192",
      brunoMood: "excited",
      pipMood: "encouraging"
    },
    {
      speaker: "bruno",
      text: "Here is the customer's order. We need to find all the correct food and drinks.",
      buttonLabel: "Next \u2192",
      brunoMood: "talking",
      pipMood: "happy"
    },
    {
      speaker: "pip",
      text: "Look at the order list. Find the correct items and drag them onto the serving tray!",
      buttonLabel: "Let's Go!",
      brunoMood: "happy",
      pipMood: "excited"
    }
  ];
  var RESTAURANT_ORDER_ITEMS = [
    {
      productId: "sandwich",
      name: "Sandwich",
      iconTextureKey: "item_sandwich",
      requiredQty: 2,
      category: "Main Food",
      explanation: "A sandwich is made with bread and fillings such as cheese, vegetables, or meat.",
      foundMessage: "Great job! That's on the order!"
    },
    {
      productId: "burger",
      name: "Burger",
      iconTextureKey: "item_burger",
      requiredQty: 1,
      category: "Main Food",
      explanation: "A burger usually has a round bun with a filling inside.",
      foundMessage: "Well done! You found the correct food!"
    },
    {
      productId: "salad",
      name: "Salad",
      iconTextureKey: "item_salad",
      requiredQty: 1,
      category: "Main Food",
      explanation: "A salad can contain different vegetables and fruits.",
      foundMessage: "Great job! That's on the order!"
    },
    {
      productId: "fries",
      name: "French Fries",
      iconTextureKey: "item_fries",
      requiredQty: 1,
      category: "Side Dish",
      explanation: "French fries are made from potatoes.",
      foundMessage: "Well done! You found the correct food!"
    },
    {
      productId: "orange_juice",
      name: "Orange Juice",
      iconTextureKey: "item_juice",
      requiredQty: 2,
      category: "Drink",
      explanation: "Orange juice is a drink made from oranges.",
      foundMessage: "You're doing an amazing job!"
    },
    {
      productId: "cupcake",
      name: "Cupcake",
      iconTextureKey: "item_cupcake",
      requiredQty: 1,
      category: "Dessert",
      explanation: "A cupcake is a small cake often served as a dessert.",
      foundMessage: "Fantastic! Our order is almost ready!"
    }
  ];
  var RESTAURANT_SECTION_LABELS = [
    { rackIndex: 0, tierIndex: 0, label: "MAIN FOOD" },
    { rackIndex: 1, tierIndex: 0, label: "DRINKS" },
    { rackIndex: 1, tierIndex: 2, label: "DESSERTS" }
  ];
  var RESTAURANT_DISPLAY_ITEMS = [
    // LEFT RACK (rackIndex: 0) — MAIN FOOD
    // Tier 0: 3 draggable Sandwiches (required: 2; 3rd allows testing excess-quantity rejection)
    {
      instanceId: "sandwich_1",
      productId: "sandwich",
      name: "Sandwich",
      textureKey: "item_sandwich",
      rackIndex: 0,
      tierIndex: 0,
      slotXNorm: 142,
      bodyHeightPx: 228,
      texHeight: 256,
      visualScaleMult: 0.94,
      isTarget: true
    },
    {
      instanceId: "sandwich_2",
      productId: "sandwich",
      name: "Sandwich",
      textureKey: "item_sandwich",
      rackIndex: 0,
      tierIndex: 0,
      slotXNorm: 256,
      bodyHeightPx: 228,
      texHeight: 256,
      visualScaleMult: 0.94,
      isTarget: true
    },
    {
      instanceId: "sandwich_3",
      productId: "sandwich",
      name: "Sandwich",
      textureKey: "item_sandwich",
      rackIndex: 0,
      tierIndex: 0,
      slotXNorm: 370,
      bodyHeightPx: 228,
      texHeight: 256,
      visualScaleMult: 0.94,
      isTarget: true
    },
    // Tier 1: Burger, Salad, French Fries
    {
      instanceId: "burger_1",
      productId: "burger",
      name: "Burger",
      textureKey: "item_burger",
      rackIndex: 0,
      tierIndex: 1,
      slotXNorm: 142,
      bodyHeightPx: 224,
      texHeight: 256,
      visualScaleMult: 0.92,
      isTarget: true
    },
    {
      instanceId: "salad_1",
      productId: "salad",
      name: "Salad",
      textureKey: "item_salad",
      rackIndex: 0,
      tierIndex: 1,
      slotXNorm: 256,
      bodyHeightPx: 206,
      texHeight: 256,
      visualScaleMult: 0.88,
      isTarget: true
    },
    {
      instanceId: "fries_1",
      productId: "fries",
      name: "French Fries",
      textureKey: "item_fries",
      rackIndex: 0,
      tierIndex: 1,
      slotXNorm: 370,
      bodyHeightPx: 246,
      texHeight: 256,
      visualScaleMult: 0.96,
      isTarget: true
    },
    // Tier 2: Main Food Distractors (Pizza, Soup)
    {
      instanceId: "pizza_1",
      productId: "pizza",
      name: "Pizza",
      textureKey: "item_pizza",
      rackIndex: 0,
      tierIndex: 2,
      slotXNorm: 185,
      bodyHeightPx: 247,
      texHeight: 256,
      visualScaleMult: 0.94,
      isTarget: false
    },
    {
      instanceId: "soup_1",
      productId: "soup",
      name: "Soup",
      textureKey: "item_soup",
      rackIndex: 0,
      tierIndex: 2,
      slotXNorm: 330,
      bodyHeightPx: 189,
      texHeight: 256,
      visualScaleMult: 0.86,
      isTarget: false
    },
    // RIGHT RACK (rackIndex: 1) — DRINKS (Tiers 0 & 1) and DESSERTS (Tier 2)
    // Tier 0: 3 draggable Orange Juices (required: 2; 3rd allows testing excess-quantity rejection)
    {
      instanceId: "orange_juice_1",
      productId: "orange_juice",
      name: "Orange Juice",
      textureKey: "item_juice",
      rackIndex: 1,
      tierIndex: 0,
      slotXNorm: 142,
      bodyHeightPx: 246,
      texHeight: 256,
      visualScaleMult: 0.96,
      isTarget: true
    },
    {
      instanceId: "orange_juice_2",
      productId: "orange_juice",
      name: "Orange Juice",
      textureKey: "item_juice",
      rackIndex: 1,
      tierIndex: 0,
      slotXNorm: 256,
      bodyHeightPx: 246,
      texHeight: 256,
      visualScaleMult: 0.96,
      isTarget: true
    },
    {
      instanceId: "orange_juice_3",
      productId: "orange_juice",
      name: "Orange Juice",
      textureKey: "item_juice",
      rackIndex: 1,
      tierIndex: 0,
      slotXNorm: 370,
      bodyHeightPx: 246,
      texHeight: 256,
      visualScaleMult: 0.96,
      isTarget: true
    },
    // Tier 1: Drinks Distractors (Milk, Water)
    {
      instanceId: "milk_distractor_1",
      productId: "milk_distractor",
      name: "Milk",
      textureKey: "item_milk",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 185,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.96,
      isTarget: false
    },
    {
      instanceId: "water_1",
      productId: "water",
      name: "Water",
      textureKey: "item_water",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 330,
      bodyHeightPx: 246,
      texHeight: 256,
      visualScaleMult: 0.96,
      isTarget: false
    },
    // Tier 2: Desserts (Cupcake target + Ice Cream & Donut distractors)
    {
      instanceId: "cupcake_1",
      productId: "cupcake",
      name: "Cupcake",
      textureKey: "item_cupcake",
      rackIndex: 1,
      tierIndex: 2,
      slotXNorm: 142,
      bodyHeightPx: 219,
      texHeight: 256,
      visualScaleMult: 0.92,
      isTarget: true
    },
    {
      instanceId: "icecream_1",
      productId: "icecream",
      name: "Ice Cream",
      textureKey: "item_icecream",
      rackIndex: 1,
      tierIndex: 2,
      slotXNorm: 256,
      bodyHeightPx: 247,
      texHeight: 256,
      visualScaleMult: 0.96,
      isTarget: false
    },
    {
      instanceId: "donut_1",
      productId: "donut",
      name: "Donut",
      textureKey: "item_donut",
      rackIndex: 1,
      tierIndex: 2,
      slotXNorm: 370,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.86,
      isTarget: false
    }
  ];
  var RESTAURANT_POSITIVE_FEEDBACK = [
    "Great job! That's on the order!",
    "Well done! You found the correct food!",
    "Fantastic! Our order is almost ready!",
    "You're doing an amazing job!"
  ];
  var RESTAURANT_CONTEXTUAL_TIPS = [
    "An order tells us what a customer wants to eat.",
    "Always check how many items the customer needs.",
    "Drinks are served with meals.",
    "Desserts are often enjoyed after a meal.",
    "Checking an order helps us avoid mistakes."
  ];
  var RESTAURANT_ITEM_TEXTURES = [
    "item_sandwich",
    "item_burger",
    "item_salad",
    "item_fries",
    "item_cupcake",
    "item_pizza",
    "item_soup",
    "item_water",
    "item_icecream",
    "item_donut"
  ];

  // src/ui/ChefBrunoHelper.ts
  var import_phaser9 = __toESM(require_phaser_global());
  var CHEF_BRUNO_METRICS = {
    chef_bruno_idle_anim: {
      textureKey: "chef_bruno_idle_anim",
      hatToFootPx: 497
    },
    chef_bruno_celebrate_anim: {
      textureKey: "chef_bruno_celebrate_anim",
      hatToFootPx: 492
    },
    chef_bruno_happy: {
      textureKey: "chef_bruno_happy",
      hatToFootPx: 504
    },
    chef_bruno_talking: {
      textureKey: "chef_bruno_talking",
      hatToFootPx: 503
    },
    chef_bruno_excited: {
      textureKey: "chef_bruno_excited",
      hatToFootPx: 500
    },
    chef_bruno_thankful: {
      textureKey: "chef_bruno_thankful",
      hatToFootPx: 622
    }
  };
  function registerChefBrunoAnimations(scene) {
    const anims = scene.anims;
    if (!anims.exists("chef_bruno_idle")) {
      anims.create({
        key: "chef_bruno_idle",
        frames: anims.generateFrameNumbers("chef_bruno_idle_anim", { start: 0, end: 27 }),
        frameRate: 10,
        repeat: -1
      });
    }
    if (!anims.exists("chef_bruno_celebrate_loop")) {
      anims.create({
        key: "chef_bruno_celebrate_loop",
        frames: anims.generateFrameNumbers("chef_bruno_celebrate_anim", { start: 0, end: 26 }),
        frameRate: 11,
        repeat: -1
      });
    }
    if (!anims.exists("chef_bruno_celebrate_once")) {
      anims.create({
        key: "chef_bruno_celebrate_once",
        frames: anims.generateFrameNumbers("chef_bruno_celebrate_anim", {
          frames: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26]
        }),
        frameRate: 13,
        repeat: 0
      });
    }
  }
  var ChefBrunoCharacter = class {
    constructor(scene, x, y, depth = 30) {
      this.mood = "idle";
      this.targetBodyHeight = 180;
      this.currentTextureKey = "chef_bruno_idle_anim";
      this.revertTimer = null;
      this.reactionTween = null;
      this.poseMotionTween = null;
      this.destroyed = false;
      this.scene = scene;
      registerChefBrunoAnimations(scene);
      this.container = scene.add.container(x, y).setDepth(depth);
      this.sprite = scene.add.sprite(0, 0, "chef_bruno_idle_anim", 0).setOrigin(0.5, 1);
      this.container.add(this.sprite);
      this.sprite.setInteractive({ useHandCursor: true });
      this.sprite.on("pointerdown", () => {
        if (this.destroyed) return;
        this.playTapReaction();
      });
      scene.events.once(import_phaser9.default.Scenes.Events.SHUTDOWN, () => {
        this.cleanup();
      });
      this.setMood("idle");
    }
    setLayout(x, y, targetBodyHeight) {
      this.container.setPosition(x, y);
      this.targetBodyHeight = targetBodyHeight;
      this.applyScale();
    }
    setVisible(visible) {
      this.container.setVisible(visible);
      return this;
    }
    setDepth(depth) {
      this.container.setDepth(depth);
      return this;
    }
    getMood() {
      return this.mood;
    }
    getBodyHeight() {
      return this.targetBodyHeight;
    }
    setMood(mood, options) {
      if (this.destroyed) return;
      this.clearRevertTimer();
      this.stopPoseMotion();
      this.sprite.off(import_phaser9.default.Animations.Events.ANIMATION_COMPLETE);
      this.mood = mood;
      if (mood === "idle") {
        this.currentTextureKey = "chef_bruno_idle_anim";
        this.applyScale();
        this.sprite.play("chef_bruno_idle", true);
        return;
      }
      if (mood === "happy") {
        this.sprite.stop();
        this.currentTextureKey = "chef_bruno_happy";
        this.sprite.setTexture("chef_bruno_happy");
        this.applyScale();
        this.playReactionBounce(1.05, 0.96, 120);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          y: { from: 0, to: -4 },
          duration: 520,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      if (mood === "talking") {
        this.sprite.stop();
        this.currentTextureKey = "chef_bruno_talking";
        this.sprite.setTexture("chef_bruno_talking");
        this.applyScale();
        this.playReactionBounce(1.04, 0.97, 110);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          y: { from: 0, to: -3 },
          angle: { from: -1.5, to: 1.5 },
          duration: 360,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      if (mood === "excited") {
        this.sprite.stop();
        this.currentTextureKey = "chef_bruno_excited";
        this.sprite.setTexture("chef_bruno_excited");
        this.applyScale();
        this.playReactionBounce(1.08, 0.93, 120);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          y: { from: 0, to: -7 },
          duration: 280,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      if (mood === "thankful") {
        this.sprite.stop();
        this.currentTextureKey = "chef_bruno_thankful";
        this.sprite.setTexture("chef_bruno_thankful");
        this.applyScale();
        this.playReactionBounce(1.04, 0.97, 130);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          angle: { from: -2, to: 2 },
          duration: 640,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      this.currentTextureKey = "chef_bruno_celebrate_anim";
      this.applyScale();
      this.playReactionBounce(1.07, 0.94, 120);
      if (options?.loop) {
        this.sprite.play("chef_bruno_celebrate_loop", true);
      } else {
        this.sprite.play("chef_bruno_celebrate_once");
        this.sprite.once(
          import_phaser9.default.Animations.Events.ANIMATION_COMPLETE,
          (anim) => {
            if (!this.destroyed && this.mood === "celebrating" && anim.key === "chef_bruno_celebrate_once") {
              this.setMood("idle");
            }
          }
        );
        this.scheduleRevert(mood, options?.revertAfterMs);
      }
    }
    scheduleRevert(expectedMood, revertAfterMs) {
      if (revertAfterMs && revertAfterMs > 0) {
        this.revertTimer = this.scene.time.delayedCall(revertAfterMs, () => {
          if (!this.destroyed && this.mood === expectedMood) {
            this.setMood("idle");
          }
        });
      }
    }
    stopPoseMotion() {
      if (this.poseMotionTween) {
        this.poseMotionTween.stop();
        this.poseMotionTween = null;
      }
      this.sprite.setPosition(0, 0);
      this.sprite.setAngle(0);
    }
    playTapReaction() {
      if (this.mood === "celebrating" || this.mood === "thankful") {
        this.playReactionBounce(1.07, 0.94, 110);
        return;
      }
      this.setMood("excited", { revertAfterMs: 1100 });
    }
    playReactionBounce(sx, sy, duration) {
      if (this.reactionTween) {
        this.reactionTween.stop();
        this.reactionTween = null;
      }
      this.container.setScale(1, 1);
      this.reactionTween = this.scene.tweens.add({
        targets: this.container,
        scaleX: sx,
        scaleY: sy,
        duration,
        yoyo: true,
        ease: "Sine.Out",
        onComplete: () => {
          if (!this.destroyed) {
            this.container.setScale(1, 1);
          }
          this.reactionTween = null;
        }
      });
    }
    applyScale() {
      const metrics = CHEF_BRUNO_METRICS[this.currentTextureKey] ?? CHEF_BRUNO_METRICS.chef_bruno_idle_anim;
      const scale = this.targetBodyHeight / metrics.hatToFootPx;
      this.sprite.setScale(scale);
    }
    clearRevertTimer() {
      if (this.revertTimer) {
        this.revertTimer.remove(false);
        this.revertTimer = null;
      }
    }
    cleanup() {
      this.destroyed = true;
      this.clearRevertTimer();
      this.stopPoseMotion();
      if (this.reactionTween) {
        this.reactionTween.stop();
        this.reactionTween = null;
      }
      this.sprite.off(import_phaser9.default.Animations.Events.ANIMATION_COMPLETE);
    }
  };

  // src/scenes/RestaurantScene.ts
  var RestaurantScene = class extends import_phaser10.default.Scene {
    constructor() {
      super({ key: "RestaurantScene" });
      this._transitioning = false;
      this.phase = "intro";
      this.pauseModal = null;
      this.settingsModal = null;
      this.eduCardModal = null;
      this.sectionSigns = [];
      this.foodNodes = [];
      // Mission tracking (completely separate from Grocery Store)
      this.collectedCounts = {};
      this.shownEduCards = /* @__PURE__ */ new Set();
      this.totalUnitsCollected = 0;
      this.mistakes = 0;
      this.feedbackIdx = 0;
      this.tipIdx = 0;
      this.pendingCompletionAfterCard = false;
      this.eduCardPending = false;
      this.pendingPostCardSpeech = null;
      this.listRows = [];
      this.listScrollY = 0;
      this.listMaxScrollY = 0;
      this.listPanelW = 240;
      this.listPanelH = 400;
      this.idleHintTimer = null;
      this.trayHovering = false;
      // Story Intro State (3 dialogues = 6 lines, comic bubbles above active speaker)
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
    }
    init() {
      this._transitioning = false;
    }
    preload() {
      const needsLoad = !this.textures.exists("restaurant_interior_bg") || !this.textures.exists("chef_bruno_idle_anim") || !this.textures.exists("serving_tray");
      if (needsLoad) {
        const { width, height } = this.scale;
        this.cameras.main.setBackgroundColor(COLORS.creamPanel);
        this.add.text(width / 2, height / 2, "Entering Restaurant...", {
          fontFamily: FONT_DISPLAY,
          fontSize: "30px",
          color: "#5c3a21"
        }).setOrigin(0.5);
      }
      const qImg = (key, url) => {
        if (!this.textures.exists(key)) {
          this.load.image(key, url);
        }
      };
      const qSheet = (key, url) => {
        if (!this.textures.exists(key)) {
          this.load.spritesheet(key, url, { frameWidth: 512, frameHeight: 512 });
        }
      };
      qImg("restaurant_interior_bg", "assets/backgrounds/restaurant_interior_bg.png");
      qImg("serving_tray", "assets/sprites/serving_tray.png");
      qSheet("chef_bruno_idle_anim", "assets/sprites/chef_bruno_idle_anim_8x4.png");
      qSheet("chef_bruno_celebrate_anim", "assets/sprites/chef_bruno_celebrate_anim_8x4.png");
      const chefPoses = ["chef_bruno_happy", "chef_bruno_talking", "chef_bruno_excited", "chef_bruno_thankful"];
      for (const key of chefPoses) {
        qImg(key, `assets/sprites/${key}.png`);
      }
      for (const texKey of RESTAURANT_ITEM_TEXTURES) {
        qImg(texKey, `assets/sprites/${texKey}.png`);
      }
    }
    create() {
      player.begin("restaurant");
      if (!this.textures.exists("restaurant_interior_bg") || !this.textures.exists("serving_tray") || !this.textures.exists("chef_bruno_idle_anim")) {
        this.cameras.main.setBackgroundColor(COLORS.creamPanel);
        this.scene.start("TownMapScene");
        return;
      }
      this._transitioning = false;
      this.phase = "intro";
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
      this.shownEduCards = /* @__PURE__ */ new Set();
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
      this.bgImage = this.add.image(width / 2, height / 2, "restaurant_interior_bg");
      fitCoverBackground(this.bgImage, width, height);
      this.leftShelf = this.add.image(0, 0, "wooden_shelf").setOrigin(0.5, 0.5).setDepth(10);
      this.rightShelf = this.add.image(0, 0, "wooden_shelf").setOrigin(0.5, 0.5).setDepth(10);
      this.createSectionSigns();
      this.createFoodItems();
      this.createTopNavBar();
      this.createOrderListPanel();
      this.mascot = new MascotCharacter(this, 0, 0, 48);
      this.mascot.setMood("happy");
      this.chefBruno = new ChefBrunoCharacter(this, 0, 0, 47);
      this.chefBruno.setMood("idle");
      this.pipBubble = new MascotSpeechBubble(this, this.mascot, 62);
      this.brunoBubble = new MascotSpeechBubble(this, this.chefBruno, 62);
      this.createServingTray();
      this.bindDragEvents();
      this.createStoryIntro();
      const onResize = () => this.layout();
      this.scale.on("resize", onResize);
      this.events.once(import_phaser10.default.Scenes.Events.SHUTDOWN, () => {
        this.scale.off("resize", onResize);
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
    createTopNavBar() {
      this.topBarBg = this.add.graphics().setDepth(68);
      this.backBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 118,
        height: 44,
        label: "\u2190 Back",
        fillColor: COLORS.orangeBtn,
        shadowColor: COLORS.orangeBtnDark,
        fontSize: 20,
        onClick: () => {
          if (this.phase === "intro" || this.eduCardModal || this.eduCardPending || this.pauseModal || this._transitioning) return;
          transitionToScene(this, "TownMapScene");
        }
      }).setDepth(72);
      this.missionTitleText = this.add.text(0, 0, "Restaurant", {
        fontFamily: FONT_DISPLAY,
        fontSize: "30px",
        color: "#5c3a21"
      }).setOrigin(0.5).setDepth(72);
      this.progressPillContainer = this.add.container(0, 0).setDepth(72);
      this.progressPillBg = this.add.graphics();
      this.progressPillText = this.add.text(0, 0, "Order: 0/6", {
        fontFamily: FONT_DISPLAY,
        fontSize: "20px",
        color: "#ffffff",
        stroke: "#2f1d0e",
        strokeThickness: 2
      }).setOrigin(0.5);
      this.progressPillContainer.add([this.progressPillBg, this.progressPillText]);
      this.redrawProgressPill();
      this.pauseBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 118,
        height: 44,
        label: "Pause",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 20,
        onClick: () => {
          if (this.phase === "intro" || this.eduCardModal || this.eduCardPending || this.pauseModal || this._transitioning) return;
          this.openPauseModal();
        }
      }).setDepth(72);
    }
    redrawProgressPill() {
      const completed = this.getCompletedOrderCount();
      const total = RESTAURANT_ORDER_ITEMS.length;
      this.progressPillText.setText(`Order: ${completed}/${total}`);
      this.progressPillBg.clear();
      const fill = completed >= total ? COLORS.greenBtn : COLORS.orangeBtn;
      drawRoundedBox(this.progressPillBg, -66, -18, 132, 36, 18, fill, 16777215, 3);
    }
    getCompletedOrderCount() {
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
    createOrderListPanel() {
      this.listPanelRoot = this.add.container(0, 0).setDepth(58);
      this.listPanelBg = this.add.graphics();
      this.listPanelRoot.add(this.listPanelBg);
      this.listTitleText = this.add.text(0, 22, "Customer Order", {
        fontFamily: FONT_DISPLAY,
        fontSize: "21px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.listPanelRoot.add(this.listTitleText);
      this.listRowsContainer = this.add.container(0, 0);
      this.listPanelRoot.add(this.listRowsContainer);
      this.listMaskGraphics = this.add.graphics().setVisible(false);
      const mask = this.listMaskGraphics.createGeometryMask();
      this.listRowsContainer.setMask(mask);
      this.listScrollHint = this.add.text(0, 0, "Scroll \u2195", {
        fontFamily: FONT_BODY,
        fontSize: "12px",
        color: "#8a6646",
        fontStyle: "bold"
      }).setOrigin(0.5).setVisible(false);
      this.listPanelRoot.add(this.listScrollHint);
      const rowW = 216;
      const rowH = 50;
      const rowGap = 7;
      RESTAURANT_ORDER_ITEMS.forEach((entry, idx) => {
        const rowY = idx * (rowH + rowGap) + rowH / 2;
        const rowC = this.add.container(0, rowY);
        const bg = this.add.graphics();
        drawRoundedBox(bg, -rowW / 2, -rowH / 2, rowW, rowH, 14, 16776693, 15254653, 2.5);
        const icon = this.add.image(-rowW / 2 + 24, 0, entry.iconTextureKey);
        icon.setScale(34 / 256);
        const nameText = this.add.text(-rowW / 2 + 46, 0, entry.name, {
          fontFamily: FONT_BODY,
          fontSize: "15px",
          color: "#5c3a21",
          fontStyle: "bold"
        }).setOrigin(0, 0.5);
        const qtyText = this.add.text(rowW / 2 - 14, 0, `0/${entry.requiredQty}`, {
          fontFamily: FONT_DISPLAY,
          fontSize: "16px",
          color: "#d97d16"
        }).setOrigin(1, 0.5);
        const checkBadge = this.add.container(rowW / 2 - 18, 0).setVisible(false);
        const cBg = this.add.graphics();
        cBg.fillStyle(COLORS.greenBtn, 1);
        cBg.fillCircle(0, 0, 13);
        cBg.lineStyle(2, 16777215, 1);
        cBg.strokeCircle(0, 0, 13);
        const cTxt = this.add.text(0, 0, "\u2713", {
          fontFamily: FONT_DISPLAY,
          fontSize: "15px",
          color: "#ffffff"
        }).setOrigin(0.5);
        checkBadge.add([cBg, cTxt]);
        rowC.add([bg, icon, nameText, qtyText, checkBadge]);
        this.listRowsContainer.add(rowC);
        this.listRows.push({
          def: entry,
          container: rowC,
          bg,
          nameText,
          qtyText,
          checkBadge
        });
      });
      this.input.on(
        "wheel",
        (pointer, _currentlyOver, _deltaX, deltaY) => {
          if (this.phase !== "playing" || this.listMaxScrollY <= 0) return;
          const left = this.listPanelRoot.x;
          const top = this.listPanelRoot.y;
          if (pointer.x >= left && pointer.x <= left + this.listPanelW && pointer.y >= top && pointer.y <= top + this.listPanelH) {
            this.scrollOrderList(deltaY * 0.45);
          }
        }
      );
    }
    scrollOrderList(deltaY) {
      this.listScrollY = import_phaser10.default.Math.Clamp(this.listScrollY + deltaY, 0, this.listMaxScrollY);
      this.listRowsContainer.setPosition(this.listPanelW / 2, 46 - this.listScrollY);
    }
    updateOrderListRow(productId) {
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
        row.nameText.setColor("#1f6e3a");
        row.qtyText.setPosition(rowW / 2 - 36, 0);
        row.qtyText.setColor("#269b4e");
        row.qtyText.setText(`${collected}/${required}`);
        if (!row.checkBadge.visible) {
          row.checkBadge.setVisible(true);
          row.checkBadge.setScale(0);
          this.tweens.add({
            targets: row.checkBadge,
            scaleX: 1,
            scaleY: 1,
            duration: 240,
            ease: "Back.Out"
          });
        }
      } else {
        drawRoundedBox(row.bg, -rowW / 2, -rowH / 2, rowW, rowH, 14, 16775388, COLORS.orangeBtn, 2.5);
        row.qtyText.setText(`${collected}/${required}`);
        this.tweens.add({
          targets: row.qtyText,
          scaleX: 1.25,
          scaleY: 1.25,
          duration: 120,
          yoyo: true,
          ease: "Back.Out"
        });
      }
    }
    // =========================================================================
    // CATEGORY HEADERS & INTERACTIVE FOOD DISPLAY
    // =========================================================================
    createSectionSigns() {
      for (const s of RESTAURANT_SECTION_LABELS) {
        const c = this.add.container(0, 0).setDepth(15);
        const txt = this.add.text(0, -0.5, s.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: "14px",
          color: "#ffffff",
          stroke: "#632018",
          strokeThickness: 3,
          letterSpacing: 1
        }).setOrigin(0.5);
        const w = Math.max(108, Math.ceil(txt.width) + 32);
        const h = 25;
        const g = this.add.graphics();
        g.fillStyle(2758666, 0.28);
        g.fillRoundedRect(-w / 2 + 1.5, -h / 2 + 2.5, w, h, 11);
        drawRoundedBox(g, -w / 2, -h / 2, w, h, 11, 13126449, 16774876, 2.4);
        g.fillStyle(15234136, 0.48);
        g.fillRoundedRect(-w / 2 + 8, -h / 2 + 3, w - 16, 4, 2);
        g.fillStyle(16770713, 0.92);
        g.fillCircle(-w / 2 + 8, 0, 2);
        g.fillCircle(w / 2 - 8, 0, 2);
        c.add([g, txt]);
        this.sectionSigns.push({
          rackIndex: s.rackIndex,
          tierIndex: s.tierIndex,
          container: c
        });
      }
    }
    createFoodItems() {
      for (const def of RESTAURANT_DISPLAY_ITEMS) {
        const container = this.add.container(0, 0).setDepth(22);
        const glowRing = this.add.circle(0, -32, 38, COLORS.goldGlow, 0);
        container.add(glowRing);
        const sprite = this.add.image(0, 0, def.textureKey).setOrigin(0.5, 1);
        container.add(sprite);
        const hitW = 86;
        const hitH = 92;
        container.setInteractive(
          new import_phaser10.default.Geom.Rectangle(-hitW / 2, -hitH + 10, hitW, hitH),
          import_phaser10.default.Geom.Rectangle.Contains
        );
        if (container.input) {
          container.input.cursor = "grab";
        }
        this.input.setDraggable(container);
        const node = {
          def,
          container,
          sprite,
          glowRing,
          homeX: 0,
          homeY: 0,
          baseScale: 0.35,
          collected: false,
          isDragging: false
        };
        container.setData("foodNode", node);
        container.on("pointerover", () => {
          if (node.collected || node.isDragging || this.phase !== "playing") return;
          glowRing.setFillStyle(COLORS.goldGlow, 0.55);
          this.tweens.add({
            targets: sprite,
            scaleX: node.baseScale * 1.12,
            scaleY: node.baseScale * 1.12,
            duration: 100,
            ease: "Back.Out"
          });
        });
        container.on("pointerout", () => {
          if (node.isDragging) return;
          glowRing.setFillStyle(COLORS.goldGlow, 0);
          this.tweens.add({
            targets: sprite,
            scaleX: node.baseScale,
            scaleY: node.baseScale,
            duration: 100,
            ease: "Sine.Out"
          });
        });
        this.foodNodes.push(node);
      }
    }
    // =========================================================================
    // BOTTOM-RIGHT — SERVING TRAY DROP TARGET
    // =========================================================================
    createServingTray() {
      this.trayContainer = this.add.container(0, 0).setDepth(44);
      this.trayDropRing = this.add.graphics();
      this.redrawTrayDropRing(false, false);
      this.traySprite = this.add.image(0, 0, "serving_tray").setOrigin(0.5, 1);
      this.trayIconsContainer = this.add.container(0, -44);
      const trayLabelBg = this.add.graphics();
      drawRoundedBox(trayLabelBg, -78, -15, 156, 30, 15, COLORS.creamPanel, COLORS.creamBorder, 3);
      const trayLabel = this.add.text(0, 0, "Serving Tray", {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.trayBadge = this.add.container(0, 12);
      this.trayBadge.add([trayLabelBg, trayLabel]);
      this.trayContainer.add([
        this.trayDropRing,
        this.traySprite,
        this.trayIconsContainer,
        this.trayBadge
      ]);
    }
    redrawTrayDropRing(dragging, hovered) {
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
    isInsideTrayDropZone(x, y) {
      const tx = this.trayContainer.x;
      const ty = this.trayContainer.y - 46;
      const nx = (x - tx) / 132;
      const ny = (y - ty) / 96;
      return nx * nx + ny * ny <= 1;
    }
    // =========================================================================
    // DRAG-AND-DROP MECHANICS
    // =========================================================================
    bindDragEvents() {
      this.input.on(
        "dragstart",
        (_pointer, gameObject) => {
          if (this.phase !== "playing" || this.eduCardPending || this.eduCardModal || this.pauseModal) return;
          const container = gameObject;
          const node = container.getData("foodNode");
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
            ease: "Back.Out"
          });
          this.trayHovering = false;
          this.redrawTrayDropRing(true, false);
          if (this.mascot.getMood() === "happy") {
            this.mascot.setMood("thinking");
          }
        }
      );
      this.input.on(
        "drag",
        (_pointer, gameObject, dragX, dragY) => {
          if (this.phase !== "playing") return;
          const container = gameObject;
          const node = container.getData("foodNode");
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
              ease: "Back.Out"
            });
          }
        }
      );
      this.input.on(
        "dragend",
        (_pointer, gameObject) => {
          const container = gameObject;
          const node = container.getData("foodNode");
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
            ease: "Sine.Out"
          });
          const droppedOnTray = this.phase === "playing" && this.isInsideTrayDropZone(container.x, container.y - 20);
          if (!droppedOnTray) {
            this.returnNodeToShelf(node);
            if (this.mascot.getMood() === "thinking") {
              this.mascot.setMood("happy");
            }
            const movedDist = Math.hypot(container.x - node.homeX, container.y - node.homeY);
            if (movedDist < 22 && this.totalUnitsCollected === 0) {
              this.speakAs("pip", "Drag items from the display onto the Serving Tray!");
            }
            return;
          }
          this.handleTrayDrop(node);
        }
      );
    }
    handleTrayDrop(node) {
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
    handleCorrectDrop(node, entry) {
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
        ease: "Back.In",
        onComplete: () => {
          node.container.setVisible(false);
          this.addIconToTray(node.def.textureKey);
          this.playTraySuccessFeedback(targetX, targetY);
        }
      });
      const positiveMsg = RESTAURANT_POSITIVE_FEEDBACK[this.feedbackIdx % RESTAURANT_POSITIVE_FEEDBACK.length];
      this.feedbackIdx += 1;
      this.mascot.setMood("excited", { revertAfterMs: 2400 });
      this.chefBruno.setMood("excited", { revertAfterMs: 2200 });
      const shouldShowEduCard = !this.shownEduCards.has(entry.productId);
      if (shouldShowEduCard) {
        this.shownEduCards.add(entry.productId);
        this.pendingCompletionAfterCard = allCompleted;
        this.eduCardPending = true;
        this.hideAllBubbles(true);
        if (!allCompleted) {
          if (this.shownEduCards.size % 2 === 0 && this.tipIdx < RESTAURANT_CONTEXTUAL_TIPS.length) {
            this.pendingPostCardSpeech = {
              speaker: "bruno",
              msg: RESTAURANT_CONTEXTUAL_TIPS[this.tipIdx++]
            };
          } else {
            this.pendingPostCardSpeech = {
              speaker: "pip",
              msg: positiveMsg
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
        this.speakAs("pip", positiveMsg);
        this.resetIdleHintTimer();
      }
    }
    handleIncorrectDrop(node) {
      this.returnNodeToShelf(node);
      this.mistakes += 1;
      this.syncState();
      this.cameras.main.shake(170, 45e-4);
      audioManager.playWrong();
      this.mascot.setMood("confused", { revertAfterMs: 3600 });
      this.speakAs("pip", "Oops! That's not on our customer's order. Try again!");
      this.resetIdleHintTimer();
    }
    handleExcessDrop(node) {
      this.returnNodeToShelf(node);
      this.cameras.main.shake(130, 3e-3);
      audioManager.playWrong();
      this.mascot.setMood("encouraging", { revertAfterMs: 3e3 });
      this.speakAs("pip", "We already have enough of that one!");
      this.resetIdleHintTimer();
    }
    returnNodeToShelf(node) {
      this.tweens.add({
        targets: node.container,
        x: node.homeX,
        y: node.homeY,
        duration: 320,
        ease: "Back.Out",
        onComplete: () => {
          node.container.setDepth(22);
        }
      });
      this.tweens.add({
        targets: node.sprite,
        scaleX: node.baseScale,
        scaleY: node.baseScale,
        angle: 0,
        duration: 240,
        ease: "Sine.Out"
      });
    }
    addIconToTray(textureKey) {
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
        ease: "Back.Out"
      });
    }
    playTraySuccessFeedback(targetX, targetY) {
      this.tweens.add({
        targets: this.trayContainer,
        scaleX: 1.1,
        scaleY: 0.92,
        duration: 110,
        yoyo: true,
        ease: "Sine.Out"
      });
      for (let i = 0; i < 6; i++) {
        const angle = Math.PI * 2 * i / 6;
        const star = this.add.image(targetX, targetY - 12, "gold_star").setScale(0.1).setDepth(160);
        this.tweens.add({
          targets: star,
          x: targetX + Math.cos(angle) * 52,
          y: targetY - 12 + Math.sin(angle) * 38,
          alpha: 0,
          scale: 0.03,
          duration: 420,
          ease: "Quad.Out",
          onComplete: () => star.destroy()
        });
      }
    }
    // =========================================================================
    // EDUCATIONAL INFORMATION CARD (REUSED DESIGN LANGUAGE)
    // =========================================================================
    showEducationalCard(entry) {
      if (this.eduCardModal) {
        this.eduCardModal.destroy(true);
        this.eduCardModal = null;
      }
      this.phase = "edu_card";
      this.pipBubble.setPaused(true);
      this.brunoBubble.setPaused(true);
      this.syncState();
      const { width, height } = this.scale;
      const root = this.add.container(0, 0).setDepth(250);
      this.eduCardModal = root;
      const backdrop = this.add.rectangle(width / 2, height / 2, width, height, 2968162, 0.42).setInteractive();
      root.add(backdrop);
      const cardW = Math.min(480, width - 36);
      const cardH = Math.min(350, height - 48);
      const card = this.add.container(width / 2, height / 2);
      root.add(card);
      const g = this.add.graphics();
      g.fillStyle(4665114, 0.24);
      g.fillRoundedRect(-cardW / 2 + 5, -cardH / 2 + 8, cardW, cardH, 30);
      drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 30, COLORS.creamPanel, COLORS.creamBorder, 5);
      card.add(g);
      const catBg = this.add.graphics();
      const catW = Math.max(150, entry.category.length * 11 + 34);
      drawRoundedBox(catBg, -catW / 2, -cardH / 2 + 18, catW, 32, 16, COLORS.mintBadge, COLORS.greenBtn, 2.5);
      const catText = this.add.text(0, -cardH / 2 + 34, entry.category, {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#1f6e3a"
      }).setOrigin(0.5);
      card.add([catBg, catText]);
      const medallion = this.add.graphics();
      medallion.fillStyle(16773577, 1);
      medallion.fillCircle(0, -56, 48);
      medallion.lineStyle(3, COLORS.creamBorder, 1);
      medallion.strokeCircle(0, -56, 48);
      const itemIcon = this.add.image(0, -56, entry.iconTextureKey);
      itemIcon.setScale(74 / 256);
      card.add([medallion, itemIcon]);
      const nameTxt = this.add.text(0, 12, entry.name, {
        fontFamily: FONT_DISPLAY,
        fontSize: "30px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      card.add(nameTxt);
      const descTxt = this.add.text(0, 62, entry.explanation, {
        fontFamily: FONT_BODY,
        fontSize: "18px",
        color: "#5c3a21",
        fontStyle: "bold",
        align: "center",
        wordWrap: { width: cardW - 56 }
      }).setOrigin(0.5);
      card.add(descTxt);
      let dismissed = false;
      const gotItBtn = createPillButton(this, {
        x: 0,
        y: cardH / 2 - 42,
        width: 190,
        height: 52,
        label: "Got It!",
        fillColor: COLORS.greenBtn,
        shadowColor: COLORS.greenBtnDark,
        fontSize: 24,
        onClick: () => {
          if (dismissed) return;
          dismissed = true;
          if (!this.pendingCompletionAfterCard) {
            this.phase = "playing";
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
            ease: "Sine.In",
            onComplete: () => {
              root.destroy(true);
              this.eduCardModal = null;
              if (this.pendingCompletionAfterCard) {
                this.pendingCompletionAfterCard = false;
                this.triggerMissionCompletion();
              } else if (this.pendingPostCardSpeech) {
                const queued = this.pendingPostCardSpeech;
                this.pendingPostCardSpeech = null;
                if (queued.speaker === "bruno") {
                  this.chefBruno.setMood("talking", { revertAfterMs: 3600 });
                }
                this.speakAs(queued.speaker, queued.msg);
              }
            }
          });
        }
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
        ease: "Back.Out"
      });
    }
    // =========================================================================
    // INTERACTIVE 3-DIALOGUE STORY INTRODUCTION (CHEF BRUNO & PIP)
    // =========================================================================
    createStoryIntro() {
      this.introActive = true;
      this.introIndex = 0;
      this.introLockUntil = 0;
      this.phase = "intro";
      this.mascot.setVisible(false);
      this.chefBruno.setVisible(false);
      this.trayContainer.setVisible(false);
      const { width, height } = this.scale;
      this.introBackdrop = this.add.rectangle(width / 2, height / 2, width, height, 3877917, 0.44).setDepth(300).setInteractive();
      this.introMascot = new MascotCharacter(this, 0, 0, 310);
      this.introChef = new ChefBrunoCharacter(this, 0, 0, 310);
      this.introPipBubble = new MascotSpeechBubble(this, this.introMascot, 325);
      this.introBrunoBubble = new MascotSpeechBubble(this, this.introChef, 325);
      this.introControlsGroup = this.add.container(0, 0).setDepth(335);
      this.introStepDots = [];
      const totalSteps = RESTAURANT_INTRO_LINES.length;
      for (let i = 0; i < totalSteps; i++) {
        const dotX = (i - (totalSteps - 1) / 2) * 18;
        const dot = this.add.circle(dotX, -42, 5, 16775399, 0.55).setStrokeStyle(1.5, 6044193, 0.8);
        this.introStepDots.push(dot);
        this.introControlsGroup.add(dot);
      }
      this.layoutIntro();
      this.renderIntroLine();
    }
    renderIntroLine() {
      if (!this.introActive || !this.introControlsGroup) return;
      const line = RESTAURANT_INTRO_LINES[this.introIndex];
      if (!line) {
        this.finishStoryIntro();
        return;
      }
      this.introStepDots.forEach((dot, idx) => {
        dot.setFillStyle(idx === this.introIndex ? COLORS.goldStar : 16775399, idx <= this.introIndex ? 1 : 0.45);
        dot.setScale(idx === this.introIndex ? 1.3 : 1);
      });
      this.introChef?.setMood(line.brunoMood);
      this.introMascot?.setMood(line.pipMood);
      if (line.speaker === "bruno") {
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
        }
      });
      this.introActionBtn = btn;
      this.introControlsGroup.add(btn);
    }
    layoutIntro() {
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
        allowSideFallback: false
      });
      this.introBrunoBubble?.setAvoidRects({
        minTop: 20,
        maxRight: width - 20,
        maxWidth: Math.min(340, width * 0.44),
        allowSideFallback: false
      });
      this.introPipBubble?.syncToMascot(true);
      this.introBrunoBubble?.syncToMascot(true);
      this.introControlsGroup?.setPosition(width / 2, height - 46);
    }
    finishStoryIntro() {
      if (!this.introActive) return;
      this.introActive = false;
      const targets = [];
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
          ease: "Sine.Out",
          onComplete: () => {
            backdropRef?.destroy();
            mascotRef?.container.destroy(true);
            chefRef?.container.destroy(true);
            pipBubbleRef?.container.destroy(true);
            brunoBubbleRef?.container.destroy(true);
            controlsRef?.destroy(true);
          }
        });
      }
      this.phase = "playing";
      this.mascot.setVisible(true);
      this.chefBruno.setVisible(true);
      this.trayContainer.setVisible(true);
      this.mascot.setMood("happy");
      this.chefBruno.setMood("idle");
      this.speakAs("bruno", "An order tells us what a customer wants to eat.");
      this.resetIdleHintTimer();
      this.syncState();
    }
    // =========================================================================
    // PAUSE MODAL
    // =========================================================================
    openPauseModal() {
      if (this.pauseModal) return;
      this.phase = "paused";
      this.pipBubble.setPaused(true);
      this.brunoBubble.setPaused(true);
      this.syncState();
      const { width, height } = this.scale;
      const root = this.add.container(0, 0).setDepth(280);
      this.pauseModal = root;
      const backdrop = this.add.rectangle(width / 2, height / 2, width, height, 2968162, 0.48).setInteractive();
      root.add(backdrop);
      const cardW = Math.min(400, width - 36);
      const cardH = Math.min(370, height - 48);
      const card = this.add.container(width / 2, height / 2);
      root.add(card);
      const g = this.add.graphics();
      g.fillStyle(4665114, 0.25);
      g.fillRoundedRect(-cardW / 2 + 4, -cardH / 2 + 8, cardW, cardH, 28);
      drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 28, COLORS.creamPanel, COLORS.creamBorder, 5);
      card.add(g);
      const title = this.add.text(0, -cardH / 2 + 44, "Game Paused", {
        fontFamily: FONT_DISPLAY,
        fontSize: "34px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      card.add(title);
      const closePause = () => {
        root.destroy(true);
        this.pauseModal = null;
        this.phase = "playing";
        this.pipBubble.setPaused(false);
        this.brunoBubble.setPaused(false);
        this.syncState();
      };
      const resumeBtn = createPillButton(this, {
        x: 0,
        y: -52,
        width: 220,
        height: 52,
        label: "Resume",
        fillColor: COLORS.greenBtn,
        shadowColor: COLORS.greenBtnDark,
        fontSize: 24,
        onClick: closePause
      });
      const settingsBtn = createPillButton(this, {
        x: 0,
        y: 14,
        width: 220,
        height: 50,
        label: "Sound Settings",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 21,
        onClick: () => {
          if (this.settingsModal) return;
          this.settingsModal = createSettingsModal(this, () => {
            this.settingsModal = null;
          });
        }
      });
      const restartBtn = createPillButton(this, {
        x: 0,
        y: 78,
        width: 220,
        height: 50,
        label: "Restart Level",
        fillColor: COLORS.orangeBtn,
        shadowColor: COLORS.orangeBtnDark,
        fontSize: 21,
        onClick: () => {
          root.destroy(true);
          this.pauseModal = null;
          this.scene.restart();
        }
      });
      const townBtn = createPillButton(this, {
        x: 0,
        y: 140,
        width: 220,
        height: 48,
        label: "Return to Town Map",
        fillColor: COLORS.pinkAccent,
        shadowColor: 13716328,
        fontSize: 18,
        onClick: () => {
          root.destroy(true);
          this.pauseModal = null;
          transitionToScene(this, "TownMapScene");
        }
      });
      card.add([resumeBtn, settingsBtn, restartBtn, townBtn]);
      card.setScale(0.85);
      this.tweens.add({
        targets: card,
        scaleX: 1,
        scaleY: 1,
        duration: 180,
        ease: "Back.Out"
      });
    }
    // =========================================================================
    // MISSION COMPLETION SEQUENCE
    // =========================================================================
    triggerMissionCompletion() {
      if (this._transitioning) return;
      this.phase = "celebrating";
      this._transitioning = true;
      this.syncState();
      audioManager.playComplete();
      const { width, height } = this.scale;
      const colors = [16740493, 4113517, 5089520, 16764723, 16754491];
      for (let i = 0; i < 28; i++) {
        const piece = this.add.rectangle(
          import_phaser10.default.Math.Between(width * 0.22, width * 0.86),
          import_phaser10.default.Math.Between(height * 0.14, height * 0.45),
          12,
          8,
          colors[i % colors.length]
        ).setDepth(220);
        this.tweens.add({
          targets: piece,
          y: piece.y + import_phaser10.default.Math.Between(120, 260),
          x: piece.x + import_phaser10.default.Math.Between(-80, 80),
          angle: import_phaser10.default.Math.Between(-240, 240),
          alpha: 0,
          duration: 1050,
          ease: "Quad.Out",
          onComplete: () => piece.destroy()
        });
      }
      this.chefBruno.setMood("thankful");
      this.mascot.setMood("celebrating", { loop: true });
      this.speakAs("bruno", "Thank you so much for your help! The customer loved the food!", {
        autoHideMs: null
      });
      const stars = computeStars(this.mistakes);
      const completedList = RESTAURANT_ORDER_ITEMS.map((item) => ({
        productId: item.productId,
        name: item.name,
        iconTextureKey: item.iconTextureKey,
        collectedQty: this.collectedCounts[item.productId] ?? item.requiredQty,
        requiredQty: item.requiredQty
      }));
      const payload = {
        level: "restaurant",
        mistakes: this.mistakes,
        stars,
        totalUnitsCollected: this.totalUnitsCollected,
        completedList
      };
      this.time.delayedCall(1550, () => {
        if (!this.scene.isActive()) return;
        this.chefBruno.setMood("celebrating", { loop: true });
        this.speakAs("pip", "Amazing work! We prepared the perfect order!", {
          autoHideMs: null
        });
        this.time.delayedCall(1450, () => {
          if (!this.scene.isActive()) return;
          this._transitioning = false;
          transitionToScene(this, "CompletionScene", payload);
        });
      });
    }
    // =========================================================================
    // SINGLE-SPEAKER COMIC SPEECH BUBBLE MANAGEMENT & IDLE HINTS
    // =========================================================================
    speakAs(speaker, msg, options) {
      if (speaker === "pip") {
        this.brunoBubble.hide(true);
        this.pipBubble.show(msg, options);
      } else {
        this.pipBubble.hide(true);
        this.brunoBubble.show(msg, options);
      }
    }
    hideAllBubbles(immediate = false) {
      this.pipBubble.hide(immediate);
      this.brunoBubble.hide(immediate);
    }
    resetIdleHintTimer() {
      if (this.idleHintTimer) {
        this.idleHintTimer.remove(false);
        this.idleHintTimer = null;
      }
      this.idleHintTimer = this.time.delayedCall(14e3, () => {
        if (this.phase !== "playing") return;
        const nextNeeded = RESTAURANT_ORDER_ITEMS.find(
          (item) => (this.collectedCounts[item.productId] ?? 0) < item.requiredQty
        );
        if (nextNeeded) {
          this.mascot.setMood("thinking", { revertAfterMs: 3200 });
          this.speakAs(
            "pip",
            `Hint: Look for ${nextNeeded.name.toLowerCase()} and drag it onto the Serving Tray!`
          );
        }
      });
    }
    // =========================================================================
    // RESPONSIVE 16:9 LANDSCAPE LAYOUT
    // =========================================================================
    layout() {
      const { width, height } = this.scale;
      fitCoverBackground(this.bgImage, width, height);
      const navH = 60;
      this.topBarBg.clear();
      this.topBarBg.fillStyle(4665114, 0.12);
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
      this.listPanelBg.fillStyle(4665114, 0.16);
      this.listPanelBg.fillRoundedRect(3, 5, panelW, panelH, 22);
      drawRoundedBox(this.listPanelBg, 0, 0, panelW, panelH, 22, COLORS.creamPanel, COLORS.creamBorder, 4);
      this.listTitleText.setPosition(panelW / 2, 22);
      this.listTitleText.setScale(Math.min(1, panelW / 236));
      const needsScroll = rowsTotalH > panelH - 54;
      const innerViewportH = needsScroll ? panelH - 68 : panelH - 50;
      this.listMaxScrollY = needsScroll ? Math.max(0, rowsTotalH - innerViewportH) : 0;
      this.listScrollY = import_phaser10.default.Math.Clamp(this.listScrollY, 0, this.listMaxScrollY);
      this.listRowsContainer.setPosition(panelW / 2, 46 - this.listScrollY);
      this.listRowsContainer.setScale(rowScale);
      this.listMaskGraphics.clear();
      this.listMaskGraphics.fillStyle(16777215, 1);
      this.listMaskGraphics.fillRect(listX + 6, listY + 42, panelW - 12, innerViewportH + 2);
      this.listScrollHint.setVisible(needsScroll && this.listMaxScrollY > 2);
      this.listScrollHint.setPosition(panelW / 2, panelH - 11);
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
      const signOffsetsY = [148, 285, 397];
      const signScale = Math.max(0.7, Math.min(1, shelfScaleY / 1.02));
      for (const sign of this.sectionSigns) {
        const rackX = sign.rackIndex === 0 ? leftRackX : rightRackX;
        const sy = shelfSpriteY + (signOffsetsY[sign.tierIndex] - 256) * shelfScaleY;
        sign.container.setPosition(rackX, sy);
        sign.container.setScale(signScale);
      }
      const baseItemVisualH = Math.min(68 * shelfScaleX, 56 * shelfScaleY);
      for (const node of this.foodNodes) {
        const rackX = node.def.rackIndex === 0 ? leftRackX : rightRackX;
        const tierYTex = SHELF_TIER_Y[node.def.tierIndex] + (node.def.slotYOffset ?? 0);
        const worldX = rackX + (node.def.slotXNorm - 256) * shelfScaleX;
        const worldY = shelfSpriteY + (tierYTex - 256) * shelfScaleY;
        node.homeX = worldX;
        node.homeY = worldY;
        const mult = node.def.visualScaleMult ?? 1;
        const itemScale = baseItemVisualH * mult / node.def.bodyHeightPx;
        node.baseScale = itemScale;
        if (!node.collected && !node.isDragging) {
          node.container.setPosition(worldX, worldY);
          node.sprite.setScale(itemScale);
        }
      }
      const pipX = Math.max(60, listX + panelW * 0.28);
      const brunoX = Math.max(pipX + Math.max(82, helperH * 0.72), listX + panelW * 0.8);
      const charY = height - 6;
      this.mascot.setLayout(pipX, charY, helperH);
      this.chefBruno.setLayout(brunoX, charY, helperH * 1.04);
      const trayW = Math.min(width * 0.18, 200);
      const trayScale = trayW / 512;
      this.traySprite.setScale(trayScale);
      this.trayIconsContainer.setPosition(0, -trayScale * 126);
      const trayX = width - Math.max(114, trayW * 0.62);
      this.trayContainer.setPosition(trayX, height - 24);
      const commonAvoid = {
        listRight: listX + panelW,
        listBottom: listY + panelH,
        shelfLeft: leftRackX - rackW / 2,
        shelfBottom: rackBottomY,
        basketLeft: trayX - Math.max(108, trayW * 0.6)
      };
      this.pipBubble.setAvoidRects(commonAvoid);
      this.brunoBubble.setAvoidRects({
        ...commonAvoid,
        maxRight: trayX - Math.max(114, trayW * 0.62)
      });
      this.pipBubble.syncToMascot(true);
      this.brunoBubble.syncToMascot(true);
      if (this.introActive) {
        this.layoutIntro();
      }
      this.syncState();
    }
    syncState() {
      const collectedSummary = [];
      for (const item of RESTAURANT_ORDER_ITEMS) {
        const qty = this.collectedCounts[item.productId] ?? 0;
        if (qty > 0) {
          collectedSummary.push(`${item.productId}:${qty}/${item.requiredQty}`);
        }
      }
      updateGameState({
        screen: "playing",
        sceneName: "Restaurant",
        score: this.totalUnitsCollected,
        progress: `${this.getCompletedOrderCount()}/${RESTAURANT_ORDER_ITEMS.length}`,
        collected: collectedSummary,
        mistakes: this.mistakes,
        stars: computeStars(this.mistakes),
        phase: this.phase,
        player: {
          x: Math.round(this.mascot.container.x),
          y: Math.round(this.mascot.container.y)
        }
      });
    }
    update() {
      this.pipBubble?.syncToMascot();
      this.brunoBubble?.syncToMascot();
      if (this.introActive) {
        this.introPipBubble?.syncToMascot();
        this.introBrunoBubble?.syncToMascot();
      }
    }
  };

  // src/scenes/FamilyHouseScene.ts
  var import_phaser12 = __toESM(require_phaser_global());

  // src/data/familyHouseData.ts
  var HOUSE_INTRO_LINES = [
    {
      speaker: "bella",
      text: "Hello, little friend! Welcome to my home!",
      buttonLabel: "Next \u2192",
      bellaMood: "greeting",
      pipMood: "happy"
    },
    {
      speaker: "pip",
      text: "What a lovely home!",
      buttonLabel: "Next \u2192",
      bellaMood: "happy",
      pipMood: "excited"
    },
    {
      speaker: "bella",
      text: "I have some daily tasks to finish. Can you help me?",
      buttonLabel: "Next \u2192",
      bellaMood: "talking",
      pipMood: "happy"
    },
    {
      speaker: "pip",
      text: "Of course! Let's learn how to take care of our home!",
      buttonLabel: "Next \u2192",
      bellaMood: "happy",
      pipMood: "encouraging"
    },
    {
      speaker: "bella",
      text: "I'll tell you what we need to do. Find the correct objects and put them into the task basket!",
      buttonLabel: "Let's Go!",
      bellaMood: "talking",
      pipMood: "excited"
    }
  ];
  var HOUSE_TASKS = [
    {
      id: "brush_teeth",
      taskNumber: 1,
      title: "Brush Your Teeth",
      situation: "We need to keep our teeth clean and healthy.",
      instruction: "Find the things we use to brush our teeth.",
      bellaIntro: "We need to keep our teeth clean. Can you find the things we use to brush our teeth?",
      bellaComplete: "Wonderful! Now we have what we need to brush our teeth!",
      requiredObjectIds: ["toothbrush", "toothpaste"],
      hintsByObjectId: {
        toothbrush: "One of these objects has small bristles that help clean our teeth!",
        toothpaste: "Look for a minty tube we squeeze onto our brush to keep teeth strong!"
      }
    },
    {
      id: "clean_floor",
      taskNumber: 2,
      title: "Clean the Floor",
      situation: "The floor has dust and needs a tidy sweep.",
      instruction: "Find the right cleaning tools for the floor.",
      bellaIntro: "Oh! The floor needs cleaning. Can you find the right cleaning tools?",
      bellaComplete: "Great job! These tools help us keep our floor clean!",
      requiredObjectIds: ["broom", "dustpan"],
      hintsByObjectId: {
        broom: "Look for a tall wooden tool with straw bristles for sweeping the floor!",
        dustpan: "Look for a flat scoop with a handle that collects swept-up dirt!"
      }
    },
    {
      id: "wash_hands",
      taskNumber: 3,
      title: "Wash Your Hands",
      situation: "Before eating, clean hands keep germs away.",
      instruction: "Find what we need to wash and dry our hands.",
      bellaIntro: "Before eating, we should wash our hands. What do we need to wash and dry them?",
      bellaComplete: "Excellent! Remember to wash your hands with soap and water!",
      requiredObjectIds: ["soap", "towel"],
      hintsByObjectId: {
        soap: "Look for a bubbly pink bar that helps wash away germs!",
        towel: "Look for a soft folded cloth we use to dry our hands!"
      }
    },
    {
      id: "organize_clothes",
      taskNumber: 4,
      title: "Organize Your Clothes",
      situation: "Dirty clothes need a tidy spot until wash day.",
      instruction: "Find where dirty clothes belong.",
      bellaIntro: "These dirty clothes need to go somewhere. Can you find the laundry basket?",
      bellaComplete: "Amazing! A laundry basket helps us keep dirty clothes organized!",
      requiredObjectIds: ["laundry_basket"],
      hintsByObjectId: {
        laundry_basket: "Look for a woven wicker basket holding clothes on the shelf!"
      }
    }
  ];
  var HOUSE_OBJECT_CARDS = {
    toothbrush: {
      productId: "toothbrush",
      name: "Toothbrush",
      iconTextureKey: "item_toothbrush",
      category: "Personal Hygiene",
      explanation: "A toothbrush helps remove food and plaque from our teeth."
    },
    toothpaste: {
      productId: "toothpaste",
      name: "Toothpaste",
      iconTextureKey: "item_toothpaste",
      category: "Personal Hygiene",
      explanation: "Fluoride toothpaste helps protect our teeth from cavities."
    },
    broom: {
      productId: "broom",
      name: "Broom",
      iconTextureKey: "item_broom",
      category: "Household Cleaning",
      explanation: "A broom helps sweep dust and dirt from the floor."
    },
    dustpan: {
      productId: "dustpan",
      name: "Dustpan",
      iconTextureKey: "item_dustpan",
      category: "Household Cleaning",
      explanation: "A dustpan collects the dirt we sweep from the floor."
    },
    soap: {
      productId: "soap",
      name: "Soap",
      iconTextureKey: "item_soap",
      category: "Handwashing",
      explanation: "Washing our hands with soap and water helps remove germs."
    },
    towel: {
      productId: "towel",
      name: "Towel",
      iconTextureKey: "item_towel",
      category: "Handwashing",
      explanation: "A clean towel helps dry our hands after washing."
    },
    laundry_basket: {
      productId: "laundry_basket",
      name: "Laundry Basket",
      iconTextureKey: "item_laundry_basket",
      category: "Organization",
      explanation: "A laundry basket keeps dirty clothes together until they are washed."
    }
  };
  var HOUSE_REQUIRED_OBJECT_ORDER = [
    "toothbrush",
    "toothpaste",
    "broom",
    "dustpan",
    "soap",
    "towel",
    "laundry_basket"
  ];
  var HOUSE_SECTION_LABELS = [
    { rackIndex: 0, tierIndex: 0, label: "HYGIENE" },
    { rackIndex: 0, tierIndex: 1, label: "BATH & CARE" },
    { rackIndex: 0, tierIndex: 2, label: "CLEANING" },
    { rackIndex: 1, tierIndex: 0, label: "LAUNDRY" },
    { rackIndex: 1, tierIndex: 1, label: "LIVING ROOM" },
    { rackIndex: 1, tierIndex: 2, label: "TOYS" }
  ];
  var HOUSE_DISPLAY_ITEMS = [
    // LEFT RACK (rackIndex: 0)
    // Tier 0: Hygiene (Toothbrush, Toothpaste, Comb distractor)
    {
      instanceId: "toothbrush_1",
      productId: "toothbrush",
      name: "Toothbrush",
      textureKey: "item_toothbrush",
      rackIndex: 0,
      tierIndex: 0,
      slotXNorm: 142,
      bodyHeightPx: 249,
      texHeight: 256,
      visualScaleMult: 0.96,
      isTarget: true
    },
    {
      instanceId: "toothpaste_1",
      productId: "toothpaste",
      name: "Toothpaste",
      textureKey: "item_toothpaste",
      rackIndex: 0,
      tierIndex: 0,
      slotXNorm: 256,
      bodyHeightPx: 247,
      texHeight: 256,
      visualScaleMult: 0.94,
      isTarget: true
    },
    {
      instanceId: "comb_1",
      productId: "comb",
      name: "Comb",
      textureKey: "item_comb",
      rackIndex: 0,
      tierIndex: 0,
      slotXNorm: 370,
      bodyHeightPx: 246,
      texHeight: 256,
      visualScaleMult: 0.92,
      isTarget: false
    },
    // Tier 1: Bath & Care (Soap, Towel)
    {
      instanceId: "soap_1",
      productId: "soap",
      name: "Soap",
      textureKey: "item_soap",
      rackIndex: 0,
      tierIndex: 1,
      slotXNorm: 174,
      bodyHeightPx: 200,
      texHeight: 256,
      visualScaleMult: 0.84,
      isTarget: true
    },
    {
      instanceId: "towel_1",
      productId: "towel",
      name: "Towel",
      textureKey: "item_towel",
      rackIndex: 0,
      tierIndex: 1,
      slotXNorm: 338,
      bodyHeightPx: 186,
      texHeight: 256,
      visualScaleMult: 0.84,
      isTarget: true
    },
    // Tier 2: Cleaning (Broom, Dustpan)
    {
      instanceId: "broom_1",
      productId: "broom",
      name: "Broom",
      textureKey: "item_broom",
      rackIndex: 0,
      tierIndex: 2,
      slotXNorm: 174,
      bodyHeightPx: 246,
      texHeight: 256,
      visualScaleMult: 1,
      isTarget: true
    },
    {
      instanceId: "dustpan_1",
      productId: "dustpan",
      name: "Dustpan",
      textureKey: "item_dustpan",
      rackIndex: 0,
      tierIndex: 2,
      slotXNorm: 338,
      bodyHeightPx: 235,
      texHeight: 256,
      visualScaleMult: 0.92,
      isTarget: true
    },
    // RIGHT RACK (rackIndex: 1)
    // Tier 0: Laundry (Laundry Basket, Socks distractor)
    {
      instanceId: "laundry_basket_1",
      productId: "laundry_basket",
      name: "Laundry Basket",
      textureKey: "item_laundry_basket",
      rackIndex: 1,
      tierIndex: 0,
      slotXNorm: 174,
      bodyHeightPx: 217,
      texHeight: 256,
      visualScaleMult: 0.94,
      isTarget: true
    },
    {
      instanceId: "socks_1",
      productId: "socks",
      name: "Socks",
      textureKey: "item_socks",
      rackIndex: 1,
      tierIndex: 0,
      slotXNorm: 338,
      bodyHeightPx: 236,
      texHeight: 256,
      visualScaleMult: 0.92,
      isTarget: false
    },
    // Tier 1: Living Room (Pillow, Book, Cup distractors)
    {
      instanceId: "pillow_1",
      productId: "pillow",
      name: "Pillow",
      textureKey: "item_pillow",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 142,
      bodyHeightPx: 245,
      texHeight: 256,
      visualScaleMult: 0.92,
      isTarget: false
    },
    {
      instanceId: "book_1",
      productId: "book",
      name: "Book",
      textureKey: "item_book",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 256,
      bodyHeightPx: 247,
      texHeight: 256,
      visualScaleMult: 0.94,
      isTarget: false
    },
    {
      instanceId: "cup_1",
      productId: "cup",
      name: "Cup",
      textureKey: "item_cup",
      rackIndex: 1,
      tierIndex: 1,
      slotXNorm: 370,
      bodyHeightPx: 191,
      texHeight: 256,
      visualScaleMult: 0.84,
      isTarget: false
    },
    // Tier 2: Toys (Teddy Bear, Toy Car distractors)
    {
      instanceId: "teddy_bear_1",
      productId: "teddy_bear",
      name: "Teddy Bear",
      textureKey: "item_teddy_bear",
      rackIndex: 1,
      tierIndex: 2,
      slotXNorm: 174,
      bodyHeightPx: 248,
      texHeight: 256,
      visualScaleMult: 0.96,
      isTarget: false
    },
    {
      instanceId: "toy_car_1",
      productId: "toy_car",
      name: "Toy Car",
      textureKey: "item_toy_car",
      rackIndex: 1,
      tierIndex: 2,
      slotXNorm: 338,
      bodyHeightPx: 159,
      texHeight: 256,
      visualScaleMult: 0.78,
      isTarget: false
    }
  ];
  var HOUSE_POSITIVE_FEEDBACK = [
    "Great job! That's exactly what we need!",
    "Well done! You found the correct object!",
    "Fantastic! You're learning so much!"
  ];
  var HOUSE_ITEM_TEXTURES = [
    "item_toothbrush",
    "item_toothpaste",
    "item_broom",
    "item_dustpan",
    "item_soap",
    "item_towel",
    "item_laundry_basket",
    "item_teddy_bear",
    "item_book",
    "item_pillow",
    "item_cup",
    "item_socks",
    "item_toy_car",
    "item_comb"
  ];

  // src/ui/BellaHelper.ts
  var import_phaser11 = __toESM(require_phaser_global());
  var BELLA_METRICS = {
    bella_idle_anim: {
      textureKey: "bella_idle_anim",
      earToFootPx: 501
    },
    bella_celebrate_anim: {
      textureKey: "bella_celebrate_anim",
      earToFootPx: 485
    },
    bella_happy: {
      textureKey: "bella_happy",
      earToFootPx: 504
    },
    bella_greeting: {
      textureKey: "bella_greeting",
      earToFootPx: 496
    },
    bella_talking: {
      textureKey: "bella_talking",
      earToFootPx: 492
    }
  };
  function registerBellaAnimations(scene) {
    const anims = scene.anims;
    if (!anims.exists("bella_idle")) {
      anims.create({
        key: "bella_idle",
        frames: anims.generateFrameNumbers("bella_idle_anim", { start: 0, end: 26 }),
        frameRate: 10,
        repeat: -1
      });
    }
    if (!anims.exists("bella_celebrate_loop")) {
      anims.create({
        key: "bella_celebrate_loop",
        frames: anims.generateFrameNumbers("bella_celebrate_anim", { start: 0, end: 25 }),
        frameRate: 11,
        repeat: -1
      });
    }
    if (!anims.exists("bella_celebrate_once")) {
      anims.create({
        key: "bella_celebrate_once",
        frames: anims.generateFrameNumbers("bella_celebrate_anim", {
          frames: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 25]
        }),
        frameRate: 13,
        repeat: 0
      });
    }
  }
  var BellaCharacter = class {
    constructor(scene, x, y, depth = 30) {
      this.mood = "idle";
      this.targetBodyHeight = 180;
      this.currentTextureKey = "bella_idle_anim";
      this.revertTimer = null;
      this.reactionTween = null;
      this.poseMotionTween = null;
      this.destroyed = false;
      this.scene = scene;
      registerBellaAnimations(scene);
      this.container = scene.add.container(x, y).setDepth(depth);
      this.sprite = scene.add.sprite(0, 0, "bella_idle_anim", 0).setOrigin(0.5, 1);
      this.container.add(this.sprite);
      this.sprite.setInteractive({ useHandCursor: true });
      this.sprite.on("pointerdown", () => {
        if (this.destroyed) return;
        this.playTapReaction();
      });
      scene.events.once(import_phaser11.default.Scenes.Events.SHUTDOWN, () => {
        this.cleanup();
      });
      this.setMood("idle");
    }
    setLayout(x, y, targetBodyHeight) {
      this.container.setPosition(x, y);
      this.targetBodyHeight = targetBodyHeight;
      this.applyScale();
    }
    setVisible(visible) {
      this.container.setVisible(visible);
      return this;
    }
    setDepth(depth) {
      this.container.setDepth(depth);
      return this;
    }
    getMood() {
      return this.mood;
    }
    getBodyHeight() {
      return this.targetBodyHeight;
    }
    setMood(mood, options) {
      if (this.destroyed) return;
      this.clearRevertTimer();
      this.stopPoseMotion();
      this.sprite.off(import_phaser11.default.Animations.Events.ANIMATION_COMPLETE);
      this.mood = mood;
      if (mood === "idle") {
        this.currentTextureKey = "bella_idle_anim";
        this.applyScale();
        this.sprite.play("bella_idle", true);
        return;
      }
      if (mood === "greeting") {
        this.sprite.stop();
        this.currentTextureKey = "bella_greeting";
        this.sprite.setTexture("bella_greeting");
        this.applyScale();
        this.playReactionBounce(1.06, 0.95, 120);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          angle: { from: -2.5, to: 2.5 },
          duration: 420,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      if (mood === "talking") {
        this.sprite.stop();
        this.currentTextureKey = "bella_talking";
        this.sprite.setTexture("bella_talking");
        this.applyScale();
        this.playReactionBounce(1.04, 0.97, 110);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          y: { from: 0, to: -3 },
          angle: { from: -1.5, to: 1.5 },
          duration: 360,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      if (mood === "happy") {
        this.sprite.stop();
        this.currentTextureKey = "bella_happy";
        this.sprite.setTexture("bella_happy");
        this.applyScale();
        this.playReactionBounce(1.06, 0.95, 120);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          y: { from: 0, to: -5 },
          duration: 460,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
        this.scheduleRevert(mood, options?.revertAfterMs);
        return;
      }
      this.currentTextureKey = "bella_celebrate_anim";
      this.applyScale();
      this.playReactionBounce(1.07, 0.94, 120);
      if (options?.loop) {
        this.sprite.play("bella_celebrate_loop", true);
      } else {
        this.sprite.play("bella_celebrate_once");
        this.sprite.once(
          import_phaser11.default.Animations.Events.ANIMATION_COMPLETE,
          (anim) => {
            if (!this.destroyed && this.mood === "celebrating" && anim.key === "bella_celebrate_once") {
              this.setMood("idle");
            }
          }
        );
        this.scheduleRevert(mood, options?.revertAfterMs);
      }
    }
    scheduleRevert(expectedMood, revertAfterMs) {
      if (revertAfterMs && revertAfterMs > 0) {
        this.revertTimer = this.scene.time.delayedCall(revertAfterMs, () => {
          if (!this.destroyed && this.mood === expectedMood) {
            this.setMood("idle");
          }
        });
      }
    }
    stopPoseMotion() {
      if (this.poseMotionTween) {
        this.poseMotionTween.stop();
        this.poseMotionTween = null;
      }
      this.sprite.setPosition(0, 0);
      this.sprite.setAngle(0);
    }
    playTapReaction() {
      if (this.mood === "celebrating") {
        this.playReactionBounce(1.07, 0.94, 110);
        return;
      }
      this.setMood("greeting", { revertAfterMs: 1100 });
    }
    playReactionBounce(sx, sy, duration) {
      if (this.reactionTween) {
        this.reactionTween.stop();
        this.reactionTween = null;
      }
      this.container.setScale(1, 1);
      this.reactionTween = this.scene.tweens.add({
        targets: this.container,
        scaleX: sx,
        scaleY: sy,
        duration,
        yoyo: true,
        ease: "Sine.Out",
        onComplete: () => {
          if (!this.destroyed) {
            this.container.setScale(1, 1);
          }
          this.reactionTween = null;
        }
      });
    }
    applyScale() {
      const metrics = BELLA_METRICS[this.currentTextureKey] ?? BELLA_METRICS.bella_idle_anim;
      const scale = this.targetBodyHeight / metrics.earToFootPx;
      this.sprite.setScale(scale);
    }
    clearRevertTimer() {
      if (this.revertTimer) {
        this.revertTimer.remove(false);
        this.revertTimer = null;
      }
    }
    cleanup() {
      this.destroyed = true;
      this.clearRevertTimer();
      this.stopPoseMotion();
      if (this.reactionTween) {
        this.reactionTween.stop();
        this.reactionTween = null;
      }
      this.sprite.off(import_phaser11.default.Animations.Events.ANIMATION_COMPLETE);
    }
  };

  // src/scenes/FamilyHouseScene.ts
  var FamilyHouseScene = class extends import_phaser12.default.Scene {
    constructor() {
      super({ key: "FamilyHouseScene" });
      this._transitioning = false;
      this.phase = "intro";
      this.phaseBeforePause = "playing";
      this.pauseModal = null;
      this.settingsModal = null;
      this.eduCardModal = null;
      this.taskBanner = null;
      this.sectionSigns = [];
      this.itemNodes = [];
      // Family House isolated mission state
      this.currentTaskIndex = 0;
      this.completedTasksCount = 0;
      this.collectedForCurrentTask = /* @__PURE__ */ new Set();
      this.collectedAllObjects = /* @__PURE__ */ new Set();
      this.shownEduCards = /* @__PURE__ */ new Set();
      this.totalObjectsCollected = 0;
      this.mistakes = 0;
      this.wrongAttemptsOnCurrentTask = 0;
      this.hintCycleIdx = 0;
      this.lastHintTime = 0;
      this.feedbackIdx = 0;
      this.eduCardPending = false;
      this.pendingTaskCompleteAfterCard = false;
      this.pendingPostCardSpeech = null;
      this.taskPanelW = 248;
      this.taskPanelH = 380;
      this.basketHovering = false;
      // Level Introduction Overlay (Bella & Pip)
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
    }
    init() {
      this._transitioning = false;
    }
    preload() {
      const needsLoad = !this.textures.exists("house_interior_bg") || !this.textures.exists("bella_idle_anim") || !this.textures.exists("task_organizer_box");
      if (needsLoad) {
        const { width, height } = this.scale;
        this.cameras.main.setBackgroundColor(COLORS.creamPanel);
        this.add.text(width / 2, height / 2, "Entering Family House...", {
          fontFamily: FONT_DISPLAY,
          fontSize: "30px",
          color: "#5c3a21"
        }).setOrigin(0.5);
      }
      const isQueued = (key) => Array.from(this.load.list).some((f) => f.key === key) || Array.from(this.load.inflight).some((f) => f.key === key);
      const qImg = (key, url) => {
        if (!this.textures.exists(key) && !isQueued(key)) {
          this.load.image(key, url);
        }
      };
      const qSheet = (key, url) => {
        if (!this.textures.exists(key) && !isQueued(key)) {
          this.load.spritesheet(key, url, { frameWidth: 512, frameHeight: 512 });
        }
      };
      qImg("house_interior_bg", "assets/backgrounds/house_interior_bg.png");
      qImg("task_organizer_box", "assets/sprites/task_organizer_box.png");
      qSheet("bella_idle_anim", "assets/sprites/bella_idle_anim_8x4.png");
      qSheet("bella_celebrate_anim", "assets/sprites/bella_celebrate_anim_8x4.png");
      const bellaPoses = ["bella_happy", "bella_greeting", "bella_talking"];
      for (const key of bellaPoses) {
        qImg(key, `assets/sprites/${key}.png`);
      }
      for (const texKey of HOUSE_ITEM_TEXTURES) {
        qImg(texKey, `assets/sprites/${texKey}.png`);
      }
    }
    create() {
      player.begin("family_house");
      if (!this.textures.exists("house_interior_bg") || !this.textures.exists("task_organizer_box")) {
        this.cameras.main.setBackgroundColor(COLORS.creamPanel);
        this.load.once(import_phaser12.default.Loader.Events.COMPLETE, () => {
          if (this.scene.isActive("FamilyHouseScene")) {
            this.scene.restart();
          }
        });
        if (!this.load.isLoading()) {
          this.load.start();
        }
        return;
      }
      this._transitioning = false;
      this.phase = "intro";
      this.phaseBeforePause = "playing";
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
      this.collectedForCurrentTask = /* @__PURE__ */ new Set();
      this.collectedAllObjects = /* @__PURE__ */ new Set();
      this.shownEduCards = /* @__PURE__ */ new Set();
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
      this.bgImage = this.add.image(width / 2, height / 2, "house_interior_bg");
      fitCoverBackground(this.bgImage, width, height);
      this.leftShelf = this.add.image(0, 0, "wooden_shelf").setOrigin(0.5, 0.5).setDepth(10);
      this.rightShelf = this.add.image(0, 0, "wooden_shelf").setOrigin(0.5, 0.5).setDepth(10);
      this.createSectionSigns();
      this.createHouseholdItems();
      this.createTopNavBar();
      this.createTaskPanel();
      this.mascot = new MascotCharacter(this, 0, 0, 48);
      this.mascot.setMood("happy");
      this.bella = new BellaCharacter(this, 0, 0, 47);
      this.bella.setMood("idle");
      this.pipBubble = new MascotSpeechBubble(this, this.mascot, 62);
      this.bellaBubble = new MascotSpeechBubble(this, this.bella, 62);
      this.createTaskBasket();
      this.bindDragEvents();
      this.createStoryIntro();
      const onResize = () => this.layout();
      this.scale.on("resize", onResize);
      this.events.once(import_phaser12.default.Scenes.Events.SHUTDOWN, () => {
        this.scale.off("resize", onResize);
        this.time.paused = false;
      });
      this.refreshTaskPanel();
      this.layout();
      this.syncState();
      fadeInScene(this);
    }
    getCurrentTask() {
      return HOUSE_TASKS[Math.min(this.currentTaskIndex, HOUSE_TASKS.length - 1)];
    }
    // =========================================================================
    // TOP NAVIGATION BAR
    // =========================================================================
    createTopNavBar() {
      this.topBarBg = this.add.graphics().setDepth(68);
      this.backBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 118,
        height: 44,
        label: "\u2190 Back",
        fillColor: COLORS.orangeBtn,
        shadowColor: COLORS.orangeBtnDark,
        fontSize: 20,
        onClick: () => {
          if (this.phase === "intro" || this.phase === "celebrating" || this.eduCardModal || this.eduCardPending || this.pauseModal || this._transitioning) {
            return;
          }
          transitionToScene(this, "TownMapScene");
        }
      }).setDepth(72);
      this.missionTitleText = this.add.text(0, 0, "Family House", {
        fontFamily: FONT_DISPLAY,
        fontSize: "30px",
        color: "#5c3a21"
      }).setOrigin(0.5).setDepth(72);
      this.progressPillContainer = this.add.container(0, 0).setDepth(72);
      this.progressPillBg = this.add.graphics();
      this.progressPillText = this.add.text(0, 0, "Tasks: 0/4", {
        fontFamily: FONT_DISPLAY,
        fontSize: "20px",
        color: "#ffffff",
        stroke: "#2f1d0e",
        strokeThickness: 2
      }).setOrigin(0.5);
      this.progressPillContainer.add([this.progressPillBg, this.progressPillText]);
      this.redrawProgressPill();
      this.pauseBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 118,
        height: 44,
        label: "Pause",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 20,
        onClick: () => {
          if (this.phase === "intro" || this.phase === "celebrating" || this.eduCardModal || this.eduCardPending || this.pauseModal || this._transitioning) {
            return;
          }
          this.openPauseModal();
        }
      }).setDepth(72);
    }
    redrawProgressPill() {
      const total = HOUSE_TASKS.length;
      this.progressPillText.setText(`Tasks: ${this.completedTasksCount}/${total}`);
      this.progressPillBg.clear();
      const fill = this.completedTasksCount >= total ? COLORS.greenBtn : 10190558;
      drawRoundedBox(this.progressPillBg, -68, -18, 136, 36, 18, fill, 16777215, 3);
    }
    // =========================================================================
    // LEFT SIDE — CURRENT TASK PANEL & HINT BUTTON
    // =========================================================================
    createTaskPanel() {
      this.taskPanelRoot = this.add.container(0, 0).setDepth(58);
      this.taskPanelBg = this.add.graphics();
      this.taskPanelRoot.add(this.taskPanelBg);
      this.taskPanelContent = this.add.container(0, 0);
      this.taskPanelRoot.add(this.taskPanelContent);
      this.taskStepPillBg = this.add.graphics();
      drawRoundedBox(this.taskStepPillBg, -72, 8, 144, 28, 14, 10190558, 16777215, 2.5);
      this.taskStepPillText = this.add.text(0, 22, "Task 1 of 4", {
        fontFamily: FONT_DISPLAY,
        fontSize: "15.5px",
        color: "#ffffff",
        stroke: "#432d73",
        strokeThickness: 2
      }).setOrigin(0.5);
      this.taskTitleText = this.add.text(0, 56, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "20.5px",
        color: "#5c3a21",
        align: "center",
        wordWrap: { width: 214 }
      }).setOrigin(0.5);
      this.taskSituationText = this.add.text(0, 95, "", {
        fontFamily: FONT_BODY,
        fontSize: "13px",
        color: "#7c5436",
        fontStyle: "bold",
        align: "center",
        lineSpacing: 2,
        wordWrap: { width: 210 }
      }).setOrigin(0.5);
      this.taskInstructionBg = this.add.graphics();
      drawRoundedBox(this.taskInstructionBg, -108, 120, 216, 58, 14, 16776694, 14924155, 2.5);
      this.taskInstructionText = this.add.text(0, 149, "", {
        fontFamily: FONT_BODY,
        fontSize: "13.5px",
        color: "#4a2d16",
        fontStyle: "bold",
        align: "center",
        lineSpacing: 2,
        wordWrap: { width: 196 }
      }).setOrigin(0.5);
      this.taskObjProgressBg = this.add.graphics();
      drawRoundedBox(this.taskObjProgressBg, -108, 186, 216, 66, 14, 15985919, 12099314, 2.5);
      this.taskObjProgressText = this.add.text(0, 204, "Objects Found: 0/2", {
        fontFamily: FONT_DISPLAY,
        fontSize: "15.5px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.taskSlotsContainer = this.add.container(0, 232);
      this.taskOverallText = this.add.text(0, 268, "Completed Tasks: 0/4", {
        fontFamily: FONT_BODY,
        fontSize: "13px",
        color: "#269b4e",
        fontStyle: "bold"
      }).setOrigin(0.5);
      this.hintBtn = createPillButton(this, {
        x: 0,
        y: 310,
        width: 176,
        height: 42,
        label: "Hint",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 20,
        onClick: () => {
          this.handleHintClick();
        }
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
        this.hintBtn
      ]);
    }
    refreshTaskPanel() {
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
          g.lineStyle(2.5, 16777215, 1);
          g.strokeCircle(sx, 0, 14);
        } else {
          g.fillStyle(16777215, 0.9);
          g.fillCircle(sx, 0, 14);
          g.lineStyle(2.5, 12099314, 1);
          g.strokeCircle(sx, 0, 14);
        }
        const sym = this.add.text(sx, 0, filled ? "\u2713" : "?", {
          fontFamily: FONT_DISPLAY,
          fontSize: "16px",
          color: filled ? "#ffffff" : "#8d72c9"
        }).setOrigin(0.5);
        this.taskSlotsContainer.add([g, sym]);
      }
    }
    handleHintClick() {
      if (this.phase !== "playing" || this.eduCardModal || this.eduCardPending || this.pauseModal || this._transitioning) {
        return;
      }
      const now = this.time.now;
      if (now - this.lastHintTime < 250) return;
      this.lastHintTime = now;
      const clue = this.getNextHintClue();
      if (!clue) return;
      this.mascot.setMood("thinking", { revertAfterMs: 3600 });
      this.speakAs("pip", clue, { autoHideMs: 6500 });
    }
    getNextHintClue() {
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
    createSectionSigns() {
      for (const s of HOUSE_SECTION_LABELS) {
        const c = this.add.container(0, 0).setDepth(15);
        const txt = this.add.text(0, -0.5, s.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: "13.5px",
          color: "#ffffff",
          stroke: "#432d73",
          strokeThickness: 3,
          letterSpacing: 0.8
        }).setOrigin(0.5);
        const w = Math.max(106, Math.ceil(txt.width) + 28);
        const h = 24;
        const g = this.add.graphics();
        g.fillStyle(2758666, 0.24);
        g.fillRoundedRect(-w / 2 + 1.5, -h / 2 + 2.5, w, h, 11);
        drawRoundedBox(g, -w / 2, -h / 2, w, h, 11, 9401300, 16775399, 2.4);
        g.fillStyle(12297968, 0.48);
        g.fillRoundedRect(-w / 2 + 8, -h / 2 + 3, w - 16, 4, 2);
        g.fillStyle(16770713, 0.92);
        g.fillCircle(-w / 2 + 8, 0, 2);
        g.fillCircle(w / 2 - 8, 0, 2);
        c.add([g, txt]);
        this.sectionSigns.push({
          rackIndex: s.rackIndex,
          tierIndex: s.tierIndex,
          container: c
        });
      }
    }
    createHouseholdItems() {
      for (const def of HOUSE_DISPLAY_ITEMS) {
        const container = this.add.container(0, 0).setDepth(22);
        const glowRing = this.add.circle(0, -32, 38, COLORS.goldGlow, 0);
        container.add(glowRing);
        const sprite = this.add.image(0, 0, def.textureKey).setOrigin(0.5, 1);
        container.add(sprite);
        const hitW = 86;
        const hitH = 92;
        container.setInteractive(
          new import_phaser12.default.Geom.Rectangle(-hitW / 2, -hitH + 10, hitW, hitH),
          import_phaser12.default.Geom.Rectangle.Contains
        );
        if (container.input) {
          container.input.cursor = "grab";
        }
        this.input.setDraggable(container);
        const node = {
          def,
          container,
          sprite,
          glowRing,
          homeX: 0,
          homeY: 0,
          baseScale: 0.35,
          collected: false,
          isDragging: false
        };
        container.setData("houseNode", node);
        container.on("pointerover", () => {
          if (node.collected || node.isDragging || this.phase !== "playing") return;
          glowRing.setFillStyle(COLORS.goldGlow, 0.55);
          this.tweens.add({
            targets: sprite,
            scaleX: node.baseScale * 1.12,
            scaleY: node.baseScale * 1.12,
            duration: 100,
            ease: "Back.Out"
          });
        });
        container.on("pointerout", () => {
          if (node.isDragging) return;
          glowRing.setFillStyle(COLORS.goldGlow, 0);
          this.tweens.add({
            targets: sprite,
            scaleX: node.baseScale,
            scaleY: node.baseScale,
            duration: 100,
            ease: "Sine.Out"
          });
        });
        this.itemNodes.push(node);
      }
    }
    // =========================================================================
    // BOTTOM-RIGHT — TASK COLLECTION BASKET (DISTINCT FROM LAUNDRY BASKET)
    // =========================================================================
    createTaskBasket() {
      this.basketContainer = this.add.container(0, 0).setDepth(44);
      this.basketDropRing = this.add.graphics();
      this.redrawBasketDropRing(false, false);
      this.basketSprite = this.add.image(0, 0, "task_organizer_box").setOrigin(0.5, 1);
      this.basketIconsContainer = this.add.container(0, -48);
      const labelBg = this.add.graphics();
      drawRoundedBox(labelBg, -78, -15, 156, 30, 15, COLORS.creamPanel, 9401300, 3);
      const labelTxt = this.add.text(0, 0, "Task Basket", {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.basketBadge = this.add.container(0, 12);
      this.basketBadge.add([labelBg, labelTxt]);
      this.basketContainer.add([
        this.basketDropRing,
        this.basketSprite,
        this.basketIconsContainer,
        this.basketBadge
      ]);
    }
    redrawBasketDropRing(dragging, hovered) {
      this.basketDropRing.clear();
      if (!dragging) {
        this.basketDropRing.fillStyle(COLORS.goldGlow, 0.16);
        this.basketDropRing.fillEllipse(0, -48, 198, 122);
        this.basketDropRing.lineStyle(3, 10190558, 0.48);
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
    isInsideBasketDropZone(x, y) {
      const bx = this.basketContainer.x;
      const by = this.basketContainer.y - 48;
      const nx = (x - bx) / 136;
      const ny = (y - by) / 100;
      return nx * nx + ny * ny <= 1;
    }
    clearTaskBasket() {
      const children = [...this.basketIconsContainer.list];
      if (children.length === 0) return;
      this.tweens.add({
        targets: children,
        alpha: 0,
        scaleX: 0.01,
        scaleY: 0.01,
        duration: 200,
        ease: "Sine.In",
        onComplete: () => {
          this.basketIconsContainer.removeAll(true);
        }
      });
    }
    // =========================================================================
    // DRAG-AND-DROP MECHANICS
    // =========================================================================
    bindDragEvents() {
      this.input.on(
        "dragstart",
        (_pointer, gameObject) => {
          if (this.phase !== "playing" || this.eduCardPending || this.eduCardModal || this.pauseModal) {
            return;
          }
          const container = gameObject;
          const node = container.getData("houseNode");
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
            ease: "Back.Out"
          });
          this.basketHovering = false;
          this.redrawBasketDropRing(true, false);
          if (this.mascot.getMood() === "happy") {
            this.mascot.setMood("thinking");
          }
        }
      );
      this.input.on(
        "drag",
        (_pointer, gameObject, dragX, dragY) => {
          if (this.phase !== "playing") return;
          const container = gameObject;
          const node = container.getData("houseNode");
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
              ease: "Back.Out"
            });
          }
        }
      );
      this.input.on(
        "dragend",
        (_pointer, gameObject) => {
          const container = gameObject;
          const node = container.getData("houseNode");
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
            ease: "Sine.Out"
          });
          const droppedOnBasket = this.phase === "playing" && this.isInsideBasketDropZone(container.x, container.y - 20);
          if (!droppedOnBasket) {
            this.returnNodeToShelf(node);
            if (this.mascot.getMood() === "thinking") {
              this.mascot.setMood("happy");
            }
            const movedDist = Math.hypot(container.x - node.homeX, container.y - node.homeY);
            if (movedDist < 22 && this.totalObjectsCollected === 0) {
              this.speakAs("pip", "Drag the right objects from the shelves into the Task Basket!");
            }
            return;
          }
          this.handleBasketDrop(node);
        }
      );
    }
    handleBasketDrop(node) {
      const task = this.getCurrentTask();
      const productId = node.def.productId;
      if (!task.requiredObjectIds.includes(productId)) {
        this.handleIncorrectDrop(node);
        return;
      }
      if (this.collectedForCurrentTask.has(productId) || this.collectedAllObjects.has(productId)) {
        this.returnNodeToShelf(node);
        return;
      }
      this.handleCorrectDrop(node, task);
    }
    handleCorrectDrop(node, task) {
      const productId = node.def.productId;
      node.collected = true;
      node.container.disableInteractive();
      this.input.setDraggable(node.container, false);
      this.collectedForCurrentTask.add(productId);
      this.collectedAllObjects.add(productId);
      this.totalObjectsCollected += 1;
      this.wrongAttemptsOnCurrentTask = 0;
      const taskNowComplete = this.collectedForCurrentTask.size >= task.requiredObjectIds.length;
      audioManager.playCorrect();
      this.refreshTaskPanel();
      this.syncState();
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
        ease: "Back.In",
        onComplete: () => {
          node.container.setVisible(false);
          this.addIconToBasket(node.def.textureKey);
          this.playBasketSuccessFeedback(targetX, targetY);
        }
      });
      const positiveMsg = HOUSE_POSITIVE_FEEDBACK[this.feedbackIdx % HOUSE_POSITIVE_FEEDBACK.length];
      this.feedbackIdx += 1;
      this.mascot.setMood("excited", { revertAfterMs: 2400 });
      this.bella.setMood("happy", { revertAfterMs: 2200 });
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
        this.speakAs("pip", positiveMsg);
      }
    }
    handleIncorrectDrop(node) {
      this.returnNodeToShelf(node);
      this.mistakes += 1;
      this.wrongAttemptsOnCurrentTask += 1;
      this.syncState();
      this.cameras.main.shake(170, 45e-4);
      audioManager.playWrong();
      this.mascot.setMood("confused", { revertAfterMs: 3600 });
      if (this.wrongAttemptsOnCurrentTask >= 3) {
        const clue = this.getNextHintClue();
        if (clue) {
          this.speakAs("pip", `Not that one! Clue: ${clue}`, { autoHideMs: 6500 });
          return;
        }
      }
      this.speakAs("pip", "Oops! We don't need that for this task. Try again!");
    }
    returnNodeToShelf(node) {
      this.tweens.add({
        targets: node.container,
        x: node.homeX,
        y: node.homeY,
        duration: 320,
        ease: "Back.Out",
        onComplete: () => {
          node.container.setDepth(22);
        }
      });
      this.tweens.add({
        targets: node.sprite,
        scaleX: node.baseScale,
        scaleY: node.baseScale,
        angle: 0,
        duration: 240,
        ease: "Sine.Out"
      });
    }
    addIconToBasket(textureKey) {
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
        ease: "Back.Out"
      });
    }
    playBasketSuccessFeedback(targetX, targetY) {
      this.tweens.add({
        targets: this.basketContainer,
        scaleX: 1.1,
        scaleY: 0.92,
        duration: 110,
        yoyo: true,
        ease: "Sine.Out"
      });
      for (let i = 0; i < 6; i++) {
        const angle = Math.PI * 2 * i / 6;
        const star = this.add.image(targetX, targetY - 12, "gold_star").setScale(0.1).setDepth(160);
        this.tweens.add({
          targets: star,
          x: targetX + Math.cos(angle) * 52,
          y: targetY - 12 + Math.sin(angle) * 38,
          alpha: 0,
          scale: 0.03,
          duration: 420,
          ease: "Quad.Out",
          onComplete: () => star.destroy()
        });
      }
    }
    // =========================================================================
    // EDUCATIONAL INFORMATION CARDS (REUSED DESIGN LANGUAGE)
    // =========================================================================
    showEducationalCard(entry) {
      if (this.eduCardModal) {
        this.eduCardModal.destroy(true);
        this.eduCardModal = null;
      }
      this.phase = "edu_card";
      this.pipBubble.setPaused(true);
      this.bellaBubble.setPaused(true);
      this.syncState();
      const { width, height } = this.scale;
      const root = this.add.container(0, 0).setDepth(250);
      this.eduCardModal = root;
      const backdrop = this.add.rectangle(width / 2, height / 2, width, height, 2968162, 0.42).setInteractive();
      root.add(backdrop);
      const cardW = Math.min(480, width - 36);
      const cardH = Math.min(350, height - 48);
      const card = this.add.container(width / 2, height / 2);
      root.add(card);
      const g = this.add.graphics();
      g.fillStyle(4665114, 0.24);
      g.fillRoundedRect(-cardW / 2 + 5, -cardH / 2 + 8, cardW, cardH, 30);
      drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 30, COLORS.creamPanel, COLORS.creamBorder, 5);
      card.add(g);
      const catBg = this.add.graphics();
      const catW = Math.max(160, entry.category.length * 10.5 + 34);
      drawRoundedBox(catBg, -catW / 2, -cardH / 2 + 18, catW, 32, 16, COLORS.mintBadge, COLORS.greenBtn, 2.5);
      const catText = this.add.text(0, -cardH / 2 + 34, entry.category, {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#1f6e3a"
      }).setOrigin(0.5);
      card.add([catBg, catText]);
      const medallion = this.add.graphics();
      medallion.fillStyle(16773577, 1);
      medallion.fillCircle(0, -56, 48);
      medallion.lineStyle(3, COLORS.creamBorder, 1);
      medallion.strokeCircle(0, -56, 48);
      const itemIcon = this.add.image(0, -56, entry.iconTextureKey);
      itemIcon.setScale(74 / 256);
      card.add([medallion, itemIcon]);
      const nameTxt = this.add.text(0, 12, entry.name, {
        fontFamily: FONT_DISPLAY,
        fontSize: "30px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      card.add(nameTxt);
      const descTxt = this.add.text(0, 62, entry.explanation, {
        fontFamily: FONT_BODY,
        fontSize: "18px",
        color: "#5c3a21",
        fontStyle: "bold",
        align: "center",
        wordWrap: { width: cardW - 56 }
      }).setOrigin(0.5);
      card.add(descTxt);
      let dismissed = false;
      const gotItBtn = createPillButton(this, {
        x: 0,
        y: cardH / 2 - 42,
        width: 190,
        height: 52,
        label: "Got It!",
        fillColor: COLORS.greenBtn,
        shadowColor: COLORS.greenBtnDark,
        fontSize: 24,
        onClick: () => {
          if (dismissed) return;
          dismissed = true;
          const shouldCompleteTask = this.pendingTaskCompleteAfterCard;
          if (!shouldCompleteTask) {
            this.phase = "playing";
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
            ease: "Sine.In",
            onComplete: () => {
              root.destroy(true);
              this.eduCardModal = null;
              if (shouldCompleteTask) {
                this.pendingTaskCompleteAfterCard = false;
                this.triggerTaskCompleted(this.getCurrentTask());
              } else if (this.pendingPostCardSpeech) {
                const queued = this.pendingPostCardSpeech;
                this.pendingPostCardSpeech = null;
                this.speakAs("pip", queued);
              }
            }
          });
        }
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
        ease: "Back.Out"
      });
    }
    // =========================================================================
    // SEQUENTIAL TASK TRANSITIONS
    // =========================================================================
    triggerTaskCompleted(completedTask) {
      this.phase = "task_complete";
      this.completedTasksCount += 1;
      this.redrawProgressPill();
      this.refreshTaskPanel();
      this.syncState();
      audioManager.playStar();
      this.showTaskCompletedBanner(completedTask.title);
      this.bella.setMood("celebrating", { revertAfterMs: 1700 });
      this.mascot.setMood("celebrating", { revertAfterMs: 1500 });
      this.speakAs("bella", completedTask.bellaComplete, { autoHideMs: null });
      const allTasksDone = this.completedTasksCount >= HOUSE_TASKS.length;
      if (allTasksDone) {
        this.time.delayedCall(1650, () => {
          if (!this.scene.isActive()) return;
          this.clearTaskBasket();
          this.triggerMissionCompletion();
        });
        return;
      }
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
    introduceCurrentTask() {
      const task = this.getCurrentTask();
      this.phase = "task_intro";
      this.syncState();
      this.bella.setMood("talking", { revertAfterMs: 4200 });
      this.mascot.setMood("happy");
      this.speakAs("bella", task.bellaIntro, { autoHideMs: 7500 });
      this.time.delayedCall(700, () => {
        if (!this.scene.isActive() || this._transitioning) return;
        if (this.phase === "task_intro") {
          this.phase = "playing";
          this.syncState();
        }
      });
    }
    showTaskCompletedBanner(taskTitle) {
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
      g.fillStyle(4665114, 0.22);
      g.fillRoundedRect(-bw / 2 + 4, -bh / 2 + 6, bw, bh, 24);
      drawRoundedBox(g, -bw / 2, -bh / 2, bw, bh, 24, COLORS.mintBadge, COLORS.greenBtn, 4);
      const title = this.add.text(0, -12, "Task Completed!", {
        fontFamily: FONT_DISPLAY,
        fontSize: "26px",
        color: "#269b4e"
      }).setOrigin(0.5);
      const sub = this.add.text(0, 16, taskTitle, {
        fontFamily: FONT_BODY,
        fontSize: "16px",
        color: "#5c3a21",
        fontStyle: "bold"
      }).setOrigin(0.5);
      banner.add([g, title, sub]);
      banner.setScale(0.6);
      banner.setAlpha(0);
      this.tweens.add({
        targets: banner,
        scaleX: 1,
        scaleY: 1,
        alpha: 1,
        duration: 220,
        ease: "Back.Out",
        onComplete: () => {
          this.time.delayedCall(1100, () => {
            if (!banner.active) return;
            this.tweens.add({
              targets: banner,
              y: banner.y - 18,
              alpha: 0,
              duration: 240,
              ease: "Sine.In",
              onComplete: () => {
                banner.destroy(true);
                if (this.taskBanner === banner) {
                  this.taskBanner = null;
                }
              }
            });
          });
        }
      });
    }
    // =========================================================================
    // LEVEL INTRODUCTION (BELLA & PIP)
    // =========================================================================
    createStoryIntro() {
      this.introActive = true;
      this.introIndex = 0;
      this.introLockUntil = 0;
      this.phase = "intro";
      this.mascot.setVisible(false);
      this.bella.setVisible(false);
      this.basketContainer.setVisible(false);
      const { width, height } = this.scale;
      this.introBackdrop = this.add.rectangle(width / 2, height / 2, width, height, 3877917, 0.44).setDepth(300).setInteractive();
      this.introMascot = new MascotCharacter(this, 0, 0, 310);
      this.introBella = new BellaCharacter(this, 0, 0, 310);
      this.introPipBubble = new MascotSpeechBubble(this, this.introMascot, 325);
      this.introBellaBubble = new MascotSpeechBubble(this, this.introBella, 325);
      this.introControlsGroup = this.add.container(0, 0).setDepth(335);
      this.introStepDots = [];
      const totalSteps = HOUSE_INTRO_LINES.length;
      for (let i = 0; i < totalSteps; i++) {
        const dotX = (i - (totalSteps - 1) / 2) * 18;
        const dot = this.add.circle(dotX, -42, 5, 16775399, 0.55).setStrokeStyle(1.5, 6044193, 0.8);
        this.introStepDots.push(dot);
        this.introControlsGroup.add(dot);
      }
      this.layoutIntro();
      this.renderIntroLine();
    }
    renderIntroLine() {
      if (!this.introActive || !this.introControlsGroup) return;
      const line = HOUSE_INTRO_LINES[this.introIndex];
      if (!line) {
        this.finishStoryIntro();
        return;
      }
      this.introStepDots.forEach((dot, idx) => {
        dot.setFillStyle(
          idx === this.introIndex ? COLORS.goldStar : 16775399,
          idx <= this.introIndex ? 1 : 0.45
        );
        dot.setScale(idx === this.introIndex ? 1.3 : 1);
      });
      this.introBella?.setMood(line.bellaMood);
      this.introMascot?.setMood(line.pipMood);
      if (line.speaker === "bella") {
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
        }
      });
      this.introActionBtn = btn;
      this.introControlsGroup.add(btn);
    }
    layoutIntro() {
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
        allowSideFallback: false
      });
      this.introBellaBubble?.setAvoidRects({
        minTop: 20,
        maxRight: width - 20,
        maxWidth: Math.min(340, width * 0.44),
        allowSideFallback: false
      });
      this.introPipBubble?.syncToMascot(true);
      this.introBellaBubble?.syncToMascot(true);
      this.introControlsGroup?.setPosition(width / 2, height - 46);
    }
    finishStoryIntro() {
      if (!this.introActive) return;
      this.introActive = false;
      const targets = [];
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
          ease: "Sine.Out",
          onComplete: () => {
            backdropRef?.destroy();
            mascotRef?.container.destroy(true);
            bellaRef?.container.destroy(true);
            pipBubbleRef?.container.destroy(true);
            bellaBubbleRef?.container.destroy(true);
            controlsRef?.destroy(true);
          }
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
    openPauseModal() {
      if (this.pauseModal) return;
      this.phaseBeforePause = this.phase === "paused" ? "playing" : this.phase;
      this.phase = "paused";
      this.time.paused = true;
      this.pipBubble.setPaused(true);
      this.bellaBubble.setPaused(true);
      this.syncState();
      const { width, height } = this.scale;
      const root = this.add.container(0, 0).setDepth(280);
      this.pauseModal = root;
      const backdrop = this.add.rectangle(width / 2, height / 2, width, height, 2968162, 0.48).setInteractive();
      root.add(backdrop);
      const cardW = Math.min(400, width - 36);
      const cardH = Math.min(370, height - 48);
      const card = this.add.container(width / 2, height / 2);
      root.add(card);
      const g = this.add.graphics();
      g.fillStyle(4665114, 0.25);
      g.fillRoundedRect(-cardW / 2 + 4, -cardH / 2 + 8, cardW, cardH, 28);
      drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 28, COLORS.creamPanel, COLORS.creamBorder, 5);
      card.add(g);
      const title = this.add.text(0, -cardH / 2 + 44, "Game Paused", {
        fontFamily: FONT_DISPLAY,
        fontSize: "34px",
        color: "#5c3a21"
      }).setOrigin(0.5);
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
        label: "Resume",
        fillColor: COLORS.greenBtn,
        shadowColor: COLORS.greenBtnDark,
        fontSize: 24,
        onClick: closePause
      });
      const settingsBtn = createPillButton(this, {
        x: 0,
        y: 14,
        width: 220,
        height: 50,
        label: "Sound Settings",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 21,
        onClick: () => {
          if (this.settingsModal) return;
          this.settingsModal = createSettingsModal(this, () => {
            this.settingsModal = null;
          });
        }
      });
      const restartBtn = createPillButton(this, {
        x: 0,
        y: 78,
        width: 220,
        height: 50,
        label: "Restart Level",
        fillColor: COLORS.orangeBtn,
        shadowColor: COLORS.orangeBtnDark,
        fontSize: 21,
        onClick: () => {
          root.destroy(true);
          this.pauseModal = null;
          this.scene.restart();
        }
      });
      const townBtn = createPillButton(this, {
        x: 0,
        y: 140,
        width: 220,
        height: 48,
        label: "Return to Town Map",
        fillColor: COLORS.pinkAccent,
        shadowColor: 13716328,
        fontSize: 18,
        onClick: () => {
          root.destroy(true);
          this.pauseModal = null;
          transitionToScene(this, "TownMapScene");
        }
      });
      card.add([resumeBtn, settingsBtn, restartBtn, townBtn]);
      card.setScale(0.85);
      this.tweens.add({
        targets: card,
        scaleX: 1,
        scaleY: 1,
        duration: 180,
        ease: "Back.Out"
      });
    }
    // =========================================================================
    // MISSION COMPLETION SEQUENCE
    // =========================================================================
    triggerMissionCompletion() {
      if (this._transitioning) return;
      this.phase = "celebrating";
      this._transitioning = true;
      this.syncState();
      audioManager.playComplete();
      const { width, height } = this.scale;
      const colors = [16740493, 4113517, 5089520, 16764723, 16754491, 11042811];
      for (let i = 0; i < 30; i++) {
        const piece = this.add.rectangle(
          import_phaser12.default.Math.Between(width * 0.22, width * 0.86),
          import_phaser12.default.Math.Between(height * 0.14, height * 0.45),
          12,
          8,
          colors[i % colors.length]
        ).setDepth(220);
        this.tweens.add({
          targets: piece,
          y: piece.y + import_phaser12.default.Math.Between(120, 260),
          x: piece.x + import_phaser12.default.Math.Between(-80, 80),
          angle: import_phaser12.default.Math.Between(-240, 240),
          alpha: 0,
          duration: 1050,
          ease: "Quad.Out",
          onComplete: () => piece.destroy()
        });
      }
      this.bella.setMood("celebrating", { loop: true });
      this.mascot.setMood("celebrating", { loop: true });
      this.speakAs(
        "bella",
        "Thank you so much for helping me! Our home is clean and organized!",
        { autoHideMs: null }
      );
      const stars = computeStars(this.mistakes);
      const completedList = HOUSE_REQUIRED_OBJECT_ORDER.map((id) => {
        const card = HOUSE_OBJECT_CARDS[id];
        return {
          productId: id,
          name: card.name,
          iconTextureKey: card.iconTextureKey,
          collectedQty: this.collectedAllObjects.has(id) ? 1 : 0,
          requiredQty: 1
        };
      });
      const payload = {
        level: "house",
        mistakes: this.mistakes,
        stars,
        totalUnitsCollected: this.totalObjectsCollected,
        completedList,
        tasksCompleted: this.completedTasksCount,
        totalTasks: HOUSE_TASKS.length
      };
      this.time.delayedCall(1600, () => {
        if (!this.scene.isActive()) return;
        this.speakAs("pip", "Amazing! We learned how to take care of ourselves and our home!", {
          autoHideMs: null
        });
        this.time.delayedCall(1500, () => {
          if (!this.scene.isActive()) return;
          this._transitioning = false;
          transitionToScene(this, "CompletionScene", payload);
        });
      });
    }
    // =========================================================================
    // SINGLE-SPEAKER COMIC SPEECH BUBBLE MANAGEMENT
    // =========================================================================
    speakAs(speaker, msg, options) {
      if (speaker === "pip") {
        this.bellaBubble.hide(true);
        this.pipBubble.show(msg, options);
      } else {
        this.pipBubble.hide(true);
        this.bellaBubble.show(msg, options);
      }
    }
    hideAllBubbles(immediate = false) {
      this.pipBubble.hide(immediate);
      this.bellaBubble.hide(immediate);
    }
    // =========================================================================
    // RESPONSIVE 16:9 LANDSCAPE LAYOUT
    // =========================================================================
    layout() {
      const { width, height } = this.scale;
      fitCoverBackground(this.bgImage, width, height);
      const navH = 60;
      this.topBarBg.clear();
      this.topBarBg.fillStyle(4665114, 0.12);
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
      this.taskPanelBg.fillStyle(4665114, 0.16);
      this.taskPanelBg.fillRoundedRect(3, 5, panelW, panelH, 22);
      drawRoundedBox(this.taskPanelBg, 0, 0, panelW, panelH, 22, COLORS.creamPanel, COLORS.creamBorder, 4);
      this.taskPanelContent.setPosition(panelW / 2, 4);
      this.taskPanelContent.setScale(contentScale);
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
      const signOffsetsY = [148, 285, 397];
      const signScale = Math.max(0.7, Math.min(1, shelfScaleY / 1.02));
      for (const sign of this.sectionSigns) {
        const rackX = sign.rackIndex === 0 ? leftRackX : rightRackX;
        const sy = shelfSpriteY + (signOffsetsY[sign.tierIndex] - 256) * shelfScaleY;
        sign.container.setPosition(rackX, sy);
        sign.container.setScale(signScale);
      }
      const baseItemVisualH = Math.min(68 * shelfScaleX, 56 * shelfScaleY);
      for (const node of this.itemNodes) {
        const rackX = node.def.rackIndex === 0 ? leftRackX : rightRackX;
        const tierYTex = SHELF_TIER_Y[node.def.tierIndex] + (node.def.slotYOffset ?? 0);
        const worldX = rackX + (node.def.slotXNorm - 256) * shelfScaleX;
        const worldY = shelfSpriteY + (tierYTex - 256) * shelfScaleY;
        node.homeX = worldX;
        node.homeY = worldY;
        const mult = node.def.visualScaleMult ?? 1;
        const itemScale = baseItemVisualH * mult / node.def.bodyHeightPx;
        node.baseScale = itemScale;
        if (!node.collected && !node.isDragging) {
          node.container.setPosition(worldX, worldY);
          node.sprite.setScale(itemScale);
        }
      }
      const pipX = Math.max(60, panelX + panelW * 0.28);
      const bellaX = Math.max(pipX + Math.max(82, helperH * 0.72), panelX + panelW * 0.8);
      const charY = height - 6;
      this.mascot.setLayout(pipX, charY, helperH);
      this.bella.setLayout(bellaX, charY, helperH * 1.04);
      const basketW = Math.min(width * 0.18, 200);
      const basketScale = basketW / 512;
      this.basketSprite.setScale(basketScale);
      this.basketIconsContainer.setPosition(0, -basketScale * 145);
      const basketX = width - Math.max(114, basketW * 0.62);
      this.basketContainer.setPosition(basketX, height - 34);
      const commonAvoid = {
        listRight: panelX + panelW,
        listBottom: panelY + panelH,
        shelfLeft: leftRackX - rackW / 2,
        shelfBottom: rackBottomY,
        basketLeft: basketX - Math.max(108, basketW * 0.6)
      };
      this.pipBubble.setAvoidRects(commonAvoid);
      this.bellaBubble.setAvoidRects({
        ...commonAvoid,
        maxRight: basketX - Math.max(114, basketW * 0.62)
      });
      this.pipBubble.syncToMascot(true);
      this.bellaBubble.syncToMascot(true);
      if (this.introActive) {
        this.layoutIntro();
      }
      this.syncState();
    }
    syncState() {
      updateGameState({
        screen: "playing",
        sceneName: "FamilyHouse",
        score: this.totalObjectsCollected,
        progress: `${this.completedTasksCount}/${HOUSE_TASKS.length}`,
        collected: Array.from(this.collectedAllObjects),
        mistakes: this.mistakes,
        stars: computeStars(this.mistakes),
        phase: this.phase,
        player: {
          x: Math.round(this.mascot.container.x),
          y: Math.round(this.mascot.container.y)
        }
      });
    }
    update() {
      this.pipBubble?.syncToMascot();
      this.bellaBubble?.syncToMascot();
      if (this.introActive) {
        this.introPipBubble?.syncToMascot();
        this.introBellaBubble?.syncToMascot();
      }
    }
  };

  // src/scenes/BusStationScene.ts
  var import_phaser14 = __toESM(require_phaser_global());

  // src/data/busStationData.ts
  var BUS_INTRO_LINES = [
    {
      speaker: "ellie",
      text: "Hello, Pip! Welcome to our bus station!",
      ellieMood: "happy",
      pipMood: "happy"
    },
    {
      speaker: "pip",
      text: "Wow! There are so many buses here!",
      ellieMood: "happy",
      pipMood: "excited"
    },
    {
      speaker: "ellie",
      text: "We're going to visit the town park today. First, let's learn how to travel safely and responsibly!",
      ellieMood: "curious",
      pipMood: "happy"
    },
    {
      speaker: "pip",
      text: "That sounds fun! Let's go!",
      ellieMood: "appreciative",
      pipMood: "excited"
    },
    {
      speaker: "ellie",
      text: "I'll show you different situations on our trip. You can help me decide what we should do!",
      ellieMood: "excited",
      pipMood: "happy"
    }
  ];
  var BUS_ACTIVITIES = [
    {
      id: 1,
      envId: "entrance",
      title: "Cross the Road Safely",
      question: "Look, Pip! The bus station is across the road. Should we run across or wait until it is safe?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "run", label: "Run across the road" },
        { id: "wait", label: "Wait and cross safely" }
      ],
      correctChoiceId: "wait",
      incorrectFeedback: "Running across the road can be dangerous. Let's use the crossing, check both ways, and wait with a trusted adult until traffic stops.",
      incorrectEllieMood: "thoughtful",
      correctFeedback: "That's a safe decision! We use the crossing, check both directions, and cross with a trusted adult only when cars stop.",
      correctEllieMood: "appreciative",
      learningObjective: "Pedestrian safety"
    },
    {
      id: 2,
      envId: "interior",
      title: "Wait in the Queue",
      question: "Look at all these passengers, Pip! Should we go straight to the front or wait for our turn?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "queue", label: "Join the end of the queue" },
        { id: "cut", label: "Go straight to the front" }
      ],
      correctChoiceId: "queue",
      incorrectFeedback: "Everyone deserves a turn. Going ahead of others isn't fair. Let's wait patiently in line.",
      incorrectEllieMood: "confused",
      correctFeedback: "Wonderful choice! Waiting for our turn in line shows patience and respect for other people.",
      correctEllieMood: "appreciative",
      learningObjective: "Patience, fairness, and discipline"
    },
    {
      id: 3,
      envId: "interior",
      title: "Purchase a Bus Ticket",
      question: "We need a ticket to travel on this bus. Should we buy a ticket or get on without one?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "skip", label: "Get on without a ticket" },
        { id: "buy", label: "Buy a bus ticket" }
      ],
      correctChoiceId: "buy",
      incorrectFeedback: "We need to follow the ticket rules before traveling. Let's get our ticket at the counter first.",
      incorrectEllieMood: "thoughtful",
      correctFeedback: "Great thinking, Pip! Getting a valid ticket is honest and part of being a responsible passenger.",
      correctEllieMood: "excited",
      learningObjective: "Honesty and following transportation rules"
    },
    {
      id: 4,
      envId: "interior",
      title: "Understand Station Signs",
      question: "Look at this sign, Pip! What do you think it means?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "no_litter", label: "We should not throw rubbish here" },
        { id: "allow_litter", label: "We can throw rubbish here" }
      ],
      correctChoiceId: "no_litter",
      incorrectFeedback: "Not quite! The red circle and line mean littering is not allowed here.",
      incorrectEllieMood: "confused",
      correctFeedback: "You handled that really well! Signs help us understand important rules and keep public places clean.",
      correctEllieMood: "appreciative",
      learningObjective: "Understanding public signs and symbols"
    },
    {
      id: 5,
      envId: "interior",
      title: "Return a Lost Item",
      question: "Hey, Pip! Look what I found on the bench\u2014a cool superhero action figure! Should we keep it or help find its owner?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "keep", label: "Keep the action figure" },
        { id: "return", label: "Help return it to its owner" }
      ],
      correctChoiceId: "return",
      incorrectFeedback: "Imagine how sad its owner might feel. We shouldn't keep things that belong to someone else. Let's bring it to Lost and Found.",
      incorrectEllieMood: "thoughtful",
      correctFeedback: "That was very thoughtful, Pip! Returning lost belongings to the station desk is kind and honest.",
      correctEllieMood: "excited",
      npcThankYou: {
        speaker: "young_passenger",
        text: "Thank you so much! I thought I had lost my favorite toy!"
      },
      learningObjective: "Honesty, empathy, and responsibility"
    },
    {
      id: 6,
      envId: "interior",
      title: "Keep the Station Clean",
      question: "I've finished my snack! Should I leave this wrapper on the bench or put it in the bin?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "bin", label: "Put the wrapper in the bin" },
        { id: "bench", label: "Leave the wrapper on the bench" }
      ],
      correctChoiceId: "bin",
      incorrectFeedback: "Leaving rubbish behind makes the station dirty. Public places belong to everyone, so we should take care of them.",
      incorrectEllieMood: "confused",
      correctFeedback: "You're becoming a responsible traveler! Putting rubbish in the bin keeps our station clean for everyone.",
      correctEllieMood: "appreciative",
      learningObjective: "Cleanliness and environmental responsibility"
    },
    {
      id: 7,
      envId: "boarding",
      title: "Wait Behind the Safety Line",
      question: "Our bus is coming! Should we move closer to it or wait behind the safety line?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "closer", label: "Move closer to the moving bus" },
        { id: "behind_line", label: "Wait behind the safety line" }
      ],
      correctChoiceId: "behind_line",
      incorrectFeedback: "Moving buses can be dangerous. We should always stay behind the yellow line until the bus stops completely.",
      incorrectEllieMood: "thoughtful",
      correctFeedback: "That's a safe decision! Waiting behind the yellow safety line keeps us safe until the bus stops.",
      correctEllieMood: "appreciative",
      learningObjective: "Vehicle safety and patience"
    },
    {
      id: 8,
      envId: "boarding",
      title: "Let Passengers Exit First",
      question: "Our bus is here and some passengers are getting off. Should we get on now or let them leave first?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "let_exit", label: "Let passengers exit first" },
        { id: "rush_on", label: "Get on immediately" }
      ],
      correctChoiceId: "let_exit",
      incorrectFeedback: "Let's not rush. Passengers inside need enough space to step off the bus safely first.",
      incorrectEllieMood: "confused",
      correctFeedback: "Excellent manners! Letting passengers exit first makes boarding smoother and safer for everyone.",
      correctEllieMood: "excited",
      learningObjective: "Respect, patience, and safe boarding"
    },
    {
      id: 9,
      envId: "bus_interior",
      title: "Offer a Seat Kindly",
      question: "Look, Pip! That elderly passenger needs a seat, and you're able to move to another seat. What should we do?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "keep_seat", label: "Keep our seat without offering help" },
        { id: "offer_seat", label: "Offer our seat to the passenger" }
      ],
      correctChoiceId: "offer_seat",
      incorrectFeedback: "When we're able to, offering our seat to someone who needs it more is a very kind thing to do.",
      incorrectEllieMood: "thoughtful",
      correctFeedback: "That was so kind of you, Pip! Helping others when we can makes their bus ride much more comfortable.",
      correctEllieMood: "appreciative",
      npcThankYou: {
        speaker: "elderly_passenger",
        text: "Thank you, little friend. That's very kind of you!"
      },
      learningObjective: "Kindness, empathy, and respect"
    },
    {
      id: 10,
      envId: "bus_interior",
      title: "Recognize the Destination",
      question: "We're going to the town park, Pip. This stop sign says School. Should we get off here or wait for the park?",
      ellieQuestionMood: "curious",
      choices: [
        { id: "wait_park", label: "Wait for the town park" },
        { id: "get_off_school", label: "Get off at the school" }
      ],
      correctChoiceId: "wait_park",
      incorrectFeedback: "That's not our destination. We should always check the stop sign carefully before leaving the bus.",
      incorrectEllieMood: "confused",
      correctFeedback: "Great thinking, Pip! Checking destination signs helps us get off at the right stop. Next stop: Town Park!",
      correctEllieMood: "celebrating",
      learningObjective: "Observation, navigation, and attention"
    }
  ];
  var BUS_FINALE_LINES = [
    {
      speaker: "ellie",
      text: "Thank you, Pip! You made wonderful decisions today. You've learned how to be a safe, kind, and responsible traveler!",
      ellieMood: "celebrating",
      pipMood: "happy"
    },
    {
      speaker: "pip",
      text: "That was a fun adventure! Now I know how to travel safely and help others!",
      ellieMood: "appreciative",
      pipMood: "celebrating"
    }
  ];
  var BUS_LEARNING_SUMMARY = [
    "Road and bus safety",
    "Patience and discipline",
    "Honesty and responsibility",
    "Understanding public signs",
    "Keeping public places clean",
    "Kindness and empathy",
    "Recognizing destinations"
  ];
  var BUS_BACKGROUNDS = [
    "bus_env_entrance",
    "bus_env_interior",
    "bus_env_boarding",
    "bus_env_bus_interior",
    "bus_env_town_park"
  ];
  var BUS_STATIC_SPRITES = [
    "ellie_happy",
    "npc_ticket_clerk",
    "npc_passenger_1",
    "npc_passenger_2",
    "npc_young_passenger",
    "npc_elderly_passenger",
    "prop_town_bus",
    "prop_town_car",
    "prop_action_figure",
    "prop_bus_ticket",
    "prop_rubbish_bin",
    "prop_snack_wrapper",
    "prop_no_littering_sign",
    "badge_smart_traveler"
  ];

  // src/ui/EllieHelper.ts
  var import_phaser13 = __toESM(require_phaser_global());
  var ELLIE_METRICS = {
    ellie_idle_anim: {
      textureKey: "ellie_idle_anim",
      earToFootPx: 476
    },
    ellie_celebrate_anim: {
      textureKey: "ellie_celebrate_anim",
      earToFootPx: 491
    },
    ellie_happy: {
      textureKey: "ellie_happy",
      earToFootPx: 504
    },
    ellie_expressions_sheet: {
      textureKey: "ellie_expressions_sheet",
      earToFootPx: 384
    }
  };
  var EXPRESSION_FRAME_MAP = {
    curious: 0,
    thoughtful: 1,
    confused: 2,
    appreciative: 4,
    excited: 5
  };
  function registerEllieAnimations(scene) {
    const anims = scene.anims;
    if (!anims.exists("ellie_idle") && scene.textures.exists("ellie_idle_anim")) {
      anims.create({
        key: "ellie_idle",
        frames: anims.generateFrameNumbers("ellie_idle_anim", { start: 0, end: 26 }),
        frameRate: 10,
        repeat: -1
      });
    }
    if (!anims.exists("ellie_celebrate_loop") && scene.textures.exists("ellie_celebrate_anim")) {
      anims.create({
        key: "ellie_celebrate_loop",
        frames: anims.generateFrameNumbers("ellie_celebrate_anim", { start: 0, end: 26 }),
        frameRate: 11,
        repeat: -1
      });
    }
    if (!anims.exists("ellie_celebrate_once") && scene.textures.exists("ellie_celebrate_anim")) {
      anims.create({
        key: "ellie_celebrate_once",
        frames: anims.generateFrameNumbers("ellie_celebrate_anim", {
          frames: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26]
        }),
        frameRate: 13,
        repeat: 0
      });
    }
  }
  var EllieCharacter = class {
    constructor(scene, x, y, depth = 30) {
      this.mood = "happy";
      this.targetBodyHeight = 180;
      this.currentTextureKey = "ellie_idle_anim";
      this.revertTimer = null;
      this.reactionTween = null;
      this.poseMotionTween = null;
      this.destroyed = false;
      this.scene = scene;
      registerEllieAnimations(scene);
      this.container = scene.add.container(x, y).setDepth(depth);
      const initTex = scene.textures.exists("ellie_idle_anim") ? "ellie_idle_anim" : "ellie_happy";
      this.currentTextureKey = initTex;
      this.sprite = scene.add.sprite(0, 0, initTex, 0).setOrigin(0.5, 1);
      this.container.add(this.sprite);
      this.sprite.setInteractive({ useHandCursor: true });
      this.sprite.on("pointerdown", () => {
        if (this.destroyed) return;
        this.playTapReaction();
      });
      scene.events.once(import_phaser13.default.Scenes.Events.SHUTDOWN, () => {
        this.cleanup();
      });
      this.setMood("happy");
    }
    setLayout(x, y, targetBodyHeight) {
      this.container.setPosition(x, y);
      this.targetBodyHeight = targetBodyHeight;
      this.applyScale();
    }
    setVisible(visible) {
      this.container.setVisible(visible);
      return this;
    }
    setDepth(depth) {
      this.container.setDepth(depth);
      return this;
    }
    getMood() {
      return this.mood;
    }
    getBodyHeight() {
      return this.targetBodyHeight;
    }
    setMood(mood, options) {
      if (this.destroyed) return;
      this.clearRevertTimer();
      this.stopPoseMotion();
      this.sprite.off(import_phaser13.default.Animations.Events.ANIMATION_COMPLETE);
      this.mood = mood;
      if (mood === "happy") {
        if (this.scene.anims.exists("ellie_idle")) {
          this.currentTextureKey = "ellie_idle_anim";
          this.applyScale();
          this.sprite.play("ellie_idle", true);
        } else {
          this.sprite.stop();
          this.currentTextureKey = "ellie_happy";
          this.sprite.setTexture("ellie_happy");
          this.applyScale();
        }
        return;
      }
      if (mood === "celebrating") {
        if (this.scene.anims.exists("ellie_celebrate_loop")) {
          this.currentTextureKey = "ellie_celebrate_anim";
          this.applyScale();
          this.playReactionBounce(1.07, 0.94, 120);
          if (options?.loop) {
            this.sprite.play("ellie_celebrate_loop", true);
          } else {
            this.sprite.play("ellie_celebrate_once");
            this.sprite.once(
              import_phaser13.default.Animations.Events.ANIMATION_COMPLETE,
              (anim) => {
                if (!this.destroyed && this.mood === "celebrating" && anim.key === "ellie_celebrate_once") {
                  this.setMood("happy");
                }
              }
            );
            this.scheduleRevert(mood, options?.revertAfterMs);
          }
        } else {
          this.sprite.stop();
          this.currentTextureKey = "ellie_expressions_sheet";
          this.sprite.setTexture("ellie_expressions_sheet", 6);
          this.applyScale();
          this.playReactionBounce(1.08, 0.93, 120);
        }
        return;
      }
      this.sprite.stop();
      const frameIdx = EXPRESSION_FRAME_MAP[mood];
      this.currentTextureKey = "ellie_expressions_sheet";
      this.sprite.setTexture("ellie_expressions_sheet", frameIdx);
      this.applyScale();
      if (mood === "curious") {
        this.playReactionBounce(1.04, 0.97, 110);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          angle: { from: -2, to: 2 },
          duration: 600,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
      } else if (mood === "thoughtful") {
        this.playReactionBounce(1.03, 0.98, 120);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          angle: { from: -2.2, to: 2.2 },
          duration: 720,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
      } else if (mood === "confused") {
        this.playReactionBounce(1.04, 0.96, 110);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          angle: { from: -3.5, to: 3.5 },
          duration: 240,
          yoyo: true,
          repeat: 2,
          ease: "Sine.InOut",
          onComplete: () => {
            if (!this.destroyed) this.sprite.setAngle(0);
          }
        });
      } else if (mood === "appreciative") {
        this.playReactionBounce(1.06, 0.95, 120);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          y: { from: 0, to: -4 },
          duration: 440,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
      } else if (mood === "excited") {
        this.playReactionBounce(1.08, 0.93, 120);
        this.poseMotionTween = this.scene.tweens.add({
          targets: this.sprite,
          y: { from: 0, to: -6 },
          duration: 300,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
      }
      this.scheduleRevert(mood, options?.revertAfterMs);
    }
    scheduleRevert(expectedMood, revertAfterMs) {
      if (revertAfterMs && revertAfterMs > 0) {
        this.revertTimer = this.scene.time.delayedCall(revertAfterMs, () => {
          if (!this.destroyed && this.mood === expectedMood) {
            this.setMood("happy");
          }
        });
      }
    }
    stopPoseMotion() {
      if (this.poseMotionTween) {
        this.poseMotionTween.stop();
        this.poseMotionTween = null;
      }
      this.sprite.setPosition(0, 0);
      this.sprite.setAngle(0);
    }
    playTapReaction() {
      if (this.mood === "celebrating") {
        this.playReactionBounce(1.07, 0.94, 110);
        return;
      }
      this.playReactionBounce(1.06, 0.95, 110);
    }
    playReactionBounce(sx, sy, duration) {
      if (this.reactionTween) {
        this.reactionTween.stop();
        this.reactionTween = null;
      }
      this.container.setScale(1, 1);
      this.reactionTween = this.scene.tweens.add({
        targets: this.container,
        scaleX: sx,
        scaleY: sy,
        duration,
        yoyo: true,
        ease: "Sine.Out",
        onComplete: () => {
          if (!this.destroyed) {
            this.container.setScale(1, 1);
          }
          this.reactionTween = null;
        }
      });
    }
    applyScale() {
      const metrics = ELLIE_METRICS[this.currentTextureKey] ?? ELLIE_METRICS.ellie_happy;
      const scale = this.targetBodyHeight / metrics.earToFootPx;
      this.sprite.setScale(scale);
    }
    clearRevertTimer() {
      if (this.revertTimer) {
        this.revertTimer.remove(false);
        this.revertTimer = null;
      }
    }
    cleanup() {
      this.destroyed = true;
      this.clearRevertTimer();
      this.stopPoseMotion();
      if (this.reactionTween) {
        this.reactionTween.stop();
        this.reactionTween = null;
      }
      this.sprite.off(import_phaser13.default.Animations.Events.ANIMATION_COMPLETE);
    }
  };

  // src/scenes/BusStationScene.ts
  var ENV_BG_MAP = {
    entrance: "bus_env_entrance",
    interior: "bus_env_interior",
    boarding: "bus_env_boarding",
    bus_interior: "bus_env_bus_interior",
    town_park: "bus_env_town_park"
  };
  var BusStationScene = class extends import_phaser14.default.Scene {
    constructor() {
      super({ key: "BusStationScene" });
      this._transitioning = false;
      // Core isolated Bus Station state
      this.phase = "intro";
      this.phaseBeforePause = "decision";
      this.introIndex = 0;
      this.finaleIndex = 0;
      this.currentActivityIndex = 0;
      this.completedActivities = /* @__PURE__ */ new Set();
      this.hasTicket = false;
      this.mistakes = 0;
      this.inputLocked = false;
      this.currentEnv = "entrance";
      this.npcBubble = null;
      // Dynamic environment objects (rebuilt cleanly per activity/environment)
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
      // Modals
      this.pauseModal = null;
      this.settingsModal = null;
      this.pausedTweens = [];
      // Cached layout metrics
      this.topBarH = 64;
      this.bottomBarH = 108;
    }
    init() {
      this._transitioning = false;
    }
    preload() {
      const needsLoad = !this.textures.exists("bus_env_entrance") || !this.textures.exists("ellie_happy") || !this.textures.exists("prop_town_bus");
      if (needsLoad) {
        const { width, height } = this.scale;
        this.cameras.main.setBackgroundColor(COLORS.creamPanel);
        this.add.text(width / 2, height / 2, "Arriving at the Bus Station...", {
          fontFamily: FONT_DISPLAY,
          fontSize: "30px",
          color: "#5c3a21"
        }).setOrigin(0.5);
      }
      const queueImage = (key, url) => {
        if (!this.textures.exists(key)) {
          this.load.image(key, url);
        }
      };
      const queueSheet = (key, url) => {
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
      queueSheet("ellie_idle_anim", "assets/sprites/ellie_idle_anim_8x4.png");
      queueSheet("ellie_celebrate_anim", "assets/sprites/ellie_celebrate_anim_8x4.png");
      queueSheet("ellie_expressions_sheet", "assets/sprites/ellie_expressions_sheet_4x2.png");
    }
    create() {
      player.begin("bus_station");
      if (!this.textures.exists("bus_env_entrance") || !this.textures.exists("ellie_happy")) {
        this.cameras.main.setBackgroundColor(COLORS.creamPanel);
        this.scene.start("TownMapScene");
        return;
      }
      this._transitioning = false;
      this.phase = "intro";
      this.phaseBeforePause = "decision";
      this.introIndex = 0;
      this.finaleIndex = 0;
      this.currentActivityIndex = 0;
      this.completedActivities = /* @__PURE__ */ new Set();
      this.hasTicket = false;
      this.mistakes = 0;
      this.inputLocked = false;
      this.currentEnv = "entrance";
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
      this.bgImage = this.add.image(width / 2, height / 2, ENV_BG_MAP.entrance).setDepth(0);
      fitCoverBackground(this.bgImage, width, height);
      this.stageLayer = this.add.container(0, 0).setDepth(15);
      this.fxLayer = this.add.container(0, 0).setDepth(48);
      this.envTransitionOverlay = this.add.rectangle(width / 2, height / 2, width, height, 16775399, 0).setDepth(55);
      this.pip = new MascotCharacter(this, width * 0.35, height * 0.78, 32);
      this.ellie = new EllieCharacter(this, width * 0.65, height * 0.78, 32);
      this.pipBubble = new MascotSpeechBubble(this, this.pip, 64);
      this.ellieBubble = new MascotSpeechBubble(this, this.ellie, 64);
      this.buildTopBar();
      this.buildBottomPanel();
      const onResize = () => this.layout();
      this.scale.on("resize", onResize);
      this.events.once(import_phaser14.default.Scenes.Events.SHUTDOWN, () => {
        this.scale.off("resize", onResize);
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
    buildTopBar() {
      this.topBarBg = this.add.graphics().setDepth(70);
      this.backBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 112,
        height: 44,
        label: "Back",
        fillColor: COLORS.orangeBtn,
        shadowColor: COLORS.orangeBtnDark,
        fontSize: 20,
        onClick: () => {
          if (this.phase === "paused" || this._transitioning) return;
          transitionToScene(this, "TownMapScene");
        }
      }).setDepth(75);
      this.titleText = this.add.text(0, 0, "Bus Station Adventure", {
        fontFamily: FONT_DISPLAY,
        fontSize: "26px",
        color: "#5c3a21"
      }).setOrigin(0, 0.5).setDepth(75);
      this.progressContainer = this.add.container(0, 0).setDepth(75);
      this.progressText = this.add.text(0, -11, "Activity 1 of 10", {
        fontFamily: FONT_DISPLAY,
        fontSize: "18px",
        color: "#2a6f97"
      }).setOrigin(0.5);
      this.progressBarBg = this.add.graphics();
      this.progressBarFill = this.add.graphics();
      this.progressContainer.add([this.progressBarBg, this.progressBarFill, this.progressText]);
      this.ticketHudBadge = this.add.container(0, 0).setDepth(76).setVisible(false);
      const tBg = this.add.graphics();
      drawRoundedBox(tBg, -52, -19, 104, 38, 16, 16774084, COLORS.orangeBtn, 2.5);
      const tIcon = this.add.image(-28, 0, "prop_bus_ticket").setScale(34 / 256);
      const tLabel = this.add.text(14, 0, "Ticket", {
        fontFamily: FONT_DISPLAY,
        fontSize: "16px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      this.ticketHudBadge.add([tBg, tIcon, tLabel]);
      this.pauseBtn = createPillButton(this, {
        x: 0,
        y: 0,
        width: 112,
        height: 44,
        label: "Pause",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 20,
        onClick: () => {
          if (this.phase === "paused" || this._transitioning) return;
          this.openPauseModal();
        }
      }).setDepth(75);
      this.updateProgressHud();
    }
    buildBottomPanel() {
      this.bottomPanelBg = this.add.graphics().setDepth(70);
      this.bottomActionContainer = this.add.container(0, 0).setDepth(75);
    }
    updateProgressHud() {
      const completed = this.completedActivities.size;
      const displayNum = Math.min(BUS_ACTIVITIES.length, this.currentActivityIndex + 1);
      const label = this.phase === "intro" ? "Getting Ready!" : this.phase === "finale" ? "10 of 10 Completed!" : `Activity ${displayNum} of ${BUS_ACTIVITIES.length}`;
      this.progressText.setText(label);
      const barW = 186;
      const barH = 14;
      this.progressBarBg.clear();
      drawRoundedBox(this.progressBarBg, -barW / 2, 6, barW, barH, 7, 15261649, COLORS.creamBorder, 2);
      this.progressBarFill.clear();
      if (completed > 0) {
        const fillW = Math.max(12, (barW - 4) * completed / BUS_ACTIVITIES.length);
        this.progressBarFill.fillStyle(COLORS.greenBtn, 1);
        this.progressBarFill.fillRoundedRect(-barW / 2 + 2, 8, fillW, barH - 4, 5);
      }
      this.ticketHudBadge.setVisible(this.hasTicket);
    }
    clearBottomActions() {
      this.bottomActionContainer.removeAll(true);
      this.choiceButtons = [];
      this.statusLabel = null;
    }
    showBottomSingleButton(label, fillColor, shadowColor, onClick) {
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
          if (this.phase === "paused" || this.inputLocked || this._transitioning) return;
          onClick();
        }
      });
      this.bottomActionContainer.add(btn);
    }
    showBottomStatusMessage(text) {
      this.clearBottomActions();
      const lbl = this.add.text(0, 0, text, {
        fontFamily: FONT_DISPLAY,
        fontSize: this.scale.width < 900 ? "20px" : "23px",
        color: "#5c3a21",
        align: "center"
      }).setOrigin(0.5);
      this.statusLabel = lbl;
      this.bottomActionContainer.add(lbl);
    }
    showDecisionChoices(activity) {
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
    createChoiceCardButton(x, y, width, height, label, fontSize, onClick) {
      const container = this.add.container(x, y);
      const radius = 22;
      const g = this.add.graphics();
      g.fillStyle(2781079, 1);
      g.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, radius);
      g.fillStyle(4891615, 1);
      g.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
      g.fillStyle(16777215, 0.22);
      g.fillRoundedRect(-width / 2 + 10, -height / 2 + 4, width - 20, height * 0.34, radius * 0.6);
      g.lineStyle(3.5, 16777215, 0.92);
      g.strokeRoundedRect(-width / 2, -height / 2, width, height, radius);
      const txt = this.add.text(0, -1, label, {
        fontFamily: FONT_BODY,
        fontSize: `${fontSize}px`,
        color: "#ffffff",
        fontStyle: "bold",
        stroke: "#244661",
        strokeThickness: 3,
        align: "center",
        wordWrap: { width: width - 28, useAdvancedWrap: true }
      }).setOrigin(0.5);
      container.add([g, txt]);
      container.setSize(width, height + 6);
      container.setInteractive({ useHandCursor: true });
      let pressed = false;
      container.on("pointerover", () => {
        if (this.inputLocked || this.phase !== "decision") return;
        this.tweens.add({
          targets: container,
          scaleX: 1.03,
          scaleY: 1.03,
          duration: 100,
          ease: "Back.Out"
        });
      });
      container.on("pointerout", () => {
        if (pressed) return;
        this.tweens.add({
          targets: container,
          scaleX: 1,
          scaleY: 1,
          duration: 100,
          ease: "Sine.Out"
        });
      });
      container.on("pointerdown", () => {
        if (pressed || this.inputLocked || this.phase !== "decision" || this._transitioning) return;
        pressed = true;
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
          ease: "Sine.InOut",
          onComplete: () => {
            onClick();
          }
        });
      });
      return container;
    }
    // =========================================================================
    // SPEECH BUBBLE HELPERS (STRICTLY ONE SPEAKER AT A TIME)
    // =========================================================================
    hideAllBubbles(immediate = false) {
      this.pipBubble?.hide(immediate);
      this.ellieBubble?.hide(immediate);
      this.npcBubble?.hide(immediate);
    }
    speakEllie(text) {
      this.pipBubble.hide(true);
      this.npcBubble?.hide(true);
      this.ellieBubble.show(text, { autoHideMs: null });
      this.ellieBubble.syncToMascot(true);
    }
    speakPip(text) {
      this.ellieBubble.hide(true);
      this.npcBubble?.hide(true);
      this.pipBubble.show(text, { autoHideMs: null });
      this.pipBubble.syncToMascot(true);
    }
    speakNpc(proxy, text) {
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
    applyBubbleBounds(bubble) {
      const { width } = this.scale;
      bubble.setAvoidRects({
        minTop: this.topBarH + 8,
        maxRight: width - 16,
        maxWidth: Math.min(340, Math.max(220, width * 0.38)),
        allowSideFallback: false
      });
    }
    // =========================================================================
    // INTRODUCTION SEQUENCE
    // =========================================================================
    setupEnvironmentForIntro() {
      this.setEnvironmentImmediate("entrance");
      this.buildEntranceEnvironment(false);
      this.positionCharactersForActivity(0);
    }
    showIntroStep(idx) {
      this.phase = "intro";
      this.introIndex = idx;
      this.inputLocked = false;
      const line = BUS_INTRO_LINES[idx];
      if (!line) {
        this.startActivity(0);
        return;
      }
      if (line.ellieMood) this.ellie.setMood(line.ellieMood);
      if (line.pipMood) this.pip.setMood(line.pipMood);
      if (line.speaker === "ellie") {
        this.speakEllie(line.text);
      } else {
        this.speakPip(line.text);
      }
      const isLast = idx >= BUS_INTRO_LINES.length - 1;
      this.showBottomSingleButton(
        isLast ? "Let's Go!" : "Next",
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
    startActivity(index) {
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
    stageActivityScene(activity) {
      this.phase = "decision";
      this.inputLocked = false;
      this.buildActivityStageProps(activity.id);
      this.positionCharactersForActivity(activity.id);
      this.pip.setMood("happy");
      this.ellie.setMood(activity.ellieQuestionMood);
      this.updateProgressHud();
      this.speakEllie(activity.question);
      this.showDecisionChoices(activity);
      this.syncGameState();
    }
    handleChoiceSelected(activity, choiceId) {
      const isCorrect = choiceId === activity.correctChoiceId;
      this.clearBottomActions();
      if (!isCorrect) {
        this.phase = "incorrect_feedback";
        this.mistakes += 1;
        audioManager.playWrong();
        this.ellie.setMood(activity.incorrectEllieMood);
        this.pip.setMood("thinking");
        this.speakEllie(activity.incorrectFeedback);
        this.inputLocked = false;
        this.showBottomSingleButton("Try Again", COLORS.orangeBtn, COLORS.orangeBtnDark, () => {
          this.phase = "decision";
          this.pip.setMood("happy");
          this.ellie.setMood(activity.ellieQuestionMood);
          this.speakEllie(activity.question);
          this.showDecisionChoices(activity);
          this.syncGameState();
        });
        this.syncGameState();
        return;
      }
      this.phase = "consequence";
      this.inputLocked = true;
      audioManager.playCorrect();
      this.ellie.setMood(activity.correctEllieMood);
      this.pip.setMood("excited");
      this.speakEllie(activity.correctFeedback);
      this.showBottomStatusMessage("Great choice! Watch what happens...");
      this.syncGameState();
      this.playVisualConsequence(activity, () => {
        if (this._transitioning) return;
        if (!this.completedActivities.has(activity.id)) {
          this.completedActivities.add(activity.id);
        }
        this.updateProgressHud();
        this.phase = "ready_continue";
        this.inputLocked = false;
        const isLastActivity = this.currentActivityIndex >= BUS_ACTIVITIES.length - 1;
        this.showBottomSingleButton(
          isLastActivity ? "Arrive at Town Park!" : "Continue",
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
    clearEnvObjects() {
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
    setEnvironmentImmediate(envId) {
      this.currentEnv = envId;
      this.bgImage.setTexture(ENV_BG_MAP[envId]);
      this.fitStageBackground();
    }
    transitionEnvironment(nextEnv, onReady) {
      this.tweens.add({
        targets: this.envTransitionOverlay,
        alpha: 1,
        duration: 240,
        ease: "Sine.InOut",
        onComplete: () => {
          this.clearEnvObjects();
          this.setEnvironmentImmediate(nextEnv);
          onReady();
          this.tweens.add({
            targets: this.envTransitionOverlay,
            alpha: 0,
            duration: 280,
            ease: "Sine.InOut"
          });
        }
      });
    }
    addEnvTimer(delayMs, callback) {
      const t = this.time.delayedCall(delayMs, callback);
      this.envTimers.push(t);
      return t;
    }
    stageX(rx) {
      return this.scale.width * rx;
    }
    stageY(ry) {
      const playH = this.scale.height - this.topBarH - this.bottomBarH;
      return this.topBarH + playH * ry;
    }
    charHeight(mult = 1) {
      const playH = this.scale.height - this.topBarH - this.bottomBarH;
      return Math.min(188, Math.max(96, playH * 0.36)) * mult;
    }
    buildActivityStageProps(activityId) {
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
    positionCharactersForActivity(activityId) {
      const h = this.charHeight();
      this.pip.container.setScale(1).setAngle(0).setAlpha(1);
      this.ellie.container.setScale(1).setAngle(0).setAlpha(1);
      if (activityId === 0 || activityId === 1) {
        this.pip.setLayout(this.stageX(0.36), this.stageY(0.95), h);
        this.ellie.setLayout(this.stageX(0.62), this.stageY(0.95), h * 1.04);
      } else if (activityId === 2) {
        this.pip.setLayout(this.stageX(0.62), this.stageY(0.88), h);
        this.ellie.setLayout(this.stageX(0.76), this.stageY(0.88), h * 1.04);
      } else if (activityId === 3) {
        this.pip.setLayout(this.stageX(0.34), this.stageY(0.86), h);
        this.ellie.setLayout(this.stageX(0.5), this.stageY(0.88), h * 1.04);
      } else if (activityId === 4) {
        this.pip.setLayout(this.stageX(0.28), this.stageY(0.88), h);
        this.ellie.setLayout(this.stageX(0.46), this.stageY(0.88), h * 1.04);
      } else if (activityId === 5) {
        this.pip.setLayout(this.stageX(0.26), this.stageY(0.88), h);
        this.ellie.setLayout(this.stageX(0.45), this.stageY(0.88), h * 1.04);
      } else if (activityId === 6) {
        this.pip.setLayout(this.stageX(0.28), this.stageY(0.88), h);
        this.ellie.setLayout(this.stageX(0.46), this.stageY(0.88), h * 1.04);
      } else if (activityId === 7 || activityId === 8) {
        this.pip.setLayout(this.stageX(0.27), this.stageY(0.95), h);
        this.ellie.setLayout(this.stageX(0.43), this.stageY(0.95), h * 1.04);
      } else if (activityId === 9) {
        this.pip.setLayout(this.stageX(0.34), this.stageY(0.86), h * 0.96);
        this.ellie.setLayout(this.stageX(0.54), this.stageY(0.92), h * 1.02);
      } else if (activityId === 10) {
        this.pip.setLayout(this.stageX(0.34), this.stageY(0.9), h * 0.96);
        this.ellie.setLayout(this.stageX(0.64), this.stageY(0.9), h * 1.02);
      }
      this.pip.setVisible(true);
      this.ellie.setVisible(true);
      this.pipBubble.syncToMascot(true);
      this.ellieBubble.syncToMascot(true);
    }
    // --- Environment A: Bus Station Entrance ---
    buildEntranceEnvironment(withTraffic) {
      const { width } = this.scale;
      const sigX = this.stageX(0.75);
      const sigY = this.stageY(0.76);
      const sigContainer = this.add.container(sigX, sigY).setDepth(22);
      const post = this.add.graphics();
      post.fillStyle(5990256, 1);
      post.fillRoundedRect(-5, -92, 10, 96, 4);
      post.lineStyle(2.5, 3875858, 1);
      post.strokeRoundedRect(-5, -92, 10, 96, 4);
      drawRoundedBox(post, -22, -148, 44, 72, 12, 3883596, 2497040, 3);
      this.trafficLightRed = this.add.circle(0, -128, 12, 16731469, 1);
      this.trafficLightGreen = this.add.circle(0, -96, 12, 2774840, 0.55);
      this.trafficLightLabel = this.add.text(0, -162, "WAIT", {
        fontFamily: FONT_DISPLAY,
        fontSize: "15px",
        color: "#ffffff",
        backgroundColor: "#d94848",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5);
      sigContainer.add([post, this.trafficLightRed, this.trafficLightGreen, this.trafficLightLabel]);
      this.stageLayer.add(sigContainer);
      this.envObjects.push(sigContainer);
      if (withTraffic) {
        const carScale = Math.min(0.42, Math.max(0.24, width / 3200));
        const car1 = this.add.image(this.stageX(0.15), this.stageY(0.74), "prop_town_car").setOrigin(0.5, 1).setScale(carScale).setDepth(20);
        const car2 = this.add.image(this.stageX(0.86), this.stageY(0.67), "prop_town_car").setOrigin(0.5, 1).setScale(carScale * 0.92).setFlipX(true).setTint(16765546).setDepth(18);
        this.stageLayer.add([car2, car1]);
        this.envObjects.push(car1, car2);
        this.activeCarSprites = [
          { sprite: car1, speed: width * 0.14, dir: 1 },
          { sprite: car2, speed: width * 0.12, dir: -1 }
        ];
      }
    }
    // --- Environment B: Bus Station Interior (Activities 2-6) ---
    buildInteriorQueueEnvironment() {
      const h = this.charHeight();
      this.ticketClerk = this.add.image(this.stageX(0.21), this.stageY(0.66), "npc_ticket_clerk").setOrigin(0.5, 1).setScale(h * 0.78 / 500).setDepth(16);
      const p1 = this.add.image(this.stageX(0.32), this.stageY(0.82), "npc_passenger_1").setOrigin(0.5, 1).setScale(h * 0.94 / 500).setDepth(22);
      const p2 = this.add.image(this.stageX(0.45), this.stageY(0.84), "npc_passenger_2").setOrigin(0.5, 1).setScale(h * 0.94 / 500).setDepth(24);
      this.queuePassengers = [p1, p2];
      this.stageLayer.add([this.ticketClerk, p1, p2]);
      this.envObjects.push(this.ticketClerk, p1, p2);
    }
    buildInteriorTicketEnvironment() {
      const h = this.charHeight();
      this.ticketClerk = this.add.image(this.stageX(0.21), this.stageY(0.66), "npc_ticket_clerk").setOrigin(0.5, 1).setScale(h * 0.8 / 500).setDepth(16);
      const deskTicket = this.add.image(this.stageX(0.25), this.stageY(0.67), "prop_bus_ticket").setScale(0.22).setDepth(26);
      this.tweens.add({
        targets: deskTicket,
        y: deskTicket.y - 6,
        duration: 600,
        yoyo: true,
        repeat: -1,
        ease: "Sine.InOut"
      });
      this.stageLayer.add([this.ticketClerk, deskTicket]);
      this.envObjects.push(this.ticketClerk, deskTicket);
      this.toyProp = deskTicket;
    }
    buildInteriorSignsEnvironment() {
      const h = this.charHeight();
      this.signProp = this.add.image(this.stageX(0.68), this.stageY(0.84), "prop_no_littering_sign").setOrigin(0.5, 1).setScale(h * 0.78 / 248).setDepth(24);
      this.binProp = this.add.image(this.stageX(0.82), this.stageY(0.86), "prop_rubbish_bin").setOrigin(0.5, 1).setScale(h * 0.56 / 246).setDepth(24);
      this.stageLayer.add([this.signProp, this.binProp]);
      this.envObjects.push(this.signProp, this.binProp);
    }
    buildInteriorLostToyEnvironment() {
      const h = this.charHeight();
      this.ticketClerk = this.add.image(this.stageX(0.5), this.stageY(0.67), "npc_ticket_clerk").setOrigin(0.5, 1).setScale(h * 0.72 / 500).setDepth(16);
      const deskSign = this.add.text(this.stageX(0.5), this.stageY(0.68), "Lost & Found", {
        fontFamily: FONT_DISPLAY,
        fontSize: "15px",
        color: "#ffffff",
        backgroundColor: "#2a7ec2",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5).setDepth(22);
      this.toyProp = this.add.image(this.stageX(0.75), this.stageY(0.72), "prop_action_figure").setOrigin(0.5, 1).setScale(h * 0.52 / 248).setDepth(26);
      this.tweens.add({
        targets: this.toyProp,
        y: this.toyProp.y - 6,
        duration: 650,
        yoyo: true,
        repeat: -1,
        ease: "Sine.InOut"
      });
      const youngH = h * 0.82;
      const youngContainer = this.add.container(this.stageX(1.12), this.stageY(0.86)).setDepth(30);
      const youngSprite = this.add.image(0, 0, "npc_young_passenger").setOrigin(0.5, 1).setScale(youngH / 448);
      youngContainer.add(youngSprite);
      this.youngNpc = {
        container: youngContainer,
        sprite: youngSprite,
        bodyHeight: youngH,
        getBodyHeight: () => youngH
      };
      this.stageLayer.add([this.ticketClerk, deskSign, this.toyProp, youngContainer]);
      this.envObjects.push(this.ticketClerk, deskSign, this.toyProp, youngContainer);
    }
    buildInteriorCleanEnvironment() {
      const h = this.charHeight();
      this.binProp = this.add.image(this.stageX(0.76), this.stageY(0.86), "prop_rubbish_bin").setOrigin(0.5, 1).setScale(h * 0.58 / 246).setDepth(24);
      this.wrapperProp = this.add.image(this.stageX(0.53), this.stageY(0.74), "prop_snack_wrapper").setScale(h * 0.28 / 248).setAngle(-12).setDepth(36);
      this.tweens.add({
        targets: this.wrapperProp,
        angle: { from: -16, to: -6 },
        duration: 500,
        yoyo: true,
        repeat: -1,
        ease: "Sine.InOut"
      });
      this.stageLayer.add([this.binProp, this.wrapperProp]);
      this.envObjects.push(this.binProp, this.wrapperProp);
    }
    // --- Environment C: Bus Boarding Area (Activities 7-8) ---
    buildBoardingWaitEnvironment() {
      const busScale = Math.min(0.86, Math.max(0.48, this.scale.width / 1500));
      this.busSprite = this.add.image(this.stageX(0.95), this.stageY(0.75), "prop_town_bus").setOrigin(0.5, 1).setScale(busScale).setDepth(18);
      this.tweens.add({
        targets: this.busSprite,
        x: this.stageX(0.84),
        duration: 1800,
        ease: "Sine.Out"
      });
      this.stageLayer.add(this.busSprite);
      this.envObjects.push(this.busSprite);
    }
    buildBoardingExitEnvironment() {
      const h = this.charHeight();
      const busScale = Math.min(0.88, Math.max(0.5, this.scale.width / 1450));
      this.busSprite = this.add.image(this.stageX(0.62), this.stageY(0.75), "prop_town_bus").setOrigin(0.5, 1).setScale(busScale).setDepth(18);
      const p1 = this.add.image(this.stageX(0.55), this.stageY(0.75), "npc_passenger_1").setOrigin(0.5, 1).setScale(h * 0.84 / 500).setDepth(22);
      const p2 = this.add.image(this.stageX(0.63), this.stageY(0.75), "npc_passenger_2").setOrigin(0.5, 1).setScale(h * 0.84 / 500).setDepth(21);
      this.queuePassengers = [p1, p2];
      this.stageLayer.add([this.busSprite, p1, p2]);
      this.envObjects.push(this.busSprite, p1, p2);
    }
    // --- Environment D: Bus Interior (Activities 9-10) ---
    buildBusInteriorSeatEnvironment() {
      const h = this.charHeight();
      const elderH = h * 1;
      const elderContainer = this.add.container(this.stageX(0.78), this.stageY(0.93)).setDepth(34);
      const elderSprite = this.add.image(0, 0, "npc_elderly_passenger").setOrigin(0.5, 1).setScale(elderH / 465);
      elderContainer.add(elderSprite);
      this.elderlyNpc = {
        container: elderContainer,
        sprite: elderSprite,
        bodyHeight: elderH,
        getBodyHeight: () => elderH
      };
      this.stageLayer.add(elderContainer);
      this.envObjects.push(elderContainer);
    }
    buildBusInteriorDestinationEnvironment() {
      const winY = this.stageY(0.41);
      for (let i = 0; i < 4; i++) {
        const treeC = this.add.container(this.stageX(0.2 + i * 0.22), winY).setDepth(10);
        const g = this.add.graphics();
        g.fillStyle(8046444, 0.85);
        g.fillCircle(0, 0, 24);
        g.fillCircle(-16, 8, 18);
        g.fillCircle(16, 8, 18);
        g.fillStyle(9263924, 0.85);
        g.fillRect(-5, 16, 10, 18);
        treeC.add(g);
        this.stageLayer.add(treeC);
        this.envObjects.push(treeC);
        this.busWindowTrees.push(treeC);
      }
      const signX = this.stageX(0.5);
      const signY = this.stageY(0.28);
      const signContainer = this.add.container(signX, signY).setDepth(24);
      this.busWindowSignBg = this.add.graphics();
      drawRoundedBox(this.busWindowSignBg, -118, -32, 236, 64, 16, 16775399, 14711346, 4);
      const stopTag = this.add.text(0, -15, "BUS STOP", {
        fontFamily: FONT_BODY,
        fontSize: "12px",
        color: "#8c5a32",
        fontStyle: "bold"
      }).setOrigin(0.5);
      this.busWindowSignText = this.add.text(0, 9, "SCHOOL", {
        fontFamily: FONT_DISPLAY,
        fontSize: "26px",
        color: "#d9532f"
      }).setOrigin(0.5);
      signContainer.add([this.busWindowSignBg, stopTag, this.busWindowSignText]);
      this.stageLayer.add(signContainer);
      this.envObjects.push(signContainer);
      this.busMoving = false;
    }
    // =========================================================================
    // VISUAL CONSEQUENCE ANIMATIONS (ALL 10 ACTIVITIES)
    // =========================================================================
    playVisualConsequence(activity, onDone) {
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
    consequenceCrossRoad(onDone) {
      this.trafficStopped = true;
      this.trafficLightRed?.setFillStyle(6039078, 0.45);
      this.trafficLightGreen?.setFillStyle(4113517, 1);
      this.trafficLightLabel?.setText("WALK").setStyle({ backgroundColor: "#269b4e" });
      for (const c of this.activeCarSprites) {
        const stopX = c.dir === 1 ? this.stageX(0.18) : this.stageX(0.84);
        this.tweens.add({
          targets: c.sprite,
          x: stopX,
          duration: 500,
          ease: "Quad.Out"
        });
      }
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
                this.tweens.add({
                  targets: this.pip.container,
                  x: this.stageX(0.44),
                  y: this.stageY(0.56),
                  scaleX: 0.78,
                  scaleY: 0.78,
                  duration: 1100,
                  ease: "Sine.InOut"
                });
                this.tweens.add({
                  targets: this.ellie.container,
                  x: this.stageX(0.56),
                  y: this.stageY(0.56),
                  scaleX: 0.78,
                  scaleY: 0.78,
                  duration: 1100,
                  ease: "Sine.InOut",
                  onComplete: () => {
                    this.spawnSparkles(this.stageX(0.5), this.stageY(0.45), 6);
                    onDone();
                  }
                });
              }
            });
          }
        });
      });
    }
    consequenceJoinQueue(onDone) {
      this.tweens.add({
        targets: this.pip.container,
        x: this.stageX(0.57),
        y: this.stageY(0.86),
        duration: 550,
        ease: "Sine.Out"
      });
      this.tweens.add({
        targets: this.ellie.container,
        x: this.stageX(0.7),
        y: this.stageY(0.87),
        duration: 550,
        ease: "Sine.Out",
        onComplete: () => {
          const [p1, p2] = this.queuePassengers;
          if (p1) {
            this.tweens.add({
              targets: p1,
              x: this.stageX(-0.08),
              alpha: 0,
              duration: 650,
              ease: "Sine.In"
            });
          }
          if (p2) {
            this.tweens.add({
              targets: p2,
              x: this.stageX(0.32),
              duration: 500,
              delay: 200,
              ease: "Sine.InOut",
              onComplete: () => {
                this.tweens.add({
                  targets: p2,
                  x: this.stageX(-0.08),
                  alpha: 0,
                  duration: 600,
                  delay: 200,
                  ease: "Sine.In"
                });
              }
            });
          }
          this.addEnvTimer(850, () => {
            this.tweens.add({
              targets: this.pip.container,
              x: this.stageX(0.34),
              y: this.stageY(0.85),
              duration: 650,
              ease: "Sine.InOut"
            });
            this.tweens.add({
              targets: this.ellie.container,
              x: this.stageX(0.5),
              y: this.stageY(0.87),
              duration: 650,
              ease: "Sine.InOut",
              onComplete: () => {
                this.spawnSparkles(this.stageX(0.34), this.stageY(0.7), 6);
                onDone();
              }
            });
          });
        }
      });
    }
    consequenceBuyTicket(onDone) {
      const ticket = this.toyProp;
      if (ticket) {
        this.tweens.killTweensOf(ticket);
        this.tweens.add({
          targets: ticket,
          x: this.pip.container.x,
          y: this.pip.container.y - this.charHeight() * 0.55,
          scale: 0.36,
          duration: 550,
          ease: "Back.Out",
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
              ease: "Quad.InOut",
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
                  ease: "Back.Out"
                });
                onDone();
              }
            });
          }
        });
      } else {
        this.hasTicket = true;
        this.updateProgressHud();
        this.addEnvTimer(600, onDone);
      }
    }
    consequenceHighlightSign(onDone) {
      if (this.signProp) {
        this.tweens.add({
          targets: this.signProp,
          scaleX: this.signProp.scaleX * 1.16,
          scaleY: this.signProp.scaleY * 1.16,
          duration: 320,
          yoyo: true,
          repeat: 1,
          ease: "Sine.InOut"
        });
        const meaningTag = this.add.text(this.signProp.x, this.signProp.y - this.charHeight() * 0.85, "No Littering!", {
          fontFamily: FONT_DISPLAY,
          fontSize: "20px",
          color: "#ffffff",
          backgroundColor: "#d94848",
          padding: { x: 10, y: 4 }
        }).setOrigin(0.5).setDepth(45);
        this.stageLayer.add(meaningTag);
        this.envObjects.push(meaningTag);
        this.spawnSparkles(this.signProp.x, this.signProp.y - 50, 6);
      }
      this.addEnvTimer(550, () => {
        if (this.binProp) {
          const ring = this.add.circle(this.binProp.x, this.binProp.y - 45, 52, COLORS.greenBtn, 0.22).setStrokeStyle(4, COLORS.greenBtn, 0.9).setDepth(23);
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
            onComplete: () => onDone()
          });
        } else {
          onDone();
        }
      });
    }
    consequenceReturnToy(activity, onDone) {
      const toy = this.toyProp;
      if (toy) {
        this.tweens.killTweensOf(toy);
        this.tweens.add({
          targets: toy,
          x: this.stageX(0.5),
          y: this.stageY(0.66),
          duration: 650,
          ease: "Sine.InOut"
        });
      }
      this.tweens.add({
        targets: this.pip.container,
        x: this.stageX(0.32),
        y: this.stageY(0.84),
        duration: 600,
        ease: "Sine.Out"
      });
      this.tweens.add({
        targets: this.ellie.container,
        x: this.stageX(0.45),
        y: this.stageY(0.86),
        duration: 600,
        ease: "Sine.Out"
      });
      this.addEnvTimer(650, () => {
        if (this.youngNpc) {
          this.tweens.add({
            targets: this.youngNpc.container,
            x: this.stageX(0.68),
            duration: 700,
            ease: "Back.Out",
            onComplete: () => {
              if (toy && this.youngNpc) {
                this.tweens.add({
                  targets: toy,
                  x: this.youngNpc.container.x - 24,
                  y: this.youngNpc.container.y - this.youngNpc.bodyHeight * 0.45,
                  duration: 420,
                  ease: "Back.Out",
                  onComplete: () => {
                    this.spawnSparkles(toy.x, toy.y, 8);
                    audioManager.playStar();
                    this.pip.setMood("celebrating");
                    if (activity.npcThankYou && this.youngNpc) {
                      this.speakNpc(this.youngNpc, activity.npcThankYou.text);
                    }
                    onDone();
                  }
                });
              } else {
                onDone();
              }
            }
          });
        } else {
          onDone();
        }
      });
    }
    consequenceThrowWrapper(onDone) {
      const binX = this.binProp ? this.binProp.x : this.stageX(0.76);
      const binY = this.binProp ? this.binProp.y : this.stageY(0.86);
      this.tweens.add({
        targets: this.ellie.container,
        x: binX - 74,
        duration: 650,
        ease: "Sine.InOut"
      });
      if (this.wrapperProp) {
        this.tweens.killTweensOf(this.wrapperProp);
        this.tweens.add({
          targets: this.wrapperProp,
          x: binX,
          y: binY - this.charHeight() * 0.56,
          duration: 650,
          ease: "Sine.InOut",
          onComplete: () => {
            this.tweens.add({
              targets: this.wrapperProp,
              y: binY - 34,
              scale: 0.04,
              alpha: 0,
              duration: 320,
              ease: "Quad.In",
              onComplete: () => {
                this.spawnSparkles(binX, binY - 64, 8);
                audioManager.playStar();
                onDone();
              }
            });
          }
        });
      } else {
        this.addEnvTimer(700, onDone);
      }
    }
    consequenceBusArrives(onDone) {
      if (this.busSprite) {
        this.tweens.killTweensOf(this.busSprite);
        this.tweens.add({
          targets: this.busSprite,
          x: this.stageX(0.64),
          duration: 1100,
          ease: "Cubic.Out",
          onComplete: () => {
            const doorTag = this.add.text(this.stageX(0.58), this.stageY(0.56), "Doors Open!", {
              fontFamily: FONT_DISPLAY,
              fontSize: "18px",
              color: "#ffffff",
              backgroundColor: "#269b4e",
              padding: { x: 10, y: 4 }
            }).setOrigin(0.5).setDepth(42);
            this.stageLayer.add(doorTag);
            this.envObjects.push(doorTag);
            this.spawnSparkles(this.stageX(0.58), this.stageY(0.62), 7);
            onDone();
          }
        });
      } else {
        this.addEnvTimer(700, onDone);
      }
    }
    consequencePassengersExitAndBoard(onDone) {
      const [p1, p2] = this.queuePassengers;
      if (p1) {
        this.tweens.add({
          targets: p1,
          x: this.stageX(0.95),
          y: this.stageY(0.88),
          alpha: 0,
          duration: 850,
          ease: "Sine.InOut"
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
          ease: "Sine.InOut"
        });
      }
      this.addEnvTimer(950, () => {
        this.tweens.add({
          targets: this.pip.container,
          x: this.stageX(0.51),
          y: this.stageY(0.77),
          scaleX: 0.84,
          scaleY: 0.84,
          duration: 750,
          ease: "Sine.InOut"
        });
        this.tweens.add({
          targets: this.ellie.container,
          x: this.stageX(0.62),
          y: this.stageY(0.77),
          scaleX: 0.84,
          scaleY: 0.84,
          duration: 750,
          ease: "Sine.InOut",
          onComplete: () => {
            this.spawnSparkles(this.stageX(0.56), this.stageY(0.64), 7);
            onDone();
          }
        });
      });
    }
    consequenceOfferSeat(activity, onDone) {
      this.tweens.add({
        targets: this.pip.container,
        x: this.stageX(0.18),
        y: this.stageY(0.86),
        duration: 600,
        ease: "Sine.InOut"
      });
      if (this.elderlyNpc) {
        this.tweens.add({
          targets: this.elderlyNpc.container,
          x: this.stageX(0.36),
          y: this.stageY(0.86),
          duration: 750,
          delay: 180,
          ease: "Sine.InOut",
          onComplete: () => {
            this.spawnSparkles(this.stageX(0.36), this.stageY(0.66), 8);
            audioManager.playStar();
            this.pip.setMood("celebrating");
            if (activity.npcThankYou && this.elderlyNpc) {
              this.speakNpc(this.elderlyNpc, activity.npcThankYou.text);
            }
            onDone();
          }
        });
      } else {
        this.addEnvTimer(700, onDone);
      }
    }
    consequenceReachTownPark(onDone) {
      this.busMoving = true;
      this.addEnvTimer(1050, () => {
        if (this.busWindowSignText && this.busWindowSignBg) {
          this.busWindowSignBg.clear();
          drawRoundedBox(this.busWindowSignBg, -118, -32, 236, 64, 16, 14481379, COLORS.greenBtn, 4);
          this.busWindowSignText.setText("TOWN PARK").setColor("#1f7a3f");
        }
        this.busMoving = false;
        this.spawnSparkles(this.stageX(0.5), this.stageY(0.3), 10);
        audioManager.playStar();
        this.pip.setMood("celebrating");
        this.ellie.setMood("celebrating");
        onDone();
      });
    }
    // =========================================================================
    // TOWN PARK FINALE & VICTORY TRANSITION
    // =========================================================================
    startFinaleSequence() {
      this.phase = "finale";
      this.inputLocked = true;
      this.hideAllBubbles(true);
      this.clearBottomActions();
      this.updateProgressHud();
      this.transitionEnvironment("town_park", () => {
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
    showFinaleStep(idx) {
      this.phase = "finale";
      this.finaleIndex = idx;
      this.inputLocked = false;
      const line = BUS_FINALE_LINES[idx];
      if (!line) {
        this.goToVictoryScreen();
        return;
      }
      if (line.ellieMood) this.ellie.setMood(line.ellieMood, { loop: line.ellieMood === "celebrating" });
      if (line.pipMood) this.pip.setMood(line.pipMood, { loop: line.pipMood === "celebrating" });
      if (line.speaker === "ellie") {
        this.speakEllie(line.text);
      } else {
        this.speakPip(line.text);
      }
      const isLast = idx >= BUS_FINALE_LINES.length - 1;
      this.showBottomSingleButton(
        isLast ? "See My Award!" : "Next",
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
    goToVictoryScreen() {
      const completionData = {
        level: "bus_station",
        mistakes: this.mistakes,
        stars: 3,
        totalUnitsCollected: this.completedActivities.size,
        tasksCompleted: this.completedActivities.size,
        totalTasks: BUS_ACTIVITIES.length,
        completedList: []
      };
      transitionToScene(this, "CompletionScene", completionData);
    }
    // =========================================================================
    // SPARKLE FX
    // =========================================================================
    spawnSparkles(cx, cy, count) {
      for (let i = 0; i < count; i++) {
        const star = this.add.image(
          cx + import_phaser14.default.Math.Between(-36, 36),
          cy + import_phaser14.default.Math.Between(-24, 24),
          "gold_star"
        ).setScale(0.06).setDepth(50);
        this.fxLayer.add(star);
        this.tweens.add({
          targets: star,
          y: star.y - import_phaser14.default.Math.Between(28, 64),
          x: star.x + import_phaser14.default.Math.Between(-28, 28),
          scale: import_phaser14.default.Math.FloatBetween(0.11, 0.17),
          alpha: 0,
          duration: import_phaser14.default.Math.Between(520, 820),
          ease: "Quad.Out",
          onComplete: () => star.destroy()
        });
      }
    }
    // =========================================================================
    // PAUSE / RESUME / RESTART MODAL
    // =========================================================================
    openPauseModal() {
      if (this.pauseModal || this._transitioning) return;
      this.phaseBeforePause = this.phase;
      this.phase = "paused";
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
      const backdrop = this.add.rectangle(width / 2, height / 2, width, height, 2968162, 0.5).setInteractive();
      root.add(backdrop);
      const cardW = Math.min(410, width - 36);
      const cardH = Math.min(390, height - 40);
      const card = this.add.container(width / 2, height / 2);
      root.add(card);
      const g = this.add.graphics();
      g.fillStyle(4665114, 0.25);
      g.fillRoundedRect(-cardW / 2 + 4, -cardH / 2 + 8, cardW, cardH, 28);
      drawRoundedBox(g, -cardW / 2, -cardH / 2, cardW, cardH, 28, COLORS.creamPanel, COLORS.creamBorder, 5);
      card.add(g);
      const title = this.add.text(0, -cardH / 2 + 42, "Paused", {
        fontFamily: FONT_DISPLAY,
        fontSize: "36px",
        color: "#5c3a21"
      }).setOrigin(0.5);
      card.add(title);
      const btnW = Math.min(250, cardW - 60);
      const btnH = 48;
      const resumeBtn = createPillButton(this, {
        x: 0,
        y: -58,
        width: btnW,
        height: btnH,
        label: "Resume",
        fillColor: COLORS.greenBtn,
        shadowColor: COLORS.greenBtnDark,
        fontSize: 23,
        onClick: () => this.closePauseModal()
      });
      const restartBtn = createPillButton(this, {
        x: 0,
        y: 6,
        width: btnW,
        height: btnH,
        label: "Restart Adventure",
        fillColor: COLORS.orangeBtn,
        shadowColor: COLORS.orangeBtnDark,
        fontSize: 22,
        onClick: () => {
          this.resumePausedTweens();
          this.time.paused = false;
          root.destroy(true);
          this.pauseModal = null;
          this.scene.restart();
        }
      });
      const settingsBtn = createPillButton(this, {
        x: 0,
        y: 70,
        width: btnW,
        height: btnH,
        label: "Settings",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 22,
        onClick: () => {
          if (this.settingsModal) return;
          this.settingsModal = createSettingsModal(this, () => {
            this.settingsModal = null;
          });
        }
      });
      const mapBtn = createPillButton(this, {
        x: 0,
        y: 134,
        width: btnW,
        height: btnH,
        label: "Town Map",
        fillColor: 10259322,
        shadowColor: 7759704,
        fontSize: 21,
        onClick: () => {
          this.resumePausedTweens();
          this.time.paused = false;
          root.destroy(true);
          this.pauseModal = null;
          transitionToScene(this, "TownMapScene");
        }
      });
      card.add([resumeBtn, restartBtn, settingsBtn, mapBtn]);
      this.pauseModal = root;
    }
    resumePausedTweens() {
      for (const tw of this.pausedTweens) {
        if (tw && tw.isPaused()) {
          tw.resume();
        }
      }
      this.pausedTweens = [];
    }
    closePauseModal() {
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
    fitStageBackground() {
      const { width, height } = this.scale;
      const playH = Math.max(200, height - this.topBarH - this.bottomBarH);
      const centerY = this.topBarH + playH / 2;
      this.bgImage.setPosition(width / 2, centerY);
      const scaleX = width / this.bgImage.width;
      const scaleY = playH / this.bgImage.height;
      this.bgImage.setScale(Math.max(scaleX, scaleY));
    }
    layout() {
      const { width, height } = this.scale;
      this.topBarH = Math.max(54, Math.min(68, Math.round(height * 0.11)));
      this.bottomBarH = Math.max(84, Math.min(114, Math.round(height * 0.18)));
      this.fitStageBackground();
      this.envTransitionOverlay.setPosition(width / 2, height / 2).setSize(width, height);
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
      this.titleText.setFontSize(compact ? "20px" : "26px").setPosition(this.backBtn.x + 68 * btnScale, midY);
      const progScale = compact ? 0.85 : 1;
      const progX = compact ? width * 0.64 : width * 0.62;
      this.progressContainer.setScale(progScale).setPosition(progX, midY);
      const ticketX = compact ? this.pauseBtn.x - 98 * btnScale : progX + 162 * progScale;
      this.ticketHudBadge.setScale(compact ? 0.8 : 0.95).setPosition(ticketX, midY);
      const bottomY = height - this.bottomBarH;
      this.bottomPanelBg.clear();
      this.bottomPanelBg.fillStyle(COLORS.creamPanel, 0.97);
      this.bottomPanelBg.fillRect(0, bottomY, width, this.bottomBarH);
      this.bottomPanelBg.lineStyle(4, COLORS.creamBorder, 1);
      this.bottomPanelBg.lineBetween(0, bottomY, width, bottomY);
      this.bottomActionContainer.setPosition(width / 2, bottomY + this.bottomBarH / 2);
      if (this.phase === "intro") {
        this.positionCharactersForActivity(0);
      } else if (this.phase === "finale") {
        const h = this.charHeight(1.06);
        this.pip.setLayout(this.stageX(0.36), this.stageY(0.93), h);
        this.ellie.setLayout(this.stageX(0.64), this.stageY(0.93), h * 1.04);
      } else if (this.phase === "decision" || this.phase === "incorrect_feedback") {
        const act = BUS_ACTIVITIES[this.currentActivityIndex];
        if (act) {
          this.positionCharactersForActivity(act.id);
          if (this.phase === "decision") {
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
    syncGameState() {
      const act = BUS_ACTIVITIES[this.currentActivityIndex];
      updateGameState({
        screen: "playing",
        sceneName: "BusStation",
        score: this.completedActivities.size,
        progress: `${this.completedActivities.size}/${BUS_ACTIVITIES.length}`,
        mistakes: this.mistakes,
        phase: this.phase === "paused" ? "paused" : this.phase === "intro" ? "intro" : this.phase === "finale" ? "celebrating" : "playing",
        player: {
          x: Math.round(this.pip?.container.x ?? 0),
          y: Math.round(this.pip?.container.y ?? 0)
        },
        collected: this.hasTicket ? ["bus_ticket"] : [],
        stars: act ? act.id : 10
      });
    }
    update(_time, delta) {
      if (this.phase === "paused") return;
      const dt = delta / 1e3;
      const { width } = this.scale;
      if (this.currentEnv === "entrance" && !this.trafficStopped) {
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
      if (this.currentEnv === "bus_interior" && this.busMoving) {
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
  };

  // src/scenes/CompletionScene.ts
  var import_phaser15 = __toESM(require_phaser_global());
  var CompletionScene = class extends import_phaser15.default.Scene {
    constructor() {
      super({ key: "CompletionScene" });
      this._transitioning = false;
      this.level = "grocery";
      this.grocerSprite = null;
      this.chefBruno = null;
      this.bella = null;
      this.ellie = null;
      this.confettiPieces = [];
      this.starsEarned = 3;
      this.totalUnitsCollected = 13;
      this.tasksCompleted = 4;
      this.totalTasks = 4;
      this.completedList = [];
    }
    init(data) {
      this.level = data?.level ?? "grocery";
      this.starsEarned = data?.stars ?? 3;
      this.tasksCompleted = data?.tasksCompleted ?? (this.level === "bus_station" ? 10 : 4);
      this.totalTasks = data?.totalTasks ?? (this.level === "bus_station" ? 10 : 4);
      if (this.level === "bus_station") {
        this.totalUnitsCollected = data?.totalUnitsCollected ?? 10;
        this.completedList = [];
        return;
      }
      if (this.level === "house") {
        this.totalUnitsCollected = data?.totalUnitsCollected ?? 7;
        this.completedList = data?.completedList && data.completedList.length > 0 ? data.completedList : HOUSE_REQUIRED_OBJECT_ORDER.map((id) => ({
          productId: id,
          name: HOUSE_OBJECT_CARDS[id].name,
          iconTextureKey: HOUSE_OBJECT_CARDS[id].iconTextureKey,
          collectedQty: 1,
          requiredQty: 1
        }));
        return;
      }
      const defaultList = this.level === "restaurant" ? RESTAURANT_ORDER_ITEMS : SHOPPING_LIST_ITEMS;
      const defaultUnits = this.level === "restaurant" ? 8 : 13;
      this.totalUnitsCollected = data?.totalUnitsCollected ?? defaultUnits;
      this.completedList = data?.completedList && data.completedList.length > 0 ? data.completedList : defaultList.map((item) => ({
        productId: item.productId,
        name: item.name,
        iconTextureKey: item.iconTextureKey,
        collectedQty: item.requiredQty,
        requiredQty: item.requiredQty
      }));
    }
    create(data) {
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
      const isRestaurant = this.level === "restaurant";
      const isHouse = this.level === "house";
      const isBus = this.level === "bus_station";
      updateGameState({
        screen: "gameover",
        sceneName: isBus ? "BusStationCompletion" : isHouse ? "FamilyHouseCompletion" : isRestaurant ? "RestaurantCompletion" : "Completion",
        score: this.starsEarned,
        stars: this.starsEarned,
        progress: isBus ? `${this.tasksCompleted}/${this.totalTasks}` : isHouse ? `${this.tasksCompleted}/${this.totalTasks}` : "6/6",
        phase: "celebrating"
      });
      const { width, height } = this.scale;
      const bgKey = isBus && this.textures.exists("bus_env_town_park") ? "bus_env_town_park" : isHouse ? "house_interior_bg" : isRestaurant ? "restaurant_interior_bg" : "grocery_interior_bg";
      this.bgImage = this.add.image(width / 2, height / 2, bgKey);
      fitCoverBackground(this.bgImage, width, height);
      this.overlayRect = this.add.rectangle(width / 2, height / 2, width, height, 16774614, 0.52).setDepth(5);
      const confettiColors = [16740493, 4113517, 5089520, 16764723, 16754491, 11042811];
      for (let i = 0; i < 36; i++) {
        const x = import_phaser15.default.Math.Between(20, Math.max(120, width - 20));
        const y = import_phaser15.default.Math.Between(-120, height);
        if (i % 3 === 0) {
          const star = this.add.image(x, y, "gold_star").setScale(import_phaser15.default.Math.FloatBetween(0.08, 0.14)).setAlpha(0.85).setDepth(12);
          this.confettiPieces.push({
            obj: star,
            vy: import_phaser15.default.Math.FloatBetween(36, 72),
            vx: import_phaser15.default.Math.FloatBetween(-16, 16),
            rot: import_phaser15.default.Math.FloatBetween(-1.6, 1.6)
          });
        } else {
          const rect = this.add.rectangle(
            x,
            y,
            import_phaser15.default.Math.Between(10, 16),
            import_phaser15.default.Math.Between(6, 11),
            confettiColors[i % confettiColors.length],
            0.9
          ).setDepth(12);
          this.confettiPieces.push({
            obj: rect,
            vy: import_phaser15.default.Math.FloatBetween(48, 96),
            vx: import_phaser15.default.Math.FloatBetween(-24, 24),
            rot: import_phaser15.default.Math.FloatBetween(-3.2, 3.2)
          });
        }
      }
      this.cardContainer = this.add.container(0, 0).setDepth(30);
      const cardW = 660;
      const cardH = isBus ? 616 : isHouse ? 604 : isRestaurant ? 580 : 540;
      const cardBg = this.add.graphics();
      cardBg.fillStyle(4665114, 0.22);
      cardBg.fillRoundedRect(-cardW / 2 + 5, -cardH / 2 + 9, cardW, cardH, 36);
      drawRoundedBox(cardBg, -cardW / 2, -cardH / 2, cardW, cardH, 36, COLORS.creamPanel, COLORS.creamBorder, 6);
      this.cardContainer.add(cardBg);
      const headline = this.add.text(0, -cardH / 2 + 42, "MISSION COMPLETED!", {
        fontFamily: FONT_DISPLAY,
        fontSize: "42px",
        color: "#ff7043",
        stroke: "#5c3a21",
        strokeThickness: 6,
        align: "center"
      }).setOrigin(0.5);
      this.cardContainer.add(headline);
      const subText = this.add.text(
        0,
        -cardH / 2 + 86,
        isBus ? "You learned how to travel safely and responsibly!" : isHouse ? "You helped Bella complete her daily household tasks!" : isRestaurant ? "You helped Chef Bruno prepare a delicious customer order!" : "Fantastic work! You helped prepare the groceries for the neighborhood picnic!",
        {
          fontFamily: FONT_BODY,
          fontSize: "19px",
          color: "#5c3a21",
          fontStyle: "bold",
          align: "center",
          wordWrap: { width: cardW - 64 }
        }
      ).setOrigin(0.5);
      this.cardContainer.add(subText);
      if (isBus) {
        const badgeRowY = -cardH / 2 + 150;
        const badgePill = this.add.graphics();
        drawRoundedBox(badgePill, -210, badgeRowY - 34, 420, 68, 24, 16774084, COLORS.orangeBtn, 4);
        this.cardContainer.add(badgePill);
        if (this.textures.exists("badge_smart_traveler")) {
          const medal = this.add.image(-164, badgeRowY, "badge_smart_traveler").setScale(0);
          this.tweens.add({
            targets: medal,
            scaleX: 0.28,
            scaleY: 0.28,
            duration: 340,
            delay: 120,
            ease: "Back.Out",
            onStart: () => audioManager.playStar()
          });
          this.cardContainer.add(medal);
        }
        const achLabel = this.add.text(14, badgeRowY - 12, "ACHIEVEMENT UNLOCKED", {
          fontFamily: FONT_BODY,
          fontSize: "13px",
          color: "#9c5a1a",
          fontStyle: "bold"
        }).setOrigin(0.5);
        const achTitle = this.add.text(14, badgeRowY + 12, "SMART TRAVELER", {
          fontFamily: FONT_DISPLAY,
          fontSize: "30px",
          color: "#2a6f97",
          stroke: "#ffffff",
          strokeThickness: 4
        }).setOrigin(0.5);
        this.cardContainer.add([achLabel, achTitle]);
      } else {
        for (let i = 0; i < 3; i++) {
          const sx = -96 + i * 96;
          const sy = -cardH / 2 + 148;
          const targetScale = 0.27;
          const slotStar = this.add.image(sx, sy, "gold_star");
          slotStar.setScale(targetScale * 0.9);
          slotStar.setTint(10129280);
          slotStar.setAlpha(0.24);
          this.cardContainer.add(slotStar);
          if (i < this.starsEarned) {
            const star = this.add.image(sx, sy, "gold_star");
            star.setScale(0);
            this.tweens.add({
              targets: star,
              scaleX: targetScale,
              scaleY: targetScale,
              duration: 280,
              delay: 120 + i * 160,
              ease: "Back.Out",
              onStart: () => {
                audioManager.playStar();
              }
            });
            this.cardContainer.add(star);
          }
        }
      }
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
        16776694,
        COLORS.creamBorder,
        3
      );
      this.cardContainer.add(listBg);
      const summaryLabel = isBus ? `${this.tasksCompleted}/${this.totalTasks} Activities Completed  \u2022  What You Learned` : isHouse ? `${this.tasksCompleted}/${this.totalTasks} Tasks Completed  \u2022  ${this.totalUnitsCollected}/7 Objects Collected` : isRestaurant ? `Completed Customer Order  \u2022  6/6 Types  \u2022  ${this.totalUnitsCollected}/8 Items` : `Completed Shopping List  \u2022  Total Collected: ${this.totalUnitsCollected} items`;
      const summaryHeader = this.add.text(0, listBoxY - listBoxH / 2 + 22, summaryLabel, {
        fontFamily: FONT_DISPLAY,
        fontSize: "19px",
        color: "#269b4e"
      }).setOrigin(0.5);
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
          const checkTxt = this.add.text(cellX - 114, cellY, "\u2713", {
            fontFamily: FONT_DISPLAY,
            fontSize: "18px",
            color: "#269b4e"
          }).setOrigin(0.5);
          const skillTxt = this.add.text(cellX - 96, cellY, skill, {
            fontFamily: FONT_BODY,
            fontSize: "15px",
            color: "#1f5e34",
            fontStyle: "bold"
          }).setOrigin(0, 0.5);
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
          const nameTxt = this.add.text(cellX - 80, cellY, entry.name, {
            fontFamily: FONT_BODY,
            fontSize: "16px",
            color: "#1f5e34",
            fontStyle: "bold"
          }).setOrigin(0, 0.5);
          const checkTxt = this.add.text(cellX + 106, cellY, "\u2713", {
            fontFamily: FONT_DISPLAY,
            fontSize: "19px",
            color: "#269b4e"
          }).setOrigin(0.5);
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
          const nameTxt = this.add.text(cellX - 78, cellY, entry.name, {
            fontFamily: FONT_BODY,
            fontSize: "17px",
            color: "#1f5e34",
            fontStyle: "bold"
          }).setOrigin(0, 0.5);
          const qtyTxt = this.add.text(cellX + 86, cellY, `${entry.collectedQty}/${entry.requiredQty}`, {
            fontFamily: FONT_DISPLAY,
            fontSize: "17px",
            color: "#269b4e"
          }).setOrigin(1, 0.5);
          const checkTxt = this.add.text(cellX + 106, cellY, "\u2713", {
            fontFamily: FONT_DISPLAY,
            fontSize: "20px",
            color: "#269b4e"
          }).setOrigin(0.5);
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
          isHouse ? 15985919 : 16774102,
          isHouse ? 10190558 : COLORS.orangeBtn,
          2.5
        );
        const learnTxt = this.add.text(
          0,
          listBoxY + listBoxH / 2 + 40,
          isHouse ? "You learned about personal hygiene, household cleaning, handwashing, and keeping things organized!" : "You learned how to read a customer order, recognize food and drinks, and collect the correct quantities!",
          {
            fontFamily: FONT_BODY,
            fontSize: "15px",
            color: "#5c3a21",
            fontStyle: "bold",
            align: "center",
            wordWrap: { width: listBoxW - 36 }
          }
        ).setOrigin(0.5);
        this.cardContainer.add([learnBg, learnTxt]);
      }
      const continueBtn = createPillButton(this, {
        x: -116,
        y: cardH / 2 - 44,
        width: 210,
        height: 54,
        label: "Continue",
        fillColor: COLORS.greenBtn,
        shadowColor: COLORS.greenBtnDark,
        fontSize: 26,
        onClick: () => {
          transitionToScene(this, "TownMapScene");
        }
      });
      const replayTarget = isBus ? "BusStationScene" : isHouse ? "FamilyHouseScene" : isRestaurant ? "RestaurantScene" : "GroceryStoreScene";
      const replayBtn = createPillButton(this, {
        x: 116,
        y: cardH / 2 - 44,
        width: 210,
        height: 54,
        label: "Replay",
        fillColor: COLORS.blueBtn,
        shadowColor: COLORS.blueBtnDark,
        fontSize: 26,
        onClick: () => {
          transitionToScene(this, replayTarget);
        }
      });
      this.cardContainer.add([continueBtn, replayBtn]);
      this.mascot = new MascotCharacter(this, 0, 0, 35);
      this.mascot.setMood("celebrating", { loop: true });
      this.speechBubble = new MascotSpeechBubble(this, this.mascot, 45);
      this.basketContainer = this.add.container(0, 0).setDepth(36);
      if (isBus && this.textures.exists("ellie_happy")) {
        this.ellie = new EllieCharacter(this, 0, 0, 35);
        this.ellie.setMood("celebrating", { loop: true });
      } else if (isHouse) {
        this.bella = new BellaCharacter(this, 0, 0, 35);
        this.bella.setMood("celebrating", { loop: true });
        const boxImg = this.add.image(0, 0, "task_organizer_box").setOrigin(0.5, 1).setScale(0.32);
        this.basketContainer.add(boxImg);
        const peekIcons = ["item_toothbrush", "item_broom", "item_soap", "item_towel", "item_laundry_basket"];
        peekIcons.forEach((key, idx) => {
          const icon = this.add.image(-36 + idx * 18, -36 - idx % 2 * 10, key);
          icon.setScale(34 / 256);
          this.basketContainer.add(icon);
        });
      } else if (isRestaurant) {
        this.chefBruno = new ChefBrunoCharacter(this, 0, 0, 35);
        this.chefBruno.setMood("celebrating", { loop: true });
        const trayImg = this.add.image(0, 0, "serving_tray").setOrigin(0.5, 1).setScale(0.32);
        this.basketContainer.add(trayImg);
        const peekIcons = ["item_sandwich", "item_burger", "item_salad", "item_fries", "item_juice", "item_cupcake"];
        peekIcons.forEach((key, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const icon = this.add.image(-30 + col * 30, -34 - row * 18, key);
          icon.setScale(34 / 256);
          this.basketContainer.add(icon);
        });
      } else {
        this.grocerSprite = this.add.image(0, 0, "grocer_bunny_celebrating").setOrigin(0.5, 1).setDepth(35);
        const peekIcons = ["item_milk", "item_bread", "item_apple_single", "item_cheese", "item_juice", "item_egg_single"];
        peekIcons.forEach((key, idx) => {
          const icon = this.add.image(-38 + idx * 15, -52 - idx % 2 * 10, key);
          icon.setScale(44 / 256);
          this.basketContainer.add(icon);
        });
        const basketImg = this.add.image(0, 0, "shopping_basket").setOrigin(0.5, 1).setScale(0.46);
        this.basketContainer.add(basketImg);
      }
      const onResize = () => this.layout();
      this.scale.on("resize", onResize);
      this.events.once(import_phaser15.default.Scenes.Events.SHUTDOWN, () => {
        this.scale.off("resize", onResize);
      });
      this.layout();
      this.speechBubble.show(
        isBus ? "Hooray! We are Smart Travelers!" : isHouse ? "Amazing! We learned how to take care of ourselves and our home!" : isRestaurant ? "Amazing work! We prepared the perfect order!" : "Hooray! You did an amazing job!",
        { autoHideMs: null }
      );
      this.speechBubble.syncToMascot(true);
      fadeInScene(this);
    }
    layout() {
      const { width, height } = this.scale;
      fitCoverBackground(this.bgImage, width, height);
      this.overlayRect.setPosition(width / 2, height / 2).setSize(width, height);
      const isRestaurant = this.level === "restaurant";
      const isHouse = this.level === "house";
      const isBus = this.level === "bus_station";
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
        const cardLeftEdge = width / 2 - 660 * cardScale / 2;
        const cardRightEdge = width / 2 + 660 * cardScale / 2;
        const leftX = Math.max(82, cardLeftEdge * 0.5);
        this.mascot.setLayout(leftX, height - 14, charH);
        this.speechBubble.setAvoidRects({
          minTop: 18,
          maxRight: Math.max(170, cardLeftEdge - 10),
          maxWidth: 256,
          allowSideFallback: false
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
            ease: "Sine.InOut"
          });
        }
        this.basketContainer.setPosition(rightX - 64, height - 14);
        this.basketContainer.setScale(Math.min(1, charH / 220));
      } else if (this.grocerSprite) {
        this.tweens.killTweensOf(this.grocerSprite);
      }
      this.speechBubble.syncToMascot(true);
    }
    update(_time, delta) {
      const { width, height } = this.scale;
      const dt = delta / 1e3;
      for (const p of this.confettiPieces) {
        p.obj.y += p.vy * dt;
        p.obj.x += p.vx * dt;
        p.obj.rotation += p.rot * dt;
        if (p.obj.y > height + 30) {
          p.obj.y = -30;
          p.obj.x = import_phaser15.default.Math.Between(20, Math.max(100, width - 20));
        }
      }
      this.speechBubble?.syncToMascot();
    }
  };

  // src/main.ts
  var config = {
    type: import_phaser16.default.AUTO,
    parent: "game-container",
    width: window.innerWidth || 1280,
    height: window.innerHeight || 720,
    backgroundColor: COLORS.skyLight,
    scale: {
      mode: import_phaser16.default.Scale.RESIZE,
      autoCenter: import_phaser16.default.Scale.CENTER_BOTH
    },
    render: {
      mipmapFilter: "LINEAR_MIPMAP_LINEAR",
      antialias: true,
      roundPixels: false
    },
    scene: [
      BootScene,
      MainMenuScene,
      TownMapScene,
      GroceryStoreScene,
      RestaurantScene,
      FamilyHouseScene,
      BusStationScene,
      CompletionScene
    ]
  };
  var game = new import_phaser16.default.Game(config);
  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w > 0 && h > 0) {
      game.scale.resize(w, h);
    }
  });
  var canvas = game.canvas;
  if (canvas) {
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
  }
  window.game = {
    state: gameState,
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dtMs = seconds * 1e3 / steps;
      for (let i = 0; i < steps; i++) {
        game.step(performance.now() + i * dtMs, dtMs);
      }
    },
    pause() {
      for (const s of game.scene.getScenes(true)) {
        s.scene.pause();
      }
    },
    resume() {
      for (const s of game.scene.getScenes(false)) {
        if (s.scene.isPaused()) {
          s.scene.resume();
        }
      }
    },
    setMuted(muted) {
      audioManager.setMasterMuted(muted);
    },
    _phaserGame: game
  };
})();
