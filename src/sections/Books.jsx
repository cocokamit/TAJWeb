import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Icon, item, Reveal, SectionHead, Stagger } from '../components/ui.jsx';

// The same leathers as the app's bookshelf: the school of magic's colour,
// darkened like old hide; plain books get an ordinary leather.
const element = {
  fire: '#8a4126',
  air: '#5f7d85',
  water: '#335c86',
  earth: '#6f5838',
  light: '#8f7a3f',
  shadow: '#5d4a78',
};
const plain = ['#6B2230', '#24503A', '#243A63', '#5A3A1E', '#4B2A55'];

const b = (id, t, a, skill, icon, el, pages) => ({ id, t, a, skill, icon, el, pages });

const shelves = [
  {
    label: 'Filipino classics',
    books: [
      b('noli', 'Noli Me Tangere', 'José Rizal', 'Touch-Me-Not', 'shield', null, 450),
      b('elfili', 'El Filibusterismo', 'José Rizal', "Simoun's Lamp", 'fire', 'fire', 400),
      b('adarna', 'Ibong Adarna', 'Traditional corrido', "Adarna's Song", 'sparkle', null, 180),
      b('lamang', 'Biag ni Lam-ang', 'Ilocano epic', "Lam-ang's Fury", 'strength', null, 120),
    ],
  },
  {
    label: 'Fantasy & adventure',
    books: [
      b('alice', "Alice's Adventures in Wonderland", 'Lewis Carroll', 'Fireball', 'fire', 'fire', 200),
      b('oz', 'The Wonderful Wizard of Oz', 'L. Frank Baum', 'Lightning', 'bolt', 'air', 240),
      b('verne', 'Twenty Thousand Leagues Under the Seas', 'Jules Verne', 'Tidal Lash', 'water', 'water', 420),
      b('odyssey', 'The Odyssey', 'Homer', 'Boulder Toss', 'earth', 'earth', 380),
      b('treasure', 'Treasure Island', 'Robert Louis Stevenson', 'Treasure Sense', 'compass', null, 290),
      b('pan', 'Peter Pan', 'J. M. Barrie', 'Glamour', 'wing', null, 210),
    ],
  },
  {
    label: 'Mystery, horror & wisdom',
    books: [
      b('sherlock', 'The Adventures of Sherlock Holmes', 'Arthur Conan Doyle', 'Keen Eye', 'target', null, 300),
      b('dracula', 'Dracula', 'Bram Stoker', 'Blood Drain', 'shadow', 'shadow', 420),
      b('frank', 'Frankenstein', 'Mary Shelley', 'Curse of Doubt', 'curse', 'shadow', 280),
      b('carol', 'A Christmas Carol', 'Charles Dickens', 'Radiant Word', 'light', 'light', 110),
      b('war', 'The Art of War', 'Sun Tzu', 'Rally', 'trophy', null, 120),
      b('medit', 'Meditations', 'Marcus Aurelius', 'Iron Will', 'shield', null, 250),
    ],
  },
];

const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) & 0x7fffffff, 7);
const leather = (book) => (book.el ? element[book.el] : plain[hash(book.id) % plain.length]);
const spine = (book) => ({
  width: Math.max(26, Math.min(44, 22 + book.pages / 30)),
  height: 118 + (hash(book.id) % 5) * 8,
});

const steps = [
  ['book', 'Pull a book off the shelf', 'Classics from around the world, and Filipino classics like Noli Me Tangere and Ibong Adarna.'],
  ['hourglass', 'Read it for real', 'A few days for a short book, a little longer for a long one. Scan your own copy and the trial opens a day sooner.'],
  ['scroll', 'Face the Trial of Understanding', 'Five questions from the beginning, middle and end. Get four right. One try a day, so it stays fair.'],
  ['sparkle', 'Learn its spell', 'The skill is yours for every duel, and the book goes on your own bookcase.'],
];

