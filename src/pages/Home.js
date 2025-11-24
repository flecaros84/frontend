// src/pages/Home.js
// Página Home con un hero/carrousel full-bleed

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* HERO / CARROUSEL FULL-BLEED */}
      <section className="container-fluid p-0 hero-carousel">
        <div
          id="heroCarousel"
          className="carousel slide carousel-fade position-relative"
          data-bs-ride="carousel"
        >
          {/* Indicadores */}
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="0"
              className="active"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>

          {/* Slides */}
          <div className="carousel-inner">
            {/* Slide 1 */}
            <div className="carousel-item active" data-bs-interval="6000">
              <img
                src="assets/img/hero/hero1.png"
                className="d-block w-100 hero-focus-bottom"
                alt="Interior luminoso con madera y luz natural"
                loading="lazy"
              />
              <div className="hero-overlay"></div>
              <div className="carousel-caption d-flex align-items-center justify-content-center">
                <div className="hero-copy text-center">
                  <h1 className="display-5 fw-semibold mb-3">
                    Diseñamos espacios que elevan la vida.
                  </h1>
                  <p className="lead mb-4">Arquitectura moderna, funcional y honesta.</p>
                  <Link to="/portafolio" className="btn btn-light btn-lg px-4">
                    Ver proyectos
                  </Link>
                </div>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item" data-bs-interval="6000">
              <img
                src="assets/img/hero/hero2.png"
                className="d-block w-100 hero-focus-top"
                alt="Fachada contemporánea con líneas limpias"
                loading="lazy"
              />
              <div className="hero-overlay"></div>
              <div className="carousel-caption d-flex align-items-center justify-content-center">
                <div className="hero-copy text-center">
                  <h1 className="display-5 fw-semibold mb-3">
                    Arquitectura para vivir mejor.
                  </h1>
                  <p className="lead mb-4">Cada metro cuenta. Cada detalle importa.</p>
                  <Link to="/servicios" className="btn btn-light btn-lg px-4">
                    Nuestros servicios
                  </Link>
                </div>
              </div>
            </div>

            {/* Slide 3 */}
            <div className="carousel-item" data-bs-interval="6000">
              <img
                src="assets/img/hero/hero3.png"
                className="d-block w-100"
                alt="Espacio de trabajo minimalista y ordenado"
                loading="lazy"
                style={{ "--fy": "45%", "--fx": "50%" }}
              />
              <div className="hero-overlay"></div>
              <div className="carousel-caption d-flex align-items-center justify-content-center">
                <div className="hero-copy text-center">
                  <h1 className="display-5 fw-semibold mb-3">
                    Trabajamos espacios de calidad para la vida.
                  </h1>
                  <p className="lead mb-4">Diseño, eficiencia y calidez en equilibrio.</p>
                  <Link to="/contacto" className="btn btn-light btn-lg px-4">
                    Conversemos
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Controles */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="prev"
            aria-label="Anterior"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="next"
            aria-label="Siguiente"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>
      </section>
    </>
  );
}
