import React from 'react';
import './Checkoutpage.css';

function Checkoutpage() {
  function handleSubmit(event) {
    event.preventDefault();
    window.alert('Order placed. Thank you! (Payment and order saving need the backend.)');
  }

  return (
    <main>
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Contact details</legend>
          <label htmlFor="checkout-name">Full name</label>
          <input type="text" id="checkout-name" name="name" autoComplete="name" required />

          <label htmlFor="checkout-email">Email</label>
          <input type="email" id="checkout-email" name="email" autoComplete="email" required />

          <label htmlFor="checkout-phone">Phone</label>
          <input type="tel" id="checkout-phone" name="phone" autoComplete="tel" required />
        </fieldset>

        <fieldset>
          <legend>Shipping address</legend>
          <label htmlFor="checkout-address">Address line</label>
          <input type="text" id="checkout-address" name="address" autoComplete="street-address" required />

          <label htmlFor="checkout-city">City</label>
          <input type="text" id="checkout-city" name="city" autoComplete="address-level2" required />

          <label htmlFor="checkout-state">State</label>
          <input type="text" id="checkout-state" name="state" autoComplete="address-level1" required />

          <label htmlFor="checkout-pincode">PIN code</label>
          <input type="text" id="checkout-pincode" name="pincode" autoComplete="postal-code" required />
        </fieldset>

        <fieldset>
          <legend>Gift wrap</legend>
          <input type="checkbox" id="checkout-giftwrap" name="giftwrap" />
          <label htmlFor="checkout-giftwrap">Add gift wrap</label>
        </fieldset>

        <div className="payment-block">
          <h2>Payment</h2>
          <p className="payment-note">All transactions are secure and encrypted.</p>

          <div className="payment-options">
            <label className="payment-option">
              <input type="radio" name="payment" value="online" defaultChecked required />
              <span className="payment-title">Secure online payment</span>
              <span className="payment-badges" aria-hidden="true">
                <span>UPI</span><span>Visa</span><span>Mastercard</span><span>+more</span>
              </span>
            </label>

            <label className="payment-option">
              <input type="radio" name="payment" value="cod" />
              <span className="payment-title">Cash on delivery</span>
            </label>
          </div>

          <p className="payment-info">You'll be taken to a secure page to complete your payment.</p>
        </div>

        <section aria-labelledby="checkout-summary-heading" className="summary">
          <h2 id="checkout-summary-heading">Order summary</h2>
          <ul>
            <li>Rainbow Stackers × 1: ₹349</li>
          </ul>
          <p>Subtotal: ₹349</p>
          <p>Shipping: Free</p>
          <p>Total: ₹349</p>
        </section>

        <button type="submit" className="place-order">Place order</button>
      </form>

      <p><a href="/cart">Back to cart</a></p>
    </main>
  );
}

export default Checkoutpage;