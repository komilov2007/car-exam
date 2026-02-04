import React from 'react';
import HeroItem from '../components/HeroItem';
import { CarProvider } from '../context/CarContext';

export default function Hero() {
  return (
    <CarProvider>
      <section>
        <HeroItem />
      </section>
    </CarProvider>
  );
}
