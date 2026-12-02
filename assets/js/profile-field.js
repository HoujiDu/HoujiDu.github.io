import { entropy, paintPlate } from './profile-diagrams.js';

const board=document.querySelector('.field-board');
const canvas=board.querySelector('canvas');
const tabs=Array.from(board.querySelectorAll('[data-study]'));
const title=board.querySelector('h2');
const desc=board.querySelector('.field-description');
const readout=board.querySelector('.field-readout');
const sliders=Array.from(board.querySelectorAll('input'));
const play=board.querySelector('[data-field-toggle]');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let study='entropy', playing=false, visible=true, frame=0, last=0, phase=0;
function values() {
  return study==='entropy' ? [Number(sliders[0].value)/100] : sliders.slice(1).map(input=>Number(input.value));
}
function paint() {
  const vals=values();
  paintPlate(canvas,study,vals);
  readout.textContent=study==='entropy' ? entropy(vals[0]).toFixed(2)+' bits' : vals.map(a=>a+'°').join(' · ');
  canvas.setAttribute('aria-label',study==='entropy' ? 'Illustrative Schmidt spectrum. Entanglement entropy '+readout.textContent : 'Angles between the two basis vectors in each mode: '+readout.textContent);
}
function resize() {
  const r=canvas.getBoundingClientRect(), dpr=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);paint();
}
function tick(now) {
  if (!last || now-last>=65) {
    if(last) phase+=Math.min(now-last,110)*.0006;
    last=now;
    sliders[0].value=Math.round((1-Math.cos(phase))*50);
    paint();
  }
  frame=requestAnimationFrame(tick);
}
function sync() {
  cancelAnimationFrame(frame);last=0;
  play.setAttribute('aria-label',playing?'Pause spectrum animation':'Play spectrum animation');
  play.textContent=playing?'Ⅱ':'▷';
  if(playing && visible && !document.hidden && study==='entropy') frame=requestAnimationFrame(tick);
}
function selectStudy(name) {
  study=name;
  const ictd=name==='entropy';
  if(!ictd) playing=false;
  tabs.forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.study===name)));
  title.textContent=ictd?'Entanglement entropy':'Mode-wise orthogonality';
  desc.textContent=ictd?'ICTD evaluates entanglement in extracted DTI features. Explore an illustrative four-weight spectrum.':'FCTD controls orthogonality separately for each mode. Adjust the angle between two unit vectors in each example.';
  board.querySelector('.spectrum-controls').hidden=!ictd;
  board.querySelector('.mode-controls').hidden=ictd;
  board.querySelector('.field-paper').textContent=ictd?'ICTD · ICME 2025 ↘':'FCTD · MMSP 2025 ↘';
  board.querySelector('.field-paper').dataset.paper=ictd?'diffusion':'spectral';
  board.querySelector('.field-paper').href=ictd?'#paper-diffusion':'#paper-spectral';
  paint();sync();
}
tabs.forEach(tab=>tab.addEventListener('click',()=>selectStudy(tab.dataset.study)));
sliders.forEach(input=>input.addEventListener('input',()=>{playing=false;sync();paint();}));
play.addEventListener('click',()=>{playing=!playing;phase=Math.acos(1-Number(sliders[0].value)/50);sync();});
reduced.addEventListener('change',()=>{if(reduced.matches) playing=false;sync();});
if('IntersectionObserver' in window) new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(board);
if('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',sync);
board.classList.add('is-drawn');
board.querySelector('.field-interactive').hidden=false;
selectStudy('entropy');resize();
