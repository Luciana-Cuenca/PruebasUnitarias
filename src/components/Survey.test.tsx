import { render, screen, fireEvent } from "@testing-library/react";
import Survey from "./Survey";

describe("Survey", () => {
  test("flujo completo de la encuesta", () => {
    render(<Survey />);

    // Verifica que existen las 5 opciones
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(5);

    // Seleccionar la opción "4"
    const radio = screen.getByLabelText("4");
    fireEvent.click(radio);
    expect(radio).toBeChecked();

    // Enviar respuesta
    fireEvent.click(screen.getByRole("button", { name: /Enviar/i }));

    // Confirmación
    expect(screen.getByText("¡Gracias por tu respuesta!")).toBeInTheDocument();
    expect(screen.getByText("Tu puntuación: 4")).toBeInTheDocument();
  });

  test("muestra advertencia si no se selecciona una opción", () => {
    render(<Survey />);

    // Intentar enviar sin seleccionar nada
    fireEvent.click(screen.getByRole("button", { name: /Enviar/i }));

    // Mensaje de advertencia visible
    expect(screen.getByText(/Por favor selecciona una opción/i)).toBeInTheDocument();
  });

  test("solo se puede seleccionar una opción a la vez", () => {
    render(<Survey />);

    const option3 = screen.getByLabelText("3");
    const option5 = screen.getByLabelText("5");

    fireEvent.click(option3);
    expect(option3).toBeChecked();

    fireEvent.click(option5);
    expect(option5).toBeChecked();
    expect(option3).not.toBeChecked();
  });
});
