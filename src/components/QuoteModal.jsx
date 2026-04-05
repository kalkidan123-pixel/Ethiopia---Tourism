import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QuoteModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    destination: '',
    travelDate: '',
    travelers: '1',
    message: ''
  });
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    const fd = new FormData();
    fd.append('access_key', 'YOUR_ACCESS_KEY_HERE'); // 🔑 REPLACE THIS
    fd.append('subject', `Quote Request: ${formData.destination}`);
    Object.keys(formData).forEach(key => fd.append(key, formData[key]));

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: fd
      });
      if (res.ok) {
        setStatus('success');
        setTimeout(() => {
          setStatus('idle');
          onClose();
          setFormData({ name: '', email: '', destination: '', travelDate: '', travelers: '1', message: '' });
        }, 2500);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden max-h-[90vh] overflow-y-auto"
        >
          <div className="p-6 bg-gradient-to-r from-amber-500 to-orange-600 text-white flex justify-between items-center sticky top-0 z-10">
            <h2 className="text-2xl font-bold">Request a Quote</h2>
            <button onClick={onClose} className="text-white/80 hover:text-white text-3xl font-light leading-none">&times;</button>
          </div>

          <div className="p-6">
            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Request Sent!</h3>
                <p className="text-gray-600">We'll email your personalized itinerary within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" placeholder="john@example.com" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
                  <select name="destination" value={formData.destination} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none bg-white">
                    <option value="">Select a destination</option>
                    <option value="Lalibela">Lalibela (Rock Churches)</option>
                    <option value="Simien Mountains">Simien Mountains (Trekking)</option>
                    <option value="Gondar">Gondar (Castles)</option>
                    <option value="Danakil">Danakil Depression (Adventure)</option>
                    <option value="Omo Valley">Omo Valley (Culture)</option>
                    <option value="Custom">Custom Itinerary</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Travel Date</label>
                    <input type="date" name="travelDate" value={formData.travelDate} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Travelers</label>
                    <input type="number" name="travelers" min="1" value={formData.travelers} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests (Optional)</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows="3" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none resize-none" placeholder="Dietary needs, accessibility, specific interests..."></textarea>
                </div>

                {status === 'error' && <p className="text-red-500 text-sm text-center font-medium">Failed to send. Please check your connection.</p>}

                <button type="submit" disabled={status === 'submitting'} className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed">
                  {status === 'submitting' ? 'Sending Request...' : 'Get My Free Quote'}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuoteModal;