import { useEffect, useRef, useState } from 'react';
import { STYLES, loadFonts } from '../styles/registry';
import { useStyle } from '../styles/StyleContext';
import './StylePicker.css';

function StylePicker() {
  const { style, changeStyle } = useStyle();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const toggleRef = useRef(null);
  const index = STYLES.indexOf(style);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [isOpen]);

  const pick = (id) => (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    changeStyle(id, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };
  const step = (by) => STYLES[(index + by + STYLES.length) % STYLES.length];

  return (
    <div className="style-picker" ref={rootRef}>
      {isOpen && (
        <div className="style-panel" id="style-panel" role="group" aria-label="Site styles">
          <p className="style-panel-title">
            Pick a look <span>{STYLES.length} styles</span>
          </p>
          <div className="style-grid">
            {STYLES.map((s, i) => (
              <button
                type="button"
                key={s.id}
                className="style-option"
                aria-pressed={s === style}
                onClick={pick(s.id)}
                onPointerEnter={() => loadFonts(s)}
                style={{ '--i': i, '--s0': s.swatch[0], '--s1': s.swatch[1], '--s2': s.swatch[2], '--s3': s.swatch[3] }}
              >
                <span className={`style-thumb style-thumb--${s.id}`} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="style-option-name">{s.name}</span>
                <span className="style-option-blurb">{s.blurb}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="style-bar">
        <button type="button" className="style-step" aria-label={`Previous style: ${step(-1).name}`} onClick={pick(step(-1).id)}>
          ‹
        </button>
        <button
          type="button"
          className="style-toggle"
          ref={toggleRef}
          aria-expanded={isOpen}
          aria-controls="style-panel"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="style-toggle-dot" style={{ background: `linear-gradient(135deg, ${style.swatch[2]}, ${style.swatch[3]})` }} />
          <span>
            <span className="style-toggle-label">Style: </span>
            {style.name}
          </span>
        </button>
        <button type="button" className="style-step" aria-label={`Next style: ${step(1).name}`} onClick={pick(step(1).id)}>
          ›
        </button>
      </div>
    </div>
  );
}

export default StylePicker;
