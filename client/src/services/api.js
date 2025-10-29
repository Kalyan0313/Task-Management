// Simple API service
const API_BASE_URL = 'http://localhost:5000/api';

// Simple API request
const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'x-access-token': token })
    },
    ...options
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }
    
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Auth API
export const authAPI = {
  login: async (email, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },

  register: async (name, email, password) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });
  }
};

// Items API
export const itemsAPI = {
  getItems: async () => {
    return apiRequest('/items');
  },

  createItem: async (itemData) => {
    return apiRequest('/items', {
      method: 'POST',
      body: JSON.stringify(itemData)
    });
  },

  updateItem: async (id, itemData) => {
    return apiRequest(`/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(itemData)
    });
  },

  deleteItem: async (id) => {
    return apiRequest(`/items/${id}`, {
      method: 'DELETE'
    });
  }
};
