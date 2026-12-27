const mongoose = require('mongoose');

// post details
const postSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    username: { type: String, required: true },
    text: { type: String, default: '' },
    image: { type: String, default: '' },
    likes: [String], // like chesina usernames
    likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        username: String,
        text: String,
      },
    ],
  },
  { timestamps: true } // post time kosam
);

module.exports = mongoose.model('Post', postSchema);