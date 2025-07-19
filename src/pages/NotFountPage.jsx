import React from 'react';
import Lottie from 'lottie-react';
import { Home, ArrowLeft, Search } from 'lucide-react';
import oopsAnimation from '../assets/animations/404.json';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigation = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-lg w-full text-center">
        {/* Lottie Animation */}
        <div className="w-72 sm:w-96 mx-auto mb-8">
          <Lottie 
            animationData={oopsAnimation} 
            loop={true}
            className="drop-shadow-lg"
          />
        </div>
        
        
        {/* Title and Description */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Oops! Page Not Found
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto">
            The page you're looking for seems to have wandered off into the digital void. Don't worry, it happens to the best of us!
          </p>
        </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  
                  <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                    onClick={() => navigation('/home')}>
                    <Home className="w-4 h-4" />
                    Return Home
                  </button>
                </div>
 
        {/* Search Suggestion */}
        <div className="mt-12 pt-1 border-t border-gray-200">
        </div>
        
        {/* Footer */}
        <div className="mt-8">
          <p className="text-xs text-gray-400">
            Error Code: 404 | Page Not Found
          </p>
        </div>
      </div>
    </div>
  );
}