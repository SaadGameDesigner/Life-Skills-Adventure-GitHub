import Phaser from 'phaser';
import { ALL_ITEM_TEXTURES, TOWN_BUILDINGS, COLORS } from '../data/gameData';
import { loadSettings } from '../platform';
import { audioManager } from '../audio';
import { registerMascotAnimations } from '../ui/MascotHelper';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload(): void {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor(COLORS.skyLight);

    // Simple cheerful loading bar
    const barW = Math.min(340, width - 80);
    const barH = 26;
    const bx = width / 2 - barW / 2;
    const by = height / 2 + 12;

    const bgBox = this.add.graphics();
    bgBox.fillStyle(0xffffff, 0.9);
    bgBox.fillRoundedRect(bx, by, barW, barH, 13);
    bgBox.lineStyle(3, COLORS.creamBorder, 1);
    bgBox.strokeRoundedRect(bx, by, barW, barH, 13);

    const fillBox = this.add.graphics();
    const loadingLabel = this.add
      .text(width / 2, height / 2 - 24, 'Loading Little Town...', {
        fontFamily: '"Lilita One", sans-serif',
        fontSize: '28px',
        color: '#5c3a21',
      })
      .setOrigin(0.5);

    this.load.on('progress', (val: number) => {
      fillBox.clear();
      fillBox.fillStyle(COLORS.greenBtn, 1);
      const fillW = Math.max(20, (barW - 8) * val);
      fillBox.fillRoundedRect(bx + 4, by + 4, fillW, barH - 8, 9);
    });

    this.load.on('complete', () => {
      loadingLabel.setText('Ready!');
    });

    // Backgrounds
    this.load.image('menu_town_bg', 'assets/backgrounds/menu_town_bg.png');
    this.load.image('town_map_bg', 'assets/backgrounds/town_map_bg.png');
    this.load.image('grocery_interior_bg', 'assets/backgrounds/grocery_interior_bg.png');

    // Props
    this.load.image('wooden_shelf', 'assets/sprites/wooden_shelf.png');
    this.load.image('shopping_basket', 'assets/sprites/shopping_basket.png');
    this.load.image('gold_star', 'assets/sprites/gold_star.png');

    // Explorer Mascot Spritesheets, Expressions & Portraits
    this.load.spritesheet('mascot_idle_anim', 'assets/sprites/mascot_idle_anim_8x4.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('mascot_encourage_anim', 'assets/sprites/mascot_encourage_anim_8x4.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('mascot_celebrate_anim', 'assets/sprites/mascot_celebrate_anim_8x4.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.image('mascot_excited', 'assets/sprites/mascot_excited.png');
    this.load.image('mascot_thinking', 'assets/sprites/mascot_thinking.png');
    this.load.image('mascot_confused', 'assets/sprites/mascot_confused.png');
    this.load.image('mascot_portrait_happy', 'assets/sprites/mascot_portrait_happy.png');
    this.load.image('mascot_portrait_encouraging', 'assets/sprites/mascot_portrait_encouraging.png');
    this.load.image('mascot_portrait_celebrating', 'assets/sprites/mascot_portrait_celebrating.png');

    // Lop-eared Bunny Grocer
    this.load.image('grocer_bunny_happy', 'assets/sprites/grocer_bunny_happy.png');
    this.load.image('grocer_bunny_celebrating', 'assets/sprites/grocer_bunny_celebrating.png');

    // Buildings
    for (const b of TOWN_BUILDINGS) {
      this.load.image(b.textureKey, `assets/sprites/${b.textureKey}.png`);
    }

    // Grocery Products
    for (const texKey of ALL_ITEM_TEXTURES) {
      this.load.image(texKey, `assets/sprites/${texKey}.png`);
    }

    // Audio
    this.load.audio('bgm_town', 'assets/audio/bgm_town.mp3');
    this.load.audio('sfx_click', 'assets/audio/sfx_click.wav');
    this.load.audio('sfx_correct', 'assets/audio/sfx_correct.wav');
    this.load.audio('sfx_wrong', 'assets/audio/sfx_wrong.wav');
    this.load.audio('sfx_star', 'assets/audio/sfx_star.wav');
    this.load.audio('sfx_complete', 'assets/audio/sfx_complete.wav');
  }

  async create(): Promise<void> {
    registerMascotAnimations(this);

    const settings = await loadSettings();
    audioManager.applySettings(settings);

    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise<void>((resolve) => setTimeout(resolve, 1200)),
        ]);
      } catch {
        // Proceed if font promise rejects
      }
    }

    this.scene.start('MainMenuScene');
  }
}
