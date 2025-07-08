import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `font-medium transition-colors ${
      isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
    }`;

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-blue-600 text-white p-2 rounded-lg mr-3">
              <span className="font-bold text-xl">Fix</span>
            </div>
            <span className="font-bold text-2xl text-gray-800">Me</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink to="/home" className={linkClasses}>Home</NavLink>
            <NavLink to="/about" className={linkClasses}>About Us</NavLink>
            <NavLink to="/contact" className={linkClasses}>Contact Us</NavLink>
          </nav>

          {/* Right Side Buttons */}
          <div className="hidden md:flex items-center space-x-2">
            <Link to="/login">
              <button className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-lg font-medium transition">
                Login
              </button>
            </Link>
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
              <NavLink to="/home" className={linkClasses}>Home</NavLink>
              <NavLink to="/about" className={linkClasses}>About Us</NavLink>
              <NavLink to="/contact" className={linkClasses}>Contact Us</NavLink>
              <Link to="/login" className="text-blue-700 hover:underline font-medium">Login</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
