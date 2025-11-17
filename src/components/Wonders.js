import React from 'react';

const Wonders = () => {
  const wonders = [
    {
      title: 'Lalibela',
      description: 'Explore the rock-hewn monolithic churches.',
      imageUrl: 'https://via.placeholder.com/400x300',
    },
    {
      title: 'Gondar Castles',
      description: 'Step back in time at the Royal Enclosure.',
      imageUrl: 'https://via.placeholder.com/400x300',
    },
    {
      title: 'Blue Nile Falls',
      description: "Witness the power of 'Tis Abay'.",
      imageUrl: 'https://via.placeholder.com/400x300',
    },
    {
      title: 'Danakil Depression',
      description: "Venture into one of Earth's most alien landscapes.",
      imageUrl: 'https://via.placeholder.com/400x300',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Discover Ethiopia's Wonders</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wonders.map((wonder, index) => (
            <div key={index} className="rounded-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
              <img src={wonder.imageUrl} alt={wonder.title} className="w-full h-64 object-cover rounded-lg" />
              <div className="mt-4">
                <h3 className="text-xl font-semibold text-gray-800">{wonder.title}</h3>
                <p className="text-gray-500 mt-1">{wonder.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Wonders;
