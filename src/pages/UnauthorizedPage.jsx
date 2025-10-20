import React from 'react';
import { Shield, Lock, Home, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UnauthorizedPage() {
  const navigation = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Main Icon */}
        <div className="relative mb-8">
          <div className="mx-auto w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <Shield className="w-12 h-12 text-red-500" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
            <Lock className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-6xl font-bold text-red-500 mb-4">401</h1>
        
        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Access Denied
        </h2>
        
        {/* Description */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          You don't have permission to access this resource. Please contact your administrator or sign in with appropriate credentials.
        </p>
        
        {/* Action Buttons */}
        <div className="space-y-3">
          
          <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            onClick={() => navigation('/home')}>
            <Home className="w-4 h-4" />
            Return Home
          </button>
        </div>
        
        {/* Additional Info */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Error Code: UNAUTHORIZED_ACCESS
          </p>
          <p className="text-xs text-gray-400 mt-1">
            If you believe this is an error, please contact support
          </p>
        </div>
      </div>
    </div>
  );
}