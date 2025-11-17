'use client'

import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-3xl  text-gray-900 tracking-tight">
             <span className="font-bold">AR</span> -FURNITURE
            </h1>
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center space-x-12">
            <a href="#" className="text-gray-900 hover:text-teal-800 transition-colors duration-200 font-medium text-lg">
              HOME
            </a>
            <a href="#" className="text-gray-900 hover:text-teal-800 transition-colors duration-200 font-medium text-lg">
              FURNITURE
            </a>
            <a href="#" className="text-gray-900 hover:text-teal-800 transition-colors duration-200 font-medium text-lg">
              LIGHTING
            </a>
            <a href="#" className="text-gray-900 hover:text-teal-800 transition-colors duration-200 font-medium text-lg">
              STORE
            </a>
            <a href="#" className="text-gray-900 hover:text-teal-800 transition-colors duration-200 font-medium text-lg">
              BLOG
            </a>
          </div>

          {/* Right Side - Additional Elements */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Search Icon */}
            <button className="text-gray-600 hover:text-gray-900 transition-colors curser">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

           {/* Shopping Cart */}
            <button className="text-gray-600 hover:text-gray-900 transition-colors relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-green-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>

             {/* User Account */}
            <button className="text-gray-600 hover:text-gray-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            {/* Cart for mobile */}
            <button className="text-gray-600 relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white">
              <a href="#" className="block px-3 py-3 text-gray-900 hover:bg-gray-50 font-medium border-b border-gray-100">HOME</a>
              <a href="#" className="block px-3 py-3 text-gray-900 hover:bg-gray-50 font-medium border-b border-gray-100">FURNITURE</a>
              <a href="#" className="block px-3 py-3 text-gray-900 hover:bg-gray-50 font-medium border-b border-gray-100">LIGHTING</a>
              <a href="#" className="block px-3 py-3 text-gray-900 hover:bg-gray-50 font-medium border-b border-gray-100">STORE</a>
              <a href="#" className="block px-3 py-3 text-gray-900 hover:bg-gray-50 font-medium border-b border-gray-100">BLOG</a>
              
              {/* Mobile additional items */}
              <div className="flex space-x-4 px-3 py-3 border-b border-gray-100">
                <button className="text-gray-600 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
                <button className="text-gray-600 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}