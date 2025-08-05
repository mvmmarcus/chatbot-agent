export enum HttpStatus {
  // Successful responses
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,

  // Client error responses
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  METHOD_NOT_ALLOWED = 405,

  // Server error responses
  INTERNAL_SERVER_ERROR = 500,
}

export enum HttpMessages {
  UNAUTHORIZED = "User must be logged in to send a message!",
  INTERNAL_SERVER_ERROR = "Internal server error!",
}
