// pages/Login.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";
//import { jwtDecode } from "jwt-decode";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  // URL dinámica (local o deploy)
  const API = process.env.REACT_APP_API_URL || "http://localhost:8080";

  async function onSubmit(e) {
    e.preventDefault();

    try {
      const resp = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pass }),
      });

      if (!resp.ok) {
        setErr("Credenciales inválidas");
        return;
      }

      const data = await resp.json(); // { token }
      const token = data.token;

      // Guardar token
      localStorage.setItem("app_token", token);

      // Notificar a Header
      window.dispatchEvent(new Event("auth:changed"));

      setErr("");
      nav("/cuenta");
    } catch (error) {
      console.error(error);
      setErr("Error al conectar con el servidor");
    }
  }

  return (
      <form className="mx-auto" style={{ maxWidth: 420 }} onSubmit={onSubmit}>
        <h2 className="mb-3">Iniciar sesión</h2>

        {err && <div className="alert alert-danger">{err}</div>}

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
              type="password"
              className="form-control"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
          />
        </div>

        <button className="btn btn-primary">Entrar</button>
      </form>
  );
}
