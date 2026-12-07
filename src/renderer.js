const $ = (id) => document.getElementById(id);
const pages = ['home', 'library', 'profile', 'settings'];
let games = JSON.parse(localStorage.getItem('vibe-games') || '[]');

function toast(message) {
  const el = $('toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 2600);
}
function navigate(page) {
  pages.forEach(name => $('page-' + name).classList.toggle('active-page', name === page));
  document.querySelectorAll('.nav').forEach(btn => btn.classList.toggle('active', btn.dataset.page === page));
  $('page-name').textContent = page.toUpperCase();
}
document.querySelectorAll('.nav').forEach(btn => btn.addEventListener('click', () => navigate(btn.dataset.page)));
document.querySelectorAll('[data-goto]').forEach(btn => btn.addEventListener('click', () => navigate(btn.dataset.goto)));
$('profile-shortcut').addEventListener('click', () => navigate('profile'));

async function openRoblox(url) {
  try { await window.vibe.openRobloxUrl(url); }
  catch (error) { toast(error.message || 'Could not open Roblox link.'); }
}
$('discover').addEventListener('click', () => openRoblox('https://www.roblox.com/discover'));
['signin','profile-signin','settings-signin'].forEach(id => $(id).addEventListener('click', () => openRoblox('https://www.roblox.com/login')));
document.querySelectorAll('[data-url]').forEach(btn => btn.addEventListener('click', () => openRoblox(btn.dataset.url)));

function renderGames() {
  const list = $('library-list');
  if (!games.length) {
    list.innerHTML = '<div class="empty-state">Your library is waiting.<br><small>Add a Roblox Place ID to create your first shortcut.</small></div>';
    return;
  }
  list.replaceChildren();
  games.forEach((game, index) => {
    const row = document.createElement('div'); row.className = 'library-item';
    const info = document.createElement('div');
    const title = document.createElement('b'); title.textContent = game.name;
    const sub = document.createElement('small'); sub.textContent = 'Place ID: ' + game.id;
    info.append(title, sub);
    const actions = document.createElement('div');
    const launch = document.createElement('button'); launch.className = 'primary'; launch.textContent = 'PLAY ↗';
    launch.addEventListener('click', () => openRoblox('https://www.roblox.com/games/' + encodeURIComponent(game.id)));
    const remove = document.createElement('button'); remove.className = 'secondary'; remove.textContent = 'REMOVE'; remove.style.marginLeft = '8px';
    remove.addEventListener('click', () => { games.splice(index, 1); saveGames(); });
    actions.append(launch, remove); row.append(info, actions); list.append(row);
  });
}
function saveGames() { localStorage.setItem('vibe-games', JSON.stringify(games)); renderGames(); }
$('add-game').addEventListener('click', () => {
  const id = $('place-id').value.trim();
  if (!/^\d{1,20}$/.test(id)) { toast('Enter a valid numeric Roblox Place ID.'); return; }
  if (games.some(game => game.id === id)) { toast('This experience is already in your library.'); return; }
  games.push({ id, name: 'Roblox Experience ' + (games.length + 1) }); $('place-id').value = ''; saveGames(); toast('Experience added to your library.');
});
$('place-id').addEventListener('keydown', event => { if (event.key === 'Enter') $('add-game').click(); });
document.querySelectorAll('.swatch').forEach(button => button.addEventListener('click', () => {
  document.documentElement.style.setProperty('--accent', button.dataset.accent);
  document.querySelectorAll('.swatch').forEach(item => item.classList.toggle('selected', item === button));
  localStorage.setItem('vibe-accent', button.dataset.accent);
}));
const savedAccent = localStorage.getItem('vibe-accent');
if (savedAccent) { document.documentElement.style.setProperty('--accent', savedAccent); document.querySelectorAll('.swatch').forEach(item => item.classList.toggle('selected', item.dataset.accent === savedAccent)); }
renderGames();
window.vibe.getSystemInfo().then(info => {
  $('platform').textContent = info.platform === 'win32' ? 'Windows' : info.platform;
  $('memory').textContent = (info.memoryFree / 1024 / 1024 / 1024).toFixed(1) + ' GB';
  $('cpu').textContent = info.cpu.length > 26 ? info.cpu.slice(0, 25) + '…' : info.cpu;
}).catch(() => { $('cpu').textContent = 'Unavailable'; });
