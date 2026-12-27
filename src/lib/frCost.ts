import type { PlayerShipDef } from '@/types/gameData';
import type { GridPlacement, PlayerShipConfig } from '@/types/solution';

/** Calculates total FR cost for one ship type, including overdeploy escalation */
export function calculateShipFrCost(
  baseCost: number,
  available: number,
  deployed: number,
): number {
  if (deployed <= 0) {
    return 0;
  }
  if (deployed <= available) {
    return deployed * baseCost;
  }

  const over = deployed - available;
  return baseCost * (deployed + (over * (over + 1)) / 2);
}

/** Sums FR Committed across all deployed player ship types */
export function calculateTotalFrCommitted(
  placements: readonly GridPlacement[],
  shipsById: Readonly<Record<string, PlayerShipDef>>,
  shipConfigs: Readonly<Record<string, PlayerShipConfig>>,
): number {
  const counts = new Map<string, number>();
  for (const placement of placements) {
    const prev = counts.get(placement.shipId) ?? 0;
    counts.set(placement.shipId, prev + 1);
  }

  let total = 0;
  for (const [shipId, deployed] of counts) {
    const ship = shipsById[shipId];
    const config = shipConfigs[shipId];
    if (ship === undefined || config === undefined) {
      continue;
    }
    total += calculateShipFrCost(
      ship.fleetResourcesCost,
      config.available,
      deployed,
    );
  }

  return total;
}
