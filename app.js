const seasons = {
  winter: { label: 'Winter', title: 'Warm wishes<br>for you', icon: '☃️', stamp: '❄', theme: 'A little winter magic' },
  spring: { label: 'Spring', title: 'Hello, lovely<br>new beginnings', icon: '🌷', stamp: '✿', theme: 'A little spring magic' },
  summer: { label: 'Summer', title: 'Sending you<br>sunshine', icon: '🌻', stamp: '☼', theme: 'A little summer magic' },
  autumn: { label: 'Autumn', title: 'Cozy thoughts<br>your way', icon: '🍄', stamp: '✦', theme: 'A little autumn magic' }
};

const card = document.querySelector('#greeting-card');
const messageInput = document.querySelector('#message-input');
const senderInput = document.querySelector('#sender-input');
const cardMessage = document.querySelector('#card-message');
const cardSender = document.querySelector('#card-sender');
const count = document.querySelector('#character-count');
const status = document.querySelector('#status-message');
let activeSeason = 'winter';
let statusTimer;

function announce(message) {
  status.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { status.textContent = ''; }, 3500);
}

function updateCard() {
  const season = seasons[activeSeason];
  card.className = `greeting-card ${activeSeason}`;
  document.querySelector('#card-season').textContent = season.theme;
  document.querySelector('#card-title').innerHTML = season.title;
  document.querySelector('#card-stamp').textContent = season.stamp;
  document.querySelector('#card-illustration .illustration-main').textContent = season.icon;
  cardMessage.textContent = messageInput.value.trim() || 'Wishing you a season full of lovely things…';
  cardSender.textContent = senderInput.value.trim() || 'Someone who cares';
  count.textContent = String(messageInput.value.length);
}

function restoreFromLink() {
  if (!location.hash.startsWith('#card=')) return;
  try {
    const params = new URLSearchParams(location.hash.slice(6));
    if (Object.hasOwn(seasons, params.get('season'))) activeSeason = params.get('season');
    messageInput.value = (params.get('message') || '').slice(0, 120);
    senderInput.value = (params.get('from') || '').slice(0, 40);
  } catch (error) {
    console.error('Unable to read card details from this link.', error);
    announce('This card link could not be loaded. You can still make a new one.');
  }
}

document.querySelectorAll('.season-option').forEach((button) => {
  button.addEventListener('click', () => {
    activeSeason = button.dataset.season;
    document.querySelectorAll('.season-option').forEach((option) => {
      const selected = option === button;
      option.classList.toggle('is-active', selected);
      option.setAttribute('aria-pressed', String(selected));
    });
    updateCard();
  });
});

messageInput.addEventListener('input', updateCard);
senderInput.addEventListener('input', updateCard);

document.querySelector('#share-button').addEventListener('click', async () => {
  const params = new URLSearchParams({ season: activeSeason, message: messageInput.value.trim(), from: senderInput.value.trim() });
  const shareUrl = `${location.href.split('#')[0]}#card=${params.toString()}`;
  try {
    await navigator.clipboard.writeText(shareUrl);
    announce('Your share link is copied and ready to send!');
  } catch (error) {
    console.error('Unable to copy the card link.', error);
    announce('Could not copy the link. Check clipboard permissions and try again.');
  }
});

document.querySelector('#download-button').addEventListener('click', () => {
  const downloadStyles = `
    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fbf8f3;font-family:Georgia,serif}
    .greeting-card{--card-bg:#e8eee8;--card-ink:#385242;--card-accent:#75917d;--card-pale:#f8fbf6;position:relative;overflow:hidden;isolation:isolate;width:min(620px,92vw);aspect-ratio:1.13;border-radius:20px;color:var(--card-ink);background:var(--card-bg);display:flex;flex-direction:column;justify-content:space-between;padding:35px;box-shadow:0 18px 45px #2f3e5022;text-align:center}
    .spring{--card-bg:#f4e9e6;--card-ink:#714d54;--card-accent:#c2828d;--card-pale:#fff8f6}.summer{--card-bg:#f5ead0;--card-ink:#675431;--card-accent:#d29a53;--card-pale:#fffaf0}.autumn{--card-bg:#eee2d5;--card-ink:#684c3a;--card-accent:#b87952;--card-pale:#fbf5ed}
    .card-grain{position:absolute;inset:0;z-index:-1;opacity:.14;background-image:radial-gradient(var(--card-ink) .55px,transparent .65px);background-size:8px 8px}.card-content{position:relative;z-index:1;margin:auto 0}.card-stamp{width:35px;height:35px;margin:0 auto 12px;border:1px solid #0002;border-radius:50%;display:grid;place-items:center;color:var(--card-accent)}.card-season{font:700 10px sans-serif;text-transform:uppercase;letter-spacing:.2em}.card-illustration{height:120px;display:grid;place-items:center;position:relative;width:160px;margin:auto}.illustration-glow{position:absolute;width:95px;height:75px;background:var(--card-pale);border-radius:50%;filter:blur(2px)}.illustration-main{position:relative;font:76px sans-serif;animation:bob 3s ease-in-out infinite}.floaty{position:absolute;color:var(--card-accent);animation:twinkle 2s ease-in-out infinite alternate}.floaty-one{top:8px;left:20px;font-size:24px}.floaty-two{top:20px;right:15px;font-size:20px;animation-delay:.8s}.floaty-three{bottom:8px;left:10px;font-size:18px;animation-delay:.4s}.card-title{font-size:40px;line-height:1.1;letter-spacing:-.04em;margin:0 0 12px}.card-message{max-width:340px;margin:auto;font:14px/1.6 sans-serif;overflow-wrap:anywhere}.card-signoff{font-style:italic;margin-top:18px}.card-signoff span{font-weight:bold}.card-footer{position:relative;z-index:1;display:flex;justify-content:space-between;font:9px sans-serif;letter-spacing:.15em;opacity:.55}@keyframes bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}@keyframes twinkle{from{opacity:.38;transform:scale(.8)}to{opacity:1;transform:scale(1.12)}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important}}
  `;
  const documentHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>A little ${seasons[activeSeason].label.toLowerCase()} magic</title><style>${downloadStyles}</style></head><body>${card.outerHTML}</body></html>`;
  const blob = new Blob([documentHtml], { type: 'text/html;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = `little-${activeSeason}-greeting.html`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
  announce('Your animated card has been downloaded!');
});

restoreFromLink();
document.querySelectorAll('.season-option').forEach((button) => {
  const selected = button.dataset.season === activeSeason;
  button.classList.toggle('is-active', selected);
  button.setAttribute('aria-pressed', String(selected));
});
updateCard();
