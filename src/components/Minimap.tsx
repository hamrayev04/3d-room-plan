import { useMemo } from 'react';
import type { RoomPlan } from '../types';

interface Props {
  plan: RoomPlan;
  visible: boolean;
}

const MAP_SIZE = 140;
const PADDING = 10;

export default function Minimap({ plan, visible }: Props) {
  const { pathD, furnitureRects, mapViewBox } = useMemo(() => {
    const pts = plan.floor.polygon;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const p of pts) {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minZ = Math.min(minZ, p.z);
      maxZ = Math.max(maxZ, p.z);
    }

    const w = maxX - minX;
    const h = maxZ - minZ;
    const vb = `${minX - 0.5} ${minZ - 0.5} ${w + 1} ${h + 1}`;

    // Floor polygon path
    const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.z}`).join(' ') + ' Z';

    // Furniture rectangles
    const rects = plan.objects.map((obj) => ({
      id: obj.id,
      x: obj.position.x - obj.size.width / 2,
      z: obj.position.z - obj.size.depth / 2,
      w: obj.size.width,
      d: obj.size.depth,
      color: obj.color,
      rotation: obj.rotation,
      cx: obj.position.x,
      cz: obj.position.z,
    }));

    return { pathD: d, furnitureRects: rects, mapViewBox: vb };
  }, [plan]);

  if (!visible) return null;

  return (
    <div className="absolute bottom-3 right-3 bg-gray-900/85 backdrop-blur-sm rounded-lg p-2 z-20 shadow-lg">
      <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1 text-center">
        Floor Plan
      </div>
      <svg width={MAP_SIZE} height={MAP_SIZE} viewBox={mapViewBox} className="block">
        {/* Floor */}
        <path d={pathD} fill="#d4c9b8" stroke="#999" strokeWidth={0.05} />
        {/* Walls (drawn as strokes on the polygon) */}
        <path d={pathD} fill="none" stroke="#555" strokeWidth={0.15} />
        {/* Furniture */}
        {furnitureRects.map((r) => (
          <rect
            key={r.id}
            x={r.x}
            y={r.z}
            width={r.w}
            height={r.d}
            fill={r.color}
            opacity={0.7}
            transform={`rotate(${r.rotation}, ${r.cx}, ${r.cz})`}
          />
        ))}
      </svg>
    </div>
  );
}
