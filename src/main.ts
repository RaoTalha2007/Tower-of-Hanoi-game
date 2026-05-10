import { AUTO, Game } from 'phaser';

import { Boot } from '@game/Boot';
import { Preloader } from '@game/Preloader';
import { IntroTitle } from '@game/scenes/IntroTitle';
import { IntroRules } from '@game/scenes/IntroRules';
import { Members } from '@game/scenes/Members';
import { Game as TowerHanoiGame } from '@game/scenes/Game';

const config: Phaser.Types.Core.GameConfig = {
  type: AUTO,
  width: 900,
  height: 680,
  parent: 'hanoi-container',
  backgroundColor: '#4488AA',
  antialias: true,
  physics: {
    default: 'arcade',
    //arcade: { debug: true },
  },
  scene: [Boot, Preloader, IntroTitle, IntroRules, Members, TowerHanoiGame],
};

export default new Game(config);
