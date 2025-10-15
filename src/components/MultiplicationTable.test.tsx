import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MultiplicationTable from "./MultiplicationTable";

describe("MultiplicationTable", () => {
  test("genera correctamente la tabla del número ingresado", () => {
    render(<MultiplicationTable />);
    const input = screen.getByPlaceholderText("Número");
    const button = screen.getByRole("button", { name: /Generar/i });

    fireEvent.change(input, { target: { value: "5" } });
    fireEvent.click(button);

    expect(screen.getByText("Tabla del 5")).toBeInTheDocument();
    expect(screen.getByText("5 × 1 = 5")).toBeInTheDocument();
    expect(screen.getByText("5 × 10 = 50")).toBeInTheDocument();
  });

  test("no genera tabla si el input está vacío", () => {
    render(<MultiplicationTable />);
    fireEvent.click(screen.getByRole("button", { name: /Generar/i }));
    expect(screen.queryByText(/Tabla del/)).toBeNull();
  });

  test("actualiza la tabla si se cambia el número", () => {
    render(<MultiplicationTable />);
    const input = screen.getByPlaceholderText("Número");
    const button = screen.getByRole("button", { name: /Generar/i });

    fireEvent.change(input, { target: { value: "3" } });
    fireEvent.click(button);
    expect(screen.getByText("Tabla del 3")).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "7" } });
    fireEvent.click(button);
    expect(screen.getByText("Tabla del 7")).toBeInTheDocument();
    expect(screen.getByText("7 × 10 = 70")).toBeInTheDocument();
  });

  test("maneja correctamente valores no numéricos", () => {
    render(<MultiplicationTable />);
    const input = screen.getByPlaceholderText("Número");
    const button = screen.getByRole("button", { name: /Generar/i });

    fireEvent.change(input, { target: { value: "abc" } });
    fireEvent.click(button);

    // No debe generar tabla si el valor no es válido
    expect(screen.queryByText(/Tabla del/)).toBeNull();
  });
});
