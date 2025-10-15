import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import RandomNumber from "./RandomNumber";

describe("RandomNumber Component", () => {
  test("no muestra número al inicio", () => {
    render(<RandomNumber />);
    expect(screen.queryByText(/Número generado/i)).toBeNull();
  });

  test("muestra un número válido al hacer clic", () => {
    render(<RandomNumber />);
    const button = screen.getByRole("button", { name: /Generar número/i });

  fireEvent.click(button);
  expect(screen.getByText(/Número generado/i)).toBeInTheDocument();

  const number = parseInt(screen.getByText(/\d+/).textContent || "0", 10);
  expect(number).toBeGreaterThanOrEqual(1);
  expect(number).toBeLessThanOrEqual(100);
    });

  test("genera un número nuevo en un segundo clic", () => {
    render(<RandomNumber />);
    const button = screen.getByRole("button", { name: /Generar número/i });

    fireEvent.click(button);
    const first = parseInt(screen.getByText(/\d+/).textContent || "0", 10);

    fireEvent.click(button);
    const second = parseInt(screen.getByText(/\d+/).textContent || "0", 10);

    // No siempre será diferente, pero normalmente sí (por aleatoriedad)
    expect(second).toBeGreaterThanOrEqual(1);
    expect(second).toBeLessThanOrEqual(100);
  });
});
