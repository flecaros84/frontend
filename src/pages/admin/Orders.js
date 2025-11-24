// pages/AdminOrders.js
// Página AdminOrders para gestionar órdenes de compra

import { useEffect, useState } from "react";

const LS_ORDERS = "shop_orders";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(LS_ORDERS) || "[]");
    setOrders(stored);
  }, []);

  function updateStatus(id, newStatus) {
    const next = orders.map(o => o.id === id ? { ...o, status: newStatus } : o);
    setOrders(next);
    localStorage.setItem(LS_ORDERS, JSON.stringify(next));
  }

  function removeOrder(id) {
    if (!window.confirm("¿Eliminar esta orden?")) return;
    const next = orders.filter(o => o.id !== id);
    setOrders(next);
    localStorage.setItem(LS_ORDERS, JSON.stringify(next));
  }

  return (
    <div>
      <h3 className="mb-4">Órdenes</h3>
      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Fecha</th>
              <th>Email</th>
              <th>Items</th>
              <th>Total</th>
              <th>Estado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-muted py-4">
                  No hay órdenes registradas.
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{new Date(o.date).toLocaleString()}</td>
                  <td>{o.email}</td>
                  <td>
                    {o.items.map(it => `${it.nombre} ×${it.qty}`).join(", ")}
                  </td>
                  <td>${o.total.toLocaleString("es-CL")}</td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      value={o.status}
                      onChange={(e) => updateStatus(o.id, e.target.value)}
                    >
                      <option value="pendiente">pendiente</option>
                      <option value="completado">completado</option>
                      <option value="cancelado">cancelado</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeOrder(o.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
