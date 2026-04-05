import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: "Sarah & James",
    location: "United Kingdom",
    quote: "Lalibela left us speechless. The spiritual atmosphere and ancient rock churches are unlike anything we've ever seen.",
    rating: 5,
    destination: "Lalibela & Gondar",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
  },
  {
    name: "Marco T.",
    location: "Italy",
    quote: "Trekking the Simien Mountains was the highlight of my year. The gelada baboons and views were incredible.",
    rating: 5,
    destination: "Simien Mountains",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
  },
  {
    name: "Amina K.",
    location: "Ethiopia",
    quote: "The Danakil Depression tour was surreal. Professional, safe, and deeply cultural. Highly recommended!",
    rating: 5,
    destination: "Danakil Depression",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80"
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Traveler Stories</h2>
        <p className="text-gray-600 mb-12">Real experiences from explorers who discovered Ethiopia with us.</p>

        <div className="relative bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col md:flex-row items-center gap-6"
            >
              <img
                src={testimonials[current].image}
                alt={testimonials[current].name}
                className="w-20 h-20 rounded-full object-cover border-4 border-amber-100"
              />
              <div className="flex-1 text-center md:text-left">
                <div className="flex justify-center md:justify-start gap-1 mb-3">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 text-lg italic mb-4">"{testimonials[current].quote}"</p>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonials[current].name}</h4>
                  <p className="text-sm text-gray-500">{testimonials[current].location} • Visited {testimonials[current].destination}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-amber-500 w-6' : 'bg-gray-300 hover:bg-gray-400 w-3'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
