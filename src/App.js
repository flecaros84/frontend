// parcial2/src/App.js
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import { useEffect } from "react";

import Home from "./pages/Home";
import Tienda from "./pages/Tienda";
import Carro from "./pages/Carro";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Cuenta from "./pages/Cuenta";
import Admin from "./pages/Admin";
import Checkout from "./pages/Checkout";

function Layout() {
    const location = useLocation();
    const isAdmin = location.pathname.startsWith("/admin");

    useEffect(() => {
        if (isAdmin) {
            document.body.classList.add("no-navbar-padding");
        } else {
            document.body.classList.remove("no-navbar-padding");
        }
    }, [isAdmin]);

    return (
        <>
            {!isAdmin && <Header />}

            <main className={isAdmin ? "p-0" : "container py-4"}>
                <Routes>
                    <Route path="/" element={<Home />} />

                    {/* 🔐 Si quieres TIENDA pública, quitar ProtectedRoute */}
                    <Route
                        path="/tienda"
                        element={
                            <ProtectedRoute>
                                <Tienda />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/carro"
                        element={
                            <ProtectedRoute>
                                <Carro />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/checkout"
                        element={
                            <ProtectedRoute>
                                <Checkout />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="/login" element={<Login />} />
                    <Route path="/registro" element={<Registro />} />

                    <Route
                        path="/cuenta"
                        element={
                            <ProtectedRoute>
                                <Cuenta />
                            </ProtectedRoute>
                        }
                    />

                    {/* RUTA ADMIN CORRECTA */}
                    <Route
                        path="/admin/*"
                        element={
                            <ProtectedRoute role="admin">
                                <Admin />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>

            {!isAdmin && <Footer />}
        </>
    );
}

export default function App() {
    return (
        <HashRouter>
            <Layout />
        </HashRouter>
    );
}
