import { createContext, useContext, useMemo, useState } from "react";
import { foods } from "../data/mockData";

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, setCart] = useState([
    { foodId: 1, quantity: 1 },
    { foodId: 6, quantity: 2 }
  ]);

  const cartItems = useMemo(
    () =>
      cart.map((item) => {
        const food = foods.find((entry) => entry.id === item.foodId);
        return { ...item, ...food, lineTotal: item.quantity * food.price };
      }),
    [cart]
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);

  const addToCart = (foodId) => {
    setCart((current) => {
      const existing = current.find((item) => item.foodId === foodId);
      return existing
        ? current.map((item) =>
            item.foodId === foodId ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...current, { foodId, quantity: 1 }];
    });
  };

  const updateQuantity = (foodId, delta) => {
    setCart((current) =>
      current
        .map((item) =>
          item.foodId === foodId ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const value = {
    cart,
    cartItems,
    cartCount,
    subtotal,
    addToCart,
    updateQuantity
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}

export { CartProvider, useCart };
