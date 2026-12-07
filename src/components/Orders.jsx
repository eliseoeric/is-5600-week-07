import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BASE_URL } from '../config';

function formatProducts(productIds) {
  const counts = new Map();

  for (const id of productIds) {
    counts.set(id, (counts.get(id) || 0) + 1);
  }

  return Array.from(counts, ([id, quantity]) => `${id} × ${quantity}`).join(', ');
}

export default function Orders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  const { state } = useLocation();

  useEffect(() => {
    const controller = new AbortController();

    async function fetchOrders() {
      try {
        const response = await fetch(`${BASE_URL}/orders?limit=0`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Could not load orders (HTTP ${response.status}).`);
        }

        const data = await response.json();
        setOrders(data.reverse());
      } catch (err) {
        if (!controller.signal.aborted) setError(err.message);
      }
    }

    fetchOrders();
    return () => controller.abort();
  }, []);

  return (
    <main className="center mw8 mv4 pa3">
      <h2 className="f2 mb3">Orders</h2>

      {state?.createdOrderId && (
        <p role="status" className="dark-green">
          Order placed successfully. Order ID: {state.createdOrderId}
        </p>
      )}

      {error && <p role="alert" className="dark-red">{error}</p>}
      {!error && orders === null && <p>Loading orders...</p>}
      {orders?.length === 0 && <p>No orders yet.</p>}

      {orders?.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-100 collapse">
            <thead>
              <tr>
                <th className="tl pa2">Order ID</th>
                <th className="tl pa2">Buyer Email</th>
                <th className="tl pa2">Products × Quantity</th>
                <th className="tl pa2">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id} className="bb b--black-10">
                  <td className="pa2">{order._id}</td>
                  <td className="pa2">{order.buyerEmail}</td>
                  <td className="pa2">{formatProducts(order.products)}</td>
                  <td className="pa2">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}