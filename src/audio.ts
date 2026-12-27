import Phaser from 'phaser';
import type { GameSettings } from './types';
import { saveSettings } from './platform';

class AudioManager {
  private settings: GameSettings = {
    musicEnabled: true,
    sfxEnabled: true,
  };
  private bgm: Phaser.Sound.BaseSound | null = null;
  private soundMgr: Phaser.Sound.BaseSoundManager | null = null;
  private unlockBound = false;

  public applySettings(settings: GameSettings): void {
    this.settings = { ...settings };
    this.syncBgmState();
  }

  public getSettings(): GameSettings {
    return { ...this.settings };
  }

  public initForScene(scene: Phaser.Scene): void {
    this.soundMgr = scene.sound;
    if (!this.bgm && scene.cache.audio.exists('bgm_town')) {
      this.bgm = scene.sound.add('bgm_town', {
        loop: true,
        volume: 0.24,
      });
    }

    if (!this.unlockBound && scene.sound.locked) {
      this.unlockBound = true;
      scene.sound.once(Phaser.Sound.Events.UNLOCKED, () => {
        this.syncBgmState();
      });
    }

    this.syncBgmState();
  }

  public setMusicEnabled(enabled: boolean): void {
    this.settings.musicEnabled = enabled;
    this.syncBgmState();
    void saveSettings(this.settings);
  }

  public setSfxEnabled(enabled: boolean): void {
    this.settings.sfxEnabled = enabled;
    void saveSettings(this.settings);
  }

  public setMasterMuted(muted: boolean): void {
    this.settings.musicEnabled = !muted;
    this.settings.sfxEnabled = !muted;
    this.syncBgmState();
  }

  private syncBgmState(): void {
    if (!this.bgm) return;
    if (this.settings.musicEnabled) {
      if (!this.bgm.isPlaying && (!this.soundMgr || !this.soundMgr.locked)) {
        try {
          this.bgm.play();
        } catch {
          // Will start after first user gesture
        }
      }
    } else if (this.bgm.isPlaying) {
      this.bgm.pause();
    }
  }

  public ensureStartedOnGesture(): void {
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
        // Ignore autoplay rejection
      }
    }
  }

  private playSfx(key: string, volume: number): void {
    if (!this.settings.sfxEnabled || !this.soundMgr) return;
    if (!this.soundMgr.game.cache.audio.exists(key)) return;
    try {
      this.soundMgr.play(key, { volume });
    } catch {
      // Safe fallback
    }
  }

  public playClick(): void {
    this.ensureStartedOnGesture();
    this.playSfx('sfx_click', 0.55);
  }

  public playCorrect(): void {
    this.ensureStartedOnGesture();
    this.playSfx('sfx_correct', 0.65);
  }

  public playWrong(): void {
    this.ensureStartedOnGesture();
    this.playSfx('sfx_wrong', 0.5);
  }

  public playStar(): void {
    this.ensureStartedOnGesture();
    this.playSfx('sfx_star', 0.6);
  }

  public playComplete(): void {
    this.ensureStartedOnGesture();
    this.playSfx('sfx_complete', 0.7);
  }
}

export const audioManager = new AudioManager();
