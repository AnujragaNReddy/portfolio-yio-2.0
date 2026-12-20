import { useEffect, useRef, useState } from 'react';

/**
 * Turns true once the element has scrolled into view, and stays true.
 * It measures position rather than using IntersectionObserver, because several styles start with the element fully
 * clipped by clip-path, and the observer counts a clipped element as never on screen.
 */
function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) return undefined;

    const check = () => {
      const { top, left, height } = node.getBoundingClientRect();
      if (top + height * threshold < window.innerHeight && left < window.innerWidth) setIsVisible(true);
    };
    check();
    // capture: also hears sideways scrolling inside the project carousel
    const options = { capture: true, passive: true };
    window.addEventListener('scroll', check, options);
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check, options);
      window.removeEventListener('resize', check);
    };
  }, [threshold, isVisible]);

  return [ref, isVisible];
}

export default useScrollReveal;
