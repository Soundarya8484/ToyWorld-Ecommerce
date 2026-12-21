import React from 'react';
import './Giftfinderpage.css';

const ages = ['1+', '2+', '3+', '4+'];
const interests = ['Building toys', 'Plush friends', 'Arts & crafts', 'Games & puzzles', 'Outdoor play'];

function Giftfinderpage() {
  function handleSubmit(event) {
    event.preventDefault();
    window.alert('Gift finder results need the product list. This is a preview of the form.');
  }

  return (
    <main>
      <p className="eyebrow">THE GIFT FINDER</p>
      <h1>Good gifts. Big little smiles.</h1>
      <p className="intro">Find a toy they'll love by age, interest, or budget.</p>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Age</legend>
          <div className="options">
            {ages.map((age) => (
              <label key={age} className="option">
                <input type="radio" name="age" value={age} />
                {age}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Interest</legend>
          <div className="options">
            {interests.map((interest) => (
              <label key={interest} className="option">
                <input type="checkbox" name="interest" value={interest} />
                {interest}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Budget</legend>
          <label htmlFor="gift-budget" className="budget-label">Maximum price (₹)</label>
          <input type="number" id="gift-budget" name="budget" min="0" defaultValue="1000" />
        </fieldset>

        <button type="submit" className="find-gift">Find a gift</button>
      </form>
    </main>
  );
}

export default Giftfinderpage;