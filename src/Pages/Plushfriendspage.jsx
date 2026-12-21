import React, { useState } from "react";
import "./Plushfriendspage.css";

const products = [
  {
    id: "product-white-puppy-plush",
    name: "White Puppy Plush with Purple Bow",
    age: "Ages 1+",
    price: 549,
    image: "product-white-puppy-plush.jpg",
    link: "/product-white-puppy-plush",
  },
  {
    id: "product-reversible-octopus-plush",
    name: "Reversible Octopus Plush (Happy and Angry)",
    age: "Ages 1+",
    price: 399,
    image: "product-reversible-octopus-plush.jpg",
    link: "/product-reversible-octopus-plush",
  },
  {
    id: "product-green-duck-plush",
    name: "Textured Green Duck Plush",
    age: "Ages 2+",
    price: 449,
    image: "product-green-duck-plush.jpg",
    link: "/product-green-duck-plush",
  },
  {
    id: "product-winter-animal-plush-set",
    name: "Winter Animal Plush Set",
    age: "Ages 1+",
    price: 899,
    image: "product-winter-animal-plush-set.jpg",
    link: "/product-winter-animal-plush-set",
  },
  {
    id: "product-graduation-puppy-plush",
    name: "Graduation Puppy Plush",
    age: "Ages 2+",
    price: 499,
    image: "product-graduation-puppy-plush.jpg",
    link: "/product-graduation-puppy-plush",
  },
  {
    id: "product-unicorn-plush",
    name: "Rainbow Unicorn Plush",
    age: "Ages 2+",
    price: 549,
    image: "product-unicorn-plush.jpg",
    link: "/product-unicorn-plush",
  },
  {
    id: "product-baby-elephant-plush",
    name: "Baby Elephant Plush",
    age: "Ages 1+",
    price: 349,
    image: "product-baby-elephant-plush.jpg",
    link: "/product-baby-elephant-plush",
  },
  {
    id: "product-strawberry-bunny-plush",
    name: "Strawberry Bunny Plush",
    age: "Ages 2+",
    price: 499,
    image: "product-strawberry-bunny-plush.jpg",
    link: "/product-strawberry-bunny-plush",
  },
  {
    id: "product-hugging-monkeys-plush",
    name: "Hugging Pink Monkeys Plush",
    age: "Ages 1+",
    price: 449,
    image: "product-hugging-monkeys-plush.jpg",
    link: "/product-hugging-monkeys-plush",
  },
  {
    id: "product-cream-teddy-white-puppy",
    name: "Cream Teddy and White Puppy Plush",
    age: "Ages 1+",
    price: 699,
    image: "product-cream-teddy-white-puppy.jpg",
    link: "/product-cream-teddy-white-puppy",
  },
  {
    id: "product-santa-plush",
    name: "Christmas Santa Plush",
    age: "Ages 1+",
    price: 399,
    image: "product-santa-plush.jpg",
    link: "/product-santa-plush",
  },
  {
    id: "product-heart-spot-cow-plush",
    name: "Heart Spot Cow Plush",
    age: "Ages 1+",
    price: 549,
    image: "product-heart-spot-cow-plush.jpg",
    link: "/product-heart-spot-cow-plush",
  },
];

function Plushfriendspage() {
  const [addedProduct, setAddedProduct] = useState("");

  const handleAddToCart = (product) => {
    let cart = [];

    try {
      const savedCart = JSON.parse(
        localStorage.getItem("toyworldCart")
      );

      cart = Array.isArray(savedCart) ? savedCart : [];
    } catch {
      cart = [];
    }

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      if (Number(existingProduct.quantity) >= 10) {
        alert("Maximum quantity allowed is 10.");
        return;
      }

      existingProduct.quantity =
        Number(existingProduct.quantity || 0) + 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: `/assets/homepage/images/${product.image}`,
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
    <main className="plush-friends-page">
      <section aria-labelledby="plush-heading">
        <p>FIND THEIR KIND OF FUN</p>

        <h1 id="plush-heading">Plush Friends</h1>

        <p>
          Soft, cuddly companions for hugs, bedtime, and big adventures.
        </p>

        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <article>
                <a href={product.link}>
                  <img
                    src={`/assets/homepage/images/${product.image}`}
                    alt={product.name}
                  />
                </a>

                <h2>
                  <a href={product.link}>{product.name}</a>
                </h2>

                <p>{product.age}</p>

                <p>₹{product.price.toLocaleString("en-IN")}</p>

                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                >
                  {addedProduct === product.id
                    ? "Added to cart ✓"
                    : "Add to cart"}
                </button>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Plushfriendspage;