import type { RoomPlan } from './types';

/**
 * Default L-shaped living room plan (all units in meters).
 *
 * Floor polygon (top-down, CCW):
 *
 *   (0,0)-----(6,0)
 *     |           |
 *     |           |
 *   (0,4)---(3,4) |
 *            |    (6,4)
 *            |
 *           (3,6)---(0,6)
 *
 *  Wait, let me fix that. L-shape:
 *   (0,0) -> (6,0) -> (6,3) -> (3,3) -> (3,6) -> (0,6) -> (0,0)
 */
const defaultPlan: RoomPlan = {
  metadata: {
    name: 'L-Shaped Living Room',
    units: 'meters',
  },
  floor: {
    polygon: [
      { x: 0, z: 0 },
      { x: 6, z: 0 },
      { x: 6, z: 3 },
      { x: 3, z: 3 },
      { x: 3, z: 6 },
      { x: 0, z: 6 },
    ],
  },
  walls: [
    { id: 'w1', start: { x: 0, z: 0 }, end: { x: 6, z: 0 }, height: 2.8, thickness: 0.15, color: '#e8e0d4' },
    { id: 'w2', start: { x: 6, z: 0 }, end: { x: 6, z: 3 }, height: 2.8, thickness: 0.15, color: '#e8e0d4' },
    { id: 'w3', start: { x: 6, z: 3 }, end: { x: 3, z: 3 }, height: 2.8, thickness: 0.15, color: '#e8e0d4' },
    { id: 'w4', start: { x: 3, z: 3 }, end: { x: 3, z: 6 }, height: 2.8, thickness: 0.15, color: '#e8e0d4' },
    { id: 'w5', start: { x: 3, z: 6 }, end: { x: 0, z: 6 }, height: 2.8, thickness: 0.15, color: '#e8e0d4' },
    { id: 'w6', start: { x: 0, z: 6 }, end: { x: 0, z: 0 }, height: 2.8, thickness: 0.15, color: '#e8e0d4' },
  ],
  openings: [
    {
      id: 'door1',
      type: 'door',
      wallId: 'w5',
      offset: 0.5,
      width: 0.9,
      height: 2.1,
      sillHeight: 0,
      color: '#8B6914',
    },
    {
      id: 'win1',
      type: 'window',
      wallId: 'w1',
      offset: 1.5,
      width: 1.8,
      height: 1.2,
      sillHeight: 0.9,
      color: '#87CEEB',
    },
    {
      id: 'win2',
      type: 'window',
      wallId: 'w2',
      offset: 0.8,
      width: 1.2,
      height: 1.2,
      sillHeight: 0.9,
      color: '#87CEEB',
    },
  ],
  objects: [
    {
      id: 'sofa1',
      type: 'sofa',
      position: { x: 1.2, y: 0.25, z: 1.5 },
      size: { width: 2.0, height: 0.5, depth: 0.9 },
      rotation: 0,
      color: '#5B7AA5',
    },
    {
      id: 'table1',
      type: 'coffee_table',
      position: { x: 1.2, y: 0.2, z: 2.3 },
      size: { width: 1.0, height: 0.4, depth: 0.5 },
      rotation: 0,
      color: '#8B6914',
    },
    {
      id: 'chair1',
      type: 'armchair',
      position: { x: 3.8, y: 0.25, z: 1.5 },
      size: { width: 0.8, height: 0.5, depth: 0.8 },
      rotation: -30,
      color: '#7A6B5D',
    },
    {
      id: 'desk1',
      type: 'desk',
      position: { x: 1.5, y: 0.38, z: 4.5 },
      size: { width: 1.4, height: 0.76, depth: 0.7 },
      rotation: 0,
      color: '#C4A26A',
    },
    {
      id: 'bookshelf1',
      type: 'bookshelf',
      position: { x: 0.2, y: 0.9, z: 3.0 },
      size: { width: 0.35, height: 1.8, depth: 1.2 },
      rotation: 0,
      color: '#6B4226',
    },
    {
      id: 'rug1',
      type: 'rug',
      position: { x: 1.5, y: 0.01, z: 2.0 },
      size: { width: 2.5, height: 0.02, depth: 1.8 },
      rotation: 0,
      color: '#A0522D',
    },
  ],
  hotspots: [
    {
      id: 'hs1',
      label: 'Living Area',
      position: { x: 2, y: 1.5, z: 1.5 },
      cameraTarget: { x: 2, y: 0.5, z: 1.8 },
      cameraPosition: { x: 4.5, y: 2.5, z: 4.5 },
    },
    {
      id: 'hs2',
      label: 'Study Nook',
      position: { x: 1.5, y: 1.5, z: 4.5 },
      cameraTarget: { x: 1.5, y: 0.5, z: 4.5 },
      cameraPosition: { x: 0, y: 3, z: 7 },
    },
    {
      id: 'hs3',
      label: 'Top View',
      position: { x: 3, y: 1.5, z: 3 },
      cameraTarget: { x: 3, y: 0, z: 3 },
      cameraPosition: { x: 3, y: 10, z: 3 },
    },
  ],
};

export default defaultPlan;
