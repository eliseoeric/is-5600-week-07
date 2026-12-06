import React, { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';
import { BASE_URL } from '../config';

const CardList = () => {
  const limit = 10;

  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState([]);
  const [tag, setTag] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setError('');

        let url = `${BASE_URL}/products?offset=${offset}&limit=${limit}`;

        if (tag) {
          url += `&tag=${encodeURIComponent(tag)}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error('Unable to fetch products');
        }

        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error(error);
        setError('Unable to load products.');
      }
    };

    fetchProducts();
  }, [offset, limit, tag]);

  const filterTags = (tagQuery) => {
    setOffset(0);
    setTag(tagQuery.trim());
  };

  const handlePrevious = (event) => {
    event.preventDefault();
    setOffset(previous => Math.max(0, previous - limit));
  };

  const handleNext = (event) => {
    event.preventDefault();

    if (products.length === limit) {
      setOffset(previous => previous + limit);
    }
  };

  return (
    <div className="cf pa2">
      <Search filter={filterTags} />

      {error && <p className="red tc">{error}</p>}

      <div className="mt2 mb2 cf">
        {products.map(product => (
          <Card key={product._id} {...product} />
        ))}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button
          text="Previous"
          handleClick={handlePrevious}
        />

        <Button
          text="Next"
          handleClick={handleNext}
        />
      </div>
    </div>
  );
};

export default CardList;