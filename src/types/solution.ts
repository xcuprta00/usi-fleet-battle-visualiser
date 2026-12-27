import type { ModSlotName, PlayerModDef } from './gameData';

export interface ShipModLoadout {
  primary: string | null;
  secondary: string | null;
  tertiary: string | null;
}

export interface PlayerShipConfig {
  enabled: boolean;
  available: number;
  skin: string;
  mods: ShipModLoadout;
}

export interface GridPlacement {
  x: number;
  y: number;
  shipId: string;
}

export interface SolutionStats {
  frUsed: number;
  playerFleetMultiplier: number;
  bossActive: boolean;
  bossDamageDealt: number | null;
}

export interface FleetSolutionState {
  schemaVersion: 1;
  galaxyId: string;
  battleId: string;
  stats: SolutionStats;
  activeHazards: string[];
  activeSupports: string[];
  playerShips: Record<string, PlayerShipConfig>;
  placements: GridPlacement[];
}

export interface BattleState extends FleetSolutionState {
  selectedShipId: string | null;
  skinMap: Record<string, string>;
  useFleetVaultSkins: boolean;
  placementHistory: GridPlacement[][];
}

export type BattleAction =
  | {
      type: 'SELECT_BATTLE';
      galaxyId: string;
      galaxyNumber: number;
      battleId: string;
      modsById: Readonly<Record<string, PlayerModDef>>;
      maxMultiplier: number;
    }
  | { type: 'SELECT_SHIP'; shipId: string | null }
  | { type: 'PLACE_SHIP'; x: number; y: number; shipId: string }
  | {
      type: 'MOVE_OR_SWAP_TILE';
      fromX: number;
      fromY: number;
      toX: number;
      toY: number;
    }
  | { type: 'REMOVE_TILE'; x: number; y: number }
  | { type: 'CLEAR_PLACEMENTS' }
  | { type: 'UNDO_PLACEMENTS' }
  | { type: 'SET_FR_USED'; value: number }
  | { type: 'SET_MULTIPLIER'; value: number }
  | { type: 'ADJUST_MULTIPLIER'; delta: number; max: number }
  | {
      type: 'TOGGLE_BOSS';
      battleEventId: string;
      hasBossBoundHazard: boolean;
    }
  | { type: 'SET_BOSS_DAMAGE'; value: number | null }
  | { type: 'TOGGLE_HAZARD'; sourceEventId: string }
  | { type: 'TOGGLE_SUPPORT'; sourceEventId: string }
  | { type: 'SET_SHIP_ENABLED'; shipId: string; enabled: boolean }
  | { type: 'SET_SHIP_AVAILABLE'; shipId: string; available: number }
  | {
      type: 'SET_SHIP_MOD';
      shipId: string;
      slot: ModSlotName;
      modId: string | null;
    }
  | { type: 'SET_SHIP_SKIN'; shipId: string; skinId: string }
  | { type: 'SET_USE_FLEET_VAULT_SKINS'; enabled: boolean }
  | { type: 'IMPORT_SOLUTION'; solution: FleetSolutionState };
