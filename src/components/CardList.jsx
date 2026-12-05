import React, { useEffect, useState } from "react";
import { request } from "../api";
import Card from "./Card";
import Button from "./Button";
import Search from "./Search";
export default function CardList() {
  const limit = 10;
  const [offset, setOffset] = useState(0);
  const [tag, setTag] = useState("");
  const [products, setProducts] = useState([]);
  const [hasNext, setHasNext] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError("");
    const fetchProducts = async () => {
      try {
        // One lookahead product determines whether a further page exists.
        const query = new URLSearchParams({ offset, limit: limit + 1 });
        if (tag) query.set("tag", tag);
        const data = await request(`/products?${query}`, {
          signal: controller.signal,
        });
        if (!Array.isArray(data))
          throw new Error("The API returned an invalid product list");
        if (active) {
          setProducts(data.slice(0, limit));
          setHasNext(data.length > limit);
        }
      } catch (err) {
        if (active && err.name !== "AbortError") setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchProducts();
    return () => {
      active = false;
      controller.abort();
    };
  }, [offset, tag, retry]);
  const filterTags = (value) => {
    setOffset(0);
    setTag(value);
  };
  return (
    <section>
      <h1>Explore the prints</h1>
      <Search handleSearch={filterTags} />
      {loading ? (
        <p role="status">Loading products...</p>
      ) : error ? (
        <div role="alert">
          {error}{" "}
          <button onClick={() => setRetry((value) => value + 1)}>Retry</button>
        </div>
      ) : products.length ? (
        <div className="cf">
          {products.map((product) => (
            <Card key={product._id} {...product} />
          ))}
        </div>
      ) : (
        <p role="status">No products found.</p>
      )}
      <nav aria-label="Product pagination" className="tc pv3">
        <Button
          text="Previous"
          disabled={loading || offset === 0}
          handleClick={() => setOffset((value) => Math.max(0, value - limit))}
        />
        <span>Page {Math.floor(offset / limit) + 1}</span>
        <Button
          text="Next"
          disabled={loading || !!error || !hasNext}
          handleClick={() => setOffset((value) => value + limit)}
        />
      </nav>
    </section>
  );
}
