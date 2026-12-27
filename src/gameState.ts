import type { GameStateSnapshot } from './types';

export const gameState: GameStateSnapshot = {
  screen: 'title',
  sceneName: 'MainMenu',
  score: 0,
  lives: 3,
  player: { x: 0, y: 0 },
  progress: '0/6',
  collected: [],
  mistakes: 0,
  stars: 0,
  phase: 'intro',
};

export function updateGameState(partial: Partial<GameStateSnapshot>): void {
  Object.assign(gameState, partial);
}