const myShelf = [
  ['book', 'Your own bookcase', 'Reading now, read, the copies you own, and shelves you name yourself.'],
  ['lantern', 'Wood and trinkets', 'Tavern oak, Narra, even enchanted wood with glowing runes. Lanterns, crowns, potions.'],
  ['compass', 'Arrange it your way', 'Drag shelves, books and decorations until it feels like your own library.'],
];

function Spine({ book, onPick }) {
  const { width, height } = spine(book);
  return (
    <motion.button
      layoutId={`book-${book.id}`}
      className="spine"
      style={{ width, height, '--leather': leather(book) }}
      onClick={() => onPick(book)}
      whileHover={{ y: -12 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      aria-label={`Pull out ${book.t}`}
    >
      <i className="band" />
      <span className="spine-title">{book.t}</span>
      <Icon name={book.icon} size={14} />
      <i className="band" />
    </motion.button>
  );
}

function Cover({ book, onClose }) {
  return (
    <motion.div
      layoutId={`book-${book.id}`}
      className="cover"
      style={{ '--leather': leather(book) }}
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
    >
      <motion.div
        className="cover-frame"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.18 } }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
      >
        <b>{book.t}</b>
        <span className="cover-seal">
          <Icon name={book.icon} size={34} />
        </span>
        <small>{book.a}</small>
      </motion.div>
      <button className="cover-close" onClick={onClose} aria-label="Put the book back">
        ×
      </button>
    </motion.div>
  );
}

export default function Books() {
  const [picked, setPicked] = useState(shelves[0].books[2]);
  return (
    <section className="section books" id="books">
      <div className="container books-grid">
        <div>
          <SectionHead eyebrow="Books are spellbooks" title={<>Read a real book. <span className="gold">Learn a real spell.</span></>}>
            Your Spellbook is a bookcase. Pull a classic off the shelf, read it, then prove you understood it. Every
            book teaches its own spell.
          </SectionHead>
          <Stagger className="book-steps">
            {steps.map(([i, t, d], n) => (
              <motion.div key={t} variants={item} className="book-step">
                <span className="book-step-n">{n + 1}</span>
                <Icon name={i} size={28} />
                <div>
                  <b>{t}</b>
                  <small>{d}</small>
                </div>
              </motion.div>
            ))}
          </Stagger>
        </div>

        <Reveal className="library" x={60} y={0}>
          <LayoutGroup>
            <div className="bookcase">
              {shelves.map((s) => (
                <div key={s.label} className="cubby">
                  <span className="plaque">{s.label}</span>
                  <div className="row">
                    {s.books.map((bk) =>
                      picked?.id === bk.id ? (
                        <span key={bk.id} className="gap" style={{ width: spine(bk).width }} />
                      ) : (
                        <Spine key={bk.id} book={bk} onPick={setPicked} />
                      ),
                    )}
                  </div>
                  <i className="plank" />
                </div>
              ))}
            </div>
            <div className="stand">
              <AnimatePresence mode="popLayout">
                {picked ? (
                  <div key={picked.id} className="stand-book">
                    <Cover book={picked} onClose={() => setPicked(null)} />
                    <motion.div
                      className="stand-info"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.25 } }}
                      exit={{ opacity: 0 }}
                    >
                      <small>Teaches</small>
                      <b>
                        <Icon name={picked.icon} size={20} /> {picked.skill}
                      </b>
                      <span>Trial: get 4 of 5 right</span>
                    </motion.div>
                  </div>
                ) : (
                  <motion.p key="hint" className="stand-hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Tap a book to pull it off the shelf.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </LayoutGroup>
        </Reveal>
      </div>

      <div className="container">
        <Stagger className="myshelf">
          {myShelf.map(([i, t, d]) => (
            <motion.div key={t} variants={item} className="myshelf-card">
              <Icon name={i} size={34} />
              <b>{t}</b>
              <p>{d}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
