import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response
      ? `Error ${error.response.status}: ${error.response.statusText}`
      : 'No se pudo conectar con el servidor API. Verifica que json-server esté activo.';
    return Promise.reject(new Error(message));
  }
);

export default api;