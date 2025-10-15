import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TodoList from "../components/TodoList";

describe("TodoList Component", () => {
  test("agrega una tarea correctamente", () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText("Nueva tarea");
    const addButton = screen.getByText("Agregar");

    fireEvent.change(input, { target: { value: "Comprar leche" } });
    fireEvent.click(addButton);

    expect(screen.getByText("Comprar leche")).toBeInTheDocument();
  });

  test("elimina una tarea correctamente", () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText("Nueva tarea");
    const addButton = screen.getByText("Agregar");

    fireEvent.change(input, { target: { value: "Estudiar React" } });
    fireEvent.click(addButton);

    const deleteButton = screen.getByText("Eliminar");
    fireEvent.click(deleteButton);

    expect(screen.queryByText("Estudiar React")).not.toBeInTheDocument();
  });

  test("no agrega tareas vacías", () => {
    render(<TodoList />);

    const addButton = screen.getByText("Agregar");
    fireEvent.click(addButton);

    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  test("agrega varias tareas y elimina una específica", () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText("Nueva tarea");
    const addButton = screen.getByText("Agregar");

    const tareas = ["Tarea 1", "Tarea 2", "Tarea 3"];
    tareas.forEach((tarea) => {
      fireEvent.change(input, { target: { value: tarea } });
      fireEvent.click(addButton);
    });

    const deleteButtons = screen.getAllByText("Eliminar");
    fireEvent.click(deleteButtons[1]); // Eliminar "Tarea 2"

    expect(screen.queryByText("Tarea 2")).not.toBeInTheDocument();
    expect(screen.getByText("Tarea 1")).toBeInTheDocument();
    expect(screen.getByText("Tarea 3")).toBeInTheDocument();
  });

  test("limpia el input después de agregar una tarea", () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText("Nueva tarea");
    const addButton = screen.getByText("Agregar");

    fireEvent.change(input, { target: { value: "Pasear al perro" } });
    fireEvent.click(addButton);

    expect(input).toHaveValue(""); // se limpia correctamente
  });

  test("ignora espacios en blanco como tarea vacía", () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText("Nueva tarea");
    const addButton = screen.getByText("Agregar");

    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.click(addButton);

    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });
});

