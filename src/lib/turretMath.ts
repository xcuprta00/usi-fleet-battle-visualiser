import type {
  Facing,
  PlayerModDef,
  PlayerShipDef,
  SkinDef,
  SpriteTransform,
  TurretDef,
  TurretMount,
} from '@/types/gameData';
import type { ShipModLoadout } from '@/types/solution';

/** Computes final CSS rotation in degrees so left-facing enemy sprites face left */
export function resolveShipRotationDeg(
  sprite: SpriteTransform,
  facing: Facing,
): number {
  return facing === 'left' ? sprite.rotationDeg + 180 : sprite.rotationDeg;
}

/** Resolves a player ship's texture path, falling back to default texture if skin is missing */
export function resolveShipTexture(
  ship: PlayerShipDef,
  skinId: string,
): string {
  return ship.skins[skinId] ?? ship.texture;
}

/** Resolves a turret's texture path, falling back to turret.default for default/spacemas/speed_racer */
export function resolveTurretTexture(
  turret: TurretDef,
  skinId: string,
): string {
  return turret.skins[skinId] ?? turret.default;
}

/** Resolves tile formation cols x rows, applying any equipped mod deploymentOverride (such as Cruiser Armor Tank 1x1) */
export function resolveEffectiveDeployment(
  ship: PlayerShipDef,
  modsById: Readonly<Record<string, PlayerModDef>>,
  equippedMods: ShipModLoadout,
): { cols: number; rows: number } {
  const modIds = [
    equippedMods.primary,
    equippedMods.secondary,
    equippedMods.tertiary,
  ];

  for (const modId of modIds) {
    if (modId === null) {
      continue;
    }
    const mod = modsById[modId];
    if (mod !== undefined && mod.deploymentOverride !== null) {
      return mod.deploymentOverride;
    }
  }

  return { cols: ship.deploymentColumns, rows: ship.deploymentRows };
}

/** Resolves the turret sprite ID to render, or null if the ship does not show turrets */
export function resolveTurretId(
  ship: PlayerShipDef,
  modsById: Readonly<Record<string, PlayerModDef>>,
  equippedMods: ShipModLoadout,
): string | null {
  if (!ship.showTurrets) return null;
  if (equippedMods.primary === null) {
    return ship.defaultTurret;
  }
  return modsById[equippedMods.primary]?.turretSprite ?? ship.defaultTurret;
}

/** Resolves turret mount coordinates for a ship, honoring skin-specific mount overrides */
export function resolveTurretMounts(
  ship: PlayerShipDef,
  skinId: string,
): readonly TurretMount[] {
  if (!ship.showTurrets) return [];
  return ship.alternateSkinTurretMounts[skinId] ?? ship.turretMounts;
}

/** Resolves final turret scale from weapon override, ship scale, and skin scale */
export function resolveTurretScale(
  turretBaseScale: number,
  ship: PlayerShipDef,
  skin: SkinDef | undefined,
  primaryMod: PlayerModDef | undefined,
): number {
  // is this evil or enlightened?
  return (
    (primaryMod?.weaponTurretScale ??
      ship.weaponTurretScale ??
      turretBaseScale) *
    (skin?.turretScale ?? 1) *
    ship.turretScale
  );
}
