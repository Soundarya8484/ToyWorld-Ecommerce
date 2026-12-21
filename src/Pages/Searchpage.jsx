import React from 'react';
import './Searchpage.css';

const toys = [
  { name: 'Rainbow Stackers', age: 'Ages 2+', price: '₹349', img: 'product-rainbow-stackers.jpg', link: '/product-rainbow-stackers', keywords: 'rainbow stacker stackers wooden ring colour color' },
  { name: 'Maple the Bear', age: 'Ages 1+', price: '₹649', img: 'product-maple-the-bear.jpg', link: '/product-maple-the-bear', keywords: 'maple bear teddy plush soft' },
  { name: 'Blast-Off Rocket', age: 'Ages 3+', price: '₹599', img: 'product-blast-off-rocket.jpg', link: '/product-blast-off-rocket', keywords: 'blast off rocket launcher flying foam' },
  { name: 'Dino Pals Puzzle', age: 'Ages 4+', price: '₹319', img: 'product-dino-pals-puzzle.jpg', link: '/product-dino-pals-puzzle', keywords: 'dino dinosaur puzzle jigsaw pals' },
];

function Searchpage() {
  const query = new URLSearchParams(window.location.search).get('q') || '';
  const trimmed = query.trim();

  // Split the search into words and keep only letters and digits
  const words = trimmed
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.replace(/[^a-z0-9]/g, ''))
    .filter((w) => w.length > 0);

  const results = toys.filter((toy) => {
    if (words.length === 0) return true;
    const text = (toy.name + ' ' + toy.keywords).toLowerCase();
    return words.some((w) => text.indexOf(w) !== -1);
  });

  return (
    <main>
      <section aria-labelledby="search-heading">
        <h1 id="search-heading">Search results</h1>
        <p className="summary">
          {trimmed ? `${results.length} result(s) for "${trimmed}"` : 'Showing all toys'}
        </p>

        {results.length === 0 ? (
          <p className="empty">No toys matched your search. Try a different word, such as "dino", "bear", or "rocket".</p>
        ) : (
          <ul className="search-results">
            {results.map((toy) => (
              <li key={toy.name}>
                <article>
                  <a href={toy.link}>
                    <img src={`/assets/homepage/images/${toy.img}`} alt={toy.name} width="800" height="800" />
                    <h2>{toy.name}</h2>
                  </a>
                  <p>{toy.age} · {toy.price}</p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default Searchpage;