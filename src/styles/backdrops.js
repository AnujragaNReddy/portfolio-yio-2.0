// One painter per style. Each is called with the canvas context and a live `env` (size, scroll, pointer) and returns a
// function that paints a frame: paint(seconds, secondsSinceLastFrame).
const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const many = (n, make) => Array.from({ length: n }, (_, i) => make(i));

/** Falling characters that fade behind themselves. */
function terminal(ctx, env) {
  const size = 16;
  const glyphs = '01{}[]<>/=+*$#;:_|&%'.split('');
  const drops = many(Math.ceil(env.w / size), () => ({ y: rand(-env.h, env.h), speed: rand(60, 190) }));
  ctx.fillStyle = '#050b07';
  ctx.fillRect(0, 0, env.w, env.h);
  return (t, dt) => {
    ctx.fillStyle = `rgba(5, 11, 7, ${Math.min(1, dt * 4)})`;
    ctx.fillRect(0, 0, env.w, env.h);
    ctx.font = `${size}px VT323, monospace`;
    drops.forEach((d, i) => {
      const before = Math.floor(d.y / size);
      d.y += d.speed * dt;
      const row = Math.floor(d.y / size);
      if (row !== before || env.isStill) {
        ctx.fillStyle = Math.abs(i * size - env.x) < 70 ? '#c8ffdb' : '#2f9c57';
        ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], i * size, row * size);
      }
      if (d.y > env.h + 40) d.y = rand(-260, 0);
    });
  };
}

/** Drafting paper that slides with the page, with a measuring cross that follows the pointer. */
function blueprint(ctx, env) {
  const arcs = many(5, () => ({ x: rand(0, env.w), y: rand(0, env.h * 1.6), r: rand(90, 300), at: rand(0, TAU), turn: rand(-0.25, 0.25) }));
  let x = env.w / 2;
  let y = env.h / 2;
  const lines = (step, alpha, shift) => {
    ctx.strokeStyle = `rgba(234, 242, 255, ${alpha})`;
    ctx.beginPath();
    for (let gx = 0.5; gx < env.w; gx += step) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, env.h);
    }
    for (let gy = 0.5 - (shift % step); gy < env.h; gy += step) {
      ctx.moveTo(0, gy);
      ctx.lineTo(env.w, gy);
    }
    ctx.stroke();
  };
  return (t, dt) => {
    ctx.clearRect(0, 0, env.w, env.h);
    ctx.lineWidth = 1;
    const shift = env.scroll * 0.35;
    lines(24, 0.07, shift);
    lines(120, 0.15, shift);
    ctx.setLineDash([8, 7]);
    ctx.strokeStyle = 'rgba(234, 242, 255, 0.2)';
    arcs.forEach((a) => {
      const cy = ((((a.y - shift * 0.6) % (env.h * 1.6)) + env.h * 1.6) % (env.h * 1.6)) - 200;
      const from = a.at + t * a.turn;
      ctx.beginPath();
      ctx.arc(a.x, cy, a.r, from, from + 4.4);
      ctx.stroke();
    });
    if (env.x < 0) {
      ctx.setLineDash([]);
      return;
    }
    const ease = 1 - Math.exp(-dt * 9);
    x += (env.x - x) * ease;
    y += (env.y - y) * ease;
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.55)';
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, env.h);
    ctx.moveTo(0, y);
    ctx.lineTo(env.w, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffd166';
    ctx.font = '12px "Share Tech Mono", monospace';
    ctx.fillText(`X ${Math.round(x)}  Y ${Math.round(y + env.scroll)}`, Math.min(x + 12, env.w - 130), Math.max(y - 10, 14));
  };
}

