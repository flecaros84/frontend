// pages/admin/Users.js
// Gestión de usuarios usando API real del backend (JWT requerido)

import { useEffect, useState } from "react";

const API = process.env.REACT_APP_API_URL || "http://localhost:8080";
const LS_TOKEN_DIRECT = "app_token";
const LS_SESSION = "app_current_user";

// Intenta obtener el token desde app_token o desde app_current_user.token
function getToken() {
    const direct = localStorage.getItem(LS_TOKEN_DIRECT);
    if (direct) return direct;

    const raw = localStorage.getItem(LS_SESSION);
    if (!raw) return null;

    try {
        const session = JSON.parse(raw);
        return session.token || null;
    } catch {
        return null;
    }
}

export default function Users() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        id: null,
        name: "",
        email: "",
        pass: "",
        role: "usuario",
        active: true,
    });
    const [editing, setEditing] = useState(null);

    // Cargar usuarios desde backend
    async function loadUsers() {
        const token = getToken();
        if (!token) {
            console.warn("No hay token, no se pueden cargar usuarios");
            return;
        }

        try {
            const resp = await fetch(`${API}/admin/users`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!resp.ok) {
                console.error("Error cargando usuarios", resp.status);
                return;
            }

            const data = await resp.json();
            setUsers(data);
        } catch (err) {
            console.error("Error de red al cargar usuarios", err);
        }
    }

    useEffect(() => {
        loadUsers();
    }, []);

    // Crear o editar usuario
    async function handleSubmit(e) {
        e.preventDefault();
        const token = getToken();
        if (!token) {
            alert("Sesión inválida, inicia sesión de nuevo.");
            return;
        }

        if (!form.email) {
            alert("El usuario debe tener email");
            return;
        }

        // El backend espera "password", no "pass"
        const body = {
            name: form.name,
            email: form.email,
            password: form.pass,
            role: form.role,
            active: form.active,
        };

        let resp;

        try {
            if (editing !== null) {
                const userId = users[editing].id;

                resp = await fetch(`${API}/admin/users/${userId}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(body),
                });
            } else {
                resp = await fetch(`${API}/admin/users`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(body),
                });
            }

            if (!resp.ok) {
                alert("Error guardando usuario");
                return;
            }

            await loadUsers();
            clearForm();
        } catch (err) {
            console.error("Error de red al guardar usuario", err);
            alert("Error de red al guardar usuario");
        }
    }

    async function handleToggleActive(index) {
        const token = getToken();
        if (!token) {
            alert("Sesión inválida");
            return;
        }

        const userId = users[index].id;

        try {
            const resp = await fetch(`${API}/admin/users/${userId}/toggle`, {
                method: "PATCH",
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!resp.ok) {
                alert("No se pudo cambiar el estado");
                return;
            }

            await loadUsers();
        } catch (err) {
            console.error("Error de red en toggleActive", err);
            alert("Error de red al cambiar estado");
        }
    }

    async function handleDelete(index) {
        if (!window.confirm("¿Eliminar este usuario?")) return;

        const token = getToken();
        if (!token) {
            alert("Sesión inválida");
            return;
        }

        const userId = users[index].id;

        try {
            const resp = await fetch(`${API}/admin/users/${userId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!resp.ok) {
                alert("No se pudo eliminar el usuario");
                return;
            }

            await loadUsers();
        } catch (err) {
            console.error("Error de red al eliminar usuario", err);
            alert("Error de red al eliminar usuario");
        }
    }

    function handleEdit(index) {
        setEditing(index);
        const u = users[index];
        setForm({
            id: u.id,
            name: u.name || "",
            email: u.email || "",
            pass: "",
            role: u.role || "usuario",
            active: u.active ?? true,
        });
    }

    function clearForm() {
        setEditing(null);
        setForm({
            id: null,
            name: "",
            email: "",
            pass: "",
            role: "usuario",
            active: true,
        });
    }

    return (
        <div>
            <h2 className="mb-4">Gestión de Usuarios</h2>

            {/* Tabla de usuarios */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-striped align-middle">
                            <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Email</th>
                                <th>Rol</th>
                                <th>Estado</th>
                                <th></th>
                            </tr>
                            </thead>
                            <tbody>
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center text-muted py-4">
                                        No hay usuarios registrados.
                                    </td>
                                </tr>
                            ) : (
                                users.map((u, i) => (
                                    <tr key={u.id}>
                                        <td>{u.name || "—"}</td>
                                        <td>{u.email}</td>
                                        <td>
                        <span
                            className={`badge ${
                                u.role === "admin" ? "bg-danger" : "bg-secondary"
                            }`}
                        >
                          {u.role}
                        </span>
                                        </td>
                                        <td>
                                            <button
                                                className={`btn btn-sm ${
                                                    u.active ? "btn-success" : "btn-outline-secondary"
                                                }`}
                                                onClick={() => handleToggleActive(i)}
                                            >
                                                {u.active ? "Activo" : "Inactivo"}
                                            </button>
                                        </td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-outline-primary me-2"
                                                onClick={() => handleEdit(i)}
                                            >
                                                <i className="bi bi-pencil"></i>
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDelete(i)}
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
            </div>

            {/* Formulario */}
            <div className="card shadow-sm">
                <div className="card-header fw-semibold">
                    {editing !== null ? "Editar Usuario" : "Agregar Usuario"}
                </div>
                <div className="card-body">
                    <form className="row g-3" onSubmit={handleSubmit}>
                        <div className="col-md-3">
                            <label className="form-label">Nombre</label>
                            <input
                                className="form-control"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Contraseña</label>
                            <input
                                type="password"
                                className="form-control"
                                value={form.pass}
                                onChange={(e) => setForm({ ...form, pass: e.target.value })}
                                placeholder={
                                    editing !== null ? "Dejar vacío para no cambiar" : ""
                                }
                            />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label">Rol</label>
                            <select
                                className="form-select"
                                value={form.role}
                                onChange={(e) => setForm({ ...form, role: e.target.value })}
                            >
                                <option value="usuario">Usuario</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        <div className="col-md-1 d-flex align-items-end">
                            <button className="btn btn-primary w-100">
                                <i className="bi bi-save"></i>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
