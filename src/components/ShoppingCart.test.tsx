import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ShoppingCart from "./ShoppingCart";

describe("ShoppingCart", () => {
  test("flujo completo del carrito", async () => {
    render(<ShoppingCart />);

    // Estado inicial
    expect(screen.getByText("El carrito está vacío")).toBeInTheDocument();
    expect(screen.getByText("Total: $0")).toBeInTheDocument();

    // Agregar productos
    const addButtons = screen.getAllByRole("button", { name: /Agregar al carrito/i });

    fireEvent.click(addButtons[0]); // Manzana ($2)
    await waitFor(() => expect(screen.getByText("Total: $2")).toBeInTheDocument());

    fireEvent.click(addButtons[1]); // Banana ($1)
    await waitFor(() => expect(screen.getByText("Total: $3")).toBeInTheDocument());

    // Eliminar primer producto (Manzana)
    fireEvent.click(screen.getAllByRole("button", { name: /Eliminar/i })[0]);
    await waitFor(() => expect(screen.getByText("Total: $1")).toBeInTheDocument());
  });
});
