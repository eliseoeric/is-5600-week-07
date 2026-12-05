import React from "react";
import { Link } from "react-router-dom";
export default function Card({
  _id,
  description,
  alt_description,
  user,
  urls,
  price,
}) {
  const title = description || alt_description || "Untitled print";
  return (
    <article className="fl w-100 w-50-ns w-25-l pa2">
      <Link
        to={`/product/${encodeURIComponent(_id)}`}
        className="db link dark-gray dim tc"
      >
        <img
          className="db w-100 br2"
          style={{ height: "13rem", objectFit: "cover" }}
          src={urls.small}
          alt={alt_description || title}
          loading="lazy"
        />
        <h2 className="f5 truncate">{title}</h2>
        <p>
          {user.first_name} {user.last_name}
        </p>
        <p>${Number(price).toFixed(2)}</p>
      </Link>
    </article>
  );
}
