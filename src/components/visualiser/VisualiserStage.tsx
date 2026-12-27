import type { RefObject } from 'react';
import { EnemyGrid } from './EnemyGrid';
import { PlayerGrid } from './PlayerGrid';
import { PlayerShipsColumn } from './PlayerShipsColumn';

interface VisualiserStageProps {
  stageRef: RefObject<HTMLDivElement | null>;
  scale: number;
}

/**
 * Fixed 1920x1080 exportable battle canvas, kept free of editor UI so PNG
 * exports capture only the stage and kept purely presentational for read-only
 * reuse
 */
export function VisualiserStage({ stageRef, scale }: VisualiserStageProps) {
  return (
    <div
      ref={stageRef}
      className="bg-usi-bg grid h-[1080px] w-[1920px] grid-cols-[1fr_320px_1fr] gap-6 p-6"
      // Scale from top-left so the outer sizing box in App keeps layout bounds and click hitboxes aligned
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
      }}
    >
      <PlayerGrid />
      <PlayerShipsColumn />
      <EnemyGrid />
    </div>
  );
}
