import { memo } from 'react';
import ServiceList from '../components/ServiceList';

const Service = () => {
  return (
    <div className="mt-[114px] text-center">
      <h2 className="text-[36px] font-bold">Unparalleled service</h2>
      <p className="text-[#555555]">
        Whether you are looking for Newark Airport car rental, an insurance
        replacement
      </p>
      <p className="text-[#555555] mb-10">
        vehicle or minivan to take on vacation Car rental has it all.
      </p>
      <ServiceList />
    </div>
  );
};

export default memo(Service);
