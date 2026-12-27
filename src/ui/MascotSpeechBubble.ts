import Phaser from 'phaser';
import { FONT_BODY } from './UiHelpers';

export interface SpeechBubbleSpeaker {
  readonly container: Phaser.GameObjects.Container;
  getBodyHeight(): number;
}

export interface SpeechBubbleAvoidRects {
  listRight?: number;
  listBottom?: number;
  shelfLeft?: number;
  shelfBottom?: number;
  basketLeft?: number;
  minTop?: number;
  maxRight?: number;
  maxWidth?: number;
  allowSideFallback?: boolean;
}

export interface ShowSpeechOptions {
  /** Auto-hide duration in ms. Pass `null` to keep visible until replaced or hidden. */
  autoHideMs?: number | null;
}

const OUTLINE_COLOR = 0x4a311d;
const SHADOW_COLOR = 0x3e2715;
const INNER_SHADE_COLOR = 0xf4ead8;
const TEXT_COLOR = '#3b2412';

export class MascotSpeechBubble {
  public readonly container: Phaser.GameObjects.Container;

  private readonly scene: Phaser.Scene;
  private readonly mascot: SpeechBubbleSpeaker;
  private readonly bg: Phaser.GameObjects.Graphics;
  private readonly textObj: Phaser.GameObjects.Text;

  private currentMessage = '';
  private showing = false;
  private paused = false;
  private remainingHideMs: number | null = null;
  private hideStartTime = 0;

  private activeTween: Phaser.Tweens.Tween | null = null;
  private autoHideTimer: Phaser.Time.TimerEvent | null = null;

  private avoidRects: SpeechBubbleAvoidRects = {
    listRight: 256,
    listBottom: 466,
    shelfLeft: 320,
    shelfBottom: 520,
    basketLeft: 1060,
  };

  private lastMascotX = Number.NaN;
  private lastMascotY = Number.NaN;
  private lastMascotH = Number.NaN;
  private lastViewportW = 0;
  private lastViewportH = 0;
  private destroyed = false;

