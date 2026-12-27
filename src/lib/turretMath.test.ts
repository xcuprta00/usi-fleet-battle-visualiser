import { describe, expect, it } from 'vitest';
import type {
  PlayerModDef,
  PlayerShipDef,
  SkinDef,
  TurretDef,
} from '@/types/gameData';
import type { ShipModLoadout } from '@/types/solution';
import {
  resolveEffectiveDeployment,
  resolveShipRotationDeg,
  resolveShipTexture,
  resolveTurretId,
  resolveTurretMounts,
  resolveTurretScale,
  resolveTurretTexture,
} from './turretMath';

const EMPTY_MODS: ShipModLoadout = {
  primary: null,
  secondary: null,
  tertiary: null,
};

function makeShip(overrides: Partial<PlayerShipDef> = {}): PlayerShipDef {
  return {
    id: 'Corvette',
    name: 'Corvette',
    class: 'light',
    fleetResourcesCost: 10,
    deploymentWeight: 1,
    deploymentColumns: 2,
    deploymentRows: 2,
    ability: null,
    texture: 'data/textures/player/basic.png',
    skins: {
      default: 'data/textures/player/basic.png',
      golden: 'data/textures/player/skins/golden/basic.png',
    },
    sprite: {
      offsetX: 0,
      offsetY: 0.5,
      rotationDeg: 90,
      scaleX: 0.4,
      scaleY: 0.4,
    },
    facing: 'right',
    showTurrets: true,
    turretScale: 1.0,
    weaponTurretScale: 0.5,
    defaultTurret: 'laser_cannon1',
    turretMounts: [{ x: 0, y: 0 }],
    alternateSkinTurretMounts: {
      golden: [{ x: 8, y: 0 }],
    },
    availableMods: { primary: [], secondary: [], tertiary: [] },
    ...overrides,
  };
}

function makeMod(overrides: Partial<PlayerModDef> = {}): PlayerModDef {
  return {
    id: 'TestMod',
    name: 'Test Mod',
    description: 'Test',
    ship: 'Corvette',
    slot: 0,
    slotName: 'primary',
    unlockGalaxy: 1,
    galaxyScope: 'all',
    weaponOverride: null,
    turretSprite: null,
    weaponTurretScale: null,
    abilityOverride: null,
    deploymentOverride: null,
    grantsArmor: false,
    grantsShield: false,
    texture: 'data/textures/mods/clout.png',
    ...overrides,
  };
}

function makeSkin(overrides: Partial<SkinDef> = {}): SkinDef {
  return {
    id: 'golden',
    folder: 'golden',
    displayName: 'Golden',
    animationFrames: 1,
    turretScale: 0.9,
    ...overrides,
  };
}

const SAMPLE_TURRET: TurretDef = {
  id: 'laser_cannon1',
  default: 'data/textures/turrets/laser_cannon1.png',
  skins: {
    blue: 'data/textures/turrets/skins/blue/laser_cannon1.png',
  },
};

describe('resolveShipRotationDeg', () => {
  it('keeps right-facing player rotations unchanged', () => {
    const fighterSprite = {
      offsetX: 0,
      offsetY: 0.5,
      rotationDeg: 0,
      scaleX: 0.4,
      scaleY: 0.4,
    };
    const corvetteSprite = {
      offsetX: 0,
      offsetY: 0.5,
      rotationDeg: 90,
      scaleX: 0.4,
      scaleY: 0.4,
    };

    expect(resolveShipRotationDeg(fighterSprite, 'right')).toBe(0);
    expect(resolveShipRotationDeg(corvetteSprite, 'right')).toBe(90);
  });

  it('adds 180 degrees for left-facing enemies', () => {
    const regularEnemySprite = {
      offsetX: 0,
      offsetY: 0.5,
      rotationDeg: 0,
      scaleX: 0.4,
      scaleY: 0.4,
    };
    const baseEnemySprite = {
      offsetX: 0,
      offsetY: 0.5,
      rotationDeg: 90,
      scaleX: 0.4,
      scaleY: 0.4,
    };

    expect(resolveShipRotationDeg(regularEnemySprite, 'left')).toBe(180);
    expect(resolveShipRotationDeg(baseEnemySprite, 'left')).toBe(270);
  });
});

describe('resolveShipTexture', () => {
  it('returns the skin texture when present', () => {
    const ship = makeShip();
    expect(resolveShipTexture(ship, 'golden')).toBe(
      'data/textures/player/skins/golden/basic.png',
    );
  });

  it('falls back to the default texture when the skin is missing', () => {
    const fighter = makeShip({
      id: 'Fighter',
      texture: 'data/textures/player/player_fighter.png',
      skins: { default: 'data/textures/player/player_fighter.png' },
    });
    expect(resolveShipTexture(fighter, 'speed_racer')).toBe(
      'data/textures/player/player_fighter.png',
    );
  });
});

describe('resolveTurretTexture', () => {
  it('returns the skin-specific turret texture when present', () => {
    expect(resolveTurretTexture(SAMPLE_TURRET, 'blue')).toBe(
      'data/textures/turrets/skins/blue/laser_cannon1.png',
    );
  });

  it('falls back to turret.default for default, spacemas, and speed_racer', () => {
    expect(resolveTurretTexture(SAMPLE_TURRET, 'default')).toBe(
      SAMPLE_TURRET.default,
    );
    expect(resolveTurretTexture(SAMPLE_TURRET, 'spacemas')).toBe(
      SAMPLE_TURRET.default,
    );
    expect(resolveTurretTexture(SAMPLE_TURRET, 'speed_racer')).toBe(
      SAMPLE_TURRET.default,
    );
  });
});