/** Halftone dots that swell in waves and around the pointer. */
function comic(ctx, env) {
  const gap = env.w < 600 ? 22 : 30;
  let drawn = -1;
  return (t) => {
    // Thousands of dots on a slow wave: 20 pictures a second look the same and leave the rest of the time for scrolling.
    if (t - drawn < 0.05) return;
    drawn = t;
    ctx.clearRect(0, 0, env.w, env.h);
    ctx.fillStyle = '#ffa600';
    ctx.beginPath();
    let row = 0;
    for (let y = -gap; y < env.h + gap; y += gap / 2) {
      row += 1;
      for (let x = row % 2 ? 0 : gap / 2; x < env.w + gap; x += gap) {
        const wave = Math.sin(x * 0.006 + y * 0.008 - t * 0.9);
        const near = Math.max(0, 1 - Math.hypot(x - env.x, y - env.y) / 190);
        const r = gap * (0.13 + 0.15 * wave + 0.22 * near);
        if (r > 0.6) {
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, TAU);
        }
      }
    }
    ctx.fill();
  };
}

const SPRITES = {
  crab: ['..#.....#..', '...#...#...', '..#######..', '.##.###.##.', '###########', '#.#######.#', '#.#.....#.#', '...##.##...'],
  squid: ['...##...', '..####..', '.######.', '##.##.##', '########', '..#..#..', '.#.##.#.', '#.#..#.#'],
  ship: ['......#......', '.....###.....', '.....###.....', '.###########.', '#############', '#############', '#############'],
};

/** A game that plays itself: invaders march, the ship follows the pointer and shoots. */
function arcade(ctx, env) {
  const px = env.w < 600 ? 2 : 3;
  const stars = many(Math.round(env.w / 9), () => ({ x: rand(0, env.w), y: rand(0, env.h), v: rand(12, 70) }));
  const cols = Math.max(4, Math.min(11, Math.floor(env.w / 120)));
  const cell = px * 20;
  const invaders = many(cols * 3, (i) => ({ c: i % cols, r: Math.floor(i / cols), back: 0 }));
  const colours = ['#ff3d81', '#29e7cd', '#ffdd00'];
  let ship = env.w / 2;
  let shots = [];
  let bits = [];
  let reload = 0;
  const draw = (sprite, x, y) => {
    SPRITES[sprite].forEach((line, r) => {
      for (let c = 0; c < line.length; c += 1) if (line[c] === '#') ctx.fillRect(x + c * px, y + r * px, px, px);
    });
  };
  return (t, dt) => {
    ctx.clearRect(0, 0, env.w, env.h);
    stars.forEach((s) => {
      s.y = (s.y + s.v * dt) % env.h;
      ctx.fillStyle = s.v > 45 ? '#8f86d8' : '#403a72';
      ctx.fillRect(Math.round(s.x), Math.round(s.y), s.v > 45 ? 3 : 2, s.v > 45 ? 3 : 2);
    });
    // March sideways in steps, like the real thing.
    const room = env.w - cols * cell;
    const beat = Math.floor(t * 2);
    const span = Math.max(1, Math.floor(room / 14));
    const phase = beat % (span * 2);
    const left = (phase < span ? phase : span * 2 - phase) * 14;
    const top = 150 + (beat % 2) * px - env.scroll;
    // The battle belongs to the first screen: it scrolls away so it never crosses the headings below.
    const fight = Math.max(0, 1 - env.scroll / (env.h * 0.5));
    invaders.forEach((v) => {
      if (v.back > t) return;
      v.x = left + v.c * cell;
      v.y = top + v.r * px * 13;
      ctx.fillStyle = colours[v.r];
      ctx.globalAlpha = 0.8 * fight;
      draw(v.r % 2 ? 'squid' : 'crab', v.x, v.y);
    });
    ctx.globalAlpha = fight;
    const target = env.x > 0 ? env.x : env.w / 2 + Math.sin(t * 0.7) * env.w * 0.4;
    ship += (target - ship) * (1 - Math.exp(-dt * 6));
    const shipY = env.h - 12 * px;
    ctx.fillStyle = '#29e7cd';
    draw('ship', Math.round(ship - 6.5 * px), shipY);
    reload -= dt;
    if (reload < 0 && fight > 0) {
      reload = 0.75;
      shots.push({ x: ship, y: shipY });
    }
    ctx.fillStyle = '#ffffff';
    shots = shots.filter((s) => {
      s.y -= 620 * dt;
      ctx.fillRect(s.x - px / 2, s.y, px, px * 4);
      const hit = invaders.find((v) => v.back <= t && s.x > v.x && s.x < v.x + 11 * px && s.y > v.y && s.y < v.y + 8 * px);
      if (hit) {
        hit.back = t + rand(4, 9);
        bits.push(...many(12, () => ({ x: s.x, y: s.y, vx: rand(-160, 160), vy: rand(-160, 120), life: 0.6, colour: colours[hit.r] })));
      }
      return !hit && s.y > -20;
    });
    bits = bits.filter((b) => {
      b.life -= dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      ctx.fillStyle = b.colour;
      ctx.fillRect(Math.round(b.x), Math.round(b.y), px * 1.5, px * 1.5);
      return b.life > 0;
    });
    ctx.globalAlpha = 1;
  };
}

