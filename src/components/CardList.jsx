import React, { useState, useEffect } from 'react'
import Card from './Card'
import Button from './Button'
import Search from './Search'
import { BASE_URL } from '../config'

const CardList = () => {
  // number of products per page
  const limit = 10;

  // pagination offset
  const [offset, setOffset] = useState(0);
  // products loaded from the Node API
  const [products, setProducts] = useState([]);
  // optional tag filter (used by the Search component)
  const [tag, setTag] = useState('');

  // Fetch products from the server using the API's pagination
  const fetchProducts = () => {
    const tagQuery = tag ? `&tag=${encodeURIComponent(tag)}` : '';
    fetch(`${BASE_URL}/products?offset=${offset}&limit=${limit}${tagQuery}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => console.error('Error fetching products:', err));
  };

  // Re-fetch whenever the offset or tag changes
  useEffect(() => {
    fetchProducts();
  }, [offset, tag]);

  const filterTags = (tagQuery) => {
    setOffset(0);
    setTag(tagQuery || '');
  };

  const handlePrevious = (e) => {
    e && e.preventDefault();
    setOffset(Math.max(0, offset - limit));
  };

  const handleNext = (e) => {
    e && e.preventDefault();
    setOffset(offset + limit);
  };

  return (
    <div className="cf pa2">
      <Search handleSearch={filterTags} />
      <div className="mt2 mb2">
        {products && products.map((product) => (
          <Card key={product._id} {...product} />
        ))}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={handlePrevious} />
        <Button text="Next" handleClick={handleNext} />
      </div>
    </div>
  )
}

export default CardList;
