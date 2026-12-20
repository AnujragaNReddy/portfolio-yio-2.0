export const profile = {
  name: "Nagarjuna Reddy",
  initials: "NR",
  role: "Creative Full Stack Developer & Digital Designer",
  roles: [
    "Full Stack Developer",
    "Digital Designer",
    "UI/UX Engineer",
    "Open Source Contributor",
  ],
  tagline:
    "I build playful, high-performance web experiences where bold design meets clean code.",
  bio: `Hi, I'm Nagarjuna Reddy, a full-stack developer and digital designer with a passion for creating engaging web experiences. I specialize in building responsive, accessible, and high-performance applications that delight users and drive results. When I'm not coding, you can find me exploring the latest design trends or contributing to open-source projects.`,
  stats: [
    { value: "5+", label: "Years building for the web" },
    { value: "40+", label: "Projects shipped" },
    { value: "12", label: "Happy clients" },
  ],
  email: "nag.bhumpalli@gmail.com",
};

export const skills = [
  "Python",
  "Django",
  "FastAPI",
  "Flask",
  "SQL / NoSQL",
  "React",
  "JavaScript / TypeScript",
  "CSS & Animation",
  "UI/UX Design",
  "Next.js",
  "GraphQL",
  "D3.js",
  "Tailwind CSS",
  "Storybook",
  "Figma",
  "Node.js",
  "Accessibility",
  "Performance Tuning",
];

export const projects = [
  {
    title: "Aura",
    description:
      "A mood-reactive music streaming app for Telugu, Tamil, Hindi & English songs — the whole UI recolors itself to match each song's album art, with a spinning-disc now-playing view and radio-style dial rails instead of static playlist grids.",
    tags: ["React", "Vite", "YouTube Data API"],
    gradient: ["#f72585", "#7b2ff7"],
    emoji: "💿",
    demoLink: "https://aura-music-xizh.onrender.com/",
    repoLink: "https://github.com/AnujragaNReddy/auramusic-yio",
  },
  {
    title: "ChatterBox",
    description:
      "A real-time, WhatsApp-style chat app built end-to-end on a free, self-hosted stack — 1:1 and group messaging, typing indicators, read receipts, online presence, and 6 switchable themes.",
    tags: ["React", "Node.js", "Socket.IO", "SQLite"],
    gradient: ["#22d3ee", "#a6ff00"],
    emoji: "💬",
    demoLink: "https://chatterbox-yio.onrender.com/",
    repoLink: "https://github.com/AnujragaNReddy/chatterbox-yio",
  },
  {
    title: "Yolo - All in One",
    description:
      "A comprehensive solution for all your needs, combining multiple tools and features into one seamless experience. it have Movies, Music, Chat, Weather, Wallpaper..etc",
    tags: ["React", "Firebase", "Github", "OpenWeatherMap API", "JioSaavn API"],
    gradient: ["#facc15", "#f97316"],
    emoji: "🎯",
    demoLink: "https://yolo-frontend.web.app/",
    repoLink: "https://github.com/Yolo-90s/YoloAIO-2026",
  },
  {
    title: "Yolo - Apartment Management",
    description:
      "A comprehensive solution for apartment management, combining multiple tools and features into one seamless experience. it have Water Bill, Maintenance.",
    tags: ["React", "Firebase", "Github"],
    gradient: ["#facc15", "#f97316"],
    emoji: "🏢",
    demoLink: "https://yolohome-c2ce4.web.app/",
    repoLink: "https://github.com/Yolo-90s/Yolo-Homes-Webapp",
  },
  {
    title: "Music Collector",
    description:
      "A full-stack file collector and organizer — a FastAPI backend fetches files from URLs and reads real ID3 tags with mutagen to auto-sort audio into tidy \"Artist - Title\" collections, plus an in-browser Python editor (Pyodide/WASM) to run the same organizer script entirely client-side.",
    tags: ["React", "FastAPI", "Python", "Pyodide"],
    gradient: ["#ff7a45", "#7b2ff7"],
    emoji: "🗂️",
    demoLink: "https://music-collector.onrender.com/",
    repoLink: "https://github.com/AnujragaNReddy/music-collector-yio",
  },
  {
    title: "Signal / Device Inspector",
    description:
      "A local-first dashboard for browser-visible device and storage telemetry — platform, display, network, memory & CPU hints via standard Web APIs, USB enumeration via WebUSB, and full file browsing/read/write/preview on a connected drive via the File System Access API.",
    tags: ["React", "Vite", "WebUSB", "File System Access API"],
    gradient: ["#22d3ee", "#f72585"],
    emoji: "🔌",
    demoLink: "https://device-inspector.onrender.com/",
    repoLink: "https://github.com/AnujragaNReddy/device-inspector-yio",
  },
  {
    title: "AutoHub",
    description:
      "A car and bike catalogue for web and Android — 400+ vehicles on sale in India with prices, specs, maker photos, side-by-side compare and a 3D showroom, plus a country switch that shows only what is sold there.",
    tags: ["React", "TypeScript", "Three.js", "Capacitor", "Firebase"],
    gradient: ["#1d4ed8", "#22d3ee"],
    emoji: "🚗",
    demoLink: "https://yolo-autohub.web.app/",
    repoLink: "https://github.com/AnujragaNReddy/Yolo-AutoMobileMarket",
  },
  {
    title: "MarketLens",
    description:
      "A market intelligence platform that explains why stocks move — live prices across the US, India, UK and Japan, ranked global news, and AI analysis of which companies a story affects. Every AI call is scored later against the market on a track-record page.",
    tags: ["Next.js", "FastAPI", "Python", "Claude API", "TimescaleDB"],
    gradient: ["#10b981", "#1d4ed8"],
    emoji: "📈",
    note: "Private code",
  },
  {
    title: "MeTube",
    description:
      "A self-hosted video player with its own \"night studio\" look, powered by NewPipe Extractor — up to 4K playback, background and mini player, queue, subscriptions, playlists and history, with no account or API keys.",
    tags: ["React", "Java", "Javalin", "SQLite", "Shaka Player"],
    gradient: ["#a6ff00", "#0f766e"],
    emoji: "📺",
    note: "Private code",
  },
  {
    title: "Yolo YouTube Factory",
    description:
      "Turns a topic into a researched, narrated and animated video of up to 4K, with captions, thumbnail and metadata. Review steps come before rendering and publishing, and a dashboard covers analytics, comments and channel growth.",
    tags: ["Python", "FastAPI", "Three.js", "YouTube API", "FFmpeg"],
    gradient: ["#ef4444", "#7b2ff7"],
    emoji: "🎬",
    note: "Private code",
  },
  {
    title: "Yolo Instagram Factory",
    description:
      "Writes, animates and scores stickman Reels in Telugu and English, then posts them on a schedule. Its daily news format rejects any name or number that is not in the source article.",
    tags: ["Python", "FastAPI", "Puppeteer", "Instagram Graph API"],
    gradient: ["#f97316", "#f72585"],
    emoji: "🎞️",
    note: "Private code",
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/AnujragaNReddy" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nagarjunareddyhercules/",
  },
];
