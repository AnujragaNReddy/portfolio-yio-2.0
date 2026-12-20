import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { DEFAULT_COPY, STYLES, dressPage, findStyle, initialStyle, loadFonts, rememberStyle } from './registry';

const StyleContext = createContext({ style: STYLES[0], copy: DEFAULT_COPY, changeStyle: () => {} });
export const useStyle = () => useContext(StyleContext);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Styles lay sections out differently, so remember which section is on screen and return to the same spot in it. */
function holdPlace() {
  if (window.scrollY < 80) return () => window.scrollTo({ top: 0, behavior: 'instant' });
  const middle = window.innerHeight / 2;
  const section = [...document.querySelectorAll('main > section')].find((s) => s.getBoundingClientRect().bottom > middle);
  if (!section) return () => {};
  const { top, height } = section.getBoundingClientRect();
  const { id } = section;
  const part = (middle - top) / height;
  return () => {
    const box = document.getElementById(id)?.getBoundingClientRect();
    if (box) window.scrollTo({ top: window.scrollY + box.top + part * box.height - middle, behavior: 'instant' });
  };
}

export function StyleProvider({ children }) {
  const [style, setStyle] = useState(() => {
    const first = initialStyle();
    dressPage(first);
    return first;
  });
  const latest = useRef(style.id);

  useEffect(() => {
    loadFonts(style);
  }, [style]);

  /** Switches look: the new page opens as a growing circle from `origin` (the click), where the browser supports it. */
  const changeStyle = useCallback(async (id, origin) => {
    const next = findStyle(id);
    if (!next || latest.current === id) return;
    latest.current = id;
    await Promise.race([loadFonts(next), new Promise((r) => setTimeout(r, 900))]);
    if (latest.current !== id) return; // another style was picked while the fonts loaded

    const swap = () => {
      const restore = holdPlace();
      dressPage(next);
      flushSync(() => setStyle(next));
      restore();
      rememberStyle(id);
    };
    if (!document.startViewTransition || reducedMotion()) {
      swap();
      return;
    }
    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(swap);
    try {
      await transition.ready;
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 850, easing: 'cubic-bezier(0.65, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    } catch {
      // the browser skipped the animation (for example a second switch started); the page has still changed
    }
  }, []);

  const value = { style, copy: { ...DEFAULT_COPY, ...style.copy }, changeStyle };
  return <StyleContext.Provider value={value}>{children}</StyleContext.Provider>;
}
