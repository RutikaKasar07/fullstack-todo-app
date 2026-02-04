import axios from 'axios';

// Base URL = backend server address
const api = axios.create({
  baseURL: 'http://localhost:5000/api/tasks', // तुझा backend URL
});

export default api;
