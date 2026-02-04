import { memo, useState } from 'react';
import { useCar } from '../context/CarContext';
import { FaUser, FaPlus, FaTimes, FaEdit } from 'react-icons/fa';
import { Mexanik, Years } from '../assets/icons';
import { BiSolidDroplet } from 'react-icons/bi';

const ChooseItem = () => {
  const { carmodl } = useCar();
  const [cars, setCars] = useState(carmodl);
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCarId, setEditingCarId] = useState(null);

  const [newCar, setNewCar] = useState({
    name: '',
    title: '',
    img: '',
    seats: '',
    mexanik: '',
    years: '',
    oil: '',
    category: 'Vans',
  });

  const categories = ['All', 'Compact', 'Sports car', 'Vans'];

  const handleViewAll = () => setVisibleCount((prev) => prev + 6);

  const resetForm = () => {
    setNewCar({
      name: '',
      title: '',
      img: '',
      seats: '',
      mexanik: '',
      years: '',
      oil: '',
      category: 'Vans',
    });
    setEditingCarId(null);
  };

  const handleAddCarClick = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleEditCar = (car) => {
    setNewCar({
      name: car.name,
      title: car.title,
      img: car.img,
      seats: car.seats,
      mexanik: car.mexanik,
      years: car.years,
      oil: car.oil,
      category: car.category,
    });
    setEditingCarId(car.id);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCar((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveCar = () => {
    if (editingCarId) {
      // ✏️ EDIT
      setCars((prev) =>
        prev.map((car) =>
          car.id === editingCarId
            ? {
                ...car,
                ...newCar,
                seats: +newCar.seats,
                years: +newCar.years,
              }
            : car
        )
      );
    } else {
      // ➕ ADD
      setCars((prev) => [
        {
          ...newCar,
          id: Date.now(),
          seats: +newCar.seats,
          years: +newCar.years,
        },
        ...prev,
      ]);
    }

    handleModalClose();
  };

  const handleDeleteCar = (id) => {
    setCars((prev) => prev.filter((car) => car.id !== id));
  };

  const filteredCars =
    selectedCategory === 'All'
      ? cars
      : cars.filter((car) => car.category === selectedCategory);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`border rounded-[30px] px-6 py-2 transition
              ${
                selectedCategory === cat
                  ? 'bg-[#299764] text-white'
                  : 'hover:bg-[#299764] hover:text-white'
              }`}
          >
            {cat}
          </button>
        ))}

        <button
          onClick={handleAddCarClick}
          className="border rounded-[30px] px-6 py-2 flex items-center gap-2 hover:bg-[#299764] hover:text-white transition"
        >
          Add Car <FaPlus />
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCars.slice(0, visibleCount).map((item) => (
          <div
            key={item.id}
            className="bg-[#F5F5F5] rounded-[16px] p-5 shadow hover:shadow-lg transition relative"
          >
            <div className="absolute top-3 right-3 flex gap-2">
              <button
                onClick={() => handleEditCar(item)}
                className="text-blue-600 hover:text-blue-800"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => handleDeleteCar(item.id)}
                className="text-red-600 hover:text-red-800"
              >
                <FaTimes />
              </button>
            </div>

            <h1 className="font-semibold text-xl">{item.name}</h1>
            <p className="text-gray-500 mb-3">{item.title}</p>

            <img
              src={item.img}
              alt={item.name}
              className="w-full h-48 object-contain mb-4"
            />

            <div className="space-y-3">
              <div className="flex justify-between">
                <div className="flex items-center gap-2">
                  <FaUser className="text-green-600" />
                  <span>{item.seats} Seats</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mexanik />
                  <span>{item.mexanik}</span>
                </div>
              </div>

              <div className="flex justify-between">
                <div className="flex items-center gap-2">
                  <Years />
                  <span>{item.years}+ Years</span>
                </div>
                <div className="flex items-center gap-2">
                  <BiSolidDroplet />
                  <span>{item.oil}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {visibleCount < filteredCars.length && (
        <button
          onClick={handleViewAll}
          className="block mx-auto mt-10 bg-[#299764] text-white px-10 py-3 rounded-full hover:bg-green-700 transition"
        >
          View all cars
        </button>
      )}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[90%] sm:w-[500px] relative">
            <button
              onClick={handleModalClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-600"
            >
              <FaTimes />
            </button>

            <h2 className="text-xl font-semibold mb-4">
              {editingCarId ? 'Edit Car' : 'Add New Car'}
            </h2>

            <div className="grid gap-3">
              {['name', 'title', 'img', 'seats', 'mexanik', 'years', 'oil'].map(
                (field) => (
                  <input
                    key={field}
                    name={field}
                    value={newCar[field]}
                    onChange={handleInputChange}
                    type={
                      field === 'seats' || field === 'years' ? 'number' : 'text'
                    }
                    placeholder={field.toUpperCase()}
                    className="border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 outline-none"
                  />
                )
              )}
            </div>

            <button
              onClick={handleSaveCar}
              className="mt-4 w-full bg-[#299764] text-white py-2 rounded hover:bg-green-700 transition"
            >
              {editingCarId ? 'Update Car' : 'Save Car'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default memo(ChooseItem);
