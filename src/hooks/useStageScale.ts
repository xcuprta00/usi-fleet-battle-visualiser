import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;

/**
 * Computes a uniform scale factor so the fixed 1920x1080 stage fits inside
 * containerRef without cropping or distortion
 */
export function useStageScale(
  containerRef: RefObject<HTMLElement | null>,
): number {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    const updateScale = () => {
      const { clientWidth, clientHeight } = element;
      // Guard against unmeasured frames so the stage never collapses to scale(0)
      if (clientWidth === 0 || clientHeight === 0) {
        return;
      }
      const nextScale = Math.min(
        clientWidth / STAGE_WIDTH,
        clientHeight / STAGE_HEIGHT,
      );
      setScale(nextScale);
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(element);

    // Disconnect on unmount to prevent leaking ResizeObserver subscriptions
    return () => {
      observer.disconnect();
    };
  }, [containerRef]);

  return scale;
}
