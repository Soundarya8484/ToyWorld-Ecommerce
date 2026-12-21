import React from 'react';
import { useLocation } from 'react-router-dom';
import './Categorypage.css';

const toys = {
  rainbow: { name: 'Rainbow Stackers', age: 'Ages 2+', price: '₹349', img: 'product-rainbow-stackers.jpg', alt: 'Rainbow Stackers, a set of wooden arches in soft colours', link: '/product-rainbow-stackers' },
  bear: { name: 'Maple the Bear', age: 'Ages 1+', price: '₹649', img: 'product-maple-the-bear.jpg', alt: 'Maple the Bear, a soft golden-brown plush teddy bear', link: '/product-maple-the-bear' },
  rocket: { name: 'Blast-Off Rocket', age: 'Ages 3+', price: '₹599', img: 'product-blast-off-rocket.jpg', alt: 'Blast-Off Rocket, a red and yellow launcher rocket', link: '/product-blast-off-rocket' },
  dino: { name: 'Dino Pals Puzzle', age: 'Ages 4+', price: '₹319', img: 'product-dino-pals-puzzle.jpg', alt: 'Dino Pals Puzzle, a wooden jigsaw with cartoon dinosaurs', link: '/product-dino-pals-puzzle' },
};

const categories = {
  '/category-building-toys': {
    title: 'Building toys',
    intro: 'Stack, snap and build something new every day.',
    items: [toys.rainbow, toys.rocket],
  },
  '/category-plush-friends': {
    title: 'Plush friends',
    intro: 'Soft, huggable buddies for cuddles and adventures.',
    items: [toys.bear],
  },
  '/category-arts-crafts': {
    title: 'Arts & crafts',
    intro: 'Colourful ways to create, paint and make.',
    items: [],
  },
  '/category-games-puzzles': {
    title: 'Games & puzzles',
    intro: 'Fun for solo play, family game night and rainy days.',
    items: [toys.dino],
  },
};

function Categorypage() {
  const { pathname } = useLocation();
  const category = categories[pathname];

  if (!category) {
    return (
      <main>
        <h1>Category not found</h1>
        <p><a href="/shop">Back to the shop</a></p>
      </main>
    );
  }

  return (
    <main>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <a href="/shop">Shop</a> / <span>{category.title}</span>
      </nav>

      <p className="eyebrow">CATEGORY</p>
      <h1>{category.title}</h1>
      <p className="intro">{category.intro}</p>

      {category.items.length === 0 ? (
        <p className="empty">New toys are coming soon. <a href="/shop">Browse all toys</a></p>
      ) : (
        <ul className="category-grid">
          {category.items.map((item) => (
            <li key={item.name}>
              <article>
                <a href={item.link}>
                  <img src={`/assets/homepage/images/${item.img}`} alt={item.alt} width="800" height="800" />
                  <h2>{item.name}</h2>
                </a>
                <p>{item.age} · {item.price}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default Categorypage;