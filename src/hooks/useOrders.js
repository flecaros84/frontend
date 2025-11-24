// src/hooks/useOrders.js
// Hook useOrders para gestionar órdenes de compra

import { useMemo } from "react";

const LS_ORDERS = "shop_orders";
const read  = () => JSON.parse(localStorage.getItem(LS_ORDERS) || "[]");
const write = (v) => localStorage.setItem(LS_ORDERS, JSON.stringify(v));

export default function useOrders() {
  useMemo(() => read(), []); // “touch” inicial

  function createOrder({ user, items, total }) {
    const id = Date.now().toString();
    const order = { id, date: new Date().toISOString(), email: user.email, items, total, status: "pending" };
    const next = read();
    next.unshift(order);
    write(next);
    return order;
  }
  function list() { return read(); }
  function byEmail(email) { return read().filter(o => o.email === email); }
  function updateStatus(id, status) {
    const next = read(); const i = next.findIndex(o => o.id === id);
    if (i >= 0) { next[i].status = status; write(next); }
  }
  function remove(id) { write(read().filter(o => o.id !== id)); }

  return { createOrder, list, byEmail, updateStatus, remove };
}
