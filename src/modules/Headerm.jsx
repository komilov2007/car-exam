import { memo } from 'react';
import Logo from '../assets/images/logo.png';
import HeaderActions from '../components/HeaderActions';
import Navbar from '../components/Navbar';

const Header = () => {
  return (
    <header id="header" className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between h-[94px] gap-4 md:gap-0">
          <div className="flex-shrink-0">
            <img
              src={Logo}
              alt="Logo"
              className="h-10 md:h-12 object-contain"
            />
          </div>
          <div className="flex-1 w-full mt-2 md:mt-0">
            <Navbar />
          </div>
          <div className="flex items-center gap-2 mt-2 md:mt-0">
            <HeaderActions />
          </div>
        </div>
      </div>
    </header>
  );
};

export default memo(Header);
