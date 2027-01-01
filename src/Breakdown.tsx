import {useState} from 'react';
import './breakdown.css';

const ink='#132039', blue='#3157ec', cream='#fffcef', gold='#ffcc57', mint='#95e2c3', coral='#ff784e';
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
type Step=0|1|2;
type Plan={name:string;speed:string;price:string;areas:string};

function Mines({step}:{step:Step}){
  const [r,set]=useState(105);
  return <>
    <svg viewBox="0 0 560 260" aria-hidden="true" style={{background:'#17213c'}}>
      <defs><radialGradient id="torch"><stop stopColor={gold} stopOpacity=".9"/><stop offset="1" stopColor={gold} stopOpacity="0"/></radialGradient></defs>
      {range(8).map(i=><g key={i}>{range(18).map(j=><rect key={j} x={j*32} y={i*33} width="30" height="31" fill={(i+j)%3?'#25304b':'#303b59'}/>)}</g>)}
      <path fill="#10192e" d="M0 0H560V73H509V52H460V83H446V42H343V58H330V40H185V90H165V60H116V48H56V103H0Z"/>
      <path fill="#755553" stroke={ink} strokeWidth="4" d="M0 166H171V201H341V165H421V132H560V260H0Z"/>
      <path fill="none" stroke={mint} strokeWidth="8" d="M0 167H171M171 201H341M341 166H421M421 133H560"/>
      {range(15).map(i=><path key={i} fill="#a47861" d={`M${i*41} ${215+i%3*12}h22v8h-22Z`}/>)}
      <path fill={gold} d="M455 128V94H508V128Z" stroke={ink} strokeWidth="4"/><path d="M455 107H508M481 103V116" stroke={ink} strokeWidth="5"/>
      <g transform="translate(238 141)" stroke={ink} strokeWidth="3"><path d="M0 55V26H31V55H20V44H13V55Z" fill={blue}/><rect x="0" y="4" width="31" height="24" fill="#ffd4a5"/><path d="M-4 9V-1H4V-8H28V0H34V9Z" fill={coral}/><path d="M23 13V20M31 32H48V4" fill="none"/></g>
      {step===0&&<path className="route" d="M54 143Q98 53 151 114T263 126T380 114L443 88" stroke={gold} strokeWidth="4" fill="none" strokeDasharray="7 8"/>}
      {step===1&&<><mask id="night"><rect width="560" height="260" fill="white"/><circle cx="286" cy="138" r={r} fill="black"/></mask><rect width="560" height="260" fill="#050b1a" opacity=".96" mask="url(#night)"/><circle cx="286" cy="138" r={r} fill="url(#torch)"/></>}
      <path className="flame" fill={gold} d="M286 148Q270 140 289 112Q306 138 286 148"/>
      {step===2&&<g fill={cream}><rect x="30" y="26" width="500" height="207" rx="9" fill={ink} stroke={mint} strokeWidth="3"/><text x="60" y="74" fill={mint}>SAVE SLOT 01</text>{['Map        Cave','Position   238, 141','Inventory  Torch + key','Health     80 / 100'].map((v,i)=><text key={v} style={{whiteSpace:'pre'}} x="60" y={111+30*i}>{v}</text>)}<path d="M422 110L443 131L483 87" fill="none" stroke={mint} strokeWidth="9"/></g>}
    </svg>
    {step===1&&<label>Light radius<input type="range" min="44" max="285" value={r} onChange={e=>set(+e.target.value)}/></label>}
  </>
}

