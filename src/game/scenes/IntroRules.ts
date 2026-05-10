import { Scene } from 'phaser';

/**
 * Intro Rules scene - Second screen with game rules and objective
 */
export class IntroRules extends Scene {
  constructor() {
    super('IntroRules');
  }

  create() {
    const centerX = this.cameras.main.centerX;
    const centerY = this.cameras.main.centerY;

    // Consistent background with game
    this.cameras.main.setBackgroundColor('#4488AA');


    // Title
    this.add
      .text(centerX, 70, 'GAME OBJECTIVE & RULES', {
        fontSize: '48px',
        fontFamily: '"BitBold", "Tahoma"',
        color: '#FFD700',
        stroke: '#000000',
        strokeThickness: 5,
      })
      .setOrigin(0.5, 0.5);



    // Objective
    this.add
      .text(centerX, 180, 'OBJECTIVE', {
        fontSize: '24px',
        fontFamily: '"BitBold", "Tahoma"',
        color: '#FFFFFF',
        stroke: '#000000',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    this.add
      .text(
        centerX,
        225,
        'Move all disks from the first rod to the third rod',
        {
          fontSize: '18px',
          fontFamily: '"Tahoma"',
          color: '#FFFFFF',
          stroke: '#000000',
          strokeThickness: 2.5,
          align: 'center',
        }
      )
      .setOrigin(0.5, 0.5);


    // Rules
    this.add
      .text(centerX, 320, 'RULES', {
        fontSize: '24px',
        fontFamily: '"BitBold", "Tahoma"',
        color: '#FFFFFF',
        stroke: '#000000',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    const rulesText = `1. Only one disk can be moved at a time

2. A larger disk may not be placed on a smaller disk

3. You can move disks between any rods`;

    this.add
      .text(centerX, 430, rulesText, {
        fontSize: '18px',
        fontFamily: '"Tahoma"',
        color: '#FFFFFF',
        stroke: '#000000',
        strokeThickness: 2.5,
        align: 'center',
        lineSpacing: 14,
      })
      .setOrigin(0.5, 0.5);

    

    // Instructions
    this.add
      .text(centerX, 610, '→ Press SPACE or Click to Continue →', {
        fontSize: '16px',
        fontFamily: '"Tahoma"',
        color: '#FFD700',
        stroke: '#000000',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    // Fade in transition
    this.cameras.main.fadeIn(500, 0, 0, 0);

    // Input handling
    this.input.keyboard?.on('keydown-SPACE', () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(400, () => {
        this.scene.start('Members');
      });
    });

    this.input.on('pointerdown', () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(400, () => {
        this.scene.start('Members');
      });
    });
  }
}
