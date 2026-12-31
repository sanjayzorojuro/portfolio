import { Arrow } from './Arrow.tsx';
import { useState } from 'react';
import { contactLinks, githubProfile } from './contact.ts';
import { projects } from './projects.ts';
import { siteUrl, projectUrl } from './routing.ts';
import './profile.css';

const applications = [
  { route: 'sitespark', skills: ['Python', 'FastAPI', 'MongoDB', 'YOLO', 'MediaPipe'], detail: 'Detect protective equipment in video, relay alerts over WebSockets and store incidents for later review.' },
  { route: 'stressbud', skills: ['Python', 'FastAPI', 'Gemini', 'Streamlit'], detail: 'Route exam-related questions from a chat interface to prompts tailored to the student’s concern.' },
  { route: 'chronicle', skills: ['JavaScript', 'HTML', 'CSS'], detail: 'Preview a message while the user types and save the sealed capsule in browser storage.' },
  { route: 'kittu-weather', skills: ['JavaScript', 'Express', 'Leaflet'], detail: 'Connect a location search to an interactive map and daily forecasts.' },
  { route: 'isp-management-system', skills: ['SQL', 'PL/SQL'], detail: 'Rank broadband offers by speed per rupee and check pricing rules before a record is saved.' },
  { route: '2dmon', skills: ['Java'], detail: 'Change visibility when a player picks up a torch and restore their progress across maps.' },
];

const skills = [...new Set(applications.flatMap(entry => entry.skills))];

function Skills() {
  const [selected, setSelected] = useState('Python');
  return (
    <section className="profile-section">
      <h2 data-reveal>Skills</h2>
      <div data-reveal>
        <p>Choose a skill to see where I’ve used it.</p>
        <div className="skill-picker" role="group" aria-label="Skills">
          {skills.map(skill => (
            <button key={skill} type="button" aria-pressed={selected === skill}
              onClick={() => setSelected(skill)}>{skill}</button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div key={selected} className="skill-result">
            {applications.filter(entry => entry.skills.includes(selected)).map(entry => {
              const project = projects.find(item => item.route === entry.route);
              return project && (
                <a key={entry.route} href={projectUrl(project)}>
                  <strong>{project.title} <Arrow /></strong>
                  <p>{entry.detail}</p>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const milestones = [
  {
    type: 'Hackathon',
    name: 'StressBud',
    title: 'Exam support for students',
    text: 'My team built a chatbot during a hackathon to help students talk through exam pressure. A student facing a revision backlog gets a different starting point from someone worried about family expectations.',
    route: 'stressbud',
    proof: githubProfile + '/stressbud#team',
    source: 'Team credits',
  },
  {
    type: 'Team project',
    name: 'SiteSpark',
    title: 'Computer vision for construction sites',
    text: 'On a four-person team, I worked on the detection pipeline, YOLO training, MediaPipe integration and database design. I also contributed 3D design. The prototype flags missing protective equipment in video and records alerts for review.',
    route: 'sitespark',
    proof: githubProfile + '/Site-Detection/blob/main/project_documentation.md#12-team-members',
    source: 'My contribution',
  },
];

function Contacts() {
  return (
    <section className="profile-section" aria-labelledby="contact-heading">
      <h2 id="contact-heading" data-reveal>Get in touch</h2>
      <div className="profile-contacts">
        {contactLinks.map(({ href, label }) => (
          <a key={label} href={href} data-reveal target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
            <strong>{label}</strong>
            <span>{href.replace(/^mailto:|^https?:\/\/(?:www\.)?/,'').replace(/\/$/, '')}</span>
            <Arrow direction="outward" />
          </a>
        ))}
      </div>
    </section>
  );
}

function Monogram() {
  return (
    <div className="monogram" aria-hidden="true">
      <svg viewBox="0 0 480 340" fill="none">
        <path d="M30 54H448M30 286H448M67 12V329M412 12V329" stroke="currentColor" strokeDasharray="4 5" />
        {[4,3,2,1,0].map((level) => (
          <g key={level} className={'plate plate-' + level}>
            <text x="63" y="236" fontSize="217" fontWeight="900" letterSpacing="-15" stroke="currentColor"
              fill={level === 0 ? 'var(--ink)' : 'var(--paper)'}>SR</text>
          </g>
        ))}
        <path d="M54 54h26m-13-13v26m332 219h26m-13-13v26" stroke="currentColor" strokeWidth="3"/>
      </svg>
    </div>
  );
}

export function About() {
  return (
    <div className="shell profile">
      <section className="profile-intro" data-scroll-scene>
        <div>
          <h1>About me</h1>
          <p>I’m Sanjay Rao, an MCA student at MIT Manipal. I build web apps and backend APIs, and I’m interested in how AI and automation can make everyday software more useful.</p>
          <a className="text-link" href={contactLinks.find(link => link.label === 'LinkedIn')?.href} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
        </div>
        <Monogram />
      </section>
      <Skills />
      <a className="profile-jump" href={siteUrl('achievements/')} data-reveal>Achievements <Arrow direction="outward" /></a>
      <Contacts />
    </div>
  );
}

export function Achievements() {
  return (
    <div className="shell profile achievements">
      <h1>Achievements</h1>
      <article className="cantech" data-scroll-scene>
        <div className="rank" aria-label="Top 6 teams">
          <svg viewBox="0 0 440 275" aria-hidden="true">
            <g stroke="currentColor" fill="none" strokeWidth="1.4">
              {[0,1,2,3,4,5].map(index => (
                <rect x="58" y="18" width="324" height="239" rx="10" key={index}
                  style={{ rotate: `calc(${index - 2.5} * (var(--scene-progress, .5) - .12) * 11deg)` }} />
              ))}
            </g>
            <rect x="58" y="18" width="324" height="239" fill="var(--paper)" rx="10" stroke="currentColor" strokeWidth="2"/>
            <text x="86" y="76" fontSize="42" fontWeight="850" letterSpacing="-2">TOP</text>
            <text x="204" y="223" fontSize="218" fontWeight="900" textAnchor="middle">6</text>
          </svg>
        </div>
        <div className="milestone-body" data-reveal>
          <span className="event-date">23–24 March 2026</span>
          <h2>CanTech 2026</h2>
          <p>My team finished in the <strong>top six</strong> at the CanTech hackathon, part of a two-day national intercollegiate IT fest at Canara College in Mangalore.</p>
          <a className="text-link achievement-post" href="https://www.linkedin.com/feed/update/urn:li:activity:7494983324776697856/" target="_blank" rel="noreferrer">Read my LinkedIn post <Arrow /></a>
        </div>
      </article>
      {milestones.map(({ type, name, title, text, route, proof, source }) => (
        <article className="milestone" key={route} data-scroll-scene>
          <div className="milestone-title" data-reveal>
            <span>{type}</span>
            <h2>{name}</h2>
          </div>
          <div className="milestone-body" data-reveal>
            <h3>{title}</h3>
            <p>{text}</p>
            <div className="skill-examples">
              <a href={siteUrl('projects/' + route + '/')}>Explore project <Arrow /></a>
              <a href={proof} target="_blank" rel="noreferrer">{source} <Arrow /></a>
            </div>
          </div>
        </article>
      ))}
      <a className="profile-jump" href={siteUrl('about/')} data-reveal>About me <Arrow direction="outward" /></a>
    </div>
  );
}
