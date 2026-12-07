import React from 'react';
import { useCart } from '../state/CartProvider';
import PurchaseForm from './PurchaseForm';

export default function Cart() {
  const { cartItems, updateItemQuantity, removeFromCart, getCartTotal } = useCart();

  return (
    <main className="center mw7 mv4 pa3">
      <h2 className="f2 mb3">Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <table className="w-100 ba b--black-20 pa2">
          <thead>
            <tr>
              <th className="tl pv2">Product</th>
              <th className="tc pv2">Quantity</th>
              <th className="tr pv2">Subtotal</th>
              <th className="tr pv2">Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map(item => (
              <tr key={item._id}>
                <td className="tl pv2">
                  {item.description || item.alt_description || 'Untitled print'}
                </td>
                <td className="tc pv2">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={item.quantity === 1}
                    onClick={() => updateItemQuantity(item._id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="mh2">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => updateItemQuantity(item._id, item.quantity + 1)}
                  >
                    +
                  </button>
                </td>
                <td className="tr pv2">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
                <td className="tr pv2">
                  <button type="button" onClick={() => removeFromCart(item)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p className="tr f4">Total: ${getCartTotal().toFixed(2)}</p>

      {cartItems.length > 0 && (
        <div className="flex justify-end">
          <PurchaseForm />
        </div>
      )}
    </main>
  );
}