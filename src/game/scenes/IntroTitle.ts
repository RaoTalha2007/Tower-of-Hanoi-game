import { Scene } from 'phaser';

/**
 * Intro Title scene - First screen with title and basic description
 */
export class IntroTitle extends Scene {
  constructor() {
    super('IntroTitle');
  }

  create() {
    const centerX = this.cameras.main.centerX;
    const centerY = this.cameras.main.centerY;

    // Consistent background with game
    this.cameras.main.setBackgroundColor('#4488AA');

    

    // Main Title
    const titleText = this.add
      .text(centerX, 70, 'TOWER OF HANOI', {
        fontSize: '56px',
        fontFamily: '"BitBold", "Tahoma"',
        color: '#FFD700',
        stroke: '#000000',
        strokeThickness: 5,
      })
      .setOrigin(0.5, 0.5);

    

    // Subtitle
    this.add
      .text(centerX, 180, 'A Classic Mathematical Puzzle', {
        fontSize: '22px',
        fontFamily: '"Tahoma"',
        color: '#87CEEB',
        stroke: '#000000',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    // Description
    const descriptionText = `The Tower of Hanoi is a mathematical game or puzzle 
consisting of three rods and a number of disks 
of various diameters, which can slide onto any rod.

The puzzle begins with the disks stacked on one rod 
in order of decreasing size, the smallest at the top, 
thus approximating a conical shape.`;

    this.add
      .text(centerX, 320, descriptionText, {
        fontSize: '18px',
        fontFamily: '"Tahoma"',
        color: '#FFFFFF',
        stroke: '#000000',
        strokeThickness: 3,
        align: 'center',
        lineSpacing: 8,
      })
      .setOrigin(0.5, 0.5);

    

    // Instructions
    this.add
      .text(centerX, 560, '→ Press SPACE or Click to Continue →', {
        fontSize: '18px',
        fontFamily: '"Tahoma"',
        color: '#FFD700',
        stroke: '#000000',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    // Pulsing animation for instruction text
    this.tweens.add({
      targets: titleText,
      scaleX: 1.05,
      scaleY: 1.05,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Fade in transition
    this.cameras.main.fadeIn(500, 0, 0, 0);

    // Input handling
    this.input.keyboard?.on('keydown-SPACE', () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(400, () => {
        this.scene.start('IntroRules');
      });
    });

    this.input.on('pointerdown', () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(400, () => {
        this.scene.start('IntroRules');
      });
    });
  }
}
