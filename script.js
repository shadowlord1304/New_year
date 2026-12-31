/* ========== EDIT HERE ========== */
// Put your photos in a folder named "photos" next to this file: 1.jpg to 15.jpg
const memories = Array.from({length:15}, (_,i) => ({
  photo: `${i+1}.jpg`,
  caption: `Memory ${i+1}`          // or write each one yourself
}));
// Flirty messages shown on the photos, one per slide
const flirty = [
  "Careful, that smile is making me think naughty things 😏",
  "Come closer. I have a kiss with your neck on it 💋",
  "You look way too good. Is that even legal? 🔥",
  "I'm your little trouble. Punish me with cuddles 😈",
  "Stop being so cute, or I'll bite 😘",
  "My favourite place? Wrapped up in your arms",
  "Tonight's plan: you, me and no sleeping 😉",
  "One kiss is never enough. I want the refill 💋",
  "You're the reason I blush at my phone 🙈",
  "I'd steal your hoodie just to smell like you",
  "Your lips look lonely. Shall I help? 😏",
  "Midnight kiss first. The rest is our secret 🤫",
  "You make my heart race and my mind wander 🔥",
  "Warning: I may attack you with kisses",
  "Still my favourite temptation, every single year ❤"
];
const messages = [
  "Every ordinary day became special the moment you walked into it.",
  "You are my favourite notification, my calm and my happiest noise.",
  "If I could relive this year, I would choose you again, only sooner.",
  "I don't need a perfect new year. I just need one with you in it."
];
const finalMessage = "Happy New Year, my love. Thank you for choosing your little trouble. I promise to annoy you, care for you and love you all year. ❤";
/* =============================== */

const $ = id => document.getElementById(id);
const show = id => document.querySelectorAll('section').forEach(s => s.classList.toggle('on', s.id === id));

// Stars
const sc = $('stars'), sx = sc.getContext('2d'), fc = $('fx'), fx = fc.getContext('2d');
let stars = [], sparks = [], until = 0;
function resize(){
  sc.width = fc.width = innerWidth; sc.height = fc.height = innerHeight;
  stars = Array.from({length:130}, () => [Math.random()*innerWidth, Math.random()*innerHeight, Math.random()*1.5+.3]);
}
addEventListener('resize', resize); resize();

// Fireworks
function burst(){
  const x = Math.random()*fc.width, y = Math.random()*fc.height*.6, c = `hsl(${Math.random()*360},100%,70%)`;
  for(let i=0;i<70;i++){
    const a = Math.random()*6.28, v = Math.random()*5+1;
    sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,c});
  }
}
function party(ms){ until = Date.now()+ms; }
let last = 0;
function loop(t){
  sx.clearRect(0,0,sc.width,sc.height);
  stars.forEach(([x,y,r],i) => { sx.globalAlpha = .55+.45*Math.sin(t/600+i); sx.fillStyle='#fff'; sx.beginPath(); sx.arc(x,y,r,0,7); sx.fill(); });
  fx.clearRect(0,0,fc.width,fc.height);
  if(Date.now()<until && t-last>350){ burst(); last=t; }
  sparks = sparks.filter(p => p.life>0);
  sparks.forEach(p => { p.x+=p.vx; p.y+=p.vy; p.vy+=.05; p.vx*=.98; p.life-=.014;
    fx.globalAlpha=Math.max(p.life,0); fx.fillStyle=p.c; fx.fillRect(p.x,p.y,3,3); });
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// Countdown to midnight, 1 January 2027 (phone's local time)
const target = new Date(2027,0,1).getTime();
let done = false;
function tick(){
  const s = Math.max(0, Math.ceil((target-Date.now())/1000));
  const p = n => String(n).padStart(2,'0');
  const d = Math.floor(s/86400);
  $('count').textContent = (d ? d+'d ' : '') + `${p(Math.floor(s/3600)%24)}:${p(Math.floor(s/60)%60)}:${p(s%60)}`;
  if(!s && !done){ done = true; $('title').textContent = 'Happy New Year 2027, my love'; $('count').textContent = '🎆'; party(20000); }
}
tick(); setInterval(tick, 250);

// Slideshow
let n = 0, timer;
function render(){
  const m = memories[n], img = new Image();
  img.alt = m.caption; img.src = m.photo;
  img.onerror = () => img.replaceWith(Object.assign(document.createElement('div'), {className:'ph', textContent:`Add photo ${n+1}`}));
  const f = document.createElement('div');
  f.className = 'flirt ' + (n % 2 ? 'cloudmsg' : 'heartmsg');
  f.textContent = flirty[n % flirty.length];
  f.style.cssText = [ 'top:0;left:0', 'bottom:0;right:0', 'top:0;right:0', 'bottom:0;left:0' ][n % 4];
  $('frame').replaceChildren(img, f);
  $('caption').textContent = `${m.caption} (${n+1} of ${memories.length})`;
}
function play(){ clearInterval(timer); timer = setInterval(() => slide(1), 4000); }
function startSlides(){ show('slides'); n=0; render(); play(); }
function slide(step){
  if(n+step >= memories.length){ clearInterval(timer); show('notes'); nextMsg(); return; }
  n = Math.max(0, n+step); render(); play();
}

// Messages
let k = 0;
function nextMsg(){
  if(k >= messages.length){ show('ask'); return; }
  const el = $('msg'); el.textContent = messages[k++];
  el.animate([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}], 1200);
}

// Question and celebration
function tease(){ $('no').textContent = 'Think again… say yes 🥺'; }
function yes(){
  show('end'); $('final').textContent = finalMessage; party(15000);
  setInterval(() => {
    const h = document.createElement('div');
    h.className='heart'; h.textContent='❤';
    h.style.cssText = `left:${Math.random()*95}%;font-size:${16+Math.random()*30}px;animation-duration:${4+Math.random()*4}s`;
    document.body.append(h); setTimeout(() => h.remove(), 8000);
  }, 250);
}

// 10 floating photos: photos/float1.jpg to photos/float10.jpg
let next = 0;
function floatPhoto(){
  const i = next++ % 10 + 1, img = new Image();
  img.alt = '';
  img.className = 'floating';
  img.onload = () => {
    img.style.left = Math.random() * Math.max(0, innerWidth - img.offsetWidth || innerWidth * .65) + 'px';
    document.body.append(img);
    img.style.left = Math.random() * Math.max(0, innerWidth - img.offsetWidth) + 'px';
  };
  img.onanimationend = () => img.remove();
  img.src = `float${i}.jpg`;
}
floatPhoto();
setInterval(floatPhoto, 2500);
