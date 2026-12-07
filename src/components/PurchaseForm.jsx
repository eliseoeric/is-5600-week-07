import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../state/CartProvider';
import { BASE_URL } from '../config';

export default function PurchaseForm() {
  const { cartItems, removeFromCart } = useCart();
  const [buyerEmail, setBuyerEmail] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const latestCart = useRef(cartItems);
  const navigate = useNavigate();

  useEffect(() => {
    latestCart.current = cartItems;
    return () => {
      latestCart.current = null;
    };
  }, [cartItems]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving || cartItems.length === 0) return;

    setSaving(true);
    setError('');

    const products = cartItems.flatMap(item =>
      Array(item.quantity).fill(item._id)
    );

    try {
      const response = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerEmail: buyerEmail.trim(),
          products,
          status: 'PENDING',
        }),
      });

      if (!response.ok) {
        throw new Error(`Could not save the order (HTTP ${response.status}).`);
      }

      const order = await response.json();
      if (!latestCart.current) return;

      // Clear the purchased cart after the API confirms the order.
      // Preserve any edits made while the request was running.
      if (latestCart.current === cartItems) {
        cartItems.forEach(removeFromCart);
      }

      navigate('/orders', { state: { createdOrderId: order._id } });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="pa3 w-100" onSubmit={handleSubmit}>
      <label className="db mb2" htmlFor="buyer-email">Email address</label>
      <input
        id="buyer-email"
        className="pa2 ba b--black-30 mr2"
        type="email"
        placeholder="student@example.com"
        value={buyerEmail}
        onChange={event => setBuyerEmail(event.target.value)}
        required
        disabled={saving}
      />
      <button
        type="submit"
        className="ph3 pv2 bn bg-dark-blue white pointer"
        disabled={saving}
      >
        {saving ? 'Saving order...' : 'Purchase'}
      </button>
      {error && <p role="alert" className="dark-red">{error}</p>}
    </form>
  );
}