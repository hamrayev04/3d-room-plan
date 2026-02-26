import { useCallback } from 'react';
import { Html } from '@react-three/drei';
import type { HotspotDef, Point3D } from '../types';

interface Props {
  hotspots: HotspotDef[];
  visible: boolean;
  showLabels: boolean;
  onNavigate: (camPos: Point3D, camTarget: Point3D) => void;
}

function Hotspot({
  hotspot,
  showLabels,
  onNavigate,
}: {
  hotspot: HotspotDef;
  showLabels: boolean;
  onNavigate: (camPos: Point3D, camTarget: Point3D) => void;
}) {
  const handleClick = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      onNavigate(hotspot.cameraPosition, hotspot.cameraTarget);
    },
    [onNavigate, hotspot]
  );

  return (
    <group position={[hotspot.position.x, hotspot.position.y, hotspot.position.z]}>
      <mesh onClick={handleClick}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff2222" emissiveIntensity={0.5} />
      </mesh>
      {/* Pulsing ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.1, 0.14, 24]} />
        <meshBasicMaterial color="#ff4444" transparent opacity={0.5} side={2} />
      </mesh>
      {showLabels && (
        <Html
          position={[0, 0.25, 0]}
          center
          style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}
        >
          <div
            style={{
              background: 'rgba(0,0,0,0.75)',
              color: '#fff',
              padding: '2px 8px',
              borderRadius: 4,
              fontSize: 12,
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            {hotspot.label}
          </div>
        </Html>
      )}
    </group>
  );
}

export default function Hotspots({ hotspots, visible, showLabels, onNavigate }: Props) {
  if (!visible) return null;

  return (
    <group>
      {hotspots.map((hs) => (
        <Hotspot key={hs.id} hotspot={hs} showLabels={showLabels} onNavigate={onNavigate} />
      ))}
    </group>
  );
}
