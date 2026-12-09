import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { errMsg } from '../api/client';
import TaskForm from '../components/TaskForm';

export default function NewTask() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const create = async (values) => {
    setSubmitting(true);
    setError('');
    try {
      await api.post('/tasks', values);
      navigate('/');
    } catch (err) {
      setError(errMsg(err));
      setSubmitting(false);
    }
  };

  return (
    <div className="container narrow">
      <h2>New Task</h2>
      {error && <p className="error">{error}</p>}
      <TaskForm onSubmit={create} submitting={submitting} submitLabel="Create task" />
    </div>
  );
}