/** A screensaver behind the windows: ribbons of lines bouncing off the edges. */
function desktop(ctx, env) {
  const corner = () => ({ x: rand(0, env.w), y: rand(0, env.h), vx: rand(60, 120) * (Math.random() < 0.5 ? -1 : 1), vy: rand(60, 120) });
  const shapes = many(2, () => ({ points: many(4, corner), trail: [] }));
  let since = 0;
  return (t, dt) => {
    since += dt;
    shapes.forEach((s) => {
      s.points.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < 0 || p.x > env.w) p.vx = Math.abs(p.vx) * (p.x < 0 ? 1 : -1);
        if (p.y < 0 || p.y > env.h) p.vy = Math.abs(p.vy) * (p.y < 0 ? 1 : -1);
      });
      if (since > 0.09 || env.isStill) {
        s.trail.push(s.points.map((p) => [p.x, p.y]));
        if (s.trail.length > 9) s.trail.shift();
      }
    });
    if (since > 0.09) since = 0;
    ctx.clearRect(0, 0, env.w, env.h);
    ctx.lineWidth = 1.5;
    shapes.forEach((s, n) => {
      [...s.trail, s.points.map((p) => [p.x, p.y])].forEach((shape, i) => {
        ctx.strokeStyle = n ? `rgba(255, 240, 120, ${0.05 + i * 0.045})` : `rgba(160, 255, 250, ${0.05 + i * 0.045})`;
        ctx.beginPath();
        shape.forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.closePath();
        ctx.stroke();
      });
    });
  };
}

/** A paper plane looping across the page, leaving a dashed pencil trail. */
function scrapbook(ctx, env) {
  let trail = [];
  let drawn = 0;
  const spot = (t) => {
    const lap = (t * 0.07) % 1;
    const loop = Math.sin(lap * TAU * 2);
    return [-80 + lap * (env.w + 160), env.h * 0.42 + Math.sin(lap * TAU * 1.5) * env.h * 0.28 + loop * 40];
  };
  return (t) => {
    const [x, y] = spot(t);
    const [nx, ny] = spot(t + 0.05);
    if (trail.length && x < trail[trail.length - 1][0] - 100) trail = [];
    if (t - drawn > 0.05) {
      trail.push([x, y]);
      drawn = t;
      if (trail.length > 90) trail.shift();
    }
    ctx.clearRect(0, 0, env.w, env.h);
    ctx.strokeStyle = 'rgba(47, 51, 80, 0.4)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 9]);
    // Anchor the dashes to the path, so they stay where they were drawn.
    ctx.beginPath();
    trail.forEach(([tx, ty]) => ctx.lineTo(tx, ty));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(ny - y, nx - x));
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#2f3350';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(30, 0);
    ctx.lineTo(-22, -20);
    ctx.lineTo(-12, 0);
    ctx.lineTo(-22, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(30, 0);
    ctx.lineTo(-12, 0);
    ctx.lineTo(-16, 10);
    ctx.stroke();
    ctx.restore();
  };
}

