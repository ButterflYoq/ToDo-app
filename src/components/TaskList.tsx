import type { Task, Filter } from '../types/task';

interface Props {
  tasks: Task[];
  filter: Filter;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, filter, onToggle, onDelete }: Props) {
  const filtered = tasks.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  return (
    <ul id="taskList">
      {filtered.map(t => (
        <li key={t.id} className="task-item">
          <span className={t.done ? 'done' : ''}>{t.text}</span>
          <div className="task-actions">
            <button type="button" onClick={() => onToggle(t.id)}>✔</button>
            <button type="button" onClick={() => onDelete(t.id)}>Удалить</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
