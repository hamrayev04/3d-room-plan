import { useMemo, useCallback } from 'react';
import type { WallDef, OpeningDef, SelectedItem } from '../types';
import { buildWallSegments } from '../geometryBuilders/buildWalls';

interface Props {
  walls: WallDef[];
  openings: OpeningDef[];
  selected: SelectedItem | null;
  hovered: SelectedItem | null;
  onSelect: (item: SelectedItem | null) => void;
  onHover: (item: SelectedItem | null) => void;
}

function WallMesh({
  wall,
  openingsForWall,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: {
  wall: WallDef;
  openingsForWall: OpeningDef[];
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (item: SelectedItem | null) => void;
  onHover: (item: SelectedItem | null) => void;
}) {
  const segments = useMemo(
    () => buildWallSegments(wall, openingsForWall),
    [wall, openingsForWall]
  );

  const color = isSelected ? '#ff9933' : isHovered ? '#ffcc80' : (wall.color ?? '#e8e0d4');

  const handleClick = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onSelect({ type: 'wall', id: wall.id });
    },
    [onSelect, wall.id]
  );

  const handlePointerOver = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onHover({ type: 'wall', id: wall.id });
    },
    [onHover, wall.id]
  );

  const handlePointerOut = useCallback(() => {
    onHover(null);
  }, [onHover]);

  return (
    <group>
      {segments.map((seg, i) => (
        <mesh
          key={i}
          position={[seg.cx, seg.cy, seg.cz]}
          rotation={[0, seg.rotY, 0]}
          castShadow
          receiveShadow
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <boxGeometry args={[seg.width, seg.height, seg.thickness]} />
          <meshStandardMaterial color={color} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

export default function Walls({ walls, openings, selected, hovered, onSelect, onHover }: Props) {
  return (
    <group>
      {walls.map((wall) => {
        const wallOpenings = openings.filter((o) => o.wallId === wall.id);
        return (
          <WallMesh
            key={wall.id}
            wall={wall}
            openingsForWall={wallOpenings}
            isSelected={selected?.type === 'wall' && selected.id === wall.id}
            isHovered={hovered?.type === 'wall' && hovered.id === wall.id}
            onSelect={onSelect}
            onHover={onHover}
          />
        );
      })}
    </group>
  );
}
