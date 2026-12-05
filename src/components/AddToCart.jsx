import React, { useState } from "react";
import { useCart } from "../state/CartProvider";
export default function AddToCart({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <>
      <button
        type="button"
        className="pa3 ba br2 bg-white pointer"
        onClick={() => {
          addToCart(product);
          setAdded(true);
        }}
      >
        Add to Cart
      </button>
      {added && <p role="status">Added to cart.</p>}
    </>
  );
}
