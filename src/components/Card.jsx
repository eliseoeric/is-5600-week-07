import React from "react";
import { Link } from "react-router-dom";

const Card = ({ description, alt_description, _id, user, urls, likes }) => {
  const title = description || alt_description || "Untitled print";
  const artist = [user?.first_name, user?.last_name].filter(Boolean).join(" ");

  return (
    <article>
      <Link to={`/product/${_id}`} className="print-card" aria-label={`${title} by ${artist}, ${likes} likes`}>
        <img src={urls?.small} alt="" />
        <dl>
          <dt className="visually-hidden">Title</dt>
          <dd className="print-title">{title}</dd>
          <dt className="visually-hidden">Artist</dt>
          <dd className="muted">{artist}</dd>
          <dt className="visually-hidden">Likes</dt>
          <dd className="muted">{likes} likes</dd>
        </dl>
      </Link>
    </article>
  )
}

export default Card;
