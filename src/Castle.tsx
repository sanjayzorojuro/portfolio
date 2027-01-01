import { memo, useEffect, useRef, useState } from 'react';
import './castle.css';

// Local coordinates are east, elevation and south. Project the model orthographically
// so even a small device can render it without a WebGL context.
type Point = [number, number, number];
type Surface = { lines: Point[][]; fill: string; stroke: string; width: number };
const ink = 'var(--ck)', wall = 'var(--cw)', shade = 'var(--cs)', trim = 'var(--ct)';
const blue = 'var(--cb)', deep = 'var(--cd)', windowColor = 'var(--cl)';
const seq = (n: number) => Array.from({length:n}, (_,i)=>i);

function tower(x:number,z:number,r:number,levels:number,base:number,gate=false) {
  const shapes: Surface[] = [];
  const draw = (lines: Point[][],fill='none',stroke=ink,width=1.4) => shapes.push({lines,fill,stroke,width});
  const poly = (pts:Point[],fill:string,w=1.4) => draw([[...pts,pts[0]!]],fill,ink,w);
  const p = (u:number,y:number,v:number):Point => [x+u,y,z+v];
  const sides = [false,true].map(right=>(u:number,y:number,v:number)=>right?p(v,y,u):p(u,y,v));
  function slab(b:number,y:number,h:number,color:string) {
    sides.forEach((f,i)=>poly([f(-b,y,b),f(b,y,b),f(b,y+h,b),f(-b,y+h,b)],i && color===wall?shade:color));
    poly([p(-b,y+h,-b),p(b,y+h,-b),p(b,y+h,b),p(-b,y+h,b)],color);
  }
  const radius = (k:number)=>r*(1.22-.39*k);
  sides.forEach((f,i)=>{
    const block=(u:number,k:number)=>f(u*radius(k),-k*base,radius(k));
    poly([block(-1,0),block(1,0),block(1,1),block(-1,1)],i?'var(--cr)':shade);
    const rows = Math.ceil(base/13);
    draw(seq(rows).flatMap(j=>[[block(-1,j/rows),block(1,j/rows)],
      ...seq(5).map(n=>{const u= (n+.25+.5*(j%2))*.4-1;return [block(u,j/rows),block(u,(j+1)/rows)]})]),'none',ink,.75);
    poly([block(-1,.85),block(1,.85),block(1,1),block(-1,1)],ink);
  });
  slab(r*1.3,0,6,wall);
  let y=6;
  for(let level=0;level<levels;level++) {
    const b = r-level*10, height = levels===4?43:32;
    const roof = b+18, eave=y+height, last = level===levels-1;
    slab(b,y,height,wall);
    sides.forEach((f,i)=>{
      const panel=(a:number,c:number,l:number,t:number,color:string)=>poly([f(a,l,b),f(c,l,b),f(c,t,b),f(a,t,b)],color,1);
      panel(-b,b,eave-6,eave,ink);
      const n=b>44?5:3;
      const span=(2*b-8)/n;
      seq(n).forEach(j=>{
        const a=-b+4+j*span,c=a+span-4;
        if(!i && gate && j===1){panel(a-6,c+8,y,eave-5,ink);return}
        panel(a,c,y+6,eave-10,windowColor);
        draw([...[.25,.5,.75].map(k=>[f(a+(c-a)*k,y+6,b),f(a+(c-a)*k,eave-10,b)]),
          [f(a,y+height*.47,b),f(c,y+height*.47,b)]],'none',ink,.95);
      });
      panel(-b,-b+3,y,eave,ink);
      panel(b-3,b,y,eave,ink);
      const railing=b+9;
      draw(seq(10).map(j=>[f((j/4.5-1)*railing,y,railing),f((j/4.5-1)*railing,y+10,railing)]),'none',ink,1.8);
      draw([3,9].map(k=>[f(-railing,y+k,railing),f(railing,y+k,railing)]),'none',trim,2.4);
    });
    const peak = eave + (last?b*.85:23);
    const ridge = last ? b*.7 : b-8;
    sides.forEach((f,i)=>{
      const edge = (u:number,k:number,drop=0)=>{
        const top = last?(i?0:ridge):ridge;
        const back = last?(i?ridge:0):ridge;
        return f(u*(roof+(top-roof)*k), eave+(peak-eave)*(.54*k+.46*k*k)+9*u**4*(1-k)-drop,roof+(back-roof)*k);
      };
      const n = Math.ceil(roof/3);
      const curve=(k:number,drop=0)=>seq(13).map(j=>edge(j/6-1,k,drop));
      poly([...curve(0),...curve(0,5).reverse()],ink);
      poly([...curve(0),...curve(1).reverse()],i?deep:blue);
      draw(seq(n).map(j=>[edge(j*2/n-1,0),edge(j*2/n-1,.5),edge(j*2/n-1,1)]),'none',i?blue:deep,1.15);
      draw([curve(0),curve(1)],'none',ink,2.4);
      draw([curve(0,2)],'none',wall,1);
      if(!last && !i && b>40){
        const g=(u:number,h:number)=>f(u,h+eave,b+3);
        poly([g(-26,3),g(0,27),g(26,3)],wall);
        draw([[-1,1].map(k=>g(k*13,7)), ...seq(5).map(j=>[g((j-2)*4,8),g((j-2)*4,18-Math.abs(j-2)*3)])],'none',ink,2);
        draw([[g(-30,6),g(-21,9),g(0,29),g(21,9),g(30,6)]],'none',ink,4);
      }
    });
    if(last){
      draw([[p(-ridge-3,peak+4,0),p(-ridge,peak,0),p(ridge,peak,0),p(ridge+3,peak+4,0)]],'none',ink,5);
      draw([[p(0,peak,0),p(0,peak+26,0)]],'none',ink,2);
      poly([p(0,peak+24,0),p(27,peak+21,0),p(19,peak+17,0),p(26,peak+12,0),p(0,peak+13,0)],trim,1);
    } else {
      slab(b+2,peak-4,6,wall);
      y=peak+2;
    }
  }
  return shapes;
}
function bridge(x:number,z:number) {
  const points=(t:number,s:number,h=0):Point=>[x*t+s*Math.sign(z), 5+h, z*t-s*Math.sign(x)];
  const rail = (s:number)=>[points(.38,s,12),points(.93,s,12)];
  return [
    {lines:[[points(.38,-12),points(.38,12),points(.93,12),points(.93,-12),points(.38,-12)]],fill:wall,stroke:ink,width:3},
    {lines:seq(11).map(n=>[points(n/20+.38,-12),points(n/20+.38,12)]),fill:'none',stroke:ink,width:1},
    {lines:[-12,12].flatMap(s=>seq(9).map(n=>[points(n/16+.38,s),points(n/16+.38,s,14)])),fill:'none',stroke:ink,width:2},
    {lines:[rail(12),rail(-12)],fill:'none',stroke:trim,width:3},
  ];
}
const wings = [
  {category:'AI',title:'AI & ML',x:32,y:66,target:[-40,185,28] as Point, model:tower(0,0,59,4,126)},
  {category:'Gaming',title:'Gaming',x:10,y:415,target:[-155,10,130] as Point, model:[...bridge(-155,130),...tower(-155,130,37,2,78)]},
  {category:'Web',title:'Web',x:514,y:108,target:[190,96,-70] as Point,model:[...bridge(190,-70),...tower(190,-70,39,2,84)]},
  {category:'Database',title:'Database',x:482,y:465,target:[110,-15,190] as Point,model:[...bridge(110,190),...tower(110,190,42,1,72,true)]},
];
function project(yaw:number,pitch:number){
  const s=Math.sin(yaw),c=Math.cos(yaw),a=Math.sin(pitch),b=Math.cos(pitch);
  return ([x,y,z]:Point)=> Math.round((340+x*c-z*s)*10)/10+','+Math.round((294+(x*s+z*c)*a-y*b)*10)/10;
}
const flat=project(.52,.4);
function path(surface:Surface,projection:typeof flat){
  return surface.lines.map(line=>'M'+line.map(projection).join(' ')).join('');
}
const surfaces=wings.flatMap(w=>w.model);
const leader=(w:typeof wings[number],projection:typeof flat)=>{
  const left=w.x<340;
  return 'M'+(w.x+(left?130:0))+','+(w.y+23)+'h'+(left?28:-28)+'L'+projection(w.target);
};
function Castle() {
  const ref=useRef<SVGSVGElement>(null);
  const [eclipse,setEclipse]=useState(false);
  useEffect(()=>{
    const svg=ref.current!;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const nodes=svg.querySelectorAll('path[data-surface]');
    const lines=svg.querySelectorAll('path[data-leader]');
    let frame=0,dx=0,dy=0,yaw=.52,pitch=.4;
    function update(){
      frame=0;
      const rect=svg.getBoundingClientRect();
      if(rect.bottom<0 || rect.top>innerHeight || reduce.matches)return;
      const target=.52+dx*.17;
      const angle=.4+dy*.065+Math.max(0,-rect.top/rect.height)*.1;
      yaw+=(target-yaw)*.19;
      pitch+=(angle-pitch)*.19;
      const projection=project(yaw,pitch);
      nodes.forEach((node,i)=>node.setAttribute('d',path(surfaces[i]!,projection)));
      lines.forEach((node,i)=>node.setAttribute('d',leader(wings[i]!,projection)));
      if(Math.abs(target-yaw)+Math.abs(angle-pitch)>.001)schedule();
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(update)}
    function move(e:PointerEvent){
      const rect=svg.getBoundingClientRect();
      dx=2*(e.clientX-rect.left)/rect.width-1;
      dy=2*(e.clientY-rect.top)/rect.height-1;
      schedule();
    }
    function reset(){dx=dy=0;schedule()}
    svg.addEventListener('pointermove',move);
    svg.addEventListener('pointerleave',reset);
    window.addEventListener('scroll',schedule,{passive:true});
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      svg.removeEventListener('pointermove',move);
      svg.removeEventListener('pointerleave',reset);
    };
  },[]);
  return <svg ref={ref} className="castle-map" viewBox="0 0 680 530" role="group" aria-label="Explore projects by category">
    <g fill="none" stroke="currentColor" opacity=".2" strokeDasharray="4 6">
      <ellipse cx="340" cy="369" rx="314" ry="134"/>
      <ellipse cx="340" cy="369" rx="296" ry="121"/>
      <path d="M340 2V520M30 258L644 465M26 468L642 255"/>
    </g>
    <g role="button" tabIndex={0} aria-label="Toggle eclipse" aria-pressed={eclipse} className="castle-sun" onClick={()=>setEclipse(!eclipse)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setEclipse(!eclipse)}}}>
      <circle cx="426" cy="129" r="87" fill="var(--ct)"/>
      <circle cx="426" cy="129" r="94" fill="none" stroke="var(--ct)" strokeDasharray="1 6" strokeWidth="3"/>
      <circle className="castle-moon" cx="426" cy="129" r="81" fill="#182039"/>
    </g>
    <g className="castle-cloud" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" opacity=".65">
      <path d="M80 166h112a5 5 0 0 0 0-10h-59a5 5 0 0 1 0-10h123M42 176h83m-68-10h11M443 85h102a5 5 0 0 0 0-10h-36M561 85h44"/>
    </g>
    {wings.map(w=><a key={w.category} href={'./projects/?category='+w.category} aria-label={'Browse '+w.title+' projects'}>
      <g className="castle-wing" strokeLinejoin="round" strokeLinecap="round">
        {w.model.map((s,i)=><path key={i} data-surface="" d={path(s,flat)} fill={s.fill} stroke={s.stroke} strokeWidth={s.width}/>)}
      </g>
      <path data-leader="" d={leader(w,flat)} fill="none" stroke="currentColor" strokeWidth="1.6"/>
      <g className="castle-tab" transform={`translate(${w.x},${w.y})`}>
        <rect x="-4" y="-19" width="138" height="84" fill="transparent"/>
        <rect x="3" y="4" width="130" height="46" rx="5" fill="currentColor"/>
        <rect width="130" height="46" rx="5" fill="var(--cw)" stroke="currentColor" strokeWidth="2"/>
        <text x="12" y="29" fill="var(--ck)" fontSize="18" fontWeight="600">{w.title}</text>
        <path d="M105 29l12-12m-11 0h11v11" fill="none" stroke="var(--ck)" strokeWidth="2"/>
      </g>
    </a>)}
  </svg>;
}

export default memo(Castle);
