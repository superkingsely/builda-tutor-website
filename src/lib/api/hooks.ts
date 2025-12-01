import {
  useQuery,
  useMutation,
  UseQueryOptions,
  UseMutationOptions,
  QueryKey,
} from "@tanstack/react-query";
import { apiCall } from "./apiCall";
import { AxiosError } from "axios";

export interface ApiError {
  responseCode: number;
  errors?: Record<string, string[]>;
  responseMsg?: string;
  message?: string;
  responseData?: string;
}

// Generic Query Hook using apiCall
export function useApiQuery<TResponse>(
  key: QueryKey,
  url: string,
  options?: Omit<
    UseQueryOptions<TResponse, AxiosError<ApiError>>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery<TResponse, AxiosError<ApiError>>({
    queryKey: key,
    queryFn: () => apiCall<TResponse>(url, "GET"),
    ...options,
  });
}

// Generic Mutation Hook using apiCall
export function useApiMutation<TResponse, TVariables = unknown>(
  url: string | ((variables: TVariables) => string),
  method: "POST" | "PUT" | "PATCH" | "DELETE" = "POST",
  options?: Omit<
    UseMutationOptions<TResponse, AxiosError<ApiError>, TVariables>,
    "mutationFn"
  >
) {
  return useMutation<TResponse, AxiosError<ApiError>, TVariables>({
    mutationFn: (variables) => {
      const endpoint = typeof url === "function" ? url(variables) : url;
      return apiCall<TResponse>(endpoint, method, variables);
    },
    ...options,
  });
}

// Search Hook with Debouncing using apiCall
export function useApiSearch<TResponse>(
  key: QueryKey,
  url: string,
  searchTerm: string,
  debounceMs: number = 500,
  options?: Omit<
    UseQueryOptions<TResponse, AxiosError<ApiError>>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery<TResponse, AxiosError<ApiError>>({
    queryKey: [...key, searchTerm],
    queryFn: () =>
      apiCall<TResponse>(url, "GET", {
        search: searchTerm,
      }),
    enabled: searchTerm.length >= 2,
    staleTime: debounceMs,
    ...options,
  });
}

// Paginated Query Hook using apiCall
export function useApiPagination<TResponse>(
  key: QueryKey,
  url: string,
  page: number = 1,
  limit: number = 10,
  options?: Omit<
    UseQueryOptions<TResponse, AxiosError<ApiError>>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery<TResponse, AxiosError<ApiError>>({
    queryKey: [...key, page, limit],
    queryFn: () =>
      apiCall<TResponse>(url, "GET", {
        page,
        limit,
      }),
    ...options,
  });
}
