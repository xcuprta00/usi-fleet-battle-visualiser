import { useEffect, useRef, useState } from 'react';
import { EditorSidebar } from '@/components/editor/EditorSidebar';
import { VisualiserStage } from '@/components/visualiser/VisualiserStage';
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
        <VisualiserStage stageRef={stageRef} scale={scale} />
      </div>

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

      {isEditorOpen && <EditorSidebar onClose={() => setIsEditorOpen(false)} />}
    </div>
  );
}
