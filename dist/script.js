const bots = [
  { name: 'Music', icon: '♫', description: 'Reliable playback, queue control, and a room that never loses the beat.', image: '' },
  { name: 'Level', icon: '↗', description: 'XP, ranks, role rewards, and a leaderboard your members can follow.', image: '' },
  { name: 'Ping', icon: '⌁', description: 'Fast status checks, latency readouts, and simple server diagnostics.', image: '' },
  { name: 'Ticket', icon: '▱', description: 'Private support flows with clean panels, categories, and transcripts.', image: '' },
  { name: 'Guard', icon: '◌', description: 'Protection against raids, spam, and the chaos nobody invited.', image: '' },
  { name: 'Greet', icon: '✦', description: 'Warm welcomes, leave messages, and role automation for every arrival.', image: '' }
];
const servers = [
  { id: 'arcadia', name: 'Arcadia HQ', initials: 'A', bots: ['Music', 'Level', 'Ticket', 'Guard'] },
  { id: 'nightfall', name: 'Nightfall', initials: 'N', bots: ['Guard', 'Greet'] }
];
const tabs = ['Overview', 'Bot Hub', 'Servers', 'Music', 'Guard', 'Greet', 'Levels', 'Tickets', 'Embeds + Reaction Roles', 'Commands', 'Logs', 'Analytics', 'Team Access', 'Settings'];
const publicSite = document.querySelector('#public-site');
const dashboard = document.querySelector('#dashboard');
const dashboardContent = document.querySelector('#dashboard-content');
const dashboardTitle = document.querySelector('#dashboard-title');
const nav = document.querySelector('#public-nav');
const modalBackdrop = document.querySelector('#modal-backdrop');
const modalContent = document.querySelector('#modal-content');
let activeTab = 'Overview';
let activeServer = servers[0];
let authenticated = false;

