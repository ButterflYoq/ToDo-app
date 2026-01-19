import React from 'react';
import './App.css';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import Filters from './components/Filters';
import TaskList from './components/TaskList';
import Counter from './components/Counter';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Task, Filter } from './types/task';

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [filter, setFilter] = React.useState<Filter>('all');

  const addTask = (text: string) => {
    const newTask: Task = { id: crypto.randomUUID(), text, done: false };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <>
      <Header />
      <main>
        <p>Контент сайта, который будет отображаться в соответствии с выбранной темой.</p>

        <section className="todo">
          <h2>Мой список задач</h2>
          <TaskForm onAdd={addTask} />
          <Filters current={filter} onChange={setFilter} />
          <TaskList tasks={tasks} filter={filter} onToggle={toggleTask} onDelete={deleteTask} />
          <Counter tasks={tasks} />
        </section>
      </main>
    </>
  );
}

