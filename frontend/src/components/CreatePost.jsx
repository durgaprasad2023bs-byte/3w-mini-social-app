import { useRef, useState } from 'react';
import { compressImage } from '../image.js';

export default function CreatePost({ send, onCreated }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const fileInput = useRef(null);

  const pickImage = async (e) => {
    const file = e.target.files[0];
    e.target.value = ''; // allows picking the same file again
    if (!file) return;
    try {
      setError('');
      setImage(await compressImage(file));
    } catch {
      setError('Could not read that image');
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onCreated(await send('/posts', { text, image }));
      setText('');
      setImage('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <h2>Create Post</h2>
      <textarea placeholder="What's on your mind?" maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} />
      {image && (
        <>
          <img className="post-image" src={image} alt="Preview" />
          <button type="button" className="link" onClick={() => setImage('')}>Remove image</button>
        </>
      )}
      <input ref={fileInput} type="file" accept="image/*" hidden onChange={pickImage} />
      {error && <p className="error">{error}</p>}
      <div className="row between">
        <button type="button" onClick={() => fileInput.current.click()}>📷 Photo</button>
        <button className="primary" disabled={busy || (!text.trim() && !image)}>
          {busy ? 'Posting…' : 'Post'}
        </button>
      </div>
    </form>
  );
}