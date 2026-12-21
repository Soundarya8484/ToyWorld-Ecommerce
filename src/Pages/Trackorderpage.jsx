import React, { useState } from 'react';
import './Trackorderpage.css';

function Trackorderpage() {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    window.alert(
      'Order tracking requires backend integration. This is a preview.'
    );
  }

  return (
    <main className="track-page">
      <section className="track-card">
        <p className="track-eyebrow">TOYWORLD DELIVERY</p>

        <h1>Track your order</h1>

        <p className="track-description">
          Your little surprises are on their way!
          Enter your order details to check your delivery status.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="order-id">Order ID</label>

          <input
            type="text"
            id="order-id"
            placeholder="Enter your order ID"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            required
          />

          <label htmlFor="track-email">Email address</label>

          <input
            type="email"
            id="track-email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Track my order</button>
        </form>

        <p className="track-help">
          Need help? <a href="/contact-us">Contact us</a>
        </p>
      </section>
    </main>
  );
}

export default Trackorderpage;