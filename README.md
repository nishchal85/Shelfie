# Shelfie - Online Bookstore Website (HTML + CSS + JavaScript)

How to run: unzip, then double-click `index.html` (no server needed). For real book covers, be online.

Folders: css/ (style.css, responsive.css) | js/ (data.js, cart.js, validation.js) | images/ (logo.png + local fallback covers)

Covers: loaded from the Open Library Covers API by ISBN (https://openlibrary.org/dev/docs/api/covers).
If a cover is missing or you are offline, the local image in images/ is shown automatically.
To add a book: add one object to the BOOKS array in js/data.js (id, isbn, title, author, cat, price, about)
and put a fallback image named images/<id>.jpg.
