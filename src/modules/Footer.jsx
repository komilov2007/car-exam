import { useContext } from 'react';
import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaWhatsapp,
} from 'react-icons/fa';
import { CarContext } from '../context/CarContext';
import FooterColumn from '../components/FooterColumn';
import Logo from '../assets/images/logo.png';

export default function Footer() {
  const { footerData } = useContext(CarContext);

  return (
    <footer className="border-t border-gray-300 text-gray-800 px-4 sm:px-6 lg:px-16 py-12 font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-10">
        <div>
          <div className="text-green-600 text-xl font-bold mb-3">
            <img src={Logo} alt="Logo" className="w-32 sm:w-36" />
          </div>
          <p className="text-sm sm:text-base leading-relaxed">
            {footerData.about.text}
          </p>
        </div>
        <FooterColumn title="Main" items={footerData.main} />
        <FooterColumn title="Categories" items={footerData.categories} />
        <FooterColumn title="Company" items={footerData.company} />
        <FooterColumn title="Our Locations" items={footerData.locations} />
      </div>
      <div className="border-t border-dotted border-gray-300 my-6"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm items-start">
        <div className="flex flex-col">
          <p>© 2022 Car rental</p>
          <span className="text-gray-500">Terms & Conditions</span>
        </div>
        <div className="flex flex-col">
          <h4 className="font-semibold mb-2">Contact</h4>
          <p>{footerData.contact.phone}</p>
          <p>{footerData.contact.email}</p>
        </div>
        <div className="flex items-center space-x-4 text-gray-700">
          <FaInstagram className="hover:text-green-600 w-6 h-6 cursor-pointer" />
          <FaTwitter className="hover:text-green-600 w-6 h-6 cursor-pointer" />
          <FaFacebookF className="hover:text-green-600 w-6 h-6 cursor-pointer" />
          <FaWhatsapp className="hover:text-green-600 w-6 h-6 cursor-pointer" />
        </div>
        <div className="flex flex-col">
          <h4 className="font-semibold mb-2">Hours of operation</h4>
          {footerData.hours.map((h, i) => (
            <p key={i}>{h}</p>
          ))}
        </div>
      </div>
      <button
        onClick={() => {
          const header = document.getElementById('header');
          if (header) {
            header.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-700 transition-colors"
      >
        ↑
      </button>
    </footer>
  );
}
