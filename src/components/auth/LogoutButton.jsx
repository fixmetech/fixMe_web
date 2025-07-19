import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { LogOut, AlertCircle } from 'lucide-react';
import LoadingSpinner from '../ui/LoadingSpinner';

const LogoutButton = ({ 
  variant = 'button', // 'button' | 'menu-item' | 'icon'
  className = '',
  showIcon = true,
  showText = true,
  confirmLogout = false
}) => {
  const { logout, loading } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Handle logout with optional confirmation
  const handleLogout = async () => {
    if (confirmLogout && !showConfirm) {
      setShowConfirm(true);
      return;
    }

    setIsLoggingOut(true);
    setShowConfirm(false);

    try {
      const result = await logout();
      if (result.success) {
        // Logout successful - user will be redirected by auth state change
        console.log('Logout successful');
      } else {
        console.error('Logout failed:', result.error);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Cancel logout confirmation
  const handleCancel = () => {
    setShowConfirm(false);
  };

  // Base button classes
  const getButtonClasses = () => {
    const baseClasses = 'transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
    
    switch (variant) {
      case 'menu-item':
        return `${baseClasses} flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 ${className}`;
      case 'icon':
        return `${baseClasses} p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-gray-100 ${className}`;
      default:
        return `${baseClasses} bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center ${className}`;
    }
  };

  // Confirmation dialog
  if (showConfirm) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex items-center mb-4">
            <AlertCircle className="h-6 w-6 text-red-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">Confirm Logout</h3>
          </div>
          <p className="text-gray-600 mb-6">
            Are you sure you want to sign out? You'll need to sign in again to access your account.
          </p>
          <div className="flex space-x-3">
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center"
            >
              {isLoggingOut ? (
                <>
                  <LoadingSpinner size="small" color="white" />
                  <span className="ml-2">Signing out...</span>
                </>
              ) : (
                'Sign Out'
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={handleLogout}
      disabled={isLoggingOut || loading}
      className={getButtonClasses()}
      title="Sign Out"
    >
      {isLoggingOut ? (
        <>
          <LoadingSpinner size="small" color={variant === 'button' ? 'white' : 'red'} />
          {showText && <span className={showIcon ? 'ml-2' : ''}>Signing out...</span>}
        </>
      ) : (
        <>
          {showIcon && <LogOut className={`h-4 w-4 ${showText ? 'mr-2' : ''}`} />}
          {showText && 'Sign Out'}
        </>
      )}
    </button>
  );
};

export default LogoutButton;