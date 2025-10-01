import React, { useState, useEffect } from 'react';
import { shopAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import AddProductModal from './AddProductModal';
import UpdateProductModal from './UpdateProductModal';

const ShopProducts = ({ shop, onBack }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showUpdateProduct, setShowUpdateProduct] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    if (shop) {
      fetchProducts();
    }
  }, [shop]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await shopAPI.getShopProducts(shop._id);
      if (data.message) {
        setError(data.message);
      } else {
        setProducts(data);
      }
    } catch (err) {
      setError('Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleProductAdded = () => {
    setShowAddProduct(false);
    fetchProducts();
  };

  const handleProductUpdated = () => {
    setShowUpdateProduct(false);
    setSelectedProduct(null);
    fetchProducts();
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setShowUpdateProduct(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <button
            onClick={onBack}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg mb-4 transition duration-200"
          >
            ← Back to Shops
          </button>
          <h1 className="text-2xl font-bold text-gray-800">{shop.name} - Products</h1>
          <p className="text-gray-600">{shop.description}</p>
        </div>
        
        {user && (
          <button
            onClick={() => setShowAddProduct(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition duration-200"
          >
            Add Product
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-lg shadow-md border border-gray-200"
          >
            {product.photo && (
              <img
                src={`http://localhost:5000${product.photo}`}
                alt={product.name}
                className="w-full h-48 object-cover rounded-t-lg"
              />
            )}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {product.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                {product.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-green-600">
                  ${product.price}
                </span>
                <span className={`px-2 py-1 rounded text-sm ${
                  product.countInStock > 0 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.countInStock > 0 ? `${product.countInStock} in stock` : 'Out of stock'}
                </span>
              </div>
              {user && (
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => handleEditProduct(product)}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded text-sm transition duration-200"
                  >
                    Edit
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && !loading && (
        <div className="text-center py-8 text-gray-500">
          No products available in this shop.
        </div>
      )}

      {showAddProduct && (
        <AddProductModal
          shopId={shop._id}
          onClose={() => setShowAddProduct(false)}
          onProductAdded={handleProductAdded}
        />
      )}

      {showUpdateProduct && selectedProduct && (
        <UpdateProductModal
          product={selectedProduct}
          onClose={() => setShowUpdateProduct(false)}
          onProductUpdated={handleProductUpdated}
        />
      )}
    </div>
  );
};

export default ShopProducts;