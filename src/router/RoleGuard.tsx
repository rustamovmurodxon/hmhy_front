import React from "react";
import { Navigate } from "react-router-dom";

const getRole = () => {
  const userStr = localStorage.getItem("user");
  if (!userStr) return null;
  try {
    return JSON.parse(userStr)?.role || null;
  } catch {
    return null;
  }
};

const isLoggedIn = () => !!localStorage.getItem("user");

export const RoleGuard: React.FC<{
  allow: Array<"admin" | "superadmin" | "teacher" | "student">;
  children: React.ReactElement;
}> = ({ allow, children }) => {
  if (!isLoggedIn()) return <Navigate to="/" replace />;

  const role = getRole();
  if (!role || !allow.includes(role)) return <Navigate to="/" replace />;

  return children;
};
