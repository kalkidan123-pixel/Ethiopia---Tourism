import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const regions = [
  { id: 'lalibela', name: 'Lalibela', desc: 'Rock-hewn churches', altitude: '2,630m', bestSeason: 'Oct-Mar', x: 45, y: 35, color: '#f59e0b' },
  { id: 'gondar', name: 'Gondar', desc: 'Royal castles', altitude: '2,133m', bestSeason: 'Oct-Feb', x: 40, y: 28, color: '#10b981' },
  { id: 'simien', name: 'Simien Mountains', desc: 'Dramatic peaks & wildlife', altitude: '4,550m', bestSeason: 'Oct-Apr', x: 38, y: 22, color: '#3b82f6' },
  { id: 'danakil', name: 'Danakil Depression', desc: 'Lava lakes & salt flats', altitude: '-125m', bestSeason: 'Nov-Feb', x: 75, y: 45, color: '#ef4444' },
  { id: 'axum', name: 'Axum', desc: 'Ancient obelisks', altitude: '2,131m', bestSeason: 'Oct-Mar', x: 50, y: 18, color: '#8b5cf6' },
  { id: 'omo', name: 'Omo Valley', desc: 'Indigenous cultures', altitude: '1,300m', bestSeason: 'Jun-Sep', x: 35, y: 75, color: '#ec4899' }
];

const InteractiveMap = () => {
  const [hoveredRegion, setHoveredRegion] = useState(null);

  return (
    <section id="map" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">Explore by Region</h2>
        <p className="text-center text-gray-600 mb-12">Hover over the map to discover altitude, best travel seasons, and highlights.</p>
        
        <div className="relative bg-white rounded-2xl shadow-lg p-6 md:p-10 overflow-hidden">
          <div className="relative w-full max-w-3xl mx-auto aspect-[3/2]">
            <svg viewBox="0 0 100 70" className="w-full h-full">
              {/* Ethiopia base outline (simplified for fast loading) */}
              <path
                d="M 20 25 Q 25 15 35 18 Q 45 10 55 15 Q 65 12 75 20 Q 85 25 80 40 Q 75 55 65 60 Q 50 65 40 55 Q 30 50 25 40 Q 20 35 20 25 Z"
                fill="#e5e7eb"
                stroke="#9ca3af"
                strokeWidth="0.5"
              />
              
              {regions.map((region) => (
                <g key={region.id}>
                  <circle
                    cx={region.x}
                    cy={region.y}
                    r={hoveredRegion === region.id ? 3 : 2}
                    fill={region.color}
                    className="cursor-pointer transition-all duration-300"
                    onMouseEnter={() => setHoveredRegion(region.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  />
                  <circle
                    cx={region.x}
                    cy={region.y}
                    r={hoveredRegion === region.id ? 5 : 3}
                    fill="none"
                    stroke={region.color}
                    strokeWidth="0.5"
                    className="opacity-50 transition-all duration-300"
                  />
                </g>
              ))}
            </svg>

            <AnimatePresence>
              {hoveredRegion && (() => {
                const r = regions.find(reg => reg.id === hoveredRegion);
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute pointer-events-none bg-white rounded-lg shadow-xl p-4 border border-gray-200 z-10 min-w-[180px]"
                    style={{ left: `${r.x}%`, top: `${r.y - 15}%`, transform: 'translate(-50%, -100%)' }}
                  >
                    <h3 className="font-bold text-gray-900">{r.name}</h3>
                    <p className="text-sm text-gray-600">{r.desc}</p>
                    <div className="mt-2 flex gap-2 text-xs">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">🏔️ {r.altitude}</span>
                      <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">📅 {r.bestSeason}</span>
                    </div>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {regions.map((r) => (
              <div key={r.id} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: r.color }}></div>
                <span className="text-sm text-gray-700">{r.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;