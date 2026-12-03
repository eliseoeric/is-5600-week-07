import React, { useState } from 'react';
import { useCart } from '../state/CartProvider';

export default function AddToCart({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addToCart(product);
    setAdded(true);
  };

  const title = product.description || product.alt_description || 'this print';

  return (
    <div>
      <button type="button" className="btn" onClick={handleClick}>
        Add to cart
      </button>
      <span className="added" role="status" aria-live="polite">
        {added ? `${title} added to cart.` : ''}
      </span>
    </div>
  );
}