/** Sunset, mountains and an endless neon grid. */
function synthwave(ctx, env) {
  const horizon = env.h * 0.6;
  const stars = many(Math.round(env.w / 9), () => ({ x: rand(0, env.w), y: rand(0, horizon * 0.8), r: rand(0.5, 1.6), p: rand(0, TAU) }));
  const ridge = (peaks, height) => many(peaks + 1, (i) => [(i / peaks) * env.w, horizon - (i % 2 ? rand(0.5, 1) : rand(0.05, 0.4)) * height]);
  const far = ridge(16, env.h * 0.16);
  const near = ridge(10, env.h * 0.09);
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, '#0d0524');
  sky.addColorStop(0.6, '#3a1063');
  sky.addColorStop(1, '#a12a7d');
  const ground = ctx.createLinearGradient(0, horizon, 0, env.h);
  ground.addColorStop(0, '#4a1170');
  ground.addColorStop(1, '#0d0524');
  const radius = Math.min(env.w * 0.34, env.h * 0.3);
  const sun = document.createElement('canvas');
  sun.width = radius * 2;
  sun.height = radius * 2;
  const s = sun.getContext('2d');
  const heat = s.createLinearGradient(0, 0, 0, radius * 1.7);
  heat.addColorStop(0, '#ffe45e');
  heat.addColorStop(0.55, '#ff7a59');
  heat.addColorStop(1, '#ff2fa0');
  s.fillStyle = heat;
  s.arc(radius, radius, radius, 0, TAU);
  s.fill();
  const hill = (points, fill, stroke) => {
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.lineTo(env.w, horizon);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.stroke();
  };
  return (t) => {
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, env.w, horizon);
    ctx.fillStyle = '#fff';
    stars.forEach((p) => {
      ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 1.6 + p.p);
      ctx.fillRect(p.x, p.y, p.r, p.r);
    });
    ctx.globalAlpha = 1;
    // The sun sinks a little as you scroll. Bars of sky slide down across it.
    const sunY = horizon - radius * 1.45 + Math.min(env.scroll * 0.06, radius * 0.9);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, env.w, horizon);
    for (let i = 0; i < 7; i += 1) {
      const at = (i + ((t * 0.25) % 1)) / 7;
      ctx.rect(env.w / 2 - radius, sunY + radius * (0.85 + at * 1.15), radius * 2, 2 + at * 13);
    }
    ctx.clip('evenodd');
    ctx.drawImage(sun, env.w / 2 - radius, sunY);
    ctx.restore();
    ctx.lineWidth = 1.5;
    hill(far, '#2a0d4f', '#7b3fe4');
    hill(near, '#170730', '#ff3cac');
    ctx.fillStyle = ground;
    ctx.fillRect(0, horizon, env.w, env.h - horizon);
    ctx.strokeStyle = 'rgba(255, 60, 172, 0.75)';
    ctx.beginPath();
    const drift = env.x > 0 ? (env.x / env.w - 0.5) * -60 : 0;
    for (let i = -16; i <= 16; i += 1) {
      ctx.moveTo(env.w / 2 + i * (env.w / 30) + drift * 0.2, horizon);
      ctx.lineTo(env.w / 2 + i * (env.w / 5) + drift, env.h);
    }
    const depth = env.h - horizon;
    for (let i = 0; i < 14; i += 1) {
      const y = horizon + depth * ((i + ((t * 0.8) % 1)) / 14) ** 2.4;
      ctx.moveTo(0, y);
      ctx.lineTo(env.w, y);
    }
    ctx.stroke();
  };
}

