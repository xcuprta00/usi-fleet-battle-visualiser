import { useEffect, useRef, useState } from 'react';
import { EditorSidebar } from '@/components/editor/EditorSidebar';
import { VisualiserStage } from '@/components/visualiser/VisualiserStage';
import { useFleetData } from '@/hooks/useFleetData';
import {
  STAGE_HEIGHT,
  STAGE_WIDTH,
  useStageScale,
} from '@/hooks/useStageScale';

/** Prevents global shortcuts from firing while typing in a form control */
function isFormField(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';
}

export function App() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const scale = useStageScale(viewportRef);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const [selectedGalaxyId, setSelectedGalaxyId] = useState('galaxy1');
  const [selectedBattleId, setSelectedBattleId] = useState('');
  const { fleetData, galaxyIndex, galaxyData, isLoading, error } =
    useFleetData(selectedGalaxyId);

  // Derive active battle so switching galaxies automatically falls back to battle 1
  const activeBattle =
    galaxyData?.battles.find((b) => b.battleId === selectedBattleId) ??
    galaxyData?.battles[0] ??
    null;

  const handleSelectGalaxy = (galaxyId: string) => {
    setSelectedGalaxyId(galaxyId);
    setSelectedBattleId('');
  };

  // Global keyboard shortcuts: Escape closes the drawer; E toggles it outside form fields
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsEditorOpen(false);
        return;
      }

      if (
        (event.key === 'e' || event.key === 'E') &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !isFormField(event.target)
      ) {
        setIsEditorOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={viewportRef}
      className="bg-usi-bg relative flex h-screen w-screen items-center justify-center overflow-hidden"
    >
      {/* Sizing box matches the scaled 1920x1080 dimensions so no scrollbars appear */}
      <div
        style={{
          width: STAGE_WIDTH * scale,
          height: STAGE_HEIGHT * scale,
        }}
      >
        <VisualiserStage
          stageRef={stageRef}
          scale={scale}
          galaxy={galaxyData}
          battle={activeBattle}
          fleetData={fleetData}
        />
      </div>

      {/* Status banners outside stageRef so they never appear in PNG exports */}
      {error && (
        <div className="border-usi-hazard bg-usi-panel text-usi-hazard fixed top-4 left-4 z-20 border px-3 py-1.5 text-xs">
          {error}
        </div>
      )}
      {isLoading && !error && (
        <div className="border-usi-cyan bg-usi-panel text-usi-cyan fixed top-4 left-4 z-20 border px-3 py-1.5 text-xs">
          Loading battle data...
        </div>
      )}

      {/* Outside stageRef so neither the button nor the drawer can appear in PNG exports */}
      {!isEditorOpen && (
        <button
          type="button"
          onClick={() => setIsEditorOpen(true)}
          className="border-usi-cyan bg-usi-card text-usi-cyan focus-visible:outline-usi-cyan fixed top-4 right-4 z-20 cursor-pointer border px-3 py-1.5 text-sm font-semibold hover:brightness-110 focus-visible:outline-2"
        >
          Editor (E)
        </button>
      )}

      {isEditorOpen && (
        <EditorSidebar
          galaxyIndex={galaxyIndex}
          selectedGalaxyId={selectedGalaxyId}
          battles={galaxyData?.battles ?? []}
          selectedBattleId={activeBattle?.battleId ?? ''}
          onSelectGalaxy={handleSelectGalaxy}
          onSelectBattle={setSelectedBattleId}
          onClose={() => setIsEditorOpen(false)}
        />
      )}
    </div>
  );
}
