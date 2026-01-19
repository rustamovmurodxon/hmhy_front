import { SUPERADMIN_CREDENTIALS } from "./constants";

export const isSuperAdmin = () => {
  const user = getCurrentUser();
  return user?.id === SUPERADMIN_CREDENTIALS.id && user?.role === "superadmin";
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem("user");
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};
export const isAdmin = () => {
  const user = getCurrentUser();
  return user?.role === "admin" || isSuperAdmin();
};

export const logout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
  window.location.href = "/auth/admin/login";
};

export const isTeacher = () => {
  const user = getCurrentUser();
  return user?.role === "teacher";
};

export const isAuthenticated = () => {
  return !!getCurrentUser();
};
