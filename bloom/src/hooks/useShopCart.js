import { useState, useCallback } from "react";

export function useShopCart(cart = [], updateCart) {
  const [addedId, setAddedId] = useState(null);

  const addToCart = useCallback(
    (product) => {
      if (!updateCart) return;

      const existingIndex = cart.findIndex(
        (item) => String(item.id) === String(product.id)
      );

      let updatedCart;
      if (existingIndex > -1) {
        // Item already exists: increase quantity
        updatedCart = cart.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // New item: match teammate's exact property names from cart.jsx
        updatedCart = [
          ...cart,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          },
        ];
      }

      updateCart(updatedCart);

      // Trigger temporary "Added" state on the clicked button
      setAddedId(product.id);
      setTimeout(() => {
        setAddedId((prev) => (prev === product.id ? null : prev));
      }, 1200);
    },
    [cart, updateCart]
  );

  return { addToCart, addedId };
}