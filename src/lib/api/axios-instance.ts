import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { getCookie, setCookie, deleteCookie } from "cookies-next";
import { apiConfig } from "./config";

const api = axios.create({
  baseURL: apiConfig.baseUrl,
  timeout: apiConfig.timeout,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Request Interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getCookie("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    const isAuthPage =
      typeof window !== "undefined" &&
      (window.location.pathname.startsWith("/auth") ||
        window.location.pathname === "/");

    // Handle 401 Unauthorized
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isAuthPage
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = getCookie("refresh_token");

      if (!refreshToken) {
        clearAuthData();
        redirectToLogin();
        return Promise.reject(error);
      }

      try {
        const response = await axios.post(
          `${apiConfig.baseUrl}${apiConfig.endpoints.auth.refreshToken}`,
          { refreshToken }
        );

        const newToken = response.data.data.token;

        setCookie("auth_token", newToken, {
          maxAge: 60 * 60 * 24 * 7,
          path: "/",
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
        });

        processQueue(null, newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        clearAuthData();
        redirectToLogin();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Handle 403 Forbidden
    if (error.response?.status === 403 && !isAuthPage) {
      if (typeof window !== "undefined") {
        window.location.href = "/403";
      }
    }

    return Promise.reject(error);
  }
);

// Helper functions
const clearAuthData = () => {
  deleteCookie("auth_token");
  deleteCookie("refresh_token");
  deleteCookie("user_data");
  deleteCookie("user_role");
};

const redirectToLogin = () => {
  if (typeof window !== "undefined") {
    window.location.href = "/auth/login";
  }
};

export default api;
