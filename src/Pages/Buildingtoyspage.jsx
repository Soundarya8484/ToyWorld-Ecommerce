import React, { useState } from 'react';
import './Buildingtoyspage.css';

const products = [
  { name: 'Rainbow Stackers', age: 'Ages 2+', price: 349, img: 'product-rainbow-stackers.jpg', alt: 'Rainbow Stackers, a set of wooden arches in soft colours', link: '/product-rainbow-stackers' },
  { name: 'Build-a-House Blocks', age: 'Ages 2+', price: 499, img: 'product-build-a-house-blocks.jpg', alt: 'Colourful plastic house blocks built into a small town of towers and windows', link: '/product-build-a-house-blocks' },
  { name: 'Magnetic Sticks', age: 'Ages 3-6', price: 999, img: 'product-magnetic-sticks.jpg', alt: 'Colourful magnetic sticks and balls built into a pyramid', link: '/product-magnetic-sticks' },
  { name: 'Magnetic Blocks STEM Toy', age: 'Ages 3-8', price: 1299, img: 'product-magnetic-blocks.jpg', alt: 'Coloured magnetic blocks and triangles built into a robot with wheels', link: '/product-magnetic-blocks' },
  { name: 'Miracle Bricks Gear Set', age: 'Ages 3-8', price: 1499, img: 'product-miracle-bricks.jpg', alt: 'Child playing with a gear and block set that builds a tower with spinning wheels', link: '/product-miracle-bricks' },
  { name: 'Loose Building Blocks Set', age: 'Ages 2+', price: 599, img: 'product-loose-building-blocks.jpg', alt: 'A pile of colourful loose building blocks and wheels on a wooden table', link: '/product-loose-building-blocks' },
  { name: 'Build-It Construction Kit', age: 'Ages 4-8', price: 899, img: 'product-construction-kit.jpg', alt: 'Several models built from a colourful construction kit, with a boy building a truck', link: '/product-construction-kit' },
  { name: '125 PCS Construction Building Blocks', age: 'Ages 3-6', price: 160, img: 'product-125-piece-blocks.jpg', alt: 'Colourful construction building blocks with a toy train built from them', link: '/product-125-piece-blocks' },
  { name: 'Ekta House Building Blocks Set 2', age: 'Ages 3+', price: 288, img: 'product-house-building-blocks-set2.jpg', alt: 'Box of house building blocks with colourful blocks built into houses', link: '/product-house-building-blocks-set2' },
  { name: 'Wooden Stacking Tower Blocks', age: 'Ages 3+', price: 349, img: 'product-wooden-stacking-blocks.jpg', alt: 'A tall tower of colourful wooden stacking blocks', link: '/product-wooden-stacking-blocks' },
  { name: 'Wooden Building Block and Tumbling Tower Game Set (54 Pcs)', age: 'Ages 3+', price: 449, img: 'product-wooden-tumbling-tower.jpg', alt: 'Wooden tumbling tower game with blocks stacked on a wooden table', link: '/product-wooden-tumbling-tower' },
  { name: 'Wooden House, Car and Giraffe Blocks', age: 'Ages 3+', price: 549, img: 'product-wooden-house-car-giraffe.jpg', alt: 'Wooden block builds of a house, a car and a giraffe', link: '/product-wooden-house-car-giraffe' },
  { name: '168 Pcs Marble Run Building Blocks', age: 'Ages 3+', price: 699, img: 'product-168-piece-marble-run.jpg', alt: 'Marble run building blocks with a track, a ball and a child playing', link: '/product-168-piece-marble-run' },
  { name: 'Snowflake Puzzle Blocks', age: 'Ages 3+', price: 399, img: 'product-snowflake-puzzle-blocks.jpg', alt: 'Snowflake-style plastic connector blocks built into four different models', link: '/product-snowflake-puzzle-blocks' },
];

function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem('toyworldCart'));
    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('toyworldCart', JSON.stringify(cart));
  window.dispatchEvent(new Event('toyworld-cart-updated'));
}

function Buildingtoyspage() {
  const [addedId, setAddedId] = useState(null);

  function addToCart(item) {
    const id = item.img.replace(/\.[^.]+$/, '');
    const cart = getCart();
    const existing = cart.find((entry) => entry.id === id);

    if (existing) {
      if (Number(existing.quantity) >= 10) {
        window.alert('Maximum quantity allowed is 10.');
        return;
      }
      existing.quantity = Number(existing.quantity) + 1;
    } else {
      cart.push({ id, name: item.name, price: item.price, image: item.img, quantity: 1 });
    }

    saveCart(cart);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1500);
  }

  return (
    <main>
      <section aria-labelledby="category-heading">
        <p>FIND THEIR KIND OF FUN</p>
        <h1 id="category-heading">Building toys</h1>
        <p>Stack, build, and create. Our favourite building toys for little builders.</p>

        <ul>
          {products.map((item) => {
            const id = item.img.replace(/\.[^.]+$/, '');
            return (
              <li key={id}>
                <article>
                  <a href={item.link}>
                    <img src={`/assets/homepage/images/${item.img}`} alt={item.alt} width="800" height="800" />
                    <h2>{item.name}</h2>
                  </a>
                  <p>{item.age}</p>
                  <p>₹{item.price}</p>
                  <button type="button" onClick={() => addToCart(item)}>
                    {addedId === id ? 'Added to cart ✓' : 'Add to cart'}
                  </button>
                </article>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

export default Buildingtoyspage;