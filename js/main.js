'use strict';
document.body.classList.add('js');
const languageButtons = document.querySelectorAll('[data-lang]');
const filterButtons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
let currentFilter = 'all';
const metadata = {
  en: { title: 'Nguyen Huu Diep | Game Developer & Technical Lead', description: 'Nguyen Huu Diep: mobile game developer, technical lead and project manager. 10+ years of experience across C++, Cocos2d-x and Unity; products with 100M+ combined downloads.' },
  vi: { title: 'Nguyễn Hữu Điệp | Lập trình Game & Tech Lead', description: 'Nguyễn Hữu Điệp: lập trình game mobile, Tech Lead và quản lý dự án. Hơn 10 năm kinh nghiệm với C++, Cocos2d-x và Unity; các sản phẩm có tổng hơn 100M lượt tải.' }
};
function updateStatus() {
  const count = [...cards].filter(card => !card.hidden).length;
  document.getElementById('filter-status').textContent = document.documentElement.lang === 'vi' ? `Hiển thị ${count} dự án.` : `Showing ${count} projects.`;
}
function setLanguage(lang) {
  if (!Object.hasOwn(metadata, lang)) return;
  document.documentElement.lang = lang;
  languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  document.title = metadata[lang].title;
  document.querySelector('meta[name="description"]').content = metadata[lang].description;
  document.querySelector('meta[property="og:title"]').content = metadata[lang].title;
  document.querySelector('meta[property="og:description"]').content = metadata[lang].description;
  document.querySelector('meta[property="og:locale"]').content = lang === 'vi' ? 'vi_VN' : 'en_US';
  document.querySelector('meta[property="og:locale:alternate"]').content = lang === 'vi' ? 'en_US' : 'vi_VN';
  document.querySelector('meta[name="twitter:title"]').content = metadata[lang].title;
  document.querySelector('meta[name="twitter:description"]').content = metadata[lang].description;
  navigation.setAttribute('aria-label', lang === 'vi' ? 'Điều hướng chính' : 'Main navigation');
  try { localStorage.setItem('portfolio-language', lang); } catch { /* Storage can be disabled. */ }
  updateStatus();
}
languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
filterButtons.forEach(button => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter;
  filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  cards.forEach(card => { card.hidden = currentFilter !== 'all' && card.dataset.category !== currentFilter; });
  updateStatus();
}));
function closeMenu(returnFocus = false) {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('is-open')) closeMenu(true); });
document.addEventListener('click', event => { if (!event.target.closest('.nav-wrap')) closeMenu(); });
window.matchMedia('(max-width: 850px)').addEventListener('change', () => closeMenu());
document.getElementById('year').textContent = new Date().getFullYear();
try { setLanguage(localStorage.getItem('portfolio-language') || 'en'); } catch { setLanguage('en'); }
updateStatus();

// Decorative stars follow the existing ellipses; depth changes their size and layer.
(() => {
  const scene = document.querySelector('.hero-visual');
  if (!scene) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const tracks = [...scene.querySelectorAll('.orbit')];
  const stars = tracks.flatMap((track, index) => Array.from({ length: 3 }, (_, i) => {
    const element = document.createElement('span');
    element.className = 'orbit-star';
    element.setAttribute('aria-hidden', 'true');
    scene.append(element);
    return { element, track, angle: (index ? 42 : -26) * Math.PI / 180,
      phase: i * Math.PI * 2 / 3 + index * .7, speed: index ? -.00028 : .00034 };
  }));
  let frame = 0;
  let visible = true;
  let elapsed = 0;
  let previous = null;
  let dimensions;
  function measure() {
    dimensions = { width: scene.clientWidth, height: scene.clientHeight };
    stars.forEach(star => { star.rx = star.track.offsetWidth / 2; star.ry = star.track.offsetHeight / 2; });
    draw();
  }
  function draw() {
    if (!dimensions) return;
    stars.forEach(star => {
      const phase = elapsed * star.speed + star.phase;
      const depth = Math.sin(phase);
      const x = star.rx * Math.cos(phase);
      const y = star.ry * depth;
      const px = dimensions.width / 2 + x * Math.cos(star.angle) - y * Math.sin(star.angle);
      const py = dimensions.height * .51 + x * Math.sin(star.angle) + y * Math.cos(star.angle);
      star.element.style.transform = `translate(${px}px, ${py}px) translate(-50%, -50%) scale(${.8 + (depth + 1) * .25}) rotate(${phase * 32}deg)`;
      star.element.style.opacity = String(.55 + (depth + 1) * .22);
      star.element.style.zIndex = depth > 0 ? '2' : '0';
    });
  }
  function tick(time) {
    if (previous !== null) elapsed += Math.min(time - previous, 50);
    previous = time;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = null;
    if (visible && !document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(tick);
    else draw();
  }
  new ResizeObserver(measure).observe(scene);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }).observe(scene);
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  measure();
})();


