
import React, { useState } from "react";
import "./Gamespuzzlespage.css";

const products = [
  {
    name: "Wooden Brain Teaser Puzzle Set",
    age: "Ages 8+",
    price: 599,
    img: "product-wooden-puzzle-set.jpg",
    alt: "Wooden puzzle box with four wooden brain-teaser puzzles laid out around it",
    link: "/product-wooden-puzzle-set"
  },
  {
    name: "IQ Puzzle Ball Brain Teaser",
    age: "Ages 3+",
    price: 399,
    img: "product-iq-puzzle.jpg",
    alt: "IQ Puzzle box with coloured ball pieces and challenge cards",
    link: "/product-iq-puzzle"
  },
  {
    name: "Wooden Tetris Block Puzzle",
    age: "Ages 3+",
    price: 449,
    img: "product-wooden-tetris-puzzle.jpg",
    alt: "Wooden board filled with colourful Tetris-style blocks",
    link: "/product-wooden-tetris-puzzle"
  },
  {
    name: "IQ Games 120 Challenges Puzzle",
    age: "Ages 3+",
    price: 549,
    img: "product-iq-games-120-challenges.jpg",
    alt: "IQ Games box with coloured pieces and challenge book",
    link: "/product-iq-games-120-challenges"
  },
  {
    name: "Animal Jigsaw Puzzle Pack of 8",
    age: "Ages 3+",
    price: 349,
    img: "product-animal-jigsaw-pack-of-8.jpg",
    alt: "Pack of eight animal jigsaw puzzles",
    link: "/product-animal-jigsaw-pack-of-8"
  },
  {
    name: "Wooden Learning Puzzle Boards",
    age: "Ages 3+",
    price: 699,
    img: "product-wooden-learning-puzzle-boards.jpg",
    alt: "Four wooden boards with letters, numbers and shapes",
    link: "/product-wooden-learning-puzzle-boards"
  },
  {
    name: "Timer Bead Puzzle Game",
    age: "Ages 3+",
    price: 499,
    img: "product-timer-bead-puzzle.jpg",
    alt: "Orange case with a digital timer and colourful beads",
    link: "/product-timer-bead-puzzle"
  },
  {
    name: "Animal and Dinosaur Jigsaw Set",
    age: "Ages 3+",
    price: 599,
    img: "product-wooden-jigsaw-puzzle-set-of-12.jpg",
    alt: "Twelve wooden jigsaw puzzles showing animals and dinosaurs",
    link: "/product-wooden-jigsaw-puzzle-set-of-12"
  },
  {
    name: "IQ Twist Puzzle Game",
    age: "Ages 6+",
    price: 549,
    img: "product-iq-twist-puzzle.jpg",
    alt: "Open black puzzle case with coloured twisty pieces",
    link: "/product-iq-twist-puzzle"
  },
  {
    name: "Bear Shape Matching Game",
    age: "Ages 3+",
    price: 649,
    img: "product-bear-shape-matching-game.jpg",
    alt: "Bear-shaped boards with coloured shape pieces and pattern cards",
    link: "/product-bear-shape-matching-game"
  },
  {
    name: "My Best Animal and Vehicle Puzzles",
    age: "Ages 2+",
    price: 499,
    img: "product-my-best-puzzles-50-pcs.jpg",
    alt: "Puzzle box with vehicles, dinosaurs and animals",
    link: "/product-my-best-puzzles-50-pcs"
  },
  {
    name: "Jungle Animal Jigsaw Set of 4",
    age: "Ages 3+",
    price: 399,
    img: "product-jungle-animal-jigsaw-set-of-4.jpg",
    alt: "Four jigsaw puzzles showing jungle animals",
    link: "/product-jungle-animal-jigsaw-set-of-4"
  },
  {
    name: "Wooden Alphabet Peg Puzzle",
    age: "Ages 3+",
    price: 349,
    img: "product-alphabet-peg-puzzle.jpg",
    alt: "Wooden alphabet board with colourful letters",
    link: "/product-alphabet-peg-puzzle"
  },
  {
    name: "Wooden Memory Match Stick Game",
    age: "Ages 3+",
    price: 549,
    img: "product-wooden-memory-chess-game.jpg",
    alt: "Round wooden board with coloured-head pegs",
    link: "/product-wooden-memory-chess-game"
  },
  {
    name: "Unicorn Sliding Tile Puzzle",
    age: "Ages 5+",
    price: 199,
    img: "product-unicorn-sliding-puzzle.jpg",
    alt: "White sliding tile puzzle with a colourful unicorn picture",
    link: "/product-unicorn-sliding-puzzle"
  }
];

function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem("toyworldCart"));
    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("toyworldCart", JSON.stringify(cart));
  window.dispatchEvent(new Event("toyworld-cart-updated"));
}

function Gamespuzzlespage() {
  const [addedId, setAddedId] = useState(null);

  function addToCart(item) {
    const id = item.img.replace(/\.[^.]+$/, "");
    const cart = getCart();

    const existingProduct = cart.find(
      (product) => product.id === id
    );

    if (existingProduct) {
      if (Number(existingProduct.quantity) >= 10) {
        window.alert("Maximum quantity allowed is 10.");
        return;
      }

      existingProduct.quantity =
        Number(existingProduct.quantity) + 1;
    } else {
      cart.push({
        id: id,
        name: item.name,
        price: item.price,
        image: item.img,
        quantity: 1
      });
    }

    saveCart(cart);

    setAddedId(id);

    setTimeout(() => {
      setAddedId(null);
    }, 1500);
  }

  return (
    <main>
      <section aria-labelledby="games-heading">

        <p>FIND THEIR KIND OF FUN</p>

        <h1 id="games-heading">Games and puzzles</h1>

        <p>
          Think, match, build, and solve. Our favourite games
          and puzzles for curious minds.
        </p>

        <ul>
          {products.map((item) => {
            const id = item.img.replace(/\.[^.]+$/, "");

            return (
              <li key={id}>
                <article>

                  <a href={item.link}>
                    <img
                      src={`/assets/homepage/images/${item.img}`}
                      alt={item.alt}
                      width="800"
                      height="800"
                    />

                    <h2>{item.name}</h2>
                  </a>

                  <p>{item.age}</p>

                  <p>₹{item.price}</p>

                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                  >
                    {addedId === id
                      ? "Added to cart ✓"
                      : "Add to cart"}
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

export default Gamespuzzlespage;
