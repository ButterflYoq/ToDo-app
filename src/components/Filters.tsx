import type { Filter } from '../types/task';

interface Props {
  current: Filter;
  onChange: (f: Filter) => void;
}

export default function Filters({ current, onChange }: Props) {
  return (
    <div className="filters">
      <button type="button" onClick={() => onChange('all')} aria-pressed={current === 'all' ? 'true' : 'false'}>All</button>
      <button type="button" onClick={() => onChange('active')} aria-pressed={current === 'active' ? 'true' : 'false'}>Active</button>
      <button type="button" onClick={() => onChange('done')} aria-pressed={current === 'done' ? 'true' : 'false'}>Done</button>
    </div>
  );
}
