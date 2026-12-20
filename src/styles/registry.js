// Every look the site can wear. `copy` replaces the small heading above each section, `fonts` is a Google Fonts query
// loaded only when the style is used, `families` are the fonts to wait for before switching, and `swatch` colours the
// picker preview (background, text, accents).
export const DEFAULT_COPY = {
  hi: "Hi, I'm",
  about: 'About Me',
  skills: 'What I Do',
  projects: 'Selected Work',
  contact: "Let's Talk",
};

export const STYLES = [
  {
    id: 'aurora', name: 'Aurora', blurb: 'The original', theme: '#0b0a1f', cursor: true,
    swatch: ['#0b0a1f', '#ffffff', '#f72585', '#22d3ee'],
  },
  {
    id: 'terminal', name: 'Terminal', blurb: 'Green phosphor shell', theme: '#050b07',
    fonts: 'family=JetBrains+Mono:wght@400;700&family=VT323', families: ['VT323', 'JetBrains Mono'],
    swatch: ['#050b07', '#7dffa8', '#7dffa8', '#ffc857'],
    copy: { hi: '$ whoami', about: '$ cat about.md', skills: '$ ls ./skills', projects: '$ ls -la ./projects', contact: '$ mail --new' },
  },
  {
    id: 'blueprint', name: 'Blueprint', blurb: 'Technical drawing', theme: '#0c3f94',
    fonts: 'family=Saira+Condensed:wght@400;600;800&family=Share+Tech+Mono', families: ['Saira Condensed', 'Share Tech Mono'],
    swatch: ['#0c3f94', '#eaf2ff', '#9cc4ff', '#ffd166'],
    copy: { hi: 'Drawn by', about: 'Sheet 01 / Author', skills: 'Sheet 02 / Parts list', projects: 'Sheet 03 / Assemblies', contact: 'Sheet 04 / Sign-off' },
  },
  {
    id: 'comic', name: 'Comic', blurb: 'Pop-art panels', theme: '#ffd60a',
    fonts: 'family=Bangers&family=Comic+Neue:wght@400;700', families: ['Bangers', 'Comic Neue'],
    swatch: ['#ffd60a', '#111111', '#ff2e4c', '#1fa2ff'],
    copy: { hi: 'Introducing…', about: 'Origin story', skills: 'Super powers!', projects: 'Issue by issue', contact: 'To be continued…' },
  },
  {
    id: 'swiss', name: 'Swiss', blurb: 'Grid and giant type', theme: '#f4f3ef',
    fonts: 'family=Archivo:wdth,wght@62..125,400..900', families: ['Archivo'],
    swatch: ['#f4f3ef', '#0d0d0d', '#e4002b', '#0d0d0d'],
    copy: { hi: 'Portfolio', about: '01 Profile', skills: '02 Skills', projects: '03 Work', contact: '04 Contact' },
  },
  {
    id: 'arcade', name: 'Arcade', blurb: '8-bit invaders', theme: '#08061a',
    fonts: 'family=Press+Start+2P&family=Pixelify+Sans:wght@400;600', families: ['Press Start 2P', 'Pixelify Sans'],
    swatch: ['#08061a', '#ffffff', '#ffdd00', '#ff3d81'],
    copy: { hi: 'Player 1', about: 'Character', skills: 'Inventory', projects: 'Select level', contact: 'Continue?' },
  },
  {
    id: 'desktop', name: 'Desktop', blurb: 'Windows, circa 1995', theme: '#0a7f80',
    swatch: ['#0a7f80', '#111111', '#c3c7cb', '#000a82'],
    copy: { hi: 'Welcome to the desktop of', about: 'About this developer', skills: 'Installed programs', projects: 'My Projects', contact: 'New message' },
  },
  {
    id: 'scrapbook', name: 'Scrapbook', blurb: 'Tape, paper and pen', theme: '#f3e9d6',
    fonts: 'family=Caveat:wght@500;700&family=Kalam:wght@400;700', families: ['Caveat', 'Kalam'],
    swatch: ['#f3e9d6', '#2f3350', '#ff8fab', '#ffe066'],
    copy: { hi: 'hello! I am', about: 'a bit about me', skills: 'things I love using', projects: 'stuff I made', contact: 'write to me' },
  },
  {
    id: 'synthwave', name: 'Synthwave', blurb: 'Neon sunset, 1986', theme: '#170a2f',
    fonts: 'family=Monoton&family=Exo+2:wght@400;600;800', families: ['Monoton', 'Exo 2'], cursor: true,
    swatch: ['#170a2f', '#ffe3fb', '#ff3cac', '#ffb347'],
    copy: { hi: 'Now playing', about: 'Side A', skills: 'The mixtape', projects: 'Now on VHS', contact: 'Rewind & talk' },
  },
  {
    id: 'orbit', name: 'Orbit', blurb: 'Deep space', theme: '#05060f',
    fonts: 'family=Unbounded:wght@300;500;800&family=Sora:wght@400;600', families: ['Unbounded', 'Sora'],
    swatch: ['#05060f', '#eef1ff', '#8ea2ff', '#ffb86b'],
    copy: { hi: 'Signal received', about: 'Mission commander', skills: 'In orbit', projects: 'Missions flown', contact: 'Open a channel' },
  },
  {
    id: 'ink', name: 'Ink garden', blurb: 'Brush, paper, petals', theme: '#f5f0e6',
    fonts: 'family=Shippori+Mincho:wght@400;600;800', families: ['Shippori Mincho'],
    swatch: ['#f5f0e6', '#24211e', '#b8322a', '#e9b7b9'],
    copy: { hi: 'the work of', about: 'the maker', skills: 'the practice', projects: 'hanging scrolls', contact: 'a letter' },
  },
];

const KEY = 'portfolio.style';
export const findStyle = (id) => STYLES.find((s) => s.id === id);

/** ?style=ink in the address wins (so a look can be shared), then the visitor's last choice. */
export function initialStyle() {
  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    // storage blocked: start with the default
  }
  return findStyle(new URLSearchParams(window.location.search).get('style')) || findStyle(saved) || STYLES[0];
}

export function rememberStyle(id) {
  try {
    localStorage.setItem(KEY, id);
  } catch {
    // storage blocked: the choice lasts until the page closes
  }
  const url = new URL(window.location.href);
  if (url.searchParams.has('style')) {
    url.searchParams.set('style', id);
    window.history.replaceState(null, '', url);
  }
}

/** Puts the style on <html>, where the stylesheets look for it. */
export function dressPage(style) {
  document.documentElement.dataset.style = style.id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', style.theme);
}

const fontLoads = {};
/** Loads a style's fonts once. Resolves even when they fail: the fallbacks in the stylesheets still look fine. */
export function loadFonts(style) {
  if (!style.fonts || !document.fonts) return Promise.resolve();
  if (!fontLoads[style.id]) {
    fontLoads[style.id] = new Promise((resolve) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `https://fonts.googleapis.com/css2?${style.fonts}&display=swap`;
      link.onload = () => Promise.all(style.families.map((f) => document.fonts.load(`1em "${f}"`))).then(resolve, resolve);
      link.onerror = resolve;
      document.head.appendChild(link);
    });
  }
  return fontLoads[style.id];
}
