import { useState } from 'react';
import { api } from '../api.js';

export default function AuthPage({ onLogin }) {
  const [isSignup, setSignup] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const field = (name, type, placeholder) => (
    <input
      type={type}
      placeholder={placeholder}
      aria-label={placeholder}
      required
      value={form[name]}
      onChange={(e) => setForm({ ...form, [name]: e.target.value })}
    />
  );

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onLogin(await api(`/auth/${isSignup ? 'signup' : 'login'}`, { method: 'POST', body: form }));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <main className="container auth">
      <form className="card" onSubmit={submit}>
        <h1>{isSignup ? 'Create account' : 'Welcome back'}</h1>
        {isSignup && field('username', 'text', 'Username')}
        {field('email', 'email', 'Email')}
        {field('password', 'password', 'Password')}
        {error && <p className="error">{error}</p>}
        <button className="primary" disabled={busy}>
          {busy ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}
        </button>
        <button type="button" className="link" onClick={() => { setSignup(!isSignup); setError(''); }}>
          {isSignup ? 'Already have an account? Log in' : 'New here? Sign up'}
        </button>
      </form>
    </main>
  );
}