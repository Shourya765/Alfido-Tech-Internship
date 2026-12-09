import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { errMsg } from '../api/client';
import TaskForm from '../components/TaskForm';

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/tasks/${id}`)
      .then((res) => setTask(res.data))
      .catch((err) => setError(errMsg(err)))
      .finally(() => setLoading(false));
  }, [id]);

  const update = async (values) => {
    setSubmitting(true);
    setError('');
    try {
      await api.put(`/tasks/${id}`, values);
      navigate('/');
    } catch (err) {
      setError(errMsg(err));
      setSubmitting(false);
    }
  };

  if (loading) return <p className="center">Loading task...</p>;

  return (
    <div className="container narrow">
      <h2>Edit Task</h2>
      {error && <p className="error">{error}</p>}
      {task && <TaskForm initial={task} onSubmit={update} submitting={submitting} submitLabel="Update task" />}
    </div>
  );
}
