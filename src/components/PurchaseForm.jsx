import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { request } from "../api";
import { useCart } from "../state/CartProvider";
export default function PurchaseForm() {
  const { cartItems, clearCart } = useCart();
  const [buyerEmail, setBuyerEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);
  const navigate = useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current || !cartItems.length || !buyerEmail.trim()) return;
    submitting.current = true;
    setPending(true);
    setError("");
    try {
      // The supplied order schema stores product IDs. Repeating each ID preserves quantity.
      const products = cartItems.flatMap((item) =>
        Array(item.quantity).fill(item._id)
      );
      const order = await request("/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerEmail: buyerEmail.trim(),
          products,
          status: "PENDING",
        }),
      });
      if (!order?._id) throw new Error("The server did not confirm the order");
      clearCart();
      navigate("/orders", { state: { createdOrderId: order._id } });
    } catch (err) {
      setError(err.message);
    } finally {
      submitting.current = false;
      setPending(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="pv3">
      <label htmlFor="buyer-email" className="db mb2">
        Email address
      </label>
      <input
        id="buyer-email"
        type="email"
        required
        value={buyerEmail}
        onChange={(event) => setBuyerEmail(event.target.value)}
        className="pa2 ba br2 mr2"
      />
      <button
        type="submit"
        disabled={pending || !cartItems.length}
        className="pa2 ba br2 bg-white pointer"
      >
        {pending ? "Submitting..." : "Purchase"}
      </button>
      <small className="db mt2 gray">
        Course demo checkout; no payment is collected.
      </small>
      {error && (
        <p role="alert">
          Order was not confirmed: {error}. Your cart has been kept.
        </p>
      )}
    </form>
  );
}
