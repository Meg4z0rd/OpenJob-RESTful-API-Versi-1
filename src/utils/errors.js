class ClientError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = 'ClientError';
    this.statusCode = statusCode;
  }
}

class NotFoundError extends ClientError {
  constructor(message = 'Resource not found') {
    super(message, 404);
    this.name = 'NotFoundError';
  }
}

class AuthenticationError extends ClientError {
  constructor(message = 'Authentication failed') {
    super(message, 401);
    this.name = 'AuthenticationError';
  }
}

class AuthorizationError extends ClientError {
  constructor(message = 'You are not authorized') {
    super(message, 403);
    this.name = 'AuthorizationError';
  }
}

class InvariantError extends ClientError {
  constructor(message = 'Invalid request') {
    super(message, 400);
    this.name = 'InvariantError';
  }
}

module.exports = {
  ClientError,
  NotFoundError,
  AuthenticationError,
  AuthorizationError,
  InvariantError,
};
