import { useState, useCallback, useEffect, useRef } from 'react';
import type { GltfModel } from '../types';

let nextId = 1;

const DEFAULT_MODEL: GltfModel = {
  id: 'gltf-default',
  name: 'default-lidar.glb',
  url: '/default-lidar.glb',
};

export function useGltfModels() {
  const [models, setModels] = useState<GltfModel[]>([DEFAULT_MODEL]);
  const [loading, setLoading] = useState(false);
  const urlsRef = useRef<Set<string>>(new Set());

  const addModel = useCallback((file: File) => {
    setLoading(true);
    const url = URL.createObjectURL(file);
    urlsRef.current.add(url);

    const model: GltfModel = {
      id: `gltf-${nextId++}`,
      name: file.name,
      url,
    };

    setModels((prev) => [...prev, model]);
    setLoading(false);
  }, []);

  const removeModel = useCallback((id: string) => {
    setModels((prev) => {
      const model = prev.find((m) => m.id === id);
      if (model && urlsRef.current.has(model.url)) {
        URL.revokeObjectURL(model.url);
        urlsRef.current.delete(model.url);
      }
      return prev.filter((m) => m.id !== id);
    });
  }, []);

  const clearModels = useCallback(() => {
    setModels((prev) => {
      for (const m of prev) {
        if (urlsRef.current.has(m.url)) {
          URL.revokeObjectURL(m.url);
        }
      }
      urlsRef.current.clear();
      return [];
    });
  }, []);

  // Cleanup blob URLs on unmount
  useEffect(() => {
    return () => {
      for (const url of urlsRef.current) {
        URL.revokeObjectURL(url);
      }
    };
  }, []);

  return { models, loading, addModel, removeModel, clearModels };
}
