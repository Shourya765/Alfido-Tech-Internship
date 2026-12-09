import { useCallback, useEffect, useState } from 'react';
import api, { errMsg } from '../api/client';
import TaskList from '../components/TaskList';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/tasks', { params: { status: status || undefined, search: search || undefined } });
      setTasks(data.data);
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setLoading(false);
    }
  }, [status, search]);

  useEffect(() => {
    const t = setTimeout(load, 300); // debounce search typing
    return () => clearTimeout(t);
  }, [load]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(errMsg(err));
    }
  };

  const handleStatusChange = async (task, newStatus) => {
    try {
      const { data } = await api.patch(`/tasks/${task._id}`, { status: newStatus });
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    } catch (err) {
      setError(errMsg(err));
    }
  };

  return (
    <div className="container">
      <h2>My Tasks</h2>
      <div className="row filters">
        <input placeholder="Search by title..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      {loading ? <p className="center">Loading tasks...</p> : !error && (
        <TaskList tasks={tasks} onDelete={handleDelete} onStatusChange={handleStatusChange} />
      )}
    </div>
  );
}
