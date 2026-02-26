import { useCallback, useRef } from 'react';
import type { VisibilityToggles, GltfModel } from '../types';

interface Props {
  visibility: VisibilityToggles;
  onToggle: (key: keyof VisibilityToggles) => void;
  onUploadJson: (file: File) => void;
  onUploadModel: (file: File) => void;
  onResetPlan: () => void;
  gltfModels: GltfModel[];
  onRemoveModel: (id: string) => void;
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none text-sm text-gray-200 hover:text-white transition-colors">
      <div
        className={`w-8 h-4 rounded-full transition-colors relative ${checked ? 'bg-blue-500' : 'bg-gray-600'}`}
        onClick={onChange}
      >
        <div
          className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-4' : 'translate-x-0.5'}`}
        />
      </div>
      {label}
    </label>
  );
}

export default function LeftPanel({
  visibility,
  onToggle,
  onUploadJson,
  onUploadModel,
  onResetPlan,
  gltfModels,
  onRemoveModel,
}: Props) {
  const jsonRef = useRef<HTMLInputElement>(null);
  const modelRef = useRef<HTMLInputElement>(null);

  const handleJsonFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onUploadJson(file);
        e.target.value = '';
      }
    },
    [onUploadJson]
  );

  const handleModelFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onUploadModel(file);
        e.target.value = '';
      }
    },
    [onUploadModel]
  );

  return (
    <div className="absolute top-14 left-2 w-44 bg-gray-900/85 backdrop-blur-sm rounded-lg p-3 z-20 flex flex-col gap-3 shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto">
      <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
        Layers
      </div>
      <Toggle label="Furniture" checked={visibility.furniture} onChange={() => onToggle('furniture')} />
      <Toggle label="Labels" checked={visibility.labels} onChange={() => onToggle('labels')} />
      <Toggle label="Grid" checked={visibility.grid} onChange={() => onToggle('grid')} />
      <Toggle label="Hotspots" checked={visibility.hotspots} onChange={() => onToggle('hotspots')} />
      <Toggle label="Axes" checked={visibility.axes} onChange={() => onToggle('axes')} />
      <Toggle label="3D Models" checked={visibility.models} onChange={() => onToggle('models')} />

      <div className="border-t border-gray-700 my-1" />

      <input ref={jsonRef} type="file" accept=".json" onChange={handleJsonFile} className="hidden" />
      <button
        onClick={() => jsonRef.current?.click()}
        className="w-full px-3 py-1.5 text-xs font-medium rounded bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer"
      >
        Upload JSON
      </button>

      <input ref={modelRef} type="file" accept=".gltf,.glb" onChange={handleModelFile} className="hidden" />
      <button
        onClick={() => modelRef.current?.click()}
        className="w-full px-3 py-1.5 text-xs font-medium rounded bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
      >
        Upload 3D Model
      </button>

      <button
        onClick={onResetPlan}
        className="w-full px-3 py-1.5 text-xs font-medium rounded bg-gray-700 hover:bg-gray-600 text-gray-200 transition-colors cursor-pointer"
      >
        Default Plan
      </button>

      {gltfModels.length > 0 && (
        <>
          <div className="border-t border-gray-700 my-1" />
          <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
            Models
          </div>
          {gltfModels.map((m) => (
            <div key={m.id} className="flex items-center gap-1 text-xs text-gray-300">
              <div className="flex-1 truncate" title={m.name}>{m.name}</div>
              <button
                onClick={() => onRemoveModel(m.id)}
                className="shrink-0 w-5 h-5 flex items-center justify-center rounded hover:bg-red-600/50 text-gray-400 hover:text-white transition-colors cursor-pointer"
                title="Remove model"
              >
                x
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
