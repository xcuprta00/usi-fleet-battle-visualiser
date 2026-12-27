import { BattleSelector } from './BattleSelector';
import type { BattleDef, GalaxyIndexEntry } from '@/types/gameData';

interface EditorSidebarProps {
  galaxyIndex: readonly GalaxyIndexEntry[];
  selectedGalaxyId: string;
  battles: readonly BattleDef[];
  selectedBattleId: string;
  onSelectGalaxy: (galaxyId: string) => void;
  onSelectBattle: (battleId: string) => void;
  onClose: () => void;
}

/**
 * Toggleable right-side overlay drawer for editing battle state, mounted
 * outside stageRef so it overlays the 16:9 stage without letterboxing and
 * stays excluded from PNG exports
 */
export function EditorSidebar({
  galaxyIndex,
  selectedGalaxyId,
  battles,
  selectedBattleId,
  onSelectGalaxy,
  onSelectBattle,
  onClose,
}: EditorSidebarProps) {
  return (
    <aside className="border-usi-cyan bg-usi-panel fixed top-0 right-0 z-30 flex h-screen w-80 flex-col gap-4 overflow-y-auto border-l p-4">
      <div className="border-usi-cyan/40 flex items-center justify-between border-b pb-3">
        <h2 className="text-usi-yellow text-base font-semibold tracking-wide uppercase">
          Editor Controls
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="border-usi-cyan bg-usi-card text-usi-cyan focus-visible:outline-usi-cyan cursor-pointer border px-2.5 py-1 text-xs font-medium hover:brightness-110 focus-visible:outline-2"
        >
          Close
        </button>
      </div>

      <BattleSelector
        galaxyIndex={galaxyIndex}
        selectedGalaxyId={selectedGalaxyId}
        battles={battles}
        selectedBattleId={selectedBattleId}
        onSelectGalaxy={onSelectGalaxy}
        onSelectBattle={onSelectBattle}
      />

      <p className="text-xs text-slate-300">
        TODO: Stats, Hazards, Ships, and Export controls
      </p>
    </aside>
  );
}
