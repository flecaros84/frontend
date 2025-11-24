// src/pages/Cuenta.js
// Página Cuenta que muestra datos del usuario y sus órdenes de compra

import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

const LS_TOKEN = "app_token";
const LS_ORDERS = "shop_orders";
const API = process.env.REACT_APP_API_URL || "http://localhost:8080";

function decodeUserFromToken() {
  const token = localStorage.getItem(LS_TOKEN);
  if (!token) return { token: null, user: null };

  try {
    const payload = jwtDecode(token);

    if (payload.exp && payload.exp * 1000 < Date.now()) {
      localStorage.removeItem(LS_TOKEN);
      return { token: null, user: null };
    }

    const user = {
      name: "",
      email: payload.sub || "",
      role: payload.role || ""
    };

    return { token, user };
  } catch (e) {
    console.error("Error decoding token in Cuenta:", e);
    localStorage.removeItem(LS_TOKEN);
    return { token: null, user: null };
  }
}

export default function Cuenta() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const { token, user: decodedUser } = decodeUserFromToken();
    if (!decodedUser) {
      setUser(null);
      setOrders([]);
      return;
    }

    setUser(decodedUser);

    const rawOrders = localStorage.getItem(LS_ORDERS);
    const allOrders = rawOrders ? JSON.parse(rawOrders) : [];
    setOrders(allOrders.filter((o) => o.email === decodedUser.email));

    async function fetchName() {
      if (!token) return;

      try {
        const resp = await fetch(`${API}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (!resp.ok) {
          console.warn("No se pudo obtener el perfil del usuario");
          return;
        }

        const data = await resp.json();

        setUser((prev) =>
            prev
                ? {
                  ...prev,
                  name: data.name || prev.name
                }
                : prev
        );
      } catch (err) {
        console.error("Error llamando a /auth/me:", err);
      }
    }

    fetchName();
  }, []);

  function logout() {
    localStorage.removeItem(LS_TOKEN);
    setUser(null);
    window.dispatchEvent(new Event("auth:changed"));
    window.location.hash = "#/login";
  }

  if (!user) {
    return (
        <div className="text-center my-5">
          <h4>No hay sesión activa</h4>
          <a href="#/login" className="btn btn-primary mt-3">
            Iniciar sesión
          </a>
        </div>
    );
  }

  return (
      <>
        <h2 className="mb-3">Mi cuenta</h2>

        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title mb-3">Datos del usuario</h5>
            <p>
              <strong>Nombre:</strong> {user.name || "(no disponible)"}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Rol:</strong> {user.role}
            </p>
            <button className="btn btn-outline-danger mt-2" onClick={logout}>
              Cerrar sesión
            </button>
          </div>
        </div>

        <h4 className="mb-3">Mis órdenes de compra</h4>
        {orders.length === 0 ? (
            <p>No tienes compras registradas.</p>
        ) : (
            <div className="list-group">
              {orders.map((o) => (
                  <div key={o.id} className="list-group-item">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <strong>Orden #{o.id}</strong>
                      <small>{new Date(o.date).toLocaleString()}</small>
                    </div>
                    <ul className="mb-1">
                      {o.items.map((it, idx) => (
                          <li key={idx}>
                            {it.nombre} × {it.qty} — $
                            {(it.precio * it.qty).toLocaleString("es-CL")}
                          </li>
                      ))}
                    </ul>
                    <div className="text-end">
                      <strong>Total: ${o.total.toLocaleString("es-CL")}</strong>
                    </div>
                  </div>
              ))}
            </div>
        )}
      </>
  );
}