// Three reversible color concepts for live comparison.
(() => {
  const controls = document.createElement('div');
  controls.className = 'theme-picker';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Color concepts / Chọn màu giao diện');
  controls.innerHTML = '<p class="theme-label"><span lang="en">COLOR CONCEPT</span><span lang="vi">CHỌN CONCEPT MÀU</span></p><div class="theme-options">' +
    [['blue', 'Tech Blue', 'Xanh công nghệ'], ['violet', 'Gaming Violet', 'Tím gaming'], ['teal', 'Modern Teal', 'Xanh ngọc']].map(([id, en, vi]) =>
      `<button type="button" data-theme-option="${id}" aria-pressed="false"><i aria-hidden="true"></i><span lang="en">${en}</span><span lang="vi">${vi}</span></button>`).join('') + '</div>';
  document.querySelector('.button-row').after(controls);
  function apply(theme) {
    if (!['blue', 'violet', 'teal'].includes(theme)) theme = 'blue';
    document.documentElement.dataset.theme = theme;
    controls.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme)));
    document.querySelector('meta[name="theme-color"]').content = {blue:'#0b1018',violet:'#120e1c',teal:'#091715'}[theme];
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Optional storage. */ }
  }
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-theme-option]');
    if (button) apply(button.dataset.themeOption);
  });
  let saved = 'blue';
  try { saved = localStorage.getItem('portfolio-theme') || 'blue'; } catch { /* Default theme. */ }
  apply(saved);
})();

// Split each orbit into far/near halves so its line shares the stars' depth.
(() => {
  document.querySelectorAll('.hero-visual > .orbit').forEach(track => {
    const svg = (front) => `<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="${front ? 'M200 50 A100 50 0 0 1 0 50' : 'M0 50 A100 50 0 0 1 200 50'}"/></svg>`;
    track.innerHTML = svg(false);
    track.classList.add('orbit-back');
    const front = document.createElement('div');
    front.className = track.className.replace('orbit-back', 'orbit-front');
    front.innerHTML = svg(true);
    track.after(front);
  });
})();


