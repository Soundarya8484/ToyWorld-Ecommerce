import React from 'react';
import './Signuppage.css';

function Signuppage() {
  function handleSubmit(event) {
    event.preventDefault();
    window.alert('Sign up needs the backend. This is a preview of the sign up form.');
  }

  return (
    <main>
      <section aria-labelledby="signup-heading" className="signup-card">
        <h1 id="signup-heading">Create your account</h1>
        <p>Join ToyWorld to track orders, save favourites, and get gift ideas.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="signup-name">Full name</label>
          <input type="text" id="signup-name" name="name" autoComplete="name" required />

          <label htmlFor="signup-email">Email</label>
          <input type="email" id="signup-email" name="email" autoComplete="email" required />

          <label htmlFor="signup-phone">Mobile number</label>
          <input type="tel" id="signup-phone" name="phone" autoComplete="tel" required />

          <label htmlFor="signup-password">Password</label>
          <input type="password" id="signup-password" name="password" autoComplete="new-password" minLength="8" required />

          <p className="hint">At least 8 characters.</p>

          <button type="submit">Create account</button>
        </form>

        <p className="login-link">Already have an account? <a href="/login">Log in</a></p>
      </section>
    </main>
  );
}

export default Signuppage;