// Response handler utility
class ResponseHandler {
  // Success responses
  static sendSuccess(res, data = null, message = 'Success', statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      message,
      data
    });
  }

  // Error responses
  static sendError(res, message = 'Internal Server Error', statusCode = 500) {
    return res.status(statusCode).json({
      success: false,
      message
    });
  }

  // Validation error
  static sendValidationError(res, message = 'Validation failed') {
    return res.status(400).json({
      success: false,
      message
    });
  }

  // Unauthorized
  static sendUnauthorized(res, message = 'Unauthorized access') {
    return res.status(401).json({
      success: false,
      message
    });
  }

  // Forbidden
  static sendForbidden(res, message = 'Access forbidden') {
    return res.status(403).json({
      success: false,
      message
    });
  }

  // Not found
  static sendNotFound(res, message = 'Resource not found') {
    return res.status(404).json({
      success: false,
      message
    });
  }

  // Conflict (duplicate resource)
  static sendConflict(res, message = 'Resource already exists') {
    return res.status(409).json({
      success: false,
      message
    });
  }

  // Created (for POST requests)
  static sendCreated(res, data = null, message = 'Resource created successfully') {
    return res.status(201).json({
      success: true,
      message,
      data
    });
  }

  // Updated (for PUT requests)
  static sendUpdated(res, data = null, message = 'Resource updated successfully') {
    return res.status(200).json({
      success: true,
      message,
      data
    });
  }

  // Deleted (for DELETE requests)
  static sendDeleted(res, message = 'Resource deleted successfully') {
    return res.status(200).json({
      success: true,
      message
    });
  }

  // Server error with logging
  static throwError(res, error, message = 'Internal Server Error') {
    console.error('Server Error:', error);
    return res.status(500).json({
      success: false,
      message
    });
  }
}

module.exports = ResponseHandler;
