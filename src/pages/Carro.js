// pages/Carro.js
// Página Carro que muestra los productos en el carrito y permite finalizar compra

import useCart from "../hooks/useCart";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const LS_ORDERS = "shop_orders";
const LS_TOKEN = "app_token";

// Leer órdenes
function readOrders() {
    return JSON.parse(localStorage.getItem(LS_ORDERS) || "[]");
}

// Guardar órdenes
function writeOrders(v) {
    localStorage.setItem(LS_ORDERS, JSON.stringify(v));
}

// Obtener usuario desde JWT
function getUserFromToken() {
    const token = localStorage.getItem(LS_TOKEN);
    if (!token) return null;

    try {
        const payload = jwtDecode(token);

        // Comprobar expiración
        if (payload.exp * 1000 < Date.now()) {
            localStorage.removeItem(LS_TOKEN);
            return null;
        }

        return {
            email: payload.sub,
            role: payload.role
        };

    } catch (e) {
        console.error("Token inválido:", e);
        localStorage.removeItem(LS_TOKEN);
        return null;
    }
}

export default function Carro() {
    const { items, remove, clear } = useCart();
    const [mapa, setMapa] = useState({});
    const nav = useNavigate();

    // Cargar catálogo
    useEffect(() => {
        const extra = JSON.parse(localStorage.getItem("shop_products") || "[]");
        setMapa(Object.fromEntries(extra.map(p => [p.id, p])));
    }, []);

    const total = items.reduce(
        (acc, it) => acc + (mapa[it.productId]?.precio || 0) * it.qty,
        0
    );

    // Finalizar compra
    function finalizarCompra() {
        if (!items.length) return;

        // Obtener usuario desde JWT
        const user = getUserFromToken();

        if (!user) {
            alert("Debes iniciar sesión para comprar.");
            return nav("/login");
        }

        // Detallar productos
        const detallados = items.map(it => {
            const p = mapa[it.productId] || {};
            return {
                productId: it.productId,
                qty: it.qty,
                nombre: p.nombre,
                precio: p.precio
            };
        });

        // Crear orden local
        const order = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            email: user.email,
            items: detallados,
            total,
            status: "pendiente"
        };

        // Guardar orden
        const next = readOrders();
        next.unshift(order);
        writeOrders(next);

        clear();

        // Actualizar contador global del carro
        localStorage.setItem("cartCount", 0);
        window.dispatchEvent(new Event("cart:countChanged"));

        alert(`Compra registrada. Orden #${order.id}`);
        nav("/cuenta");
    }

    return (
        <>
            <h2 className="mb-4">Carro</h2>

            {items.length === 0 ? (
                <p>No tienes productos en el carro.</p>
            ) : (
                <>
                    <ul className="list-group mb-3">
                        {items.map(it => {
                            const p = mapa[it.productId];
                            return (
                                <li
                                    className="list-group-item d-flex justify-content-between align-items-center"
                                    key={it.productId}
                                >
                                    <span>{p?.nombre} x {it.qty}</span>
                                    <div className="d-flex align-items-center gap-3">
                                        <strong>
                                            ${((p?.precio || 0) * it.qty).toLocaleString("es-CL")}
                                        </strong>

                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => {
                                                remove(it.productId);

                                                const raw = localStorage.getItem("cart");
                                                const cart = raw ? JSON.parse(raw) : [];
                                                localStorage.setItem("cartCount", cart.length);
                                                window.dispatchEvent(new Event("cart:countChanged"));
                                            }}
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                        <h5 className="m-0">
                            Total: ${total.toLocaleString("es-CL")}
                        </h5>

                        <button
                            className="btn btn-dark rounded-pill px-4"
                            onClick={finalizarCompra}
                        >
                            Finalizar compra
                        </button>
                    </div>
                </>
            )}
        </>
    );
}
