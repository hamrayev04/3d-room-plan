import { useMemo } from 'react';
import type { Point2D } from '../types';
import { buildFloorGeometry } from '../geometryBuilders/buildFloor';

interface Props {
  polygon: Point2D[];
}

export default function Floor({ polygon }: Props) {
  const geometry = useMemo(() => buildFloorGeometry(polygon), [polygon]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial color="#d4c9b8" roughness={0.9} />
    </mesh>
  );
}
