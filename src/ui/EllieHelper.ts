import Phaser from 'phaser';

export type EllieMood =
  | 'happy'
  | 'curious'
  | 'thoughtful'
  | 'confused'
  | 'appreciative'
  | 'excited'
  | 'celebrating';

interface EllieMetrics {
  textureKey: string;
  earToFootPx: number;
}

const ELLIE_METRICS: Record<string, EllieMetrics> = {
  ellie_idle_anim: {
    textureKey: 'ellie_idle_anim',
    earToFootPx: 476,
  },
  ellie_celebrate_anim: {
    textureKey: 'ellie_celebrate_anim',
    earToFootPx: 491,
  },
  ellie_happy: {
    textureKey: 'ellie_happy',
    earToFootPx: 504,
  },
  ellie_expressions_sheet: {
    textureKey: 'ellie_expressions_sheet',
    earToFootPx: 384,
  },
};

const EXPRESSION_FRAME_MAP: Record<
  Exclude<EllieMood, 'happy' | 'celebrating'>,
  number
> = {
  curious: 0,
  thoughtful: 1,
  confused: 2,
  appreciative: 4,
  excited: 5,
};

export function registerEllieAnimations(scene: Phaser.Scene): void {
  const anims = scene.anims;

  if (!anims.exists('ellie_idle') && scene.textures.exists('ellie_idle_anim')) {
    anims.create({
      key: 'ellie_idle',
      frames: anims.generateFrameNumbers('ellie_idle_anim', { start: 0, end: 26 }),
      frameRate: 10,
      repeat: -1,
    });
  }

  if (!anims.exists('ellie_celebrate_loop') && scene.textures.exists('ellie_celebrate_anim')) {
    anims.create({
      key: 'ellie_celebrate_loop',
      frames: anims.generateFrameNumbers('ellie_celebrate_anim', { start: 0, end: 26 }),
      frameRate: 11,
      repeat: -1,
    });
  }

  if (!anims.exists('ellie_celebrate_once') && scene.textures.exists('ellie_celebrate_anim')) {
    anims.create({
      key: 'ellie_celebrate_once',
      frames: anims.generateFrameNumbers('ellie_celebrate_anim', {
        frames: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26],
      }),
      frameRate: 13,
      repeat: 0,
    });
  }
}

export class EllieCharacter {
  public readonly container: Phaser.GameObjects.Container;
  public readonly sprite: Phaser.GameObjects.Sprite;

  private readonly scene: Phaser.Scene;
  private mood: EllieMood = 'happy';
  private targetBodyHeight = 180;
  private currentTextureKey = 'ellie_idle_anim';
  private revertTimer: Phaser.Time.TimerEvent | null = null;
  private reactionTween: Phaser.Tweens.Tween | null = null;
  private poseMotionTween: Phaser.Tweens.Tween | null = null;
  private destroyed = false;

  constructor(scene: Phaser.Scene, x: number, y: number, depth = 30) {
    this.scene = scene;
    registerEllieAnimations(scene);

    this.container = scene.add.container(x, y).setDepth(depth);
    const initTex = scene.textures.exists('ellie_idle_anim') ? 'ellie_idle_anim' : 'ellie_happy';
    this.currentTextureKey = initTex;
    this.sprite = scene.add.sprite(0, 0, initTex, 0).setOrigin(0.5, 1);
    this.container.add(this.sprite);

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

  public getMood(): EllieMood {
    return this.mood;
  }

  public getBodyHeight(): number {
    return this.targetBodyHeight;
  }

  public setMood(
    mood: EllieMood,
    options?: { loop?: boolean; revertAfterMs?: number }
  ): void {
    if (this.destroyed) return;

    this.clearRevertTimer();
    this.stopPoseMotion();
    this.sprite.off(Phaser.Animations.Events.ANIMATION_COMPLETE);
    this.mood = mood;

    if (mood === 'happy') {
      if (this.scene.anims.exists('ellie_idle')) {
        this.currentTextureKey = 'ellie_idle_anim';
        this.applyScale();
        this.sprite.play('ellie_idle', true);
      } else {
        this.sprite.stop();
        this.currentTextureKey = 'ellie_happy';
        this.sprite.setTexture('ellie_happy');
        this.applyScale();
      }
      return;
    }

    if (mood === 'celebrating') {
      if (this.scene.anims.exists('ellie_celebrate_loop')) {
        this.currentTextureKey = 'ellie_celebrate_anim';
        this.applyScale();
        this.playReactionBounce(1.07, 0.94, 120);
        if (options?.loop) {
          this.sprite.play('ellie_celebrate_loop', true);
        } else {
          this.sprite.play('ellie_celebrate_once');
          this.sprite.once(
            Phaser.Animations.Events.ANIMATION_COMPLETE,
            (anim: Phaser.Animations.Animation) => {
              if (!this.destroyed && this.mood === 'celebrating' && anim.key === 'ellie_celebrate_once') {
                this.setMood('happy');
              }
            }
          );
          this.scheduleRevert(mood, options?.revertAfterMs);
        }
      } else {
        this.sprite.stop();
        this.currentTextureKey = 'ellie_expressions_sheet';
        this.sprite.setTexture('ellie_expressions_sheet', 6);
        this.applyScale();
        this.playReactionBounce(1.08, 0.93, 120);
      }
      return;
    }

    // Discrete expression frames from ellie_expressions_sheet
    this.sprite.stop();
    const frameIdx = EXPRESSION_FRAME_MAP[mood];
    this.currentTextureKey = 'ellie_expressions_sheet';
    this.sprite.setTexture('ellie_expressions_sheet', frameIdx);
    this.applyScale();

    if (mood === 'curious') {
      this.playReactionBounce(1.04, 0.97, 110);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        angle: { from: -2, to: 2 },
        duration: 600,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
    } else if (mood === 'thoughtful') {
      this.playReactionBounce(1.03, 0.98, 120);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        angle: { from: -2.2, to: 2.2 },
        duration: 720,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
    } else if (mood === 'confused') {
      this.playReactionBounce(1.04, 0.96, 110);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        angle: { from: -3.5, to: 3.5 },
        duration: 240,
        yoyo: true,
        repeat: 2,
        ease: 'Sine.InOut',
        onComplete: () => {
          if (!this.destroyed) this.sprite.setAngle(0);
        },
      });
    } else if (mood === 'appreciative') {
      this.playReactionBounce(1.06, 0.95, 120);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        y: { from: 0, to: -4 },
        duration: 440,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
    } else if (mood === 'excited') {
      this.playReactionBounce(1.08, 0.93, 120);
      this.poseMotionTween = this.scene.tweens.add({
        targets: this.sprite,
        y: { from: 0, to: -6 },
        duration: 300,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.InOut',
      });
    }

    this.scheduleRevert(mood, options?.revertAfterMs);
  }

  private scheduleRevert(expectedMood: EllieMood, revertAfterMs?: number): void {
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
      this.playReactionBounce(1.07, 0.94, 110);
      return;
    }
    this.playReactionBounce(1.06, 0.95, 110);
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
    const metrics = ELLIE_METRICS[this.currentTextureKey] ?? ELLIE_METRICS.ellie_happy;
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
