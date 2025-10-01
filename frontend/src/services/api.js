const API_BASE = 'http://localhost:5000/api';

// Helper function to get headers with auth token
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? token : '',
  };
};

// User APIs
export const userAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return await response.json();
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return await response.json();
  },
};

// Shop APIs
export const shopAPI = {
  getAllShops: async () => {
    const response = await fetch(`${API_BASE}/shops/getallshop`);
    return await response.json();
  },

  getShopProducts: async (shopId) => {
    const response = await fetch(`${API_BASE}/shops/getShopProducts/${shopId}`);
    return await response.json();
  },

  createShop: async (shopData) => {
    const response = await fetch(`${API_BASE}/shops/createshop`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(shopData),
    });
    return await response.json();
  },

  updateShop: async (shopId, shopData) => {
    const response = await fetch(`${API_BASE}/shops/updateshop/${shopId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(shopData),
    });
    return await response.json();
  },
};

// Product APIs
export const productAPI = {
  createProduct: async (formData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE}/products/createproduct`, {
      method: 'POST',
      headers: {
        'Authorization': token ? token : '',
      },
      body: formData,
    });
    return await response.json();
  },

  updateProduct: async (productId, formData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE}/products/updateproduct/${productId}`, {
      method: 'PUT',
      headers: {
        'Authorization': token ? token : '',
      },
      body: formData,
    });
    return await response.json();
  },
};