// Custom tint: derive readable dark surfaces from the chosen accent hue.
(() => {
  const picker = document.querySelector('.theme-picker');
  const row = document.createElement('div');
  row.className = 'custom-tint';
  row.innerHTML = '<label for="custom-color"><span lang="en">Custom color</span><span lang="vi">Tùy chỉnh màu</span></label><input id="custom-color" type="color" value="#8ab4ff"><label class="sr-only" for="custom-hex">HEX</label><input id="custom-hex" type="text" value="#8AB4FF" maxlength="7" spellcheck="false" autocomplete="off" aria-describedby="tint-hint"><span id="tint-hint"><span lang="en">Pick a color or enter HEX</span><span lang="vi">Chọn màu hoặc nhập HEX</span></span>';
  picker.append(row);
  const color = row.querySelector('#custom-color');
  const hex = row.querySelector('#custom-hex');
  const root = document.documentElement;
  const properties = ['--bg','--surface','--surface-2','--line','--text','--muted','--blue','--accent-ink','--soft','--button-bg','--header-bg','--tint','--accent-line','--scene-hue'];
  function apply(value, persist = true) {
    if (!/^#[0-9a-f]{6}$/i.test(value)) return;
    const [r,g,b] = [1,3,5].map(i => parseInt(value.slice(i,i+2),16)/255);
    const max=Math.max(r,g,b), min=Math.min(r,g,b), delta=max-min;
    let hue=0;
    if(delta) hue=(max===r ? ((g-b)/delta)%6 : max===g ? (b-r)/delta+2 : (r-g)/delta+4)*60;
    hue=(hue+360)%360;
    const light=(max+min)/2;
    const saturation=delta ? delta/(1-Math.abs(2*light-1))*100 : 0;
    const hsl=(s,l)=>`hsl(${hue} ${s}% ${l}%)`;
    // Lift very dark picks so links and controls remain readable on dark surfaces.
    const accent=hsl(saturation,Math.max(70,light*100));
    const values=[hsl(30,7),hsl(27,10),hsl(25,14),hsl(22,23),hsl(25,95),hsl(18,72),accent,hsl(40,8),hsl(32,17),hsl(28,12),hsl(30,7),hsl(27,9),hsl(25,42),`${hue-217}deg`];
    properties.forEach((key,i)=>root.style.setProperty(key,values[i]));
    root.dataset.theme='custom';
    picker.querySelectorAll('[data-theme-option]').forEach(button=>button.setAttribute('aria-pressed','false'));
    color.value=value;hex.value=value.toUpperCase();hex.removeAttribute('aria-invalid');
    document.querySelector('meta[name="theme-color"]').content=values[0];
    if(persist) { try {localStorage.setItem('portfolio-custom-color',value);localStorage.setItem('portfolio-custom-active','true');} catch {} }
  }
  color.addEventListener('input',()=>apply(color.value));
  hex.addEventListener('input',()=>{
    const value=hex.value.startsWith('#') ? hex.value : '#'+hex.value;
    if(/^#[0-9a-f]{6}$/i.test(value))apply(value);
    else hex.setAttribute('aria-invalid','true');
  });
  hex.addEventListener('blur',()=>{if(hex.getAttribute('aria-invalid')){hex.value=color.value.toUpperCase();hex.removeAttribute('aria-invalid');}});
  picker.addEventListener('click',event=>{
    if(!event.target.closest('[data-theme-option]'))return;
    properties.forEach(key=>root.style.removeProperty(key));
    try {localStorage.setItem('portfolio-custom-active','false');}catch{}
  });
  try {if(localStorage.getItem('portfolio-custom-active')==='true')apply(localStorage.getItem('portfolio-custom-color')||'#8ab4ff');}catch{}
  const motionRow=document.createElement('div');
  motionRow.className='hue-motion';
  motionRow.innerHTML='<label for="hue-slider"><span lang="en">Color loop · 10s</span><span lang="vi">Vòng màu · 10 giây</span></label><input id="hue-slider" type="range" min="0" max="360" step="0.1" value="0"><button type="button" id="hue-play" aria-pressed="true"><span lang="en">Auto color</span><span lang="vi">Tự đổi màu</span></button>';
  picker.append(motionRow);
  const slider=motionRow.querySelector('input'),play=motionRow.querySelector('button');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let running=!motion.matches,raf=0,lastTime=null,phase=0,inView=true;
  function hueHex(h){
    const a=.6*.28;
    return '#'+[0,8,4].map(n=>{const k=(n+h/30)%12;return Math.round((.72-a*Math.max(-1,Math.min(k-3,9-k,1)))*255).toString(16).padStart(2,'0');}).join('');
  }
  function paint(){slider.value=String(phase);apply(hueHex(phase),false);}
  function animate(time){
    if(lastTime!==null)phase=(phase+(time-lastTime)*360/10000)%360;
    lastTime=time;paint();raf=requestAnimationFrame(animate);
  }
  function syncHue(){
    cancelAnimationFrame(raf);lastTime=null;
    play.setAttribute('aria-pressed',String(running));
    if(running&&inView&&!document.hidden&&!motion.matches)raf=requestAnimationFrame(animate);
  }
  function stopHue(){running=false;syncHue();}
  play.addEventListener('click',()=>{running=!running;syncHue();});
  slider.addEventListener('input',()=>{phase=Number(slider.value);paint();lastTime=null;});
  color.addEventListener('input',stopHue);
  hex.addEventListener('input',stopHue);
  picker.addEventListener('click',event=>{if(event.target.closest('[data-theme-option]'))stopHue();});
  document.addEventListener('visibilitychange',syncHue);
  motion.addEventListener('change',()=>{if(motion.matches)running=false;syncHue();});
  new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;syncHue();}).observe(document.querySelector('.hero'));
  syncHue();

})();


