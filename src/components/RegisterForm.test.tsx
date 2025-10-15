import { render, screen, fireEvent } from "@testing-library/react";
import RegisterForm from "./RegisterForm";

describe("RegisterForm", () => {
  test("el botón está deshabilitado si los campos están vacíos", () => {
    render(<RegisterForm />);
    const button = screen.getByRole("button", { name: /Registrar/i });
    expect(button).toBeDisabled();
  });

  test("se habilita al completar los campos", () => {
    render(<RegisterForm />);
    fireEvent.change(screen.getByPlaceholderText("Nombre"), { target: { value: "Juan" } });
    fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "juan@test.com" } });

    const button = screen.getByRole("button", { name: /Registrar/i });
    expect(button).not.toBeDisabled();
  });

  test("al enviar se limpian los campos y aparece confirmación", () => {
    render(<RegisterForm />);
    const nombre = screen.getByPlaceholderText("Nombre") as HTMLInputElement;
    const email = screen.getByPlaceholderText("Email") as HTMLInputElement;

    fireEvent.change(nombre, { target: { value: "Ana" } });
    fireEvent.change(email, { target: { value: "ana@test.com" } });

    fireEvent.click(screen.getByRole("button", { name: /Registrar/i }));

    expect(screen.getByText("Registro exitoso")).toBeInTheDocument();
    expect(nombre.value).toBe("");
    expect(email.value).toBe("");
  });
});
