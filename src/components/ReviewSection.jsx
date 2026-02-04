import { memo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useCar } from '../context/CarContext';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const ReviewSection = () => {
  const { reviews } = useCar();

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 mt-10">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 2 },
        }}
      >
        {reviews?.map((item) => (
          <SwiperSlide key={item.id} className="flex justify-center">
            <div className="bg-white rounded-xl p-6 shadow w-full max-w-sm sm:max-w-md">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={item.img}
                  className="w-12 h-12 rounded-full object-cover"
                  alt={item.name}
                />
                <div>
                  <h4 className="font-semibold text-sm sm:text-base">
                    {item.name}
                  </h4>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    {item.email}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 text-sm sm:text-base mb-4">
                {item.text}
              </p>
              <div className="mt-3 text-sm sm:text-base">
                Rate:{' '}
                <span className="text-green-500">
                  {'★'.repeat(item.rating)}
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default memo(ReviewSection);
