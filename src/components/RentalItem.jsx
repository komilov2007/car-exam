import { memo } from 'react';
import { useCar } from '../context/CarContext';

const RentalItem = () => {
  const { rental } = useCar() || {};
  const safeRental = rental || [];

  return (
    <div className="flex flex-wrap  justify-center md:justify-start gap-4 mt-10 mb-8 px-4">
      {safeRental.map((item) => {
        const Icon = item.Icon;
        return (
          <div
            key={item.id}
            className="flex flex-col  sm:flex-row w-44 sm:w-44 bg-[#F5F5F5] h-40 sm:h-36 items-center sm:items-start gap-2 sm:gap-4 p-4 rounded-xl shadow transition hover:shadow-lg"
          >
            <p className="text-black font-semibold text-center sm:text-left text-sm sm:text-base">
              {item.text}
            </p>
            {Icon && (
              <div className="text-green-600 text-2xl sm:text-3xl">
                <Icon />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default memo(RentalItem);
