import type { FleetData, GalaxyData, GalaxyIndexEntry } from '@/types/gameData';

// Cache promises rather than resolved values so concurrent requests share one fetch
const jsonCache = new Map<string, Promise<unknown>>();

/** Resolves a public/data relative path against Vite's base URL for localhost and GitHub Pages */
export function assetUrl(relativePath: string): string {
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

async function fetchJsonCached<T>(relativePath: string): Promise<T> {
  const existing = jsonCache.get(relativePath);
  if (existing) {
    return existing as Promise<T>;
  }

  const url = assetUrl(relativePath);
  const promise = fetch(url)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(
          `Failed to load ${relativePath} (HTTP ${response.status})`,
        );
      }
      return (await response.json()) as T;
    })
    .catch((error: unknown) => {
      // Drop failed entries from the cache so a retry can succeed later
      jsonCache.delete(relativePath);
      throw error;
    });

  jsonCache.set(relativePath, promise);
  return promise;
}

export function loadFleetData(): Promise<FleetData> {
  return fetchJsonCached<FleetData>('data/fleet_data.json');
}

export function loadGalaxyIndex(): Promise<GalaxyIndexEntry[]> {
  return fetchJsonCached<GalaxyIndexEntry[]>('data/galaxies/index.json');
}

export function loadGalaxy(galaxyId: string): Promise<GalaxyData> {
  return fetchJsonCached<GalaxyData>(`data/galaxies/${galaxyId}.json`);
}