const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
const currentBotState = (botName) => activeServer.bots.includes(botName);
const showToast = (message) => { if (typeof console !== 'undefined') console.info(message); };
const closeModal = () => modalBackdrop.classList.add('hidden');
const openModal = (title, body, actionLabel = 'Continue', onConfirm = () => {}) => {
  modalContent.innerHTML = `<h2 id="modal-title">${title}</h2>${body}<button class="pill-button primary" data-modal-action>${actionLabel}</button>`;
  modalBackdrop.classList.remove('hidden');
  modalContent.querySelector('[data-modal-action]').addEventListener('click', () => { onConfirm(); closeModal(); });
  modalContent.querySelectorAll('[data-server-choice]').forEach((button) => button.addEventListener('click', () => { selectServer(button.dataset.serverChoice); closeModal(); }));
};
const enterDashboard = () => {
  authenticated = true;
  publicSite.classList.add('hidden');
  nav.classList.add('hidden');
  dashboard.classList.remove('hidden');
  renderDashboard();
  window.scrollTo(0, 0);
  showToast(`Connected to Discord · ${activeServer.name}`);
};
const login = () => openModal('Connect Discord', '<p>Sign in with Discord to view the servers you manage. AUREX will only show servers where you have management permissions.</p><p class="muted">The production version will use Discord OAuth2 with a server-side session.</p>', 'Continue with Discord', enterDashboard);
const publicBotMarkup = () => bots.map((bot) => `<article class="glass-card bot-card"><div class="bot-card-top"><span class="bot-avatar">${bot.image ? `<img src="${bot.image}" alt="${bot.name}" />` : bot.icon}</span><span class="status">Ready</span></div><h3>${bot.name}</h3><p>${bot.description}</p><button class="text-button" data-action="login">Invite ${bot.name} ↗</button></article>`).join('');
document.querySelector('#public-bots')?.insertAdjacentHTML('beforeend', publicBotMarkup());
const renderSideNav = () => {
  document.querySelector('#side-nav').innerHTML = tabs.map((tab) => `<button class="side-link ${activeTab === tab ? 'active' : ''}" data-tab="${escapeHtml(tab)}">${tab}</button>`).join('');
  document.querySelectorAll('[data-tab]').forEach((button) => button.addEventListener('click', () => { activeTab = button.dataset.tab; renderDashboard(); }));
};
const stat = (label, value) => `<article class="glass-card dashboard-stat"><span>${label}</span><strong>${value}</strong></article>`;
const overview = () => `<div class="dashboard-grid">${stat('SERVERS YOU MANAGE', '4')}${stat('BOTS ONLINE', '18')}${stat('ACTIONS TODAY', '247')}${stat('ALERTS', '3')}</div><div class="glass-card panel"><h2>Activity this week</h2><div class="activity-bars">${[34,55,42,78,63,92,70,48,84,67,95,73,52,81].map((height) => `<i style="height:${height}%"></i>`).join('')}</div></div><div class="glass-card panel"><h2>Quick actions</h2><div class="quick-actions"><button class="pill-button primary" data-action="add-bot">Add a bot</button><button class="pill-button secondary" data-action="invite-all">Invite all</button><button class="pill-button secondary" data-action="toast">View audit log</button></div></div><div class="glass-card panel"><h2>Recent logs</h2><div class="spec-list"><div><span>Guard updated automod rules</span><span>2m ago</span></div><div><span>Music joined ${activeServer.name}</span><span>18m ago</span></div><div><span>Alex changed the DJ role</span><span>1h ago</span></div></div></div>`;
const botAvatar = (bot) => bot.image ? `<img src="${bot.image}" alt="${bot.name}" />` : bot.icon;
const botHub = () => `<div class="section-heading"><div><span class="eyebrow">${activeServer.name.toUpperCase()} / BOT HUB</span><h2>Every tool,<br><em>one switch.</em></h2></div><button class="pill-button primary" data-action="add-bot">+ Add bot</button></div><div class="bot-hub-grid">${bots.map((bot) => { const added = currentBotState(bot.name); return `<article class="glass-card hub-card ${added ? 'installed' : 'not-installed'}"><header><span class="bot-avatar">${botAvatar(bot)}</span><span class="bot-state ${added ? 'state-added' : 'state-missing'}">${added ? 'Installed' : 'Not in server'}</span></header><h3>${bot.name}</h3><p>${bot.description}</p><div class="hub-actions">${added ? `<button data-action="configure" data-bot="${bot.name}">Configure</button>` : `<button data-action="invite" data-bot="${bot.name}">Add to server</button>`}</div></article>`; }).join('')}</div>`;
const serverView = () => `<div class="section-heading"><div><span class="eyebrow">SERVER ACCESS</span><h2>Your servers</h2></div><button class="pill-button primary" data-action="switch-server">Switch server</button></div><div class="bot-hub-grid">${servers.map((server) => `<article class="glass-card hub-card"><header><span class="bot-avatar">${server.initials}</span><span class="status">${server.id === activeServer.id ? 'Selected' : 'Available'}</span></header><h3>${server.name}</h3><p>${server.bots.length} AUREX bots are installed in this server.</p><div class="hub-actions"><button data-action="select-server" data-server="${server.id}">${server.id === activeServer.id ? 'Selected' : 'Manage server'}</button></div></article>`).join('')}</div>`;
const genericTab = () => `<div class="section-heading"><div><span class="eyebrow">${activeServer.name.toUpperCase()} / AUREX CONTROL ROOM</span><h2>${escapeHtml(activeTab)}</h2></div></div><div class="glass-card panel"><h2>${escapeHtml(activeTab)} is ready for your server.</h2><p class="muted">This section respects the installed-bot state. Real Discord API and bot settings can be wired here without changing the UI.</p><div class="quick-actions"><button class="pill-button primary" data-action="toast">Save changes</button><button class="pill-button secondary" data-action="toast">View activity</button></div></div>`;
const renderDashboard = () => { dashboardTitle.textContent = activeTab; renderSideNav(); dashboardContent.innerHTML = activeTab === 'Overview' ? overview() : activeTab === 'Bot Hub' ? botHub() : activeTab === 'Servers' ? serverView() : genericTab(); bindActions(); };
const openPublic = () => { authenticated = false; dashboard.classList.add('hidden'); publicSite.classList.remove('hidden'); nav.classList.remove('hidden'); window.location.hash = 'home'; };
const selectServer = (serverId) => { activeServer = servers.find((server) => server.id === serverId) || servers[0]; activeTab = 'Bot Hub'; renderDashboard(); showToast(`Now managing ${activeServer.name}`); };
const bindActions = () => {
  document.querySelectorAll('[data-action]').forEach((element) => element.addEventListener('click', (event) => {
    const action = element.dataset.action;
    if (action === 'login') { event.preventDefault(); login(); }
    else if (action === 'invite') { if (!currentBotState(element.dataset.bot)) { activeServer.bots.push(element.dataset.bot); renderDashboard(); showToast(`${element.dataset.bot} added to ${activeServer.name}`); } }
    else if (action === 'dashboard') { event.preventDefault(); authenticated ? enterDashboard() : login(); }
    else if (action === 'add-bot') openModal('Add a bot', '<p>Add your bot details and choose a permission preset. Bot artwork can be added later from the bot asset field.</p><input class="mock-input" placeholder="Bot name" /><input class="mock-input" placeholder="Client ID" />', 'Add to workspace', () => showToast('Bot saved to your workspace.'));
    else if (action === 'invite-all') openModal('Invite all bots', `<p>AUREX will guide you through each missing bot for ${activeServer.name}, then confirm when it joins.</p>`, 'Start wizard', () => { bots.filter((bot) => !currentBotState(bot.name)).forEach((bot) => activeServer.bots.push(bot.name)); renderDashboard(); showToast('All selected bots marked as added.'); });
    else if (action === 'configure') openModal(`Configure ${element.dataset.bot}`, `<p>${element.dataset.bot} is installed in ${activeServer.name}. Its settings, roles, channels, and bot-specific controls will appear here.</p>`, 'Open configuration');
    else if (action === 'select-server') selectServer(element.dataset.server);
    else if (action === 'switch-server') openModal('Switch server', servers.map((server) => `<button class="server-choice" data-server-choice="${server.id}">${server.initials} ${server.name}</button>`).join(''), 'Done', () => {});
    else if (action === 'logout') openPublic();
    else showToast('Action saved to the mock workspace.');
  }));
  document.querySelectorAll('[data-server-choice]').forEach((button) => button.addEventListener('click', () => { selectServer(button.dataset.serverChoice); closeModal(); }));
};
modalBackdrop?.addEventListener('click', (event) => { if (event.target === modalBackdrop) closeModal(); });
document.querySelector('.modal-close')?.addEventListener('click', closeModal);
document.querySelectorAll('a[href="#dashboard"]').forEach((element) => element.addEventListener('click', (event) => { event.preventDefault(); authenticated ? enterDashboard() : login(); }));
document.querySelector('.mobile-menu-button')?.addEventListener('click', () => { const open = nav.classList.toggle('nav-open'); const mobileLinks = document.querySelector('.public-links') || document.querySelector('.nav-links'); if (mobileLinks) mobileLinks.style.display = open ? 'flex' : ''; });
document.querySelector('.drawer-button')?.addEventListener('click', () => dashboard.classList.toggle('drawer-open'));

