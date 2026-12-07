import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../state/CartProvider';
import { BASE_URL } from '../config';

export default function PurchaseForm() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const [buyerEmail, setBuyerEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (pending.current || cartItems.length === 0) return;

    pending.current = true;
    setSubmitting(true);
    setError('');

    const order = {
      buyerEmail: buyerEmail.trim(),
      products: cartItems.flatMap((item) =>
        Array(item.quantity).fill(item._id)
      ),
      status: 'PENDING',
    };

    try {
      const response = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });

      if (!response.ok) {
        throw new Error('Unable to create your order. Please try again.');
      }

      const savedOrder = await response.json();

      if (!savedOrder._id) {
        throw new Error('The server did not confirm your order.');
      }

      clearCart();
      navigate('/orders', {
        state: { message: 'Your order was created successfully.' },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  return (
    <form className="pv4" onSubmit={handleSubmit}>
      <label htmlFor="buyer-email" className="db mb2">
        Email address
      </label>

      <input
        id="buyer-email"
        className="pa3 ba b--black-20 mr3"
        type="email"
        required
        autoComplete="email"
        value={buyerEmail}
        onChange={(event) => setBuyerEmail(event.target.value)}
        disabled={submitting}
        placeholder="you@example.com"
      />

      <button
        className="pa3 bn bg-black white pointer"
        type="submit"
        disabled={submitting || cartItems.length === 0}
      >
        {submitting ? 'Submitting…' : 'Purchase'}
      </button>

      {error && <p role="alert" className="dark-red">{error}</p>}
    </form>
  );
}