describe('resolveEffectiveDeployment', () => {
  const cruiser = makeShip({
    id: 'Cruiser',
    deploymentColumns: 1,
    deploymentRows: 2,
  });

  it('returns base deployment when no mods are equipped', () => {
    expect(resolveEffectiveDeployment(cruiser, {}, EMPTY_MODS)).toEqual({
      cols: 1,
      rows: 2,
    });
  });

  it('checks later slots when primary mod has no deployment override', () => {
    const primary = makeMod({
      id: 'CruiserParticleCannonMod',
      ship: 'Cruiser',
      deploymentOverride: null,
    });
    const armorTank = makeMod({
      id: 'CruiserSingleArmorTank',
      ship: 'Cruiser',
      slot: 1,
      slotName: 'secondary',
      deploymentOverride: { cols: 1, rows: 1 },
    });
    const modsById = { [primary.id]: primary, [armorTank.id]: armorTank };

    expect(
      resolveEffectiveDeployment(cruiser, modsById, {
        primary: primary.id,
        secondary: armorTank.id,
        tertiary: null,
      }),
    ).toEqual({ cols: 1, rows: 1 });
  });

  it('falls back to base deployment when a mod ID is unknown', () => {
    expect(
      resolveEffectiveDeployment(
        cruiser,
        {},
        {
          primary: 'UnknownMod',
          secondary: null,
          tertiary: null,
        },
      ),
    ).toEqual({ cols: 1, rows: 2 });
  });
});

describe('resolveTurretId', () => {
  it('returns defaultTurret when no primary mod is equipped', () => {
    const corvette = makeShip();
    expect(resolveTurretId(corvette, {}, EMPTY_MODS)).toBe('laser_cannon1');
  });

  it('uses primary mod turretSprite override when present', () => {
    const corvette = makeShip();
    const chargeLaser = makeMod({
      id: 'CorvetteChargeLaserMod',
      turretSprite: 'charge_laser1',
    });
    const modsById = { [chargeLaser.id]: chargeLaser };

    expect(
      resolveTurretId(corvette, modsById, {
        primary: chargeLaser.id,
        secondary: null,
        tertiary: null,
      }),
    ).toBe('charge_laser1');
  });

  it('falls back to defaultTurret when primary mod has null turretSprite', () => {
    const corvette = makeShip();
    const noTurretMod = makeMod({ id: 'NoTurretMod', turretSprite: null });
    const modsById = { [noTurretMod.id]: noTurretMod };

    expect(
      resolveTurretId(corvette, modsById, {
        primary: noTurretMod.id,
        secondary: null,
        tertiary: null,
      }),
    ).toBe('laser_cannon1');
  });

  it('returns null for ships with showTurrets false even with a primary mod turretSprite', () => {
    const fighter = makeShip({
      id: 'Fighter',
      showTurrets: false,
      defaultTurret: null,
      turretMounts: [],
    });
    const miniRailgun = makeMod({
      id: 'FighterMiniRailgunMod',
      ship: 'Fighter',
      turretSprite: 'kinetic_cannon1',
    });
    const modsById = { [miniRailgun.id]: miniRailgun };

    expect(
      resolveTurretId(fighter, modsById, {
        primary: miniRailgun.id,
        secondary: null,
        tertiary: null,
      }),
    ).toBeNull();
  });
});

describe('resolveTurretMounts', () => {
  it('returns default mounts for standard skins', () => {
    const corvette = makeShip();
    expect(resolveTurretMounts(corvette, 'default')).toEqual([{ x: 0, y: 0 }]);
  });

  it('returns alternate skin mounts when defined', () => {
    const corvette = makeShip();
    expect(resolveTurretMounts(corvette, 'golden')).toEqual([{ x: 8, y: 0 }]);
  });

  it('returns an empty array when showTurrets is false', () => {
    const fighter = makeShip({ showTurrets: false });
    expect(resolveTurretMounts(fighter, 'golden')).toEqual([]);
  });
});

describe('resolveTurretScale', () => {
  it('uses ship weaponTurretScale when primaryMod and skin are undefined', () => {
    const corvette = makeShip({ turretScale: 1.0, weaponTurretScale: 0.5 });
    expect(resolveTurretScale(0.5, corvette, undefined, undefined)).toBeCloseTo(
      0.5,
    );
  });

  it('multiplies primaryMod weaponTurretScale, ship turretScale, and skin turretScale', () => {
    const cruiser = makeShip({ turretScale: 0.95, weaponTurretScale: 0.5 });
    const goldenSkin = makeSkin({ turretScale: 0.9 });
    const mod = makeMod({ weaponTurretScale: 0.6 });

    expect(resolveTurretScale(0.5, cruiser, goldenSkin, mod)).toBeCloseTo(
      0.513,
    );
  });

  it('falls back to turretBaseScale when primaryMod and ship weaponTurretScale are absent', () => {
    const ship = makeShip({ turretScale: 1.2, weaponTurretScale: null });
    expect(resolveTurretScale(0.5, ship, undefined, undefined)).toBeCloseTo(
      0.6,
    );
  });
});
