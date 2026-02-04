import { useCar } from '../context/CarContext';

const CarBravd = () => {
  const { CarBrandIcon } = useCar();

  return (
    <div className="flex flex-wrap justify-center gap-4 md:justify-between">
      {CarBrandIcon.map((item, index) => (
        <div key={index} className="w-32 h-16 flex items-center justify-center">
          <img
            src={item}
            alt={`car-${index}`}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      ))}
    </div>
  );
};

export default CarBravd;
