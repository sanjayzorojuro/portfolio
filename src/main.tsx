import { Arrow } from './Arrow.tsx';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter/wght.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import { projectIllustration } from './illustration.ts';
import { projects } from './projects.ts';
import { contactLinks, githubProfile } from './contact.ts';
import { page, siteUrl } from './routing.ts';
import type { Project } from './types.ts';
import '@fontsource-variable/space-grotesk/wght.css';
import './styles.css';
import './layout.css';
import Castle from './Castle';
import { Skills, Projects, liveSites } from './Catalog';
import { About, Achievements, Contact } from './Profile.tsx';
import { Motion } from './Motion.tsx';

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
  const [mode, setMode] = useState<'overview' | 'cutaway'>('overview');
  const cutawayButton = useRef<HTMLButtonElement>(null);

  function openCutaway() {
    setMode('cutaway');
    cutawayButton.current?.focus();
  }
  return (
    <article className="shell detail" id="project-detail" tabIndex={-1} aria-labelledby="project-title">
      <a href={siteUrl('projects/')} className="btn back-link"><Arrow direction="left" /> Projects</a>
      <h1 id="project-title">{project.title}</h1>
      <p className="detail-description">{project.summary}</p>
      <div className="detail-tabs" role="group" aria-label="Project view">
        <button className="btn" type="button" aria-pressed={mode === 'overview'} aria-controls="detail-panel" onClick={() => setMode('overview')}>
          Overview
        </button>
        <button className="btn" ref={cutawayButton} type="button" aria-pressed={mode === 'cutaway'} aria-controls="detail-panel" onClick={() => setMode('cutaway')}>
          Take it apart
        </button>
      </div>
      <div className="detail-panel" id="detail-panel">
        {mode === 'cutaway' ? <Cutaway project={project} /> : (
          <section className="overview">
            {project.layers.map((layer,index) => (
              <div className="story-row" data-reveal key={layer.label}>
                <div className="layer-thumb" aria-hidden="true"><Illustration markup={projectIllustration(project.kind,index)} /></div>
                <div><span className="eyebrow">0{index+1}</span><h2>{layer.label}</h2></div>
                <p>{layer.text}</p>
              </div>
            ))}
            <button className="btn primary overview-action" type="button" onClick={openCutaway}>
              Explore the layers <Arrow direction="outward" />
            </button>
          </section>
        )}
      </div>
      <div className="detail-meta">
        <p><strong>Built with</strong> {project.stack}</p>
        {liveSites[project.route] && <a className="btn primary" href={liveSites[project.route]} target="_blank" rel="noreferrer">Live site <Arrow/></a>}
        <p><a className="btn" href={sourceUrl(project)} target="_blank" rel="noreferrer">
          {project.evidence === 'README' && (!project.sourcePath || /(?:^|\/)readme\./i.test(project.sourcePath)) ? 'Project README' : 'Browse source'} <Arrow direction="outward" />
        </a></p>
        <p><a className="btn" href={`${githubProfile}/${project.slug}`} target="_blank" rel="noreferrer">GitHub repository <Arrow direction="outward" /></a></p>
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

const links = [
  ['Home',''], ['About','about/'], ['Projects','projects/'], ['Skills','skills/'],
  ['More','achievements/'], ['Let’s Connect','contact/']
] as const;
const destinations = [...links, ['Achievements','achievements/'] as const, ...projects.filter(p=>p.route!=='kittu-weather').map(p=>[p.title,'projects/'+p.route+'/'] as const)];

function Header() {
  const [dark,setDark] = useState(document.documentElement.dataset.theme==='dark');
  const [menu,setMenu] = useState(false);
  const [query,setQuery] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const results = destinations.filter(([label])=>label.toLowerCase().includes(query.toLowerCase().trim()));
  function openSearch() {
    setQuery('');
    dialog.current?.showModal();
    dialog.current?.querySelector('input')?.focus();
  }
  useEffect(()=>{
    function onKey(e:KeyboardEvent){
      if(e.key==='Escape')setMenu(false);
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault();
        if(!document.querySelector('dialog[open]'))openSearch();
      }
    }
    document.addEventListener('keydown',onKey);
    return ()=>document.removeEventListener('keydown',onKey);
  },[]);
  function changeTheme(){
    const value=dark?'light':'dark';
    document.documentElement.dataset.theme=value;
    setDark(!dark);
    try{localStorage.setItem('theme',value)}catch{}
  }
  const current=projects.some(p=>p.route===page)?'projects':page;
  return <header className="mast"><div className="wrap bar">
    <a className="brand" href={siteUrl()}><b>SR</b> Sanjay Rao</a>
    <nav className={menu?'expanded':''} aria-label="Main">{links.map(([label,path])=>
      <a key={label} aria-current={current===(path.slice(0,-1)||'home')?'page':undefined} href={siteUrl(path)}>{label}</a>)}</nav>
    <div className="tools">
      <button type="button" aria-label="Search pages and projects" onClick={openSearch}><svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="7.5" cy="7.5" r="5.5"/><path d="m12 12 4 4"/></svg><span>Ctrl K</span></button>
      <button type="button" aria-label={dark?'Switch to day mode':'Switch to night mode'} onClick={changeTheme}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">{dark?<><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></>:<path d="M21 14A9.4 9.4 0 0 1 10 3a9.4 9.4 0 1 0 11 11Z"/>}</svg>
      </button>
      <button className="toggle" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button>
    </div>
    <dialog ref={dialog} className="finder" aria-label="Quick navigation" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div><input placeholder="Search pages and projects" aria-label="Search" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&results[0])location.assign(siteUrl(results[0][1]))}}/>
      <button onClick={()=>dialog.current?.close()}>Esc</button></div>
      {results.map(([label,path])=><a key={label} href={siteUrl(path)}>{label}<span>↗</span></a>)}
      {!results.length&&<p>No matches found.</p>}
    </dialog>
  </div></header>
}