const stackBuilder = document.querySelector('[data-stack-builder]');
if (stackBuilder) {
  const settings = {
    music: { label: 'Music', controls: [['Voice channel', 'select', 'Any voice channel'], ['Queue control', 'toggle', true], ['Playlist source', 'select', 'YouTube / Spotify']] },
    security: { label: 'Security', controls: [['Blocks raids', 'toggle', true], ['Filters spam', 'toggle', true], ['Moderation logs', 'select', 'Enabled']] },
    greet: { label: 'Greet', controls: [['Welcome cards', 'toggle', true], ['Role assignment', 'toggle', true], ['Join messages', 'select', 'Enabled']] },
    ping: { label: 'Ping', controls: [['YouTube live alerts', 'toggle', true], ['Role mentions', 'toggle', true], ['Alert message', 'select', 'Custom']] },
    ticket: { label: 'Ticket', controls: [['Private channel', 'toggle', true], ['Support request', 'select', 'Member needs help'], ['Ticket action', 'select', 'Open']] },
    level: { label: 'Level', controls: [['Message XP', 'toggle', true], ['Member ranks', 'select', 'Enabled'], ['Rank display', 'select', 'Member rank']] },
  };
  const rows = [...stackBuilder.querySelectorAll('[data-stack-bot]')];
  const controls = stackBuilder.querySelector('[data-stack-controls]');
  const title = stackBuilder.querySelector('[data-stack-settings-title]');
  const crash = stackBuilder.querySelector('[data-stack-crash]');
  const status = stackBuilder.querySelector('[data-stack-isolation-status]');
  const dots = stackBuilder.querySelector('[data-stack-isolation-dots]');
  let selected = 'music'; let crashed = '';
  const renderStack = () => {
    const bot = settings[selected];
    rows.forEach((row) => { const active = row.dataset.stackBot === selected; row.classList.toggle('is-selected', active); row.setAttribute('aria-selected', String(active)); });
    title.textContent = `SETTINGS: ${bot.label.toUpperCase()}`;
    controls.innerHTML = bot.controls.map(([label, type, value]) => type === 'toggle' ? `<label class="stack-control"><span>${label}</span><input type="checkbox" ${value ? 'checked' : ''} /></label>` : type === 'range' ? `<label class="stack-control"><span>${label}<output>${value}</output></span><input type="range" min="0" max="100" value="${value}" /></label>` : `<label class="stack-control"><span>${label}</span><select><option>${value}</option><option>Default</option><option>Custom</option></select></label>`).join('');
    dots.innerHTML = rows.map((row) => `<span class="stack-isolation-dot ${crashed === row.dataset.stackBot ? 'is-offline' : ''}" title="${settings[row.dataset.stackBot].label} ${crashed === row.dataset.stackBot ? 'offline' : 'online'}"></span>`).join('');
    status.textContent = crashed ? `${settings[crashed].label} is down. The other bots keep running.` : 'All bots keep running.';
    crash.textContent = crashed === selected ? `Restore ${bot.label}` : `Simulate a crash in ${bot.label}`;
    crash.disabled = Boolean(crashed && crashed !== selected);
  };
  rows.forEach((row) => row.addEventListener('click', () => { selected = row.dataset.stackBot; renderStack(); }));
  crash.addEventListener('click', () => { crashed = crashed === selected ? '' : selected; renderStack(); });
  renderStack();
}
bindActions();


// One dashboard visual: keep the supplied-image slot honest while preserving the requested reveal treatment.
const dashboardVisual = document.querySelector('[data-dashboard-visual]');
const dashboardDots = dashboardVisual?.querySelector('[data-dashboard-dots]');
if (dashboardVisual && dashboardDots && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = dashboardDots.getContext('2d');
  const resize = () => {
    const rect = dashboardVisual.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dashboardDots.width = Math.max(1, Math.floor(rect.width * dpr));
    dashboardDots.height = Math.max(1, Math.floor(rect.height * dpr));
    dashboardDots.style.width = `${rect.width}px`;
    dashboardDots.style.height = `${rect.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
    const gap = 18;
    for (let y = gap; y < rect.height; y += gap) {
      for (let x = gap; x < rect.width; x += gap) {
        const wave = Math.sin(x * .025) * Math.cos(y * .02);
        const radius = 1.1 + Math.max(0, wave) * 1.7;
        ctx.fillStyle = `rgba(230,194,122,${0.12 + Math.max(0, wave) * .18})`;
        ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
      }
    }
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { dashboardVisual.classList.add('is-entering', 'is-visible'); observer.disconnect(); }
  }, { threshold: .28 });
  observer.observe(dashboardVisual);
}
