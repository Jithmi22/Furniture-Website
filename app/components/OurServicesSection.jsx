export default function OurServicesSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section - Our Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Left Side - Main Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Our Services
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              Our support team will get assistance 
              from AI-powered suggestions, 
              making it quicker than ever to handle 
              support requests.
            </p>

            <button className="bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-800 transition-colors">
              Explore More
            </button>
          </div>

          {/* Right Side - Services Cards Grid 2x2 */}
          <div className="grid grid-cols-2 gap-8">
            
            {/* Service Card 1 */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Premier Hardwoods</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Outward clothes promise at gravity do excited. Sufficient particular impossible by reasonable oh expression is.
              </p>
            </div>

            {/* Service Card 2 */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Excellent Services</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yet preference connection unpleasant yet melancholy but end appearance. And excellence partiality estimating.
              </p>
            </div>

            {/* Service Card 3 */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">In-Home Shipping</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Up maids me an ample stood given.
                Certainty say suffering his him collected
                intention promotion.
              </p>
            </div>

            {/* Service Card 4 */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Unique Style</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Hill sold ham men made lose case. Views abode law heard jokes too. Was are delightful solicitude discovered.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section - Best Experience with Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Side - Best Experience Content */}
          <div className="space-y-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              We Provide You the best experience
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              Furniture refers to movable objects intended to support various human activities such as seating, eating, and sleeping. Furniture is also used to hold objects at a convenient height for work, or to store things.
            </p>

            {/* Furniture Image */}
            <div className="bg-white rounded-lg overflow-hidden border-l-4 border-teal-700">
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop" 
                alt="Premium Furniture"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>

          {/* Right Side - Statistics Badges */}
          <div className="flex flex-col lg:flex-row justify-center lg:justify-between gap-6 lg:gap-4">
            {/* Stat 1 */}
            <div className="bg-teal-100 rounded-lg p-8 text-center flex-1">
              <div className="text-xs font-bold text-teal-700 uppercase tracking-wider mb-3">Years of<br />Experience</div>
              <div className="text-5xl font-bold text-teal-700">15+</div>
            </div>

            {/* Stat 2 */}
            <div className="bg-rose-100 rounded-lg p-8 text-center flex-1">
              <div className="text-xs font-bold text-rose-700 uppercase tracking-wider mb-3">Awards<br />Gained</div>
              <div className="text-5xl font-bold text-rose-700">95</div>
            </div>

            {/* Stat 3 */}
            <div className="bg-blue-100 rounded-lg p-8 text-center flex-1">
              <div className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-3">Furniture<br />Sold</div>
              <div className="text-5xl font-bold text-blue-700">475</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}