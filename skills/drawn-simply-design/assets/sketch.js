/* Wobbly double-stroke boxes (.sk), marker underlines (.hl), arrows (svg[data-arrow]).
   Seeded, so every render is identical. */
(function(){
const NS='http://www.w3.org/2000/svg';let seed=7;
const rnd=a=>{seed=(seed*16807)%2147483647;return(seed/2147483647*2-1)*a};
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const P=(x,y)=>x.toFixed(1)+' '+y.toFixed(1);
function box(w,h,r,j){
  r=Math.min(r,w/2,h/2);
  const q=(x,y)=>P(x+rnd(j),y+rnd(j));
  const side=(x1,y1,x2,y2)=>'C'+q(x1+(x2-x1)/3,y1+(y2-y1)/3)+' '+q(x1+(x2-x1)*2/3,y1+(y2-y1)*2/3)+' '+q(x2,y2);
  return 'M'+q(r,0)+side(r,0,w-r,0)+'Q'+q(w,0)+' '+q(w,r)+side(w,r,w,h-r)+'Q'+q(w,h)+' '+q(w-r,h)
    +side(w-r,h,r,h)+'Q'+q(0,h)+' '+q(0,h-r)+side(0,h-r,0,r)+'Q'+q(0,0)+' '+q(r,0);
}
function draw(){
  seed=7;
  document.querySelectorAll('svg.sk-bg').forEach(e=>e.remove());
  document.querySelectorAll('.sk').forEach(n=>{
    const w=n.offsetWidth,h=n.offsetHeight,cs=getComputedStyle(n);
    const f=cs.getPropertyValue('--f').trim()||'#fff',s=cs.getPropertyValue('--s').trim()||'#2b2a35';
    const r=+cs.getPropertyValue('--r')||(n.matches('.pill,.tag')?22:18),d=cs.getPropertyValue('--dash').trim();
    const g=el('svg',{class:'sk-bg'});
    el('path',{d:box(w,h,r,.6),fill:f,stroke:'none'},g);
    for(let i=0;i<(d?1:2);i++)el('path',{d:box(w,h,r,1.4),fill:'none',stroke:s,'stroke-width':d?2.4:2.6,'stroke-linecap':'round','stroke-dasharray':d||'none'},g);
    n.prepend(g);
  });
  document.querySelectorAll('.hl').forEach(n=>{
    const w=n.offsetWidth,h=n.offsetHeight,c=getComputedStyle(n).getPropertyValue('--hl').trim()||'#f5c842';
    n.style.isolation='isolate';
    const g=el('svg',{class:'sk-bg',style:'position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;z-index:-1'});
    const y=h*.83;
    for(let i=0;i<2;i++)el('path',{d:`M${P(-2,y+rnd(3))}C${P(w*.3,y+rnd(7))} ${P(w*.7,y+rnd(7))} ${P(w+2,y-3+rnd(3))}`,fill:'none',stroke:c,'stroke-width':14,'stroke-linecap':'butt'},g);
    n.prepend(g);
  });
  /* <svg data-arrow="x1,y1 x2,y2" data-bend="30" width=.. height=..></svg> */
  document.querySelectorAll('svg[data-arrow]').forEach(s=>{
    s.innerHTML='';s.style.overflow='visible';
    const[x1,y1,x2,y2]=s.dataset.arrow.split(/[ ,]+/).map(Number),b=+s.dataset.bend||0;
    const L=Math.hypot(x2-x1,y2-y1),cx=(x1+x2)/2-(y2-y1)/L*b,cy=(y1+y2)/2+(x2-x1)/L*b;
    const c=s.dataset.color||'#2b2a35',a=Math.atan2(y2-cy,x2-cx);
    const st={fill:'none',stroke:c,'stroke-width':2.6,'stroke-linecap':'round'};
    el('path',{d:`M${P(x1,y1)}Q${P(cx+rnd(3),cy+rnd(3))} ${P(x2,y2)}`,...st},s);
    el('path',{d:`M${P(x2-13*Math.cos(a-.5),y2-13*Math.sin(a-.5))}L${P(x2,y2)}L${P(x2-13*Math.cos(a+.5),y2-13*Math.sin(a+.5))}`,...st},s);
  });
}
document.fonts.ready.then(()=>Promise.all([...document.fonts].map(f=>f.load().catch(()=>{})))).then(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))).then(()=>{draw();document.documentElement.dataset.ready=1});
window.sketch=draw;
})();
