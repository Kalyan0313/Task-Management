// Simple auth utilities

// Token management
export const tokenUtils = {
  getToken: () => localStorage.getItem('token'),
  setToken: (token) => localStorage.setItem('token', token),
  removeToken: () => localStorage.removeItem('token'),
  hasToken: () => !!localStorage.getItem('token')
};

// Simple validation
export const validationUtils = {
  isValidEmail: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  isValidPassword: (password) => password && password.length >= 6,
  isValidName: (name) => name && name.trim().length >= 2,
  isValidPrice: (price) => !isNaN(price) && parseFloat(price) > 0
};
