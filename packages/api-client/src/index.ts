import { hc } from "hono/client";
import type { AppType } from "@repo/api";

export interface CreateApiClientOptions {
  baseUrl: string;
  getHeaders?: () => Promise<Record<string, string>> | Record<string, string>;
  credentials?: RequestCredentials;
}

/**
 * Web(Next.js) 및 Mobile(Expo) 공용 Hono RPC 클라이언트 팩토리
 */
export function createApiClient(options: CreateApiClientOptions) {
  return hc<AppType>(options.baseUrl, {
    fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
      const extraHeaders = options.getHeaders ? await options.getHeaders() : {};
      const headers = new Headers(init?.headers);
      for (const [key, value] of Object.entries(extraHeaders)) {
        headers.set(key, value);
      }
      return fetch(input, {
        ...init,
        credentials: options.credentials ?? "include",
        headers,
      });
    },
  });
}

export type ApiClient = ReturnType<typeof createApiClient>;
