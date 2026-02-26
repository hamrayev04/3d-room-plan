import type { WallDef, OpeningDef } from '../types';

export interface WallSegment {
  /** Center X of the segment */
  cx: number;
  /** Center Y (height) of the segment */
  cy: number;
  /** Center Z of the segment */
  cz: number;
  /** Width along the wall direction */
  width: number;
  /** Height of the segment */
  height: number;
  /** Rotation angle in radians around Y axis */
  rotY: number;
  /** Thickness */
  thickness: number;
}

/**
 * Build wall segments for a single wall, cutting out openings.
 * Returns an array of box-like segments that together form the wall with holes.
 */
export function buildWallSegments(
  wall: WallDef,
  openings: OpeningDef[]
): WallSegment[] {
  const dx = wall.end.x - wall.start.x;
  const dz = wall.end.z - wall.start.z;
  const wallLength = Math.sqrt(dx * dx + dz * dz);
  const angle = Math.atan2(dz, dx);

  // Direction unit vector
  const ux = dx / wallLength;
  const uz = dz / wallLength;

  // Sort openings by offset
  const sorted = [...openings].sort((a, b) => a.offset - b.offset);

  const segments: WallSegment[] = [];

  const addSegment = (startOffset: number, endOffset: number, bottomY: number, topY: number) => {
    const segLen = endOffset - startOffset;
    if (segLen <= 0.001 || topY - bottomY <= 0.001) return;

    const midOffset = (startOffset + endOffset) / 2;
    const cx = wall.start.x + ux * midOffset;
    const cz = wall.start.z + uz * midOffset;
    const cy = (bottomY + topY) / 2;

    segments.push({
      cx,
      cy,
      cz,
      width: segLen,
      height: topY - bottomY,
      rotY: -angle,
      thickness: wall.thickness,
    });
  };

  let cursor = 0;

  for (const op of sorted) {
    const opStart = op.offset;
    const opEnd = op.offset + op.width;
    const opBottom = op.sillHeight;
    const opTop = op.sillHeight + op.height;

    // Full-height wall before this opening
    if (opStart > cursor) {
      addSegment(cursor, opStart, 0, wall.height);
    }

    // Below the opening (for windows with sillHeight > 0)
    if (opBottom > 0) {
      addSegment(opStart, opEnd, 0, opBottom);
    }

    // Above the opening
    if (opTop < wall.height) {
      addSegment(opStart, opEnd, opTop, wall.height);
    }

    cursor = opEnd;
  }

  // Remaining wall after last opening
  if (cursor < wallLength) {
    addSegment(cursor, wallLength, 0, wall.height);
  }

  return segments;
}

/**
 * Compute the 3D position + size of an opening on a wall for rendering frames.
 */
export function getOpeningTransform(wall: WallDef, opening: OpeningDef) {
  const dx = wall.end.x - wall.start.x;
  const dz = wall.end.z - wall.start.z;
  const wallLength = Math.sqrt(dx * dx + dz * dz);
  const angle = Math.atan2(dz, dx);

  const ux = dx / wallLength;
  const uz = dz / wallLength;

  const midOffset = opening.offset + opening.width / 2;
  const cx = wall.start.x + ux * midOffset;
  const cz = wall.start.z + uz * midOffset;
  const cy = opening.sillHeight + opening.height / 2;

  return {
    position: [cx, cy, cz] as [number, number, number],
    rotY: -angle,
    width: opening.width,
    height: opening.height,
    thickness: wall.thickness + 0.02,
  };
}
