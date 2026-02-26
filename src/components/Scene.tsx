import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { VisibilityToggles, CameraAnimTarget, GltfModel } from '../types';
import CameraController from './CameraController';
import GltfModels from './GltfModel';
import { AxesHelper, GridHelper } from 'three';

interface Props {
  visibility: VisibilityToggles;
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
  animTarget: React.MutableRefObject<CameraAnimTarget | null>;
  gltfModels: GltfModel[];
}

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight
        position={[8, 12, 8]}
        intensity={0.6}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-camera-near={0.5}
        shadow-camera-far={30}
      />
      <directionalLight position={[-4, 8, -4]} intensity={0.3} />
    </>
  );
}

function SceneHelpers({ showGrid, showAxes }: { showGrid: boolean; showAxes: boolean }) {
  const gridHelper = useMemo(() => new GridHelper(20, 20, '#999', '#ddd'), []);
  const axesHelper = useMemo(() => new AxesHelper(3), []);

  return (
    <>
      {showGrid && <primitive object={gridHelper} position={[0, -0.001, 0]} />}
      {showAxes && <primitive object={axesHelper} />}
    </>
  );
}

export default function Scene({
  visibility,
  controlsRef,
  animTarget,
  gltfModels,
}: Props) {
  return (
    <Canvas
      shadows
      camera={{ position: [8, 6, 8], fov: 50, near: 0.1, far: 200 }}
      style={{ width: '100%', height: '100%' }}
    >
      <SceneLighting />
      <CameraController controlsRef={controlsRef} animTarget={animTarget} />
      <SceneHelpers showGrid={visibility.grid} showAxes={visibility.axes} />
      <GltfModels models={gltfModels} visible={visibility.models} />
    </Canvas>
  );
}
