// src/hooks/useCart.spec.js

import { renderHook, act } from "@testing-library/react";
import useCart from "./useCart";

describe("Hook useCart - Gestión del estado", () => {

  beforeEach(() => {
    localStorage.clear();
  });

  it("agrega un producto correctamente al carrito", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.add("PLN-0001", 1);
    });

    expect(result.current.items.length).toBe(1);
    expect(result.current.items[0].productId).toBe("PLN-0001");
    expect(result.current.items[0].qty).toBe(1);
  });

  it("elimina un producto correctamente", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.add("PLN-0001", 1);
    });

    act(() => {
      result.current.remove("PLN-0001");
    });

    expect(result.current.items.length).toBe(0);
  });
});

