import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function Contactpage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Contact Introduction */}
        <section>
          <h1>Contact us</h1>

          <p>
            We're here to help. Send us a message or call us, and our team
            will get back to you as soon as possible.
          </p>

          <img
            className="page-photo"
            src="/assets/homepage/images/contact-toy-shop-staff.jpg"
            alt="Smiling shop staff helping a girl choose a toy in a bright toy shop"
          />
        </section>

        {/* Contact Form */}
        <section aria-labelledby="form-heading">
          <h2 id="form-heading">Send us a message</h2>

          <div id="enquiry-app">
            <form>
              <div>
                <label htmlFor="name">Your name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email">Email address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label htmlFor="message">Your message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message"
                  required
                />
              </div>

              <button type="submit">Send message</button>
            </form>
          </div>
        </section>

        {/* Contact Details */}
        <section aria-labelledby="details-heading">
         <h2 id="details-heading">Our details</h2>

          <ul>
            <li>
              <h3>Address</h3>
              <p>Shanthinagar, Electronic City Phase 2, Bangalore 560100</p>
            </li>

            <li>
              <h3>Phone</h3>
              <p>+91 9742781243</p>
            </li>

            <li>
              <h3>Email</h3>
              <p>support@toyworld.com</p>
            </li>

            <li>
              <h3>Opening hours</h3>
              <p>Mon–Sun, 10 AM – 7 PM</p>
            </li>
          </ul>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Contactpage;