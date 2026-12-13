const noBtn = document.querySelector('#noBtn');
const zone = document.querySelector('#buttonZone');
const card = document.querySelector('.card');
const toast = document.querySelector('#toast');
const yesBtn = document.querySelector('#yesBtn');
const result = document.querySelector('#result');
const hint = document.querySelector('#hint');
let dodges = 0;
let toastTimer;

const quips = [
  'That button seems a little shy 😳',
  'Oops, it wandered off again!',
  'The universe is being very obvious here ✨',
  'It’s playing hard to get now 💨',
  'Okay, it’s basically doing cardio at this point'
];

function dodgeNo() {
  dodges++;
  const zoneRect = zone.getBoundingClientRect();
  const buttonRect = noBtn.getBoundingClientRect();
  const maxX = Math.max(0, zoneRect.width - buttonRect.width);
  // Jump to a different spot inside the question area; keep the button on-screen.
  const x = Math.random() * maxX - maxX / 2;
  const maxY = Math.max(0, (zoneRect.height - buttonRect.height) / 2);
  const y = (Math.random() * maxY * 2) - maxY;
  noBtn.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 18 - 9}deg)`;
  noBtn.textContent = ['Nope!', 'Not today', 'Missed me', 'Try again'][Math.min(3, Math.floor(dodges / 2))];
  hint.innerHTML = `${quips[Math.min(quips.length - 1, dodges - 1)]} <span>♡</span>`;
  toast.textContent = quips[Math.min(quips.length - 1, dodges - 1)];
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1700);
}

noBtn.addEventListener('pointerenter', (event) => {
  // Hover to dodge on desktop; touch devices use the touch handler below.
  if (event.pointerType === 'mouse') dodgeNo();
});
noBtn.addEventListener('click', dodgeNo);
noBtn.addEventListener('touchstart', (event) => { event.preventDefault(); dodgeNo(); }, { passive: false });

yesBtn.addEventListener('click', () => {
  card.classList.add('accepted');
  result.classList.remove('hidden');
  document.querySelector('#eyebrow').textContent = 'THE BEST ANSWER';
  document.querySelector('#title').innerHTML = 'Well, this is<br><em>my favorite plot twist.</em>';
  document.querySelector('#subtitle').textContent = 'Somehow, I had a feeling you’d say that.';
  noBtn.blur();
  burstHearts();
});

document.querySelector('#againBtn').addEventListener('click', () => location.reload());

function burstHearts() {
  const colors = ['#e77d88', '#efb275', '#d9a2b0', '#f2a9a0'];
  for (let i = 0; i < 26; i++) {
    const heart = document.createElement('span');
    heart.textContent = Math.random() > .25 ? '♥' : '✦';
    heart.className = 'confetti';
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.color = colors[i % colors.length];
    heart.style.setProperty('--drift', `${Math.random() * 160 - 80}px`);
    heart.style.animationDelay = `${Math.random() * .7}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2600);
  }
}
