import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import UnitConverter from "../components/UnitConverter";

describe("UnitConverter Component", () => {
  test("renderiza los campos y el botón", () => {
    render(<UnitConverter />);

    expect(screen.getByText(/Conversor de Unidades/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Celsius/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Fahrenheit/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Convertir/i })).toBeInTheDocument();
  });

  test("convierte Celsius a Fahrenheit correctamente", () => {
    render(<UnitConverter />);

    const inputCelsius = screen.getByLabelText(/Temperatura en/i) as HTMLInputElement;
    const inputFahrenheit = screen.getByLabelText(/Fahrenheit/i) as HTMLInputElement;
    const button = screen.getByRole("button", { name: /Convertir/i });

    fireEvent.change(inputCelsius, { target: { value: "40" } });
    fireEvent.click(button);

    expect(inputFahrenheit.value).toBe("104.00");
  });

  test("convierte Fahrenheit a Celsius correctamente", () => {
    render(<UnitConverter />);

    const inputCelsius = screen.getByLabelText(/Celsius/i) as HTMLInputElement;
    const inputFahrenheit = screen.getByLabelText(/Fahrenheit/i) as HTMLInputElement;
    const button = screen.getByRole("button", { name: /Convertir/i });

    fireEvent.change(inputFahrenheit, { target: { value: "32" } });
    fireEvent.click(button);

    expect(inputCelsius.value).toBe("0.00");
  });

  test("maneja entrada vacía sin errores", () => {
    render(<UnitConverter />);
    const button = screen.getByRole("button", { name: /Convertir/i });

    fireEvent.click(button);

    expect(screen.getByLabelText(/Celsius/i)).toHaveValue("");
    expect(screen.getByLabelText(/Fahrenheit/i)).toHaveValue("");
  });

  test("actualiza valores correctamente tras múltiples conversiones", () => {
    render(<UnitConverter />);

    const inputCelsius = screen.getByLabelText(/Celsius/i) as HTMLInputElement;
    const inputFahrenheit = screen.getByLabelText(/Fahrenheit/i) as HTMLInputElement;
    const button = screen.getByRole("button", { name: /Convertir/i });

    // Primera conversión: 100°C → 212°F
    fireEvent.change(inputCelsius, { target: { value: "100" } });
    fireEvent.click(button);
    expect(inputFahrenheit.value).toBe("212.00");

    // Segunda conversión: 0°F → -17.78°C
    fireEvent.change(inputCelsius, { target: { value: "" } });
    fireEvent.change(inputFahrenheit, { target: { value: "0" } });
    fireEvent.click(button);
    expect(inputCelsius.value).toBe("-17.78");
  });
});
