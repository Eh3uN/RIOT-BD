import './css/main.css';
import musicUrl from './music/Pure Love (feat. Helena)   Arash, Helena.mp3';

const letterText = `غوغای من،

بعضی اتفاق‌ها در زندگی نمی‌افتند که فقط بخشی از خاطراتمان شوند؛ می‌آیند تا معنای تمام روزهای پیش از خودشان را تغییر دهند. تو برای من از همان اتفاق‌هایی.

اگر روزی از من بپرسند کدام گوشه از این جهان را برای ماندن انتخاب می‌کنی، پیش از آنکه نام شهری را به زبان بیاورم، به لحظه‌ای فکر می‌کنم که تو در آن حضور داری.

عجیب است؛ آدم می‌تواند میان این‌همه صدا، تنها با شنیدن یک نام آرام بگیرد. می‌تواند از میان هزاران تصویر، تنها یک نگاه را به خاطر بسپارد و از میان تمام مسیرهای پیش رویش، باز هم به یک نفر برسد.

تو برای من همان رسیدنی.

دوست دارم بدانی که حضورت را به روزهای خوبم محدود نکرده‌ام. تو را در روزهای معمولی، در سکوت‌ها، در خستگی‌ها و حتی در لحظه‌هایی که هیچ اتفاق تازه‌ای نمی‌افتد، دوست دارم. چرا که ارزش تو برای من به اتفاق‌هایی که می‌سازی نیست؛ به خود توست، به همان بودنی که جهانم را از شکل سابقش بیرون آورده است.

امروز، روزی‌ست که جهان یکی از زیباترین امکان‌هایش را به خودش هدیه داد؛ و من چقدر خوش‌شانسم که در همین جهان، فرصت دوست داشتنت نصیبم شده.

امیدوارم سال‌های پیش رویت، پر از چیزهایی باشد که هنوز جرئت آرزویشان را نکرده‌ای. امیدوارم زندگی با تو مهربان باشد، به اندازه تمام مهربانی‌ای که بی‌دریغ به قلب من بخشیده‌ای.

تولدت مبارک، غوغا.

اگر قرار باشد از میان تمام روزهای تقویم، روزی را برای دوست داشتن دوباره‌ات انتخاب کنم، باز هم همین امروز را انتخاب می‌کنم؛ و فردا را، و تمام روزهایی را که هنوز نامی در تقویم نگرفته‌اند.`;

const tehranFormat = new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', {
  timeZone: 'Asia/Tehran', year: 'numeric', month: 'numeric', day: 'numeric',
  hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23',
});

function tehranParts(epochMs) {
  const parts = Object.fromEntries(tehranFormat.formatToParts(epochMs).map(({ type, value }) => [type, value]));
  return [Number(parts.year), Number(parts.month), Number(parts.day), Number(parts.hour), Number(parts.minute), Number(parts.second)];
}

function compareParts(left, right) {
  for (let i = 0; i < left.length; i += 1) {
    if (left[i] !== right[i]) return left[i] - right[i];
  }
  return 0;
}

function jalaliBirthdayInstant(jalaliYear) {
  const target = [jalaliYear, 9, 15, 0, 0, 0];
  let low = Date.UTC(jalaliYear + 621, 11, 1) / 1000;
  let high = Date.UTC(jalaliYear + 622, 0, 1) / 1000;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (compareParts(tehranParts(middle * 1000), target) < 0) low = middle + 1;
    else high = middle;
  }
  return low * 1000;
}

function nextBirthday(now) {
  const [jalaliYear, month, day] = tehranParts(now);
  if (month === 9 && day === 15) return now;
  const birthday = jalaliBirthdayInstant(jalaliYear);
  return birthday > now ? birthday : jalaliBirthdayInstant(jalaliYear + 1);
}

const $ = (id) => document.getElementById(id);
const loader = $('loader');
const experience = $('experience');
const countdownStage = $('countdownStage');
const celebrationStage = $('celebrationStage');
const envelopeStage = $('envelopeStage');
const letterStage = $('letterStage');
const letterCard = $('letterCard');
const closeLetterButton = $('closeLetterButton');
const audio = $('backgroundMusic');
const musicControl = $('musicControl');
const musicStatus = $('musicStatus');
const confettiLayer = $('confettiLayer');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const digits = new Intl.NumberFormat('fa-IR', { useGrouping: false, maximumFractionDigits: 0 });
let countdownTimer;
let celebrationStarted = false;
let envelopeShown = false;

function showStage(stage) {
  [countdownStage, celebrationStage, envelopeStage].forEach((item) => {
    const active = item === stage;
    item.classList.toggle('is-visible', active);
    item.classList.toggle('is-hidden', !active);
    item.setAttribute('aria-hidden', String(!active));
  });
}

