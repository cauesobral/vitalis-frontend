import axios from 'axios';

// Base URL da API Spring Boot. application.properties não define server.port,
// então o backend sobe na porta padrão 8080.
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// O GlobalExceptionHandler do backend sempre devolve { timestamp, status, error }
// em respostas de erro (400/500). Normalizamos isso aqui para que as telas só
// precisem ler err.message, sem se preocupar com a forma do payload.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const backendMessage = error.response?.data?.error;
    const message =
      backendMessage ||
      error.message ||
      'Erro inesperado ao comunicar com o servidor.';

    return Promise.reject({
      message,
      status: error.response?.status ?? null,
      original: error,
    });
  }
);

export default apiClient;
