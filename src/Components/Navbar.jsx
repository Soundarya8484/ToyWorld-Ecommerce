function Navbar() {
  return (
    <>
      <div className="top-bar">
        <p>Free shipping on orders over ₹200</p>
      </div>

      <header>
        <a href="/">
          <img src="/assets/homepage/images/logo-toyworld-light-red-world.png" alt="ToyWorld home" width="150" height="40" />
        </a>

        <nav aria-label="Main navigation">
          <ul>
            <li><a href="/shop">Shop toys</a></li>
            <li><a href="/shop-by-age">Shop by age</a></li>
            <li><a href="/bestsellers">Bestsellers</a></li>
            <li><a href="/gift-finder">Gift finder</a></li>
          </ul>
        </nav>

        <form role="search" action="/search" method="get">
          <label htmlFor="search-input">Search toys</label>
          <input type="search" id="search-input" name="q" placeholder="Search toys…" />
          <button type="submit" aria-label="Search">
            <img src="/assets/homepage/images/icon-search.svg" alt="" width="20" height="20" />
          </button>
        </form>

        <div className="header-actions">
          <a href="/login" aria-label="Login">
            <img src="/assets/homepage/images/icon-user.svg" alt="" width="24" height="24" />
          </a>
          <a href="/cart" aria-label="Cart, 0 items">
            <img src="/assets/homepage/images/icon-cart.svg" alt="" width="24" height="24" />
            <span>0</span>
          </a>
        </div>

        <nav className="page-links" aria-label="More pages">
          <ul>
            <li><a href="/about-us">About us</a></li>
            <li><a href="/contact-us">Contact us</a></li>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/product-rainbow-stackers">Product</a></li>
            <li><a href="/checkout">Checkout</a></li>
            <li><a href="/forgot-password">Forgot password</a></li>
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/terms-and-conditions">Terms and Conditions</a></li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Navbar;