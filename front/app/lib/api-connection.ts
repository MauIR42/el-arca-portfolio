// front/app/lib/api.server.ts
import "server-only";

export async function apiFetch<T>(
  path: `/api/${string}`,
  options: RequestInit = {},
): Promise<T> {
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

  return response.json() as Promise<T>;
}

export async function apiPost<T>(
  path: `/api/${string}`,
  options: RequestInit = {},
  body: Object
): Promise<T> {
  console.log(path)
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL is required");

  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");
  console.log(new URL(path, baseUrl))
  const response = await fetch(new URL(path, baseUrl), {
    method: "POST",
    ...options,
    headers,
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(`Express request failed (${response.status}): ${path}`);
  }

  return response.json() as Promise<T>;
}