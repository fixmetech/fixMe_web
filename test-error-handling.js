// Simple test to verify error handling structure
import { getAuthErrorMessage } from './src/utils/authErrors.js';

// Test various Firebase error codes
const testErrors = [
  'auth/user-not-found',
  'auth/wrong-password', 
  'auth/invalid-email',
  'auth/too-many-requests',
  'auth/network-request-failed',
  'auth/unknown-error'
];

console.log('Testing error message mapping:');
testErrors.forEach(errorCode => {
  const message = getAuthErrorMessage(errorCode);
  console.log(`${errorCode} -> ${message}`);
});

// Test Redux Toolkit action structure simulation
const simulateRejectedAction = {
  type: 'auth/loginUser/rejected',
  payload: {
    code: 'auth/wrong-password',
    message: 'Firebase: Error (auth/wrong-password).'
  }
};

console.log('\nSimulated rejected action payload:', simulateRejectedAction.payload);
console.log('Error code from payload:', simulateRejectedAction.payload?.code);
console.log('Mapped message:', getAuthErrorMessage(simulateRejectedAction.payload?.code));
