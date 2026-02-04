import { memo } from 'react';
import Headerm from './modules/Headerm';
import Reviews from './modules/Reviews';
import CarBr from './modules/CarBr';
import Service from './modules/Service';
import Rental from './modules/Rental';
import Footer from './modules/Footer';
import HeroItem from './components/HeroItem';
import Choose from './modules/Choose';
const App = () => {
  return (
    <>
      <Headerm />
      <HeroItem />
      <Choose />
      <Reviews />
      <CarBr />
      <Service />
      <Rental />
      <Footer />
    </>
  );
};

export default memo(App);
