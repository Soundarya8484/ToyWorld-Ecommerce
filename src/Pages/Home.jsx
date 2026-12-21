import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "../Homepage.css";

const categories = [
  { name: 'Building toys', img: 'cat-building-toys.jpg', alt: 'Colourful wooden building blocks forming a small castle' },
  { name: 'Plush friends', img: 'cat-plush-friends.jpg', alt: 'Soft plush bunny, fox and bear toys sitting together' },
  { name: 'Arts & crafts', img: 'cat-arts-crafts.jpg', alt: "Crayons, paint pots and a child's rainbow drawing" },
  { name: 'Games & puzzles', img: 'cat-games-puzzles.jpg', alt: 'Wooden whale and fish puzzle pieces' },
  { name: 'Outdoor play', img: 'cat-outdoor-play.jpg', alt: 'A bright beach ball and a skipping rope' },
];

const bestsellers = [
  { name: 'Rainbow Stackers', age: 'Ages 2+', price: '₹349', img: 'product-rainbow-stackers.jpg', alt: 'Rainbow Stackers, a set of wooden arches in soft colours', badge: 'BESTSELLER', link: '/product-rainbow-stackers' },
  { name: 'Maple the Bear', age: 'Ages 1+', price: '₹649', img: 'product-maple-the-bear.jpg', alt: 'Maple the Bear, a soft golden-brown plush teddy bear', badge: '', link: '/product-maple-the-bear' },
  { name: 'Blast-Off Rocket', age: 'Ages 3+', price: '₹599', img: 'product-blast-off-rocket.jpg', alt: 'Blast-Off Rocket, a red and yellow launcher rocket', badge: 'NEW', link: '/product-blast-off-rocket' },
  { name: 'Dino Pals Puzzle', age: 'Ages 4+', price: '₹319', img: 'product-dino-pals-puzzle.jpg', alt: 'Dino Pals Puzzle, a wooden jigsaw with cartoon dinosaurs', badge: '', link: '/product-dino-pals-puzzle' },
];

const features = [
  { icon: 'icon-shipping.svg', title: 'Free shipping over ₹200', text: 'A little extra joy, on us.' },
  { icon: 'icon-returns.svg', title: 'Easy 7-day returns', text: 'Shop with peace of mind.' },
  { icon: 'icon-gift.svg', title: 'Gift wrap available', text: 'Make the unwrapping part of the fun.' },
];

function Home() {
  return (
    <>
      <Navbar />

      <main className="home-page">
        <section aria-labelledby="hero-heading">
          <p>THE PLAYTIME EDIT</p>
          <h1 id="hero-heading">Big fun for little humans.</h1>
          <p>Toys to build, cuddle, and dream with, from first discoveries to big adventures.</p>
          <a href="/shop">Shop all toys</a>
          <img className="page-photo" src="/assets/homepage/images/hero-kids-building-blocks.jpg" alt="A smiling young boy building a tall tower with colourful plastic blocks" width="612" height="408" />
        </section>

        <section aria-labelledby="category-heading">
          <p>FIND THEIR KIND OF FUN</p>
          <h2 id="category-heading">Shop by category</h2>
          <p>From big builds to bedtime snuggles.</p>
          <a href="/shop">Explore all toys</a>

          <ul>
            {categories.map((c) => (
              <li key={c.name}>
                <article>
                  <a href={`/category-${c.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}>
                    <img src={`/assets/homepage/images/${c.img}`} alt={c.alt} width="400" height="300" />
                    <h3>{c.name}</h3>
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="bestsellers-heading">
          <p>THE PLAYGROUND FAVORITES</p>
          <h2 id="bestsellers-heading">Bestsellers</h2>
          <p>Meet the toys kids reach for again and again.</p>
          <a href="/bestsellers">See all bestsellers</a>

          <ul>
            {bestsellers.map((b) => (
              <li key={b.name}>
                <article>
                  <a href={b.link}>
                    <img src={`/assets/homepage/images/${b.img}`} alt={b.alt} width="400" height="400" />
                  </a>
                  {b.badge && <span>{b.badge}</span>}
                  <button type="button" aria-label={`Add ${b.name} to wishlist`}>
                    <img src="/assets/homepage/images/icon-heart.svg" alt="" width="20" height="20" />
                  </button>
                  <p>{b.age}</p>
                  <h3><a href={b.link}>{b.name}</a></h3>
                  <p>{b.price}</p>
                  <button type="button" aria-label={`Add ${b.name} to cart`}>
                    <img src="/assets/homepage/images/icon-plus.svg" alt="" width="20" height="20" />
                  </button>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="gift-heading">
          <p>THE GIFT FINDER</p>
          <h2 id="gift-heading">Good gifts. Big little smiles.</h2>
          <p>Find a toy they'll love by age, interest, or budget.</p>
          <a href="/gift-finder">Find a gift</a>
          <img src="/assets/homepage/images/gift-boxes.jpg" alt="Wrapped gift boxes in purple and orange stripes tied with ribbons" width="640" height="440" />
        </section>

        <section aria-labelledby="features-heading">
          <h2 id="features-heading">Why shop with ToyWorld</h2>
          <ul>
            {features.map((f) => (
              <li key={f.title}>
                <img src={`/assets/homepage/images/${f.icon}`} alt="" width="24" height="24" />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;