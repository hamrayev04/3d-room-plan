import earcut from 'earcut';
import type { Point2D } from '../types';

/**
 * Triangulate a 2D polygon (XZ plane) using earcut.
 * Returns a Float32Array of 3D positions (y = 0) suitable for BufferGeometry.
 */
export function triangulatePolygon(polygon: Point2D[]): {
  positions: Float32Array;
  indices: Uint32Array;
} {
  // Flatten polygon to [x, z, x, z, ...]
  const coords: number[] = [];
  for (const p of polygon) {
    coords.push(p.x, p.z);
  }

  const triangles = earcut(coords);

  // Build 3D positions (x, y=0, z)
  const positions = new Float32Array(polygon.length * 3);
  for (let i = 0; i < polygon.length; i++) {
    positions[i * 3] = polygon[i]!.x;
    positions[i * 3 + 1] = 0;
    positions[i * 3 + 2] = polygon[i]!.z;
  }

  return {
    positions,
    indices: new Uint32Array(triangles),
  };
}
