const { validationResult } = require('express-validator');
const createError = require('http-errors');

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(createError(400, errors.array().map(e => e.msg).join(', ')));
  }
  next();
};

module.exports = validateRequest;
