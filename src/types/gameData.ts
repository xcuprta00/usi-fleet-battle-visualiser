export type Team = 'player' | 'enemy';
export type Facing = 'left' | 'right';
export type ModSlotName = 'primary' | 'secondary' | 'tertiary';
export type HazardType =
  'grid_buff' | 'reinforcements' | 'laser_volley' | 'damage_per_second';

export interface SpriteTransform {
  offsetX: number;
  offsetY: number;
  rotationDeg: number;
  scaleX: number;
  scaleY: number;
}

export interface TurretMount {
  x: number;
  y: number;
}

export interface SkinDef {
  id: string;
  folder: string;
  displayName: string;
  /** Values > 1 mean that there's a horizontal spritesheet */
  animationFrames: number;
  turretScale: number;
}

export interface PlayerShipDef {
  id: string;
  name: string;
  class: string;
  fleetResourcesCost: number;
  deploymentWeight: number;
  deploymentColumns: number;
  deploymentRows: number;
  ability: string | null;
  texture: string;
  skins: Record<string, string>;
  sprite: SpriteTransform;
  facing: Facing;
  showTurrets: boolean;
  turretScale: number;
  weaponTurretScale: number | null;
  defaultTurret: string | null;
  turretMounts: TurretMount[];
  alternateSkinTurretMounts: Record<string, TurretMount[]>;
  availableMods: {
    primary: string[];
    secondary: string[];
    tertiary: string[];
  };
}

export interface PlayerModDef {
  id: string;
  name: string;
  description: string;
  ship: string;
  slot: number;
  slotName: ModSlotName;
  unlockGalaxy: number;
  /** Either 'all' or a specific galaxy ID such as 'galaxy11' */
  galaxyScope: string;
  weaponOverride: string | null;
  turretSprite: string | null;
  weaponTurretScale: number | null;
  abilityOverride: string | null;
  deploymentOverride: { cols: number; rows: number } | null;
  grantsArmor: boolean;
  grantsShield: boolean;
  texture: string;
}

/** Enemy ships do not mount turrets */
export interface EnemyShipDef {
  id: string;
  name: string;
  class: string;
  deploymentWeight: number;
  deploymentColumns: number;
  deploymentRows: number;
  armored: boolean;
  hasShield: boolean;
  hasBarrier: boolean;
  damageType: string;
  ability: string | null;
  texture: string;
  sprite: SpriteTransform;
  facing: Facing;
}

export interface EnemyModDef {
  id: string;
  description: string;
  slot: number;
  slotName: ModSlotName;
  weaponOverride: string | null;
  damageType: string | null;
  abilityOverride: string | null;
  texture: string;
}

export interface TurretDef {
  id: string;
  /** Fallback texture used by default, spacemas, and speed_racer skins */
  default: string;
  skins: Record<string, string>;
}

export interface AbilityDef {
  id: string;
  name: string;
  description: string;
  chargeTime: number;
  oneShot: boolean;
  texture: string;
}

export interface UiAssetDef {
  id: string;
  texture: string;
}

export interface FleetData {
  turretBaseRotationDeg: number;
  turretBaseScale: number;
  skins: SkinDef[];
  playerShips: PlayerShipDef[];
  playerMods: PlayerModDef[];
  enemyShips: EnemyShipDef[];
  enemyMods: EnemyModDef[];
  turrets: TurretDef[];
  abilities: AbilityDef[];
  ui: UiAssetDef[];
  galaxiesIndex: string;
}

export interface GalaxyIndexEntry {
  id: string;
  galaxyNumber: number;
  name: string;
  battleCount: number;
  supportNodeCount: number;
  file: string;
}

export interface GridSize {
  cols: number;
  rows: number;
}

export interface EnemySetupEntry {
  ship: string;
  shipName: string;
  class: string;
  deploymentWeight: number;
  deploymentColumns: number;
  deploymentRows: number;
  texture: string;
  x: number;
  y: number;
  mods: string[];
  difficultyOverride: number | null;
}

export interface GridBuffDetail {
  gridBuff: string;
  abilityName: string;
  description: string;
  texture: string;
  x: number;
  y: number;
}

export interface ReinforcementDetail {
  ship: string;
  shipName: string;
  isPlayerShip: boolean;
  deploymentColumns: number;
  deploymentRows: number;
  texture: string;
  totalTimeToSpawn: number;
  timeSpawning: number;
  x: number;
  y: number;
}

export interface DamageDetail {
  damage: number;
  volley_size: number;
  interval: number;
}

export interface BattleHazard {
  sourceEventId: string;
  sourceEventName: string;
  sourceHasBattle: boolean;
  forceTeam: string | null;
  team: Team;
  type: HazardType;
  repeat: boolean;
  nodesEffected?: string[];
  gridBuffDetails?: GridBuffDetail[];
  reinforcementDetails?: ReinforcementDetail[];
  damageDetails?: DamageDetail[];
}

export interface BattleDef {
  eventId: string;
  name: string;
  longName: string;
  battleId: string;
  difficulty: number;
  gridSize: GridSize;
  hasEnemyBase: boolean;
  fleetSetup: EnemySetupEntry[];
  hazards: BattleHazard[];
  emittedHazards: BattleHazard[];
}

export interface SupportNodeDef {
  eventId: string;
  name: string;
  longName: string;
  hazards: BattleHazard[];
}

export interface GalaxyData {
  id: string;
  galaxyNumber: number;
  name: string;
  overDeploy: boolean;
  recommendedSectorFr: number;
  maxSectorFr: number;
  fixedStartingFr: number | null;
  frTax: number;
  battles: BattleDef[];
  supportNodes: SupportNodeDef[];
}
