import { motion } from 'framer-motion';
import { art, hero, Icon, item, Reveal, SectionHead, Stagger, TiltCard } from '../components/ui.jsx';
import { SHOW_SECRET_FEATURES } from '../config.js';

const perks = [
  { icon: 'door', title: 'New faces through the door', text: 'Duels and quests only work in person, so players come to you, often in groups.' },
  { icon: 'hourglass', title: 'Your own quest board', text: 'Write quests that pull adventurers in exactly when your tables are empty.' },
  { icon: 'crown', title: 'Your crest, your colours', text: 'Pick a crest and banner colour so adventurers know your tavern on the map and at the door.' },
  { icon: 'bell', title: 'Notices and events', text: 'Pin a message for everyone who checks in, and announce nights like Tavern Night ahead of time.' },
  // Only built into the site while SHOW_SECRET_FEATURES is on.
  ...(SHOW_SECRET_FEATURES
    ? [
      { icon: 'cup', title: 'Your menu, enchanted', text: 'Pick a few real menu items and give them in-game effects. A latte that restores health? On the house magic.' },
      { icon: 'key', title: 'Confirmed at the counter', text: 'Staff confirm a customer\'s reward with a daily 4-digit code. Customers pay you the usual way.' },
      ]
    : []),
  { icon: 'chart', title: 'See what works', text: 'Your Innkeeper dashboard shows weekly visits, your busiest times and your regulars.' },
  { icon: 'medalGold', title: 'Founding Tavern badge', text: 'Early partners keep a permanent badge on the map. Only pilot cafés can ever earn it.' },
  { icon: 'tavern', title: 'Ready in 15 minutes', text: 'A QR stand at the counter and a short setup we do together. Free during the pilot.' },
];

export default function Taverns() {
  return (
    <section className="section taverns" id="taverns">
      <div className="container">
        <div className="taverns-top">
          <SectionHead eyebrow="For café owners" title={<>Turn your café into <span className="gold">a legendary tavern</span></>}>
            We bring you customers who stay, come back and bring friends. You become the Innkeeper, with your own
            title and a place on the map.
          </SectionHead>
          <Reveal className="innkeeper" x={40} y={0}>
            <TiltCard className="innkeeper-card">
              <div className="ik-head">
                <img src={art('venue-tavern')} alt="" width={54} height={54} />
                <div>
                  <b>The Drowsy Dragon</b>
                  <small>
                    <Icon name="check" size={14} /> Verified tavern · Founding Tavern
                  </small>
                </div>
              </div>
              <div className="ik-notice">
                <Icon name="bell" size={16} /> Tavern Night this Friday, 7 pm. Bring a friend!
              </div>
              <img className="ik-art" src={hero('hero-innkeeper')} alt="A dwarf innkeeper in an apron" />
              <div className="ik-stats">
                <div>
                  <b>+42</b>
                  <small>visits this week</small>
                </div>
                <div>
                  <b>4–6 pm</b>
                  <small>busiest time</small>
                </div>
              </div>
              <span className="ik-note">Example dashboard</span>
            </TiltCard>
          </Reveal>
        </div>

        <Stagger className="perk-grid">
          {perks.map((p) => (
            <motion.div key={p.title} variants={item} className="perk">
              <Icon name={p.icon} size={40} />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </motion.div>
          ))}
        </Stagger>

        <Reveal className="taverns-cta">
          <a className="btn btn-primary" href="#join" data-role="owner">
            Apply as a Founding Tavern
          </a>
          <span>Free pilot · no contract · we never take a cut of your sales</span>
        </Reveal>
      </div>
    </section>
  );
}
