const express = require('express');
const Post = require('../models/Post');
const auth = require('../middleware/auth');

const router = express.Router();

// feed - andari posts, 10 at a time
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const posts = await Post.find().sort({ createdAt: -1 }).skip((page - 1) * 10).limit(10);
    const total = await Post.countDocuments();
    res.json({ posts, hasMore: page * 10 < total });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// create post
router.post('/', auth, async (req, res) => {
  try {
    const { text, image } = req.body;
    if (!text && !image) {
      return res.status(400).json({ message: 'Add text or image' });
    }
    const post = await Post.create({ userId: req.user.id, username: req.user.username, text, image });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// like / unlike
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const index = post.likedBy.findIndex((id) => id.toString() === req.user.id);
    if (index === -1) {
      post.likedBy.push(req.user.id);
      post.likes.push(req.user.username);
    } else {
      post.likedBy.splice(index, 1);
      post.likes.splice(index, 1);
    }
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// comment
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Comment is empty' });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.comments.push({ userId: req.user.id, username: req.user.username, text });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;