import axios from 'axios';

// ✅ IP configurado automaticamente
// Seu IP Wi-Fi atual: 192.168.18.182
// Certifique-se de que seu celular está na mesma rede Wi-Fi
// Expo rodando na porta 8082

const API_BASE_URL = "http://192.168.18.182:3000"; // ✅ SEU IP LOCAL

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 segundos
});

// Interceptor para logs (útil para debug)
api.interceptors.request.use(request => {
  console.log('🚀 API Request:', request.method?.toUpperCase(), request.url);
  return request;
});

api.interceptors.response.use(
  response => {
    console.log('✅ API Response:', response.status, response.config.url);
    return response;
  },
  error => {
    console.log('❌ API Error:', error.message);
    return Promise.reject(error);
  }
);

export default api;