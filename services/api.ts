import axios from 'axios';

// Ensure this matches your server port
const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  register: (data: any) => api.post('/register', data),
  login: (data: any) => api.post('/login', data),
};

export const skinAPI = {
  analyze: (data: { userId?: string, image: string }) => api.post('/analyze', data),
  recommend: (data: { skinType: string, budget: number }) => api.post('/recommend', data),
};

export const chatAPI = {
  sendMessage: (message: string) => api.post('/chat', { message }),
};

export default api;
