import { useEffect, useState } from 'react';
import { loadFleetData, loadGalaxy, loadGalaxyIndex } from '@/data/loader';
import type { FleetData, GalaxyData, GalaxyIndexEntry } from '@/types/gameData';

export interface UseFleetDataResult {
  fleetData: FleetData | null;
  galaxyIndex: GalaxyIndexEntry[];
  galaxyData: GalaxyData | null;
  isLoading: boolean;
  error: string | null;
}

/** Loads static fleet data once on mount and fetches the active galaxy JSON on demand */
export function useFleetData(galaxyId: string): UseFleetDataResult {
  const [fleetData, setFleetData] = useState<FleetData | null>(null);
  const [galaxyIndex, setGalaxyIndex] = useState<GalaxyIndexEntry[]>([]);
  const [galaxyData, setGalaxyData] = useState<GalaxyData | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load fleet_data and galaxies/index once on mount
  useEffect(() => {
    let cancelled = false;

    Promise.all([loadFleetData(), loadGalaxyIndex()])
      .then(([loadedFleet, loadedIndex]) => {
        if (cancelled) {
          return;
        }
        setFleetData(loadedFleet);
        setGalaxyIndex(loadedIndex);
      })
      .catch((err: unknown) => {
        if (cancelled) {
          return;
        }
        setError(
          err instanceof Error ? err.message : 'Failed to load fleet data',
        );
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Fetch the selected galaxy file whenever galaxyId changes
  useEffect(() => {
    let cancelled = false;

    loadGalaxy(galaxyId)
      .then((loadedGalaxy) => {
        if (cancelled) {
          return;
        }
        setError(null);
        setGalaxyData(loadedGalaxy);
      })
      .catch((err: unknown) => {
        if (cancelled) {
          return;
        }
        setError(
          err instanceof Error ? err.message : `Failed to load ${galaxyId}`,
        );
      });

    return () => {
      cancelled = true;
    };
  }, [galaxyId]);

  const activeGalaxy = galaxyData?.id === galaxyId ? galaxyData : null;
  const isLoading =
    error === null &&
    (fleetData === null || galaxyIndex.length === 0 || activeGalaxy === null);

  return {
    fleetData,
    galaxyIndex,
    galaxyData: activeGalaxy,
    isLoading,
    error,
  };
}
