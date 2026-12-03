import React, { useState, useEffect } from 'react';
import { BASE_URL } from '../config';

const productName = (product) => {
  if (!product || typeof product === 'string') return product || '';
  return product.description || product.alt_description || product._id;
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Orders · Prints';
    fetch(`${BASE_URL}/orders`)
      .then((res) => res.json())
      .then((data) => {
        setOrders(Array.isArray(data) ? data : []);
      })
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="panel" aria-labelledby="orders-heading">
      <h1 id="orders-heading">Orders</h1>
      {loading && <div className="spinner" role="status" aria-label="Loading orders"></div>}
      {!loading && orders.length === 0 && <p className="empty">No orders yet.</p>}
      {!loading && orders.length > 0 && (
        <div className="table-wrap">
          <table>
            <caption className="visually-hidden">Orders you have placed</caption>
            <thead>
              <tr>
                <th scope="col">Order ID</th>
                <th scope="col">Buyer email</th>
                <th scope="col">Products</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="id-cell">{order._id}</td>
                  <td>{order.buyerEmail}</td>
                  <td>{Array.isArray(order.products) ? order.products.map(productName).join(', ') : ''}</td>
                  <td><span className="badge">{order.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default Orders;
