import { createContext, useContext, useState } from 'react';
import Ford from '../assets/images/ford.png';
import Nissan from '../assets/images/nissan.png';
import Toyota from '../assets/images/toyota.png';
import Dodge from '../assets/images/dodoge.png';
import HUnday from '../assets/images/hunday.png';
import Jip from '../assets/images/jip.png';
import {
  ComputerIcon,
  Qulf,
  ShieldIcon,
  Shisha,
  UserIcon,
  WalletIcon,
  Yurak,
} from '../assets/icons';
import carImage from '../assets/images/car1.png';
import carImage2 from '../assets/images/car2.png';
import carImage3 from '../assets/images/car3.png';
import threeCar1 from '../assets/images/3car1.png';
import threeCar2 from '../assets/images/3car2.png';
import threeCar3 from '../assets/images/3car3.png';
import threeCar4 from '../assets/images/3car4.png';
import threeCar5 from '../assets/images/3car5.png';
import threeCar6 from '../assets/images/3car6.png';

export const CarContext = createContext();

export const CarProvider = ({ children }) => {
  const CarBrandIcon = [Ford, Nissan, Toyota, Dodge, HUnday, Jip];

  const [navItems] = useState([
    { title: 'Categories', link: '#' },
    {
      title: 'About Us',
      dropdown: [
        { label: 'New', link: '#' },
        { label: 'Careers', link: '#' },
        { label: 'Locations', link: '#' },
      ],
    },
    {
      title: 'Help center',
      dropdown: [
        { label: 'FAQ', link: '#' },
        { label: 'Contact Us', link: '#' },
      ],
    },
  ]);
  const reviews = [
    {
      id: 1,
      name: 'Savannah Nguyen',
      email: 'savannahnguyen@gmail.com',
      text: 'Sagittis sed tortor, elementum vitae varius sodales consectetur. Vitae arcu ut morbi bibendum ullamcorper feugiat. Venenatis hendrerit cursus egestas sit ornare nunc vulputate aliquam sapien. Pulvinar nunc consectetur nibh consectetur mollis mauris est mauris amet. Sed hac vehicula id et dui morbi quam pulvinar condimentum',
      img: 'https://i.pravatar.cc/150?img=32',
      rating: 5,
    },
    {
      id: 2,
      name: 'Ronald Richards',
      email: 'ronaldrichards@gmail.com',
      text: 'Sagittis sed tortor, elementum vitae varius sodales consectetur. Vitae arcu ut morbi bibendum ullamcorper feugiat. Venenatis hendrerit cursus egestas sit ornare nunc vulputate aliquam sapien. Pulvinar nunc consectetur nibh consectetur mollis mauris est mauris amet',
      img: 'https://i.pravatar.cc/150?img=12',
      rating: 4,
    },
    {
      id: 3,
      name: 'Jenny Wilson',
      email: 'jenny@gmail.com',
      text: 'Sagittis sed tortor, elementum vitae varius sodales consectetur. Vitae arcu ut morbi bibendum ullamcorper feugiat. Venenatis hendrerit cursus egestas sit ornare nunc vulputate aliquam sapien. Pulvinar nunc consectetur nibh consectetur mollis mauris est mauris amet',
      img: 'https://i.pravatar.cc/150?img=45',
      rating: 5,
    },
  ];
  const swervice = [
    {
      id: 1,
      text: 'Book online pay online',
      desc: 'Complete the booking process A-Z, with our easy online system',
      Icon: ComputerIcon,
    },
    {
      id: 2,
      text: 'Guaranteed car reservation',
      desc: 'When you book with Car rental, you can be confident your car will be waiting for you',
      Icon: ShieldIcon,
    },
    {
      id: 3,
      text: 'Unparalleled customer service',
      desc: 'We’re here to help. We pride ourselves in our customer service',
      Icon: UserIcon,
    },
    {
      id: 4,
      text: 'No reservation or booking fees',
      desc: 'No cancellation fees if cancelled 24 hours prior to booking time',
      Icon: WalletIcon,
    },
  ];
  const rental = [
    {
      id: 1,
      text: 'Every car is thoroughly sanitized and cleaned',
      Icon: Shisha,
    },
    { id: 2, text: 'All of our employees wear masks', Icon: Yurak },
    {
      id: 3,
      text: 'We stay up to date with all protocol from the CDC',
      Icon: Qulf,
    },
  ];
  const footerData = {
    about: {
      title: 'Car rental',
      text: 'Car rental offers a wide range of cars available for rent in Newark EWR Airport NJ. We pride ourselves in our customer service, and hassle-free renting experience.',
    },
    main: ['My Bookings', 'Reservation'],
    categories: ['Compact', 'Sports cars', 'Vans'],
    company: ['About us', 'Careers', 'News', 'Contact us'],
    locations: [
      '2118 Thornridge Cir. Syracuse',
      '4140 Parker Rd. Allentown',
      '4517 Washington Ave.',
    ],
    contact: { phone: '+1 855 420 0000', email: 'carrental@gmail.com' },
    hours: ['8:00 - 21:00 Mon-Sat', '9:00 - 15:00 Sundays'],
    socials: ['instagram', 'twitter', 'facebook', 'whatsapp'],
  };
  const cars1 = [
    {
      id: 1,
      title: 'Compact cars',
      subtitle:
        'Rent cars as you are comfortable and where you are comfortable.',
      img: carImage,
    },
    {
      id: 2,
      title: 'Luxury cars',
      subtitle: 'Drive in style with premium vehicles.',
      img: carImage2,
    },
    {
      id: 4,
      title: 'Vans',
      subtitle: 'Drive in style with premium vehicles.',
      img: carImage3,
    },
  ];
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const carmodl = [
    {
      id: 1,
      name: 'Ford Fiesta',
      title: 'Economy Car',
      img: threeCar1,
      seats: 5,
      mexanik: 'Automatic',
      years: 21,
      oil: '1-lit / 2.5 km',
      category: 'Compact',
    },
    {
      id: 2,
      name: 'Ford Fiesta',
      title: 'Economy Car',
      img: threeCar2,
      seats: 5,
      mexanik: 'Automatic',
      years: 21,
      oil: '1-lit / 2.5 km',
      category: 'Compact',
    },
    {
      id: 3,
      name: 'Ford Fiesta',
      title: 'Economy Car',
      img: threeCar3,
      seats: 5,
      mexanik: 'Automatic',
      years: 21,
      oil: '1-lit / 2.5 km',
      category: 'Compact',
    },
    {
      id: 4,
      name: 'Ford Fiesta',
      title: 'Economy Car',
      img: threeCar4,
      seats: 5,
      mexanik: 'Automatic',
      years: 21,
      oil: '1-lit / 2.5 km',
      category: 'Compact',
    },
    {
      id: 5,
      name: 'Ford Fiesta',
      title: 'Economy Car',
      img: threeCar5,
      seats: 5,
      mexanik: 'Automatic',
      years: 21,
      oil: '1-lit / 2.5 km',
      category: 'Compact',
    },
    {
      id: 6,
      name: 'Ford Fiesta',
      title: 'Economy Car',
      img: threeCar6,
      seats: 5,
      mexanik: 'Automatic',
      years: 21,
      oil: '1-lit / 2.5 km',
      category: 'Compact',
    },
    {
      id: 7,
      name: 'Lamborghini Huracán',
      title: 'Sport Car',
      img: 'https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/search/model/2025/huracan_sto.png',
      seats: 2,
      mexanik: 'Automatic',
      years: 3,
      oil: '1-lit / 1.8 km',
      category: 'Sports car',
    },
    {
      id: 8,
      name: 'Ferrari F8',
      title: 'Sport Car',
      img: 'https://eminencesupercarhire.co.uk/wp-content/uploads/2024/04/Screenshot_9-removebg-preview.png',
      seats: 2,
      mexanik: 'Automatic',
      years: 2,
      oil: '1-lit / 2 km',
      category: 'Sports car',
    },
    {
      id: 9,
      name: 'Porsche 911',
      title: 'Sport Car',
      img: 'https://pngimg.com/uploads/porsche/porsche_PNG102848.png',
      seats: 2,
      mexanik: 'Automatic',
      years: 4,
      oil: '1-lit / 2.5 km',
      category: 'Sports car',
    },
    {
      id: 10,
      name: 'BMW M4',
      title: 'Sport Car',
      img: 'https://platform.cstatic-images.com/in/v2/stock_photos/981613ec-608c-44f3-adb6-da9504230dd9/877169ea-ff6b-4175-8c64-3e0e4a7f4313.png',
      seats: 4,
      mexanik: 'Automatic',
      years: 3,
      oil: '1-lit / 3 km',
      category: 'Sports car',
    },
    {
      id: 11,
      name: 'Audi R8',
      title: 'Sport Car',
      img: 'https://pngimg.com/uploads/audi/audi_PNG1737.png',
      seats: 2,
      mexanik: 'Automatic',
      years: 3,
      oil: '1-lit / 2 km',
      category: 'Sports car',
    },
    {
      id: 12,
      name: 'Mercedes AMG GT',
      title: 'Sport Car',
      img: 'https://pngimg.com/uploads/mercedes/mercedes_PNG1896.png',
      seats: 2,
      mexanik: 'Automatic',
      years: 4,
      oil: '1-lit / 2.3 km',
      category: 'Sports car',
    },
    {
      id: 13,
      name: 'Mercedes Sprinter',
      title: 'Van',
      img: 'https://assets.mbvans.com/e_trim/Mercedes-Benz-Vans/Sprinter/cargo-van/BYO/2019/MY19_M1CA46_SI_SR_9147_DS',
      seats: 12,
      mexanik: 'Automatic',
      years: 5,
      oil: '1-lit / 4 km',
      category: 'Vans',
    },
    {
      id: 14,
      name: 'Ford Transit',
      title: 'Van',
      img: 'https://e-n-cars.ru/wp-content/uploads/2024/06/ford-transit.webp',
      seats: 12,
      mexanik: 'Manual',
      years: 6,
      oil: '1-lit / 4.2 km',
      category: 'Vans',
    },
    {
      id: 15,
      name: 'Volkswagen Crafter',
      title: 'Van',
      img: 'https://cdn.imagin.studio/getImage?customer=selectcarleasing&angle=28&aspectRatio=1.76&bodySize=l2h2&countryCode=GB&fileType=webp&groundPlaneAdjustment=-1.0&make=VOLKSWAGEN&modelFamily=CRAFTER&modelRange=CRAFTER%20LARGE%20VAN&modelVariant=van&paintDescription=Solid%20-%20Cherry%20red&paintId=6360&powerTrain=Diesel&transmission=Manual&width=440&zoomLevel=50&zoomType=fullscreen',
      seats: 10,
      mexanik: 'Automatic',
      years: 5,
      oil: '1-lit / 4 km',
      category: 'Vans',
    },
    {
      id: 16,
      name: 'Renault Master',
      title: 'Van',
      img: 'https://eurotime.by/upload/iblock/ad1/59ipg1jvzb6vj397fhz9js4toq5o5pzq/ddUVDvYyHyubA2aWwFS7bfu7.png',
      seats: 9,
      mexanik: 'Manual',
      years: 6,
      oil: '1-lit / 4.5 km',
      category: 'Vans',
    },
    {
      id: 17,
      name: 'Peugeot Boxer',
      title: 'Van',
      img: 'https://www.peugeot.lv/content/dam/peugeot/master/b2c/our-range/showroom/e-boxer/2025-02---white-label---boxer/boxer---diesel/Boxer_Fourgon.png?imwidth=768',
      seats: 9,
      mexanik: 'Manual',
      years: 7,
      oil: '1-lit / 4.3 km',
      category: 'Vans',
    },
    {
      id: 18,
      name: 'Fiat Ducato',
      title: 'Van',
      img: 'https://www.covind.it/upload/image/17112-404-original.png',
      seats: 9,
      mexanik: 'Automatic',
      years: 5,
      oil: '1-lit / 4 km',
      category: 'Vans',
    },
  ];

  const correctEmail = 'komilov@gmail.com';
  const correctPassword = '1234';

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === correctEmail && password === correctPassword) {
      alert('Login toppa togri qattan bildiz eee!!!');
      setIsLoginModalOpen(false);
      setEmail('');
      setPassword('');
    } else {
      alert('Email yoki parol noto‘g‘ri!');
    }
  };

  return (
    <CarContext.Provider
      value={{
        navItems,
        reviews,
        CarBrandIcon,
        swervice,
        rental,
        footerData,
        cars1,
        isLoginModalOpen,
        setIsLoginModalOpen,
        email,
        setEmail,
        password,
        setPassword,
        handleLogin,
        carmodl,
      }}
    >
      {children}
    </CarContext.Provider>
  );
};

export const useCar = () => useContext(CarContext);
