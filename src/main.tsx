import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter/wght.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import { heroIllustration, projectIllustration, projectThumbnail } from './illustration.ts';
import { projects } from './projects.ts';
import { contactLinks, githubProfile } from './contact.ts';
import { page, projectUrl, siteUrl } from './routing.ts';
import type { Project } from './types.ts';
import './styles.css';

const layerIndices = [0, 1, 2] as const;

type LayerIndex = typeof layerIndices[number];

function sourceUrl(project: Project) {
  const repo = `${githubProfile}/${project.slug}`;
  const source = project.sourcePath ?? (project.evidence === 'README' ? 'README.md' : '');
  if (!source) return repo;
  const path = source.split('/').map(encodeURIComponent).join('/');
  return `${repo}/blob/HEAD/${path}`;
}

function Illustration({ markup, className }: { markup: string; className?: string }) {
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup }} />;
}

function Header({ section }: { section: 'projects' | 'about' | '' }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href={siteUrl()} aria-label="Sanjay Rao home">
          <span className="brand-mark" aria-hidden="true">SR</span>
          <span>Sanjay Rao</span>
        </a>
        <nav aria-label="Main navigation">
          <a href={siteUrl('about/')} aria-current={section === 'about' ? 'page' : undefined}>About</a>
          <a href={siteUrl('#projects')} aria-current={section === 'projects' ? 'location' : undefined}>Projects</a>
        </nav>
      </div>
    </header>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-grid-card">
      <a href={projectUrl(project)}>
        <span className="repo-category">{project.category} <span aria-hidden="true">/</span> {project.stack}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <span className="card-action">Take it apart <span aria-hidden="true">↗</span></span>
      </a>
    </article>
  );
}

function Hero() {
  return (
    <section id="home" className="shell hero" aria-labelledby="intro-title" tabIndex={-1}>
      <div className="hero-copy">
        <h1 id="intro-title"><span>Sanjay</span><span>Rao</span></h1>
        <p className="hero-role">MCA student <span aria-hidden="true">·</span> Software developer</p>
        <a className="text-link" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
      </div>
      <div className="hero-art">
        <Illustration markup={heroIllustration()} />
      </div>
    </section>
  );
}

