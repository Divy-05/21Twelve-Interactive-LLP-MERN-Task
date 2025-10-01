import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-xl font-bold">ShopApp</div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-gray-300">Welcome, {user.full_name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition duration-200 cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex space-x-2">
                <a
                  href="/login"
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition duration-200 cursor-pointer"
                >
                  Login
                </a>
                <a
                  href="/register"
                  className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition duration-200 cursor-pointer"
                >
                  Register
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;