function Site({step}:{step:Step}){
  return <svg viewBox="0 0 560 280" aria-hidden="true" style={{background:'#dcecf6'}}>
    <g stroke={ink} strokeWidth="3" fill="none">
      <path d="M55 221V16H74V221M14 42H372V25H14ZM74 25L157 15L243 25M321 42V80L301 101H341L321 80"/>
      {range(5).map(i=><path key={i} d={`M55 ${42+34*i}l19 17-19 17`}/>)}
      <path fill="#94a8c7" d="M0 210V140H114V107H226V210M382 210V114H465V88H560V210"/>
      <path strokeWidth="12" stroke="#63799e" d="M0 168H218M0 192H218M390 146H560M390 180H560"/>
      <path fill="#b9b8ac" d="M0 210H560V281H0Z"/>
      {[157,351].map((x,i)=><g key={x} transform={`translate(${x} 101)`}>
        <path d="M-20 83L-22 152H-6L0 104L9 152H25L19 83Z" fill={ink}/>
        <path d="M-28 89L-26 46L-39 93H-50L-39 36L-16 24H16L39 36L50 93H39L26 46L28 89Z" fill={i?blue:coral}/>
        {!i&&<path stroke={cream} strokeWidth="8" d="M-16 32L0 61L16 32M-28 73H28"/>}
        <circle r="20" fill="#f5b583"/>{!i&&<path fill={gold} d="M-26 0Q-22 -44 22 -19L27 0Z"/>}
        {step===1&&<><rect x="-60" y="-38" width="120" height="199" stroke={i?'#ac2716':'#006341'} strokeWidth="4"/><rect x="-62" y="-68" width={i?154:124} height="30" stroke="none" fill={i?'#ac2716':'#006341'}/><text x="-54" y="-46" fill="white" stroke="none">{i?'No helmet':'Helmet'}</text></>}
      </g>)}
    </g>
    {step===0&&<><rect x="15" y="15" width="116" height="35" rx="6" fill={ink}/><circle className="flame" cx="34" cy="33" r="7" fill={coral}/><text x="50" y="40" fill={cream}>DEMO</text><path className="scan" d="M0 55H560" stroke={blue} strokeWidth="3"/></>}
    {step===2&&<g><rect x="21" y="20" width="518" height="240" rx="12" fill={ink}/><text x="50" y="65" fill={mint}>EVENT LOG</text>{['09:12   Missing helmet','09:19   Missing vest','09:23   Possible fall'].map((v,i)=><g key={v}><circle cx="58" cy={107+i*54} r="7" fill={i===2?coral:gold}/><text x="82" y={114+i*54} fill={cream}>{v}</text></g>)}</g>}
  </svg>
}

function Letter({step}:{step:Step}){
  const [draft,set]=useState('Remember how this all started?');
  return <div className="postcard">
    <svg viewBox="0 0 560 270" fill={cream} stroke={ink} strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
      <path fill="#ab9ae5" d="M105 115L280 8L455 115V254H105Z"/>
      <g className="letter">
        <rect x="133" y="31" width="294" height="193" rx="5"/>
        {step===0?<g fill={ink} stroke="none"><text x="155" y="68">Dear future me,</text>{range(3).map(i=><text key={i} x="155" y={101+i*25} style={{fontSize:17}}>{draft.slice(i*23,i*23+23)}</text>)}</g>:step===1?<g><circle cx="280" cy="100" r="53" fill={gold}/><path className="hand" d="M280 100V58" strokeWidth="5"/><path d="M280 100L306 118" strokeWidth="6"/></g>:<g><path fill={mint} d="M186 75H257L275 92H374V146H186Z"/><text x="215" y="129" stroke="none" fill={ink}>vault.json</text></g>}
      </g>
      <path fill="#91b7ff" d="M105 115L280 206L455 115V254H105Z"/><path fill="#bdd1ff" d="M105 254L280 161L455 254Z"/>
      <circle cx="280" cy="194" r="25" fill={coral}/><path d="M270 190V184A10 10 0 0 1 290 184V190M267 190H293V208H267Z"/>
    </svg>
    {step===0&&<label>Preview a line<input maxLength={66} value={draft} onChange={e=>set(e.target.value)}/></label>}
  </div>
}

function Messages({step}:{step:Step}){
  const [choice,pick]=useState(0);
  const samples=[['My syllabus feels overwhelming.','Syllabus','Which topic would you like to start with?'],['My family expects a lot.','Outside pressure','What feels hardest about those expectations?']][choice]!;
  return <div className="dialog-demo">
    {step===0?<><p>{samples[0]}</p><p>{samples[2]}</p></>:step===1?<><p>{samples[0]}</p><b>↓ FastAPI</b><p>{samples[1]} → Gemini</p></>:<code>POST · Example request<br/><br/>session_id: demo<br/>message: {samples[0]}<br/>history: []<br/><br/>Response → {samples[1]}</code>}
    <div>{['Study','Family'].map((x,i)=><button key={x} className="btn" aria-pressed={choice===i} onClick={()=>pick(i)}>{x}</button>)}</div>
  </div>
}

