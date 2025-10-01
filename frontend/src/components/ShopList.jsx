import React, { useState, useEffect } from 'react';
import { shopAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import UpdateShopModal from './UpdateShopModal';

const ShopList = ({ onShopSelect, onShopUpdated }) => {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUpdateShop, setShowUpdateShop] = useState(false);
  const [selectedShop, setSelectedShop] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchShops();
  }, []);

  const fetchShops = async () => {
    try {
      setLoading(true);
      const data = await shopAPI.getAllShops();
      if (data.message) {
        setError(data.message);
      } else {
        setShops(data);
      }
    } catch (err) {
      setError('Failed to fetch shops');
      console.error('Error fetching shops:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditShop = (shop, e) => {
    e.stopPropagation(); 
    setSelectedShop(shop);
    setShowUpdateShop(true);
  };

  const handleShopUpdated = () => {
    setShowUpdateShop(false);
    setSelectedShop(null);
    fetchShops(); 
    if (onShopUpdated) {
      onShopUpdated(); 
    }
  };

  const isOwner = (shop) => {
    return user && shop.owner === user._id;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-600">
        {error}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {shops.map((shop) => (
          <div
            key={shop._id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-200 cursor-pointer border border-gray-200 relative"
            onClick={() => onShopSelect(shop)}
          >
            {isOwner(shop) && (
              <button
                onClick={(e) => handleEditShop(shop, e)}
                className="absolute top-3 right-3 bg-gray-600 hover:bg-gray-700 text-white p-2 rounded-full transition duration-200 z-10"
                title="Edit Shop"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
            )}

            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {shop.name}
              </h3>
              <p className="text-gray-600 mb-4">
                {shop.description || 'No description available'}
              </p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                {/* <span>Products: {shop.products?.length || 0}</span> */}
                <div className="flex items-center space-x-2">
                  {isOwner(shop) && (
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                      Your Shop
                    </span>
                  )}
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showUpdateShop && selectedShop && (
        <UpdateShopModal
          shop={selectedShop}
          onClose={() => setShowUpdateShop(false)}
          onShopUpdated={handleShopUpdated}
        />
      )}
    </>
  );
};

export default ShopList;