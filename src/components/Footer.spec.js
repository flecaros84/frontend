// src/components/Footer.spec.js
// Prueba de Footer que cubre:
// - Prueba de renderizado
// - Prueba de propiedades recibidas props

import React from "react";
import { render, screen } from "@testing-library/react";
import Footer from "./Footer";

describe("Footer", () => {
  it("Props muestra correctamente el texto de copyright", () => {
    render(<Footer />);
    // busca por partes del texto para no depender del símbolo ©
    const anio = new Date().getFullYear().toString();

    const tieneAnio = screen.queryByText((content) =>
      content.includes(anio)
    );
    const tieneMarca = screen.queryByText((content) =>
      content.toLowerCase().includes("könig arquitectura")
    );

    expect(tieneAnio).toBeTruthy();  // sin jest-dom
    expect(tieneMarca).toBeTruthy(); // sin jest-dom
  });
});
