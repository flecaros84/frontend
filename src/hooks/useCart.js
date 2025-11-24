// src/hooks/useCart.js
// Hook useCart para gestionar el carrito de compras
// hook = lógica de estado reutilizable (no componente UI)

import { useEffect, useState } from "react";

const LS_CART = "shop_cart";
const LS_CART_COUNT = "cartCount";

export default function useCart() {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem(LS_CART) || "[]"));

  useEffect(() => {
    localStorage.setItem(LS_CART, JSON.stringify(items));
    const count = items.reduce((acc, it) => acc + (Number(it.qty) || 0), 0);
    localStorage.setItem(LS_CART_COUNT, String(count));
    try { window.dispatchEvent(new Event('cart:countChanged')); } catch {}
  }, [items]);

  function add(productId, qty = 1) {
    setItems(prev => {
      const i = prev.findIndex(x => x.productId === productId);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...prev, { productId, qty }];
    });
  }

  function remove(productId) {
    setItems(prev => prev.filter(x => x.productId !== productId));
  }

  function clear() { setItems([]); }

  return { items, add, remove, clear };
}
