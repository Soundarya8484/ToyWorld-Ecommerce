import React from "react";
import { Routes, Route } from "react-router-dom";

// Main Pages
import Home from "../Pages/Home";
import Aboutpage from "../Pages/Aboutpage";
import Contactpage from "../Pages/Contactpage";
import FAQpage from "../Pages/FAQpage";
import Checkoutpage from "../Pages/Checkoutpage";
import Forgotpage from "../Pages/Forgotpage";
import Privacypage from "../Pages/Privacypage";
import Termspage from "../Pages/Termspage";

// Shopping Pages
import Shoppage from "../Pages/Shoppage";
import Shopbyagepage from "../Pages/Shopbyagepage";
import Loginpage from "../Pages/Loginpage";
import Signuppage from "../Pages/Signuppage";
import Cartpage from "../Pages/Cartpage";
import Bestsellerspage from "../Pages/Bestsellerspage";
import Giftfinderpage from "../Pages/Giftfinderpage";
import Searchpage from "../Pages/Searchpage";
import Trackorderpage from "../Pages/Trackorderpage";
import Shippingreturnspage from "../Pages/Shippingreturnspage";

// Product Page
import Productpage from "../Pages/Productpage";

// Category Pages
import Categorypage from "../Pages/Categorypage";
import Buildingtoyspage from "../Pages/Buildingtoyspage";
import Artscraftspage from "../Pages/Artscraftspage";
import Gamespuzzlespage from "../Pages/Gamespuzzlespage";
import Outdoorplaypage from "../Pages/Outdoorplaypage";
import Plushfriendspage from "../Pages/Plushfriendspage";

function AppRoutes() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Main Pages */}
      <Route path="/about-us" element={<Aboutpage />} />
      <Route path="/contact-us" element={<Contactpage />} />
      <Route path="/faq" element={<FAQpage />} />
      <Route path="/checkout" element={<Checkoutpage />} />
      <Route path="/forgot-password" element={<Forgotpage />} />
      <Route path="/privacy-policy" element={<Privacypage />} />
      <Route path="/terms-and-conditions" element={<Termspage />} />

      {/* Shopping Pages */}
      <Route path="/shop" element={<Shoppage />} />
      <Route path="/shop-by-age" element={<Shopbyagepage />} />
      <Route path="/login" element={<Loginpage />} />
      <Route path="/signup" element={<Signuppage />} />
      <Route path="/cart" element={<Cartpage />} />
      <Route path="/bestsellers" element={<Bestsellerspage />} />
      <Route path="/gift-finder" element={<Giftfinderpage />} />
      <Route path="/search" element={<Searchpage />} />
      <Route path="/track-order" element={<Trackorderpage />} />
      <Route path="/shipping-returns" element={<Shippingreturnspage />} />

      {/* Product Pages */}
      <Route
        path="/product-rainbow-stackers"
        element={<Productpage />}
      />
      <Route
        path="/product-maple-the-bear"
        element={<Productpage />}
      />
      <Route
        path="/product-blast-off-rocket"
        element={<Productpage />}
      />
      <Route
        path="/product-dino-pals-puzzle"
        element={<Productpage />}
      />

      {/* Category Pages */}
      <Route
        path="/category-building-toys"
        element={<Buildingtoyspage />}
      />
      <Route
        path="/category-plush-friends"
        element={<Plushfriendspage />}
      />
      <Route
        path="/category-arts-crafts"
        element={<Artscraftspage />}
      />
      <Route
        path="/category-games-puzzles"
        element={<Gamespuzzlespage />}
      />
      <Route
        path="/category-outdoor-play"
        element={<Outdoorplaypage />}
      />

      {/* Other Category */}
      <Route
        path="/category"
        element={<Categorypage />}
      />
    </Routes>
  );
}

export default AppRoutes;