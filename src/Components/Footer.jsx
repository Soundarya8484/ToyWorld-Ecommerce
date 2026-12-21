function Footer() {
  return (
    <footer>
      <a href="/">
        <img src="/assets/homepage/images/logo-toyworld-white.svg" alt="ToyWorld home" width="150" height="40" />
      </a>
      <p>Thoughtfully chosen toys for the way kids play.</p>

      <nav aria-labelledby="footer-shop-heading">
        <h2 id="footer-shop-heading">Shop</h2>
        <ul>
          <li><a href="/shop">All toys</a></li>
          <li><a href="/shop-by-age">Shop by age</a></li>
          <li><a href="/bestsellers">Bestsellers</a></li>
          <li><a href="/gift-finder">Gift finder</a></li>
        </ul>
      </nav>

      <nav aria-labelledby="footer-help-heading">
        <h2 id="footer-help-heading">Help</h2>
        <ul>
          <li><a href="/shipping-returns">Shipping & returns</a></li>
          <li><a href="/track-order">Track your order</a></li>
          <li><a href="/contact-us">Contact us</a></li>
          <li><a href="/about-us">About us</a></li>
        </ul>
      </nav>

      <section aria-labelledby="newsletter-heading">
        <h2 id="newsletter-heading">A little more play in your inbox</h2>
        <p>New toys, gift ideas, and a first look at offers.</p>
        <form action="/subscribe" method="post">
          <label htmlFor="newsletter-email">Email address</label>
          <input type="email" id="newsletter-email" name="email" placeholder="Email address" />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      <p>© 2026 ToyWorld</p>
      <nav aria-label="Legal">
        <ul>
          <li><a href="/privacy-policy">Privacy</a></li>
          <li><a href="/terms-and-conditions">Terms</a></li>
        </ul>
      </nav>
    </footer>
  );
}

export default Footer;