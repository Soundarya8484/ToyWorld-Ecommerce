import React, { useState } from "react";
import "./Outdoorplaypage.css";

const products = [
  {
    id: "blue-folding-slide",
    name: "Blue Toddler Slide",
    age: "Ages 1+",
    price: 3499,
    img: "product-blue-folding-slide.jpg",
  },
  {
    id: "green-pop-up-play-tent",
    name: "Green Pop-Up Play Tent",
    age: "Ages 3+",
    price: 1299,
    img: "product-green-pop-up-play-tent.jpg",
  },
  {
    id: "wooden-swing-seat",
    name: "Wooden Swing Seat",
    age: "Ages 3+",
    price: 1799,
    img: "product-wooden-swing-seat.jpg",
  },
  {
    id: "disc-rope-swing",
    name: "Blue Disc Rope Swing",
    age: "Ages 3+",
    price: 699,
    img: "product-disc-rope-swing.jpg",
  },
  {
    id: "hand-throw-parachute-toys",
    name: "Hand-Throw Parachute Toys",
    age: "Ages 3+",
    price: 349,
    img: "product-hand-throw-parachute-toys.jpg",
  },
  {
    id: "yellow-baby-swing-seat",
    name: "Yellow Toddler Swing Seat",
    age: "Ages 1+",
    price: 1199,
    img: "product-yellow-baby-swing-seat.jpg",
  },
  {
    id: "catch-and-launch-ball-game",
    name: "Catch and Launch Ball Game",
    age: "Ages 4+",
    price: 299,
    img: "product-catch-and-launch-ball-game.jpg",
  },
  {
    id: "colourful-play-balls",
    name: "Colourful Play Balls (Mesh Bag)",
    age: "Ages 1+",
    price: 499,
    img: "product-colourful-play-balls.jpg",
  },
  {
    id: "bear-ball-pit",
    name: "Blue Bear Ball Pit",
    age: "Ages 1+",
    price: 1499,
    img: "product-bear-ball-pit.jpg",
  },
  {
    id: "ring-toss-game",
    name: "Rainbow Ring Toss Game",
    age: "Ages 3+",
    price: 399,
    img: "product-ring-toss-game.jpg",
  },
  {
    id: "4-in-1-outdoor-games-set",
    name: "4-in-1 Outdoor Games Set",
    age: "Ages 3+",
    price: 899,
    img: "product-4-in-1-outdoor-games-set.jpg",
  },
];

function Outdoorplaypage() {
  const [addedProduct, setAddedProduct] = useState("");

  const handleAddToCart = (product) => {
    let cart = [];

    try {
      cart = JSON.parse(localStorage.getItem("toyworldCart")) || [];
    } catch {
      cart = [];
    }

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      if (existingProduct.quantity < 10) {
        existingProduct.quantity += 1;
      }
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: `/assets/homepage/images/${product.img}`,
        quantity: 1,
      });
    }

    localStorage.setItem("toyworldCart", JSON.stringify(cart));

    window.dispatchEvent(new Event("toyworld-cart-updated"));

    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct("");
    }, 1500);
  };

  return (
    <main className="outdoor-play-page">
      <section aria-labelledby="outdoor-heading">
        <p>LET'S PLAY OUTSIDE</p>

        <h1 id="outdoor-heading">Outdoor Play</h1>

        <p>
          Explore fun outdoor toys that keep little ones active,
          happy and entertained.
        </p>

        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <article>
                <a href={`/product-${product.id}`}>
                  <img
                    src={`/assets/homepage/images/${product.img}`}
                    alt={product.name}
                  />
                </a>

                <h2>
                  <a href={`/product-${product.id}`}>
                    {product.name}
                  </a>
                </h2>

                <p>{product.age}</p>

                <p>₹{product.price.toLocaleString("en-IN")}</p>

                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                >
                  {addedProduct === product.id
                    ? "Added to cart ✓"
                    : "Add to Cart"}
                </button>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Outdoorplaypage;