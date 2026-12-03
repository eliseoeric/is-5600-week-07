import React, { useEffect } from 'react';
import PurchaseForm from './PurchaseForm';
import { useCart } from '../state/CartProvider';

const titleOf = (item) => item.description || item.alt_description || 'Untitled print';

const Cart = () => {
  const { cartItems, removeFromCart, updateItemQuantity, getCartTotal } = useCart();

  useEffect(() => {
    document.title = 'Cart · Prints';
  }, []);

  return (
    <section className="panel" aria-labelledby="cart-heading">
      <h1 id="cart-heading">Cart</h1>
      {cartItems.length === 0 ? (
        <p className="empty">Your cart is empty. Add a print from the catalog.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <caption className="visually-hidden">Prints in your cart</caption>
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Quantity</th>
                <th scope="col">Price</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item._id}>
                  <td>{titleOf(item)}</td>
                  <td>
                    <div className="qty">
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Decrease quantity of ${titleOf(item)}`}
                        onClick={() => updateItemQuantity(item._id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Increase quantity of ${titleOf(item)}`}
                        onClick={() => updateItemQuantity(item._id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button type="button" className="text-btn" onClick={() => removeFromCart(item)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="total">Total: ${getCartTotal().toFixed(2)}</p>
      <PurchaseForm disabled={cartItems.length === 0} />
    </section>
  );
};

export default Cart;
