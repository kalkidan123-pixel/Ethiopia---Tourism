// ================= LANDING PAGE =================
const LandingPage = () => (
  <div className="min-h-screen bg-white">
    {/* Hero Section with Inline Styles */}
    <section 
      className="relative h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1920')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      {/* Content */}
      <div className="relative z-10 px-4 max-w-4xl mx-auto text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Discover Ethiopia</h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">Land of Origins, Culture, and Beauty</p>
        <div className="flex gap-4 justify-center">
          <Link to="/register" className="px-8 py-3 bg-amber-500 text-white font-bold rounded-full hover:bg-amber-600 transition">
            Get Started
          </Link>
          <Link to="/login" className="px-8 py-3 bg-white text-gray-900 font-bold rounded-full hover:bg-gray-100 transition">
            Sign In
          </Link>
        </div>
      </div>
    </section>

    {/* Simple Destinations */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Top Destinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">Lalibela</h3>
            <p className="text-gray-600">Ancient rock churches</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">Gondar</h3>
            <p className="text-gray-600">Medieval castles</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">Simien Mountains</h3>
            <p className="text-gray-600">Breathtaking peaks</p>
          </div>
        </div>
      </div>
    </section>
  </div>
);