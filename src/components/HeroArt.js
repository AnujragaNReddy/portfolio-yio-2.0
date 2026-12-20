import { profile, projects, skills } from '../data/portfolioData';

/** The picture in the hero of each style. Decoration only, so it is hidden from screen readers. */
const ART = {
  terminal: () => (
    <div className="art-fetch">
      <pre>{`███╗   ██╗██████╗
████╗  ██║██╔══██╗
██╔██╗ ██║██████╔╝
██║╚██╗██║██╔══██╗
██║ ╚████║██║  ██║
╚═╝  ╚═══╝╚═╝  ╚═╝`}</pre>
      <dl>
        {[
          ['user', 'nagarjuna'],
          ['shell', 'full-stack'],
          ['packages', `${projects.length} (projects)`],
          ['modules', `${skills.length} (skills)`],
          ['langs', skills.filter((s) => /Python|JavaScript/.test(s)).join(', ')],
        ].map(([k, v], i) => (
          <div key={k} style={{ '--i': i }}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="art-swatches">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <i key={n} />
        ))}
      </p>
    </div>
  ),

  blueprint: () => (
    <svg viewBox="0 0 460 420" className="art-drawing">
      <g className="draw">
        <rect x="50" y="60" width="340" height="230" rx="6" pathLength="1" />
        <path d="M50 92H390" pathLength="1" />
        <circle cx="68" cy="76" r="5" pathLength="1" />
        <circle cx="84" cy="76" r="5" pathLength="1" />
        <circle cx="100" cy="76" r="5" pathLength="1" />
        <rect x="72" y="114" width="130" height="92" pathLength="1" />
        <path d="M72 206 118 154l28 30 18-18 38 40" pathLength="1" />
        <path d="M224 122H366M224 142H340M224 162H352M224 182H300" pathLength="1" />
        <rect x="72" y="226" width="84" height="42" pathLength="1" />
        <rect x="170" y="226" width="84" height="42" pathLength="1" />
        <rect x="268" y="226" width="98" height="42" pathLength="1" />
        <path d="M180 290 168 336H272L260 290M140 336H300" pathLength="1" />
      </g>
      <g className="measure">
        <path d="M50 36H390M50 28V50M390 28V50M416 60V290M408 60H424M408 290H424" pathLength="1" />
        <text x="220" y="28" textAnchor="middle">1440</text>
        <text x="434" y="178" transform="rotate(90 434 178)" textAnchor="middle">900</text>
      </g>
      <g className="spin">
        <circle cx="366" cy="342" r="44" strokeDasharray="4 6" />
        <path d="M366 290V394M314 342H418" strokeDasharray="12 4 2 4" />
      </g>
      <circle cx="366" cy="342" r="20" className="solid" />
    </svg>
  ),

  comic: () => (
    <>
      <svg viewBox="0 0 300 300" className="art-burst">
        <polygon points="150,8 174,72 226,28 218,92 286,82 238,134 294,166 230,180 262,242 196,216 186,288 150,232 112,290 104,216 38,244 70,180 6,164 64,132 14,80 82,92 74,28 126,72" />
        <text x="150" y="170" textAnchor="middle">SHIP IT!</text>
      </svg>
      <svg viewBox="0 0 200 200" className="art-bolt">
        <polygon points="118,6 40,112 92,112 74,194 162,78 106,78" />
      </svg>
    </>
  ),

  swiss: () => (
    <div className="art-shapes">
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
        <i key={n} style={{ '--i': n }} />
      ))}
    </div>
  ),

  arcade: () => (
    <div className="art-hud">
      <span>
        1UP<b>{String(projects.length * 1000).padStart(6, '0')}</b>
      </span>
      <span>
        HI-SCORE<b>{String(skills.length * 1000).padStart(6, '0')}</b>
      </span>
      <span>
        LIVES<b>♥♥♥</b>
      </span>
    </div>
  ),

  desktop: () => (
    <div className="art-icons">
      {[
        ['💻', 'My Computer'],
        ['📁', 'My Projects'],
        ['🎨', 'Paint'],
        ['🗑️', 'Recycle Bin'],
      ].map(([icon, label]) => (
        <span key={label}>
          <b>{icon}</b>
          {label}
        </span>
      ))}
    </div>
  ),

  scrapbook: () => (
    <>
      <svg viewBox="0 0 220 160" className="art-doodle art-doodle--arrow">
        <path d="M12 20C70 8 150 30 160 84S96 138 92 98 160 60 200 130" pathLength="1" />
        <path d="M172 124 202 134 206 102" pathLength="1" />
      </svg>
      <svg viewBox="0 0 160 160" className="art-doodle art-doodle--star">
        <path d="M80 12 98 60 150 62 108 94 124 146 80 114 36 146 52 94 10 62 62 60Z" pathLength="1" />
      </svg>
      <svg viewBox="0 0 160 160" className="art-doodle art-doodle--bulb">
        <path d="M58 108C20 78 36 22 80 22S140 78 102 108V124H58ZM62 138H98M68 150H92M80 108V76M66 64 80 78 94 64" pathLength="1" />
      </svg>
      <span className="art-sticky">
        drink water,
        <br />
        write code ✏️
      </span>
    </>
  ),

  synthwave: () => null, // the moving sunset behind the page is the picture

  orbit: () => (
    <div className="art-planet">
      <i className="planet" />
      <i className="ring" />
      <i className="moon" />
    </div>
  ),

  ink: () => (
    <>
      <svg viewBox="0 0 400 400" className="art-enso">
        <path d="M232 46C120 22 40 108 44 210S140 364 226 354 366 262 350 172 286 66 254 58" pathLength="1" />
        <path d="M236 52C130 34 54 112 56 208S146 350 222 342 350 258 338 178" pathLength="1" />
      </svg>
      <span className="art-seal">{profile.initials}</span>
    </>
  ),
};

function HeroArt({ styleId }) {
  const Art = ART[styleId];
  if (!Art) return null;
  return (
    <div className="hero-art" aria-hidden="true">
      <Art />
    </div>
  );
}

export default HeroArt;
