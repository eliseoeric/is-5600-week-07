import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../state/CartProvider';
import { BASE_URL } from '../config';

export default function PurchaseForm() {
  const { cartItems } = useCart();

  const [buyerEmail, setBuyerEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    if (submitting || success || cartItems.length === 0) {
      return;
    }

    setSubmitting(true);
    setError('');

    const order = {
      buyerEmail: buyerEmail.trim(),
      products: cartItems.map((item) => item._id),
      status: 'PENDING',
    };

    try {
      const response = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(order),
      });

      if (!response.ok) {
        throw new Error(
          `Unable to create order (${response.status}). Please try again.`
        );
      }

      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="pa3" role="status">
        <p>Order created successfully.</p>
        <Link to="/orders">View orders</Link>
      </div>
    );
  }

  return (
    <form
      className="pt4 pb4 pl2 black-80 w-100 w-50-ns"
      onSubmit={handleSubmit}
    >
      <label htmlFor="buyer-email" className="db mb2">
        Email address
      </label>

      <input
        id="buyer-email"
        className="input-reset ba b--black-20 pa3 w-100"
        placeholder="you@example.com"
        value={buyerEmail}
        onChange={(e) => setBuyerEmail(e.target.value)}
        type="email"
        required
        disabled={submitting}
      />

      <button
        className="pv3 bn bg-black-70 white pointer w-100 mt2"
        type="submit"
        disabled={submitting || cartItems.length === 0}
      >
        {submitting ? 'Creating order...' : 'Purchase'}
      </button>

      <small className="f6 black-60 db mt2">
        Enter your email address to complete purchase.
      </small>

      {error && <p role="alert">{error}</p>}
    </form>
  );
}