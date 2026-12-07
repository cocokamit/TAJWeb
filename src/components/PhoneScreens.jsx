import { art, hero, Icon } from './ui.jsx';

// Simplified recreations of the app's screens, used inside the phone mockup.

export function MapScreen() {
  const pins = [
    { x: 22, y: 30, type: 'tavern', name: 'The Drowsy Dragon' },
    { x: 66, y: 22, type: 'mageTower', name: 'Mage Tower' },
    { x: 58, y: 58, type: 'tavern', name: 'Moonbrew' },
    { x: 28, y: 70, type: 'wilds', name: 'The Wilds' },
  ];
  return (
    <div className="scr scr-map">
      <svg className="map-roads" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M-5 40 Q30 35 50 45 T105 38" />
        <path d="M40 -5 Q45 40 38 60 T45 105" />
        <path d="M-5 80 Q40 70 70 85 T105 75" className="thin" />
        <path d="M70 -5 Q65 30 80 55 T75 105" className="thin" />
        <circle cx="80" cy="80" r="12" className="water" />
      </svg>
      {pins.map((p) => (
        <div key={p.name} className="map-pin" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          <img src={art(`venue-${p.type}`)} alt="" />
          <span>{p.name}</span>
        </div>
      ))}
      <div className="map-me" style={{ left: '44%', top: '46%' }}>
        <img src={hero('portrait-elf')} alt="" />
      </div>
      <div className="scr-sheet">
        <b>The Drowsy Dragon</b>
        <small>Verified tavern · 120 m away</small>
        <div className="scr-btn">Check in</div>
      </div>
    </div>
  );
}

export function CharacterScreen() {
  return (
    <div className="scr scr-char">
      <div className="scr-title">Your adventurer</div>
      <div className="char-stage">
        <img src={hero('hero-fae')} alt="" />
      </div>
      <div className="char-name">Lumi</div>
      <div className="title-chip">
        <Icon name="sparkle" size={16} /> The Flower · <em>Rare</em>
      </div>
      <div className="scr-stats">
        <span><Icon name="heart" size={16} /> 120</span>
        <span><Icon name="mana" size={16} /> 80</span>
        <span><Icon name="star" size={16} /> Lv 7</span>
      </div>
    </div>
  );
}

export function DuelScreen() {
  return (
    <div className="scr scr-duel">
      <div className="duel-bar enemy">
        <span>Grukk</span>
        <i style={{ '--hp': '38%' }} />
      </div>
      <div className="duel-field">
        <img className="duel-foe" src={hero('hero-giant')} alt="" />
        <img className="duel-me" src={hero('hero-human')} alt="" />
        <div className="duel-fx"><Icon name="fire" size={46} /></div>
      </div>
      <div className="duel-bar me">
        <span>You</span>
        <i style={{ '--hp': '72%' }} />
      </div>
      <div className="duel-skills">
        <div><Icon name="fire" size={18} /> Fireball</div>
        <div><Icon name="shield" size={18} /> Guard</div>
        <div><Icon name="heal" size={18} /> Mend</div>
        <div><Icon name="potion" size={18} /> Item</div>
      </div>
    </div>
  );
}

const miniShelf = [
  ['#6B2230', 30, 92], ['#8a4126', 26, 100], ['#24503A', 22, 84, true], ['#4B2A55', 20, 96],
  ['#335c86', 28, 88], ['#8f7a3f', 18, 80],
];

export function BookScreen() {
  return (
    <div className="scr scr-book">
      <div className="scr-title">Your Spellbook</div>
      <div className="mini-tabs">
        <span className="on">Library</span>
        <span>My shelf</span>
      </div>
      <div className="mini-case">
        <span className="mini-plaque">Filipino classics</span>
        <div className="mini-row">
          {miniShelf.map(([c, w, h, lifted], i) => (
            <i key={i} className={lifted ? 'lifted' : ''} style={{ '--leather': c, width: w, height: h }} />
          ))}
        </div>
      </div>
      <div className="quiz">
        <small>Trial of Understanding · 3 of 5</small>
        <p>Which bird's song can heal the ailing king?</p>
        <div className="opt">The Sarimanok</div>
        <div className="opt ok">The Ibong Adarna ✓</div>
        <div className="opt">The Haribon</div>
      </div>
      <div className="unlock">
        <Icon name="sparkle" size={20} /> Spell learned: <b>Adarna's Song</b>
      </div>
    </div>
  );
}
