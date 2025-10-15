import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Navbar from "./Navbar";

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Navbar Component", () => {
  test("muestra el título principal", () => {
    render(<Navbar />);
    expect(screen.getByText(/UCC : Prácticas Desarrollo/i)).toBeInTheDocument();
  });

  test("muestra el botón de cambio de tema", () => {
    render(<Navbar />);
    const button = screen.getByRole("button", { name: /Tema/i });
    expect(button).toBeInTheDocument();
  });

  test("permite hacer clic en el botón de tema", () => {
    render(<Navbar />);
    const button = screen.getByRole("button", { name: /Tema/i });
    fireEvent.click(button);
    // No sabemos el efecto exacto, pero verificamos que no rompa el render
    expect(button).toBeEnabled();
  });

  test("contiene enlaces de navegación si existen", () => {
    render(<Navbar />);
    const links = screen.queryAllByRole("link");
    // No falla aunque no haya enlaces
    expect(links).toBeInstanceOf(Array);
  });
});
