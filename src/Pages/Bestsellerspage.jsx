import React from 'react';
import './Bestsellerspage.css';

const bestsellers = [
  { name: 'Rainbow Stackers', age: 'Ages 2+', price: '₹349', img: 'product-rainbow-stackers.jpg', alt: 'Rainbow Stackers, a set of wooden arches in soft colours', link: '/product-rainbow-stackers' },
  { name: 'Maple the Bear', age: 'Ages 1+', price: '₹649', img: 'product-maple-the-bear.jpg', alt: 'Maple the Bear, a soft golden-brown plush teddy bear', link: '/product-maple-the-bear' },
  { name: 'Blast-Off Rocket', age: 'Ages 3+', price: '₹599', img: 'product-blast-off-rocket.jpg', alt: 'Blast-Off Rocket, a red and yellow launcher rocket', link: '/product-blast-off-rocket' },
  { name: 'Dino Pals Puzzle', age: 'Ages 4+', price: '₹319', img: 'product-dino-pals-puzzle.jpg', alt: 'Dino Pals Puzzle, a wooden jigsaw with cartoon dinosaurs', link: '/product-dino-pals-puzzle' },
];

function Bestsellerspage() {
  return (
    <main>
      <p className="eyebrow">THE PLAYGROUND FAVORITES</p>
      <h1>Bestsellers</h1>
      <p className="intro">Meet the toys kids reach for again and again.</p>

      <ul className="product-grid">
        {bestsellers.map((item) => (
          <li key={item.name}>
            <article>
              <a href={item.link}>
                <img src={`/assets/homepage/images/${item.img}`} alt={item.alt} width="800" height="800" />
                <h2>{item.name}</h2>
              </a>
              <p>{item.age}</p>
              <p className="price">{item.price}</p>
              <button type="button">Add to cart</button>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Bestsellerspage;