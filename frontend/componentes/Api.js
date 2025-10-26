import axios from 'axios';

// Configuração da API
const api = axios.create({
  baseURL: 'http://localhost:3000', // URL do seu backend
  timeout: 5000, // 5 segundos de timeout
});

export default api;