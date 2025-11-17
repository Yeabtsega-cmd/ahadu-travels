import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-4">Ahadu Travel</h3>
            <p className="text-gray-400">Your trusted partner for unforgettable Ethiopian adventures. From visa to tour support, we've got you covered.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul>
              <li className="mb-2"><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">Destinations</a></li>
              <li className="mb-2"><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">Services</a></li>
              <li className="mb-2"><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">About Us</a></li>
              <li className="mb-2"><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <p className="text-gray-400 mb-2">123 Travel St, Addis Ababa</p>
            <p className="text-gray-400 mb-2">contact@ahadutravel.com</p>
            <p className="text-gray-400">+251 123 456 789</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">Get the latest travel deals and news.</p>
            <form>
              <input type="email" placeholder="Your email" className="w-full px-4 py-2 rounded-md text-gray-800 bg-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <button type="submit" className="w-full bg-orange-500 text-white px-4 py-2 rounded-md mt-2 hover:bg-orange-600 transition-colors duration-300">Sign Up</button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500">
          <p>&copy; 2024 Ahadu Travel Solutions. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
