import React from 'react';

import backgroundImage from '../assets/screen.png';

const Hero = () => {
  return (
    <section className="bg-cover bg-center h-[560px] rounded-3xl mx-4" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="bg-black bg-opacity-40 h-full flex flex-col justify-center items-center text-white p-4 rounded-3xl">
        <div className="max-w-3xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">Book Your Next Adventure With Ahadu Travel / የጉዞ ባለሙያ</h1>
          <p className="mt-6 text-lg">Visa support, flight booking, and curated tours to Ethiopia's most stunning destinations.</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">Book Consultation</button>
          <button className="bg-white text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">Explore Ethiopia</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
