import Phaser from 'phaser';

export type ChefBrunoMood =
  | 'idle'
  | 'happy'
  | 'talking'
  | 'excited'
  | 'celebrating'
  | 'thankful';

interface ChefMetrics {
  textureKey: string;
  hatToFootPx: number;
}

const CHEF_BRUNO_METRICS: Record<string, ChefMetrics> = {
  chef_bruno_idle_anim: {
    textureKey: 'chef_bruno_idle_anim',
    hatToFootPx: 497,
  },
  chef_bruno_celebrate_anim: {
    textureKey: 'chef_bruno_celebrate_anim',
    hatToFootPx: 492,
  },
  chef_bruno_happy: {
    textureKey: 'chef_bruno_happy',
    hatToFootPx: 504,
  },
  chef_bruno_talking: {
    textureKey: 'chef_bruno_talking',
    hatToFootPx: 503,
  },
  chef_bruno_excited: {
    textureKey: 'chef_bruno_excited',
    hatToFootPx: 500,
  },
  chef_bruno_thankful: {
    textureKey: 'chef_bruno_thankful',
    hatToFootPx: 622,
  },
};

export function registerChefBrunoAnimations(scene: Phaser.Scene): void {
  const anims = scene.anims;

  if (!anims.exists('chef_bruno_idle')) {
    anims.create({
      key: 'chef_bruno_idle',
      frames: anims.generateFrameNumbers('chef_bruno_idle_anim', { start: 0, end: 27 }),
      frameRate: 10,
      repeat: -1,
    });
  }

  if (!anims.exists('chef_bruno_celebrate_loop')) {
    anims.create({
      key: 'chef_bruno_celebrate_loop',
      frames: anims.generateFrameNumbers('chef_bruno_celebrate_anim', { start: 0, end: 26 }),
      frameRate: 11,
      repeat: -1,
    });
  }

  if (!anims.exists('chef_bruno_celebrate_once')) {
    anims.create({
      key: 'chef_bruno_celebrate_once',
      frames: anims.generateFrameNumbers('chef_bruno_celebrate_anim', {
        frames: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26],
      }),
      frameRate: 13,
      repeat: 0,
    });
  }
}

export class ChefBrunoCharacter {
  public readonly container: Phaser.GameObjects.Container;
  public readonly sprite: Phaser.GameObjects.Sprite;

  private readonly scene: Phaser.Scene;
  private mood: ChefBrunoMood = 'idle';
  private targetBodyHeight = 180;
  private currentTextureKey = 'chef_bruno_idle_anim';
  private revertTimer: Phaser.Time.TimerEvent | null = null;
  private reactionTween: Phaser.Tweens.Tween | null = null;
  private poseMotionTween: Phaser.Tweens.Tween | null = null;
  private destroyed = false;

  constructor(scene: Phaser.Scene, x: number, y: number, depth = 30) {
    this.scene = scene;
    registerChefBrunoAnimations(scene);

    this.container = scene.add.container(x, y).setDepth(depth);
    this.sprite = scene.add.sprite(0, 0, 'chef_bruno_idle_anim', 0).setOrigin(0.5, 1);
    this.container.add(this.sprite);

    this.sprite.setInteractive({ useHandCursor: true });
    this.sprite.on('pointerdown', () => {
      if (this.destroyed) return;
      this.playTapReaction();
    });

    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.cleanup();
    });

    this.setMood('idle');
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

  public getMood(): ChefBrunoMood {
    return this.mood;
  }

  public getBodyHeight(): number {
    return this.targetBodyHeight;
  }

  public setMood(
    mood: ChefBrunoMood,
    options?: { loop?: boolean; revertAfterMs?: number }
  ): void {
    if (this.destroyed) return;

    this.clearRevertTimer();
    this.stopPoseMotion();
    this.sprite.off(Phaser.Animations.Events.ANIMATION_COMPLETE);
    this.mood = mood;

    if (mood === 'idle') {
      this.currentTextureKey = 'chef_bruno_idle_anim';
      this.applyScale();
      this.sprite.play('chef_bruno_idle', true);
      return;
    }

    if (mood === 'happy') {
      this.sprite.stop();
      this.currentTextureKey = 'chef_bruno_happy';
      this.sprite.setTexture('chef_bruno_happy');
      this.applyScale();
      this.playReactionBounce(1.05, 0.96, 120);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        y: { from: 0, to: -4 },
        duration: 520,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
      this.scheduleRevert(mood, options?.revertAfterMs);
      return;
    }

    if (mood === 'talking') {
      this.sprite.stop();
      this.currentTextureKey = 'chef_bruno_talking';
      this.sprite.setTexture('chef_bruno_talking');
      this.applyScale();
      this.playReactionBounce(1.04, 0.97, 110);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        y: { from: 0, to: -3 },
        angle: { from: -1.5, to: 1.5 },
        duration: 360,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
      this.scheduleRevert(mood, options?.revertAfterMs);
      return;
    }

    if (mood === 'excited') {
      this.sprite.stop();
      this.currentTextureKey = 'chef_bruno_excited';
      this.sprite.setTexture('chef_bruno_excited');
      this.applyScale();
      this.playReactionBounce(1.08, 0.93, 120);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        y: { from: 0, to: -7 },
        duration: 280,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
      this.scheduleRevert(mood, options?.revertAfterMs);
      return;
    }

    if (mood === 'thankful') {
      this.sprite.stop();
      this.currentTextureKey = 'chef_bruno_thankful';
      this.sprite.setTexture('chef_bruno_thankful');
      this.applyScale();
      this.playReactionBounce(1.04, 0.97, 130);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        angle: { from: -2, to: 2 },
        duration: 640,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
      this.scheduleRevert(mood, options?.revertAfterMs);
      return;
    }

    // mood === 'celebrating'
    this.currentTextureKey = 'chef_bruno_celebrate_anim';
    this.applyScale();
    this.playReactionBounce(1.07, 0.94, 120);

    if (options?.loop) {
      this.sprite.play('chef_bruno_celebrate_loop', true);
    } else {
      this.sprite.play('chef_bruno_celebrate_once');
      this.sprite.once(
        Phaser.Animations.Events.ANIMATION_COMPLETE,
        (anim: Phaser.Animations.Animation) => {
          if (!this.destroyed && this.mood === 'celebrating' && anim.key === 'chef_bruno_celebrate_once') {
            this.setMood('idle');
          }
        }
      );
      this.scheduleRevert(mood, options?.revertAfterMs);
    }
  }

  private scheduleRevert(expectedMood: ChefBrunoMood, revertAfterMs?: number): void {
    if (revertAfterMs && revertAfterMs > 0) {
      this.revertTimer = this.scene.time.delayedCall(revertAfterMs, () => {
        if (!this.destroyed && this.mood === expectedMood) {
          this.setMood('idle');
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
    if (this.mood === 'celebrating' || this.mood === 'thankful') {
      this.playReactionBounce(1.07, 0.94, 110);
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
    const metrics = CHEF_BRUNO_METRICS[this.currentTextureKey] ?? CHEF_BRUNO_METRICS.chef_bruno_idle_anim;
    const scale = this.targetBodyHeight / metrics.hatToFootPx;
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
