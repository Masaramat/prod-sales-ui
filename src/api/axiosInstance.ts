import axios from "axios";
import { store } from "../store";
import { logout, loginSuccess } from "../features/auth/authSlice";

const api = axios.create({
  baseURL: "http://localhost:9091/api/v1/", // change to your backend
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Optional: call refresh token API
      try {
        const refreshResponse = await axios.post(
          "http://localhost:4000/api/auth/refresh",
          {},
          { headers: { Authorization: `Bearer ${store.getState().auth.token}` } }
        );

        const { token: newToken } = refreshResponse.data;
        const user = store.getState().auth.user;
        store.dispatch(loginSuccess({ token: newToken, user: user! }));

        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        store.dispatch(logout());
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
