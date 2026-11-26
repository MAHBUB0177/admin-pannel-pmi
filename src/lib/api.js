import Cookies from "js-cookie";

const TOKEN_KEY = "admin_token";
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export function getToken() {
  return Cookies.get(TOKEN_KEY);
}

export function setToken(token) {
  Cookies.set(TOKEN_KEY, token, { expires: 7, sameSite: "lax", path: "/" });
}

export function clearToken() {
  Cookies.remove(TOKEN_KEY, { path: "/" });
}

/**
 * Fetch wrapper for admin API.
 * @param {string} path - Path relative to API base (e.g. "/admin/categories")
 * @param {{ method?: string, body?: any, auth?: boolean }} options
 */
export async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const url = `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;

  const res = await fetch(url, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let json = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  if (res.status === 401) {
    clearToken();
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
    throw new Error(json?.message || "Unauthorized");
  }

  if (!res.ok || json?.success === false) {
    throw new Error(json?.message || `Request failed (${res.status})`);
  }

  return json?.data !== undefined ? json.data : json;
}

/**
 * Upload a single image file (Next.js /api/uploads).
 * @param {File} file
 * @returns {Promise<{ url: string, filename?: string, path?: string }>}
 */
export async function uploadImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch("/api/uploads", {
    method: "POST",
    body: formData,
  });

  let json = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  if (!res.ok || json?.success === false) {
    throw new Error(json?.message || `Upload failed (${res.status})`);
  }

  return json?.data !== undefined ? json.data : json;
}

export { API_BASE, TOKEN_KEY };
