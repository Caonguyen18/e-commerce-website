import axios from "axios";
import type { InternalAxiosRequestConfig, AxiosRequestConfig } from "axios";
import { getAccessToken, getRefreshToken, isAccessTokenExpired, refreshAccessToken, clearTokens } from "../utils/tokenService";

const axiosClient = axios.create({
  baseURL: "http://localhost:3001",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});

// Request: đính kèm access token nếu có
axiosClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  let accessToken: string | null = getAccessToken();
  if (!accessToken || isAccessTokenExpired()) {
    const refreshed = refreshAccessToken();
    accessToken = refreshed ? refreshed : null;
  }
  if (accessToken) {
    config.headers = config.headers || {};
    (config.headers as Record<string, string>).Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Response: unwrap data và xử lý 401 để thử refresh + retry (mock)
axiosClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest: AxiosRequestConfig & { _retry?: boolean } = error.config;
    const status = error?.response?.status;

    if (status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;
      const rt = getRefreshToken();
      if (rt) {
        const newAccess = refreshAccessToken();
        if (newAccess) {
          originalRequest.headers = originalRequest.headers || {};
          (originalRequest.headers as Record<string, string>)["Authorization"] = `Bearer ${newAccess}`;
          return axiosClient(originalRequest);
        }
      }
      clearTokens();
    }

    console.error("API error:", error);
    throw error;
  }
);

export default axiosClient as {
  get<T>(url: string): Promise<T>;
  post<T>(url: string, data?: unknown): Promise<T>;
  put<T>(url: string, data?: unknown): Promise<T>;
  delete<T>(url: string): Promise<T>;
};
