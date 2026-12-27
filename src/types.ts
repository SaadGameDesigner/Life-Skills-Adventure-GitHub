export type SceneKey =
  | 'BootScene'
  | 'MainMenuScene'
  | 'TownMapScene'
  | 'GroceryStoreScene'
  | 'RestaurantScene'
  | 'FamilyHouseScene'
  | 'BusStationScene'
  | 'CompletionScene';

export interface GameSettings {
  musicEnabled: boolean;
  sfxEnabled: boolean;
}

export interface BuildingDef {
  id: string;
  label: string;
  textureKey: string;
  unlocked: boolean;
  targetScene?: SceneKey;
  enterMsg?: string;
  comingSoonMsg: string;
  relX: number;
  relY: number;
  bodyHeightPx: number;
  texWidth: number;
  texHeight: number;
}

export interface ShoppingListEntryDef {
  productId: string;
  name: string;
  iconTextureKey: string;
  requiredQty: number;
  category: string;
  explanation: string;
  foundMessage: string;
}

export interface ShelfItemDef {
  instanceId: string;
  productId: string;
  name: string;
  textureKey: string;
  rackIndex: 0 | 1;
  tierIndex: 0 | 1 | 2;
  slotXNorm: number; // X inside 512px shelf sprite (0..512)
  slotYOffset?: number; // optional vertical offset in shelf texture px
  bodyHeightPx: number;
  texHeight: number;
  visualScaleMult?: number;
  isTarget: boolean;
}

export interface ShelfSectionLabel {
  rackIndex: 0 | 1;
  tierIndex: 0 | 1 | 2;
  label: string;
}

export interface CompletedListSummary {
  productId: string;
  name: string;
  iconTextureKey: string;
  collectedQty: number;
  requiredQty: number;
}

export interface CompletionData {
  level?: 'grocery' | 'restaurant' | 'house' | 'bus_station';
  mistakes: number;
  stars: number;
  totalUnitsCollected: number;
  completedList: CompletedListSummary[];
  tasksCompleted?: number;
  totalTasks?: number;
}

export interface GameStateSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  sceneName: string;
  score: number;
  lives: number;
  player: {
    x: number;
    y: number;
  };
  progress: string;
  collected: string[];
  mistakes: number;
  stars: number;
  phase?: 'intro' | 'task_intro' | 'playing' | 'edu_card' | 'task_complete' | 'paused' | 'celebrating';
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  setMuted?(muted: boolean): void;
  _phaserGame?: unknown;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
