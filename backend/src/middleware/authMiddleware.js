const createError = require('http-errors');
const { verifyToken } = require('../utils/jwt');

const authenticateJWT = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) throw createError(401, 'Authorization token missing');

    const token = authHeader.split(' ')[1];
    const user = verifyToken(token);
    if (!user) throw createError(401, 'Invalid token');

    req.user = user; // { id, email }
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authenticateJWT;
