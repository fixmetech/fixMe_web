import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { auth } from '../config/firebase';
import { 
  loginUser, 
  logoutUser, 
  registerUser, 
  resetPassword, 
  setUser, 
  clearAuth,
  clearError,
  clearPasswordResetStatus 
} from '../store/slices/authSlice';
import { onAuthStateChanged } from '@firebase/auth';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { 
    user, 
    isAuthenticated, 
    loading, 
    error, 
    rememberMe, 
    passwordResetStatus 
  } = useSelector((state) => state.auth);

  // Listen for authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const userData = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          emailVerified: firebaseUser.emailVerified,
        };
        dispatch(setUser(userData));
      } else {
        dispatch(clearAuth());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  const login = async (credentials) => {
    try {
      const result = await dispatch(loginUser(credentials));
      return { success: !result.error, error: result.error, user: result.payload };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const register = async (userData) => {
    try {
      const result = await dispatch(registerUser(userData));
      return { success: !result.error, error: result.error, user: result.payload };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await dispatch(logoutUser());
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const sendPasswordReset = async (email) => {
    try {
      const result = await dispatch(resetPassword(email));
      return { success: !result.error, error: result.error };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  const clearPasswordReset = () => {
    dispatch(clearPasswordResetStatus());
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    rememberMe,
    passwordResetStatus,
    login,
    register,
    logout,
    sendPasswordReset,
    clearAuthError,
    clearPasswordReset,
  };
};

export default useAuth;