import React, { useState } from 'react';
import './Artscraftspage.css';

const products = [
  { name: 'Decorate Your Own Painting Kit', age: 'Ages 3+', price: 599, img: 'product-painting-kit.jpg', alt: 'Painting kit box with paints, brushes and ceramic figures to decorate', link: '/product-painting-kit' },
  { name: 'Cute Clay Desk Buddies Set', age: 'Ages 3+', price: 299, img: 'product-clay-desk-buddies.jpg', alt: 'Six colourful clay figures of a chick, bird, snail, egg, dinosaur and unicorn on a desk', link: '/product-clay-desk-buddies' },
  { name: 'Polymer Clay Modelling Set (24 Colours)', age: 'Ages 3+', price: 449, img: 'product-polymer-clay-set.jpg', alt: 'Polymer clay blocks in many colours with finished models of a rainbow, lion and octopus', link: '/product-polymer-clay-set' },
  { name: 'Super Arts and Crafts Kit', age: 'Ages 4+', price: 799, img: 'product-super-arts-crafts-kit.jpg', alt: 'Super Arts and Crafts jar with pom-poms, googly eyes, feathers and glitter glue', link: '/product-super-arts-crafts-kit' },
  { name: 'Craft Supplies Bundle', age: 'Ages 4+', price: 599, img: 'product-craft-supplies-bundle.jpg', alt: 'A spread of craft materials including pom-poms, foam sheets, craft sticks, pearls and ribbons', link: '/product-craft-supplies-bundle' },
  { name: 'DIY Arts and Crafts Box', age: 'Ages 4+', price: 699, img: 'product-diy-arts-crafts-box.jpg', alt: 'Pink three-tier craft box filled with pom-poms, googly eyes and pipe cleaners', link: '/product-diy-arts-crafts-box' },
  { name: 'Origami Paper Craft Kit', age: 'Ages 4+', price: 349, img: 'product-origami-paper-craft-kit.jpg', alt: 'Children making paper crafts with a rocket, frog, dog, owl and fish on the table', link: '/product-origami-paper-craft-kit' },
  { name: 'Lion Colouring Page', age: 'Ages 3+', price: 99, img: 'product-lion-colouring-page.jpg', alt: 'Black and white lion colouring page with a finished lion beside it', link: '/product-lion-colouring-page' },
  { name: 'Cat Colouring Page', age: 'Ages 3+', price: 99, img: 'product-cat-colouring-page.jpg', alt: 'Black and white colouring page of a cat washing dishes at a sink', link: '/product-cat-colouring-page' },
  { name: 'Pasta Butterfly Craft Kit', age: 'Ages 3+', price: 249, img: 'product-pasta-butterfly-craft-kit.jpg', alt: 'Pasta butterflies painted in bright colours on a sheet of paper', link: '/product-pasta-butterfly-craft-kit' },
  { name: 'String Art Kit (446 Pieces)', age: 'Ages 10+', price: 799, img: 'product-string-art-kit.jpg', alt: 'String art kit box showing a unicorn design and sample designs', link: '/product-string-art-kit' },
  { name: 'Mega Craft Supplies Set (Storage Bag Included)', age: 'Ages 4+', price: 999, img: 'product-craft-supplies-mega-set.jpg', alt: 'Full craft set with each item labelled, including pipe cleaners, pom-poms and beads', link: '/product-craft-supplies-mega-set' },
  { name: 'Purple Craft Storage Box Set', age: 'Ages 4+', price: 699, img: 'product-purple-craft-box.jpg', alt: 'Purple three-tier craft storage box filled with craft supplies', link: '/product-purple-craft-box' },
  { name: 'Creative Hands Art and Craft Book', age: 'Ages 5+', price: 249, img: 'product-creative-hands-art-craft-book.jpg', alt: 'Creative Hands Art and Craft book cover with a child and craft pictures', link: '/product-creative-hands-art-craft-book' },
  { name: '250+ Piece Craft Box Set', age: 'Ages 5+', price: 899, img: 'product-250-piece-craft-box-contents.jpg', alt: 'Layout of all materials in a 250 piece craft box including stickers, gems, yarn and felt', link: '/product-250-piece-craft-box-contents' },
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

function Artscraftspage() {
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
      <section aria-labelledby="arts-heading">
        <p>FIND THEIR KIND OF FUN</p>
        <h1 id="arts-heading">Arts and crafts</h1>
        <p>Paint, colour, cut, stick, and create. Our favourite arts and crafts for young artists.</p>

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

export default Artscraftspage;