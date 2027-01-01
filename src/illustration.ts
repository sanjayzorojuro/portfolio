const ink = 'var(--ink, #181a1c)';
const paper = 'var(--paper, #f3f1e9)';
const blue = 'var(--blue, #224bff)';
const highlight = `var(--sheet-highlight, ${blue})`;


type Subject = 'database' | 'interface' | 'game' | 'ai' | 'vision' | 'chart' | 'weather' | 'files' | 'code';

function subjectFor(kind: string): Subject {
  const subject = kind.toLowerCase();
  if (/sql|data.?base|isp|internet.provider/.test(subject)) return 'database';
  if (/game|java adventure|2dmon/.test(subject)) return 'game';
  if (/vision|detection/.test(subject)) return 'vision';
  if (/chart/.test(subject)) return 'chart';
  if (/\bai\b|stress|chat|machine.learning/.test(subject)) return 'ai';
  if (/weather/.test(subject)) return 'weather';
  if (/file|automation|cli|nullify/.test(subject)) return 'files';
  if (/web|front|design|chronicle|interface|todo|netflix/.test(subject)) return 'interface';
  return 'code';
}

function glyph(subject: Subject): string {
  switch (subject) {
    case 'database':
      return `<path d="M8 8h374v48H8zM8 24h374M8 40h374M77 8v48m97-48v48m96-48v48"/><path d="M175 25h94v14h-94z" fill="${highlight}" fill-opacity=".21" stroke="none"/><path d="M20 17h34m39 0h50m48 0h42m51 0h39" opacity=".45"/>`;
    case 'game':
      return `<path d="M12 56h371M20 45h57v-8h65v8h67V30h76v15h68" opacity=".44"/><path d="M151 56V28h20v28m59-24v-9h18v9"/><path d="M157 19h8V9h-8z" fill="${highlight}" stroke="none"/><path d="M154 14h-10m24 0h10" stroke="${highlight}"/>`;
    case 'ai':
      return `<rect x="7" y="5" width="176" height="26" rx="5"/><rect x="124" y="38" width="231" height="26" rx="5" fill="${highlight}" fill-opacity=".17"/><path d="M20 15h119m-119 6h73m119 28h114m-173 7h142" opacity=".5"/>`;
    case 'vision':
      return `<rect x="7" y="4" width="374" height="60" rx="4"/><path d="M7 52h374M26 50l64-24 33 16 54-15 49 14 66-30 57 38" opacity=".30"/><rect x="118" y="14" width="48" height="35" fill="${highlight}" fill-opacity=".20" stroke="${blue}"/><rect x="256" y="14" width="50" height="39" stroke="${blue}"/><path d="M135 44V31m-10 7h20m132 9V31m-10 7h20"/><circle cx="135" cy="24" r="4"/><circle cx="277" cy="24" r="4"/>`;
    case 'chart':
      return `<path d="M16 5v51h350m-350-24h350m-350-17h350" opacity=".33"/><path d="M47 55V38h30v17m28 0V26h30v29m28 0V34h30v21m28 0V16h30v39m28 0V20h30v35m28 0V9h30v46" fill="${highlight}" fill-opacity=".24" stroke="${blue}"/>`;
    case 'weather':
      return `<path d="M16 31a10 10 0 0 1 12-9 13 13 0 0 1 25 2 8 8 0 1 1 3 15H27a9 9 0 0 1-11-8z" fill="${highlight}" fill-opacity=".17"/><path d="M78 46h288m-264-5 36-16 31 5 45-17 41 10 37-8 53 6" stroke="${highlight}"/><path d="M100 8v38m59-38v38m60-38v38m59-38v38m59-38v38" opacity=".22"/>`;
    case 'files':
      return `<path d="M7 55V16h66l18 8h60v31zM222 55V16h66l18 8h64v31z" fill="${highlight}" fill-opacity=".14"/><path d="M171 35h35m-8-7 8 7-8 7" stroke="${highlight}"/><path d="M22 33h48m-48 10h93m124-10h48m-48 10h93" opacity=".45"/>`;
    case 'interface':
      return `<rect x="7" y="4" width="374" height="60" rx="4"/><path d="M7 17h374M88 17v47m-69-33h54m-54 10h38m-38 10h53m98-20h67m-67 10h115m-115 10h94" opacity=".55"/><rect x="102" y="26" width="52" height="29" rx="2" fill="${highlight}" fill-opacity=".22" stroke="none"/>`;
    default:
      return `<path d="m25 22-14 12 14 12m35-25 14 13-14 12m-12-25-12 26" stroke="${highlight}"/><path d="M102 16h125m-125 14h197m-197 14h151m-151 14h75m39 0h108" opacity=".55"/>`;
  }
}

function logicIllustration(subject: Subject): string {
  const keywords = subject === 'database' ? ['SELECT', 'FROM', 'JOIN'] : ['INPUT', 'PROCESS', 'OUTPUT'];
  return `<g fill="${ink}" stroke="none" font-family="monospace" font-size="11" font-weight="700">
    ${keywords.map((keyword, index) => `<text x="5" y="${19 + index * 18}">${keyword}</text>`).join('')}
  </g>
  <rect x="74" y="8" width="207" height="15" rx="2" fill="${highlight}" fill-opacity=".22" stroke="none"/>
  <path d="M82 16h142m-140 18h96m16 0h89m-201 18h142m17 0h93" stroke-width="3" opacity=".38"/>`;
}

function dataIllustration(): string {
  return `<path d="M109 34h30m106 0h32" stroke="${highlight}"/>
  <g>
    <rect x="4" y="10" width="105" height="48" rx="3"/>
    <rect x="139" y="10" width="106" height="48" rx="3" fill="${highlight}" fill-opacity=".20" stroke="${highlight}"/>
    <rect x="277" y="10" width="104" height="48" rx="3"/>
  </g>
  <path d="M4 23h105m30 0h106m32 0h104"/>
  <path d="M14 33h43m-43 12h59m76-12h55m-55 12h67m72-12h54m-54 12h43" opacity=".40" stroke-width="2.5"/>`;
}

export function projectIllustration(kind: string, index: number): string {
  const subject = subjectFor(kind);
  const art = index === 1 ? logicIllustration(subject) : index === 2 ? dataIllustration() : glyph(subject);
  const label = subject === 'database' && index === 0
    ? `<text x="38" y="17" fill="${ink}" stroke="none" font-family="monospace" font-size="12" font-weight="700">SERVICE QUOTE</text>`
    : '';
  return `<svg class="layer-illustration" viewBox="0 0 620 150" fill="none" aria-hidden="true" focusable="false">
  <path class="sheet-edge" d="M41 124h468l72-107v10l-72 107H41z" fill="${ink}" fill-opacity=".12" stroke="${ink}" stroke-width="1.7" stroke-linejoin="round"/>
  <g transform="matrix(1 0 -.673 1 113 17)">
    <rect class="sheet-surface" width="468" height="107" fill="var(--sheet-fill, ${paper})" stroke="${ink}" stroke-width="2" vector-effect="non-scaling-stroke"/>
    ${label}
    <g class="sheet-art" transform="translate(39 25)" stroke="${ink}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${art}</g>
  </g>
</svg>`;
}
