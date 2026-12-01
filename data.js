// Shelfie - catalogue data
// Real cover images come from the Open Library Covers API (by ISBN).
// If a cover cannot load (offline / not found), the local image in /images is used instead.
function coverURL(b) {
  return 'https://covers.openlibrary.org/b/isbn/' + b.isbn + '-L.jpg?default=false';
}
function coverTag(b, cls = '') {
  return `<img class="${cls}" src="${coverURL(b)}" alt="${b.title} cover" loading="lazy"
    onerror="this.onerror=null;this.src='images/${b.id}.jpg'">`;
}
const BOOKS = [
  { id: 'atomic', isbn: '9780735211292', title: 'Atomic Habits', author: 'James Clear', cat: 'Self-help', price: 499,
    about: 'A practical guide to building good habits and breaking bad ones through small daily changes.' },
  { id: 'alchemist', isbn: '9780062315007', title: 'The Alchemist', author: 'Paulo Coelho', cat: 'Fiction', price: 299,
    about: 'A shepherd boy travels in search of treasure and learns to listen to his heart.' },
  { id: 'ikigai', isbn: '9780143130727', title: 'Ikigai', author: 'Hector Garcia & Francesc Miralles', cat: 'Self-help', price: 349,
    about: 'The Japanese secret to a long and happy life, built around finding your reason for being.' },
  { id: 'richdad', isbn: '9781612680194', title: 'Rich Dad Poor Dad', author: 'Robert T. Kiyosaki', cat: 'Finance', price: 399,
    about: 'Lessons on money, assets and financial independence told through two contrasting mentors.' },
  { id: 'wings', isbn: '9788173711466', title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam', cat: 'Biography', price: 325,
    about: 'The autobiography of the Missile Man of India and his journey from Rameswaram to the stars.' },
  { id: 'deepwork', isbn: '9781455586691', title: 'Deep Work', author: 'Cal Newport', cat: 'Technology', price: 449,
    about: 'Rules for focused success in a distracted world, with methods to train your concentration.' },
  { id: 'cleancode', isbn: '9780132350884', title: 'Clean Code', author: 'Robert C. Martin', cat: 'Technology', price: 599,
    about: 'A handbook of agile software craftsmanship on writing readable, maintainable code.' },
  { id: 'money', isbn: '9780857197689', title: 'The Psychology of Money', author: 'Morgan Housel', cat: 'Finance', price: 379,
    about: 'Timeless lessons on wealth, greed and happiness, explained through short stories.' }
];
