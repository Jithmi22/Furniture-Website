export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-gray-50 to-gray-100 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Logo/Heading Section */}
            <div className="space-y-4">
              {/* "Find Your Best" - Light weight */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-wide">
                Find Your Best
              </h1>
              {/* "Furniture" - Bold and prominent */}
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-none tracking-tight">
                Furniture
              </h2>
              
              {/* Decorative Curved Underline */}
              <div className="pt-4">
                <svg className="w-48 h-8" viewBox="0 0 200 30" preserveAspectRatio="none">
                  <path
                    d="M 0 25 Q 50 5, 100 15 T 200 25"
                    stroke="#0d9488"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
            
            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              Believing neglected so so allowance existence departure in. 
              In design active temper be uneasy. Thirty for remove plenty 
              regard you summer though.
            </p>
            
            {/* Video/Image with Play Button */}
            <div className="relative w-full max-w-lg h-64 rounded-lg overflow-hidden shadow-lg group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80" 
                alt="Furniture Showcase"
                className="w-full h-full object-cover"
              />
              {/* Play Button */}
              <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 hover:bg-opacity-50 transition-all group-hover:scale-110">
                <div className="bg-orange-500 rounded-full p-4 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white fill-current ml-1" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21"/>
                  </svg>
                </div>
              </button>
            </div>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-800 transition-colors shadow-lg">
                Buy Now
              </button>
              <button className="border-2 border-gray-900 text-teal-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-colors">
                Explore More
              </button>
            </div>
          </div>
          
          {/* Right Side - Image Gallery */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative z-10 bg-white rounded-2xl shadow-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80" 
                alt="Modern Furniture"
                className="w-full h-80 lg:h-96 object-cover"
              />
            </div>
            
            {/* Secondary Image - Top Right */}
            <div className="absolute -top-6 -right-6 z-20 w-48 h-48 bg-white rounded-xl shadow-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1758&q=80" 
                alt="Chair Design"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Tertiary Image - Bottom Left */}
            <div className="absolute -bottom-6 -left-6 z-20 w-40 h-40 bg-white rounded-xl shadow-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1503602642458-232111445657?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80" 
                alt="Lighting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}