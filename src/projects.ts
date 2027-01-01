import type { Project } from './types.ts';

export const projects: Project[] = [
  {
    slug: '2DMON',
    route: '2dmon',
    title: '2DMines',
    category: 'Apps',
    stack: 'Java · AWT · Swing',
    summary: 'I built a Java adventure game where the items you collect change how you explore four connected maps.',
    overview: 'I built 2DMines for my undergraduate college exhibition. Players explore four connected maps, fight enemies and solve puzzles on the way to a final boss. Finding a torch opens up the dark cave, giving players a reason to revisit paths they passed earlier.',
    kind: 'game',
    layers: [
      {
        label: 'Exploration',
        text: 'I built the core gameplay in Java with AWT and Swing for my undergraduate college exhibition. Players collect items, solve a cave puzzle and unlock abilities before facing the final boss.',
      },
      {
        label: 'Cave lighting',
        text: 'The cave starts in darkness. Picking up a torch gradually widens the circle of visible terrain, revealing paths that were hidden when the player entered.',
      },
      {
        label: 'Save system',
        text: 'The game saves inventory, player stats and position together. Loading a save brings the player back to the same spot with the equipment they worked to collect.',
      },
    ],
    evidence: 'README',
    sourcePath: 'README.md',
  },
  {
    slug: 'Site-Detection',
    route: 'sitespark',
    title: 'SiteSpark',
    category: 'Apps',
    stack: 'Python · YOLOv8 · MediaPipe · FastAPI · MongoDB',
    summary: 'Our four-person team built a video dashboard that flags missing helmets and safety vests and checks for possible falls.',
    overview: 'SiteSpark helps construction teams review safety issues in live and recorded video. The dashboard marks missing protective gear and possible falls directly on the footage. Reviewers can check the incident history after a shift to see which events need a closer look.',
    kind: 'vision',
    layers: [
      {
        label: 'Live video',
        text: 'The dashboard overlays detections on webcam footage, uploaded video or a demo stream. A reviewer can see where the system spotted a potential hazard in the frame.',
      },
      {
        label: 'Detection',
        text: 'I worked on YOLOv8 training and the detection pipeline. OpenCV processes frames, YOLOv8 identifies protective gear and MediaPipe tracks body posture to help detect falls.',
      },
      {
        label: 'Alert history',
        text: 'FastAPI streams video over MJPEG and sends detection events over a WebSocket. I helped integrate MongoDB so the dashboard could report on past incidents after a stream ended.',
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
    summary: 'A browser app for writing letters to your future self or friends, sealing them and watching the countdown to opening day.',
    overview: 'We built Chronicle as a group project to let people write letters to their future selves or friends. Pick a birthday, a graduation or any day worth remembering, then seal the letter and watch the countdown. When the date arrives, you can open it or share it on the public Time Wall.',
    kind: 'web',
    layers: [
      {
        label: 'Writing',
        text: 'A live preview updates as you type. You can pick recipients and an opening date, then download the draft as JSON or seal the letter in the vault.',
      },
      {
        label: 'Unlock date',
        text: 'The vault shows a countdown until a letter is ready to open. An author can also opt to share it on the public Time Wall once its opening date arrives.',
      },
      {
        label: 'Storage',
        text: 'ChronicleDB loads sample accounts and letters from JSON. It saves changes in localStorage so you can revisit your vault in the same browser after closing the page.',
      },
    ],
    evidence: 'README',
  },
  {
    slug: 'stressbud',
    route: 'stressbud',
    title: 'StressBud',
    category: 'Apps',
    stack: 'Python · Streamlit · FastAPI · Gemini',
    summary: 'My hackathon team built a chatbot that responds differently to a growing revision backlog and pressure from family or peers.',
    overview: 'StressBud is a chatbot my team built at a hackathon for students dealing with academic pressure. A student can talk through family expectations or describe a growing revision backlog and get help breaking it into manageable study tasks.',
    kind: 'chat',
    layers: [
      {
        label: 'Chat',
        text: 'Students describe what’s on their mind in a Streamlit chat. Someone struggling with a syllabus can ask for help breaking their revision into smaller tasks.',
      },
      {
        label: 'Routing',
        text: 'The FastAPI service looks for keywords associated with syllabus concerns, outside pressure or urgent distress. Each category has a different Gemini prompt, with a general prompt for unmatched messages.',
      },
      {
        label: 'API',
        text: 'Each request includes the student’s message, session ID and chat history. The service returns the reply, the category it selected and any relevant resources.',
      },
    ],
    evidence: 'README',
  },
  {
    slug: 'internet-provider-management-system',
    route: 'isp-management-system',
    title: 'ISP Management System',
    category: 'Engineering',
    stack: 'Oracle SQL · PL/SQL',
    summary: 'An Oracle database that compares broadband plans by location and ranks available offers by download speed per rupee.',
    overview: 'The ISP Management System helps people compare broadband plans available in their area. It brings local offers together and ranks them by how much download speed each rupee buys, making it easier to weigh a faster connection against its monthly cost.',
    kind: 'database',
    layers: [
      {
        label: 'Sample quote',
        text: 'Choose a sample plan to see its download speed, monthly price and connection type. The prices in this demo are illustrative.',
      },
      {
        label: 'SQL ranking',
        text: 'The query joins providers with the areas they serve. Within each area, ROW_NUMBER ranks active offers by speed divided by price, so the best ratio comes first.',
      },
      {
        label: 'Data model',
        text: 'PROVIDER_AREA records which providers serve each location. SERVICE_OFFERING connects that coverage record to a PLAN so the same plan can have different terms in different areas.',
      },
    ],
    evidence: 'Source files',
    sourcePath: 'adv_queries.txt',
  },
  {
    slug: 'Kittu-weather',
    route: 'kittu-weather',
    title: 'Kittu Weather',
    category: 'Apps',
    stack: 'JavaScript · Express · Leaflet',
    summary: 'A weather dashboard with forecasts, an interactive map, and a dedicated alerts view.',
    overview: 'Kittu Weather brings local forecasts, maps and severe weather alerts into one dashboard. Search for a city to plan the next few hours, compare the week ahead or explore conditions across nearby areas.',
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
