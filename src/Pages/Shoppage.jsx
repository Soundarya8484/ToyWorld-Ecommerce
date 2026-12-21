import React from 'react';
import { Link } from 'react-router-dom';
import './Shoppage.css';

const categories = [
  { to: '/category-building-toys', image: 'cat-building-toys.jpg', name: 'Building toys', alt: 'Wooden building blocks forming a castle on a yellow background' },
  { to: '/category-plush-friends', image: 'cat-plush-friends.jpg', name: 'Plush friends', alt: 'Soft plush bunny and fox sitting together on a pink background' },
  { to: '/category-arts-crafts', image: 'cat-arts-crafts.jpg', name: 'Arts & crafts', alt: 'Crayons, a paint palette and a rainbow drawing on a blue background' },
  { to: '/category-games-puzzles', image: 'cat-games-puzzles.jpg', name: 'Games & puzzles', alt: 'Wooden whale and fish puzzle pieces on a green background' },
  { to: '/category-outdoor-play', image: 'cat-outdoor-play.jpg', name: 'Outdoor play', alt: 'A striped beach ball and a mint green skipping rope on an orange background' },
];

function Shoppage() {
  return (
    <main className="shop-page">
      <section aria-labelledby="shop-heading">
        <p className="shop-eyebrow">FIND THEIR KIND OF FUN</p>
        <h1 id="shop-heading">Shop all toys</h1>
        <p className="shop-intro">From big builds to bedtime snuggles. Browse by category to find the right toy.</p>

        <ul className="shop-grid">
          {categories.map((category) => (
            <li key={category.to}>
              <article>
                <Link to={category.to}>
                  <img
                    src={`/assets/homepage/images/${category.image}`}
                    alt={category.alt}
                    width="488"
                    height="398"
                    loading="lazy"
                  />
                  <h2>{category.name}</h2>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Shoppage;