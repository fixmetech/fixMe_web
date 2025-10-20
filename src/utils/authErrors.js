/**
 * Utility functions for handling Firebase authentication errors
 */

/**
 * Maps Firebase error codes to user-friendly error messages
 * @param {string} errorCode - Firebase error code
 * @returns {string} User-friendly error message
 */
export const getAuthErrorMessage = (errorCode) => {
  const errorMessages = {
    // Login errors
    'auth/user-not-found': 'No account found with this email address. Please check your email or create a new account.',
    'auth/wrong-password': 'Incorrect password. Please check your password and try again.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/user-disabled': 'This account has been disabled. Please contact support for assistance.',
    'auth/too-many-requests': 'Too many unsuccessful login attempts. Please try again later or reset your password.',
    'auth/network-request-failed': 'Network error. Please check your internet connection and try again.',
    'auth/invalid-credential': 'Invalid email or password. Please check your credentials and try again.',
    'auth/operation-not-allowed': 'Email/password sign-in is not enabled. Please contact support.',
    
    // Registration errors
    'auth/email-already-in-use': 'An account with this email already exists. Please sign in instead.',
    'auth/weak-password': 'Password should be at least 6 characters long.',
    'auth/invalid-password': 'Password is invalid. Please enter a valid password.',
    
    // Password reset errors
    'auth/expired-action-code': 'The password reset link has expired. Please request a new one.',
    'auth/invalid-action-code': 'The password reset link is invalid. Please request a new one.',
    'auth/user-not-found': 'No account found with this email address.',
    
    // General errors
    'auth/requires-recent-login': 'This operation requires recent authentication. Please sign in again.',
    'auth/timeout': 'The operation timed out. Please try again.',
    'auth/cancelled-popup-request': 'Authentication was cancelled.',
    'auth/popup-blocked': 'Authentication popup was blocked. Please allow popups for this site.',
    
    // Custom errors
    'auth/no-role': 'Your account does not have the necessary permissions to access this application. Please contact an administrator.',
    'auth/invalid-role': 'Your account role is not recognized. Please contact support.',
  };

  return errorMessages[errorCode] || 'An unexpected error occurred. Please try again.';
};

/**
 * Determines the error type for styling purposes
 * @param {string} errorCode - Firebase error code
 * @returns {string} Error type ('error', 'warning', 'info')
 */
export const getErrorType = (errorCode) => {
  const warningCodes = [
    'auth/too-many-requests',
    'auth/network-request-failed',
    'auth/timeout'
  ];
  
  const infoCodes = [
    'auth/email-already-in-use',
    'auth/requires-recent-login'
  ];
  
  if (warningCodes.includes(errorCode)) return 'warning';
  if (infoCodes.includes(errorCode)) return 'info';
  return 'error';
};

/**
 * Validates email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if email is valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates password strength
 * @param {string} password - Password to validate
 * @returns {object} Validation result with isValid and message
 */
export const validatePassword = (password) => {
  const minLength = 6;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  
  if (password.length < minLength) {
    return {
      isValid: false,
      message: `Password must be at least ${minLength} characters long.`
    };
  }
  
  if (!hasLowerCase || !hasNumbers) {
    return {
      isValid: false,
      message: 'Password must contain at least one letter and one number.'
    };
  }
  
  return {
    isValid: true,
    message: 'Password is strong.'
  };
};