// Lightweight decorative meteor field behind the hero copy.
(() => {
 const hero=document.querySelector('.hero');
 const canvas=document.createElement('canvas');
 canvas.className='meteor-field';canvas.setAttribute('aria-hidden','true');
 hero.prepend(canvas);
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const METEOR_COUNT=10, EFFECT_SCALE=1.5;
 let width=0,height=0,visible=true,frame=0,last=0;
 let meteors=[],particles=[],rings=[];
 function resize(){
  width=hero.clientWidth;height=hero.clientHeight;
  const ratio=Math.min(devicePixelRatio||1,2);
  canvas.width=width*ratio;canvas.height=height*ratio;
  ctx.setTransform(ratio,0,0,ratio,0,0);
 }
 function spawn(stagger=false){
  const area=width>600 ? width*.58 : width;
  const endX=area*(.25+Math.random()*.6);
  const endY=Math.min(height*.75,500)*(.5+Math.random()*.45);
  meteors.push({x:endX-180,y:-45,ex:endX,ey:endY,progress:stagger?Math.random()*.85:0,duration:1500+Math.random()*900});
 }
 function burst(x,y){
  rings.push({x,y,age:0});
  for(let i=0;i<24;i++){
   const angle=Math.random()*Math.PI*2,speed=(35+Math.random()*100)*EFFECT_SCALE;
   particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,age:0,life:650+Math.random()*650,r:(1+Math.random()*1.6)*EFFECT_SCALE});
  }
 }
 function tick(time){
  const dt=last?Math.min(time-last,40):16;last=time;
  ctx.clearRect(0,0,width,height);
  const accent=getComputedStyle(document.documentElement).getPropertyValue('--blue').trim()||'#8ab4ff';
  ctx.strokeStyle=accent;ctx.fillStyle=accent;
  const initial=meteors.length===0;
  while(meteors.length<METEOR_COUNT)spawn(initial);
  meteors=meteors.filter(m=>{
   m.progress+=dt/m.duration;const t=Math.min(1,m.progress);
   const x=m.x+(m.ex-m.x)*t,y=m.y+(m.ey-m.y)*t;
   const len=Math.hypot(m.ex-m.x,m.ey-m.y),ux=(m.ex-m.x)/len,uy=(m.ey-m.y)/len;
   const gradient=ctx.createLinearGradient(x-ux*95*EFFECT_SCALE,y-uy*95*EFFECT_SCALE,x,y);
   gradient.addColorStop(0,'transparent');gradient.addColorStop(1,accent);
   ctx.globalAlpha=.5;ctx.strokeStyle=gradient;ctx.lineWidth=2*EFFECT_SCALE;
   ctx.beginPath();ctx.moveTo(x-ux*95*EFFECT_SCALE,y-uy*95*EFFECT_SCALE);ctx.lineTo(x,y);ctx.stroke();
   ctx.fillStyle=accent;ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(x,y,2.4*EFFECT_SCALE,0,Math.PI*2);ctx.fill();
   if(t>=1){burst(x,y);return false;}return true;
  });
  ctx.strokeStyle=accent;
  rings=rings.filter(r=>{
   r.age+=dt;const t=r.age/1100;
   if(t>=1)return false;
   ctx.globalAlpha=.3*(1-t);ctx.lineWidth=(1.4*(1-t)+.2)*EFFECT_SCALE;
   ctx.beginPath();ctx.ellipse(r.x,r.y,(8+t*65)*EFFECT_SCALE,(4+t*30)*EFFECT_SCALE,0,0,Math.PI*2);ctx.stroke();return true;
  });
  particles=particles.filter(p=>{
   p.age+=dt;if(p.age>=p.life)return false;
   p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;p.vy+=35*dt/1000;
   ctx.globalAlpha=.55*(1-p.age/p.life);ctx.fillStyle=accent;
   ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1-p.age/p.life*.6),0,Math.PI*2);ctx.fill();return true;
  });
  ctx.globalAlpha=1;frame=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(frame);last=0;
  if(visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);
  else if(reduced.matches){ctx.clearRect(0,0,width,height);meteors=[];particles=[];rings=[];}
 }
 new ResizeObserver(resize).observe(hero);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(hero);
 reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
 resize();
})();

