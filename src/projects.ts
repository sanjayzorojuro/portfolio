import type { Project } from './types.ts';

export const projects: Project[] = [
  {
    slug: 'internet-provider-management-system',
    route: 'isp-management-system',
    title: 'ISP Management System',
    category: 'Engineering',
    stack: 'Oracle SQL · PL/SQL',
    summary: 'An academic relational database for modeling internet providers, local coverage, infrastructure, and service plans.',
    kind: 'database',
    layers: [
      {
        label: 'Sample quote',
        text: 'The portfolio example uses illustrative prices to show what a service offer can tell you: where it is available, how fast it is, and what it costs.',
      },
      {
        label: 'SQL logic',
        text: 'The ranking query joins active providers and their service areas, then uses ROW_NUMBER to pick the highest speed-to-price ratio in each area.',
      },
      {
        label: 'Data model',
        text: 'SERVICE_OFFERING links PLAN to PROVIDER_AREA, which records where a provider operates. Separate tables track infrastructure types and deployments.',
      },
    ],
    evidence: 'Source files',
    sourcePath: 'adv_queries.txt',
  },
  {
    slug: '2DMON',
    route: '2dmon',
    title: '2DMON',
    category: 'Apps',
    stack: 'Java',
    summary: 'A four-map adventure with interactive items, combat, puzzles, and a cave that changes as you explore.',
    kind: 'game',
    layers: [
      {
        label: 'Four-map adventure',
        text: 'Find items that open the next area, solve a cave puzzle, and gather the abilities needed to face the final boss.',
      },
      {
        label: 'Light and abilities',
        text: 'Picking up a torch gradually improves cave visibility. Equipment and abilities change what the player can do, from swinging a sword to pushing obstacles.',
      },
      {
        label: 'Saved progress',
        text: 'The save and load system restores the player’s items, stats, and position so an adventure can continue where it stopped.',
      },
    ],
    evidence: 'README',
    sourcePath: 'README.md',
  },
  {
    slug: 'stressbud',
    route: 'stressbud',
    title: 'StressBud',
    category: 'Apps',
    stack: 'Python · Streamlit · FastAPI · Gemini',
    summary: 'A student hackathon prototype that adapts its chat prompts to different kinds of exam stress.',
    kind: 'chat',
    layers: [
      {
        label: 'Student chat',
        text: 'Students enter a message in Streamlit and see a reply addressed to concerns such as revision or outside pressure.',
      },
      {
        label: 'Prompt routing',
        text: 'FastAPI uses keyword-based categories to give Gemini a prompt tailored to the concern, with a general route when keywords are absent.',
      },
      {
        label: 'Chat request',
        text: 'The API accepts a message, session ID, and conversation history. The response carries the generated reply, category, and any accompanying resources.',
      },
    ],
    evidence: 'README',
  },
  {
    slug: 'Site-Detection',
    route: 'sitespark',
    title: 'SiteSpark',
    category: 'Apps',
    stack: 'Python · YOLOv8 · MediaPipe · FastAPI · MongoDB',
    summary: 'A computer-vision prototype that flags missing protective equipment and potential hazards in construction-site video.',
    kind: 'vision',
    layers: [
      {
        label: 'Live monitor',
        text: 'The dashboard can accept a webcam feed, uploaded footage, or a demo stream and overlay detections as it processes the frames.',
      },
      {
        label: 'Detection pipeline',
        text: 'YOLOv8 detects protective equipment, MediaPipe supplies pose information for fall detection, and OpenCV handles frames and motion cues.',
      },
      {
        label: 'Alert history',
        text: 'A FastAPI backend delivers detection events over a WebSocket and video over MJPEG. MongoDB stores violation records for the analytics dashboard.',
      },
    ],
    evidence: 'README',
  },
  {
    slug: 'Chronicle',
    route: 'chronicle',
    title: 'Chronicle',
    category: 'Apps',
    stack: 'HTML · CSS · JavaScript · JSON',
    summary: 'A browser-based demo for writing a message now and opening it on a chosen future date.',
    kind: 'web',
    layers: [
      {
        label: 'Writing studio',
        text: 'Compose and preview a message, pick a category and unlock date, choose its recipients, and seal it from the browser.',
      },
      {
        label: 'Timed release',
        text: 'The vault lists sealed messages with countdowns. Once the unlock date arrives, a message can be read and can appear in the demo Time Wall if its author opted in.',
      },
      {
        label: 'Browser data',
        text: 'ChronicleDB loads JSON seed data and saves demo accounts and capsules to localStorage. The project README also documents a known issue with forwarding.',
      },
    ],
    evidence: 'README',
  },
  {
    slug: 'Kittu-weather',
    route: 'kittu-weather',
    title: 'Kittu Weather',
    category: 'Apps',
    stack: 'JavaScript · Express · Leaflet',
    summary: 'A weather dashboard with forecasts, an interactive map, and a dedicated alerts view.',
    kind: 'weather',
    layers: [
      {
        label: 'Forecast dashboard',
        text: 'Search for a location to see current conditions and browse daily or hourly forecasts. A dedicated alerts page surfaces severe conditions.',
      },
      {
        label: 'Map behavior',
        text: 'The documented Leaflet map recenters on the selected city. Weather overlays and distinct condition icons help visitors read the forecast at a glance.',
      },
      {
        label: 'Weather and preferences',
        text: 'The README lists OpenWeather as the weather source and local storage as one way to remember the selected color theme.',
      },
    ],
    evidence: 'README',
    sourcePath: 'README.md',
  },
];
