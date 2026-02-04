import { NAvIcon } from '../assets/icons';

const Dropdown = ({ items }) => {
  return (
    <div className="absolute top-full left-0 mt-3 w-48 sm:w-56 bg-white shadow-lg rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
      {items.map((item, index) => (
        <a
          key={index}
          href={item.link}
          className="block px-4 py-2 text-sm sm:text-base hover:bg-gray-100 first:rounded-t-xl last:rounded-b-xl transition-colors duration-200"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
};

export default Dropdown;
