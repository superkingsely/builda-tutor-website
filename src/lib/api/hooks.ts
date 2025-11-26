import {
  useQuery,
  useMutation,
  UseQueryOptions,
  UseMutationOptions,
  QueryKey,
} from "@tanstack/react-query";
import { fetcher } from "./fetcher";
import { AxiosError } from "axios";

export interface ApiError {
  //message: string;
  responseCode: number;
  errors?: Record<string, string[]>;
  responseMsg?: string;
}

// Generic Query Hook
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
    queryFn: () => fetcher<TResponse>(url),
    ...options,
  });
}

// Generic Mutation Hook
export function useApiMutation<TResponse, TVariables = unknown>(
  url: string | ((variables: TVariables) => string),
  method: "post" | "put" | "patch" | "delete" = "post",
  options?: Omit<
    UseMutationOptions<TResponse, AxiosError<ApiError>, TVariables>,
    "mutationFn"
  >
) {
  return useMutation<TResponse, AxiosError<ApiError>, TVariables>({
    mutationFn: (variables, _context) => {
      // <--- add _context
      const endpoint = typeof url === "function" ? url(variables) : url;

      return fetcher<TResponse>(endpoint, {
        method,
        body: variables,
      });
    },
    ...options,
  });
}

// Search Hook with Debouncing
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
      fetcher<TResponse>(url, {
        params: { search: searchTerm },
      }),
    enabled: searchTerm.length >= 2,
    staleTime: debounceMs,
    ...options,
  });
}

// Paginated Query Hook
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
      fetcher<TResponse>(url, {
        params: { page, limit },
      }),
    ...options,
  });
}
