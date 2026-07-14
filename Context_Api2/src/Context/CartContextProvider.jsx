import { useState } from "react";
import CartContext from "./CartContext";

function CartContextProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Add Item
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  // Remove One Item
  const removeFromCart = (index) => {
    setCart((prevCart) =>
      prevCart.filter((_, i) => i !== index)
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartContextProvider;