import Phaser from 'phaser';

export type MascotMood =
  | 'happy'
  | 'excited'
  | 'thinking'
  | 'confused'
  | 'encouraging'
  | 'celebrating';

interface MascotAnimConfig {
  textureKey: string;
  earToFootPx: number;
}

const MASCOT_TEXTURE_METRICS: Record<string, MascotAnimConfig> = {
  mascot_idle_anim: {
    textureKey: 'mascot_idle_anim',
    earToFootPx: 428,
  },
  mascot_encourage_anim: {
    textureKey: 'mascot_encourage_anim',
    earToFootPx: 435,
  },
  mascot_celebrate_anim: {
    textureKey: 'mascot_celebrate_anim',
    earToFootPx: 336,
  },
  mascot_excited: {
    textureKey: 'mascot_excited',
    earToFootPx: 504,
  },
  mascot_thinking: {
    textureKey: 'mascot_thinking',
    earToFootPx: 504,
  },
  mascot_confused: {
    textureKey: 'mascot_confused',
    earToFootPx: 540,
  },
};

export function registerMascotAnimations(scene: Phaser.Scene): void {
  const anims = scene.anims;

  if (!anims.exists('mascot_idle')) {
    anims.create({
      key: 'mascot_idle',
      frames: anims.generateFrameNumbers('mascot_idle_anim', { start: 0, end: 24 }),
      frameRate: 10,
      repeat: -1,
    });
  }

  if (!anims.exists('mascot_encourage_react')) {
    anims.create({
      key: 'mascot_encourage_react',
      frames: anims.generateFrameNumbers('mascot_encourage_anim', { start: 0, end: 20 }),
      frameRate: 12,
      repeat: 0,
    });
  }

  if (!anims.exists('mascot_encourage_hold')) {
    anims.create({
      key: 'mascot_encourage_hold',
      frames: anims.generateFrameNumbers('mascot_encourage_anim', {
        frames: [15, 16, 17, 18, 19, 20, 19, 18, 17, 16],
      }),
      frameRate: 8,
      repeat: -1,
    });
  }

  if (!anims.exists('mascot_celebrate_once')) {
    anims.create({
      key: 'mascot_celebrate_once',
      frames: anims.generateFrameNumbers('mascot_celebrate_anim', {
        frames: [0, 2, 4, 6, 8, 10, 12, 14, 15, 22, 24, 25],
      }),
      frameRate: 14,
      repeat: 0,
    });
  }

  if (!anims.exists('mascot_celebrate_loop')) {
    anims.create({
      key: 'mascot_celebrate_loop',
      frames: anims.generateFrameNumbers('mascot_celebrate_anim', { start: 0, end: 25 }),
      frameRate: 11,
      repeat: -1,
    });
  }
}

export class MascotCharacter {
  public readonly container: Phaser.GameObjects.Container;
  public readonly sprite: Phaser.GameObjects.Sprite;

  private readonly scene: Phaser.Scene;
  private mood: MascotMood = 'happy';
  private targetBodyHeight = 180;
  private currentTextureKey = 'mascot_idle_anim';
  private revertTimer: Phaser.Time.TimerEvent | null = null;
  private reactionTween: Phaser.Tweens.Tween | null = null;
  private poseMotionTween: Phaser.Tweens.Tween | null = null;
  private destroyed = false;

  constructor(scene: Phaser.Scene, x: number, y: number, depth = 30) {
    this.scene = scene;
    registerMascotAnimations(scene);

    this.container = scene.add.container(x, y).setDepth(depth);
    this.sprite = scene.add.sprite(0, 0, 'mascot_idle_anim', 0).setOrigin(0.5, 1);
    this.container.add(this.sprite);

    // Friendly tap reaction for curious kids
    this.sprite.setInteractive({ useHandCursor: true });
    this.sprite.on('pointerdown', () => {
      if (this.destroyed) return;
      this.playTapReaction();
    });

    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.cleanup();
    });

    this.setMood('happy');
  }

  public setLayout(x: number, y: number, targetBodyHeight: number): void {
    this.container.setPosition(x, y);
    this.targetBodyHeight = targetBodyHeight;
    this.applyScale();
  }

  public setVisible(visible: boolean): this {
    this.container.setVisible(visible);
    return this;
  }

  public setDepth(depth: number): this {
    this.container.setDepth(depth);
    return this;
  }

  public getMood(): MascotMood {
    return this.mood;
  }

  public getBodyHeight(): number {
    return this.targetBodyHeight;
  }

  public setMood(
    mood: MascotMood,
    options?: { loop?: boolean; revertAfterMs?: number }
  ): void {
    if (this.destroyed) return;

    this.clearRevertTimer();
    this.stopPoseMotion();
    this.sprite.off(Phaser.Animations.Events.ANIMATION_COMPLETE);
    this.mood = mood;

    if (mood === 'happy') {
      this.currentTextureKey = 'mascot_idle_anim';
      this.applyScale();
      this.sprite.play('mascot_idle', true);
      return;
    }

    if (mood === 'excited') {
      this.sprite.stop();
      this.currentTextureKey = 'mascot_excited';
      this.sprite.setTexture('mascot_excited');
      this.applyScale();
      this.playReactionBounce(1.08, 0.93, 120);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        y: { from: 0, to: -6 },
        duration: 280,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
      this.scheduleRevert(mood, options?.revertAfterMs);
      return;
    }

    if (mood === 'thinking') {
      this.sprite.stop();
      this.currentTextureKey = 'mascot_thinking';
      this.sprite.setTexture('mascot_thinking');
      this.applyScale();
      this.playReactionBounce(1.03, 0.98, 120);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        angle: { from: -2.5, to: 2.5 },
        duration: 750,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
      this.scheduleRevert(mood, options?.revertAfterMs);
      return;
    }

    if (mood === 'confused') {
      this.sprite.stop();
      this.currentTextureKey = 'mascot_confused';
      this.sprite.setTexture('mascot_confused');
      this.applyScale();
      this.playReactionBounce(1.04, 0.96, 110);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        angle: { from: -4, to: 4 },
        duration: 240,
        yoyo: true,
        repeat: 2,
        ease: 'Sine.InOut',
        onComplete: () => {
          if (!this.destroyed) {
            this.sprite.setAngle(0);
          }
        },
      });
      this.scheduleRevert(mood, options?.revertAfterMs);
      return;
    }

    if (mood === 'encouraging') {
      this.currentTextureKey = 'mascot_encourage_anim';
      this.applyScale();
      this.sprite.play('mascot_encourage_react');
      this.playReactionBounce(1.03, 0.97, 130);

      this.sprite.once(
        Phaser.Animations.Events.ANIMATION_COMPLETE,
        (anim: Phaser.Animations.Animation) => {
          if (!this.destroyed && this.mood === 'encouraging' && anim.key === 'mascot_encourage_react') {
            this.sprite.play('mascot_encourage_hold', true);
          }
        }
      );

      this.scheduleRevert(mood, options?.revertAfterMs);
      return;
    }

    // mood === 'celebrating'
    this.currentTextureKey = 'mascot_celebrate_anim';
    this.applyScale();
    this.playReactionBounce(1.07, 0.94, 120);

    if (options?.loop) {
      this.sprite.play('mascot_celebrate_loop', true);
    } else {
      this.sprite.play('mascot_celebrate_once');
      this.sprite.once(
        Phaser.Animations.Events.ANIMATION_COMPLETE,
        (anim: Phaser.Animations.Animation) => {
          if (!this.destroyed && this.mood === 'celebrating' && anim.key === 'mascot_celebrate_once') {
            this.setMood('happy');
          }
        }
      );
      this.scheduleRevert(mood, options?.revertAfterMs);
    }
  }

  private scheduleRevert(expectedMood: MascotMood, revertAfterMs?: number): void {
    if (revertAfterMs && revertAfterMs > 0) {
      this.revertTimer = this.scene.time.delayedCall(revertAfterMs, () => {
        if (!this.destroyed && this.mood === expectedMood) {
          this.setMood('happy');
        }
      });
    }
  }

  private stopPoseMotion(): void {
    if (this.poseMotionTween) {
      this.poseMotionTween.stop();
      this.poseMotionTween = null;
    }
    this.sprite.setPosition(0, 0);
    this.sprite.setAngle(0);
  }

  private playTapReaction(): void {
    if (this.mood === 'celebrating') {
      this.playReactionBounce(1.08, 0.93, 110);
      return;
    }
    this.setMood('excited', { revertAfterMs: 1100 });
  }

  private playReactionBounce(sx: number, sy: number, duration: number): void {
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
      ease: 'Sine.Out',
      onComplete: () => {
        if (!this.destroyed) {
          this.container.setScale(1, 1);
        }
        this.reactionTween = null;
      },
    });
  }

  private applyScale(): void {
    const metrics = MASCOT_TEXTURE_METRICS[this.currentTextureKey] ?? MASCOT_TEXTURE_METRICS.mascot_idle_anim;
    const scale = this.targetBodyHeight / metrics.earToFootPx;
    this.sprite.setScale(scale);
  }

  private clearRevertTimer(): void {
    if (this.revertTimer) {
      this.revertTimer.remove(false);
      this.revertTimer = null;
    }
  }

  private cleanup(): void {
    this.destroyed = true;
    this.clearRevertTimer();
    this.stopPoseMotion();
    if (this.reactionTween) {
      this.reactionTween.stop();
      this.reactionTween = null;
    }
    this.sprite.off(Phaser.Animations.Events.ANIMATION_COMPLETE);
  }
}
