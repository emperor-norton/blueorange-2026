/* blueorange.com — pixel wake for hero bands (home, case studies): a soft, dithered trail that follows the pointer and fades.
   Listens on #hero, draws on #fx (sized to the canvas, so it can cover just the colored part of a band).
   Pointer devices only; off for touch and prefers-reduced-motion. */
(function(){
const hero=document.getElementById('hero'),cv=document.getElementById('fx');
if(!hero||!cv)return;
const ctx=cv.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P={cell:3,size:.8,fade:.15,int:.3,depth:1.2};            // size multiplier, fade 0..1 (higher = lingers longer)
let W=0,H=0,cols=0,rows=0,img=null,data=null,A=null,Bf=null,last=null,running=false,lastT=0,acc=0;
const B8=(()=>{const m=[[0]];let n=1;while(n<8){const k=n*2,o=Array.from({length:k},()=>Array(k).fill(0));for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=m[y][x]*4;o[y][x]=v;o[y][x+n]=v+2;o[y+n][x]=v+3;o[y+n][x+n]=v+1}m.length=0;o.forEach(r=>m.push(r));n=k}return m.flat().map(v=>(v+.5)/64)})();
function size(){
  const r=cv.getBoundingClientRect();W=r.width;H=r.height;
  cols=Math.ceil(W/P.cell);rows=Math.ceil(H/P.cell);
  cv.width=cols;cv.height=rows;img=ctx.createImageData(cols,rows);data=img.data;
  A=new Float32Array(cols*rows);Bf=new Float32Array(cols*rows);ctx.clearRect(0,0,cols,rows);
}
function stamp(px,py,rad,amt){            // soft round blob into the field (grid units)
  const x0=Math.max(0,Math.floor(px-rad)),x1=Math.min(cols-1,Math.ceil(px+rad)),y0=Math.max(0,Math.floor(py-rad)),y1=Math.min(rows-1,Math.ceil(py+rad));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const d=Math.hypot(x-px,y-py);if(d<rad){const f=1-d/rad;const i=y*cols+x;A[i]=Math.min(1.15,A[i]+f*f*amt)}}
}
function kick(){if(!running){running=true;lastT=0;requestAnimationFrame(frame)}}
function frame(now){
  if(now-lastT<33){requestAnimationFrame(frame);return}   // ~30 fps: calm, and cheaper
  lastT=now;
  // spread + decay: each tick the wake bleeds into its neighbours (liquid) and fades (smooth, no flicker)
  const decay=.90+P.fade*.085;let alive=false;
  for(let y=0;y<rows;y++){
    for(let x=0;x<cols;x++){
      const i=y*cols+x;
      const l=x>0?A[i-1]:A[i],r=x<cols-1?A[i+1]:A[i],u=y>0?A[i-cols]:A[i],d=y<rows-1?A[i+cols]:A[i];
      let v=(A[i]*.6+(l+r+u+d)*.1)*decay;
      if(v<.01)v=0;else alive=true;
      Bf[i]=v;
      const thr=B8[(y&7)*8+(x&7)];
      let a=0,c=255;
      if(v>0){ const q=Math.floor(v*4)/4;                  // 4 tone steps: posterised, so the edge moves in whole pixels
               if(q+.3>thr){ a=(.08+Math.min(.10,v*.10))*P.int }               // light tone: the body of the wake
               else if(P.depth>0){ const thr2=B8[((y+3)&7)*8+((x+5)&7)];       // dark tone: a shadow fringe in the gaps and at the rim
                 if(v+.12>thr2){ c=0; a=.11*Math.min(1,v*3)*P.depth*P.int } } }
      const o=i*4;data[o]=c;data[o+1]=c;data[o+2]=c;data[o+3]=Math.round(Math.min(1,a)*255);
    }
  }
  const t=A;A=Bf;Bf=t;
  ctx.putImageData(img,0,0);
  if(alive&&!reduce)requestAnimationFrame(frame);else{running=false;ctx.clearRect(0,0,cols,rows)}
}
function pos(e){const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
hero.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||reduce)return;
  const[x,y]=pos(e);
  if(last){const dx=x-last[0],dy=y-last[1],d=Math.hypot(dx,dy);
    if(d>0){const steps=Math.max(1,Math.ceil(d/(P.cell*.7)));
      const rad=(5+Math.min(6,d/12))*P.size*(10/P.cell);          // faster stroke = fatter wake
      for(let s=1;s<=steps;s++)stamp((last[0]+dx*s/steps)/P.cell,(last[1]+dy*s/steps)/P.cell,rad,.5);
      kick()}}
  last=[x,y];
});
hero.addEventListener('pointerleave',()=>{last=null});
hero.addEventListener('pointerdown',e=>{if(reduce)return;const[x,y]=pos(e);stamp(x/P.cell,y/P.cell,10*P.size*(10/P.cell),.9);kick()});
const ro=new ResizeObserver(()=>size());ro.observe(hero);ro.observe(cv);
size();
})();
