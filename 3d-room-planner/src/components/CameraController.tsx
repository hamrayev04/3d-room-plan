import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import type { CameraAnimTarget } from '../types';

interface Props {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
  animTarget: React.MutableRefObject<CameraAnimTarget | null>;
}

const LERP_FACTOR = 0.05;
const SNAP_THRESHOLD = 0.01;

export default function CameraController({ controlsRef, animTarget }: Props) {
  const { camera } = useThree();
  const targetVec = useRef(new THREE.Vector3());
  const posVec = useRef(new THREE.Vector3());

  useFrame(() => {
    const anim = animTarget.current;
    if (!anim || !controlsRef.current) return;

    const target = targetVec.current.set(anim.target.x, anim.target.y, anim.target.z);
    const pos = posVec.current.set(anim.position.x, anim.position.y, anim.position.z);

    camera.position.lerp(pos, LERP_FACTOR);
    controlsRef.current.target.lerp(target, LERP_FACTOR);
    controlsRef.current.update();

    // Snap when close enough
    if (
      camera.position.distanceTo(pos) < SNAP_THRESHOLD &&
      controlsRef.current.target.distanceTo(target) < SNAP_THRESHOLD
    ) {
      camera.position.copy(pos);
      controlsRef.current.target.copy(target);
      controlsRef.current.update();
      animTarget.current = null;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef as React.Ref<OrbitControlsImpl>}
      enableDamping
      dampingFactor={0.08}
      minDistance={1}
      maxDistance={50}
      maxPolarAngle={Math.PI / 2 - 0.05}
    />
  );
}
