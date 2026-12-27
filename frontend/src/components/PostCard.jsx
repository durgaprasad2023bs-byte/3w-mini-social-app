import { useState } from 'react';

export default function PostCard({ post, username, send, onChange }) {
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const liked = post.likes.includes(username);

  const toggleLike = async () => {
    setError('');
    setBusy(true);
    const before = post.likes;
    // Optimistic update: the UI changes before the server replies
    onChange(post._id, { likes: liked ? before.filter((u) => u !== username) : [...before, username] });
    try {
      onChange(post._id, await send(`/posts/${post._id}/like`));
    } catch (err) {
      onChange(post._id, { likes: before });
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setError('');
    setBusy(true);
    try {
      onChange(post._id, await send(`/posts/${post._id}/comment`, { text: comment }));
      setComment('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article className="card">
      <div className="row">
        <div className="avatar">{post.username[0].toUpperCase()}</div>
        <div>
          <strong>@{post.username}</strong>
          <div className="muted">{new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>
      {post.text && <p className="post-text">{post.text}</p>}
      {post.image && <img className="post-image" src={post.image} alt={`Post by ${post.username}`} loading="lazy" />}
      <div className="row between actions">
        <button className={liked ? 'liked' : ''} onClick={toggleLike} disabled={busy} aria-pressed={liked}>
          {liked ? '❤️' : '🤍'} {post.likes.length}
        </button>
        <button onClick={() => setOpen(!open)} aria-expanded={open}>💬 {post.comments.length}</button>
      </div>
      {post.likes.length > 0 && <p className="muted">Liked by {post.likes.join(', ')}</p>}
      {error && <p className="error">{error}</p>}
      {open && (
        <div>
          {post.comments.map((c) => (
            <p key={c._id} className="comment"><strong>@{c.username}</strong> {c.text}</p>
          ))}
          <form className="row" onSubmit={addComment}>
            <input placeholder="Write a comment…" maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} />
            <button className="primary" disabled={busy}>Send</button>
          </form>
        </div>
      )}
    </article>
  );
}