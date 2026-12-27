import { resolveShipRotationDeg } from '@/lib/turretMath';
import type {
  BattleDef,
  EnemyShipDef,
  EnemySetupEntry,
  FleetData,
  GalaxyData,
} from '@/types/gameData';
import { GridTile } from './GridTile';
import { ShipFormation } from './ShipFormation';

const COLUMN_LABELS = ['A', 'B', 'C'] as const;

/** Matches the in-game DeploymentSpacingBox cell size for each enemy scale tier */
function getEnemyCellSize(scaleX: number): { width: number; height: number } {
  if (scaleX <= 0.3) return { width: 48, height: 37 };
  if (scaleX >= 0.6) return { width: 68, height: 68 };
  return { width: 48, height: 48 };
}

interface EnemyGridProps {
  fleetData: FleetData | null;
  galaxy: GalaxyData | null;
  battle: BattleDef | null;
}

/** Column 3 of the visualiser stage: Battle Stats header and enemy deployment grid */
export function EnemyGrid({ fleetData, galaxy, battle }: EnemyGridProps) {
  const enemyDefsById = new Map<string, EnemyShipDef>(
    (fleetData?.enemyShips ?? []).map((ship) => [ship.id, ship]),
  );
  const setupByCoord = new Map<string, EnemySetupEntry>(
    (battle?.fleetSetup ?? []).map((entry) => [`${entry.x},${entry.y}`, entry]),
  );
  const cols = battle?.gridSize.cols ?? 2;
  const rows = battle?.gridSize.rows ?? 5;

  return (
    <section className="flex flex-col gap-5">
      <header className="border-usi-cyan bg-usi-panel flex h-22 flex-col items-center justify-center border px-4">
        <span className="text-usi-cyan text-lg font-semibold">
          {galaxy && battle
            ? `${galaxy.name} — ${battle.name}`
            : 'Battle Stats'}
        </span>
      </header>

      <div className="bg-usi-bg flex flex-1 items-center justify-center">
        {battle ? (
          <div className="flex flex-col gap-4">
            {/* Column letters row (28px left spacer aligns over the row-number gutter) */}
            <div className="flex items-center gap-7">
              <span className="w-7" />
              {Array.from({ length: cols }, (_, x) => (
                <div
                  key={x}
                  className="text-center text-sm font-semibold text-slate-300"
                  style={{ width: 200 }}
                >
                  {COLUMN_LABELS[x]}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-18">
              {/* 5 tile rows */}
              {Array.from({ length: rows }, (_, y) => (
                <div key={y} className="flex items-center gap-7">
                  {/* Row number 1-5 along the left/inner edge facing the center column */}
                  <span className="w-7 text-center text-sm font-semibold text-slate-300">
                    {y + 1}
                  </span>

                  {Array.from({ length: cols }, (_, x) => {
                    const entry = setupByCoord.get(`${x},${y}`);
                    const enemyDef = entry
                      ? enemyDefsById.get(entry.ship)
                      : undefined;
                    const rotationDeg = enemyDef
                      ? resolveShipRotationDeg(enemyDef.sprite, enemyDef.facing)
                      : 180;
                    const scaleX = enemyDef?.sprite.scaleX ?? 0.4;
                    const scaleY = enemyDef?.sprite.scaleY ?? 0.4;
                    const cellSize = getEnemyCellSize(scaleX);
                    return (
                      <GridTile key={`${x},${y}`} team="enemy">
                        {entry && (
                          <ShipFormation
                            texture={entry.texture}
                            name={entry.shipName}
                            cols={entry.deploymentColumns}
                            rows={entry.deploymentRows}
                            rotationDeg={rotationDeg}
                            scaleX={scaleX}
                            scaleY={scaleY}
                            cellWidth={cellSize.width}
                            cellHeight={cellSize.height}
                          />
                        )}
                      </GridTile>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <span className="text-sm text-slate-400">Enemy Side</span>
        )}
      </div>
    </section>
  );
}
