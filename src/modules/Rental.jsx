import { memo } from 'react';
import Man from '../assets/images/man.png';
import RentalItem from '../components/RentalItem';

const Rental = () => {
  return (
    <section className="flex rounded-[10px] shadow-lg flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-16 mt-20 mb-20 px-4 sm:px-6 lg:px-8">
      <div className="flex-1">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
          Car rental keeps you safe
        </h1>
        <p className="text-gray-600 text-sm sm:text-base mb-6">
          The safety of our employees and renters is our number one priority. In
          addition to being confident your vehicle is cleaned and sanitized
          every time you rent, you can also feel confident that we will take
          every opportunity to enhance the health and safety measures currently
          practiced in our operations.
        </p>
        <RentalItem />
      </div>
      <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md flex justify-center lg:justify-end">
        <div className="absolute w-48 h-48 sm:w-64 sm:h-64 bg-[#2F9E6E] rounded-full top-10 lg:top-16 z-0" />
        <img
          src={Man}
          alt="person"
          className="relative z-10 w-40 sm:w-64 lg:w-80"
        />
      </div>
    </section>
  );
};

export default memo(Rental);
