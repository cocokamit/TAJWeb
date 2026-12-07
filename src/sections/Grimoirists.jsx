import { motion } from 'framer-motion';
import { Icon, item, Reveal, SectionHead, Stagger } from '../components/ui.jsx';
import { SHOW_SECRET_FEATURES } from '../config.js';

const perks = [
  ['book', 'Add your book', 'Indie authors, local writers and book clubs welcome. Your name stands on the spine.'],
  [
    'scroll',
    'Write its trial',
    SHOW_SECRET_FEATURES
      ? 'You know your book best: write the questions readers must answer to learn its spell.'
      : 'You know your book best: write the questions readers answer to show they really read it.',
  ],
  ['chart', 'See how readers do', 'How many started, how many passed, and what they thought of it.'],
  ['check', 'Reviewed with care', 'Our team checks every book and its questions before it goes on the shelves.'],
];

// For authors and book clubs (18+): they add their own books and write the trials.
export default function Grimoirists() {
  return (
    <section className="section grimoirists" id="grimoirists">
      <div className="container grim-grid">
        <Reveal className="grim-art" x={-40} y={0}>
          <div className="grim-book">
            <span className="grim-tag">AUTHOR</span>
            <b>Your book here</b>
            <span className="cover-seal">
              <Icon name="scroll" size={34} />
            </span>
            <small>Grimoire by you</small>
          </div>
        </Reveal>
        <div>
          <SectionHead eyebrow="For authors & book clubs" title={<>Become a <span className="gold">Grimoirist</span></>}>
            {SHOW_SECRET_FEATURES
              ? 'Put your own book in the Tavernfolk library and write the trial that guards its spell.'
              : 'Put your own book in the Tavernfolk library and write the trial readers take when they finish it.'}
          </SectionHead>
          <Stagger className="grim-perks">
            {perks.map(([i, t, d]) => (
              <motion.div key={t} variants={item} className="grim-perk">
                <Icon name={i} size={30} />
                <div>
                  <b>{t}</b>
                  <small>{d}</small>
                </div>
              </motion.div>
            ))}
          </Stagger>
          <Reveal className="taverns-cta left">
            <a className="btn btn-primary" href="#join" data-role="author">
              Apply as a Grimoirist
            </a>
            <span>For writers 18 and over · free</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
