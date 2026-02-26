/** 2D point on the XZ plane */
export interface Point2D {
  x: number;
  z: number;
}

/** 3D point */
export interface Point3D {
  x: number;
  y: number;
  z: number;
}

/** Box dimensions */
export interface Size3D {
  width: number;
  height: number;
  depth: number;
}

export interface PlanMetadata {
  name: string;
  units: 'meters';
}

export interface FloorDef {
  polygon: Point2D[];
}

export interface WallDef {
  id: string;
  start: Point2D;
  end: Point2D;
  height: number;
  thickness: number;
  material?: string;
  color?: string;
}

export type OpeningType = 'door' | 'window';

export interface OpeningDef {
  id: string;
  type: OpeningType;
  wallId: string;
  /** Distance from wall start along the wall axis */
  offset: number;
  width: number;
  height: number;
  /** Distance from floor to bottom of opening (0 for doors) */
  sillHeight: number;
  color?: string;
}

export interface FurnitureDef {
  id: string;
  type: string;
  position: Point3D;
  size: Size3D;
  /** Y-axis rotation in degrees */
  rotation: number;
  color: string;
}

export interface HotspotDef {
  id: string;
  position: Point3D;
  label: string;
  cameraTarget: Point3D;
  cameraPosition: Point3D;
}

export interface RoomPlan {
  metadata: PlanMetadata;
  floor: FloorDef;
  walls: WallDef[];
  openings: OpeningDef[];
  objects: FurnitureDef[];
  hotspots: HotspotDef[];
}

/** What can be selected in the scene */
export type SelectableType = 'wall' | 'opening' | 'furniture';

export interface SelectedItem {
  type: SelectableType;
  id: string;
}

export interface GltfModel {
  id: string;
  name: string;
  url: string;
}

export interface VisibilityToggles {
  furniture: boolean;
  labels: boolean;
  grid: boolean;
  hotspots: boolean;
  axes: boolean;
  models: boolean;
}

export type CameraPreset = 'top' | 'front' | 'isometric' | null;

export interface CameraAnimTarget {
  position: Point3D;
  target: Point3D;
}