// First-visit language choice. Native modal supplies focus containment and inert background.
(() => {
  let completed = false;
  try { completed = localStorage.getItem('portfolio-language-confirmed') === 'true'; } catch {}
  if (completed) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'welcome-dialog';
  dialog.setAttribute('aria-labelledby', 'welcome-title');
  dialog.setAttribute('aria-describedby', 'welcome-description');
  dialog.innerHTML = `<div class="welcome-panel">
    <svg class="welcome-progress" aria-hidden="true"><rect class="welcome-progress-track"/><rect class="welcome-progress-glow" pathLength="100"/></svg>
    <div class="welcome-emblem" aria-hidden="true"><div class="welcome-orbit"><i>✦</i><i>✦</i></div><div class="welcome-cube"><div class="cube-top"></div><div class="cube-left"></div><div class="cube-right"></div><div class="cube-center">D</div></div></div>
    <h2 id="welcome-title">Welcome / <span lang="vi">Xin chào</span></h2>
    <p id="welcome-description">Choose your language / <span lang="vi">Chọn ngôn ngữ</span></p>
    <form method="dialog"><fieldset class="welcome-languages"><legend class="sr-only">Language / Ngôn ngữ</legend>
      <label><input type="radio" name="welcome-language" value="en" checked><span lang="en">English</span></label>
      <label><input type="radio" name="welcome-language" value="vi"><span lang="vi">Tiếng Việt</span></label>
    </fieldset><button class="welcome-continue" type="submit">Continue / <span lang="vi">Tiếp tục</span></button></form>
    <p class="welcome-countdown"><span>Auto continue / Tự tiếp tục</span> <output>100%</output></p>
    <p class="welcome-note">You can change this later / <span lang="vi">Có thể đổi sau</span></p>
  </div>`;
  document.body.append(dialog);
  const previousOverflow = document.body.style.overflow;
  let countdownFrame=0, countdownClosed=false, countdownObserver;
  function finish() {
    if(countdownClosed)return;
    countdownClosed=true;
    cancelAnimationFrame(countdownFrame);
    countdownObserver?.disconnect();
    const choice=dialog.querySelector('input:checked').value;
    setLanguage(choice);
    try { localStorage.setItem('portfolio-language-confirmed','true'); } catch {}
    document.body.style.overflow=previousOverflow;
    dialog.close();
    document.querySelector(`[data-lang="${choice}"]`).focus({preventScroll:true});
    dialog.remove();
  }
  dialog.querySelector('form').addEventListener('submit',event=>{event.preventDefault();finish();});
  dialog.addEventListener('cancel',event=>{event.preventDefault();finish();});
  document.body.style.overflow='hidden';
  dialog.showModal();
  const panel=dialog.querySelector('.welcome-panel');
  const progress=dialog.querySelector('.welcome-progress-glow');
  const percentage=dialog.querySelector('.welcome-countdown output');
  function sizeProgress(){
    const w=panel.clientWidth,h=panel.clientHeight;
    dialog.querySelectorAll('.welcome-progress rect').forEach(rect=>{
      rect.setAttribute('x','2');rect.setAttribute('y','2');
      rect.setAttribute('width',String(w-4));rect.setAttribute('height',String(h-4));
      rect.setAttribute('rx',getComputedStyle(panel).borderTopLeftRadius);
    });
  }
  countdownObserver=new ResizeObserver(sizeProgress);countdownObserver.observe(panel);sizeProgress();
  const started=performance.now();
  function updateCountdown(now){
    if(countdownClosed)return;
    const remaining=Math.max(0,100*(1-(now-started)/5000));
    progress.style.strokeDasharray=`${remaining} 100`;
    percentage.value=`${Math.ceil(remaining)}%`;
    if(remaining<=0){finish();return;}
    countdownFrame=requestAnimationFrame(updateCountdown);
  }
  countdownFrame=requestAnimationFrame(updateCountdown);
})();


