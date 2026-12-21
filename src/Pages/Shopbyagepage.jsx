import React from 'react';
import { Link } from 'react-router-dom';
import './Shopbyagepage.css';

const ageGroups = [
  { id: 'age-1', age: 'Ages 1+', fileKey: 'maple-the-bear', name: 'Maple the Bear', price: 649, alt: 'Maple the Bear, a soft golden-brown plush teddy bear' },
  { id: 'age-2', age: 'Ages 2+', fileKey: 'rainbow-stackers', name: 'Rainbow Stackers', price: 349, alt: 'Rainbow Stackers, a set of wooden arches in soft colours' },
  { id: 'age-3', age: 'Ages 3+', fileKey: 'blast-off-rocket', name: 'Blast-Off Rocket', price: 599, alt: 'Blast-Off Rocket, a wooden rocket with an orange nose cone and a round window' },
  { id: 'age-4', age: 'Ages 4+', fileKey: 'dino-pals-puzzle', name: 'Dino Pals Puzzle', price: 319, alt: 'Dino Pals Puzzle, a wooden jigsaw with cartoon dinosaurs and palm trees' },
];

function Shopbyagepage() {
  return (
    <main className="shop-by-age-page">
      <section aria-labelledby="age-heading">
        <p className="age-eyebrow">FIND THE RIGHT FIT</p>
        <h1 id="age-heading">Shop by age</h1>
        <p className="age-intro">
          Every toy is chosen for a specific age, so your child plays safely and happily. Pick an age group to see our favourite toy for it.
        </p>

        <ul className="age-grid">
          {ageGroups.map((group) => (
            <li key={group.id}>
              <article aria-labelledby={group.id}>
                <h2 id={group.id}>{group.age}</h2>
                <Link to={`/product?id=product-${group.fileKey}`}>
                  <img
                    src={`/assets/homepage/images/product-${group.fileKey}.jpg`}
                    alt={group.alt}
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                  <h3>{group.name}</h3>
                </Link>
                <p>₹{group.price.toLocaleString('en-IN')}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Shopbyagepage;