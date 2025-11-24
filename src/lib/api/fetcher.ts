import { getCookie } from "cookies-next/client";
import api from "./axios-instance";

interface FetcherOptions {
  method?: "get" | "post" | "put" | "delete" | "patch";
  body?: unknown;
  params?: Record<string, any>;
  headers?: Record<string, string>;
}

export async function fetcher<TResponse>(
  url: string,
  options?: FetcherOptions
): Promise<TResponse> {
  const token = getCookie("auth_token");

  const res = await api.request<TResponse>({
    url,
    method: options?.method ?? "get",
    data: options?.body,
    params: options?.params,
    headers: {
      ...options?.headers,
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  return res.data;
}
