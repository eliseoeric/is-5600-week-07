import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { request } from "../api";
import AddToCart from "./AddToCart";
export default function SingleView() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setProduct(null);
    setError("");
    request(`/products/${encodeURIComponent(id)}`, {
      signal: controller.signal,
    })
      .then((data) => {
        if (active) setProduct(data);
      })
      .catch((err) => {
        if (active && err.name !== "AbortError") setError(err.message);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [id]);
  if (error)
    return (
      <section role="alert">
        <h1>Could not load product</h1>
        <p>{error}</p>
        <Link to="/">Back to products</Link>
      </section>
    );
  if (!product) return <p role="status">Loading product...</p>;
  const title =
    product.description || product.alt_description || "Untitled print";
  return (
    <article className="mw7 center ba b--black-10 br2 mv4">
      <div className="pa3">
        <Link to="/">Back to products</Link>
      </div>
      <img
        className="db w-100"
        src={product.urls.regular}
        alt={product.alt_description || title}
      />
      <div className="pa3">
        <h1>{title}</h1>
        <p>
          By {product.user.first_name} {product.user.last_name}
        </p>
        <p>{product.likes} Likes</p>
        <p>${product.price.toFixed(2)}</p>
        <AddToCart product={product} />
      </div>
    </article>
  );
}
