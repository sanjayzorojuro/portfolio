import { Arrow } from './Arrow.tsx';
import { useRef, useState } from 'react';
import { siteUrl } from './routing.ts';
import './gallery.css';

interface Screenshot {
  src: string;
  caption: string;
  alt: string;
}

function screenshot(file: string, caption: string, alt: string): Screenshot {
  return { src: siteUrl(`screenshots/${file}.webp`), caption, alt };
}

// Original captures from the corresponding repository, stored locally for GitHub Pages.
const galleries: Record<string, Screenshot[]> = {
  // res/Gameplay/7.png, 10.png, 23.png
  '2DMON': [
    screenshot('2dmon-forest', 'The forest trail', 'A log blocks the path to the cave in a top-down forest.'),
    screenshot('2dmon-cave', 'Inside the cave', 'A circle of light reveals a traveller in the dark cave.'),
    screenshot('2dmon-lava', 'Fireball combat', 'The player launches a fireball from a narrow path surrounded by lava.'),
  ],
  // res/5.png, 6.png, 7.png
  stressbud: [
    screenshot('stressbud-chat', 'Choosing a chat mode', 'StressBud suggests trying Syllabus mode after a student asks for Python help.'),
    screenshot('stressbud-study', 'Syllabus help', 'The study assistant introduces coding help, revision topics and study planning.'),
    screenshot('stressbud-example', 'A worked example', 'A response to a student’s question includes a Python function for testing prime numbers.'),
  ],
  // assets/dash-d.png, forecast.png, map.png
  'Kittu-weather': [
    screenshot('kittu-dashboard', 'Current conditions', 'The dark dashboard combines temperature, a forecast chart and wind speed.'),
    screenshot('kittu-forecast', 'Five-day forecast', 'Daily cards show weather illustrations and temperatures in the light theme.'),
    screenshot('kittu-map', 'Weather map', 'An interactive map shows a selected location and a local weather summary.'),
  ],
  // er_diagram_upright.jpeg, Ans for 1.png, trigger output.png
  'internet-provider-management-system': [
    screenshot('isp-design', 'The first schema sketch', 'A hand-drawn model links internet providers, service areas, plans and offers.'),
    screenshot('isp-results', 'Coverage records', 'Twelve query results show provider, area and infrastructure IDs with deployment status.'),
    screenshot('isp-validation', 'A rejected price', 'An Oracle trigger rejects a ₹200 offer priced below 70% of the ₹520 base plan.'),
  ],
};

export function projectCover(slug: string): Screenshot | undefined {
  return galleries[slug]?.[0];
}

export function Gallery({ slug }: { slug: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const images = galleries[slug];
  const active = images?.[index];
  if (!images || !active) return null;

  const step = (direction: number) => {
    setIndex((current) => (current + direction + images.length) % images.length);
  };

  return (
    <>
      <section className="gallery" aria-labelledby="gallery-title" data-reveal="">
        <h2 id="gallery-title">{slug === 'internet-provider-management-system' ? 'Schema & query results' : 'Screenshots'}</h2>
        <div className="gallery-grid">
          {images.map(({ src, caption, alt }, position) => (
            <button
              className="gallery-tile"
              type="button"
              key={src}
              aria-label={`Enlarge ${caption.toLowerCase()}`}
              aria-haspopup="dialog"
              onClick={() => {
                setIndex(position);
                dialog.current?.showModal();
              }}
            >
              <span className="gallery-frame">
                <img src={src} alt={alt} loading="lazy" decoding="async" />
              </span>
              <span className="gallery-caption">{caption}<Arrow direction="outward" /></span>
            </button>
          ))}
        </div>
      </section>
      <dialog
        ref={dialog}
        className="gallery-viewer"
        aria-labelledby="viewer-caption"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}
      >
        <div className="gallery-viewer-inner">
          <div className="gallery-toolbar">
            <span id="viewer-caption" aria-live="polite" aria-atomic="true">
              {active.caption} · {index + 1} / {images.length}
            </span>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close viewer">×</button>
          </div>
          <div className="gallery-stage">
            <img key={active.src} src={active.src} alt={active.alt} loading="lazy" />
          </div>
          <div className="gallery-controls">
            <button type="button" onClick={() => step(-1)}><Arrow direction="left" /> Previous</button>
            <button type="button" onClick={() => step(1)}>Next <Arrow direction="right" /></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