// Sharp, luminous faces share the site's animated accent hue.
document.querySelectorAll('.hero-visual .cube, .welcome-cube').forEach((cube,index)=>{
 const id='crystal-'+index;
 cube.innerHTML=`<svg class="crystal-cube" viewBox="0 0 210 240" aria-hidden="true">
 <defs>
 <linearGradient id="${id}-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b7f5ff"/><stop offset=".32" stop-color="#37c6ff"/><stop offset=".7" stop-color="#3479fa"/><stop offset="1" stop-color="#9b8cff"/></linearGradient>
 <linearGradient id="${id}-left" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#84ecff"/><stop offset=".18" stop-color="#23baff"/><stop offset=".65" stop-color="#2372fa"/><stop offset="1" stop-color="#6753ff"/></linearGradient>
 <linearGradient id="${id}-right" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#426aff"/><stop offset=".5" stop-color="#3720e6"/><stop offset="1" stop-color="#9367ff"/></linearGradient>
 <radialGradient id="${id}-shine"><stop stop-color="#d8faff" stop-opacity=".6"/><stop offset="1" stop-color="#c3eaff" stop-opacity="0"/></radialGradient>
 </defs>
 <path d="M4 62 L105 120 L105 237 L4 179 Z" fill="url(#${id}-left)" stroke="#99d5ff" stroke-width="1.1"/>
 <path d="M105 120 L206 62 L206 179 L105 237 Z" fill="url(#${id}-right)" stroke="#9b8eff" stroke-width="1.1"/>
 <path d="M4 62 L105 4 L206 62 L105 120 Z" fill="url(#${id}-top)" stroke="#b7e9ff" stroke-width="1.4"/>
 <ellipse cx="65" cy="66" rx="65" ry="38" fill="url(#${id}-shine)"/>
 <path d="M4 62 L4 179 M105 120 L105 237" fill="none" stroke="#b8efff" stroke-opacity=".7" stroke-width="1.5" stroke-linecap="round"/>
 <text x="54" y="151" text-anchor="middle" dominant-baseline="central" transform="translate(54 151) skewY(29.7) translate(-54 -151)" fill="white" font-family="Segoe UI,Arial,sans-serif" font-size="68" font-weight="650">D</text>
 </svg>`;
});

// Hits.sh image endpoint avoids cross-origin fetch restrictions.
// A new counter starts on 2026-12-10; the old provider's total is unavailable.
(() => {
 const count = document.getElementById('visit-count');
 if (!count) return;
 const container = count.parentElement;
 if (location.hostname !== 'huudiep207.github.io') {
  count.textContent = 'Preview';
  container.title = 'Preview — views are not counted / Bản xem thử không tính lượt xem';
  return;
 }
 const badge = new Image();
 badge.alt = 'Page views since 10 Dec 2026 / Lượt xem từ 10/12/2026';
 badge.className = 'visit-counter-badge';
 badge.referrerPolicy = 'no-referrer';
 const unavailable = () => {
  count.textContent = 'N/A';
  container.title = 'View count temporarily unavailable / Tạm thời không tải được lượt xem';
 };
 const timeout = setTimeout(unavailable, 10000);
 badge.onload = () => {
  clearTimeout(timeout);
  count.replaceChildren(badge);
  container.title = badge.alt;
 };
 badge.onerror = () => { clearTimeout(timeout); unavailable(); };
 // Wait until the counter cache controls this page, including the first visit.
 async function loadCounter() {
  if (!('serviceWorker' in navigator)) throw Error('Counter cache unsupported');
  await navigator.serviceWorker.register('/counter-sw.js', {scope:'/'});
  await navigator.serviceWorker.ready;
  if (!navigator.serviceWorker.controller) {
   await new Promise(resolve => {
    const controlled = () => {
     if (!navigator.serviceWorker.controller) return;
     navigator.serviceWorker.removeEventListener('controllerchange', controlled);
     resolve();
    };
    navigator.serviceWorker.addEventListener('controllerchange', controlled);
    controlled();
   });
  }
  badge.src = 'https://hits.sh/huudiep207.github.io/portfolio.svg?label=%20&color=101c30&labelColor=101c30';
 }
 loadCounter().catch(() => { clearTimeout(timeout); unavailable(); });
})();
