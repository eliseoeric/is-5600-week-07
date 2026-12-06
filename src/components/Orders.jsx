import { useEffect, useState } from 'react';
import { BASE_URL } from '../config';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchOrders() {
      try {
        const response = await fetch(`${BASE_URL}/orders`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Unable to load orders (${response.status})`
          );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('The API did not return an order list.');
        }

        setOrders(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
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

  return (
    <div className="center mw7 ba mv4">
      <div className="bg-white pa3 mb3">
        <h2 className="f2 mb2">Orders</h2>

        {loading ? (
          <p role="status">Loading orders...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <div className="overflow-auto">
            <table className="w-100">
              <thead>
                <tr>
                  <th className="tl pv2">Order ID</th>
                  <th className="tl pv2">Buyer Email</th>
                  <th className="tl pv2">Products</th>
                  <th className="tl pv2">Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className="tl pv2">{order._id}</td>
                    <td className="tl pv2">{order.buyerEmail}</td>
                    <td className="tl pv2">
                      {(order.products ?? [])
                        .map((product) =>
                          typeof product === 'string'
                            ? product
                            : product.description ??
                              product.alt_description ??
                              product._id
                        )
                        .join(', ')}
                    </td>
                    <td className="tl pv2">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}