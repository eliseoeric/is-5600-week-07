import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../state/CartProvider";
import PurchaseForm from "./PurchaseForm";
export default function Cart() {
  const { cartItems, updateItemQuantity, removeFromCart, getCartTotal } =
    useCart();
  return (
    <section className="mw7 center mv4">
      <h1>Cart</h1>
      {!cartItems.length ? (
        <p>
          Your cart is empty. <Link to="/">Browse products</Link>
        </p>
      ) : (
        <>
          <div className="overflow-auto">
            <table className="w-100 collapse">
              <thead>
                <tr>
                  <th scope="col" className="tl pa2">
                    Product
                  </th>
                  <th scope="col" className="pa2">
                    Quantity
                  </th>
                  <th scope="col" className="pa2">
                    Subtotal
                  </th>
                  <th scope="col" className="pa2">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item._id} className="bb b--black-10">
                    <td className="pa2">
                      {item.description ||
                        item.alt_description ||
                        "Untitled print"}
                    </td>
                    <td className="pa2 nowrap tc">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item._id}`}
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateItemQuantity(item._id, item.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span className="ph3">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item._id}`}
                        onClick={() =>
                          updateItemQuantity(item._id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </td>
                    <td className="pa2 tr">
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td className="pa2">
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
          <p className="tr f4">Total: ${getCartTotal().toFixed(2)}</p>
          <PurchaseForm />
        </>
      )}
    </section>
  );
}
