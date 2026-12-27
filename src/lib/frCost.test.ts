import { describe, expect, it } from 'vitest';
import type { PlayerShipDef } from '@/types/gameData';
import type { GridPlacement, PlayerShipConfig } from '@/types/solution';
import { calculateShipFrCost, calculateTotalFrCommitted } from './frCost';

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
    skins: { default: 'data/textures/player/basic.png' },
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
    alternateSkinTurretMounts: {},
    availableMods: { primary: [], secondary: [], tertiary: [] },
    ...overrides,
  };
}

function makeConfig(
  overrides: Partial<PlayerShipConfig> = {},
): PlayerShipConfig {
  return {
    enabled: true,
    available: 1,
    skin: 'default',
    mods: { primary: null, secondary: null, tertiary: null },
    ...overrides,
  };
}

describe('calculateShipFrCost', () => {
  it('returns 0 when deployed is 0 or negative', () => {
    expect(calculateShipFrCost(10, 1, 0)).toBe(0);
    expect(calculateShipFrCost(10, 1, -2)).toBe(0);
  });

  it('charges linear baseCost when deployed does not exceed available', () => {
    expect(calculateShipFrCost(10, 3, 2)).toBe(20);
    expect(calculateShipFrCost(10, 3, 3)).toBe(30);
    expect(calculateShipFrCost(20, 1, 1)).toBe(20);
  });

  it('applies escalating overdeploy cost when deployed exceeds available', () => {
    // 1 normal (10) + 1st overdeploy (20)
    expect(calculateShipFrCost(10, 1, 2)).toBe(30);
    // 1 normal (10) + 1st overdeploy (20) + 2nd overdeploy (30)
    expect(calculateShipFrCost(10, 1, 3)).toBe(60);
    // 1 normal (20) + 1st overdeploy (40) + 2nd overdeploy (60)
    expect(calculateShipFrCost(20, 1, 3)).toBe(120);
  });

  it('handles available = 0 as immediate overdeploy', () => {
    expect(calculateShipFrCost(10, 0, 1)).toBe(20);
  });
});

describe('calculateTotalFrCommitted', () => {
  const shipsById: Record<string, PlayerShipDef> = {
    Corvette: makeShip({ id: 'Corvette', fleetResourcesCost: 10 }),
    Cruiser: makeShip({ id: 'Cruiser', fleetResourcesCost: 20 }),
  };

  it('returns 0 when no ships are placed', () => {
    const configs = {
      Corvette: makeConfig({ available: 1 }),
      Cruiser: makeConfig({ available: 1 }),
    };
    expect(calculateTotalFrCommitted([], shipsById, configs)).toBe(0);
  });

  it('sums normal and overdeployed costs across mixed ship classes', () => {
    const placements: GridPlacement[] = [
      { x: 0, y: 0, shipId: 'Corvette' },
      { x: 0, y: 1, shipId: 'Corvette' },
      { x: 1, y: 2, shipId: 'Cruiser' },
    ];
    const configs = {
      Corvette: makeConfig({ available: 1 }),
      Cruiser: makeConfig({ available: 1 }),
    };
    // 2 Corvettes (10 + 20 = 30) + 1 Cruiser (20)
    expect(calculateTotalFrCommitted(placements, shipsById, configs)).toBe(50);
  });

  it('skips placements whose shipId is missing from shipsById or shipConfigs', () => {
    const placements: GridPlacement[] = [
      { x: 0, y: 0, shipId: 'Corvette' },
      { x: 0, y: 1, shipId: 'UnknownShip' },
      { x: 1, y: 0, shipId: 'Cruiser' },
    ];
    const configs = {
      Corvette: makeConfig({ available: 1 }),
    };
    expect(calculateTotalFrCommitted(placements, shipsById, configs)).toBe(10);
  });
});
