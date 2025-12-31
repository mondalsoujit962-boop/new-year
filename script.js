const door = document.querySelector('.door-scene');
const inside = document.getElementById('inside');
const outside = document.getElementById('outsideText');
const sound = document.getElementById('nySound');

/* 🎊 Door Open */
function openDoor() {
  door.classList.add('open');
  sound.play();

  setTimeout(() => {
    outside.style.display = 'none';
    inside.classList.remove('hidden');
    inside.classList.add('show');
    confettiBlast();
  }, 2300);
}

/* ⏳ Countdown */
const countdown = document.getElementById('countdown');
setInterval(() => {
  const newYear = new Date('January 1, 2026 00:00:00').getTime();
  const now = new Date().getTime();
  const diff = newYear - now;

  if (diff <= 0) openDoor();

  const d = Math.floor(diff / (1000*60*60*24));
  const h = Math.floor((diff / (1000*60*60)) % 24);
  const m = Math.floor((diff / (1000*60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  countdown.innerHTML = `${d}d ${h}h ${m}m ${s}s`;
}, 1000);

/* ✨ Sparkles */
const sparkles = document.querySelector('.sparkles');
setInterval(() => {
  const s = document.createElement('span');
  s.style.left = Math.random()*100+'vw';
  s.style.top = Math.random()*100+'vh';
  sparkles.appendChild(s);
  setTimeout(()=>s.remove(),3000);
},200);

/* 🎆 Fireworks */
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = innerWidth;
canvas.height = innerHeight;

function firework() {
  ctx.fillStyle = 'rgba(0,0,0,.2)';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  for(let i=0;i<50;i++){
    ctx.fillStyle = 'gold';
    ctx.beginPath();
    ctx.arc(Math.random()*canvas.width, Math.random()*canvas.height, 2, 0, Math.PI*2);
    ctx.fill();
  }
}
setInterval(firework,500);

/* 🎊 Confetti */
function confettiBlast(){
  for(let i=0;i<150;i++){
    const c = document.createElement('span');
    c.style.position='absolute';
    c.style.left=Math.random()*100+'vw';
    c.style.top='-10px';
    c.style.width='6px';
    c.style.height='10px';
    c.style.background='gold';
    c.style.animation='float 4s linear';
    document.body.appendChild(c);
    setTimeout(()=>c.remove(),4000);
  }
}
