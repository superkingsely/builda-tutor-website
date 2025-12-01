import axios from "axios";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export interface ApiCallOptions {
  cache?: RequestCache;
  revalidate?: number;
  appKey?: string;
  useCache?: boolean;
  cacheTTL?: number;
  accessToken?: string;
  useBanksApi?: boolean;
}

export async function apiCall(
  endpoint: string,
  method: string,
  body?: any,
  options?: ApiCallOptions,
  accessToken?: string
) {
  try {
    const headers: any = {
      Accept: "*/*",
    };

    if (accessToken) {
      headers["Authorization"] = `Bearer ${accessToken}`;
    }
    const baseUrl = options?.apiUrl;

    const config: any = {
      method,
      url: `${baseUrl}${endpoint}`,
      headers,
      withCredentials: true,
    };

    if (method !== "GET" && method !== "HEAD" && body) {
      if (body instanceof FormData) {
        delete headers["Content-Type"];
        config.data = body;
      } else {
        headers["Content-Type"] = "application/json";
        config.data = JSON.stringify(body);
      }
    }

    if (method === "GET") {
      if (options?.cache) {
        config.cache = options.cache;
      }
      if (options?.revalidate !== undefined) {
        config.revalidate = options.revalidate;
      }
    }

    const response = await axios(config);
    return response.data;
  } catch (error: any) {
    const status = error?.response?.status;

    axiosInstance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & {
          _retry?: boolean;
        };

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshToken = localStorage.getItem("refreshToken");
            const response = await axios.post(
              `${API_CONFIG.baseURL}/auth/refresh`,
              {
                refreshToken,
              }
            );

            const { token } = response.data;
            localStorage.setItem("token", token);

            // Retry original request
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return axiosInstance(originalRequest);
          } catch (refreshError) {
            // Redirect to login if refresh fails
            if (typeof window !== "undefined") {
              localStorage.removeItem("token");
              localStorage.removeItem("refreshToken");
              window.location.href = "/auth/login";
            }
            return Promise.reject(refreshError);
          }
        }

        // Handle other errors
        return Promise.reject(error);
      }
    );

    if (status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("");
      window.location.href = "/auth/login";
      return new Promise(() => {});
    }

    const errorMessage =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";
    console.log(`Error in ${method} ${endpoint}:`, errorMessage);
    throw new Error(errorMessage);
  }
}
