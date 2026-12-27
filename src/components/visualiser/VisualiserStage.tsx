import type { RefObject } from 'react';
import type { BattleDef, FleetData, GalaxyData } from '@/types/gameData';
import { EnemyGrid } from './EnemyGrid';
import { PlayerGrid } from './PlayerGrid';
import { PlayerShipsColumn } from './PlayerShipsColumn';

interface VisualiserStageProps {
  stageRef: RefObject<HTMLDivElement | null>;
  scale: number;
  galaxy: GalaxyData | null;
  battle: BattleDef | null;
  fleetData: FleetData | null;
}

/**
 * Fixed 1920x1080 exportable battle canvas, kept free of editor UI so PNG
 * exports capture only the stage and kept purely presentational for read-only
 * reuse
 */
export function VisualiserStage({
  stageRef,
  scale,
  galaxy,
  battle,
  fleetData,
}: VisualiserStageProps) {
  return (
    <div
      ref={stageRef}
      className="bg-usi-bg grid grid-cols-[1fr_320px_1fr] gap-6 p-6"
      // Scale from top-left so the outer sizing box in App keeps layout bounds and click hitboxes aligned
      style={{
        width: 1920,
        height: 1080,
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
      }}
    >
      <PlayerGrid />
      <PlayerShipsColumn />
      <EnemyGrid galaxy={galaxy} battle={battle} fleetData={fleetData} />
    </div>
  );
}
