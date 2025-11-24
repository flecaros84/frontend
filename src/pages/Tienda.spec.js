// src/pages/Tienda.spec.js
// Simulación de eventos en Tienda que cubre:
// - Agregar un producto al carrito al hacer clic

import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Tienda from "./Tienda";

describe("Simulación de eventos en Tienda", () => {
  it("agrega un producto al carrito al hacer clic", async () => {
    render(<Tienda />);
    const botones = await screen.findAllByText("Agregar al carro");

    expect(botones.length).toBeGreaterThan(0);

    // Simula clic del usuario
    await userEvent.click(botones[0]);

    // Verifica cambio de estado (contador del carrito)
    const count = localStorage.getItem("cartCount");
    expect(Number(count)).toBeGreaterThan(0);
  });
});
