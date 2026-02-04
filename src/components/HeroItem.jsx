import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useCar } from '../context/CarContext';

export default function HeroItem() {
  const { cars1 } = useCar();
  return (
    <div className="w-full max-w-[1200px] mx-auto mt-10 px-4 sm:px-0 space-y-12">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        className="heroSwiper1"
      >
        {cars1.map((car) => (
          <SwiperSlide key={car.id}>
            <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-lg">
              <img
                src={car.img}
                alt={car.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-white px-4 sm:px-6 lg:px-8 z-10">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold">
                  {car.title}
                </h2>
                <p className="mt-2 sm:mt-3 text-sm sm:text-base lg:text-lg">
                  {car.subtitle}
                </p>
              </div>
              <div className="absolute bottom-4 sm:bottom-6 lg:bottom-10 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-md px-4">
                <div className="flex items-center bg-white rounded-full overflow-hidden shadow-md">
                  <input
                    type="text"
                    placeholder="Find the car of your dreams"
                    className="flex-1 px-4 py-2 sm:py-3 outline-none rounded-l-full text-gray-700 text-sm sm:text-base"
                  />
                  <button className="bg-green-500 px-4 sm:px-5 py-2 sm:py-3 rounded-r-full text-white font-semibold hover:bg-green-600 transition-colors">
                    🔍
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
