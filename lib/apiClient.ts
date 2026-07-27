import axios from "axios";
import { getAccessToken, getRefreshToken, saveTokens, clearTokens } from "./tokenStorage";

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api/v1";

export const apiClient = axios.create({ baseURL, timeout: 15000 });

const publicEndpoints = ["/auth/login", "/auth/register", "/auth/verify", "/auth/refresh"];

apiClient.interceptors.request.use((config) => {
  const isPublic = publicEndpoints.some((path) => config.url?.includes(path));
  if (!isPublic) {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

let onAuthFailure: (() => void) | null = null;
export const setOnAuthFailure = (handler: (() => void) | null) => {
  onAuthFailure = handler;
};

let refreshPromise: Promise<string | null> | null = null;

const refreshAccessToken = async (): Promise<string | null> => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  try {
    const { data } = await axios.post(`${baseURL}/auth/refresh`, { refreshToken });
    const { accessToken, refreshToken: newRefreshToken } = data.data;
    saveTokens(accessToken, newRefreshToken);
    return accessToken as string;
  } catch {
    return null;
  }
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const isPublic = publicEndpoints.some((path) => originalRequest?.url?.includes(path));

    if (error.response?.status === 401 && !isPublic && !originalRequest._retry) {
      originalRequest._retry = true;

      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }

      const newAccessToken = await refreshPromise;
      if (newAccessToken) {
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);
      }

      clearTokens();
      onAuthFailure?.();
    }

    return Promise.reject(error);
  },
);
