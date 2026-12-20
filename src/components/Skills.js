import useScrollReveal from '../hooks/useScrollReveal';
import { skills } from '../data/portfolioData';
import { useStyle } from '../styles/StyleContext';
import './Skills.css';

/** One row of skills, twice over: the second copy makes the marquee seamless, and styles without a marquee hide it. */
function SkillRow({ items, side }) {
  return (
    <div className={`marquee-row marquee-row--${side}`} style={{ '--n': items.length }}>
      <div className="marquee-track">
        {[...items, ...items].map((skill, index) => {
          const isCopy = index >= items.length;
          return (
            <span
              className={`skill-pill ${side === 'right' ? 'skill-pill--alt' : ''} ${isCopy ? 'skill-pill--copy' : ''}`}
              key={`${skill}-${index}`}
              aria-hidden={isCopy || undefined}
              style={{ '--i': index % items.length }}
            >
              {skill}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function Skills() {
  const { copy } = useStyle();
  const [ref, isVisible] = useScrollReveal();
  const half = Math.ceil(skills.length / 2);

  return (
    <section id="skills" className="skills">
      <div className="skills-inner">
        <p className="section-eyebrow">{copy.skills}</p>
        <h2 className="section-title">Skills &amp; Tools</h2>
      </div>

      <div className={`skills-marquee reveal ${isVisible ? 'reveal--visible' : ''}`} ref={ref}>
        <SkillRow items={skills.slice(0, half)} side="left" />
        <SkillRow items={skills.slice(half)} side="right" />
      </div>
    </section>
  );
}

export default Skills;
