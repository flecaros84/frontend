import { useEffect, useState } from "react";
import useCart from "../hooks/useCart";
import { fetchProducts } from "../services/products";

const LS_PRODUCTS = "shop_products";
const CLP = n => `$${(n || 0).toLocaleString("es-CL")}`;

export default function Tienda() {
  const [productos, setProductos] = useState([]);
  const { add } = useCart();

  // 🔹 Carga productos (localStorage > fetchProducts)
  useEffect(() => {
    async function loadProducts() {
      const stored = localStorage.getItem(LS_PRODUCTS);

      if (stored) {
        setProductos(JSON.parse(stored));
      } else {
        const list = await fetchProducts();
        setProductos(list);
        localStorage.setItem(LS_PRODUCTS, JSON.stringify(list));
      }
    }
    loadProducts();
  }, []);

  // 🔹 Escucha cambios hechos por el admin
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === LS_PRODUCTS) {
        setProductos(JSON.parse(e.newValue || "[]"));
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // 🔹 Ajuste dinámico de altura de navbar
  useEffect(() => {
    const recalc = () => {
      const nav = document.querySelector(".navbar.fixed-top");
      const h = nav ? Math.round(nav.getBoundingClientRect().height) : 56;
      document.documentElement.style.setProperty("--nav-height", `${h}px`);
      document.body.style.paddingTop = `${h + 16}px`;
    };

    recalc();
    window.addEventListener("resize", recalc);
    window.addEventListener("load", recalc);

    const mainNav = document.getElementById("mainNav");
    if (mainNav) {
      mainNav.addEventListener("shown.bs.collapse", recalc);
      mainNav.addEventListener("hidden.bs.collapse", recalc);
    }

    return () => {
      window.removeEventListener("resize", recalc);
      window.removeEventListener("load", recalc);
      if (mainNav) {
        mainNav.removeEventListener("shown.bs.collapse", recalc);
        mainNav.removeEventListener("hidden.bs.collapse", recalc);
      }
    };
  }, []);

  return (
    <>
      {/* SUBBAR FIJA */}
      <section id="shop-subbar" className="shop-subbar glass-dark text-white">
        <div className="container d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2 py-2">
          <h2 className="h6 m-0 fw-semibold">Tienda de Planos para Autoconstrucción</h2>
          <div className="vr d-none d-md-block"></div>
          <p className="m-0 small">
            Cada plano incluye: planta 3D, cortes, elevaciones, orientación e instructivos de construcción.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="container">
        <div id="gridTienda" className="row mt-4">
          {productos.length === 0 ? (
            <p className="text-muted text-center">No hay productos disponibles.</p>
          ) : (
            productos.map(p => (
              <div className="col-12 col-md-6 col-lg-4" key={p.id}>
                <div className="card h-100 shadow-sm">
                  {p.img ? (
                    <img
                      src={p.img}
                      alt={p.nombre}
                      className="card-img-top"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="card-img-top d-flex align-items-center justify-content-center bg-light"
                      style={{ aspectRatio: "4 / 3" }}
                    >
                      <span className="text-muted small">Sin imagen</span>
                    </div>
                  )}

                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title mb-1">{p.nombre}</h5>
                    {p.m2 && <div className="text-muted small mb-1">{p.m2}</div>}
                    <div className="mb-2 fw-semibold">{CLP(p.precio)}</div>
                    {p.categoria && (
                      <div className="text-muted small mb-3">{p.categoria}</div>
                    )}

                    <button
                      className="btn btn-dark mt-auto w-100 rounded-pill"
                      onClick={() => add(p.id, 1)}
                    >
                      Agregar al carro
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}