function Home(){
  const [length,setLength]=useState(10);
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let timer=0;
    function typeName(){
      clearInterval(timer);
      let n=0;
      setLength(0);
      timer=window.setInterval(()=>{setLength(++n);if(n===10)clearInterval(timer)},92);
    }
    typeName();
    const cycle=setInterval(typeName,5000);
    return ()=>{clearInterval(timer);clearInterval(cycle)};
  },[]);
  return <main className="wrap landing">
    <section className="opening">
      <div className="intro">
        <div className="eyebrow status"><i/> Open to opportunities</div>
        <h1 aria-label="Sanjay Rao">{'Sanjay Rao'.slice(0,length)}<span aria-hidden="true"/></h1>
        <p>I'm an MCA student at MIT Manipal interested in software development and AI. Open to internships, full-stack roles and open-source collaborations.</p>
        <div className="actions"><a className="btn primary" href={siteUrl('projects/')}>Explore projects ↗</a><a className="btn" href={siteUrl('contact/')}>Let’s connect →</a></div>
      </div>
      <Castle/>
    </section>
    <section className="brief" data-reveal data-scroll-scene>
      <img src={siteUrl('sanjay.webp')} alt="Sanjay Rao" />
      <div><h2>A little about me</h2><p>From writing a game in Java to training a model to spot missing safety gear, my favourite way to learn is to build something people can use.</p><a href={siteUrl('about/')}>More about me →</a></div>
      <div className="figures"><div><b>3+</b>Years coding</div><div><b>6+</b>Projects built</div></div>
    </section>
    <section className="online" data-reveal><h2>Live projects</h2>
      <div>{[['Chronicle','chronicle','Write a letter today and choose when it can be opened.'],['SiteSpark','sitespark','Check a construction site video for missing safety gear and possible falls.']].map(([title,key,copy])=>
        <a key={key} href={liveSites[key!]} target="_blank" rel="noreferrer"><span className="eyebrow"><i/> Live</span><h3>{title} ↗</h3><p>{copy}</p></a>)}</div>
    </section>
  </main>
}

function Missing(){
  return <main className="wrap lost"><svg width="270" height="185" viewBox="0 0 270 185" aria-hidden="true">
    {Array.from({length:7},(_,i)=><g key={i} transform={`translate(${20+23*i} ${128-18*i})`} stroke="currentColor" strokeWidth="2">
      <path d="M0 0 28 -12 89 10 61 22Z" fill="var(--surface)"/><path d="M0 0 61 22 89 10V22L61 34 0 12Z" fill="var(--accent)"/></g>)}</svg>
    <h1>404 · These stairs lead nowhere.</h1><a className="btn primary" href={siteUrl()}>Return home →</a></main>
}

function Footer(){
  return <footer className="end"><div className="wrap footer-inner">
    <div><h2>Sanjay Rao</h2><p>Full-stack developer<br/>MCA · MIT Manipal</p></div>
    <nav aria-label="All pages"><strong className="eyebrow">Pages</strong>{links.map(([label,path])=><a key={label} href={siteUrl(path)}>{label}</a>)}</nav>
    <nav aria-label="Social links"><strong className="eyebrow">Connect</strong>{contactLinks.map(({label,href})=><a key={label} href={href}>{label} ↗</a>)}</nav>
    <small>© {new Date().getFullYear()} Sanjay Rao<a href="#" onClick={backToTop}>Back to top ↑</a></small>
  </div></footer>
}

function App(){
  const project=projects.find(p=>p.route===page);
  const pages:Record<string,React.ReactNode>={home:<Home/>,about:<About/>,skills:<Skills/>,contact:<Contact/>,achievements:<Achievements/>,projects:<Projects/>};
  return <>
    <a className="skip-link" href="#main" onClick={skipToMain}>Skip to content</a>
    <Motion/><Header/>
    <div id="main" tabIndex={-1}>{project?<main><ProjectDetail project={project}/></main>:pages[page]??<Missing/>}</div>
    <Footer/>
  </>;
}
createRoot(document.getElementById('root')!).render(<App/>);
