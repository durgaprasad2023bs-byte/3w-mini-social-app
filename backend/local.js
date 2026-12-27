const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  const db = await MongoMemoryServer.create();
  process.env.MONGO_URI = db.getUri('social');
  process.env.JWT_SECRET = 'local_test_secret_123';
  require('./server.js');
})();