import React from 'react';

const Help = () => {
  const services = [
    {
      title: 'Flight Booking',
      description: 'Seamless and competitive flight arrangements to and from Ethiopia.',
      icon: '✈️',
    },
    {
      title: 'Visa Consultation',
      description: 'Expert guidance to navigate the visa application process with ease.',
      icon: '📄',
    },
    {
      title: 'Embassy Information',
      description: 'Up-to-date information and support for embassy-related queries.',
      icon: '🏛️',
    },
    {
      title: 'Tour Support',
      description: 'Curated local and international tours for an unforgettable experience.',
      icon: '🗺️',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">How We Can Help</h2>
        <p className="text-center text-gray-500 mb-12">We offer a variety of services to make your trip unforgettable.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {services.map((service, index) => (
            <div key={index} className="text-center">
              <div className="bg-orange-500 text-white w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4">
                <span className="text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-500">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Help;
