import { useCart } from '../state/CartProvider';

export default function AddToCart({ product }) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      className="pointer f5 ph3 pv2 ba bg-black white"
      onClick={() => addToCart(product)}
    >
      Add to Cart
    </button>
  );
}