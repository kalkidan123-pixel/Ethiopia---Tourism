import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ openQuote }) => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white hover:text-amber-300 transition">
          🇪🇹 EthioTravel
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-white hover:text-amber-300 font-medium transition">Home</Link>
          <a href="#destinations" className="text-white hover:text-amber-300 font-medium transition">Destinations</a>
          <a href="#map" className="text-white hover:text-amber-300 font-medium transition">Map</a>
          
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-white hover:text-amber-300 font-medium transition">
                Dashboard
              </Link>
              <button 
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition text-sm font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-white hover:text-amber-300 font-medium transition">
                Sign In
              </Link>
              <Link to="/register" className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-full transition font-medium">
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-gray-900/95 backdrop-blur-sm py-4 shadow-xl">
          <Link to="/" className="block px-6 py-3 text-white hover:bg-amber-500" onClick={() => setIsOpen(false)}>Home</Link>
          <a href="#destinations" className="block px-6 py-3 text-white hover:bg-amber-500" onClick={() => setIsOpen(false)}>Destinations</a>
          <a href="#map" className="block px-6 py-3 text-white hover:bg-amber-500" onClick={() => setIsOpen(false)}>Map</a>
          
          {user ? (
            <>
              <Link to="/dashboard" className="block px-6 py-3 text-white hover:bg-amber-500" onClick={() => setIsOpen(false)}>Dashboard</Link>
              <button onClick={handleLogout} className="w-full text-left px-6 py-3 text-red-400 font-semibold hover:bg-gray-800">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block px-6 py-3 text-white hover:bg-amber-500" onClick={() => setIsOpen(false)}>Sign In</Link>
              <Link to="/register" className="block px-6 py-3 text-amber-400 font-semibold hover:bg-gray-800" onClick={() => setIsOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;