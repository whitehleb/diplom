import axios from 'axios';

const api = axios.create({
  baseURL: '/api/',
});

api.interceptors.request.use((config) => {
    const authString = localStorage.getItem('authTokens');
    if (authString) {
        const tokens = JSON.parse(authString);
        config.headers.Authorization = `Bearer ${tokens.access}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (localStorage.getItem('authTokens')) {
        localStorage.removeItem('authTokens');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
