// pages/Registro.js
// Registro de usuario usando API del backend

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Registro() {
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", pass: "" });
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  const API = process.env.REACT_APP_API_URL || "http://localhost:8080";

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setOk("");

    try {
      // Forzar rol usuario
      const payload = {
        name: f.name.trim(),
        email: f.email.trim(),
        pass: f.pass,
        role: "usuario"
      };

      const resp = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!resp.ok) {
        const msg = await resp.text();
        setErr(msg || "Error al registrar usuario");
        return;
      }

      setOk("Usuario registrado con éxito. Redirigiendo...");
      setTimeout(() => nav("/login"), 1200);

    } catch (error) {
      console.error(error);
      setErr("No se pudo conectar al servidor.");
    }
  }

  return (
      <form className="mx-auto" style={{ maxWidth: 480 }} onSubmit={onSubmit}>
        <h2 className="mb-3">Registro</h2>

        {err && <div className="alert alert-danger">{err}</div>}
        {ok && <div className="alert alert-success">{ok}</div>}

        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
              className="form-control"
              value={f.name}
              onChange={e => setF({ ...f, name: e.target.value })}
              required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
              type="email"
              className="form-control"
              value={f.email}
              onChange={e => setF({ ...f, email: e.target.value })}
              required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
              type="password"
              className="form-control"
              value={f.pass}
              onChange={e => setF({ ...f, pass: e.target.value })}
              required
          />
        </div>

        {/* Rol eliminado del formulario (solo usuario) */}

        <button className="btn btn-primary">Crear cuenta</button>
      </form>
  );
}
