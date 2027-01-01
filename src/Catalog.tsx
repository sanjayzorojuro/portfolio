import { useEffect, useState } from 'react';
import { projects } from './projects.ts';
import { projectUrl } from './routing.ts';
import { githubProfile } from './contact.ts';
import './catalog.css';

export const liveSites: Record<string, string> = {
  sitespark: 'https://sitespark-swart.vercel.app/',
  chronicle: 'https://chronicle-timecapsule.vercel.app/',
};

const categories = ['All developments', 'AI', 'Gaming', 'Web', 'Database'];
const projectTypes: Record<string, string[]> = {
  game: ['Gaming'],
  vision: ['AI', 'Web'],
  web: ['Web'],
  chat: ['AI', 'Web'],
  database: ['Database'],
};

const symbols: Record<string, string> = {
  game: 'M4 7Q2 9 2 18Q3 21 6 18L9 15H15L18 18Q21 21 22 18Q22 9 20 7Q19 5 16 5H8Q5 5 4 7ZM6 10H10M8 8V12M15 11H15.3M18 9H18.3',
  vision: 'M3 8V3H8M16 3H21V8M21 16V21H16M8 21H3V16M4 12Q12 2 20 12Q12 22 4 12ZM14 12A2 2 0 1 1 10 12A2 2 0 1 1 14 12Z',
  web: 'M2 5H22V19H2ZM2 5L12 13L22 5M2 19L9 11M22 19L15 11',
  chat: 'M8 18L3 22V6Q3 3 6 3H18Q21 3 21 6V15Q21 18 18 18ZM7 11H9L11 7L13 14L15 10H17',
  database: 'M4 6A8 3 0 1 0 20 6A8 3 0 1 0 4 6M4 6V18A8 3 0 1 0 20 18V6M4 12A8 3 0 1 0 20 12',
};

const skills = [
  { name: 'Languages', items: [['Java','java'], ['C++','cplusplus'], ['Python','python'], ['PHP','php']] },
  { name: 'Frontend', items: [['HTML','html5'], ['CSS','css3'], ['Bootstrap','bootstrap'], ['JavaScript','javascript']] },
  { name: 'Backend & databases', items: [['SQL','sql'], ['MongoDB','mongodb'], ['Node.js','nodejs'], ['Express','express'], ['Flask','flask'], ['MySQL','mysql']] },
  { name: 'AI & data', items: [['NumPy','numpy'], ['Pandas','pandas'], ['MediaPipe','mediapipe']] },
  { name: 'Tools & deployment', items: [['Git','git'], ['GitHub','github'], ['Vercel','vercel']] },
] as const;
const skillFilters = ['All skills', ...skills.map(group => group.name)];

function useCategory(options: string[]) {
  function current() {
    const value = new URLSearchParams(window.location.search).get('category');
    return options.find(option => option.toLowerCase() === value?.toLowerCase()) ?? options[0]!;
  }
  const [active, setActive] = useState(current);
  useEffect(() => {
    const sync = () => setActive(current());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [options]);

  function select(option: string) {
    if (option === active) return;
    const url = new URL(window.location.href);
    if (option === options[0]) url.searchParams.delete('category');
    else url.searchParams.set('category', option);
    window.history.pushState(null, '', url);
    setActive(option);
  }
  return { active, options, select };
}

function Filters({ active, options, select }: ReturnType<typeof useCategory>) {
  return (
    <div className="catalog-filters" role="group" aria-label="Filter by category">
      {options.map(option => (
        <button className="btn" key={option} type="button" aria-pressed={active === option}
          aria-controls="catalog-results" onClick={() => select(option)}>
          {option === 'AI' ? 'AI & ML' : option}
        </button>
      ))}
    </div>
  );
}

export function Projects() {
  const filter = useCategory(categories);
  const visible = projects.filter(({kind}) => {
    const types = projectTypes[kind];
    return types && (filter.active === categories[0] || types.includes(filter.active));
  });

  return (
    <main className="wrap catalog">
      <h1>Projects</h1>
      <Filters {...filter} />
      <div id="catalog-results" key={filter.active} className="catalog-list">
        {visible.map(project => {
          const demo = liveSites[project.route];
          return (
            <article key={project.route} className="catalog-project" data-kind={project.kind} data-reveal>
              <div className="catalog-symbol" aria-hidden="true">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={symbols[project.kind]} />
                </svg>
              </div>
              <div className="catalog-description">
                <h2><a href={projectUrl(project)}>{project.title}</a></h2>
                <p>{project.summary}</p>
                <div className="catalog-stack">{project.stack}</div>
              </div>
              <div className="catalog-actions">
                <a className="btn" href={projectUrl(project)} aria-label={'Explore ' + project.title}>Explore →</a>
                {demo && <a className="btn catalog-live" href={demo} aria-label={'Launch ' + project.title}
                  target="_blank" rel="noreferrer">Live site ↗</a>}
                <a href={githubProfile + '/' + project.slug} aria-label={project.title + ' on GitHub'}
                  target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </article>
          );
        })}
      </div>
      <a className="btn primary catalog-more" href={githubProfile + '?tab=repositories'}
        target="_blank" rel="noreferrer">More projects on GitHub ↗</a>
    </main>
  );
}

function SkillLogo({ name, icon }: { name: string; icon: string }) {
  const [failed, setFailed] = useState(false);
  const source = icon === 'mediapipe'
    ? 'https://cdn.jsdelivr.net/npm/simple-icons@15.0.0/icons/mediapipe.svg'
    : 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/' + icon + '/' + icon + '-original.svg';
  return (
    <span className="catalog-logo" aria-hidden="true">
      {icon === 'sql'
        ? <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#2350b7"
            strokeWidth="1.6"><path d={symbols.database} /></svg>
        : failed ? name.slice(0, 2) : <img alt="" width="30" height="30" src={source}
            referrerPolicy="no-referrer" onError={() => setFailed(true)} />}
    </span>
  );
}

export function Skills() {
  const filter = useCategory(skillFilters);
  const visible = skills.filter(group => filter.active === skillFilters[0] || group.name === filter.active);
  return (
    <main className="wrap catalog">
      <h1>Skills</h1>
      <Filters {...filter} />
      <div id="catalog-results" className="catalog-list" key={filter.active}>
        {visible.map(group => (
          <section className="catalog-group" key={group.name} data-reveal>
            <h2>{group.name}</h2>
            <ul>
              {group.items.map(([name, icon]) => (
                <li key={icon}><SkillLogo name={name} icon={icon} />{name}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
