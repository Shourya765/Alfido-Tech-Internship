import { Link } from 'react-router-dom';

export default function TaskList({ tasks, onDelete, onStatusChange }) {
  if (!tasks.length) return <p className="center muted">No tasks found. Create your first one!</p>;

  return (
    <div className="grid">
      {tasks.map((t) => (
        <div className="card" key={t._id}>
          <div className="row between">
            <h3>{t.title}</h3>
            <span className={`badge ${t.priority}`}>{t.priority}</span>
          </div>
          <p className="muted">{t.description || 'No description'}</p>
          {t.dueDate && <p className="small">Due: {new Date(t.dueDate).toLocaleDateString()}</p>}
          <div className="row between">
            <select value={t.status} onChange={(e) => onStatusChange(t, e.target.value)}>
              <option value="todo">To do</option>
              <option value="in-progress">In progress</option>
              <option value="done">Done</option>
            </select>
            <div>
              <Link className="btn btn-outline" to={`/tasks/${t._id}/edit`}>Edit</Link>{' '}
              <button className="btn btn-danger" onClick={() => onDelete(t._id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
