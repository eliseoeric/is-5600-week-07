import React, { useState } from 'react';
import { useCart } from '../state/CartProvider';
import { BASE_URL } from '../config';

export default function PurchaseForm() {
  const { cartItems, removeFromCart } = useCart();

  const [buyerEmail, setBuyerEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!buyerEmail.trim() || cartItems.length === 0) {
      return;
    }

    setLoading(true);
    setMessage('');

    const order = {
      buyerEmail: buyerEmail.trim(),
      products: cartItems.map(item => item._id),
      status: 'PENDING'
    };

    try {
      const response = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(order)
      });

      if (!response.ok) {
        throw new Error('Order creation failed');
      }

      await response.json();

      alert('Order placed successfully!');

      cartItems.forEach(item => removeFromCart(item));
      setBuyerEmail('');

    } catch (error) {
      console.error(error);
      setMessage('Unable to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="pt4 pb4 pl2 black-80"
      onSubmit={handleSubmit}>

      <fieldset className="cf bn ma0 pa0">
        <div className="flex mb2">
          <input
            className="f6 input-reset ba b--black-20 pa3"
            placeholder="Email Address"
            value={buyerEmail}
            onChange={e => setBuyerEmail(e.target.value)}
            type="email"
            required
          />

          <button
            className="bn bg-black-70 white pointer pa3"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Purchase'}
          </button>
        </div>

        <small className="f6 black-60 db mb2">
          Enter your email address to complete purchase
        </small>

        {message && <p className="red">{message}</p>}
      </fieldset>
    </form>
  );
}