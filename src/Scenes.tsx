import './scenes.css';

type Scene = 'projects'|'skills'|'more'|'contact'|'about';
const repeat=(n:number)=>Array.from({length:n},(_,i)=>i);

function Pavilion({x,y,s=1}:{x:number;y:number;s?:number}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-39 0H39L33 -18H-33Z" fill="var(--hill)"/>
    <path d="M-30 -18V-54H30V-18Z" fill="var(--surface)"/>
    {[-25,-8,9].map(n=><g key={n} transform={`translate(${n} -47)`}><rect width="15" height="25" fill="var(--glass)"/><path d="M5 0V25M10 0V25M0 9H15M0 16H15" strokeWidth=".9"/></g>)}
    <path d="M-41 -50Q0 -45 41 -50L46 -58H-46Z" fill="var(--orange)"/>
    <path d="M-49 -59Q-22 -59 0 -87Q22 -59 49 -59Q0 -50 -49 -59Z" fill="var(--roof)"/>
    {repeat(11).map(i=><path key={i} d={`M0 -85Q${i*3-15} -62 ${i*8-40} -57`} strokeWidth=".8"/>)}
    <path d="M0 -85V-98M-33 -18H33M-37 -11H37M-10 -18L-17 0H17L10 -18Z" fill="var(--surface)"/>
  </g>
}

export function Landscape({scene}:{scene:Scene}){
  const wind=scene==='skills';
  return <svg className={'vista vista-'+scene} viewBox="0 0 500 186" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <circle cx={scene==='more'?250:324} cy="77" r="54" fill="var(--orange)" stroke="none"/>
    <circle cx={scene==='more'?250:324} cy="77" r="60" strokeDasharray="1 6" stroke="var(--orange)"/>
    <g className="haze"><path d="M65 67H163a4 4 0 0 0 0-8h-39a4 4 0 0 1 0-8h74M77 76h49M368 52h88M395 44h39M45 67h9"/>
    <path d="M201 28q6 -2 10 5q2 -6 9 -7M223 44q6 -2 9 4q3 -6 10 -7"/></g>
    <path d="M24 149L100 118L136 124L211 77L296 133L371 87L471 149" fill="var(--hill)" stroke="none"/>
    <path d="M117 149L236 60H265L389 149" fill="var(--roof)"/>
    <path d="M182 100L236 60H265L323 102L271 80L282 100L248 77L221 103L227 84Z" fill="var(--surface)"/>
    <path d="M19 149L88 112L111 115L162 137L185 128L235 149L334 132L400 104L477 149" fill="var(--hill)"/>
    <path d="M8 149H492M26 158H132M337 158H455M154 171H288M353 172H378M64 168H106"/>
    {scene==='projects'&&<>
      <Pavilion x={117} y={149} s={.94}/><Pavilion x={392} y={149} s={.7}/>
      <path d="M143 152Q250 68 357 152H335Q250 89 165 152Z" fill="var(--orange)"/>
      <path d="M143 133Q250 49 357 133M143 140Q250 56 357 140" strokeWidth="3"/>
      {repeat(15).map(i=><path key={i} d={`M${143+214*i/14} ${129-168*i/14*(1-i/14)}v23`} strokeWidth="3"/>)}
    </>}
    {wind&&[115,364].map((x,i)=><g transform={`translate(${x} 149) scale(${i?1:.78})`} key={x}>
      <path d="M-30 0L-16 -81H16L30 0Z" fill="var(--surface)"/><path d="M-16 -81L0 -105L16 -81Z" fill="var(--roof)"/>
      <path d="M-8 0V-22H8V0M-24 -32H24" fill="var(--orange)"/>
      <g transform="translate(0 -81)"><g className="rotor">{[0,90,180,270].map(r=><g key={r} transform={`rotate(${r})`}><path d="M0 0V-62H14V-18H0" fill="var(--glass)"/><path d="M7 -18V-62M0 -51H14M0 -40H14M0 -29H14"/></g>)}</g><circle r="6" fill="var(--orange)"/></g>
    </g>)}
    {scene==='more'&&<g fill="var(--orange)" strokeWidth="2.5">
      <path d="M189 149L198 39H212L205 149ZM295 149L288 39H302L311 149Z"/>
      <path d="M162 28Q250 45 338 28L328 43Q250 55 172 43ZM176 62H324V72H176Z"/>
      <path d="M157 22Q250 39 343 22L338 30Q250 47 162 30ZM183 149V129H211V149ZM289 149V129H317V149Z" fill="var(--roof)"/>
      <path d="M243 46H257V62H243Z" fill="var(--glass)"/>
    </g>}
    {scene==='about'&&<><Pavilion x={388} y={148}/><Pavilion x={388} y={98} s={.8}/><Pavilion x={104} y={149} s={.6}/></>}
    {scene==='contact'&&<>
      <path strokeDasharray="4 6" className="trail" d="M35 136C183 93 40 43 67 104S206 112 282 65"/>
      <g className="plane"><path d="M224 40L408 7L300 102L279 62Z" fill="var(--surface)"/><path d="M279 62L408 7L300 102L304 71Z" fill="var(--roof)"/><path d="M304 71L408 7L347 105Z" fill="var(--glass)"/></g>
    </>}
    <g className="ripples"><path d="M114 164H194M251 159H313M323 166H406M205 180H262" stroke="var(--accent)"/></g>
  </svg>
}

export function PageTitle({scene,title}:{scene:Scene;title:string}){
  return <div className="page-title"><h1>{title}</h1><Landscape scene={scene}/></div>
}
