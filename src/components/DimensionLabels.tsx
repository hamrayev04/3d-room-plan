import { Html } from '@react-three/drei';
import type { WallDef, OpeningDef } from '../types';
import { getOpeningTransform } from '../geometryBuilders/buildWalls';

interface Props {
  walls: WallDef[];
  openings: OpeningDef[];
  visible: boolean;
}

const labelStyle: React.CSSProperties = {
  background: 'rgba(0,0,0,0.65)',
  color: '#fff',
  padding: '1px 6px',
  borderRadius: 3,
  fontSize: 10,
  fontFamily: 'monospace',
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
};

function WallLabel({ wall }: { wall: WallDef }) {
  const dx = wall.end.x - wall.start.x;
  const dz = wall.end.z - wall.start.z;
  const length = Math.sqrt(dx * dx + dz * dz);
  const mx = (wall.start.x + wall.end.x) / 2;
  const mz = (wall.start.z + wall.end.z) / 2;

  return (
    <Html position={[mx, wall.height + 0.15, mz]} center>
      <div style={labelStyle}>{length.toFixed(2)}m</div>
    </Html>
  );
}

function OpeningLabel({ wall, opening }: { wall: WallDef; opening: OpeningDef }) {
  const transform = getOpeningTransform(wall, opening);
  return (
    <Html
      position={[transform.position[0], transform.position[1] + opening.height / 2 + 0.12, transform.position[2]]}
      center
    >
      <div style={labelStyle}>
        {opening.width.toFixed(2)} x {opening.height.toFixed(2)}m
      </div>
    </Html>
  );
}

export default function DimensionLabels({ walls, openings, visible }: Props) {
  if (!visible) return null;

  return (
    <group>
      {walls.map((w) => (
        <WallLabel key={w.id} wall={w} />
      ))}
      {openings.map((o) => {
        const wall = walls.find((w) => w.id === o.wallId);
        if (!wall) return null;
        return <OpeningLabel key={o.id} wall={wall} opening={o} />;
      })}
    </group>
  );
}
