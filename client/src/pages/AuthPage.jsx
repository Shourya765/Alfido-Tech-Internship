import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { errMsg } from '../api/client';

export default function AuthPage({ mode }) {
  const isSignup = mode === 'signup';
  const { user, login, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      if (isSignup) await signup(form.name, form.email, form.password);
      else await login(form.email, form.password);
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (err) {
      setError(errMsg(err));
      setSubmitting(false);
    }
  };

  return (
    <div className="container narrow">
      <h2>{isSignup ? 'Create account' : 'Welcome back'}</h2>
      {error && <p className="error">{error}</p>}
      <form className="card form" onSubmit={submit}>
        {isSignup && (
          <label>Name <input name="name" value={form.name} onChange={change} required minLength={2} /></label>
        )}
        <label>Email <input type="email" name="email" value={form.email} onChange={change} required /></label>
        <label>Password
          <input type="password" name="password" value={form.password} onChange={change} required minLength={8} />
        </label>
        <button className="btn" disabled={submitting}>
          {submitting ? 'Please wait...' : isSignup ? 'Sign up' : 'Log in'}
        </button>
        <p className="small">
          {isSignup ? <>Have an account? <Link to="/login">Log in</Link></> : <>New here? <Link to="/signup">Sign up</Link></>}
        </p>
      </form>
    </div>
  );
}