function updateCountdown(target) {
  const remaining = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;
  $('hours').textContent = digits.format(hours).padStart(3, '۰');
  $('minutes').textContent = digits.format(minutes).padStart(2, '۰');
  $('seconds').textContent = digits.format(seconds).padStart(2, '۰');
  if (remaining === 0) {
    window.clearInterval(countdownTimer);
    startCelebration();
  }
}

function makeCelebrationEffects() {
  if (reducedMotion) return;
  const colors = ['#eacfd0', '#f3e8d9', '#c9979b', '#fffdf7', '#d8b8ba'];
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 76; i += 1) {
    const piece = document.createElement('span');
    piece.className = `confetti-piece${i % 7 === 0 ? ' spark' : ''}`;
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty('--piece-color', colors[i % colors.length]);
    piece.style.setProperty('--fall-time', `${3.4 + Math.random() * 3}s`);
    piece.style.setProperty('--fall-delay', `${Math.random() * 1.8}s`);
    piece.style.setProperty('--drift', `${Math.random() * 150 - 75}px`);
    piece.style.setProperty('--spin', `${Math.random() * 900 - 450}deg`);
    fragment.append(piece);
  }
  confettiLayer.replaceChildren(fragment);
  window.setTimeout(() => confettiLayer.replaceChildren(), 8500);
}

function showEnvelope() {
  if (envelopeShown) return;
  envelopeShown = true;
  showStage(envelopeStage);
}

function startCelebration() {
  if (celebrationStarted) return;
  celebrationStarted = true;
  window.clearInterval(countdownTimer);
  $('hours').textContent = '۰۰۰';
  $('minutes').textContent = '۰۰';
  $('seconds').textContent = '۰۰';
  showStage(celebrationStage);
  makeCelebrationEffects();
  window.setTimeout(showEnvelope, reducedMotion ? 1200 : 7800);
}

$('previewButton').addEventListener('click', () => {
  if (celebrationStarted) return;
  window.clearInterval(countdownTimer);
  startCelebration();
});

function updateMusicButton() {
  const playing = !audio.paused;
  musicControl.setAttribute('aria-pressed', String(playing));
  musicControl.setAttribute('aria-label', playing ? 'توقف موسیقی' : 'پخش موسیقی');
  musicStatus.textContent = playing ? 'توقف موسیقی' : 'پخش موسیقی';
}

async function requestMusicPlayback() {
  try {
    await audio.play();
  } catch {
    // Autoplay may be blocked; the floating control remains available for a user gesture.
  }
  updateMusicButton();
}

function resumeMusicAfterGesture(event) {
  if (event.target instanceof Element && event.target.closest('#musicControl')) return;
  document.removeEventListener('pointerdown', resumeMusicAfterGesture);
  document.removeEventListener('keydown', resumeMusicAfterGesture);
  if (audio.paused) requestMusicPlayback();
}

document.addEventListener('pointerdown', resumeMusicAfterGesture);
document.addEventListener('keydown', resumeMusicAfterGesture);

musicControl.addEventListener('click', async () => {
  if (audio.paused) {
    try { await audio.play(); } catch { /* The browser will report playback state through the media events. */ }
  } else audio.pause();
  updateMusicButton();
});
audio.addEventListener('play', updateMusicButton);
audio.addEventListener('pause', updateMusicButton);
audio.addEventListener('ended', updateMusicButton);

$('envelopeButton').addEventListener('click', () => {
  if (envelopeStage.classList.contains('is-opening')) return;
  envelopeStage.classList.add('is-opening');
  window.setTimeout(() => {
    letterStage.classList.add('is-visible', 'is-open');
    letterStage.setAttribute('aria-hidden', 'false');
    letterCard.focus({ preventScroll: true });
  }, reducedMotion ? 40 : 700);
});

function closeLetter() {
  letterStage.classList.remove('is-open', 'is-visible');
  letterStage.setAttribute('aria-hidden', 'true');
  envelopeStage.classList.remove('is-opening');
  $('envelopeButton').focus({ preventScroll: true });
}

closeLetterButton.addEventListener('click', closeLetter);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && letterStage.classList.contains('is-open')) closeLetter();
});

function renderLetter() {
  const paragraphs = letterText.split('\n\n');
  const fragment = document.createDocumentFragment();
  paragraphs.forEach((text) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    fragment.append(paragraph);
  });
  $('letterCopy').replaceChildren(fragment);
}

async function init() {
  renderLetter();
  audio.src = musicUrl;
  requestMusicPlayback();
  const target = nextBirthday(Date.now());
  updateCountdown(target);
  if (!celebrationStarted) countdownTimer = window.setInterval(() => updateCountdown(target), 250);
  window.setTimeout(() => {
    experience.classList.add('is-ready');
    experience.setAttribute('aria-busy', 'false');
    loader.classList.add('is-gone');
  }, 1250);
}

init();
