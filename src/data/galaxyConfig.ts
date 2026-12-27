export interface GalaxyMultiplierConfig {
  max: number;
  steps: readonly number[];
}

const DEFAULT_MULTIPLIER_CONFIG: GalaxyMultiplierConfig = {
  max: 2.0,
  steps: [-0.25, 0.25],
};

/** Per-galaxy Player Fleet Damage/Health caps and steppers */
export const GALAXY_MULTIPLIER_CONFIG: Readonly<
  Record<string, GalaxyMultiplierConfig>
> = {
  galaxy1: { max: 2.75, steps: [-1.0, -0.1, -0.025, 0.025, 0.1, 1.0] },
  galaxy2: { max: 3.85, steps: [-1.0, -0.1, -0.025, 0.025, 0.1, 1.0] },
  galaxy3: { max: 3.85, steps: [-1.0, -0.1, -0.025, 0.025, 0.1, 1.0] },
  galaxy4: { max: 3.1, steps: [-1.2, -0.6, -0.15, 0.15, 0.6, 1.2] },
  galaxy5: { max: 3.25, steps: [-1.0, -0.25, -0.05, 0.05, 0.25, 1.0] },
  galaxy6: { max: 4.25, steps: [-1.0, -0.5, -0.25, 0.25, 0.5, 1.0] },
  galaxy7: { max: 1.5, steps: [-0.25, 0.25] },
  galaxy8: { max: 2.0, steps: [-0.25, 0.25] },
  galaxy9: { max: 1.75, steps: [-0.25, 0.25] },
  galaxy10: { max: 2.25, steps: [-0.25, 0.25] },
  galaxy11: { max: 1.5, steps: [-0.25, 0.25] },
  galaxy12: { max: 2.0, steps: [-0.5, 0.5] },
};

/** Returns the multiplier cap and step buttons for a galaxy */
export function getGalaxyMultiplierConfig(
  galaxyId: string,
): GalaxyMultiplierConfig {
  return GALAXY_MULTIPLIER_CONFIG[galaxyId] ?? DEFAULT_MULTIPLIER_CONFIG;
}
