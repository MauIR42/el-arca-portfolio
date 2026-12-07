// front/app/lib/api.server.ts
import "server-only";

export async function apiFetch<T>(
  path: `/api/${string}`,
  options: RequestInit = {},
): Promise<T> {
  const baseUrl = process.env.API_BASE_URL;
  console.log(baseUrl)
  if (!baseUrl) throw new Error("API_BASE_URL is required");

  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
    console.log(new URL(path, baseUrl))
  const response = await fetch(new URL(path, baseUrl), {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`Express request failed (${response.status}): ${path}`);
  }

  return response.json() as Promise<T>;
}