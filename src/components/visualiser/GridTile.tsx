import type { ReactNode } from 'react';
import type { Team } from '@/types/gameData';

interface GridTileProps {
  team: Team;
  children?: ReactNode;
}

/** Shared 200x100 battlefield tile used by both PlayerGrid and EnemyGrid */
export function GridTile({ team, children }: GridTileProps) {
  const tileBgClass =
    team === 'player' ? 'bg-usi-tile-player' : 'bg-usi-tile-enemy';

  return (
    <div
      className={`relative flex items-center justify-center select-none ${tileBgClass}`}
      style={{ width: 200, height: 100 }}
    >
      {children}
    </div>
  );
}
