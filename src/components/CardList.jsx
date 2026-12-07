import React, { useState, useEffect } from 'react'
import Card from './Card'
import Button from './Button'
import Search from './Search'
import { BASE_URL } from '../config'

const CardList = () => {
  const limit = 10;
  const [offset, setOffset] = useState(0);
  const [tag, setTag] = useState('');
  const [products, setProducts] = useState([]);

  // Fetch a page of products from the Node API (server-side pagination)
  const fetchProducts = () => {
    const tagParam = tag ? `&tag=${encodeURIComponent(tag)}` : '';
    fetch(`${BASE_URL}/products?offset=${offset}&limit=${limit}${tagParam}`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Error fetching products:', err));
  };

  // Re-fetch whenever the page or tag filter changes
  useEffect(() => {
    fetchProducts();
  }, [offset, tag]);

  const filterTags = (tagQuery) => {
    setOffset(0);
    setTag(tagQuery);
  };

  return (
    <div className="cf pa2">
      <Search filter={filterTags} />
      <div className="mt2 mb2">
        {products && products.map((product) => (
          <Card key={product._id} {...product} />
        ))}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={() => setOffset(Math.max(0, offset - limit))} />
        <Button text="Next" handleClick={() => setOffset(offset + limit)} />
      </div>
    </div>
  )
}

export default CardList;
