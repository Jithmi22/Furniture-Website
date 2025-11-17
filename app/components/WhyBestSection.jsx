export default function WhyBestSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          
          {/* Left Side - Main Content */}
          <div className="space-y-8">
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Why are we best?
            </h2>
            
            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              And produce say the ten moments parties. Simple innate
              summer fat appear basket his desire joy. Outward clothes
              promise at gravity do excited.
            </p>
            
            {/* Explore More Button */}
            <button className="bg-teal-700 text-white px-8 py-3 rounded font-semibold hover:bg-teal-800 transition-colors">
              Explore More
            </button>
          </div>

          {/* Right Side - Spacer */}
          <div></div>
        </div>

        {/* Features Grid - Horizontal Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            
          {/* Feature 1 - BRIEFING */}
          <div className="text-center">
            {/* Image */}
            <div className="mb-6 bg-gray-100 rounded h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop" 
                alt="Briefing Chair"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">BRIEFING</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Intended to support various<br />
              human activities such as seating.
            </p>
            <button className="border border-gray-400 text-teal-700 px-6 py-2 rounded text-sm font-medium hover:border-gray-900 hover:text-gray-900 transition-colors">
              Read More
            </button>
          </div>

          {/* Feature 2 - PROCESSING */}
          <div className="text-center">
            {/* Image */}
            <div className="mb-6 bg-gray-100 rounded h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=400&fit=crop" 
                alt="Processing Chair"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">PROCESSING</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Furniture refers to movable<br />
              objects intended to support<br />
              various human activities.
            </p>
            <button className="border border-gray-400 text-teal-700 px-6 py-2 rounded text-sm font-medium hover:border-gray-900 hover:text-gray-900 transition-colors">
              Read More
            </button>
          </div>
        

          {/* Feature 3 - FINISHING */}
          <div className="text-center">
            {/* Image */}
            <div className="mb-6 bg-gray-100 rounded h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop" 
                alt="Finishing Chair"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">FINISHING</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Joy horrible moreover man<br />
              feelings own shy. Request<br />
              norland neither mistake yet.
            </p>
            <button className=" border border-gray-400 text-teal-700 px-6 py-2 rounded text-sm font-medium hover:border-gray-900 hover:text-gray-900 transition-colors">
              Read More
            </button>
          </div>

        </div>

       
          

        {/* Brands Section */}
        
          <div className="flex flex-wrap justify-center gap-16 md:gap-20 items-center">
            <div className="text-teal-700 font-semibold text-lg tracking-wide">
              FAST@MPANY
            </div>
            <div className="text-teal-700 font-medium text-base">
              amazon
            </div>
            <div className="text-teal-700 font-semibold text-lg">
              Kybota
            </div>
            <div className="text-teal-700 font-medium text-base tracking-wide">
              BUSINESS<br/>INSIDER
            </div>
            <div className="text-teal-700 font-bold text-lg tracking-wide">
              Decor.
            </div>
          </div>
        </div>

     
    </section>
  )
}