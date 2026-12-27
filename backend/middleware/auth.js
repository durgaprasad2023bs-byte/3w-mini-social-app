const jwt = require('jsonwebtoken');

// login ayyada leda check chesthundi
const auth = (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ message: 'Please login again' });
  }
};

module.exports = auth;