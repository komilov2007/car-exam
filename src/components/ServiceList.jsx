import { useCar } from '../context/CarContext';

const ServiceList = () => {
  const { swervice } = useCar();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 sm:px-6 lg:px-8">
      {swervice.map((item) => {
        const Icon = item.Icon;
        return (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 bg-white rounded-xl shadow p-6 w-full"
          >
            <div className="flex-1">
              <h4 className="font-semibold text-xl sm:text-2xl md:text-3xl">
                {item.text}
              </h4>
              <p className="text-gray-500 text-sm sm:text-base mt-2 sm:mt-4">
                {item.desc}
              </p>
            </div>

            {Icon && (
              <div className="text-green-500 w-12 h-12 mt-2 sm:mt-0 flex-shrink-0">
                <Icon />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ServiceList;
