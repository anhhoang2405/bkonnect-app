const { STATUS_CODES } = require('node:http');
const ApiError = require('../utils/apiError');
const apiResponse = require('../utils/apiResponse');

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json(apiResponse(false, 'Invalid JSON body'));
  }

  const status = error.statusCode ?? error.status;
  const statusCode = Number.isInteger(status) && status >= 400 && status < 600
    ? status
    : 500;
  const message = error instanceof ApiError && statusCode < 500
    ? error.message
    : STATUS_CODES[statusCode] ?? 'Request failed';

  return res.status(statusCode).json(apiResponse(false, message));
}

module.exports = errorHandler;
