import React from 'react';
import './Termspage.css';

function Termspage() {
  return (
    <main className="terms-page">
      <article aria-labelledby="terms-heading">
        <h1 id="terms-heading">Terms and conditions</h1>
        <p className="updated">Last updated: December 2026</p>

        <section aria-labelledby="terms-use-heading">
          <h2 id="terms-use-heading">Using our website</h2>
          <p>By using ToyWorld, you agree to these terms. Please use the site only for lawful purposes and do not misuse it, interfere with its operation, or try to access areas you are not allowed to.</p>
        </section>

        <section aria-labelledby="terms-account-heading">
          <h2 id="terms-account-heading">Your account</h2>
          <p>You are responsible for keeping your login details private and for all activity on your account. Please give accurate information when you sign up or place an order.</p>
        </section>

        <section aria-labelledby="terms-orders-heading">
          <h2 id="terms-orders-heading">Orders and prices</h2>
          <ul>
            <li>All prices are shown in Indian rupees (₹)</li>
            <li>An order is confirmed only after we accept it and send you a confirmation</li>
            <li>We may cancel an order if a product is unavailable or a price was shown incorrectly, and we will refund any payment made</li>
          </ul>
        </section>

        <section aria-labelledby="terms-payment-heading">
          <h2 id="terms-payment-heading">Payment</h2>
          <p>You can pay online or choose cash on delivery where it is offered. Online payments are completed on a secure payment page run by our payment partner.</p>
        </section>

        <section aria-labelledby="terms-delivery-heading">
          <h2 id="terms-delivery-heading">Delivery</h2>
          <p>We aim to deliver within the time shown at checkout, but delivery times are estimates and can change because of courier delays or events outside our control.</p>
        </section>

        <section aria-labelledby="terms-returns-heading">
          <h2 id="terms-returns-heading">Returns and refunds</h2>
          <p>If a toy arrives damaged or is not what you ordered, contact us within 7 days of delivery. We will arrange a replacement or refund once we have checked the item.</p>
        </section>

        <section aria-labelledby="terms-safety-heading">
          <h2 id="terms-safety-heading">Toy safety</h2>
          <p>Please follow the age guidance shown on each product. Some toys contain small parts and need adult supervision for young children.</p>
        </section>

        <section aria-labelledby="terms-ip-heading">
          <h2 id="terms-ip-heading">Content and ownership</h2>
          <p>The ToyWorld name, logo, text, and images belong to ToyWorld or their owners. Please do not copy or reuse them without permission.</p>
        </section>

        <section aria-labelledby="terms-changes-heading">
          <h2 id="terms-changes-heading">Changes to these terms</h2>
          <p>We may update these terms from time to time. The date at the top shows when they were last changed.</p>
        </section>

        <section aria-labelledby="terms-contact-heading">
          <h2 id="terms-contact-heading">Contact us</h2>
          <p>For questions about these terms, email <a href="mailto:support@toyworld.com">support@toyworld.com</a>.</p>
        </section>
      </article>
    </main>
  );
}

export default Termspage;