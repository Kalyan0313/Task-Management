const jwt = require('jsonwebtoken');
const ResponseHandler = require('../utils/responseHandler');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const authenticateToken = (req, res, next) => {
  const token = req.headers['x-access-token'];

  if (!token) {
    return ResponseHandler.sendUnauthorized(res, 'Access token required');
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return ResponseHandler.sendForbidden(res, 'Invalid token');
    }
    req.user = user;
    next();
  });
};

module.exports = authenticateToken;
