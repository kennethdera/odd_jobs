import axios from "axios";
import { DB_BASE_URL } from "./constants";

const instance = axios.create({
    baseURL: DB_BASE_URL + '/'
});

// Interceptor to adjust paths for Django REST API (strip leading /, handle .json)
instance.interceptors.request.use((config) => {
    if (config.url) {
        if (/\\.json$/.test(config.url)) {
            config.url = config.url.replace(/\\.json$/, '');
        }
    }
    return config;
});

// Auth interceptor
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - clear invalid tokens on 401
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.dispatchEvent(new Event('authLogout'));
    }
    return Promise.reject(error);
  }
);

export default instance;
