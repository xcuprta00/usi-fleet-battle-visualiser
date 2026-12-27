import type { BattleDef, GalaxyIndexEntry } from '@/types/gameData';

interface BattleSelectorProps {
  galaxyIndex: readonly GalaxyIndexEntry[];
  selectedGalaxyId: string;
  battles: readonly BattleDef[];
  selectedBattleId: string;
  onSelectGalaxy: (galaxyId: string) => void;
  onSelectBattle: (battleId: string) => void;
}

/** Galaxy and Battle dropdown selectors inside the Editor drawer */
export function BattleSelector({
  galaxyIndex,
  selectedGalaxyId,
  battles,
  selectedBattleId,
  onSelectGalaxy,
  onSelectBattle,
}: BattleSelectorProps) {
  return (
    <section className="border-usi-cyan/40 flex flex-col gap-3 border-b pb-4">
      <div className="flex flex-col gap-1">
        <label
          htmlFor="galaxy-select"
          className="text-usi-cyan text-xs font-semibold tracking-wide uppercase"
        >
          Galaxy
        </label>
        <select
          id="galaxy-select"
          value={selectedGalaxyId}
          onChange={(event) => onSelectGalaxy(event.target.value)}
          className="border-usi-cyan bg-usi-bg focus-visible:outline-usi-cyan border px-2.5 py-1.5 text-sm text-white focus-visible:outline-2"
        >
          {galaxyIndex.map((entry) => (
            <option key={entry.id} value={entry.id}>
              G{entry.galaxyNumber} — {entry.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="battle-select"
          className="text-usi-cyan text-xs font-semibold tracking-wide uppercase"
        >
          Battle
        </label>
        <select
          id="battle-select"
          value={selectedBattleId}
          onChange={(event) => onSelectBattle(event.target.value)}
          disabled={battles.length === 0}
          className="border-usi-cyan bg-usi-bg focus-visible:outline-usi-cyan border px-2.5 py-1.5 text-sm text-white focus-visible:outline-2 disabled:opacity-50"
        >
          {battles.map((battle) => (
            <option key={battle.battleId} value={battle.battleId}>
              {battle.name}
              {battle.hasEnemyBase ? ' (Boss)' : ''}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}
