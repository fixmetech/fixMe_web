import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { auth, db } from '../config/firebase';
import { 
  loginUser, 
  logoutUser, 
  registerUser, 
  resetPassword, 
  setUser, 
  clearAuth,
  clearError,
  clearPasswordResetStatus,
  updateUserPassword  
} from '../store/slices/authSlice';
import { onAuthStateChanged } from '@firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { getAuthErrorMessage } from '../utils/authErrors';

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

  const [fullUser, setFullUser] = useState(null);
  const [userInfoLoading, setUserInfoLoading] = useState(true);

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const baseUser = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          emailVerified: firebaseUser.emailVerified,
        };

        dispatch(setUser(baseUser));

        // Get extra user data (e.g. role) from Firestore
        try {
          const docRef = doc(db, 'users', firebaseUser.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const firestoreData = docSnap.data();
            setFullUser({ ...baseUser, ...firestoreData });
          } else {
            setFullUser(baseUser); // fallback if no extra data
          }
        } catch (error) {
          console.error('Error fetching user data from Firestore:', error);
          setFullUser(baseUser); // fallback
        } finally {
          setUserInfoLoading(false);
        }
      } else {
        dispatch(clearAuth());
        setFullUser(null);
        setUserInfoLoading(false);
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  // Auth actions
  const login = async (credentials) => {
    try {
      const result = await dispatch(loginUser(credentials));
      
      // Check if the action was rejected using Redux Toolkit pattern
      if (loginUser.rejected.match(result)) {
        // Get user-friendly error message
        const errorCode = result.payload?.code || 'auth/unknown-error';
        const friendlyMessage = getAuthErrorMessage(errorCode);
        
        return { 
          success: false, 
          error: friendlyMessage,
          errorCode: errorCode
        };
      }
      
      // Check if the action was fulfilled
      if (loginUser.fulfilled.match(result)) {
        return { 
          success: true, 
          error: null, 
          user: result.payload 
        };
      }
      
      // Fallback for any other case
      return { 
        success: false, 
        error: 'An unexpected error occurred',
        errorCode: 'auth/unknown-error'
      };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: getAuthErrorMessage(error.code || 'auth/unknown-error'),
        errorCode: error.code
      };
    }
  };

  const register = async (userData) => {
    try {
      const result = await dispatch(registerUser(userData));
      
      // Check if the action was rejected using Redux Toolkit pattern
      if (registerUser.rejected.match(result)) {
        const errorCode = result.payload?.code || 'auth/unknown-error';
        const friendlyMessage = getAuthErrorMessage(errorCode);
        
        return { 
          success: false, 
          error: friendlyMessage,
          errorCode: errorCode
        };
      }
      
      // Check if the action was fulfilled
      if (registerUser.fulfilled.match(result)) {
        return { 
          success: true, 
          error: null, 
          user: result.payload 
        };
      }
      
      // Fallback for any other case
      return { 
        success: false, 
        error: 'An unexpected error occurred',
        errorCode: 'auth/unknown-error'
      };
    } catch (error) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        error: getAuthErrorMessage(error.code || 'auth/unknown-error'),
        errorCode: error.code
      };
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
      
      // Check if the action was rejected using Redux Toolkit pattern
      if (resetPassword.rejected.match(result)) {
        const errorCode = result.payload?.code || 'auth/unknown-error';
        const friendlyMessage = getAuthErrorMessage(errorCode);
        
        return { 
          success: false, 
          error: friendlyMessage,
          errorCode: errorCode
        };
      }
      
      // Check if the action was fulfilled
      if (resetPassword.fulfilled.match(result)) {
        return { 
          success: true, 
          error: null 
        };
      }
      
      // Fallback for any other case
      return { 
        success: false, 
        error: 'An unexpected error occurred',
        errorCode: 'auth/unknown-error'
      };
    } catch (error) {
      console.error('Password reset error:', error);
      return { 
        success: false, 
        error: getAuthErrorMessage(error.code || 'auth/unknown-error'),
        errorCode: error.code
      };
    }
  };

  const changePassword = async ({ currentPassword, newPassword }) => {
    try {
      const result = await dispatch(updateUserPassword({ currentPassword, newPassword }));
  
      // Handle rejected case
      if (updateUserPassword.rejected.match(result)) {
        const errorCode = result.payload?.code || 'auth/unknown-error';
        const friendlyMessage = getAuthErrorMessage(errorCode);
        return { success: false, error: friendlyMessage, errorCode };
      }
  
      // Handle fulfilled case
      if (updateUserPassword.fulfilled.match(result)) 
      {
        return { success: true, message: "Password updated successfully" };
      }
  
      // Fallback
      return { success: false, error: "An unexpected error occurred" };
    } 
    catch (error) 
    {
      console.error("Change password error:", error);
      return { 
        success: false, 
        error: getAuthErrorMessage(error.code || 'auth/unknown-error'),
        errorCode: error.code 
      };
    }
  };
  

  const clearAuthError = () => {
    dispatch(clearError());
  };

  const clearPasswordReset = () => {
    dispatch(clearPasswordResetStatus());
  };

  return {
    user: fullUser,
    isAuthenticated,
    loading: loading || userInfoLoading,
    error,
    rememberMe,
    passwordResetStatus,
    login,
    register,
    logout,
    sendPasswordReset,
    clearAuthError,
    clearPasswordReset,
    changePassword,
  };
};

export default useAuth;
