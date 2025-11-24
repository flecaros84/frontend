// pages/Admin.js
// Página Admin con rutas protegidas y navegación lateral

import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./admin/Dashboard";
import Orders from "./admin/Orders";
import Inventory from "./admin/Inventory";
import Users from "./admin/Users";

export default function Admin() {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside className="bg-light border-end p-3" style={{ width: 250 }}>
        <div className="text-center mb-4">
          <a href="#/">
            <img src="assets/img/logo.png" alt="König" width="100" />
          </a>
        </div>
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <a href="#/admin" className="nav-link fw-semibold text-dark">
              <i className="bi bi-speedometer2 me-2"></i> Dashboard
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="#/admin/orders" className="nav-link text-dark">
              <i className="bi bi-receipt-cutoff me-2"></i> Órdenes
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="#/admin/inventory" className="nav-link text-dark">
              <i className="bi bi-box-seam me-2"></i> Inventario (Planos)
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="#/admin/users" className="nav-link text-dark">
              <i className="bi bi-people me-2"></i> Usuarios
            </a>
          </li>
          <li className="nav-item mt-3">
            <a
              href="#/login"
              className="nav-link text-danger fw-semibold"
              onClick={() => {
                localStorage.removeItem("app_current_user");
                window.dispatchEvent(new Event("auth:changed"));
              }}
            >
              <i className="bi bi-box-arrow-left me-2"></i> Salir
            </a>
          </li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="flex-fill p-4">
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="users" element={<Users />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </main>
    </div>
  );
}
