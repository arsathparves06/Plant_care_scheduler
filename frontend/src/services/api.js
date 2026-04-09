import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Token added to request');
    } else {
      console.log('No token found in localStorage');
    }
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data);
    if (error.response?.status === 403) {
      console.log('403 error - clearing token and redirecting to login');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/signin', credentials),
  register: (userData) => api.post('/auth/signup', userData),
};

export const plantAPI = {
  getPlants: () => api.get('/plants'),
  createPlant: (plant) => api.post('/plants', plant),
  updatePlant: (id, plant) => api.put(`/plants/${id}`, plant),
  deletePlant: (id) => api.delete(`/plants/${id}`),
};

export const taskAPI = {
  getTasks: () => api.get('/care-tasks'),
  createTask: (task) => api.post('/care-tasks', task),
  updateTask: (id, task) => api.put(`/care-tasks/${id}`, task),
  completeTask: (id) => api.put(`/care-tasks/${id}/complete`),
  deleteTask: (id) => api.delete(`/care-tasks/${id}`),
};

export default api;