  constructor(scene: Phaser.Scene, mascot: SpeechBubbleSpeaker, depth = 62) {
    this.scene = scene;
    this.mascot = mascot;

    this.container = scene.add.container(0, 0).setDepth(depth).setVisible(false).setAlpha(0);
    this.bg = scene.add.graphics();
    this.textObj = scene.add
      .text(0, 0, '', {
        fontFamily: FONT_BODY,
        fontSize: '15px',
        color: TEXT_COLOR,
        fontStyle: 'bold',
        align: 'center',
        lineSpacing: 3,
        wordWrap: { width: 240, useAdvancedWrap: true },
      })
      .setOrigin(0.5);

    this.container.add([this.bg, this.textObj]);

    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.cleanup();
    });
  }

  public setAvoidRects(rects: SpeechBubbleAvoidRects): void {
    this.avoidRects = { ...rects };
    if (this.showing && this.currentMessage) {
      this.redrawAndPosition();
    }
  }

  public show(message: string, options?: ShowSpeechOptions): void {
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
      // Snappy comic refresh pop when replacing an active message
      this.container.setAlpha(1);
      this.container.setScale(0.86);
      this.activeTween = this.scene.tweens.add({
        targets: this.container,
        scaleX: 1,
        scaleY: 1,
        duration: 190,
        ease: 'Back.Out',
        onComplete: () => {
          this.activeTween = null;
        },
      });
    } else {
      // Smooth cartoon pop-in anchored at the speech tail tip
      this.container.setAlpha(0);
      this.container.setScale(0.38);
      this.activeTween = this.scene.tweens.add({
        targets: this.container,
        scaleX: 1,
        scaleY: 1,
        alpha: 1,
        duration: 230,
        ease: 'Back.Out',
        onComplete: () => {
          this.activeTween = null;
        },
      });
    }

    // Schedule gentle auto-hide unless explicitly disabled (e.g. celebration)
    if (options?.autoHideMs === null) {
      this.remainingHideMs = null;
    } else {
      const durationMs =
        options?.autoHideMs ?? Math.max(4600, Math.min(8200, 2800 + trimmed.length * 55));
      this.remainingHideMs = durationMs;
      if (!this.paused) {
        this.startAutoHideTimer(durationMs);
      }
    }
  }

  public hide(immediate = false): void {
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
      ease: 'Back.In',
      onComplete: () => {
        this.activeTween = null;
        if (!this.destroyed && !this.showing) {
          this.container.setVisible(false);
          this.container.setScale(1);
        }
      },
    });
  }

  public setPaused(paused: boolean): void {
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
  public syncToMascot(force = false): void {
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

    if (
      !force &&
      Math.abs(mx - this.lastMascotX) < 0.5 &&
      Math.abs(my - this.lastMascotY) < 0.5 &&
      Math.abs(mh - this.lastMascotH) < 0.5 &&
      width === this.lastViewportW &&
      height === this.lastViewportH
    ) {
      return;
    }

    this.redrawAndPosition();
  }

  public getText(): string {
    return this.currentMessage;
  }

  public isVisible(): boolean {
    return this.showing && this.container.visible;
  }

  private redrawAndPosition(): void {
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

    // Responsive typography & sizing for landscape viewports
    const compactScale = Phaser.Math.Clamp(Math.min(width / 1180, height / 660), 0.78, 1);
    const fontSize = Math.round(15.5 * compactScale);
    const padX = Math.round(16 * compactScale);
    const padY = Math.round(10 * compactScale);
    const radius = Math.round(17 * compactScale);
    const tailH = Math.round(12 * compactScale);

    // Compute available space directly above mascot's head
    const explicitMaxRight = this.avoidRects.maxRight;
    const shelfLeft = this.avoidRects.shelfLeft ?? width - safeMargin;
    const maxAboveRight =
      explicitMaxRight !== undefined
        ? Math.max(safeMargin + 144, Math.min(width - safeMargin, explicitMaxRight))
        : Math.max(safeMargin + 190, shelfLeft - 10);
    const maxWidthCap = this.avoidRects.maxWidth ?? 304;
    const maxAboveW = Phaser.Math.Clamp(maxAboveRight - safeMargin, 144, maxWidthCap);

    this.textObj.setFontSize(`${fontSize}px`);
    this.textObj.setLineSpacing(Math.round(2.5 * compactScale));
    this.textObj.setWordWrapWidth(maxAboveW - padX * 2, true);
    this.textObj.setText(this.currentMessage);

    const textW = Math.ceil(this.textObj.width);
    const textH = Math.ceil(this.textObj.height);
    const boxW = Phaser.Math.Clamp(textW + padX * 2, 118, maxAboveW);
    const boxH = Math.max(Math.round(38 * compactScale), textH + padY * 2);

    const tailTipYAbove = headTopY - earClearance;
    const bubbleTopAbove = tailTipYAbove - tailH - boxH;
    const minTopBound =
      this.avoidRects.minTop !== undefined
        ? this.avoidRects.minTop
        : (this.avoidRects.listBottom ?? 12) + 2;
    const allowSideFallback = this.avoidRects.allowSideFallback ?? true;
    const fitsDirectlyAbove = !allowSideFallback || bubbleTopAbove >= minTopBound;

    if (fitsDirectlyAbove) {
      // Primary placement: directly ABOVE the mascot's head with downward triangular tail
      const tailTipX = Phaser.Math.Clamp(mx, safeMargin + 22, maxAboveRight - 22);
      const minTailTipY = minTopBound + boxH + tailH;
      const tailTipY = Math.max(tailTipYAbove, minTailTipY);

      // Center bubble over mascot, clamped cleanly between left safe edge and right obstacle
      const desiredCenterX = mx + Math.min(28, boxW * 0.14);
      const minCenterX = safeMargin + boxW / 2;
      const maxCenterX = Math.max(minCenterX, maxAboveRight - boxW / 2);
      const worldCenterX = Phaser.Math.Clamp(desiredCenterX, minCenterX, maxCenterX);

      // Container origin (0, 0) sits at the tail tip so pop-in scales out from above the mascot
      this.container.setPosition(tailTipX, tailTipY);

      const localCenterX = worldCenterX - tailTipX;
      const rectX = localCenterX - boxW / 2;
      const rectY = -tailH - boxH;

      this.drawAboveBubble(rectX, rectY, boxW, boxH, radius, tailH);
      this.textObj.setPosition(localCenterX, rectY + boxH / 2 - 1);
      return;
    }

    // Responsive compact-viewport fallback (when short screen brings shopping list close to mascot's head):
    // Keep bubble clear of both the shopping list on the left and the grocery shelves above,
    // with the triangular tail pointing directly toward the mascot's head.
    const listRight = this.avoidRects.listRight ?? 256;
    const listBottom = this.avoidRects.listBottom ?? 466;
    const shelfBottom = this.avoidRects.shelfBottom ?? 520;
    const basketLeft = this.avoidRects.basketLeft ?? width - 160;
    const mascotSideAnchor = mx + Math.max(44, mh * 0.48);

    // Measure first at generous side width to determine bubble height
    const preliminaryRight = Math.max(mascotSideAnchor + 180, basketLeft - 14);
    const preliminaryMaxW = Phaser.Math.Clamp(preliminaryRight - mascotSideAnchor, 175, 290);
    this.textObj.setWordWrapWidth(preliminaryMaxW - padX * 2, true);
    this.textObj.setText(this.currentMessage);

    const preTextH = Math.ceil(this.textObj.height);
    const preBoxH = Math.max(Math.round(36 * compactScale), preTextH + padY * 2);

    const desiredRectTop = Math.max(
      shelfBottom + 6,
      Math.min(height - preBoxH - 12, headTopY - preBoxH * 0.35)
    );

    // Only push right of listRight if the bubble vertically overlaps the shopping list
    const overlapsList = desiredRectTop < listBottom + 4;
    const sideLeft = overlapsList ? Math.max(listRight + 10, mascotSideAnchor) : mascotSideAnchor + 12;
    const sideRight = Math.max(sideLeft + 180, basketLeft - 14);
    const maxSideW = Phaser.Math.Clamp(sideRight - sideLeft, 175, 290);

    this.textObj.setWordWrapWidth(maxSideW - padX * 2, true);
    this.textObj.setText(this.currentMessage);

    const sideTextW = Math.ceil(this.textObj.width);
    const sideTextH = Math.ceil(this.textObj.height);
    const sideBoxW = Phaser.Math.Clamp(sideTextW + padX * 2, 118, maxSideW);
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

  private drawAboveBubble(
    rectX: number,
    rectY: number,
    boxW: number,
    boxH: number,
    radius: number,
    tailH: number
  ): void {
    const g = this.bg;
    g.clear();

    const bottomY = rectY + boxH; // equals -tailH
    const halfBase = 9;
    const minBaseCenter = rectX + radius + halfBase + 2;
    const maxBaseCenter = rectX + boxW - radius - halfBase - 2;
    const baseCenterX = Phaser.Math.Clamp(0, minBaseCenter, Math.max(minBaseCenter, maxBaseCenter));
    const tailLeftX = baseCenterX - halfBase;
    const tailRightX = baseCenterX + halfBase;

    // 1. Soft comic drop shadow
    g.fillStyle(SHADOW_COLOR, 0.18);
    g.fillRoundedRect(rectX + 2, rectY + 4, boxW, boxH, radius);
    g.fillTriangle(tailLeftX + 2, bottomY + 3, tailRightX + 2, bottomY + 3, 2, 4);

    // 2. White rounded bubble + soft dark cartoon outline
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(rectX, rectY, boxW, boxH, radius);
    g.lineStyle(3.5, OUTLINE_COLOR, 1);
    g.strokeRoundedRect(rectX, rectY, boxW, boxH, radius);

    // 3. Subtle storybook inner bottom rim shade (gives comic depth without hurting readability)
    g.fillStyle(INNER_SHADE_COLOR, 0.55);
    g.fillRoundedRect(
      rectX + 6,
      bottomY - 8,
      Math.max(12, boxW - 12),
      5,
      3
    );

    // 4. Subtle comic top-left highlight accent
    g.fillStyle(0xe8f4ff, 0.65);
    g.fillRoundedRect(rectX + 12, rectY + 4, Math.min(34, boxW * 0.2), 3.5, 2);

    // 5. Seamless white triangular tail bridging the bottom border
    g.fillStyle(0xffffff, 1);
    g.fillTriangle(tailLeftX - 1, bottomY - 3, tailRightX + 1, bottomY - 3, 0, -1);

    // 6. Clean cartoon outline along the two outer tail edges
    g.lineStyle(3.5, OUTLINE_COLOR, 1);
    g.beginPath();
    g.moveTo(tailLeftX, bottomY - 0.5);
    g.lineTo(0, 0);
    g.lineTo(tailRightX, bottomY - 0.5);
    g.strokePath();
  }

  private drawSideBubble(
    rectX: number,
    rectY: number,
    boxW: number,
    boxH: number,
    radius: number
  ): void {
    const g = this.bg;
    g.clear();

    const tailHalf = 8;
    const minBaseY = rectY + radius + tailHalf + 2;
    const maxBaseY = rectY + boxH - radius - tailHalf - 2;
    const baseY = Phaser.Math.Clamp(0, minBaseY, Math.max(minBaseY, maxBaseY));
    const tailTopY = baseY - tailHalf;
    const tailBotY = baseY + tailHalf;

    // 1. Soft comic drop shadow
    g.fillStyle(SHADOW_COLOR, 0.18);
    g.fillRoundedRect(rectX + 2, rectY + 4, boxW, boxH, radius);
    g.fillTriangle(rectX + 2, tailTopY + 4, rectX + 2, tailBotY + 4, 2, 4);

    // 2. White rounded bubble + soft dark cartoon outline
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(rectX, rectY, boxW, boxH, radius);
    g.lineStyle(3.5, OUTLINE_COLOR, 1);
    g.strokeRoundedRect(rectX, rectY, boxW, boxH, radius);

    // 3. Subtle storybook inner bottom rim shade
    g.fillStyle(INNER_SHADE_COLOR, 0.55);
    g.fillRoundedRect(rectX + 6, rectY + boxH - 8, Math.max(12, boxW - 12), 5, 3);

    // 4. Seamless white triangular tail pointing left toward the mascot
    g.fillStyle(0xffffff, 1);
    g.fillTriangle(rectX + 3, tailTopY - 1, rectX + 3, tailBotY + 1, 1, 0);

    // 5. Clean cartoon outline along the two outer tail edges
    g.lineStyle(3.5, OUTLINE_COLOR, 1);
    g.beginPath();
    g.moveTo(rectX + 0.5, tailTopY);
    g.lineTo(0, 0);
    g.lineTo(rectX + 0.5, tailBotY);
    g.strokePath();
  }

  private startAutoHideTimer(durationMs: number): void {
    this.clearAutoHideTimer();
    this.hideStartTime = this.scene.time.now;
    this.autoHideTimer = this.scene.time.delayedCall(durationMs, () => {
      this.autoHideTimer = null;
      this.hide();
    });
  }

  private clearAutoHideTimer(): void {
    if (this.autoHideTimer) {
      this.autoHideTimer.remove(false);
      this.autoHideTimer = null;
    }
  }

  private cancelTween(): void {
    if (this.activeTween) {
      this.activeTween.stop();
      this.activeTween = null;
    }
  }

  private cleanup(): void {
    this.destroyed = true;
    this.clearAutoHideTimer();
    this.cancelTween();
  }
}
