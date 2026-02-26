import type { RoomPlan, Point2D, Point3D, Size3D } from './types';

type VResult = { ok: true; plan: RoomPlan } | { ok: false; error: string };

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isNum(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

function isStr(v: unknown): v is string {
  return typeof v === 'string';
}

function checkPoint2D(v: unknown, label: string): Point2D {
  if (!isObj(v)) throw new Error(`${label} must be an object`);
  if (!isNum(v.x)) throw new Error(`${label}.x must be a number`);
  if (!isNum(v.z)) throw new Error(`${label}.z must be a number`);
  return { x: v.x, z: v.z };
}

function checkPoint3D(v: unknown, label: string): Point3D {
  if (!isObj(v)) throw new Error(`${label} must be an object`);
  if (!isNum(v.x)) throw new Error(`${label}.x must be a number`);
  if (!isNum(v.y)) throw new Error(`${label}.y must be a number`);
  if (!isNum(v.z)) throw new Error(`${label}.z must be a number`);
  return { x: v.x, y: v.y, z: v.z };
}

function checkSize3D(v: unknown, label: string): Size3D {
  if (!isObj(v)) throw new Error(`${label} must be an object`);
  if (!isNum(v.width) || v.width <= 0) throw new Error(`${label}.width must be a positive number`);
  if (!isNum(v.height) || v.height <= 0) throw new Error(`${label}.height must be a positive number`);
  if (!isNum(v.depth) || v.depth <= 0) throw new Error(`${label}.depth must be a positive number`);
  return { width: v.width, height: v.height, depth: v.depth };
}

export function validatePlan(raw: unknown): VResult {
  try {
    if (!isObj(raw)) throw new Error('Plan must be a JSON object');

    // metadata
    if (!isObj(raw.metadata)) throw new Error('metadata is required');
    if (!isStr(raw.metadata.name)) throw new Error('metadata.name must be a string');
    if (raw.metadata.units !== 'meters') throw new Error('metadata.units must be "meters"');
    const metadata = { name: raw.metadata.name, units: 'meters' as const };

    // floor
    if (!isObj(raw.floor)) throw new Error('floor is required');
    if (!Array.isArray(raw.floor.polygon)) throw new Error('floor.polygon must be an array');
    if (raw.floor.polygon.length < 3) throw new Error('floor.polygon needs at least 3 points');
    const polygon = raw.floor.polygon.map((p: unknown, i: number) =>
      checkPoint2D(p, `floor.polygon[${i}]`)
    );

    // walls
    if (!Array.isArray(raw.walls)) throw new Error('walls must be an array');
    const walls = raw.walls.map((w: unknown, i: number) => {
      if (!isObj(w)) throw new Error(`walls[${i}] must be an object`);
      if (!isStr(w.id)) throw new Error(`walls[${i}].id must be a string`);
      const start = checkPoint2D(w.start, `walls[${i}].start`);
      const end = checkPoint2D(w.end, `walls[${i}].end`);
      if (!isNum(w.height) || w.height <= 0) throw new Error(`walls[${i}].height must be positive`);
      if (!isNum(w.thickness) || w.thickness <= 0) throw new Error(`walls[${i}].thickness must be positive`);
      return {
        id: w.id,
        start,
        end,
        height: w.height,
        thickness: w.thickness,
        material: isStr(w.material) ? w.material : undefined,
        color: isStr(w.color) ? w.color : undefined,
      };
    });

    // openings
    if (!Array.isArray(raw.openings)) throw new Error('openings must be an array');
    const openings = raw.openings.map((o: unknown, i: number) => {
      if (!isObj(o)) throw new Error(`openings[${i}] must be an object`);
      if (!isStr(o.id)) throw new Error(`openings[${i}].id must be a string`);
      if (o.type !== 'door' && o.type !== 'window') throw new Error(`openings[${i}].type must be "door" or "window"`);
      if (!isStr(o.wallId)) throw new Error(`openings[${i}].wallId must be a string`);
      if (!walls.some(w => w.id === o.wallId)) throw new Error(`openings[${i}].wallId "${o.wallId}" not found in walls`);
      if (!isNum(o.offset) || o.offset < 0) throw new Error(`openings[${i}].offset must be >= 0`);
      if (!isNum(o.width) || o.width <= 0) throw new Error(`openings[${i}].width must be positive`);
      if (!isNum(o.height) || o.height <= 0) throw new Error(`openings[${i}].height must be positive`);
      if (!isNum(o.sillHeight) || o.sillHeight < 0) throw new Error(`openings[${i}].sillHeight must be >= 0`);
      return {
        id: o.id,
        type: o.type as 'door' | 'window',
        wallId: o.wallId,
        offset: o.offset,
        width: o.width,
        height: o.height,
        sillHeight: o.sillHeight,
        color: isStr(o.color) ? o.color : undefined,
      };
    });

    // objects
    if (!Array.isArray(raw.objects)) throw new Error('objects must be an array');
    const objects = raw.objects.map((f: unknown, i: number) => {
      if (!isObj(f)) throw new Error(`objects[${i}] must be an object`);
      if (!isStr(f.id)) throw new Error(`objects[${i}].id must be a string`);
      if (!isStr(f.type)) throw new Error(`objects[${i}].type must be a string`);
      const position = checkPoint3D(f.position, `objects[${i}].position`);
      const size = checkSize3D(f.size, `objects[${i}].size`);
      if (!isNum(f.rotation)) throw new Error(`objects[${i}].rotation must be a number`);
      if (!isStr(f.color)) throw new Error(`objects[${i}].color must be a string`);
      return {
        id: f.id,
        type: f.type,
        position,
        size,
        rotation: f.rotation,
        color: f.color,
      };
    });

    // hotspots
    if (!Array.isArray(raw.hotspots)) throw new Error('hotspots must be an array');
    const hotspots = raw.hotspots.map((h: unknown, i: number) => {
      if (!isObj(h)) throw new Error(`hotspots[${i}] must be an object`);
      if (!isStr(h.id)) throw new Error(`hotspots[${i}].id must be a string`);
      if (!isStr(h.label)) throw new Error(`hotspots[${i}].label must be a string`);
      const position = checkPoint3D(h.position, `hotspots[${i}].position`);
      const cameraTarget = checkPoint3D(h.cameraTarget, `hotspots[${i}].cameraTarget`);
      const cameraPosition = checkPoint3D(h.cameraPosition, `hotspots[${i}].cameraPosition`);
      return { id: h.id, position, label: h.label, cameraTarget, cameraPosition };
    });

    return { ok: true, plan: { metadata, floor: { polygon }, walls, openings, objects, hotspots } };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