/** Flying through stars, steered gently by the pointer and the scroll. */
function orbit(ctx, env) {
  const stars = many(env.w < 600 ? 260 : 620, () => ({ x: rand(-1, 1), y: rand(-1, 1), z: rand(0.05, 1), hue: Math.random() }));
  const clouds = [['#3b2a8c', 0.15, 0.25], ['#0f4a78', 0.85, 0.6], ['#6b2257', 0.4, 0.95]];
  const haze = document.createElement('canvas');
  haze.width = 160;
  haze.height = 100;
  const c = haze.getContext('2d');
  c.fillStyle = '#05060f';
  c.fillRect(0, 0, 160, 100);
  clouds.forEach(([colour, x, y]) => {
    const g = c.createRadialGradient(x * 160, y * 100, 0, x * 160, y * 100, 75);
    g.addColorStop(0, `${colour}88`);
    g.addColorStop(1, `${colour}00`);
    c.fillStyle = g;
    c.fillRect(0, 0, 160, 100);
  });
  let aimX = 0;
  let aimY = 0;
  let before = env.scroll;
  let rush = 0;
  let comet = null;
  return (t, dt) => {
    ctx.drawImage(haze, 0, 0, env.w, env.h);
    const ease = 1 - Math.exp(-dt * 3);
    aimX += ((env.x > 0 ? env.x / env.w - 0.5 : 0) - aimX) * ease;
    aimY += ((env.y > 0 ? env.y / env.h - 0.5 : 0) - aimY) * ease;
    rush += (Math.min(Math.abs(env.scroll - before) / 40, 1.5) - rush) * ease;
    before = env.scroll;
    const cx = env.w * (0.5 - aimX * 0.25);
    const cy = env.h * (0.5 - aimY * 0.25);
    const size = Math.max(env.w, env.h) * 0.55;
    stars.forEach((s) => {
      s.z -= dt * (0.035 + rush * 0.5);
      if (s.z <= 0.03) {
        s.z = 1;
        s.x = rand(-1, 1);
        s.y = rand(-1, 1);
      }
      const x = cx + (s.x / s.z) * size;
      const y = cy + (s.y / s.z) * size;
      if (x < -20 || x > env.w + 20 || y < -20 || y > env.h + 20) return;
      const r = Math.min((1 - s.z) * 1.7 + 0.3, 2);
      ctx.globalAlpha = Math.min(1, (1 - s.z) * 1.6);
      ctx.fillStyle = s.hue > 0.85 ? '#ffd9a8' : s.hue > 0.6 ? '#a9b8ff' : '#ffffff';
      const tail = 1 + rush * 14 * (1 - s.z);
      ctx.fillRect(x, y, r, r * (rush > 0.05 ? tail : 1));
    });
    ctx.globalAlpha = 1;
    if (!comet && Math.random() < dt * 0.25) comet = { x: rand(0.2, 0.9) * env.w, y: rand(0, 0.4) * env.h, life: 0.9 };
    if (comet) {
      comet.life -= dt;
      comet.x -= 620 * dt;
      comet.y += 260 * dt;
      const g = ctx.createLinearGradient(comet.x, comet.y, comet.x + 150, comet.y - 63);
      g.addColorStop(0, `rgba(255, 255, 255, ${Math.max(0, comet.life)})`);
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(comet.x, comet.y);
      ctx.lineTo(comet.x + 150, comet.y - 63);
      ctx.stroke();
      if (comet.life <= 0) comet = null;
    }
  };
}

