import { useState } from 'react';

const empty = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' };

export default function TaskForm({ initial, onSubmit, submitting, submitLabel = 'Save' }) {
  const [form, setForm] = useState({
    ...empty,
    ...initial,
    dueDate: initial?.dueDate ? initial.dueDate.slice(0, 10) : '',
  });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, dueDate: form.dueDate || undefined });
  };

  return (
    <form className="card form" onSubmit={submit}>
      <label>Title
        <input name="title" value={form.title} onChange={change} required minLength={3} maxLength={100} />
      </label>
      <label>Description
        <textarea name="description" rows={3} value={form.description} onChange={change} maxLength={500} />
      </label>
      <div className="row">
        <label>Status
          <select name="status" value={form.status} onChange={change}>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </label>
        <label>Priority
          <select name="priority" value={form.priority} onChange={change}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label>Due date
          <input type="date" name="dueDate" value={form.dueDate} onChange={change} />
        </label>
      </div>
      <button className="btn" disabled={submitting}>{submitting ? 'Saving...' : submitLabel}</button>
    </form>
  );
}
