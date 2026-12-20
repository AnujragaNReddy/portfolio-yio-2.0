import { profile } from '../data/portfolioData';
import useMagnetic from '../hooks/useMagnetic';
import useTypewriter from '../hooks/useTypewriter';
import { useStyle } from '../styles/StyleContext';
import HeroArt from './HeroArt';
import './Hero.css';

/** Each letter is its own span so a style can animate them one by one; screen readers get the plain name. */
function HeroName() {
  let n = -1;
  return (
    <h1 className="hero-name" aria-label={profile.name}>
      {profile.name.split(' ').map((word) => (
        <span className="hero-word" aria-hidden="true" key={word}>
          {[...word].map((letter) => {
            n += 1;
            return (
              <span className="hero-letter" style={{ '--i': n }} key={n}>
                {letter}
              </span>
            );
          })}{' '}
        </span>
      ))}
    </h1>
  );
}

function Hero() {
  const { style, copy } = useStyle();
  const roleText = useTypewriter(profile.roles ?? [profile.role]);
  const primaryRef = useMagnetic();
  const ghostRef = useMagnetic();

  return (
    <section id="hero" className="hero">
      <div className="hero-blob hero-blob--one" />
      <div className="hero-blob hero-blob--two" />
      <div className="hero-blob hero-blob--three" />
      <HeroArt styleId={style.id} />

      <div className="hero-content">
        <p className="hero-eyebrow">{copy.hi}</p>
        <HeroName />
        <p className="hero-role">
          {roleText}
          <span className="hero-role-cursor" aria-hidden="true" />
        </p>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn--primary" ref={primaryRef}>
            View Projects
          </a>
          <a href="#contact" className="btn btn--ghost" ref={ghostRef}>
            Get In Touch
          </a>
        </div>
      </div>

      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to About section">
        <span />
      </a>
    </section>
  );
}

export default Hero;
