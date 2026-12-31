import { useState, type CSSProperties } from 'react';
import { projectCover } from './Gallery.tsx';
import type { Project } from './types.ts';
import './xray.css';

const diagrams: Record<string, [string, string][]> = {
  'isp-management-system': [
    ['Coverage', 'PROVIDER_AREA links a provider to an area.'],
    ['Service offers', 'SERVICE_OFFERING pairs coverage with a plan.'],
    ['SQL ranking', 'ROW_NUMBER ranks speed per rupee within each area.'],
  ],
  '2dmon': [
    ['Player state', 'The player collects a torch on the cave map.'],
    ['Lighting logic', 'The visible radius grows around the player.'],
    ['Save data', 'Items, position and stats carry over when the game reloads.'],
  ],
  stressbud: [
    ['Streamlit', 'A student sends a message and recent chat history.'],
    ['FastAPI', 'Keywords route the question to a prompt for that concern.'],
    ['Gemini', 'The API returns a reply with its category and resources.'],
  ],
  sitespark: [
    ['OpenCV', 'Read frames from a camera or an uploaded video.'],
    ['YOLO + MediaPipe', 'Detect safety equipment and track body posture.'],
    ['FastAPI + MongoDB', 'Stream alerts to the dashboard and log incidents.'],
  ],
  chronicle: [
    ['Writing studio', 'Choose a recipient and set an unlock date.'],
    ['Browser storage', 'Save the sealed capsule in localStorage.'],
    ['Time wall', 'Show eligible public messages after their unlock date.'],
  ],
  'kittu-weather': [
    ['City search', 'A location selection sets the forecast area.'],
    ['OpenWeather', 'Retrieve current conditions and forecast data.'],
    ['Leaflet', 'Center the map on the selected city and show weather layers.'],
  ],
};

function Illustration({ monitor }: { monitor: boolean }) {
  return (
    <div className="xr-illustration">
      <div className="xr-window">
        <strong>{monitor ? 'SiteSpark / Live monitor' : 'Chronicle / Writing studio'}</strong>
        {monitor ? (
          <svg viewBox="0 0 340 145" stroke="currentColor" fill="none" strokeWidth="2">
            <path d="M0 134H340M25 134V26H292V134M25 64H292M65 26V134M235 26V134M25 26L65 64L25 100L65 134"/>
            <g stroke="var(--cobalt)" strokeWidth="3">
              <circle cx="153" cy="58" r="10" />
              <path d="M153 68V98L139 131M153 98L170 131M131 94L153 74L173 90M138 54H168" />
              <rect x="125" y="39" width="56" height="95" strokeWidth="1" strokeDasharray="5 3" />
            </g>
          </svg>
        ) : (
          <div className="xr-letter">Dear future me,<hr/><hr/><hr/></div>
        )}
      </div>
      <small>Interface illustration</small>
    </div>
  );
}

export function XRay({ project }: { project: Project }) {
  const [split, setSplit] = useState(() => window.matchMedia('(max-width: 760px)').matches ? 100 : 43);
  const cover = projectCover(project.slug);
  const nodes = diagrams[project.route];
  if (!nodes) return null;

  return (
    <section className="xr" aria-labelledby="xr-title" data-reveal>
      <div className="xr-heading">
        <h2 id="xr-title">X-ray view</h2>
        <p id="xr-help">Drag the divider or use the arrow keys.</p>
      </div>
      <div className="xr-stage" data-position={split} style={{ '--split': split + '%' } as CSSProperties}>
        {cover ? <img className="xr-image" src={cover.src} alt={cover.alt} /> :
          <Illustration monitor={project.route === 'sitespark'} />}
        <div className="xr-blueprint">
          <ol>
            {nodes.map(([label, description]) => (
              <li key={label}><strong>{label}</strong><span>{description}</span></li>
            ))}
          </ol>
        </div>
        <div className="xr-line" aria-hidden="true"><span /></div>
        <input type="range" min="0" max="100" step="1" value={split}
          aria-label="Project preview width" aria-describedby="xr-help"
          aria-valuetext={split + '% preview, ' + (100 - split) + '% architecture'}
          onChange={event => setSplit(event.currentTarget.valueAsNumber)} />
      </div>
      <div className="xr-presets" role="group" aria-label="X-ray display">
        <button onClick={() => setSplit(100)} aria-pressed={split === 100}>Preview</button>
        <button onClick={() => setSplit(43)} aria-pressed={split > 0 && split < 100}>Split</button>
        <button onClick={() => setSplit(0)} aria-pressed={split === 0}>Architecture</button>
      </div>
    </section>
  );
}
