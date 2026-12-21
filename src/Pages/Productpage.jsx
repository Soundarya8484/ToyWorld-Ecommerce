import React from 'react';
import { useLocation } from 'react-router-dom';
import './Productpage.css';

const products = {
  '/product-rainbow-stackers': {
    name: 'Rainbow Stackers',
    age: 'Ages 2+',
    price: '₹349',
    img: 'product-rainbow-stackers.jpg',
    alt: 'Rainbow Stackers, a set of wooden arches in soft colours',
    description: 'Wooden arches in soft colours that stack, nest and balance. Great for building skills and imaginative play.',
    details: ['Smooth wooden pieces', 'Helps hand-eye coordination', 'Ages 2 and up'],
  },
  '/product-maple-the-bear': {
    name: 'Maple the Bear',
    age: 'Ages 1+',
    price: '₹649',
    img: 'product-maple-the-bear.jpg',
    alt: 'Maple the Bear, a soft golden-brown plush teddy bear',
    description: 'A soft, huggable teddy bear for cuddles at nap time and adventures all day.',
    details: ['Extra-soft plush fabric', 'Easy for small hands to hold', 'Ages 1 and up'],
  },
  '/product-blast-off-rocket': {
    name: 'Blast-Off Rocket',
    age: 'Ages 3+',
    price: '₹599',
    img: 'product-blast-off-rocket.jpg',
    alt: 'Blast-Off Rocket, a red and yellow launcher rocket',
    description: 'Stomp the launcher and watch the rocket fly. Outdoor fun for little astronauts.',
    details: ['Foam rocket, safe to play with', 'Launcher included', 'Ages 3 and up'],
  },
  '/product-dino-pals-puzzle': {
    name: 'Dino Pals Puzzle',
    age: 'Ages 4+',
    price: '₹319',
    img: 'product-dino-pals-puzzle.jpg',
    alt: 'Dino Pals Puzzle, a wooden jigsaw with cartoon dinosaurs',
    description: 'A wooden jigsaw with friendly cartoon dinosaurs. Perfect for puzzle time.',
    details: ['Thick wooden pieces', 'Builds problem-solving skills', 'Ages 4 and up'],
  },
};

function Productpage() {
  const { pathname } = useLocation();
  const product = products[pathname];

  if (!product) {
    return (
      <main>
        <h1>Toy not found</h1>
        <p><a href="/shop">Back to the shop</a></p>
      </main>
    );
  }

  return (
    <main>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <a href="/shop">Shop</a> / <span>{product.name}</span>
      </nav>

      <div className="product-layout">
        <img src={`/assets/homepage/images/${product.img}`} alt={product.alt} width="800" height="800" />

        <section aria-labelledby="product-heading">
          <p className="age">{product.age}</p>
          <h1 id="product-heading">{product.name}</h1>
          <p className="price">{product.price}</p>
          <p className="description">{product.description}</p>

          <ul>
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>

          <button type="button">Add to cart</button>
          <p className="shipping-note">Free shipping. <a href="/shipping-returns">Shipping &amp; returns</a></p>
        </section>
      </div>
    </main>
  );
}

export default Productpage;