import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-amber-600">🇪🇹 EthioTravel</h1>
          <button 
            onClick={handleLogout} 
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Welcome, {user?.username || 'Traveler'}! 👋
          </h2>
          
          <div className="space-y-4 text-gray-700">
            <p><strong>Email:</strong> {user?.email || 'demo@example.com'}</p>
            <p><strong>Account Status:</strong> <span className="text-green-600">✅ Active</span></p>
            <p><strong>Member Since:</strong> {new Date().toLocaleDateString()}</p>
          </div>
          
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-amber-50 rounded-xl border border-amber-200">
              <h3 className="font-semibold text-amber-900 mb-2">📋 My Trips</h3>
              <p className="text-amber-800 text-sm">Plan and manage your Ethiopian adventures</p>
            </div>
            <div className="p-6 bg-green-50 rounded-xl border border-green-200">
              <h3 className="font-semibold text-green-900 mb-2">💬 Messages</h3>
              <p className="text-green-800 text-sm">Chat with local guides and support</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-2">⚙️ Settings</h3>
              <p className="text-blue-800 text-sm">Update profile and preferences</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gray-50 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-3">🎯 Quick Actions</h3>
            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition text-sm">
                Browse Destinations
              </button>
              <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition text-sm">
                Request a Quote
              </button>
              <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition text-sm">
                View Travel Guides
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;