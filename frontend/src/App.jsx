import { useState } from 'react';
import AuthPage from './pages/AuthPage.jsx';
import FeedPage from './pages/FeedPage.jsx';

const load = () => {
  try {
    return JSON.parse(localStorage.getItem('session'));
  } catch {
    return null;
  }
};

export default function App() {
  const [session, setSession] = useState(load);

  const login = (data) => {
    localStorage.setItem('session', JSON.stringify(data));
    setSession(data);
  };
  const logout = () => {
    localStorage.removeItem('session');
    setSession(null);
  };

  return session ? <FeedPage session={session} onLogout={logout} /> : <AuthPage onLogin={login} />;
}