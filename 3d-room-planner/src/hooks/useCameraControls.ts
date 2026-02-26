import { useRef, useCallback } from 'react';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import type { RoomPlan, CameraAnimTarget, Point2D } from '../types';

function getBounds(polygon: Point2D[]) {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of polygon) {
    minX = Math.min(minX, p.x);
    maxX = Math.max(maxX, p.x);
    minZ = Math.min(minZ, p.z);
    maxZ = Math.max(maxZ, p.z);
  }
  return { minX, maxX, minZ, maxZ, cx: (minX + maxX) / 2, cz: (minZ + maxZ) / 2, w: maxX - minX, d: maxZ - minZ };
}

export function useCameraControls(plan: RoomPlan) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const animTarget = useRef<CameraAnimTarget | null>(null);

  const bounds = getBounds(plan.floor.polygon);
  const maxDim = Math.max(bounds.w, bounds.d);

  const animateToPreset = useCallback(
    (position: THREE.Vector3Like, target: THREE.Vector3Like) => {
      animTarget.current = {
        position: { x: position.x, y: position.y, z: position.z },
        target: { x: target.x, y: target.y, z: target.z },
      };
    },
    []
  );

  const goTop = useCallback(() => {
    animateToPreset(
      { x: bounds.cx, y: maxDim * 1.8, z: bounds.cz },
      { x: bounds.cx, y: 0, z: bounds.cz }
    );
  }, [animateToPreset, bounds.cx, bounds.cz, maxDim]);

  const goFront = useCallback(() => {
    animateToPreset(
      { x: bounds.cx, y: maxDim * 0.5, z: bounds.cz + maxDim * 1.5 },
      { x: bounds.cx, y: 0.5, z: bounds.cz }
    );
  }, [animateToPreset, bounds.cx, bounds.cz, maxDim]);

  const goIsometric = useCallback(() => {
    animateToPreset(
      { x: bounds.cx + maxDim, y: maxDim * 1.2, z: bounds.cz + maxDim },
      { x: bounds.cx, y: 0, z: bounds.cz }
    );
  }, [animateToPreset, bounds.cx, bounds.cz, maxDim]);

  const fitToScene = useCallback(() => {
    animateToPreset(
      { x: bounds.cx + maxDim * 0.8, y: maxDim * 1.0, z: bounds.cz + maxDim * 0.8 },
      { x: bounds.cx, y: 0, z: bounds.cz }
    );
  }, [animateToPreset, bounds.cx, bounds.cz, maxDim]);

  const resetView = useCallback(() => {
    goIsometric();
  }, [goIsometric]);

  const goToHotspot = useCallback(
    (camPos: THREE.Vector3Like, camTarget: THREE.Vector3Like) => {
      animateToPreset(camPos, camTarget);
    },
    [animateToPreset]
  );

  return {
    controlsRef,
    animTarget,
    goTop,
    goFront,
    goIsometric,
    fitToScene,
    resetView,
    goToHotspot,
    bounds,
  };
}
