import { Arrow } from './Arrow.tsx';
import { contactLinks } from './contact.ts';
import { siteUrl } from './routing.ts';
import './profile.css';

const milestones = [
  {
    category: 'Hackathon',
    title: 'Top six at CanTech 2026',
    story: 'My team finished in the top six at the CanTech hackathon. The competition was part of a national intercollegiate IT festival held at Canara College in Mangalore on 23–24 March 2026.',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7494983324776697856/',
    link: 'Read my post',
  },
  {
    category: 'Undergraduate exhibition',
    title: '2DMines',
    story: 'I led development of a 2D adventure game for my undergraduate college exhibition. I built the core gameplay in Java with AWT and Swing, from combat and puzzles to dynamic lighting and saved progress. A teammate designed maps for the later stages, and we debugged the game together.',
    href: siteUrl('projects/2dmon/'),
    link: 'Explore the game',
  },
  {
    category: 'Open source',
    title: 'Microsoft’s Web Dev for Beginners',
    story: 'I started contributing to open source by submitting a small joke generator game to Microsoft’s Web Dev for Beginners repository. Each click fetches a new setup and punchline from the Official Joke API. I’m keen to contribute more tools and examples that help people learn by building.',
    href: 'https://github.com/microsoft/Web-Dev-For-Beginners/pull/1911',
    link: 'View pull request #1911',
  },
];

export function About() {
  return (
    <div className="shell profile">
      <section className="bio" data-scroll-scene>
        <div data-reveal>
          <h1>About me</h1>
          <p>I’m Sanjay Rao, an MCA student at MIT Manipal. I’m interested in software development, building apps and exploring how AI can help people solve everyday problems.</p>
          <p>I’ve worked on a Java adventure game and a computer vision project for construction sites. I enjoy the part where an idea becomes something people can try, question and help improve.</p>
          <p>I’m open to internships, software development roles and collaborations on open-source projects.</p>
          <div className="languages"><strong>Languages</strong> Java · C++ · SQL · JavaScript</div>
        </div>
        <div className="portrait">
          <img src={siteUrl('sanjay.webp')} alt="Sanjay Rao in a light blue blazer" width="1152" height="2048" />
        </div>
      </section>
      <section className="connect" data-reveal>
        <h2>Get in touch</h2>
        <div>
          {contactLinks.map(({ label, href }) => (
            <a key={label} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
              <strong>{label}</strong>
              <span>{href.replace(/^mailto:|^https?:\/\/(?:www\.)?/,'').replace(/\/$/, '')}</span>
              <Arrow />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export function Achievements() {
  return (
    <section className="shell profile achievements">
      <h1>Achievements</h1>
      {milestones.map(item => (
        <article className="milestone" key={item.title} data-reveal data-scroll-scene>
          <span>{item.category}</span>
          <div>
            <h2>{item.title}</h2>
            <p>{item.story}</p>
            <a className="text-link" href={item.href}>{item.link} <Arrow /></a>
          </div>
        </article>
      ))}
    </section>
  );
}
