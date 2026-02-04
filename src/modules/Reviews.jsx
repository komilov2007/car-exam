import { GoglIcon } from '../assets/icons';
import ReviewSection from '../components/ReviewSection';

const Reviews = () => {
  return (
    <section className="flex flex-col lg:flex-row bg-[#2f9c63] rounded-2xl shadow-lg overflow-hidden max-w-6xl mx-auto my-16">
      <div className="bg-white p-6 sm:p-12 w-full lg:w-1/3 flex flex-col justify-center">
        <p className="text-blue-500 text-sm flex items-center gap-1 mb-2">
          <GoglIcon />
          From Google
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-semibold mb-4">
          Hear what the community is saying
        </h2>
        <p className="mb-6 text-sm sm:text-base">
          More interesting reviews on Instagram
        </p>
        <button className="border border-pink-500 text-pink-500 px-4 sm:px-6 py-2 rounded-full hover:bg-pink-500 hover:text-white transition w-max">
          Instagram
        </button>
      </div>
      <div className="w-full lg:w-2/3 p-4 sm:p-8 flex justify-center items-start">
        <ReviewSection />
      </div>
    </section>
  );
};

export default Reviews;
