import React, { useState } from 'react';

interface Props {
  onAdd: (text: string) => void;
}

export default function TaskForm({ onAdd }: Props) {
  const [value, setValue] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    onAdd(text);
    setValue('');
  };

  return (
    <form id="taskForm" onSubmit={submit}>
      <input
        type="text"
        id="taskInput"
        placeholder="Введите задачу..."
        value={value}
        onChange={e => setValue(e.target.value)}
      />
      <button type="submit">Добавить</button>
    </form>
  );
}
