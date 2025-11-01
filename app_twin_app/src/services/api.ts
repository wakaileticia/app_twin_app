import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DEFAULT_API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: DEFAULT_API_URL,
  timeout: 8000,
});

// Intercepta cada requisição e adiciona o token automaticamente
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const setApiUrl = (url: string) => {
  api.defaults.baseURL = url;
};

export default api;
