import type { BattleDef, GalaxyData } from '@/types/gameData';

interface EnemyGridProps {
  galaxy: GalaxyData | null;
  battle: BattleDef | null;
}

/** Column 3 of the visualiser stage: Battle Stats header and enemy deployment grid */
export function EnemyGrid({ galaxy, battle }: EnemyGridProps) {
  return (
    <section className="flex flex-col gap-5">
      <header className="border-usi-cyan bg-usi-panel flex h-22 flex-col items-center justify-center border px-4">
        {galaxy && battle ? (
          <span className="text-usi-cyan text-lg font-semibold">
            {galaxy.name} — {battle.name}
          </span>
        ) : (
          <span className="text-usi-cyan text-lg font-semibold">
            Battle Stats
          </span>
        )}
      </header>
      <div className="border-usi-cyan/40 bg-usi-bg flex flex-1 items-center justify-center border p-4">
        <span className="text-sm text-slate-400">
          {battle
            ? `Enemy Side (${battle.fleetSetup.length} enemy groups)`
            : 'Enemy Side'}
        </span>
      </div>
    </section>
  );
}
