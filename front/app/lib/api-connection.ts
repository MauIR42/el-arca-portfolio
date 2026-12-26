// front/app/lib/api.server.ts
import "server-only";
import { type ApiResponse } from '@el-arca/shared/types/api';
import { QueryParams } from "../types/query-params";
import { getSession } from "./sessions";

type MutationMethod = "POST" | "PATCH" | "PUT";

type ApiRequestOptions = RequestInit & {
    authenticated?: boolean;
};

export async function apiFetch<T>(
  path: `/api/${string}`,
  options: ApiRequestOptions = {},
): Promise<ApiResponse<T>> {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL is required");
  const headers = await buildHeaders(options);
  headers.set("Accept", "application/json");
  const response = await fetch(new URL(path, baseUrl), {
    method: options.method ?? 'GET',
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`Express request failed (${response.status}): ${path} ${options.method }`);
  }

  return response.json();
}

export async function apiFetchData<T>(
  path: `/api/${string}`,
  options: ApiRequestOptions = {},

): Promise<T> {
  const response = await apiFetch<T>(path, options);

  if (!response.success) {
    throw new Error(response.message);
  }

  return response.data;
}

export async function apiPatch<T>(
  path: `/api/${string}`,
  body: Object,
  options: ApiRequestOptions = {}
  
): Promise<ApiResponse<T>> {
  let response = await apiRaw(path,body,options, 'PATCH');
  return response.json();
}

export async function apiPost<T>(
  path: `/api/${string}`,
  body: Object,
  options: ApiRequestOptions = {}
  
): Promise<ApiResponse<T>> {
  let response = await apiRaw(path,body,options);
  return response.json();
}

export async function apiDelete<T>(
  path: `/api/${string}`,
  options: ApiRequestOptions = {}
  
): Promise<ApiResponse<T>> {
  // options.method = "DELETE"
  let response = await apiFetch<T>(path,options);
  return response;
}

export async function apiRaw<T>(
  path: `/api/${string}`,
  body: Object,
  options: ApiRequestOptions = {},
  method: MutationMethod = "POST"
): Promise<Response>{
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL is required");
  const headers = await buildHeaders(options);
  headers.set("Content-Type", "application/json");
  const response = await fetch(new URL(path, baseUrl), {
    method,
    ...options,
    headers,
    body: JSON.stringify(body)
  });
  return response
}

export function generateQueryParams(params: QueryParams){
  const query = new URLSearchParams();
  Object.keys(params).forEach( key => {
    query.append(key, params[key] as string);
  })
  return  query.toString();
}

async function buildHeaders(options: ApiRequestOptions) {
    console.log(options)
    const headers = new Headers(options.headers);

    headers.set("Accept", "application/json");

    if (options.authenticated) {
        const session = await getSession();

        if (session) {
            headers.set(
                "Cookie",
                `connect.sid=${encodeURIComponent(session)}`
            );
        }
    }

    return headers;
}
