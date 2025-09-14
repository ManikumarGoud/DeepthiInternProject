import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const registerCompany = (data, token) =>
  axios.post(`${API_BASE}/company/register`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getCompanyProfile = (token) =>
  axios.get(`${API_BASE}/company/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateCompanyProfile = (data, token) =>
  axios.put(`${API_BASE}/company/profile`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const uploadLogo = (formData, token) =>
  axios.post(`${API_BASE}/company/upload-logo`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  });

export const uploadBanner = (formData, token) =>
  axios.post(`${API_BASE}/company/upload-banner`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  });
