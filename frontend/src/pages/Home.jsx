import React, { useState } from 'react';
import ShopList from '../components/ShopList';
import ShopProducts from '../components/ShopProducts';
import { useAuth } from '../context/AuthContext';
import AddShopModal from '../components/AddShopModal';

const Home = () => {
  const [selectedShop, setSelectedShop] = useState(null);
  const [showAddShop, setShowAddShop] = useState(false);
  const { user } = useAuth();

  const handleShopSelect = (shop) => {
    setSelectedShop(shop);
  };

  const handleBackToShops = () => {
    setSelectedShop(null);
  };

  const handleShopAdded = () => {
    setShowAddShop(false);
  };

  const handleShopUpdated = () => {
    console.log('Shop updated successfully');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {selectedShop ? selectedShop.name : 'Welcome to ShopApp'}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {selectedShop 
              ? 'Browse products from this shop' 
              : 'Discover amazing shops and their products'
            }
          </p>
        </div>

        {!selectedShop && user && (
          <div className="text-center mb-6">
            <button
              onClick={() => setShowAddShop(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition duration-200 cursor-pointer"
            >
              Add Your Shop
            </button>
          </div>
        )}

        {selectedShop ? (
          <ShopProducts shop={selectedShop} onBack={handleBackToShops} />
        ) : (
          <ShopList onShopSelect={handleShopSelect} onShopUpdated={handleShopUpdated} />
        )}

        {showAddShop && (
          <AddShopModal
            onClose={() => setShowAddShop(false)}
            onShopAdded={handleShopAdded}
          />
        )}
      </div>
    </div>
  );
};

export default Home;