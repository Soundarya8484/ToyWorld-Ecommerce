import React from 'react';
import './Cartpage.css';

const cartItems = [
  { name: 'Rainbow Stackers', age: 'Ages 2+', price: 349, qty: 1 },
];

function Cartpage() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main>
      <h1>Your cart</h1>

      {cartItems.length === 0 ? (
        <section className="cart-empty" aria-labelledby="empty-heading">
          <h2 id="empty-heading">Your cart is empty</h2>
          <p>Browse our toys and add something you love.</p>
          <a href="/shop">Shop all toys</a>
        </section>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.name} className="cart-item">
                <div>
                  <h2>{item.name}</h2>
                  <p>{item.age}</p>
                  <p className="cart-price">₹{item.price}</p>
                </div>
                <label>
                  Quantity
                  <input type="number" min="1" defaultValue={item.qty} />
                </label>
                <button type="button">Remove</button>
              </li>
            ))}
          </ul>

          <section className="cart-summary" aria-labelledby="summary-heading">
            <h2 id="summary-heading">Order summary</h2>
            <p>Subtotal: <span>₹{subtotal}</span></p>
            <p>Shipping: <span>Free</span></p>
            <p className="cart-total">Total: <span>₹{subtotal}</span></p>
            <a href="/checkout" className="checkout-button">Proceed to checkout</a>
          </section>
        </>
      )}
    </main>
  );
}

export default Cartpage;