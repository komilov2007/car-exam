import { GoNorthStar } from 'react-icons/go';
import { useCar } from '../context/CarContext';
import { FaSignOutAlt, FaMoon } from 'react-icons/fa';

export default function Header() {
  const {
    isLoginModalOpen,
    setIsLoginModalOpen,
    email,
    setEmail,
    password,
    setPassword,
    handleLogin,
  } = useCar();

  return (
    <div className="w-full bg-white px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
      <span className="text-gray-800 font-medium text-sm sm:text-base">
        +1 855 420 0000
      </span>
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
        <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
          <FaMoon />
        </button>
        <button
          onClick={() => setIsLoginModalOpen(true)}
          className="bg-green-600 flex items-center gap-2 text-white px-4 sm:px-5 py-2 rounded-full hover:bg-green-700 transition font-medium whitespace-nowrap"
        >
          Login <FaSignOutAlt />
        </button>
      </div>
      {isLoginModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="absolute inset-0 bg-blur bg-opacity-40 backdrop-blur-sm"></div>
          <div className="relative bg-white rounded-xl p-6 sm:p-8 w-11/12 sm:w-96 z-10">
            <button
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 font-bold"
            >
              <GoNorthStar />
            </button>
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">Login</h2>
            <form
              onSubmit={handleLogin}
              className="flex flex-col gap-3 sm:gap-4"
            >
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
              <button
                type="submit"
                className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
