import { useCallback } from 'react';
import * as THREE from 'three';
import type { FurnitureDef, SelectedItem } from '../types';

interface Props {
  items: FurnitureDef[];
  visible: boolean;
  selected: SelectedItem | null;
  hovered: SelectedItem | null;
  onSelect: (item: SelectedItem | null) => void;
  onHover: (item: SelectedItem | null) => void;
}

function FurnitureItem({
  item,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: {
  item: FurnitureDef;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (item: SelectedItem | null) => void;
  onHover: (item: SelectedItem | null) => void;
}) {
  const color = isSelected ? '#ff9933' : isHovered ? '#ffcc80' : item.color;
  const rotRad = THREE.MathUtils.degToRad(item.rotation);

  const handleClick = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onSelect({ type: 'furniture', id: item.id });
    },
    [onSelect, item.id]
  );

  const handlePointerOver = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onHover({ type: 'furniture', id: item.id });
    },
    [onHover, item.id]
  );

  const handlePointerOut = useCallback(() => onHover(null), [onHover]);

  return (
    <mesh
      position={[item.position.x, item.position.y, item.position.z]}
      rotation={[0, rotRad, 0]}
      castShadow
      receiveShadow
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <boxGeometry args={[item.size.width, item.size.height, item.size.depth]} />
      <meshStandardMaterial color={color} roughness={0.6} />
    </mesh>
  );
}

export default function Furniture({
  items,
  visible,
  selected,
  hovered,
  onSelect,
  onHover,
}: Props) {
  if (!visible) return null;

  return (
    <group>
      {items.map((item) => (
        <FurnitureItem
          key={item.id}
          item={item}
          isSelected={selected?.type === 'furniture' && selected.id === item.id}
          isHovered={hovered?.type === 'furniture' && hovered.id === item.id}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
    </group>
  );
}
