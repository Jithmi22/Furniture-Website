export default function TestimonialsSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-12 mb-16">
          
          {/* Header Section */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              What Customes Say
            </h2>

            <div className="space-y-4 max-w-2xl mx-auto">
              <p className="text-lg text-gray-600">
                Why sir end believe uncivil respect. Always get adieus nature day course for common.
              </p>
              <p className="text-lg text-gray-600">
                My little garret repair to desire he esteem.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial Card with Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Left Side - Testimonial Content */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-gray-900">Great Service!!</h3>
            
            <blockquote className="text-gray-600 leading-relaxed text-lg ">
              "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure.Blessing welcomed ladyship she met humoured sir breeding her. Six curiosity day assurance bed necessary."
            </blockquote>

            {/* Star Ratings */}
            <div className="text-yellow-500 text-2xl">
              ★★★★★
            </div>

            {/* Customer Info */}
            <div>
              <div className="font-bold text-gray-900 text-lg">Emily Thomas</div>
              <div className="text-gray-600">Mareting Manager</div>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop" 
              alt="Emily Thomas"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Sale Banner Section */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Left Side - Furniture Image */}
          <div className="bg-gray-200 rounded-l-3xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=500&fit=crop" 
              alt="Premium Sofa"
              className="w-full h-96 lg:h-full object-cover"
            />
          </div>

          {/* Right Side - Sale Content */}
          <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-r-3xl p-12 lg:p-16 text-white flex flex-col justify-center">
            <div className="space-y-6">
              {/* Sale Badge */}
              <div className="inline-block  text-white  text-sm  uppercase tracking-wide w-fit">
                SALE
              </div>

              {/* Heading */}
              <h3 className="text-4xl lg:text-5xl font-bold leading-tight">
                Enjoy up to <span className="text-yellow-300">70%</span> off!
              </h3>

              {/* Description */}
              <p className="text-teal-100 text-lg leading-relaxed">
                Grab your limited-time discount and enjoy 70% off on all our products
              </p>

              {/* Buy Now Button */}
              <button className="bg-white text-teal-600 px-8 py-4 rounded-lg  hover:bg-gray-100 transition-colors shadow-lg inline-block">
                Buy Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}