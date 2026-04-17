import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
  try {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const parsedUser = JSON.parse(userInfo);
      if (parsedUser && parsedUser.token) {
        req.headers.Authorization = `Bearer ${parsedUser.token}`;
      }
    }
  } catch (err) {
    console.error('Error parsing userInfo from localStorage:', err);
  }
  return req;
});

export default API;