/** A plum branch that grows in, petals on the wind, and ink that spreads where the pointer rests. */
function ink(ctx, env) {
  const wood = document.createElement('canvas');
  const scale = Math.min(window.devicePixelRatio || 1, 1.5);
  wood.width = env.w * scale;
  wood.height = env.h * scale;
  const w = wood.getContext('2d');
  w.scale(scale, scale);
  w.lineCap = 'round';
  const unit = Math.min(env.w, env.h * 1.2);
  let tips = [{ x: env.w + 10, y: env.h * 0.1, a: Math.PI * 0.93, width: unit * 0.016, left: unit * 0.62 }];
  const blossom = (x, y) => {
    const r = rand(4, 8);
    const turn = rand(0, TAU);
    w.fillStyle = `rgba(214, 120, 130, ${rand(0.55, 0.85)})`;
    for (let i = 0; i < 5; i += 1) {
      w.beginPath();
      w.arc(x + Math.cos(turn + (i * TAU) / 5) * r * 0.8, y + Math.sin(turn + (i * TAU) / 5) * r * 0.8, r * 0.62, 0, TAU);
      w.fill();
    }
    w.fillStyle = '#8f2430';
    w.beginPath();
    w.arc(x, y, r * 0.25, 0, TAU);
    w.fill();
  };
  const grow = () => {
    const next = [];
    tips.forEach((p) => {
      const step = 5;
      const x = p.x + Math.cos(p.a) * step;
      const y = p.y + Math.sin(p.a) * step;
      w.strokeStyle = `rgba(36, 33, 30, ${rand(0.6, 0.85)})`;
      w.lineWidth = p.width * rand(0.8, 1.15);
      w.beginPath();
      w.moveTo(p.x, p.y);
      w.lineTo(x, y);
      w.stroke();
      if (p.width < unit * 0.006 && Math.random() < 0.085) blossom(x + rand(-6, 6), y + rand(-6, 6));
      const tip = { x, y, a: p.a + rand(-0.13, 0.13), width: Math.max(1, p.width * 0.988), left: p.left - step };
      if (tip.left > 0) next.push(tip);
      if (Math.random() < 0.036 && p.left > 40) {
        next.push({ ...tip, a: p.a + (Math.random() < 0.5 ? -1 : 1) * rand(0.45, 0.9), width: tip.width * 0.62, left: p.left * rand(0.35, 0.6) });
      }
    });
    tips = next.slice(0, 60);
  };
  if (env.isStill) while (tips.length) grow();
  const petals = many(env.w < 600 ? 14 : 28, () => ({ x: rand(0, env.w), y: rand(-env.h, env.h), s: rand(4, 9), p: rand(0, TAU), v: rand(22, 52) }));
  let blots = [];
  let wait = 0;
  return (t, dt) => {
    ctx.clearRect(0, 0, env.w, env.h);
    grow();
    wait -= dt;
    if (wait < 0 && env.x > 0) {
      wait = 0.55;
      const last = blots[blots.length - 1];
      if (!last || Math.hypot(last.x - env.x, last.y - env.y) > 60) blots.push({ x: env.x, y: env.y, age: 0, size: rand(26, 70) });
    }
    blots = blots.filter((b) => {
      b.age += dt;
      const part = b.age / 3.2;
      const r = b.size * (1 - (1 - Math.min(part, 1)) ** 3) + 1;
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r);
      const a = 0.16 * Math.max(0, 1 - part);
      g.addColorStop(0, `rgba(36, 33, 30, ${a * 0.7})`);
      g.addColorStop(0.82, `rgba(36, 33, 30, ${a})`);
      g.addColorStop(1, 'rgba(36, 33, 30, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, r, 0, TAU);
      ctx.fill();
      return part < 1;
    });
    ctx.globalAlpha = Math.max(0.16, 1 - env.scroll / (env.h * 0.9));
    ctx.drawImage(wood, 0, 0, env.w, env.h);
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = '#e09aa0';
    petals.forEach((p) => {
      p.y += p.v * dt;
      p.x -= (14 + Math.sin(t * 0.8 + p.p) * 26) * dt;
      if (p.y > env.h + 20 || p.x < -20) {
        p.y = rand(-60, -10);
        p.x = rand(env.w * 0.2, env.w * 1.15);
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.p + t * 0.7);
      ctx.scale(1, 0.35 + 0.4 * Math.abs(Math.sin(t * 1.3 + p.p)));
      ctx.beginPath();
      ctx.moveTo(0, -p.s);
      ctx.bezierCurveTo(p.s, -p.s * 0.6, p.s * 0.7, p.s * 0.7, 0, p.s);
      ctx.bezierCurveTo(-p.s * 0.7, p.s * 0.7, -p.s, -p.s * 0.6, 0, -p.s);
      ctx.fill();
      ctx.restore();
    });
    ctx.globalAlpha = 1;
  };
}

export const BACKDROPS = { terminal, blueprint, comic, arcade, desktop, scrapbook, synthwave, orbit, ink };
