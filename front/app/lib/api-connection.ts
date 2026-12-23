// front/app/lib/api.server.ts
import "server-only";
import { type ApiResponse } from '@el-arca/shared/types/api';
import { QueryParams } from "../types/query-params";

export async function apiFetch<T>(
  path: `/api/${string}`,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL is required");

  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  const response = await fetch(new URL(path, baseUrl), {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`Express request failed (${response.status}): ${path}`);
  }

  return response.json();
}

export async function apiFetchData<T>(
  path: `/api/${string}`,
  options: RequestInit = {},
): Promise<T> {
  const response = await apiFetch<T>(path, options);

  if (!response.success) {
    throw new Error(response.message);
  }

  return response.data;
}

export async function apiPost<T>(
  path: `/api/${string}`,
  body: Object,
  options: RequestInit = {}
  
): Promise<ApiResponse<T>> {
  let response = await apiPostRaw(path,body,options);
  return response.json();
}

export async function apiPostRaw<T>(
  path: `/api/${string}`,
  body: Object,
  options: RequestInit = {}
): Promise<Response>{
  console.log(path)
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL is required");

  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");
  // console.log(new URL(path, baseUrl))
  const response = await fetch(new URL(path, baseUrl), {
    method: "POST",
    ...options,
    headers,
    body: JSON.stringify(body)
  });
  return response
}

export function generateQueryParams(params: QueryParams){
  const query = new URLSearchParams();
  Object.keys(params).forEach( key => {
    query.append(key, params[key]);
  })
  return  query.toString();
}
