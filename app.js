// Demo only: fake data, no backend, no real authentication. Nothing typed in the form is sent or stored.
const COMPANIES = [
  { id: 'addonai', name: 'AddonAI', plan: 'Enterprise', agents: ['Asistente de ventas', 'Resumen de tickets', 'Revisor de contratos'] },
  { id: 'acme', name: 'Acme Logistics', plan: 'Team', agents: ['Rastreo de envíos', 'Conciliador de facturas'] },
  { id: 'globex', name: 'Globex Retail', plan: 'Trial', agents: ['Atención al cliente'] },
];
const NAV = [['overview', 'Overview'], ['agents', 'Agents'], ['docs', 'Docs']];
const $app = document.getElementById('app');
const state = { get auth() { return sessionStorage.getItem('demo-auth') === '1'; }, get company() { return COMPANIES.find((c) => c.id === sessionStorage.getItem('demo-company')); } };
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function login() {
  $app.innerHTML = `<div class="center"><form class="panel" id="f"><h1>DAL Builder</h1>
    <p class="muted">Prototipo de demostración. No se valida nada: cualquier valor entra.</p>
    <label>Correo<input type="email" placeholder="tu@empresa.com"></label>
    <label>Contraseña<input type="password" placeholder="(no se envía ni se guarda)"></label>
    <button class="btn">Entrar</button></form></div>`;
  document.getElementById('f').onsubmit = (e) => { e.preventDefault(); sessionStorage.setItem('demo-auth', '1'); sessionStorage.removeItem('demo-company'); location.hash = '#/overview'; };
}

function shell(route, body) {
  const c = state.company;
  $app.innerHTML = `<div class="banner">Demo estática de dal-web-app-builder: datos ficticios</div>
  <div class="shell"><header class="top"><strong>DAL</strong><span class="grow"></span>
    <label class="row muted">Empresa <select id="co"><option value="">Seleccionar…</option>${COMPANIES.map((x) => `<option value="${x.id}" ${c && c.id === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
    <button class="btn ghost" id="out">Salir</button></header>
    <nav class="side">${NAV.map(([k, l]) => `<a href="#/${k}" class="${k === route ? 'on' : ''}">${l}</a>`).join('')}</nav>
    <main>${body}</main></div>`;
  document.getElementById('co').onchange = (e) => { e.target.value ? sessionStorage.setItem('demo-company', e.target.value) : sessionStorage.removeItem('demo-company'); render(); };
  document.getElementById('out').onclick = () => { sessionStorage.clear(); location.hash = '#/login'; };
}

function overview() {
  const sel = state.company;
  shell('overview', `<h2>Overview</h2><p class="muted">Elige la empresa con la que quieres trabajar y ábrela.</p>
    <div class="grid">${COMPANIES.map((c) => `<div class="card pick ${sel && sel.id === c.id ? 'sel' : ''}" data-id="${c.id}">
      <div class="row"><div class="avatar">${c.name[0]}</div><strong>${esc(c.name)}</strong></div>
      <span class="badge">${c.plan}</span><span class="muted">${c.agents.length} agentes</span></div>`).join('')}</div>
    <p><button class="btn" id="open" ${sel ? '' : 'disabled'}>Abrir ${sel ? esc(sel.name) : 'empresa'}</button></p>`);
  document.querySelectorAll('.pick').forEach((el) => (el.onclick = () => { sessionStorage.setItem('demo-company', el.dataset.id); overview(); }));
  document.getElementById('open').onclick = () => { location.hash = '#/agents'; };
}

function agents() {
  const c = state.company;
  if (!c) { location.hash = '#/overview'; return; }
  shell('agents', `<h2>Agents <span class="badge">${esc(c.name)}</span></h2>
    <div class="grid">${c.agents.map((a) => `<div class="card"><div class="row"><div class="avatar">${a[0]}</div><strong>${esc(a)}</strong></div>
      <span class="muted">Agente de ${esc(c.name)}</span><span class="badge">Activo</span></div>`).join('')}</div>`);
}

// Small markdown renderer: headings, tables, lists, bold, inline code, links, rules, paragraphs.
function md(src) {
  const inline = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
  const out = []; const lines = src.split('\n'); let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (/^\|/.test(l) && /^\|[\s:|-]+\|$/.test(lines[i + 1] || '')) {
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
      let h = `<table><thead><tr>${cells(l).map((x) => `<th>${inline(x)}</th>`).join('')}</tr></thead><tbody>`; i += 2;
      while (i < lines.length && /^\|/.test(lines[i])) { h += `<tr>${cells(lines[i]).map((x) => `<td>${inline(x)}</td>`).join('')}</tr>`; i++; }
      out.push(h + '</tbody></table>'); continue;
    }
    const hm = l.match(/^(#{1,4})\s+(.*)/);
    if (hm) out.push(`<h${hm[1].length}>${inline(hm[2])}</h${hm[1].length}>`);
    else if (/^---+$/.test(l)) out.push('<hr>');
    else if (/^- /.test(l)) { let h = '<ul>'; while (i < lines.length && /^- /.test(lines[i])) { h += `<li>${inline(lines[i].slice(2))}</li>`; i++; } out.push(h + '</ul>'); continue; }
    else if (l.trim()) out.push(`<p>${inline(l)}</p>`);
    i++;
  }
  return out.join('\n');
}

async function docs() {
  shell('docs', '<p class="muted">Cargando…</p>');
  const res = await fetch('docs/n8n-cloud-dashboard-analisis.md');
  document.querySelector('main').innerHTML = `<div class="doc">${res.ok ? md(await res.text()) : 'No se pudo cargar el documento.'}</div>`;
}

function render() {
  const route = (location.hash.replace(/^#\//, '') || 'login').split('/')[0];
  if (!state.auth || route === 'login') return state.auth && route === 'login' ? (location.hash = '#/overview') : login();
  ({ overview, agents, docs }[route] || overview)();
}
window.addEventListener('hashchange', render);
render();
