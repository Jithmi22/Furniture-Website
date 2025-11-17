export default function ModernFurnitureSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side - Content with Image */}
          <div className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              We Make Modern Furnitures For You
            </h1>


            <p className="text-lg text-gray-600 leading-relaxed">
              Really boy law county she unable her sister. Feet you off its like like six. Among leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.
            </p>

            {/* Furniture Image */}
            <div className="bg-gray-100 rounded-lg overflow-hidden mt-6">
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80" 
                alt="Modern Living Room Furniture"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>

          {/* Right Side - Secondary Content with Image */}
          <div className="space-y-8">
            {/* Horizontal Divider */}
            <div className="border-t border-gray-300 pt-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Best Furniture Choice For Your Home
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Use thousands of professional copy templates to instantly create better copy for your products, services, emails and more.
              </p>

              {/* Furniture Showcase Image */}
              <div className="bg-gray-100 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80" 
                  alt="Modern Chair Design"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}