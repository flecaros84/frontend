// src/components/ProtectedRoute.js
// Protección de rutas por autenticación y rol usando JWT

import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function ProtectedRoute({ children, role, allowedRoles }) {
  // Leemos el token que ya guarda tu Login
  const token = localStorage.getItem("app_token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  let payload;
  try {
    payload = jwtDecode(token);
  } catch (e) {
    console.error("Token inválido:", e);
    localStorage.removeItem("app_token");
    return <Navigate to="/login" replace />;
  }

  // Verificar expiración si viene exp en el token
  if (payload.exp && payload.exp * 1000 < Date.now()) {
    localStorage.removeItem("app_token");
    return <Navigate to="/login" replace />;
  }

  // El backend guarda "ROLE_ADMIN" o "ROLE_USUARIO"
  const rawRole = payload.role || "";
  const normalizedRole = rawRole.replace(/^ROLE_/, "").toLowerCase();
  // Ejemplos:
  // "ROLE_ADMIN"   -> "admin"
  // "ROLE_USUARIO" -> "usuario"

  // Si se pasó role="admin" o role="ROLE_ADMIN"
  if (role) {
    const required = role.replace(/^ROLE_/, "").toLowerCase();
    if (normalizedRole !== required) {
      return <Navigate to="/" replace />;
    }
  }

  // Si se pasó allowedRoles={["admin","usuario"]} o con ROLE_*
  if (allowedRoles && allowedRoles.length > 0) {
    const normalizedAllowed = allowedRoles.map(r =>
        r.replace(/^ROLE_/, "").toLowerCase()
    );
    if (!normalizedAllowed.includes(normalizedRole)) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
}
