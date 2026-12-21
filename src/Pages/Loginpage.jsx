import React from "react";
import './Loginpage.css';

function Loginpage() {
  function handleSubmit(event) {
    event.preventDefault();
    window.alert('Login needs the backend. This is a preview of the login form.');
  }

  return (
    <main>
      <section aria-labelledby="login-heading" className="login-card">
        <h1 id="login-heading">Log in</h1>
        <p>Welcome back. Log in to track your orders and save your favourite toys.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input type="email" id="login-email" name="email" autoComplete="email" required />

          <label htmlFor="login-password">Password</label>
          <input type="password" id="login-password" name="password" autoComplete="current-password" required />

          <p className="forgot-link"><a href="/forgot-password">Forgot password?</a></p>

          <button type="submit">Log in</button>
        </form>

        <p className="signup-link">New to ToyWorld? <a href="/signup">Create an account</a></p>
      </section>
    </main>
  );
}

export default Loginpage;