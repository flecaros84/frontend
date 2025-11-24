// src/components/Header.spec.js
// Prueba de Header que cubre:
// - Prueba de renderizado
// - Prueba de propiedades recibidas props

import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "./Header";

function renderHeader() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <Header />
    </MemoryRouter>
  );
}

describe("Header", () => {
  it("Renderizado de Header debe renderizar correctamente el logo", () => {
    renderHeader();
    const logo = screen.getByAltText("Logo");
    expect(logo).toBeTruthy(); // sin jest-dom
  });

  it("Renderizado de Header debe contener el enlace a Tienda", () => {
    renderHeader();
    const link = screen.getByRole("link", { name: /tienda/i });
    expect(link).toBeTruthy(); // sin jest-dom
    // opcional: validar que tenga un href (no depende de jest-dom)
    expect(link.getAttribute("href")).toBeTruthy();
  });
});
