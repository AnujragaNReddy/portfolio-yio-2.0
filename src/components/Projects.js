import { useEffect, useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { projects } from '../data/portfolioData';
import { useStyle } from '../styles/StyleContext';
import './Projects.css';

const handleTilt = (e) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const rotateX = ((y / rect.height - 0.5) * -12).toFixed(2);
  const rotateY = ((x / rect.width - 0.5) * 12).toFixed(2);
  card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
};

const resetTilt = (e) => {
  e.currentTarget.style.transform = '';
};

function ProjectCard({ project, index }) {
  const [ref, isVisible] = useScrollReveal(0.1);
  const [isSettled, setIsSettled] = useState(false);

  // The stagger is only for the entrance: afterwards, hover effects must answer at once.
  useEffect(() => {
    if (!isVisible) return undefined;
    const timer = setTimeout(() => setIsSettled(true), 1400);
    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <div
      ref={ref}
      data-title={project.title}
      data-number={String(index + 1).padStart(2, '0')}
      onMouseMove={handleTilt}
      onMouseLeave={resetTilt}
      className={`project-card reveal ${isVisible ? 'reveal--visible' : ''}`}
      style={{ '--i': index, transitionDelay: isSettled ? undefined : `${(index % 4) * 90}ms` }}
    >
      <div
        className="project-thumb"
        style={{ background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})` }}
      >
        <span role="img" aria-hidden="true">
          {project.emoji}
        </span>
      </div>
      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span className="project-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="project-links">
        {project.demoLink && (
          <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="project-link">
            Live Demo →
          </a>
        )}
        {project.repoLink && (
          <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="project-link project-link--ghost">
            GitHub ↗
          </a>
        )}
        {project.note && <span className="project-note">{project.note}</span>}
      </div>
    </div>
  );
}

function Projects() {
  const { copy } = useStyle();

  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <p className="section-eyebrow">{copy.projects}</p>
        <h2 className="section-title">Projects I&apos;m proud of</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
