import type { PlanMetadata } from '../types';

interface Props {
  metadata: PlanMetadata;
  onTop: () => void;
  onFront: () => void;
  onIsometric: () => void;
  onFit: () => void;
  onReset: () => void;
}

const btnClass =
  'px-3 py-1.5 text-xs font-medium rounded bg-white/90 hover:bg-white border border-gray-300 shadow-sm transition-colors cursor-pointer';

export default function TopBar({ metadata, onTop, onFront, onIsometric, onFit, onReset }: Props) {
  return (
    <div className="absolute top-0 left-0 right-0 h-12 bg-gray-900/80 backdrop-blur-sm flex items-center px-4 z-20 gap-4">
      <div className="text-white font-semibold text-sm truncate mr-2">
        {metadata.name}
      </div>
      <div className="text-gray-400 text-xs">
        [{metadata.units}]
      </div>
      <div className="flex-1" />
      <div className="flex gap-2">
        <button className={btnClass} onClick={onTop}>Top</button>
        <button className={btnClass} onClick={onFront}>Front</button>
        <button className={btnClass} onClick={onIsometric}>Iso</button>
        <button className={`${btnClass} bg-blue-50 border-blue-300 text-blue-700`} onClick={onFit}>
          Fit
        </button>
        <button className={`${btnClass} bg-orange-50 border-orange-300 text-orange-700`} onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
