import { BASE_URL } from '../config';
import React, { useState, useEffect } from 'react'
import Card from './Card'
import Button from './Button'
import Search from './Search'

const CardList = () => {
  // define the limit state variable and set it to 10
  const limit = 10;

  // Define the offset state variable and set it to 0
  const [offset, setOffset] = useState(0);
  // Define the products state variable and set it to the default dataset
  const [products, setProducts] = useState([]);
  const [tag, setTag] = useState('');

  useEffect(() => {
    const query = new URLSearchParams({
      offset: String(offset),
      limit: String(limit)
    });

    if (tag) query.set('tag', tag);

    fetch(`${BASE_URL}/products?${query}`)
      .then(res => {
        if (!res.ok) throw new Error('Unable to load products');
        return res.json();
      })
      .then(setProducts)
      .catch(console.error);
  }, [offset, tag]);

  const filterTags = (tagQuery) => {
    setOffset(0);
    setTag(tagQuery);
  };

  return (
    <div className="cf pa2">
      <Search handleSearch={filterTags}/>
      <div className="mt2 mb2">
      {products && products.map((product) => (
          <Card key={product._id} {...product} />
        ))}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={() => setOffset(Math.max(0, offset - limit))} />
        <Button text="Next" handleClick={() => products.length === limit && setOffset(offset + limit)} />
      </div>
    </div>
  )
}

export default CardList;