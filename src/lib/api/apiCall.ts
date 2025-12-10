import axios, { AxiosError } from "axios";
import { getCookie, setCookie, deleteCookie } from "cookies-next";

const apiUrl =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_API_URL
    : "/api/proxy";

export interface ApiCallOptions {
  cache?: RequestCache;
  revalidate?: number;
  appKey?: string;
  useCache?: boolean;
  cacheTTL?: number;
  accessToken?: string;
  apiUrl?: string;
  useProxy?: boolean;
}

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

export async function apiCall<TResponse = any>(
  endpoint: string,
  method: string = "GET",
  body?: any,
  options?: ApiCallOptions
): Promise<TResponse> {
  try {
    const accessToken = options?.accessToken || getCookie("auth_token");

    const headers: any = {
      Accept: "*/*",
      "Content-Type": "application/json",
    };

    if (accessToken) {
      headers["Authorization"] = `Bearer ${accessToken}`;
    }

    const useProxy = options?.useProxy !== false;
    const baseUrl =
      options?.apiUrl || (useProxy ? apiUrl : process.env.NEXT_PUBLIC_API_URL);

    const config: any = {
      method: method.toUpperCase(),
      url: `${baseUrl}${endpoint}`,
      headers,
      withCredentials: true,
    };

    // Handle request body
    if (method !== "GET" && method !== "HEAD" && body) {
      if (body instanceof FormData) {
        delete headers["Content-Type"];
        config.data = body;
      } else {
        config.data = body;
      }
    }

    // Handle query params for GET requests
    if (method === "GET" && body) {
      config.params = body;
    }

    // Cache options for GET requests
    if (method === "GET") {
      if (options?.cache) {
        config.cache = options.cache;
      }
      if (options?.revalidate !== undefined) {
        config.revalidate = options.revalidate;
      }
    }

    // console.log(`📡 [API] ${method} ${config.url}`);

    const response = await axios(config);

    // console.log(`✅ [API] ${method} ${endpoint} - Status: ${response.status}`);

    return response.data as TResponse;
  } catch (error: any) {
    const status = error?.response?.status;
    const isAuthPage =
      typeof window !== "undefined" &&
      window.location.pathname.startsWith("/auth");

    console.error(`❌ [API] ${method} ${endpoint} - Error:`, error.message);

    // Handle 401 Unauthorized - Token refresh
    if (status === 401 && !isAuthPage) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            // Retry with new token
            return apiCall(endpoint, method, body, {
              ...options,
              accessToken: token as string,
            });
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;
      const refreshToken = getCookie("refresh_token");

      if (!refreshToken) {
        deleteCookie("auth_token");
        deleteCookie("refresh_token");
        deleteCookie("user_data");
        if (typeof window !== "undefined") {
          window.location.href = "/auth/login";
        }
        return Promise.reject(error);
      }

      try {
        // Use proxy for refresh token as well
        const useProxy = options?.useProxy !== false;
        const baseUrl = useProxy ? apiUrl : process.env.NEXT_PUBLIC_API_URL;

        const response = await axios.post(`${baseUrl}/auth/refresh-token`, {
          refreshToken,
        });

        const newToken = response.data.data.token;

        setCookie("auth_token", newToken, {
          maxAge: 60 * 60 * 24 * 7,
          path: "/",
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
        });

        processQueue(null, newToken);
        isRefreshing = false;

        // Retry original request with new token
        return apiCall(endpoint, method, body, {
          ...options,
          accessToken: newToken,
        });
      } catch (refreshError) {
        processQueue(refreshError, null);
        isRefreshing = false;

        deleteCookie("auth_token");
        deleteCookie("refresh_token");
        deleteCookie("user_data");
        if (typeof window !== "undefined") {
          window.location.href = "/auth/login";
        }
        return Promise.reject(refreshError);
      }
    }

    // Handle 403 Forbidden
    if (status === 403 && typeof window !== "undefined" && !isAuthPage) {
      window.location.href = "/403";
    }

    const errorMessage =
      error?.response?.data?.responseMsg ||
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";

    console.error(`❌ Error in ${method} ${endpoint}:`, errorMessage);
    throw error;
  }
}
