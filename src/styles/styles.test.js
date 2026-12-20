import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../App';
import { profile, projects, skills } from '../data/portfolioData';
import { STYLES } from './registry';

beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = () => {};
});

test.each(STYLES.map((s) => [s.name, s]))('%s shows every project, skill and link, and is remembered', async (name, style) => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /^style:/i }));
  fireEvent.click(within(screen.getByRole('group', { name: 'Site styles' })).getByRole('button', { name: new RegExp(`^${name}`) }));
  await waitFor(() => expect(document.documentElement.dataset.style).toBe(style.id));

  expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument();
  projects.forEach((p) => expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument());
  skills.forEach((s) => expect(screen.getAllByText(s).length).toBeGreaterThan(0));
  const links = [...container.querySelectorAll('.project-link')].map((a) => a.getAttribute('href'));
  expect(links).toEqual(projects.flatMap((p) => [p.demoLink, p.repoLink].filter(Boolean)));
  if (style !== STYLES[0]) expect(window.localStorage.getItem('portfolio.style')).toBe(style.id);
});
