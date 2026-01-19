import type { Task } from '../types/task';

interface Props {
  tasks: Task[];
}

export default function Counter({ tasks }: Props) {
  const active = tasks.filter(t => !t.done).length;
  return <p id="counter">Активных задач: {active}</p>;
}
