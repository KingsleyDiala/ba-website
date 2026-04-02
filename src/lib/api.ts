/**
 * Server-side API client for ba-server.
 *
 * The backend URL is kept in a server-only env var (API_URL, no NEXT_PUBLIC_ prefix)
 * so it's never bundled into client JS or exposed to the browser.
 *
 * All data fetching goes through Next.js Server Actions or Server Components,
 * which call these functions on the server.
 */

const rawUrl = process.env.API_URL || "http://localhost:8000/api/v1";
const API_BASE = rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;
const isDev = process.env.NODE_ENV === "development";

const FETCH_TIMEOUT_MS = 10_000; // 10 seconds

/**
 * Fetch from the public website API (server-side only).
 * Uses Next.js ISR via the `next` fetch options.
 * In development, caching is disabled (revalidate: 0) for fresh data.
 */
export async function fetchPublic<T>(
  path: string,
  options?: { revalidate?: number; tags?: string[] }
): Promise<T | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(`${API_BASE}/website/public${path}`, {
      signal: controller.signal,
      next: {
        revalidate: isDev ? 0 : (options?.revalidate ?? 3600),
        tags: options?.tags,
      },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return "data" in json ? json.data : json;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.error(`[API] Request timeout for ${path}`);
    } else {
      console.error(`[API] Failed to fetch ${path}:`, error instanceof Error ? error.message : error);
    }
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * POST to the public website API (server-side only).
 * Used by Server Actions for contact form, registration, etc.
 */
export async function postPublic<T>(
  path: string,
  body: Record<string, unknown>
): Promise<{ success: boolean; data?: T; message?: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(`${API_BASE}/website/public${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const json = await res.json();
    return {
      success: res.ok,
      data: json.data,
      message: json.message,
    };
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.error(`[API] Request timeout for POST ${path}`);
      return { success: false, message: "Request timeout" };
    }
    console.error(`[API] Failed to POST ${path}:`, error instanceof Error ? error.message : error);
    return { success: false, message: "Network error connecting to API" };
  } finally {
    clearTimeout(timeout);
  }
}
