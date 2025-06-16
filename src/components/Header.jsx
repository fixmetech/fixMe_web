import React, { useState } from 'react';
import { Menu, X, Search, Phone, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-blue-600 text-white p-2 rounded-lg mr-3">
              <span className="font-bold text-xl">Fix</span>
            </div>
            <span className="font-bold text-2xl text-gray-800">FixMe</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Services</a>
            <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">How It Works</a>
            <a href="#coverage" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Coverage</a>
            <a href="#reviews" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Reviews</a>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center bg-gray-100 rounded-lg px-4 py-2 max-w-sm">
            <Search className="h-5 w-5 text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none text-gray-700 w-full"
            />
          </div>

          {/* Emergency Contact */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center text-red-600">
              <Phone className="h-5 w-5 mr-1" />
              <span className="font-semibold">24/7: (555) 911-HELP</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center bg-gray-100 rounded-lg px-4 py-2">
                <Search className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent outline-none text-gray-700 w-full"
                />
              </div>
              <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium py-2">Services</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 font-medium py-2">How It Works</a>
              <a href="#coverage" className="text-gray-700 hover:text-blue-600 font-medium py-2">Coverage</a>
              <a href="#reviews" className="text-gray-700 hover:text-blue-600 font-medium py-2">Reviews</a>
              <div className="flex items-center text-red-600 py-2">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-semibold">24/7: (555) 911-HELP</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;