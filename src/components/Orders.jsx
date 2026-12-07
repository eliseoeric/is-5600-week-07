import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BASE_URL } from '../config';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const location = useLocation();

  useEffect(() => {
    const controller = new AbortController();

    async function fetchOrders() {
      try {
        const allOrders = [];
        const limit = 25;
        let offset = 0;

        while (!controller.signal.aborted) {
          const response = await fetch(
            `${BASE_URL}/orders?offset=${offset}&limit=${limit}`,
            { signal: controller.signal }
          );

          if (!response.ok) {
            throw new Error('Unable to load orders.');
          }

          const batch = await response.json();

          if (!Array.isArray(batch)) {
            throw new Error('Unexpected response from the server.');
          }

          allOrders.push(...batch);

          if (batch.length < limit) break;
          offset += limit;
        }

        if (!controller.signal.aborted) {
          setOrders(allOrders.reverse());
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchOrders();
    return () => controller.abort();
  }, []);

  function summarizeProducts(products = []) {
    return products.reduce((result, product) => {
      const id = typeof product === 'string' ? product : product._id;
      result[id] = (result[id] || 0) + 1;
      return result;
    }, {});
  }

  return (
    <main className="pa4">
      <h1>Orders</h1>

      {location.state?.message && (
        <p role="status" className="dark-green">
          {location.state.message}
        </p>
      )}

      {loading && <p>Loading orders…</p>}
      {error && <p role="alert" className="dark-red">{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <p>No orders yet.</p>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="overflow-auto">
          <table className="w-100 collapse">
            <thead>
              <tr className="tl">
                <th className="pa3">Order ID</th>
                <th className="pa3">Buyer Email</th>
                <th className="pa3">Products and quantities</th>
                <th className="pa3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="bb b--black-10">
                  <td className="pa3">{order._id}</td>
                  <td className="pa3">{order.buyerEmail}</td>
                  <td className="pa3">
                    {Object.entries(
                      summarizeProducts(order.products)
                    ).map(([id, quantity]) => (
                      <div key={id} className="pv1">
                        <Link to={`/product/${id}`}>{id}</Link>
                        {' '}× {quantity}
                      </div>
                    ))}
                  </td>
                  <td className="pa3">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}