function Broadband({step,offer,plans}:{step:Step;offer:Plan;plans:readonly Plan[]}){
  const score=(p:Plan)=>parseInt(p.speed)/parseInt(p.price.slice(1));
  return <svg viewBox="0 0 560 265" aria-hidden="true">
    {step===0?<g stroke={ink} strokeWidth="3">
      <path d="M90 217A190 190 0 0 1 470 217" fill="none" stroke="#bfcbed" strokeWidth="28"/>
      <path d="M90 217A190 190 0 0 1 470 217" fill="none" stroke={blue} strokeWidth="28" pathLength="300" strokeDasharray={parseInt(offer.speed)+' 300'} style={{transition:'stroke-dasharray .6s'}}/>
      <path d="M280 217L125 217" stroke="currentColor" strokeWidth="6" style={{transformOrigin:'280px 217px',transform:'rotate('+parseInt(offer.speed)*.6+'deg)',transition:'transform .6s'}}/>
      <circle cx="280" cy="217" r="13" fill={gold}/><text x="280" y="133" fill="currentColor" stroke="none" textAnchor="middle">{offer.speed}</text>
    </g>:step===1?[...plans].sort((a,b)=>score(b)-score(a)).map((p,i)=><g key={p.name} transform={`translate(18 ${i*72+50})`}>
      <text fill="currentColor" y="18">{p.name}</text><rect x="155" width={score(p)*840} height="26" rx="4" fill={p===offer?coral:blue}/><text x="429" y="19" fill="currentColor">{score(p).toFixed(3)}</text></g>):<g stroke={ink} strokeWidth="2">
      <path d="M135 76V147H422V76M280 147V178" fill="none" stroke="currentColor" strokeDasharray="7 8" className="route"/>
      {['PLAN','PROVIDER_AREA','SERVICE_OFFERING'].map((s,i)=><g key={s} transform={`translate(${[20,310,165][i]} ${i===2?178:24})`}><rect width="230" height="64" rx="9" fill={[mint,gold,'#cbbaff'][i]}/><text x="115" y="40" textAnchor="middle" stroke="none" fill={ink}>{s}</text></g>)}
    </g>}
  </svg>
}

function Weather({step}:{step:Step}){
  return <svg viewBox="0 0 560 260" fill={cream} stroke={ink} strokeWidth="3" aria-hidden="true">
    {step===1&&<path d="M14 50L180 16L362 45L545 15V210L362 244L180 214L14 245ZM180 16V214M362 45V244" fill={mint}/>}
    <circle cx="244" cy="105" r="68" fill={step===2?ink:gold}/>
    <path className="cloudlet" d="M175 185Q118 140 205 122Q240 56 314 98Q384 80 393 137Q457 145 414 185Z"/>
    {step===0&&<path d="M216 197L200 224M261 197L245 224M306 197L290 224" stroke={blue} strokeWidth="6"/>}
    {step===1&&<path d="M280 176Q206 79 280 72Q354 79 280 176ZM269 107A11 11 0 1 0 291 107A11 11 0 1 0 269 107" fill={coral}/>}
    {step===2&&<path d="M267 60Q210 132 308 128Q235 160 214 110Z" fill={gold}/>}
  </svg>
}

export default function Breakdown({kind,step,offer,plans}:{kind:string;step:Step;offer:Plan;plans:readonly Plan[]}){
  return <div className={'demo-stage demo-'+kind}>
    {kind==='game'?<Mines step={step}/>:kind==='vision'?<Site step={step}/>:kind==='web'?<Letter step={step}/>:kind==='chat'?<Messages step={step}/>:kind==='database'?<Broadband step={step} offer={offer} plans={plans}/>:<Weather step={step}/>}
  </div>
}
