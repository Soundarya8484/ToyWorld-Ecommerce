import React from 'react';
import './Shippingreturnspage.css';

function Shippingreturnspage() {
  return (
    <main>
      <p className="eyebrow">HELP CENTRE</p>
      <h1>Shipping &amp; returns</h1>
      <p className="intro">Everything you need to know about getting your toys, and sending them back.</p>

      <section aria-labelledby="shipping-heading" className="info-card">
        <h2 id="shipping-heading">Shipping</h2>
        <ul>
          <li>Orders are packed within 1–2 working days.</li>
          <li>Delivery usually takes 3–7 working days across India.</li>
          <li>Shipping is free on every order.</li>
          <li>You will get an email with tracking details once your order ships.</li>
        </ul>
        <p>Already ordered? <a href="/track-order">Track your order</a></p>
      </section>

      <section aria-labelledby="returns-heading" className="info-card">
        <h2 id="returns-heading">Returns</h2>
        <ul>
          <li>You can return a toy within 7 days of delivery.</li>
          <li>The toy must be unused and in its original packaging.</li>
          <li>Refunds go back to your original payment method within 5–7 working days after we receive the toy.</li>
          <li>Damaged or wrong item? Tell us within 48 hours and we will replace it.</li>
        </ul>
        <p>Questions? <a href="/contact-us">Contact us</a></p>
      </section>
    </main>
  );
}

export default Shippingreturnspage;