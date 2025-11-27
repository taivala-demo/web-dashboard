/**
 * Custom error class for authentication errors in the frontend.
 */
export class AuthError extends Error {
  public readonly code: string;

  constructor(message: string, code: string) {
    super(message);
    this.name = 'AuthError';
    this.code = code;
  }
}

/**
 * Custom error class for API errors.
 */
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  constructor(message: string, statusCode: number, code: string) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

/**
 * Error boundary error handler.
 */
export function handleError(error: Error): void {
  console.error('Application error:', error);

  if (error instanceof AuthError) {
    // Handle auth errors - maybe redirect to login
    if (error.code === 'SESSION_EXPIRED') {
      window.location.href = '/login?expired=true';
    }
  }
}
