import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../state/CartProvider'
import { BASE_URL } from '../config';

export default function PurchaseForm({ disabled }) {
  const { cartItems, clearCart } = useCart();
  const [buyerEmail, setBuyerEmail] = React.useState('')
  const [status, setStatus] = React.useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (disabled) return

    const order = {
      buyerEmail,
      products: cartItems.map((item) => item._id),
      status: "PENDING",
    };

    setStatus('Placing your order…')
    fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(order),
    })
      .then((res) => res.json())
      .then(() => {
        clearCart()
        setStatus('Order placed.')
        setBuyerEmail('')
      })
      .catch(() => {
        setStatus('The order could not be placed. Try again.')
      });
  }

  return (
    <form className="purchase" onSubmit={handleSubmit}>
      <h2>Checkout</h2>
      <label className="visually-hidden" htmlFor="buyer-email">Email address</label>
      <div className="purchase-row">
        <input
          id="buyer-email"
          placeholder="Email address"
          value={buyerEmail}
          onChange={(e) => setBuyerEmail(e.target.value)}
          type="email"
          autoComplete="email"
          required
          disabled={disabled}
        />
        <button className="btn" type="submit" disabled={disabled || buyerEmail.trim() === ''}>
          Purchase
        </button>
      </div>
      <span className="hint" id="email-hint">Enter your email address to complete the purchase.</span>
      <p className="confirm" role="status" aria-live="polite">
        {status} {status === 'Order placed.' && <Link to="/orders">View orders</Link>}
      </p>
    </form>
  )
}
