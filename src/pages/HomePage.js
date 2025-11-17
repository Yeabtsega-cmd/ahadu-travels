import React from 'react';
import Hero from '../components/Hero';
import Wonders from '../components/Wonders';
import Help from '../components/Help';
import Testimonials from '../components/Testimonials';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Wonders />
      <Help />
      <Testimonials />
    </>
  );
};

export default HomePage;
