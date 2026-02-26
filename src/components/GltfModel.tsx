import { Suspense, useEffect, useRef } from 'react';
import { useLoader } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import * as THREE from 'three';
import type { GltfModel as GltfModelDef } from '../types';

const draco = new DRACOLoader();
draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');

function LoadedModel({ url }: { url: string }) {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    loader.setDRACOLoader(draco);
  });
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    // Enable shadows on all meshes in the loaded scene
    gltf.scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [gltf]);

  return (
    <group ref={groupRef}>
      <primitive object={gltf.scene} />
    </group>
  );
}

function LoadingIndicator() {
  return (
    <Html center>
      <div
        style={{
          background: 'rgba(0,0,0,0.8)',
          color: '#fff',
          padding: '8px 16px',
          borderRadius: 8,
          fontSize: 13,
          fontFamily: 'system-ui, sans-serif',
          whiteSpace: 'nowrap',
        }}
      >
        Loading 3D model...
      </div>
    </Html>
  );
}

interface Props {
  models: GltfModelDef[];
  visible: boolean;
}

export default function GltfModels({ models, visible }: Props) {
  if (!visible || models.length === 0) return null;

  return (
    <group>
      {models.map((model) => (
        <Suspense key={model.id} fallback={<LoadingIndicator />}>
          <LoadedModel url={model.url} />
        </Suspense>
      ))}
    </group>
  );
}
