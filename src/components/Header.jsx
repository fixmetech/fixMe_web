import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import LogoutButton from "./auth/LogoutButton";

const Header = () => {
  const { isAuthenticated, user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `font-medium transition-colors ${
      isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
    }`;

  return (
    <header className="bg-gray-100/70 backdrop-blur-md shadow-md sticky top-0 z-50 border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-blue-600 text-white px-2 py-1 rounded-lg mr-2">
              <span className="font-bold text-lg">Fix</span>
            </div>
            <span className="font-bold text-xl text-gray-800">Me</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink to="/home" className={linkClasses}>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClasses}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={linkClasses}>
              Contact Us
            </NavLink>
          </nav>

          {/* Right Side Buttons */}
          <div className="hidden md:flex items-center space-x-2">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">
                  Welcome,{" "}
                  {user?.displayName || user?.email?.split("@")[0] || "User"}
                </span>
                <LogoutButton variant="button" />
              </div>
            ) : (
              <div className="flex items-center">
                <Link to="/login">
                  <button className="bg-blue-600 text-white hover:bg-blue-700 px-3 py-1.5 rounded-lg font-medium transition">
                    Login
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-200"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-2 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              <NavLink to="/home" className={linkClasses}>
                Home
              </NavLink>
              <NavLink to="/about" className={linkClasses}>
                About Us
              </NavLink>
              <NavLink to="/contact" className={linkClasses}>
                Contact Us
              </NavLink>
              {isAuthenticated ? (
                <div className="pt-2 border-t border-gray-200">
                  <span className="text-sm text-gray-700 block mb-2">
                    {user?.displayName || user?.email?.split("@")[0] || "User"}
                  </span>
                  <LogoutButton
                    variant="menu-item"
                    className="w-full justify-start"
                  />
                </div>
              ) : (
                <div className="pt-2 border-t border-gray-200 space-y-2">
                  <Link
                    to="/login"
                    className="text-blue-700 hover:underline font-medium block"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-blue-700 hover:underline font-medium block"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
