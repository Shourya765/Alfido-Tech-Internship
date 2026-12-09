import axios from 'axios';

// withCredentials lets the browser send/receive the httpOnly JWT cookie
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
});

export const errMsg = (err) => err.response?.data?.message || err.message || 'Something went wrong';

export default api;