function Home() {
  const [lead, ...otherFeatured] = projects;
  const work = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.location.hash === '#projects') {
      work.current?.scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  return (
    <>
      <Hero />
      <section ref={work} className="shell work" id="projects" aria-labelledby="selected-title" tabIndex={-1}>
        <div className="section-heading"><h2 id="selected-title">Selected work</h2></div>
        {lead && (
          <div className="featured">
            <article className="project-card">
              <Illustration className="project-icon" markup={projectThumbnail(lead.kind)} />
              <div className="project-copy">
                <h3>{lead.title}</h3>
                <p>Relational database <span aria-hidden="true">·</span> {lead.stack}</p>
              </div>
              <a className="outline-button" href={projectUrl(lead)} aria-label={`Take apart ${lead.title}`}>
                Take it apart <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        )}
        <div className="project-grid selected-grid">
          {otherFeatured.map((project) => <ProjectCard project={project} key={project.slug} />)}
        </div>
        <a className="text-link more-work" href={githubProfile} target="_blank" rel="noreferrer">
          View more projects on GitHub <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}

function About() {
  return (
    <section className="shell detail about-page" aria-labelledby="about-title">
      <h1 id="about-title">About me</h1>
      <div className="about-copy">
        <p>I’m Sanjay Rao, an MCA student at MIT Manipal. I build web apps and backend APIs, and I’m interested in how AI and automation can make everyday software more useful.</p>
        <p>I like working through the whole problem, from what someone sees on screen to the application logic and data underneath it.</p>
        <a className="text-link" href={siteUrl('#projects')}>Explore projects <span aria-hidden="true">↘</span></a>
      </div>
    </section>
  );
}

const sampleOffers = [
  { name: 'Home 100', speed: '100 Mbps', price: '₹699 / month', areas: 'Fibre broadband' },
  { name: 'Home 300', speed: '300 Mbps', price: '₹999 / month', areas: 'Fibre broadband' },
  { name: 'Mobile 50', speed: '50 Mbps', price: '₹449 / month', areas: 'Cellular broadband' },
] as const;

type SampleOffer = (typeof sampleOffers)[number];

function SampleQuote({ offer, setOffer }: { offer: SampleOffer; setOffer: (offer: SampleOffer) => void }) {
  return (
    <div className="quote-demo">
      <div className="quote-options" role="group" aria-label="Choose an illustrative offer">
        {sampleOffers.map((option) => (
          <button type="button" aria-pressed={option === offer} onClick={() => setOffer(option)} key={option.name}>
            {option.name}
          </button>
        ))}
      </div>
      <dl className="quote-result" aria-live="polite" aria-atomic="true">
        <div><dt>Download speed</dt><dd>{offer.speed}</dd></div>
        <div><dt>Monthly price</dt><dd>{offer.price}</dd></div>
        <div><dt>Access type</dt><dd>{offer.areas}</dd></div>
      </dl>
    </div>
  );
}

function LayerNote({ project, active, offer, setOffer }: {
  project: Project;
  active: LayerIndex;
  offer: SampleOffer;
  setOffer: (offer: SampleOffer) => void;
}) {
  return (
    <aside className="layer-note" id="layer-detail">
      <h2>{project.layers[active].label}</h2>
      <div className="layer-note-copy" aria-live="polite" aria-atomic="true">
        <p key={active}>{project.layers[active].text}</p>
      </div>
      {project.kind === 'database' && active === 0 && <SampleQuote offer={offer} setOffer={setOffer} />}
      {project.kind === 'database' && active === 1 && (
        <div className="technical-snippet">
          <p>Ranking this sample by download speed per rupee</p>
          <pre><code>{offer.name} · {Number.parseInt(offer.speed, 10)} Mbps ÷ {offer.price.split(' / ')[0]}</code></pre>
        </div>
      )}
      {project.kind === 'database' && active === 2 && (
        <div className="technical-snippet">
          <p>Tables behind this offer</p>
          <pre><code>PLAN → SERVICE_OFFERING ← PROVIDER_AREA</code></pre>
        </div>
      )}
    </aside>
  );
}

function Cutaway({ project }: { project: Project }) {
  const [active, setActive] = useState<LayerIndex>(0);
  const [offer, setOffer] = useState<SampleOffer>(sampleOffers[0]);
  const controls = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="cutaway is-opening" data-layer-active={active} aria-label="Project layers">
        <div className="cutaway-art" aria-hidden="true">
          {layerIndices.map((index) => (
            <button
              className="layer-plane"
              key={index}
              type="button"
              tabIndex={-1}
              aria-pressed={active === index}
              aria-label={project.layers[index].label}
              onClick={() => {
                setActive(index);
                controls.current?.querySelectorAll('button')[index]?.focus({ preventScroll: true });
              }}
            >
              <Illustration markup={projectIllustration(project.kind, index)} />
            </button>
          ))}
        </div>
        <div className="layer-list" ref={controls} role="group" aria-label="Inspect a layer">
          {layerIndices.map((index) => (
            <button
              className="layer-select"
              type="button"
              key={index}
              aria-controls="layer-detail"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {project.layers[index].label}
            </button>
          ))}
        </div>
      </div>
      <LayerNote project={project} active={active} offer={offer} setOffer={setOffer} />
    </>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  const [mode, setMode] = useState<'overview' | 'cutaway'>('cutaway');
  const cutawayButton = useRef<HTMLButtonElement>(null);

  function openCutaway() {
    setMode('cutaway');
    cutawayButton.current?.focus();
  }
  return (
    <article className="shell detail" id="project-detail" tabIndex={-1} aria-labelledby="project-title">
      <a href={siteUrl('#projects')} className="back-link"><span aria-hidden="true">←</span> Projects</a>
      <h1 id="project-title">{project.title}</h1>
      <p className="detail-description">{project.summary}</p>
      <div className="detail-tabs" role="group" aria-label="Project view">
        <button type="button" aria-pressed={mode === 'overview'} aria-controls="detail-panel" onClick={() => setMode('overview')}>
          Overview
        </button>
        <button ref={cutawayButton} type="button" aria-pressed={mode === 'cutaway'} aria-controls="detail-panel" onClick={() => setMode('cutaway')}>
          Take it apart
        </button>
      </div>
      <div className="detail-panel" id="detail-panel">
        {mode === 'cutaway' ? <Cutaway project={project} /> : (
          <section className="overview">
            <h2>Project overview</h2>
            <p>{project.layers[0].text}</p>
            <p>{project.layers[1].text}</p>
            <button className="outline-button overview-action" type="button" onClick={openCutaway}>
              Explore the layers <span aria-hidden="true">↗</span>
            </button>
          </section>
        )}
      </div>
      <div className="detail-meta">
        <p><strong>Built with</strong> {project.stack}</p>
        <p><a href={sourceUrl(project)} target="_blank" rel="noreferrer">
          {project.evidence === 'README' && (!project.sourcePath || /(?:^|\/)readme\./i.test(project.sourcePath)) ? 'Project README' : 'Browse source'} <span aria-hidden="true">↗</span>
        </a></p>
        <p><a href={`${githubProfile}/${project.slug}`} target="_blank" rel="noreferrer">GitHub repository <span aria-hidden="true">↗</span></a></p>
      </div>
    </article>
  );
}

function skipToMain(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const main = document.getElementById('main');
  main?.focus({ preventScroll: true });
  main?.scrollIntoView({ block: 'start' });
}

function backToTop(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  document.querySelector<HTMLAnchorElement>('.brand')?.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <nav className="contact" aria-label="Find me online">
          {contactLinks.map(({ label, href }) => href.startsWith('mailto:') ? (
            <a key={label} href={href}>{label} <span aria-hidden="true">↗</span></a>
          ) : (
            <a key={label} href={href} target="_blank" rel="noreferrer">
              {label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
        <a href="#" className="back-top" onClick={backToTop}>Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}

function App() {
  const project = projects.find(({ route }) => route === page);
  const section = project ? 'projects' : page === 'about' ? 'about' : '';
  return (
    <>
      <a className="skip-link" href="#main" onClick={skipToMain}>Skip to content</a>
      <Header section={section} />
      <main id="main" tabIndex={-1}>
        {project ? <ProjectDetail project={project} /> : page === 'about' ? <About /> : <Home />}
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
