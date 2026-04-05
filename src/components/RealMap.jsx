import React from 'react';

// Simple placeholder map component (no external dependencies)
const RealMap = () => {
  const destinations = [
    { name: "Lalibela", lat: 12.03, lng: 39.03, desc: "Rock-hewn churches" },
    { name: "Gondar", lat: 12.6, lng: 37.47, desc: "Royal castles" },
    { name: "Simien Mountains", lat: 13.2, lng: 38.0, desc: "Dramatic peaks" },
    { name: "Danakil", lat: 14.25, lng: 40.3, desc: "Lava lakes" }
  ];

  return (
    <section id="map" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">Explore Ethiopia</h2>
        <p className="text-center text-gray-600 mb-12">Discover our top destinations across the country.</p>
        
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
          {/* Placeholder map - replace with Leaflet/Google Maps later */}
          <div className="relative w-full h-80 md:h-96 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <svg viewBox="0 0 200 150" className="w-full h-full">
                <path d="M 40 60 Q 50 40 70 45 Q 90 30 110 40 Q 130 35 150 50 Q 170 60 160 85 Q 150 110 130 120 Q 100 130 80 115 Q 60 105 50 90 Q 40 75 40 60 Z" 
                      fill="none" stroke="#f59e0b" strokeWidth="2" />
              </svg>
            </div>
            
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-4">🗺️</div>
              <p className="text-gray-700 font-medium">Interactive map coming soon!</p>
              <p className="text-sm text-gray-500 mt-2">Browse destinations below</p>
            </div>

            {/* Destination markers (visual only) */}
            <div className="absolute inset-0 pointer-events-none">
              {destinations.map((dest, i) => (
                <div key={i} className="absolute" style={{ 
                  left: `${30 + i * 15}%`, 
                  top: `${40 + (i % 2) * 20}%` 
                }}>
                  <div className="w-4 h-4 bg-amber-500 rounded-full border-2 border-white shadow-md"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Destination list */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {destinations.map((dest, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-amber-50 transition">
                <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">{dest.name}</h4>
                  <p className="text-sm text-gray-600">{dest.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealMap;