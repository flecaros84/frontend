// pages/admin/Inventory.js
import { useState, useEffect } from "react";

const LS_PRODUCTS = "shop_products";

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    id: "",
    nombre: "",
    precio: "",
    categoria: "",
    img: "",
    m2: "",
  });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(LS_PRODUCTS) || "[]");
    setProducts(data);
  }, []);

  function saveProducts(next) {
    setProducts(next);
    localStorage.setItem(LS_PRODUCTS, JSON.stringify(next));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.nombre || !form.precio) {
      alert("Completa al menos el nombre y el precio del plano");
      return;
    }

    let next = [...products];

    // 🔥 Normalizar imagen para carpeta public/assets/
    const imagenFinal =
      form.img.includes("/") // si viene ruta completa desde editar
        ? form.img
        : form.img
          ? `assets/img/tienda/${form.img}` // ruta dentro de public
          : "assets/img/default.jpg";

    if (editing !== null) {
      next[editing] = {
        ...form,
        precio: Number(form.precio),
        img: imagenFinal,
      };
    } else {
      const nuevo = {
        id: Number(String(Date.now()).slice(-6)),
        nombre: form.nombre,
        precio: Number(form.precio),
        categoria: form.categoria || "sin categoría",
        img: imagenFinal,
        m2: form.m2 || "sin datos",
      };
      next.push(nuevo);
    }

    saveProducts(next);
    clearForm();
  }
  function handleEdit(index) {
    setEditing(index);
    setForm(products[index]);
  }

  function handleDelete(index) {
    if (window.confirm("¿Eliminar este plano?")) {
      const next = products.filter((_, i) => i !== index);
      saveProducts(next);
    }
  }

  function clearForm() {
    setEditing(null);
    setForm({ id: "", nombre: "", precio: "", categoria: "", img: "", m2: "" });
  }

  return (
    <div>
      <h2 className="mb-4">Inventario de Planos</h2>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Modelo</th>
                  <th>Precio</th>
                  <th>Superficie</th>
                  <th>Categoría</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center text-muted py-4">
                      No hay planos registrados.
                    </td>
                  </tr>
                ) : (
                  products.map((p, i) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.nombre}</td>
                      <td>${p.precio.toLocaleString("es-CL")}</td>
                      <td>{p.m2}</td>
                      <td>{p.categoria}</td>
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

      {/* Formulario para agregar/editar */}
      <div className="card shadow-sm">
        <div className="card-header fw-semibold">
          {editing !== null ? "Editar Plano" : "Agregar / Editar Plano"}
        </div>
        <div className="card-body">
          <form className="row g-3" onSubmit={handleSubmit}>
            <div className="col-md-3">
              <label className="form-label">Modelo</label>
              <input
                className="form-control"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Precio</label>
              <input
                type="number"
                className="form-control"
                value={form.precio}
                onChange={(e) => setForm({ ...form, precio: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Superficie (m²)</label>
              <input
                className="form-control"
                value={form.m2}
                onChange={(e) => setForm({ ...form, m2: e.target.value })}
                placeholder="Ej: 120 m²"
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Categoría</label>
              <input
                className="form-control"
                value={form.categoria}
                onChange={(e) => setForm({ ...form, categoria: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Imagen (archivo)</label>
              <input
                className="form-control"
                value={form.img}
                onChange={(e) => setForm({ ...form, img: e.target.value })}
                placeholder="nombre-de-imagen.jpg"
              />
            </div>

            <div className="col-12 d-flex gap-2">
              <button className="btn btn-primary">
                <i className="bi bi-save me-1"></i> Guardar
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={clearForm}
              >
                Limpiar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
