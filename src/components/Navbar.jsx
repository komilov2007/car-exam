import { NAvIcon } from '../assets/icons';
import { useCar } from '../context/CarContext';
import { useState } from 'react';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import Dropdown from './DropDown';

const Navbar = () => {
  const { navItems } = useCar();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between relative bg-white">
      <ul className="hidden md:flex gap-8 items-center">
        {navItems.map((item, index) => (
          <li key={index} className="relative group">
            {!item.dropdown && (
              <a
                href={item.link}
                className="text-gray-700 hover:text-green-600 transition-colors"
              >
                {item.title}
              </a>
            )}
            {item.dropdown && (
              <div className="flex items-center gap-1 cursor-pointer">
                <span className="flex items-center gap-1">
                  {item.title}
                  <NAvIcon />
                </span>
                <Dropdown items={item.dropdown} />
              </div>
            )}
          </li>
        ))}
      </ul>
      <button
        className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? (
          <HiOutlineX size={24} />
        ) : (
          <HiOutlineMenu size={24} />
        )}
      </button>
      {mobileMenuOpen && (
        <ul className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col gap-2 p-4 md:hidden z-40">
          {navItems.map((item, index) => (
            <li key={index} className="relative">
              {!item.dropdown && (
                <a
                  href={item.link}
                  className="block text-gray-700 hover:text-green-600 py-2 px-2 rounded transition-colors"
                >
                  {item.title}
                </a>
              )}
              {item.dropdown && (
                <div className="flex flex-col gap-1">
                  <span className="flex items-center justify-between cursor-pointer py-2 px-2 text-gray-700 hover:text-green-600 transition-colors">
                    {item.title} <NAvIcon />
                  </span>
                  <div className="ml-4 flex flex-col gap-1">
                    {item.dropdown.map((subItem, i) => (
                      <a
                        key={i}
                        href={subItem.link}
                        className="text-gray-600 hover:text-green-600 transition-colors py-1"
                      >
                        {subItem.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
