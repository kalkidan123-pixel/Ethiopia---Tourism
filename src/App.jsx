import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

// ================= NAVBAR =================
const Navbar = ({ user, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-white hover:text-amber-400 transition">🇪 EthioTravel</Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-white hover:text-amber-300 font-medium transition">Home</Link>
            <a href="#destinations" className="text-white hover:text-amber-300 font-medium transition">Destinations</a>
            {user ? (
              <>
                <Link to="/dashboard" className="text-white hover:text-amber-300 font-medium transition">Dashboard</Link>
                <button onClick={onLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition font-semibold">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-white hover:text-amber-300 font-medium transition">Sign In</Link>
                <Link to="/register" className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-full transition font-semibold shadow-lg">Sign Up</Link>
              </>
            )}
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden py-4 border-t border-white/10 bg-black/60 backdrop-blur-md">
            <div className="flex flex-col gap-3 px-4">
              <Link to="/" className="text-white hover:text-amber-300 py-2 transition" onClick={() => setMenuOpen(false)}>Home</Link>
              <a href="#destinations" className="text-white hover:text-amber-300 py-2 transition" onClick={() => setMenuOpen(false)}>Destinations</a>
              {user ? (
                <>
                  <Link to="/dashboard" className="text-white hover:text-amber-300 py-2 transition" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                  <button onClick={() => { onLogout(); setMenuOpen(false); }} className="bg-red-500 text-white py-2 rounded-lg text-left">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-white hover:text-amber-300 py-2 transition" onClick={() => setMenuOpen(false)}>Sign In</Link>
                  <Link to="/register" className="bg-amber-500 text-white py-2 rounded-lg text-center" onClick={() => setMenuOpen(false)}>Sign Up</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// ================= LANDING PAGE =================
const LandingPage = () => (
  <div className="min-h-screen bg-white pt-16">
    {/* Hero Section */}
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: `url('/images/hero-bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      </div>

      <div className="relative z-10 px-4 max-w-5xl mx-auto text-center text-white">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-block px-4 py-2 mb-6 text-sm font-semibold text-amber-400 uppercase bg-white/10 backdrop-blur-md rounded-full border border-white/20">🇪🇹 The Cradle of Humanity</span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-2xl font-serif">Discover Ethiopia</h1>
          <p className="text-base sm:text-lg md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto">Land of Origins, Culture, and Beauty</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full shadow-xl hover:scale-105 transition-all">Get Started</Link>
            <Link to="/login" className="px-8 py-4 bg-white/20 backdrop-blur-md border-2 border-white text-white font-bold rounded-full hover:bg-white/30 transition-all">Sign In</Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Destinations Section */}
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 font-serif">Top Destinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Lalibela', desc: 'Rock-hewn churches carved from solid rock.', img: '/images/lalibela.jpg', color: 'from-amber-400 to-orange-500' },
            { name: 'Gondar', desc: 'Medieval castles and royal heritage.', img: '/images/gondar.jpg', color: 'from-blue-400 to-indigo-600' },
            { name: 'Simien Mountains', desc: 'Dramatic peaks and endemic wildlife.', img: '/images/simien-mountains.jpg', color: 'from-green-400 to-emerald-600' }
          ].map((dest, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all">
              <div className="h-64 overflow-hidden bg-gray-200">
                <img src={dest.img} alt={dest.name} className="w-full h-full object-cover hover:scale-110 transition-transform" onError={(e) => { e.target.parentElement.classList.add('bg-gradient-to-br', dest.color); e.target.style.display = 'none'; }} />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{dest.name}</h3>
                <p className="text-gray-600 mb-4">{dest.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p>&copy; {new Date().getFullYear()} EthioTravel. All rights reserved.</p>
      </div>
    </footer>
  </div>
);

// ================= LOGIN PAGE =================
const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({ usernameOrEmail: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    console.log('📤 Sending login request:', formData);

    try {
      const res = await axios.post(`${API_URL}/login`, formData, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });

      console.log('✅ Login response:', res.data);

      if (res.data.success && res.data.user) {
        onLogin(res.data.user);
        navigate('/dashboard');
      } else {
        setError(res.data.message || 'Login failed');
      }
    } catch (err) {
      console.error('❌ Login error:', err);
      if (err.code === 'ECONNREFUSED') {
        setError('Cannot connect to server. Make sure backend is running on port 5000.');
      } else if (err.response) {
        setError(err.response.data?.message || 'Invalid credentials');
      } else {
        setError('Network error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 pt-24">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Welcome Back</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username, Email, or Phone</label>
            <input 
              type="text" 
              value={formData.usernameOrEmail} 
              onChange={(e) => setFormData({...formData, usernameOrEmail: e.target.value})} 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" 
              placeholder="Enter username or email" 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              value={formData.password} 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" 
              placeholder="Enter your password" 
              required 
            />
          </div>
          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account? <Link to="/register" className="text-amber-600 font-semibold hover:underline">Sign up</Link>
        </p>

        {/* Test Button - Remove after testing */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-800 mb-2">Test credentials (dev mode):</p>
          <p className="text-xs text-blue-600">Any email + password (6+ chars)</p>
        </div>
      </div>
    </div>
  );
};

// ================= REGISTER PAGE =================
const RegisterPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/register`, formData);
      
      if (res.data.success && res.data.user) {
        onLogin(res.data.user);
        navigate('/dashboard');
      } else {
        setError(res.data.message || 'Registration failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 pt-24">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Create Account</h2>
        {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input type="text" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Choose username" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" placeholder="you@example.com" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Min 6 characters" required minLength="6" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50">
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

// ================= DASHBOARD PAGE =================
const DashboardPage = ({ user, onLogout }) => (
  <div className="min-h-screen bg-gray-50 pt-20">
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-amber-600">🇪🇹 EthioTravel</h1>
        <button onClick={onLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">Logout</button>
      </div>
    </nav>
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Welcome, {user?.username || 'Traveler'}! 👋</h2>
        <p className="text-gray-700"><strong>Email:</strong> {user?.email}</p>
        <p className="text-gray-700 mt-2"><strong>Status:</strong> <span className="text-green-600 font-semibold">✅ Active</span></p>
      </div>
    </div>
  </div>
);

// ================= MAIN APP =================
function App() {
  const [user, setUser] = useState(null);
  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => setUser(null);

  return (
    <Router>
      <div className="min-h-screen">
        <Navbar user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={<RegisterPage onLogin={handleLogin} />} />
          <Route path="/dashboard" element={user ? <DashboardPage user={user} onLogout={handleLogout} /> : <LoginPage onLogin={handleLogin} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;