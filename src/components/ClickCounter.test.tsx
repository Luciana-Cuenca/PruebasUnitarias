import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ClickCounter from "../components/ClickCounter";

describe("ClickCounter Component", () => {
  let store: Record<string, string>;

  beforeEach(() => {
    store = {};
    const mockLocalStorage = {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => { store[key] = value.toString(); },
      clear: () => { store = {}; },
    };
    Object.defineProperty(window, "localStorage", { value: mockLocalStorage });
  });

  test("muestra 0 si no hay valor en localStorage", () => {
    render(<ClickCounter />);
    expect(screen.getByText(/Has hecho clic:/)).toHaveTextContent("0 veces");
  });

  test("carga el valor guardado y lo incrementa", () => {
    localStorage.setItem("click-counter", "5");
    render(<ClickCounter />);
    const button = screen.getByRole("button", { name: /Haz clic aquí/i });
    fireEvent.click(button);
    expect(screen.getByText(/Has hecho clic:/)).toHaveTextContent("6 veces");
    expect(localStorage.getItem("click-counter")).toBe("6");
  });

  test("incrementa correctamente con varios clics", () => {
    render(<ClickCounter />);
    const button = screen.getByRole("button", { name: /Haz clic aquí/i });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(screen.getByText(/Has hecho clic:/)).toHaveTextContent("2 veces");
  });

  test("usa 0 si el valor guardado no es válido", () => {
    localStorage.setItem("click-counter", "NaN");
    render(<ClickCounter />);
    expect(screen.getByText(/Has hecho clic:/)).toHaveTextContent("0 veces");
  });
});
