import Phaser from 'phaser';
import { COLORS } from './data/gameData';
import { gameState } from './gameState';
import { audioManager } from './audio';
import { BootScene } from './scenes/BootScene';
import { MainMenuScene } from './scenes/MainMenuScene';
import { TownMapScene } from './scenes/TownMapScene';
import { GroceryStoreScene } from './scenes/GroceryStoreScene';
import { RestaurantScene } from './scenes/RestaurantScene';
import { FamilyHouseScene } from './scenes/FamilyHouseScene';
import { BusStationScene } from './scenes/BusStationScene';
import { CompletionScene } from './scenes/CompletionScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: window.innerWidth || 1280,
  height: window.innerHeight || 720,
  backgroundColor: COLORS.skyLight,
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  render: {
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    antialias: true,
    roundPixels: false,
  },
  scene: [
    BootScene,
    MainMenuScene,
    TownMapScene,
    GroceryStoreScene,
    RestaurantScene,
    FamilyHouseScene,
    BusStationScene,
    CompletionScene,
  ],
};

const game = new Phaser.Game(config);

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w > 0 && h > 0) {
    game.scale.resize(w, h);
  }
});

const canvas = game.canvas;
if (canvas) {
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });
}

window.game = {
  state: gameState,
  sim(seconds: number) {
    const steps = Math.max(1, Math.round(seconds * 60));
    const dtMs = (seconds * 1000) / steps;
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
  setMuted(muted: boolean) {
    audioManager.setMasterMuted(muted);
  },
  _phaserGame: game,
};
