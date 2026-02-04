import { memo } from 'react';
import CarBravd from '../components/CarBravd';

const CarBr = () => {
  return (
    <div className="flex flex-col">
      <h2 className="text-[24px] font-weight-500 mt-[120px] mb-[34px]">
        More than 50 brands of cars
      </h2>
      <CarBravd />
    </div>
  );
};

export default memo(CarBr);
