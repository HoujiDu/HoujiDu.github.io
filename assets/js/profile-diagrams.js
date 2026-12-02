// Concept plates. All weights and basis angles are illustrative, independent of study results.
const inks = {
  dark: { ink: '#fff0d7', muted: '#bbcebd', teal: '#a3d8be', fill: '#6fae9270', gold: '#f2bb78', grid: '#9ac0a537' },
  light: { ink: '#254941', muted: '#506b5b', teal: '#2c7367', fill: '#8ab6a4a8', gold: '#bc7b27', grid: '#507e642c' }
};

function segment(ctx, points, color, width = 1) {
  ctx.beginPath();
  points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}
function label(ctx, str, x, y, color, size = 15, align = 'left') {
  ctx.fillStyle = color;
  ctx.font = size + 'px "DM Sans", sans-serif';
  ctx.textAlign = align;
  ctx.fillText(str, x, y);
}
function dot(ctx,x,y,r,color) {
  ctx.beginPath(); ctx.arc(x,y,r,0,2*Math.PI); ctx.fillStyle=color; ctx.fill();
}
function spectrum(t) { return [1-.75*t, t/4, t/4, t/4]; }
export function entropy(t) {
  return -spectrum(t).reduce((sum,p) => p > 0 ? sum+p*Math.log2(p) : sum, 0);
}
function drawSpectrum(ctx,t,c) {
  const weights = spectrum(t);
  const left = 46, base = 195, top = 56;
  label(ctx,'Schmidt weights',left,30,c.ink,19);
  label(ctx,'Entropy (bits)',346,30,c.ink,19);
  for (const y of [top, top+(base-top)/2, base]) {
    segment(ctx,[[left,y],[264,y]],c.grid);
    segment(ctx,[[346,y],[592,y]],c.grid);
  }
  weights.forEach((p,i) => {
    const x = left+14+i*52;
    const h = p*(base-top);
    ctx.fillStyle = i ? c.fill : c.gold;
    ctx.fillRect(x,base-h,29,h);
    segment(ctx,[[x,base-h],[x+29,base-h]],i ? c.teal : c.gold,2);
    label(ctx,String(i+1),x+14,218,c.muted,15,'center');
  });
  segment(ctx,[[left,base],[264,base]],c.muted);
  label(ctx,'1',left-8,top+5,c.muted,14,'right');
  label(ctx,'0',left-8,base+4,c.muted,14,'right');
  label(ctx,'2',337,top+5,c.muted,14,'right');
  label(ctx,'0',337,base+4,c.muted,14,'right');
  const point = x => [346+246*x,base-(base-top)*entropy(x)/2];
  const curve = Array.from({length:121},(_,i)=>point(i/120));
  segment(ctx,curve,c.teal,3);
  segment(ctx,[[346,base],[592,base]],c.muted);
  const [x,y] = point(t);
  ctx.setLineDash([4,5]); segment(ctx,[[x,base],[x,y]],c.gold,1.4); ctx.setLineDash([]);
  dot(ctx,x,y,6,c.gold);
  label(ctx,'Concentrated',346,219,c.muted,14);
  label(ctx,'Uniform',592,219,c.muted,14,'right');
}
function vector(ctx,x,y,angle,len,color) {
  const dx=Math.cos(angle), dy=-Math.sin(angle);
  const ex=x+dx*len, ey=y+dy*len;
  segment(ctx,[[x,y],[ex,ey]],color,3.5);
  ctx.beginPath();ctx.moveTo(ex+dx*3,ey+dy*3);
  ctx.lineTo(ex-dx*10+dy*5,ey-dy*10-dx*5);
  ctx.lineTo(ex-dx*10-dy*5,ey-dy*10+dx*5);
  ctx.closePath();ctx.fillStyle=color;ctx.fill();
}
function drawModes(ctx,angles,c) {
  angles.forEach((degrees,i)=>{
    const x=67+i*194, y=147, radius=80, angle=degrees*Math.PI/180;
    label(ctx,'Mode '+(i+1),x-16,31,c.ink,19);
    ctx.beginPath();ctx.arc(x,y,radius,-Math.PI/2,0);ctx.strokeStyle=c.grid;ctx.lineWidth=1.3;ctx.stroke();
    segment(ctx,[[x-11,y],[x+radius+12,y]],c.grid);
    segment(ctx,[[x,y+7],[x,y-radius-8]],c.grid);
    ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,31,-angle,0);ctx.closePath();ctx.fillStyle=c.fill;ctx.fill();
    vector(ctx,x,y,0,radius,c.teal);
    vector(ctx,x,y,angle,radius,c.gold);
    dot(ctx,x,y,3.5,c.ink);
    label(ctx,degrees+'°',x+36,y-12,c.ink,18);
    const gram=Math.cos(angle);
    const m=x+14, top=173, size=17;
    for(let r=0;r<2;r++) for(let k=0;k<2;k++) {
      ctx.globalAlpha = r===k ? 1 : gram;
      ctx.fillStyle=c.teal;ctx.fillRect(m+k*size,top+r*size,size-1,size-1);
    }
    ctx.globalAlpha=1;ctx.strokeStyle=c.grid;ctx.lineWidth=1;ctx.strokeRect(m-.5,top-.5,2*size,2*size);
    label(ctx,'Gram',m+43,top+23,c.muted,14);
  });
}
export function paintPlate(canvas, kind, values, {dark=true, cover=false}={}) {
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  const w=canvas.width, h=canvas.height, c=inks[dark?'dark':'light'];
  ctx.clearRect(0,0,w,h);
  if (cover) {
    ctx.fillStyle='#fbefd5';ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#9276540b';
    for(let x=0;x<w;x+=10) ctx.fillRect(x,0,1,h);
    for(let y=0;y<h;y+=10) ctx.fillRect(0,y,w,1);
  }
  const scale=Math.min(w/(cover?670:625),h/(cover?345:243));
  ctx.save();ctx.translate((w-625*scale)/2,(h-243*scale)/2);ctx.scale(scale,scale);
  if(kind==='entropy') drawSpectrum(ctx,values[0],c); else drawModes(ctx,values,c);
  ctx.restore();
}
