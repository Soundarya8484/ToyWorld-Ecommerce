import React from 'react';
import './Privacypage.css';

function Privacypage() {
  return (
    <main>
      <article aria-labelledby="privacy-heading">
        <h1 id="privacy-heading">Privacy policy</h1>
        <p className="updated">Last updated: December 2026</p>

        <section aria-labelledby="privacy-collect-heading">
          <h2 id="privacy-collect-heading">What we collect</h2>
          <p>We collect the details you give us when you create an account, place an order, send an enquiry, or subscribe to our newsletter. This can include your name, email address, phone number, delivery address, and order history.</p>
        </section>

        <section aria-labelledby="privacy-use-heading">
          <h2 id="privacy-use-heading">How we use your information</h2>
          <ul>
            <li>To process and deliver your orders</li>
            <li>To reply to your enquiries and support requests</li>
            <li>To send order updates, and newsletters if you subscribe</li>
            <li>To improve our website and product range</li>
          </ul>
        </section>

        <section aria-labelledby="privacy-share-heading">
          <h2 id="privacy-share-heading">Sharing your information</h2>
          <p>We do not sell your personal information. We share it only with delivery and payment partners who need it to complete your order, and where the law requires it.</p>
        </section>

        <section aria-labelledby="privacy-cookies-heading">
          <h2 id="privacy-cookies-heading">Cookies</h2>
          <p>We use cookies to keep you signed in, remember your cart, and understand how the site is used. You can turn cookies off in your browser settings, but some parts of the site may not work properly.</p>
        </section>

        <section aria-labelledby="privacy-security-heading">
          <h2 id="privacy-security-heading">How we protect your information</h2>
          <p>We use reasonable security measures to protect your information. No method of sending data over the internet is completely secure, so please keep your password private.</p>
        </section>

        <section aria-labelledby="privacy-rights-heading">
          <h2 id="privacy-rights-heading">Your choices</h2>
          <p>You can ask to see, correct, or delete your personal information at any time. You can also unsubscribe from newsletters using the link in any email we send.</p>
        </section>

        <section aria-labelledby="privacy-contact-heading">
          <h2 id="privacy-contact-heading">Contact us</h2>
          <p>For privacy questions, email <a href="mailto:support@toyworld.com">support@toyworld.com</a>.</p>
        </section>
      </article>
    </main>
  );
}

export default Privacypage;