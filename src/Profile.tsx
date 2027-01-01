import { useEffect, useRef, useState, type FormEvent } from 'react';
import { contactLinks } from './contact.ts';
import { siteUrl } from './routing.ts';
import './profile.css';

function Counter({ total }: { total: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(total);
  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const watch = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      watch.disconnect();
      let current = 0;
      setValue(current);
      timer = window.setInterval(() => {
        setValue(++current);
        if (current >= total) clearInterval(timer);
      }, 105);
    });
    watch.observe(ref.current);
    return () => { clearInterval(timer); watch.disconnect(); };
  }, [total]);
  return <span ref={ref} aria-label={total + ' or more'}>{value}+</span>;
}

export function About() {
  return (
    <main className="wrap profile-page">
      <section className="profile-intro" data-reveal data-scroll-scene>
        <div>
          <h1>About me</h1>
          <p>I’m Sanjay Rao, an MCA student at MIT Manipal interested in building applications and exploring AI.</p>
          <p>Projects include a Java adventure game, a computer vision system for construction sites and many more. The best part is turning an idea into something people can try, question and help improve.</p>
          <p>Open to internships, software development roles and open-source collaborations.</p>
          <a className="btn primary" href={siteUrl('contact/')}>Let’s connect ↗</a>
        </div>
        <div className="profile-photo">
          <img src={siteUrl('sanjay.webp')} alt="Sanjay Rao in a light blue blazer" width="1152" height="2048" />
        </div>
      </section>
      <div className="profile-facts" data-reveal>
        <dl aria-label="Coding experience and projects">
          <div><dt>Years of coding</dt><dd><Counter total={3}/></dd></div>
          <div><dt>Projects built</dt><dd><Counter total={6}/></dd></div>
        </dl>
        <section>
          <span className="eyebrow">Education</span>
          <h2>Master of Computer Applications</h2>
          <p>MIT Manipal · 2026–present</p>
        </section>
      </div>
    </main>
  );
}

const milestones = [
  {
    category: 'Hackathon',
    title: 'Top 6 at CanTech 2026',
    story: 'Our team placed in the top six at the national intercollegiate hackathon at Canara College, Mangalore, on 23–24 March 2026.',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7494983324776697856/',
    link: 'LinkedIn post',
  },
  {
    category: 'Undergraduate exhibition',
    title: '2DMines',
    story: 'I built a 2D adventure game in Java with AWT and Swing for my undergraduate college exhibition. Players explore maps, fight enemies, solve puzzles and save their progress.',
    href: siteUrl('projects/2dmon/'),
    link: 'View project',
  },
  {
    category: 'Open source',
    title: 'Microsoft’s Web Dev for Beginners',
    story: 'I submitted a small game to Microsoft’s Web Dev for Beginners repository and plan to keep contributing to open source.',
    href: 'https://github.com/microsoft/Web-Dev-For-Beginners/pull/1911',
    link: 'View pull request',
  },
];

export function Achievements() {
  const certificate = useRef<HTMLDialogElement>(null);
  const [info, setInfo] = useState(false);
  return (
    <main className="wrap profile-page">
      <h1>Achievements</h1>
      <div className="milestones">
        {milestones.map(({ title, category, story, href, link }) => (
          <article key={title} data-reveal>
            <span className="eyebrow">{category}</span>
            <div>
              <h2>{title}</h2>
              <p>{story}</p>
              <div className="profile-actions">
                {category === 'Hackathon' && <button className="btn primary" onClick={() => certificate.current?.showModal()}>View certificate</button>}
                <a className="btn" href={href}>{link} ↗</a>
                {category === 'Undergraduate exhibition' && (
                  <button className="btn" aria-expanded={info} aria-controls="exhibition-note" onClick={() => setInfo(!info)}>Certificate info</button>
                )}
              </div>
              {category === 'Undergraduate exhibition' && <p hidden={!info} id="exhibition-note">No certificate was issued for this exhibition.</p>}
            </div>
          </article>
        ))}
      </div>
      <dialog ref={certificate} className="proof" aria-labelledby="proof-heading" onClick={event => {
        if (event.target === event.currentTarget) certificate.current?.close();
      }}>
        <div>
          <div className="profile-actions">
            <strong id="proof-heading">CanTech 2026 · Participation</strong>
            <button className="btn" onClick={() => certificate.current?.close()}>Close ×</button>
          </div>
          <img loading="lazy" width="800" height="602" src={siteUrl('hack.webp')} alt="Canara College certificate of participation for Sanjay Rao at CanTech on 23 and 24 March 2026" />
        </div>
      </dialog>
    </main>
  );
}

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const busy = status === 'sending';
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const body = new FormData(form);
    setStatus('sending');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: { Accept: 'application/json' }, body, signal: controller.signal,
      });
      if (!response.ok) throw new Error('Delivery failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <main className="wrap profile-page">
      <div className="contact-layout" data-reveal>
        <div>
          <h1>Let’s connect</h1>
          <p>Have a role in mind, a project idea or an open-source issue worth tackling together? Send a message here.</p>
        </div>
        <form action="https://formspree.io/f/mdezjvng" method="post" onSubmit={submit}
          onChange={() => { if (!busy) setStatus('idle'); }}>
          <div className="sender-fields">
            <label>Name<input name="name" required autoComplete="name" maxLength={120} readOnly={busy} /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" maxLength={254} readOnly={busy} /></label>
          </div>
          <label>Subject<input name="subject" required maxLength={180} readOnly={busy} /></label>
          <label>Message<textarea name="message" required rows={5} maxLength={5000} readOnly={busy} /></label>
          <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
          <div className="profile-actions">
            <button type="submit" className="btn primary" disabled={busy}>{busy ? 'Sending…' : 'Send message ↗'}</button>
            <span role="status">
              {status === 'sent' && 'Message sent. Thanks for reaching out!'}
              {status === 'error' && 'Delivery could not be confirmed. Try again or use the email link below.'}
            </span>
          </div>
        </form>
      </div>
      <section className="profile-networks" data-reveal>
        <h2>Other ways to connect</h2>
        <div>
          {contactLinks.map(({ label, href }) => (
            <a key={label} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
              <strong>{label}</strong>
              <span>{href.replace(/^mailto:|^https?:\/\/(?:www\.)?/, '').replace(/\/$/, '')}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
