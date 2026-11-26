import { api, clearToken, getToken, setToken } from "./api";

export async function login(emailOrPhone, password) {
  const data = await api("/admin/auth/login", {
    method: "POST",
    body: { emailOrPhone, password },
    auth: false,
  });
  if (data?.token) setToken(data.token);
  return data;
}

export async function fetchMe() {
  return api("/admin/auth/me");
}

export async function logout() {
  try {
    await api("/admin/auth/logout", { method: "POST" });
  } catch {
    // ignore network errors on logout
  } finally {
    clearToken();
  }
}

export function isAuthenticated() {
  return Boolean(getToken());
}
