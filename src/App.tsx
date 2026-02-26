import { useState } from 'react';
import type { VisibilityToggles } from './types';
import { usePlanLoader } from './hooks/usePlanLoader';
import { useCameraControls } from './hooks/useCameraControls';
import { useGltfModels } from './hooks/useGltfModels';
import Scene from './components/Scene';
import ErrorToast from './components/ErrorToast';

export default function App() {
  const { plan, error, clearError } = usePlanLoader();
  const { controlsRef, animTarget } = useCameraControls(plan);
  const { models: gltfModels } = useGltfModels();

  const [visibility] = useState<VisibilityToggles>({
    furniture: false,
    labels: false,
    grid: false,
    hotspots: false,
    axes: false,
    models: true,
  });

  return (
    <div className="w-screen h-screen bg-gray-950 relative overflow-hidden">
      <Scene
        visibility={visibility}
        controlsRef={controlsRef}
        animTarget={animTarget}
        gltfModels={gltfModels}
      />
      {error && <ErrorToast message={error} onClose={clearError} />}
    </div>
  );
}
