const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export async function fetchPublic<T>(
  path: string,
  options?: { revalidate?: number; tags?: string[] }
): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}/website/public${path}`, {
      next: {
        revalidate: options?.revalidate ?? 3600,
        tags: options?.tags,
      },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
