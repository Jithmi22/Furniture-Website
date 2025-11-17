export default function Footer() {
  return (
    <footer className="bg-white text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-black text-3xl font-bold">
              <span className="text-teal-600">AR</span>-FURNITURE
            </h3>
            <p className="text-gray-600 leading-relaxed max-w-md">
              Men cannot not live by exchanging articles, but producing them. They live by work not trade.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex gap-4 pt-4">
              {/* Facebook */}
              <a href="#" className="bg-teal-100 text-teal-600 w-10 h-10 rounded-full flex items-center justify-center hover:bg-teal-600 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* Twitter */}
              <a href="#" className="bg-teal-100 text-teal-600 w-10 h-10 rounded-full flex items-center justify-center hover:bg-teal-600 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7"/>
                </svg>
              </a>

              {/* Instagram */}
              <a href="#" className="bg-teal-100 text-teal-600 w-10 h-10 rounded-full flex items-center justify-center hover:bg-teal-600 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.322a1.44 1.44 0 110.002-2.88 1.44 1.44 0 01-.002 2.88z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a href="#" className="bg-teal-100 text-teal-600 w-10 h-10 rounded-full flex items-center justify-center hover:bg-teal-600 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* About Us Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-black text-lg mb-4">About </h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-teal-700 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">Career</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">News</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-black text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-teal-700 transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">Partner With Us</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">Blogs</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-black text-lg mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-teal-700 transition-colors">Account</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">Support Center</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">Feedback</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">Contact US</a></li>
              <li><a href="#" className="hover:text-teal-700 transition-colors">Accessibility</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Section */}
        <div className=" mt-12 pt-8 text-center text-teal-700">
          <p>2021 AR-Furniture - Terms & Privacy Policy</p>
        </div>
      </div>
    </footer>
  )
}