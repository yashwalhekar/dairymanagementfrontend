import React from "react";
import { Navigate } from "react-router-dom";

export default function RoleRoute({ children, allowedRole }) {
  const role = localStorage.getItem("role");
  return role === allowedRole ? children : <Navigate to="/login" />;
}
