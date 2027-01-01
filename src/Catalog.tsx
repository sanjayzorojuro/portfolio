import { PageTitle } from './Scenes';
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
      <PageTitle title="Projects" scene="projects"/>
      <Filters {...filter} />
      <div id="catalog-results" key={filter.active} className="catalog-list">
        {visible.map(project => {
          const demo = liveSites[project.route];
          return (
            <article key={project.route} className="catalog-project" data-kind={project.kind} data-reveal>
              <div className="catalog-symbol" aria-hidden="true">
                <Miniature icon={project.kind}/>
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
                <a className="btn" href={githubProfile + '/' + project.slug} aria-label={project.title + ' on GitHub'}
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

export function Skills() {
  const filter = useCategory(skillFilters);
  const visible = skills.filter(group => filter.active === skillFilters[0] || group.name === filter.active);
  return (
    <main className="wrap catalog">
      <PageTitle title="Skills" scene="skills"/>
      <Filters {...filter} />
      <div id="catalog-results" className="catalog-list" key={filter.active}>
        {visible.map(group => (
          <section className="catalog-group" key={group.name} data-reveal>
            <h2>{group.name}</h2>
            <ul>
              {group.items.map(([name, icon]) => (
                <li key={icon}><Miniature icon={icon} />{name}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

// Each tiny scene has an ink outline, a solid colour plane and one moving detail.
const blue = '#4b71ef', gold = '#ffcb59', red = '#ff7451', mint = '#70d8b9';
const white = '#fffdf4', ink = '#15223b', lilac = '#bea6ff';
const art: Record<string, React.ReactNode> = {
  java: <>
    <ellipse cx="32" cy="49" rx="23" ry="5" fill={blue}/>
    <path d="M42 27H49C60 27 56 42 43 40" strokeWidth="4"/>
    <path d="M13 24H46L43 44Q29 55 17 44Z" fill={white}/>
    <ellipse cx="29.5" cy="24" rx="16.5" ry="4" fill={gold}/>
    <path className="mini-steam" d="M25 18C18 13 35 11 27 5M34 17Q29 14 36 10" stroke={red} strokeWidth="3"/>
  </>,
  cplusplus: <>
    <rect x="13" y="13" width="38" height="38" rx="5" fill={blue}/>
    <path d="M19 6V13M32 6V13M45 6V13M19 51V58M32 51V58M45 51V58M6 20H13M6 32H13M6 44H13M51 20H58M51 32H58M51 44H58"/>
    <path className="mini-pulse" stroke={white} strokeWidth="3" d="M19 32H29M24 27V37M35 32H45M40 27V37"/>
  </>,
  python: <>
    <path d="M10 47H43Q53 47 53 38T43 29H24Q16 29 16 21T24 13H38" strokeWidth="13"/>
    <path d="M10 47H43Q53 47 53 38T43 29H24Q16 29 16 21T24 13H38" stroke={gold} strokeWidth="9"/>
    <rect x="32" y="6" width="19" height="15" rx="7" fill={mint}/><circle cx="44" cy="12" r="1.5"/>
    <path className="mini-run" d="M51 15H55L58 12M55 15L58 18" stroke={red}/>
  </>,
  php: <>
    <rect x="7" y="11" width="50" height="42" rx="6" fill={lilac}/>
    <path d="M7 21H57M13 16h1M19 16h1M25 16h1"/>
    <text x="32" y="41" textAnchor="middle" fill={ink} stroke="none" fontSize="18" fontWeight="900" fontStyle="italic">php</text>
    <path className="mini-pulse" d="M16 46H48" stroke={white} strokeWidth="3"/>
  </>,
  html5: <>
    <path fill={white} d="M11 6H39L53 20V57H11Z"/><path d="M39 6V20H53" fill={red}/>
    <path className="mini-drift" d="M23 29L16 36L23 43M41 29L48 36L41 43M35 26L29 47" strokeWidth="3" stroke={blue}/>
  </>,
  css3: <>
    {[13,6,0].map((y,i)=><path key={y} transform={'translate(0 '+y+')'} className={i===2?'mini-drift':''}
      fill={[ink,blue,'#a8e4ff'][i]} d="M7 25L32 11L57 25L32 39Z"/>)}
    <path className="mini-drift" d="M25 21L39 21L32 25L36 28L29 31L25 29"/>
  </>,
  bootstrap: <>
    <rect x="6" y="10" width="52" height="44" rx="4" fill={white}/>
    <path d="M11 15H53V25H11Z" fill={lilac}/><path d="M11 30H22V49H11ZM27 30H38V49H27Z" fill={gold}/><path className="mini-drift" d="M43 30H53V49H43Z" fill={blue}/>
  </>,
  javascript: <>
    <path fill={gold} d="M17 24A16 16 0 1 1 47 24L39 40H25Z"/><path d="M25 45H39M27 51H37M31 56H33M32 40V29L27 23M32 29L37 23"/>
    <path className="mini-pulse" d="M6 10L11 13M4 24H10M53 13L58 10M54 24H60" stroke={red} strokeWidth="3"/>
  </>,
  sql: <>
    <path fill={white} d="M10 10H54V54H10Z"/>
    <path fill={blue} d="M10 10H54V22H10Z"/>
    <path className="mini-row" fill={mint} stroke="none" d="M11 23H53V32H11Z"/>
    <path d="M10 33H54M10 44H54M23 22V54M39 22V54M15 16H25" />
  </>,
  mongodb: <>
    {[0,8,16].map(i=><g key={i} transform={'translate('+i+' '+(16-i/2)+')'}><rect x="6" y="0" width="34" height="38" rx="4" fill={i===16?mint:white}/></g>)}
    <path className="mini-pulse" d="M35 18Q31 18 32 25L29 27L32 30Q31 37 35 37M43 18Q47 18 46 25L49 27L46 30Q47 37 43 37"/>
  </>,
  nodejs: <>
    <circle cx="32" cy="32" r="21" fill={mint}/><circle cx="32" cy="32" r="9" fill={white}/>
    <g className="mini-pulse" fill={gold}><circle cx="32" cy="11" r="6"/><circle cx="14" cy="43" r="6"/><circle cx="50" cy="43" r="6"/></g>
  </>,
  express: <>
    <path d="M6 18H28M8 24H22M8 42H22M13 48H31" stroke={blue} strokeWidth="3"/>
    <path className="mini-run" fill={gold} d="M12 28H37V18L55 32L37 46V36H12Z"/>
  </>,
  flask: <>
    <path fill={white} d="M24 9H40V13H38V25L53 48Q56 55 48 55H16Q8 55 11 48L26 25V13H24Z"/>
    <path fill={mint} d="M22 37Q27 32 42 37L50 50H14Z"/>
    <g className="mini-steam" fill={white}><circle cx="30" cy="40" r="3"/><circle cx="36" cy="31" r="2"/></g>
  </>,
  mysql: <>
    <path fill="#8addfa" d="M8 36Q20 13 33 17L41 11L40 20Q50 23 57 38L43 32Q30 31 21 42L12 53L13 44L6 43Z"/>
    <circle cx="42" cy="25" r="1.5" fill={ink}/>
    <path className="mini-run" d="M24 47Q29 42 35 47T47 47M30 53H40" stroke={blue}/>
  </>,
  numpy: <>
    <path fill="#aadfff" d="M7 19L32 6L57 19V45L32 58L7 45Z"/>
    <path fill={blue} d="M32 32L57 19V45L32 58Z"/>
    <path d="M7 19L32 32M7 32L32 45L57 32M19 51V25L44 12M45 51V25L20 12"/>
    <path className="mini-drift" fill={white} d="M32 19L45 12L57 19L45 26Z"/>
  </>,
  pandas: <>
    <path d="M7 9V54H57"/><path d="M13 48V33H23V48Z" fill={blue}/><path d="M29 48V24H39V48Z" fill={mint}/><path d="M45 48V14H55V48Z" fill={gold}/><path className="mini-drift" d="M13 23L31 14L36 17L50 6" stroke={red} strokeWidth="3"/>
  </>,
  mediapipe: <>
    <path d="M12 17L31 9L52 17L46 44L32 55L17 44ZM12 17L32 36L52 17M17 44L32 36L46 44M31 9L32 36"/>
    {[[12,17],[31,9],[52,17],[46,44],[32,55],[17,44],[32,36]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} fill={mint} r="3.5"/>)}
    <path className="mini-row" d="M6 21H58" stroke={red} strokeWidth="3"/>
  </>,
  git: <>
    <path d="M17 10V54M17 43Q17 33 33 33T47 15" strokeWidth="4"/><circle cx="17" cy="10" r="6" fill={blue}/><circle cx="17" cy="53" r="6" fill={mint}/><circle className="mini-pulse" cx="47" cy="14" r="7" fill={red}/>
  </>,
  github: <>
    <path d="M7 48V11H26L33 19H57V48Z" fill={gold}/><path d="M7 51L12 25H59L54 51Z" fill={lilac}/><path className="mini-drift" d="M23 38L29 44L44 32" strokeWidth="4"/>
  </>,
  vercel: <>
    <path d="M10 45Q0 32 15 26Q17 10 35 15Q44 15 48 26Q64 29 55 45Z" fill={white}/><path className="mini-drift" fill={blue} d="M26 55V35H18L32 21L46 35H38V55Z"/>
  </>,
  game: <>
    <path fill={white} d="M4 38L28 26L60 40L36 54L4 44Z"/>
    <path fill={mint} d="M4 38L28 26L60 40L36 49Z"/>
    <path fill={ink} d="M12 33V18L24 11L36 17V34L31 36V25L24 21L19 24V36Z"/>
    <path fill={white} d="M12 18L24 11L36 17L24 23Z"/>
    <path className="mini-drift" fill={gold} d="M43 10L52 20L43 31L35 20ZM35 20H52M43 10V31"/>
    <path d="M24 37L31 40L26 43M42 40H46"/>
  </>,
  vision: <>
    <path d="M6 18V8H16M48 8H58V18M58 45V55H48M16 55H6V45"/>
    <path fill={gold} d="M12 39Q12 17 32 17T52 39L56 41V45H8V41Z"/>
    <path fill={white} d="M28 32L26 15H38L36 32ZM8 41H56"/>
    <path d="M19 27L21 34M45 27L43 34"/>
    <path className="mini-row" d="M5 21H59" stroke={red} strokeWidth="2.5"/>
  </>,
  web: <>
    <path fill={blue} d="M6 28L32 7L58 28V53H6Z"/>
    <g className="mini-drift">
      <path fill={white} d="M14 16H50V44H14Z"/>
      <path d="M20 22H32M20 27H40M20 32H35"/>
    </g>
    <path fill={white} d="M6 28L32 42L58 28V53H6Z"/>
    <path d="M6 53L26 39M58 53L38 39"/>
    <circle fill={red} cx="32" cy="41" r="5"/>
  </>,
  chat: <>
    <path fill={lilac} d="M21 24H58V50H51V58L40 50H21Z"/>
    <path fill={white} d="M6 9H48V37H24L13 46V37H6Z"/>
    <path className="mini-sheen" d="M12 25H19L24 16L30 30L34 23H42" stroke={blue} strokeWidth="3"/>
  </>,
  database: <>
    <path fill={white} d="M12 15V47A20 8 0 0 0 52 47V15Z"/>
    <path fill={blue} d="M12 25A20 8 0 0 0 52 25V36A20 8 0 0 1 12 36Z"/>
    <ellipse cx="32" cy="15" rx="20" ry="8" fill={mint}/>
    <path className="mini-pulse" d="M20 24H22M20 36H22M20 47H22" strokeWidth="3.2" stroke={red}/>
  </>,
};

function Miniature({icon}: {icon: string}) {
  return <svg className="catalog-art" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke={ink}
    strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="32" cy="58" rx="23" ry="3" stroke="none" fill={ink} opacity=".13"/>
    {art[icon]}
  </svg>;
}
