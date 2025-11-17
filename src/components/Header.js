import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-red-600 mr-3"></div>
          <span className="text-xl font-bold text-gray-800">Ahadu Travel Solutions</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8 text-gray-600">
          <a href="#" className="hover:text-red-600">Home</a>
          <a href="#" className="hover:text-red-600">Destinations</a>
          <a href="#" className="hover:text-red-600">Services</a>
          <a href="#" className="hover:text-red-600">About</a>
          <a href="#" className="hover:text-red-600">Contact</a>
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          <a href="#" className="text-gray-600 hover:text-red-600">EN/አማ</a>
          <button className="bg-red-600 text-white px-5 py-2 rounded-md font-semibold hover:bg-red-700 transition-colors">
            Book Consultation
          </button>
        </div>
        <button className="md:hidden text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
