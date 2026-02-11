import axios from "axios";

// هنا بنحدد الـ base URL للـ API
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Accept: "application/json",
  },
});

// لو فيه توكن محفوظ في localStorage، نضيفه لكل request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // لو حطيتِ توكن بعد تسجيل الدخول
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
