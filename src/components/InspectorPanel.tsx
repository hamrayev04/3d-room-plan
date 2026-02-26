import type { RoomPlan, SelectedItem } from '../types';

interface Props {
  plan: RoomPlan;
  selected: SelectedItem | null;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-xs gap-2">
      <span className="text-gray-400 shrink-0">{label}</span>
      <span className="text-gray-100 text-right truncate">{value}</span>
    </div>
  );
}

export default function InspectorPanel({ plan, selected }: Props) {
  if (!selected) return null;

  let content: React.ReactNode = null;

  if (selected.type === 'wall') {
    const wall = plan.walls.find((w) => w.id === selected.id);
    if (wall) {
      const dx = wall.end.x - wall.start.x;
      const dz = wall.end.z - wall.start.z;
      const length = Math.sqrt(dx * dx + dz * dz);
      content = (
        <>
          <Row label="ID" value={wall.id} />
          <Row label="Type" value="Wall" />
          <Row label="Length" value={`${length.toFixed(2)} m`} />
          <Row label="Height" value={`${wall.height.toFixed(2)} m`} />
          <Row label="Thickness" value={`${wall.thickness.toFixed(2)} m`} />
          <Row label="Start" value={`(${wall.start.x}, ${wall.start.z})`} />
          <Row label="End" value={`(${wall.end.x}, ${wall.end.z})`} />
          {wall.material && <Row label="Material" value={wall.material} />}
        </>
      );
    }
  } else if (selected.type === 'opening') {
    const opening = plan.openings.find((o) => o.id === selected.id);
    if (opening) {
      content = (
        <>
          <Row label="ID" value={opening.id} />
          <Row label="Type" value={opening.type === 'door' ? 'Door' : 'Window'} />
          <Row label="Wall" value={opening.wallId} />
          <Row label="Offset" value={`${opening.offset.toFixed(2)} m`} />
          <Row label="Width" value={`${opening.width.toFixed(2)} m`} />
          <Row label="Height" value={`${opening.height.toFixed(2)} m`} />
          <Row label="Sill Height" value={`${opening.sillHeight.toFixed(2)} m`} />
        </>
      );
    }
  } else if (selected.type === 'furniture') {
    const obj = plan.objects.find((o) => o.id === selected.id);
    if (obj) {
      content = (
        <>
          <Row label="ID" value={obj.id} />
          <Row label="Type" value={obj.type} />
          <Row label="Position" value={`(${obj.position.x}, ${obj.position.y}, ${obj.position.z})`} />
          <Row label="Width" value={`${obj.size.width.toFixed(2)} m`} />
          <Row label="Height" value={`${obj.size.height.toFixed(2)} m`} />
          <Row label="Depth" value={`${obj.size.depth.toFixed(2)} m`} />
          <Row label="Rotation" value={`${obj.rotation}°`} />
        </>
      );
    }
  }

  if (!content) return null;

  return (
    <div className="absolute top-14 right-2 w-56 bg-gray-900/85 backdrop-blur-sm rounded-lg p-3 z-20 shadow-lg">
      <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">
        Inspector
      </div>
      <div className="flex flex-col gap-1.5">{content}</div>
    </div>
  );
}
