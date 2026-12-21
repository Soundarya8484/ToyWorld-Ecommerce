/* Search results: reads ?q= from the address, filters the toy list,
   and shows the matches. Uses document and window only. */

var TOYS = [
  { name: 'Rainbow Stackers', age: 'Ages 2+', price: '₹349', page: 'product-rainbow-stackers.html', image: 'assets/homepage/images/product-rainbow-stackers.jpg', keywords: 'rainbow stacker stackers wooden ring colour color' },
  { name: 'Maple the Bear', age: 'Ages 1+', price: '₹649', page: 'product-maple-the-bear.html', image: 'assets/homepage/images/product-maple-the-bear.jpg', keywords: 'maple bear teddy plush soft' },
  { name: 'Blast-Off Rocket', age: 'Ages 3+', price: '₹599', page: 'product-blast-off-rocket.html', image: 'assets/homepage/images/product-blast-off-rocket.jpg', keywords: 'blast off rocket launcher flying foam' },
  { name: 'Dino Pals Puzzle', age: 'Ages 4+', price: '₹319', page: 'product-dino-pals-puzzle.html', image: 'assets/homepage/images/product-dino-pals-puzzle.jpg', keywords: 'dino dinosaur puzzle jigsaw pals' }
];

window.addEventListener('load', function () {
  var params = new URLSearchParams(window.location.search);
  var query = (params.get('q') || '').trim();

  var summary = document.getElementById('search-summary');
  var list = document.getElementById('search-results');
  var empty = document.getElementById('search-empty');
  var input = document.getElementById('search-input');

  input.value = query;

  // Split the search into words, and keep only letters and digits
  var words = query.toLowerCase().split(/\s+/).map(function (w) {
    return w.replace(/[^a-z0-9]/g, '');
  }).filter(function (w) { return w.length > 0; });

  var matches = TOYS.filter(function (toy) {
    if (words.length === 0) { return true; }
    var text = (toy.name + ' ' + toy.keywords).toLowerCase();
    return words.some(function (w) { return text.indexOf(w) !== -1; });
  });

  summary.textContent = query
    ? matches.length + ' result(s) for "' + query + '"'
    : 'Showing all toys';

  if (matches.length === 0) {
    empty.hidden = false;
    return;
  }

  matches.forEach(function (toy) {
    var li = document.createElement('li');
    var article = document.createElement('article');

    var link = document.createElement('a');
    link.href = toy.page;

    var img = document.createElement('img');
    img.src = toy.image;
    img.alt = toy.name;

    var title = document.createElement('h2');
    title.textContent = toy.name;

    var price = document.createElement('p');
    price.textContent = toy.age + ' · ' + toy.price;

    link.appendChild(img);
    link.appendChild(title);
    link.appendChild(price);
    article.appendChild(link);
    li.appendChild(article);
    list.appendChild(li);
  });
});