import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';
import CreatePost from '../components/CreatePost.jsx';
import PostCard from '../components/PostCard.jsx';

export default function FeedPage({ session, onLogout }) {
  const [posts, setPosts] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPosts = useCallback(async (before) => {
    setLoading(true);
    setError('');
    try {
      const data = await api(`/posts${before ? `?before=${before}` : ''}`);
      setPosts((prev) => (before ? [...prev, ...data.posts] : data.posts));
      setCursor(data.nextCursor);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadPosts(); }, [loadPosts]);

  // Authenticated request that logs out if the token has expired
  const send = async (path, body) => {
    try {
      return await api(path, { method: 'POST', body, token: session.token });
    } catch (err) {
      if (err.status === 401) onLogout();
      throw err;
    }
  };

  const updatePost = (id, changes) =>
    setPosts((prev) => prev.map((p) => (p._id === id ? { ...p, ...changes } : p)));

  return (
    <>
      <header className="topbar">
        <div className="container row between">
          <strong>Social</strong>
          <div className="row">
            <span>@{session.user.username}</span>
            <button onClick={onLogout}>Log out</button>
          </div>
        </div>
      </header>
      <main className="container">
        <CreatePost send={send} onCreated={(post) => setPosts((prev) => [post, ...prev])} />
        {posts.map((post) => (
          <PostCard key={post._id} post={post} username={session.user.username} send={send} onChange={updatePost} />
        ))}
        {error && <p className="error center">{error}</p>}
        {loading && <p className="center">Loading…</p>}
        {!loading && !error && posts.length === 0 && <p className="center">No posts yet. Be the first!</p>}
        {!loading && cursor && (
          <button className="primary wide" onClick={() => loadPosts(cursor)}>Load more</button>
        )}
      </main>
    </>
  );
}
