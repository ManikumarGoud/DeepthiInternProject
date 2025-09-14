import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const loginApi = (credentials) => {
  return axios.post(`${API_URL}/auth/login`, credentials);
};

export const registerApi = (userData) => {
  return axios.post(`${API_URL}/auth/register`, userData);
};
