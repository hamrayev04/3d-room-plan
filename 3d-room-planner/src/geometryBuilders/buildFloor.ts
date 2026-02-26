import * as THREE from 'three';
import type { Point2D } from '../types';
import { triangulatePolygon } from './triangulate';

export function buildFloorGeometry(polygon: Point2D[]): THREE.BufferGeometry {
  const { positions, indices } = triangulatePolygon(polygon);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));

  // Compute normals (floor faces up)
  const normals = new Float32Array(positions.length);
  for (let i = 0; i < normals.length / 3; i++) {
    normals[i * 3] = 0;
    normals[i * 3 + 1] = 1;
    normals[i * 3 + 2] = 0;
  }
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));

  // Simple UVs: use XZ as UV
  const uvs = new Float32Array(polygon.length * 2);
  for (let i = 0; i < polygon.length; i++) {
    uvs[i * 2] = polygon[i]!.x;
    uvs[i * 2 + 1] = polygon[i]!.z;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

  return geo;
}
