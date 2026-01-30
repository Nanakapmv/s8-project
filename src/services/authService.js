// src/services/authService.js
import axios from "axios";

const API_URL = "https://your-backend-api.com"; // replace with your backend URL

export const loginUser = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  return response.data; // expected { token, user }
};

export const registerUser = async (name, email, password) => {
  const response = await axios.post(`${API_URL}/signup`, { name, email, password });
  return response.data;
};
