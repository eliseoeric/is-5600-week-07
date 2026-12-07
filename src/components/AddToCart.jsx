import React from 'react';
import { useCart } from '../state/CartProvider';

export default function AddToCart({ product }) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      className="ml2 ph3 pv2 br2 bn bg-dark-blue white pointer"
      onClick={() => addToCart(product)}
    >
      Add to Cart
    </button>
  );
}