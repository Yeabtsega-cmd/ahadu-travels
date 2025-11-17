import React from 'react';

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">What Our Travelers Say</h2>
        <div className="flex items-center justify-center">
          <button className="text-3xl text-gray-400 hover:text-gray-600 transition-colors duration-300">&larr;</button>
          <div className="bg-white shadow-lg rounded-lg p-8 mx-8 max-w-2xl text-center">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Sarah Johnson" className="w-24 h-24 rounded-full mx-auto mb-6" />
            <p className="text-gray-600 italic text-lg mb-4">"Ahadu Travel made our dream trip to Ethiopia a reality. Every detail was perfectly planned, from the visa process to the incredible tours. Unforgettable!"</p>
            <p className="font-semibold text-gray-800">- Sarah Johnson</p>
            <p className="text-sm text-gray-500">New York, USA</p>
          </div>
          <button className="text-3xl text-gray-400 hover:text-gray-600 transition-colors duration-300">&rarr;</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
