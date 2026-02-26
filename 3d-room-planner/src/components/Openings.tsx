import { useCallback, useMemo } from 'react';
import type { WallDef, OpeningDef, SelectedItem } from '../types';
import { getOpeningTransform } from '../geometryBuilders/buildWalls';

interface Props {
  walls: WallDef[];
  openings: OpeningDef[];
  selected: SelectedItem | null;
  hovered: SelectedItem | null;
  onSelect: (item: SelectedItem | null) => void;
  onHover: (item: SelectedItem | null) => void;
  showLabels: boolean;
}

const FRAME_DEPTH = 0.04;

function OpeningMesh({
  wall,
  opening,
  isSelected,
  isHovered,
  onSelect,
  onHover,
  showLabels,
}: {
  wall: WallDef;
  opening: OpeningDef;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (item: SelectedItem | null) => void;
  onHover: (item: SelectedItem | null) => void;
  showLabels: boolean;
}) {
  const transform = useMemo(() => getOpeningTransform(wall, opening), [wall, opening]);

  const frameColor = isSelected ? '#ff9933' : isHovered ? '#ffcc80' : (opening.color ?? '#8B6914');
  const paneOpacity = opening.type === 'window' ? 0.25 : 0.05;

  const handleClick = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onSelect({ type: 'opening', id: opening.id });
    },
    [onSelect, opening.id]
  );

  const handlePointerOver = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onHover({ type: 'opening', id: opening.id });
    },
    [onHover, opening.id]
  );

  const handlePointerOut = useCallback(() => onHover(null), [onHover]);

  // Dimension label
  const dimText = `${opening.width.toFixed(2)}m x ${opening.height.toFixed(2)}m`;

  return (
    <group
      position={transform.position}
      rotation={[0, transform.rotY, 0]}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Top frame */}
      <mesh position={[0, opening.height / 2 - FRAME_DEPTH / 2, 0]}>
        <boxGeometry args={[transform.width, FRAME_DEPTH, transform.thickness]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      {/* Bottom frame */}
      <mesh position={[0, -opening.height / 2 + FRAME_DEPTH / 2, 0]}>
        <boxGeometry args={[transform.width, FRAME_DEPTH, transform.thickness]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      {/* Left frame */}
      <mesh position={[-transform.width / 2 + FRAME_DEPTH / 2, 0, 0]}>
        <boxGeometry args={[FRAME_DEPTH, opening.height, transform.thickness]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      {/* Right frame */}
      <mesh position={[transform.width / 2 - FRAME_DEPTH / 2, 0, 0]}>
        <boxGeometry args={[FRAME_DEPTH, opening.height, transform.thickness]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      {/* Pane */}
      <mesh>
        <planeGeometry args={[transform.width - FRAME_DEPTH * 2, opening.height - FRAME_DEPTH * 2]} />
        <meshStandardMaterial
          color={opening.type === 'window' ? '#87CEEB' : '#d4c9b8'}
          transparent
          opacity={paneOpacity}
          side={2}
        />
      </mesh>
      {/* Dimension label */}
      {showLabels && (
        <group position={[0, opening.height / 2 + 0.15, 0]}>
          {/* We use a simple sprite text approach via drei Html or a basic plane.
              For simplicity, we'll render nothing here and handle labels in the HTML overlay.
              Actually, let's use a small sign mesh. */}
        </group>
      )}
    </group>
  );
}

export default function Openings({
  walls,
  openings,
  selected,
  hovered,
  onSelect,
  onHover,
  showLabels,
}: Props) {
  return (
    <group>
      {openings.map((opening) => {
        const wall = walls.find((w) => w.id === opening.wallId);
        if (!wall) return null;
        return (
          <OpeningMesh
            key={opening.id}
            wall={wall}
            opening={opening}
            isSelected={selected?.type === 'opening' && selected.id === opening.id}
            isHovered={hovered?.type === 'opening' && hovered.id === opening.id}
            onSelect={onSelect}
            onHover={onHover}
            showLabels={showLabels}
          />
        );
      })}
    </group>
  );
}
