import { memo } from 'react';
import ChooseItem from '../components/ChooseItem';

const Choose = () => {
  return (
    <div className="text-center mt-20 px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
        Choose the car of your dreams
      </h2>
      <p className="text-sm sm:text-base text-[#555555] mt-2">
        We provide our customers with the most incredible driving emotions.
      </p>
      <p className="text-sm sm:text-base text-[#555555] mb-8">
        That is why there are only world-class cars in our fleet
      </p>

      <ChooseItem />
    </div>
  );
};

export default memo(Choose);
