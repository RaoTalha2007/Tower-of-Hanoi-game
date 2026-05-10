import { Scene } from 'phaser';

// Helpers
import { getInitialGameData } from '@game/common/functions/getInitialGameData';

/**
 * Members scene that displays team information and credits
 */
export class Members extends Scene {
  constructor() {
    super('Members');
  }

  create() {
    const centerX = this.cameras.main.centerX;
    const centerY = this.cameras.main.centerY;

    // Consistent background with game
    this.cameras.main.setBackgroundColor('#4488AA');

    
    // Title
    this.add
      .text(centerX, 70, 'PROJECT INFORMATION', {
        fontSize: '48px',
        fontFamily: '"BitBold", "Tahoma"',
        color: '#FFD700',
        stroke: '#000000',
        strokeThickness: 5,
      })
      .setOrigin(0.5, 0.5);


    // Course and University info
    const courseText = `Course: DISCRETE STRUCTURE
Semester: 2
University: Salim Habib University`;

    this.add
      .text(centerX, 190, courseText, {
        fontSize: '18px',
        fontFamily: '"Tahoma"',
        color: '#FFFFFF',
        stroke: '#000000',
        strokeThickness: 3,
        align: 'center',
        lineSpacing: 8,
      })
      .setOrigin(0.5, 0.5);


    // Members title
    this.add
      .text(centerX, 320, 'PROJECT TEAM', {
        fontSize: '28px',
        fontFamily: '"BitBold", "Tahoma"',
        color: '#FFFFFF',
        stroke: '#000000',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    // Members list - sorted alphabetically
    const members = [
      'Abdul Qadeer',
      'Maimoona Qasmi',
      'Muhammad Khizer',
      'Noman Mughal',
      'Rao Talha Amjad',
      'Syeda Hurma Ali',
    ];

    const membersText = members.join('\n');

    this.add
      .text(centerX, 450, membersText, {
        fontSize: '19px',
        fontFamily: '"Tahoma"',
        color: '#FFFFFF',
        stroke: '#000000',
        strokeThickness: 2.5,
        align: 'center',
        lineSpacing: 14,
      })
      .setOrigin(0.5, 0.5);

    

    // Instructions to continue
    this.add
      .text(centerX, 610, '→ Press SPACE or Click to Start Game →', {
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
    const initialGameData = getInitialGameData();

    this.input.keyboard?.on('keydown-SPACE', () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(400, () => {
        this.scene.start('Game', initialGameData);
      });
    });

    this.input.on('pointerdown', () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(400, () => {
        this.scene.start('Game', initialGameData);
      });
    });
  }
}
