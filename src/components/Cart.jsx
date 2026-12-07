import { Link } from 'react-router-dom';
import { useCart } from '../state/CartProvider';
import PurchaseForm from './PurchaseForm';

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateItemQuantity,
    getCartTotal,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <main className="pa4">
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/" className="link blue">
          Browse products
        </Link>
      </main>
    );
  }

  return (
    <main className="pa4">
      <h1>Your cart</h1>

      <div className="overflow-auto">
        <table className="w-100 collapse">
          <thead>
            <tr className="tl">
              <th className="pa3">Product</th>
              <th className="pa3">Price</th>
              <th className="pa3">Quantity</th>
              <th className="pa3">Subtotal</th>
              <th className="pa3">Remove</th>
            </tr>
          </thead>

          <tbody>
            {cartItems.map((item) => (
              <tr key={item._id} className="bb b--black-10">
                <td className="pa3">
                  <Link to={`/product/${item._id}`}>
                    {item.description ||
                      item.alt_description ||
                      'Untitled print'}
                  </Link>
                </td>

                <td className="pa3">
                  ${Number(item.price).toFixed(2)}
                </td>

                <td className="pa3">
                  <button
                    type="button"
                    disabled={item.quantity <= 1}
                    onClick={() =>
                      updateItemQuantity(item._id, item.quantity - 1)
                    }
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span className="ph3">{item.quantity}</span>

                  <button
                    type="button"
                    onClick={() =>
                      updateItemQuantity(item._id, item.quantity + 1)
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </td>

                <td className="pa3">
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </td>

                <td className="pa3">
                  <button
                    type="button"
                    onClick={() => removeFromCart(item)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Total: ${getCartTotal().toFixed(2)}</h2>
      <PurchaseForm />
    </main>
  );
}