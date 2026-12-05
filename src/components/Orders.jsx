import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { request } from "../api";
import Button from "./Button";
export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasNext, setHasNext] = useState(false);
  const [retry, setRetry] = useState(0);
  const location = useLocation();
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const fetchOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await request(`/orders?offset=${offset}&limit=26`, {
          signal: controller.signal,
        });
        if (!Array.isArray(data))
          throw new Error("The API returned an invalid order list");
        if (active) {
          setOrders(data.slice(0, 25));
          setHasNext(data.length > 25);
        }
      } catch (err) {
        if (active && err.name !== "AbortError") setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchOrders();
    return () => {
      active = false;
      controller.abort();
    };
  }, [offset, retry]);
  return (
    <section className="mw8 center">
      <h1>Orders</h1>
      {location.state?.createdOrderId && (
        <p role="status">Order created: {location.state.createdOrderId}</p>
      )}
      {loading ? (
        <p role="status">Loading orders...</p>
      ) : error ? (
        <p role="alert">
          {error}{" "}
          <button onClick={() => setRetry((value) => value + 1)}>Retry</button>
        </p>
      ) : !orders.length ? (
        <p>No orders yet.</p>
      ) : (
        <div className="overflow-auto">
          <table className="w-100 collapse">
            <thead>
              <tr>
                {[
                  "Order ID",
                  "Buyer Email",
                  "Products and quantities",
                  "Status",
                ].map((label) => (
                  <th key={label} className="tl pa2" scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const counts = order.products.reduce((result, product) => {
                  const id =
                    typeof product === "string" ? product : product._id;
                  const label =
                    typeof product === "string"
                      ? product
                      : product.description || product.alt_description || id;
                  result[id] = { label, count: (result[id]?.count || 0) + 1 };
                  return result;
                }, {});
                return (
                  <tr key={order._id} className="bb b--black-10">
                    <td className="pa2">{order._id}</td>
                    <td className="pa2">{order.buyerEmail}</td>
                    <td className="pa2">
                      {Object.values(counts)
                        .map((item) => `${item.label} × ${item.count}`)
                        .join(", ")}
                    </td>
                    <td className="pa2">{order.status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <nav aria-label="Order pagination" className="tc pv3">
        <Button
          text="Previous"
          disabled={loading || offset === 0}
          handleClick={() => setOffset((value) => Math.max(0, value - 25))}
        />
        <Button
          text="Next"
          disabled={loading || !!error || !hasNext}
          handleClick={() => setOffset((value) => value + 25)}
        />
      </nav>
    </section>
  );
}
