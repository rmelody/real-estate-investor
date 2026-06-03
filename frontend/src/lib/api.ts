const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function getToken() {
  try {
    const { getToken } = await import("@clerk/nextjs/server");
    // This import is safe in client bundles because Next.js handles it.
    // If unavailable, return null.
    // @ts-ignore
    if (typeof getToken !== "function") return null;
    // @ts-ignore
    const token = await getToken();
    return token;
  } catch (error) {
    return null;
  }
}

export async function api(path: string, options: RequestInit = {}) {
  const token = await getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => res.statusText);
    throw new Error(detail || `Request failed with ${res.status}`);
  }

  if (res.status === 204) return null;

  return res.json();
}
