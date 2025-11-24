// pages/admin/Dashboard.js
// Página Dashboard del Admin que muestra estadísticas resumidas

import { useState, useEffect } from "react";

const API = process.env.REACT_APP_API_URL || "http://localhost:8080";
const LS_TOKEN = "app_token";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Órdenes y productos siguen en localStorage
    const o = JSON.parse(localStorage.getItem("shop_orders") || "[]");
    const p = JSON.parse(localStorage.getItem("shop_products") || "[]");
    setOrders(o);
    setProducts(p);

    // Usuarios ahora vienen desde el backend
    async function loadUsers() {
      const token = localStorage.getItem(LS_TOKEN);
      if (!token) {
        setUsers([]);
        return;
      }

      try {
        const resp = await fetch(`${API}/admin/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!resp.ok) {
          console.error("Error al cargar usuarios desde la API");
          setUsers([]);
          return;
        }

        const data = await resp.json();
        setUsers(data || []);
      } catch (err) {
        console.error("Error de red al cargar usuarios", err);
        setUsers([]);
      }
    }

    loadUsers();
  }, []);

  return (
      <div>
        <h2 className="mb-4">¡HOLA Administrador!</h2>

        {/* Tarjetas de resumen */}
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Usuarios</h5>
                <p className="display-6 fw-bold">{users.length}</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Órdenes</h5>
                <p className="display-6 fw-bold">{orders.length}</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Planos</h5>
                <p className="display-6 fw-bold">{products.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Últimas órdenes */}
        <div className="card shadow-sm">
          <div className="card-header fw-semibold">Últimas órdenes</div>
          <div className="table-responsive">
            <table className="table table-striped mb-0">
              <thead>
              <tr>
                <th>#</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
              </thead>
              <tbody>
              {orders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">
                      No hay órdenes registradas.
                    </td>
                  </tr>
              ) : (
                  orders
                      .slice(-5)
                      .reverse()
                      .map((o) => (
                          <tr key={o.id}>
                            <td>{o.id}</td>
                            <td>{new Date(o.date).toLocaleString()}</td>
                            <td>{o.email || "—"}</td>
                            <td>${o.total?.toLocaleString("es-CL")}</td>
                            <td>
                        <span
                            className={`badge ${
                                o.status === "completado"
                                    ? "bg-success"
                                    : o.status === "cancelado"
                                        ? "bg-danger"
                                        : "bg-secondary"
                            }`}
                        >
                          {o.status || "pendiente"}
                        </span>
                            </td>
                          </tr>
                      ))
              )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
  );
}
