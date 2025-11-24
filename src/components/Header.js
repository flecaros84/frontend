// components/Header.js
// Componente Header con navegación y estado del usuario y car

import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

const LS_CART_COUNT = "cartCount";
const LS_TOKEN = "app_token";

export default function Header() {
    const [cartCount, setCartCount] = useState(0);
    const [user, setUser] = useState(null);

    // Función para leer y decodificar token
    function loadUserFromToken() {
        const token = localStorage.getItem(LS_TOKEN);
        if (!token) {
            setUser(null);
            return;
        }

        try {
            const payload = jwtDecode(token);
            const u = {
                email: payload.sub,
                role: payload.role?.replace("ROLE_", "").toLowerCase(),
            };
            setUser(u);
        } catch (err) {
            console.error("Token inválido:", err);
            setUser(null);
        }
    }

    // Cargar usuario y contador del carrito
    useEffect(() => {
        loadUserFromToken();

        const rawCount = localStorage.getItem(LS_CART_COUNT);
        setCartCount(Number(rawCount || 0));

        // Escucha cambios en localStorage (otras pestañas)
        const handleStorage = (e) => {
            if (e.key === LS_CART_COUNT)
                setCartCount(Number(e.newValue || 0));

            if (e.key === LS_TOKEN)
                loadUserFromToken();
        };
        window.addEventListener("storage", handleStorage);

        // 🚀 Escucha cambios del carrito dentro de esta misma pestaña
        const handleCartChange = () => {
            const raw = localStorage.getItem(LS_CART_COUNT);
            setCartCount(Number(raw || 0));
        };
        window.addEventListener("cart:countChanged", handleCartChange);

        // 🚀 Escucha cambios de sesión (login/logout)
        const handleUserChange = () => loadUserFromToken();
        window.addEventListener("auth:changed", handleUserChange);

        // Cleanup
        return () => {
            window.removeEventListener("storage", handleStorage);
            window.removeEventListener("auth:changed", handleUserChange);
            window.removeEventListener("cart:countChanged", handleCartChange);
        };
    }, []);

    function logout() {
        localStorage.removeItem(LS_TOKEN);
        setUser(null);

        // Notificar logout
        window.dispatchEvent(new Event("auth:changed"));

        // Redirigir
        window.location.hash = "#/login";
    }

    return (
        <header>
            <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
                <div className="container">
                    {/* Logo */}
                    <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
                        <img src="assets/img/logo.png" alt="Logo" width="100" />
                    </Link>

                    {/* Botón hamburguesa */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="mainNav">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <NavLink end className="nav-link" to="/">Home</NavLink>
                            </li>

                            <li className="nav-item"><span className="nav-link disabled">Nosotros</span></li>
                            <li className="nav-item"><span className="nav-link disabled">Servicios</span></li>
                            <li className="nav-item"><span className="nav-link disabled">Portafolio</span></li>
                            <li className="nav-item"><span className="nav-link disabled">Contacto</span></li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/tienda">Tienda</NavLink>
                            </li>
                        </ul>

                        {/* Área derecha */}
                        <div className="d-flex align-items-center gap-3 ms-auto">
                            {user ? (
                                <>
                                    <span className="text-body-secondary">
                                        Hola, <strong>{user.email}</strong>
                                    </span>

                                    <NavLink className="nav-link" to="/cuenta">Mi cuenta</NavLink>

                                    {user.role === "admin" && (
                                        <NavLink className="nav-link" to="/admin">Admin</NavLink>
                                    )}

                                    <button className="btn btn-outline-secondary btn-sm" onClick={logout}>
                                        Salir
                                    </button>
                                </>
                            ) : (
                                <>
                                    <NavLink className="nav-link" to="/login">Iniciar sesión</NavLink>
                                    <span className="text-body-secondary">|</span>
                                    <NavLink className="nav-link" to="/registro">Registrar usuario</NavLink>
                                </>
                            )}

                            {/* Carrito */}
                            <NavLink className="nav-link position-relative" to="/carro" aria-label="Carro">
                                <i className="bi bi-cart3 fs-5"></i>
                                <span
                                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary"
                                    style={{ fontSize: "0.65rem" }}
                                >
                                    {cartCount}
                                </span>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
