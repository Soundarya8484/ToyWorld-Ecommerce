import React from "react";
import './Forgotpage.css';

function Forgotpage() {
  function handleSubmit(event) {
    event.preventDefault();
    window.alert('If an account exists for that email, a reset link has been sent. (Sending emails needs the backend.)');
  }

  return (
    <main>
      <section aria-labelledby="forgot-heading" className="forgot-card">
        <h1 id="forgot-heading">Forgot your password?</h1>
        <p>Enter the email address linked to your account, and we'll send you a link to reset your password.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="forgot-email">Email</label>
          <input type="email" id="forgot-email" name="email" autoComplete="email" required />

          <button type="submit">Send reset link</button>
        </form>

        <p className="back-link"><a href="/login">Back to log in</a></p>
      </section>
    </main>
  );
}

export default Forgotpage;