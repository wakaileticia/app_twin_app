import axios from 'axios';

const DEFAULT_API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: DEFAULT_API_URL,
  timeout: 8000,
});

export const setApiUrl = (url: string) => {
  api.defaults.baseURL = url;
};

export default api;
