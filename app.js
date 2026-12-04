// Demo only: fake data, no backend, no real authentication. Nothing typed in the form is sent or stored.
const COMPANIES = [
  { id: 'addonai', name: 'AddonAI', plan: 'Enterprise', version: '3.4.4', exec: [412, 50000], wf: 14, assistant: [640, 2000], gateway: [38.5, 100], tz: 'UTC-05:00 Bogotá', c: ['#12d27c', '#06b6d4'],
    activity: ['Se activó el agente «Asistente de ventas»', 'Se renovaron 2.000 créditos del Assistant', 'Se actualizó la instancia a 3.4.4'],
    agents: [['Asistente de ventas', 'ACTIVE', 'Responde leads y agenda reuniones.', 128, 9, 4], ['Resumen de tickets', 'ACTIVE', 'Resume tickets y propone la siguiente acción.', 86, 6, 3], ['Revisor de contratos', 'DRAFT', 'Marca cláusulas de riesgo en contratos nuevos.', 0, 0, 5]] },
  { id: 'acme', name: 'Acme Logistics', plan: 'Team', version: '3.4.4', exec: [97, 10000], wf: 5, assistant: [310, 800], gateway: [6.2, 25], tz: 'UTC-03:00 Buenos Aires', c: ['#f59e0b', '#ef4444'],
    activity: ['Se conectó una cola SQS de envíos', 'Se añadió el agente «Rastreo de envíos»'],
    agents: [['Rastreo de envíos', 'ACTIVE', 'Consulta el estado de cada envío y avisa al cliente.', 54, 3, 2], ['Conciliador de facturas', 'ACTIVE', 'Cruza facturas con órdenes de compra.', 21, 2, 4]] },
  { id: 'globex', name: 'Globex Retail', plan: 'Trial', version: '3.4.4', exec: [0, 1000], wf: 0, assistant: [800, 800], gateway: [2, 2], tz: 'UTC-05:00 Bogotá', c: ['#6366f1', '#06b6d4'],
    activity: ['Se concedieron 2,00 USD de crédito Gateway gratis', 'Cuenta creada'],
    agents: [['Atención al cliente', 'DRAFT', 'Atiende preguntas frecuentes de la tienda.', 0, 0, 2]] },
];
const DASH = [['overview', 'Overview'], ['settings', 'Instance settings'], ['assistant', 'Assistant credits'], ['gateway', 'Gateway credits'], ['billing', 'Billing'], ['export', 'Export']];
const $app = document.getElementById('app');
const store = sessionStorage;
const authed = () => store.getItem('demo-auth') === '1';
const company = () => COMPANIES.find((c) => c.id === store.getItem('demo-company')) || COMPANIES[0];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const money = (n) => `${n.toFixed(2).replace('.', ',')} USD`;
const num = (n) => n.toLocaleString('es-CO');
const face = (n, c) => `<span class="face" style="--c1:${c[0]};--c2:${c[1]}">${esc(n[0])}</span>`;
const ring = (n, c, st) => `<span class="ring" data-status="${st}">${face(n, c)}</span>`;
const logo = '<a class="brand" href="#/overview"><img src="assets/logo-sidebar-dark.svg" alt="DAL"></a>';
const ribbon = '<div class="ribbon">Demo estática de dal-web-app-builder · datos ficticios</div>';

function login() {
  $app.innerHTML = `<div class="page">${ribbon}<div class="auth"><form class="authCard" id="f"><img src="assets/logo-sidebar-dark.svg" alt="DAL">
    <h1>Inicia sesión</h1><p class="hint">Prototipo de demostración: cualquier valor entra. No se envía ni se guarda nada.</p>
    <label class="field">Correo<input class="input" type="email" placeholder="tu@empresa.com"></label>
    <label class="field">Contraseña<input class="input" type="password" placeholder="••••••••"></label>
    <button class="btn" style="justify-content:center">Entrar</button></form></div></div>`;
  document.getElementById('f').onsubmit = (e) => { e.preventDefault(); store.setItem('demo-auth', '1'); if (location.hash === '#/overview') render(); else location.hash = '#/overview'; };
}

function topBar(active, c) {
  return `<header class="topBar">${logo}<nav class="nav">
    <a class="link ${active === 'agents' ? 'active' : ''}" href="#/agents">Agents</a><a class="link ${active === 'docs' ? 'active' : ''}" href="#/docs">Docs</a></nav>
    ${c ? `<span class="pill">${esc(c.name)}</span>` : ''}<a class="btn ghost" href="#/overview">← Dashboard</a></header>`;
}

function dashShell(route, body) {
  const c = company();
  $app.innerHTML = `<div class="page">${ribbon}<header class="topBar">${logo}<span class="pill" style="margin-inline-start:var(--space-3)">${c && c.plan === 'Trial' ? '14 días de prueba restantes' : c ? 'Plan ' + esc(c.plan) : 'Sin empresa'}</span><span style="margin-inline-end:auto"></span>${c ? '<a class="btn" href="#/billing">Upgrade plan</a>' : ''}<button class="btn ghost" id="out">Salir</button></header>
  <div class="dash"><aside class="side">
    ${DASH.map(([k, l]) => `<a class="link ${k === route ? 'active' : ''}" href="#/${k}">${l}</a>`).join('')}
    <div class="spacer"></div><div class="sep"></div><a class="link ${route === 'insights' ? 'active' : ''}" href="#/insights">Insights</a><a class="link" href="#/docs">Documentación</a><div class="who">Tema <span class="seg" id="theme"><span data-t="system">System</span><span data-t="light">Light</span><span data-t="dark" class="on">Dark</span></span></div></aside>
    <div class="main">${body}<footer class="foot2"><a href="#/docs">Status page</a><a href="#/docs">Impressum</a><a href="#/docs">Privacy Policy</a><a href="#/docs">Terms of Service</a></footer></div></div></div>`;
  document.querySelectorAll('#theme span').forEach((el) => (el.onclick = () => { const t = el.dataset.t; document.documentElement.dataset.theme = t === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : t; document.querySelectorAll('#theme span').forEach((x) => x.classList.toggle('on', x === el)); }));
  document.getElementById('out').onclick = () => { store.clear(); location.hash = '#/login'; };
}

const head = (t, p, extra = '') => `<div class="head"><div><h1>${t}</h1><p>${p}</p></div>${extra}</div>`;

const PAGES = {
  overview(c) {
    const card = (x) => `<section class="card instance"><div class="top"><div class="cardHead">${ring(x.name, x.c, 'ACTIVE')}<div><div class="row"><h3 class="title" style="font-size:1.1rem">${esc(x.name)}</h3><span class="badge-online">Online</span></div>
      <span class="mono">${x.id}.dal.addonai.biz</span></div></div>
      <div class="row"><a class="btn ghost" href="#/settings" data-pick="${x.id}">Ajustes</a><a class="btn" href="#/agents" data-pick="${x.id}">Abrir instancia</a></div></div>
      <div class="facts"><span>${x.wf} workflows activos</span><span>${num(x.assistant[0])} créditos del asistente</span><span>${money(x.gateway[0])} de crédito Gateway</span></div>
      <details class="foot"><summary>Detalles</summary><dl class="kv">${[['Estado', 'Online'], ['Plan', x.plan], ['Versión', x.version], ['Host', x.id + '.dal.addonai.biz'], ['Zona horaria', x.tz], ['Workflows activos', x.wf]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <div class="row" style="justify-content:space-between;margin-top:var(--space-3)"><span class="sub">Ejecuciones usadas</span><span class="sub">${num(x.exec[0])} de ${num(x.exec[1])}</span></div><div class="bar"><i style="width:${(x.exec[0] / x.exec[1]) * 100}%"></i></div></details></section>`;
    return `${head('Resumen', 'Todas tus empresas.')}
    <div class="stack">${COMPANIES.map(card).join('')}</div>
    <p class="sub" style="margin:var(--space-4) 0 0">Créditos y actividad de ${esc(c.name)}</p>
    <div class="two"><section class="card"><div class="row" style="justify-content:space-between"><h3 class="title">Assistant credits</h3><a href="#/assistant">Manage</a></div><div class="big">${num(c.assistant[0])} <span class="sub">créditos</span></div></section>
      <section class="card"><div class="row" style="justify-content:space-between"><h3 class="title">Gateway credits</h3><a href="#/gateway">Manage</a></div><div class="big">${money(c.gateway[0])}</div></section></div>
    <section class="card"><h3 class="title">Recent activity</h3><div class="list">${c.activity.map((a, i) => `<div><span>${esc(a)}</span><small>hace ${i + 1} ${i ? 'días' : 'día'}</small></div>`).join('')}</div></section>`;
  },
  settings(c) {
    const row = (t, d, ctl) => `<div><div>${t}<small>${d}</small></div>${ctl}</div>`;
    return `${head('Instance settings', 'Versión, zona horaria, ejecuciones y nodos de la instancia.', '<span class="row"><span class="badge-online">Online</span><button class="btn ghost" disabled>Restart</button></span>')}
    <section class="card"><h3 class="title">Updates</h3><div class="list">
      ${row('DAL Builder version', 'La versión que ejecuta tu instancia.', `<span class="pill ok">${c.version} · Latest Stable</span>`)}
      ${row('Release track', 'Stable es lo recomendado para producción.', '<span class="seg"><span class="on">Stable</span><span>Beta</span></span>')}
      ${row('Update cadence', 'Toda instancia se actualiza al menos cada 2 semanas.', '<span class="seg"><span class="on">Every 2 weeks</span><span>Every new release</span></span>')}
      ${row('Maintenance window', `Una actualización causa 1-2 minutos de caída. Horas en ${esc(c.tz)}.`, '<span class="seg"><span class="on">Anytime</span><span>Pick a window</span></span>')}</div></section>
    <section class="card"><h3 class="title">Runtime</h3><div class="list">
      ${row('Time zone', 'Zona horaria por defecto de los workflows.', `<span class="pill">${esc(c.tz)}</span>`)}
      ${row('Executions to save', 'Qué ejecuciones se guardan en el historial.', '<span class="row"><span class="pill ok">Manual</span><span class="pill ok">Failed</span><span class="pill ok">Successful</span></span>')}
      ${row('Gateway credits', 'Permite usar modelos y servicios con créditos Gateway.', '<span class="toggle on"></span>')}
      ${row('Verified community nodes', 'Instala paquetes de nodos verificados.', '<span class="toggle on"></span>')}
      ${row('Disable all community nodes', 'Útil si la instancia no arranca.', '<span class="toggle"></span>')}</div></section>
    <section class="card danger"><h3 class="title">Danger zone</h3><div class="list">${row('Delete account', 'Borra la instancia, los workflows, las ejecuciones y las credenciales para siempre.', '<button class="btn ghost" disabled>Delete account</button>')}</div></section>`;
  },
  assistant(c) {
    const p = (c.assistant[0] / c.assistant[1]) * 100;
    return `${head('Assistant credits', 'Cada acción del asistente consume créditos. <a href="#/docs">How credits work</a> · <a href="#/docs">Documentation</a> · <a href="#/docs">Credit terms</a>', '<button class="btn" disabled>Top up</button>')}
    <div class="two"><section class="card"><span class="sub">BALANCE</span><div class="big">${num(c.assistant[0])} <span class="sub">de ${num(c.assistant[1])}</span></div><div class="bar"><i style="width:${p}%"></i></div><span class="sub">Incluidos: ${num(c.assistant[0])} / ${num(c.assistant[1])} · Extra credits (sin recarga): 0</span></section>
      <section class="card"><span class="sub">SPEND · últimos 7 días</span><div class="big">${num(c.assistant[1] - c.assistant[0] > 0 ? Math.round((c.assistant[1] - c.assistant[0]) / 4) : 0)} <span class="sub">créditos</span></div><span class="sub">Top users: sin uso en este periodo.</span></section></div>
    <section class="card"><h3 class="title">El asistente puede</h3><div class="logos">${['Construir workflows desde un prompt', 'Construir agentes de IA', 'Editar y ampliar workflows', 'Probar y corregir errores', 'Conectar servidores MCP', 'Investigar en la web'].map((x) => `<span class="pill">${x}</span>`).join('')}</div></section>`;
  },
  gateway(c) {
    return `${head('Gateway credits', 'Paga modelos de IA y servicios sin usar claves propias. Se factura por llamada (<a href="#/docs">Gateway prices</a>).', '<button class="btn" disabled>Top up</button>')}
    <div class="two"><section class="card"><span class="sub">BALANCE</span><div class="big">${money(c.gateway[0])}</div><div class="bar"><i style="width:${(c.gateway[0] / c.gateway[1]) * 100}%"></i></div><span class="sub">de ${money(c.gateway[1])}</span></section>
      <section class="card"><span class="sub">SPEND · últimos 7 días</span><div class="big">${money(c.gateway[1] - c.gateway[0])}</div><span class="sub">Top-up history: sin recargas.</span></section></div>
    <section class="card"><div class="row" style="justify-content:space-between"><h3 class="title">Servicios disponibles</h3><button class="btn ghost" disabled>View services</button></div><div class="logos">${['OpenAI', 'Anthropic', 'Google Gemini', 'MiniMax', 'Moonshot', 'Alibaba Cloud', 'Typesafe AI', 'Firecrawl', 'Browserbase', 'Brave Search', 'PDF.co', 'LlamaIndex', 'CloudConvert'].map((x) => `<span class="pill">${x}</span>`).join('')}</div></section>
    <section class="card"><h3 class="title">Top-up history</h3><p class="empty">Aún no hay recargas.</p></section>`;
  },
  billing(c) {
    return `${head('Billing', 'Plan actual y datos de facturación.', '<a class="btn" href="#/billing">Upgrade plan</a>')}
    <section class="card"><span class="sub">CURRENT PLAN</span><div class="big">${c.plan}</div><div class="bar"><i style="width:${(c.exec[0] / c.exec[1]) * 100}%"></i></div><span class="sub">${num(c.exec[0])} de ${num(c.exec[1])} ejecuciones usadas · workflows activos ilimitados</span></section>
    <section class="card"><div class="row" style="justify-content:space-between"><h3 class="title">Billing details</h3><button class="btn ghost" disabled>Refresh</button></div><p class="empty">${c.plan === 'Trial' ? 'Aún no hay datos de facturación del proveedor de pagos.' : 'Facturación gestionada por el contrato de la empresa.'}</p><p class="hint">¿Problemas de facturación? <a href="#/docs">Submit a ticket</a></p></section>`;
  },
  export(c) {
    return `${head('Export', 'Descarga una copia de tus workflows desde un backup.')}
    <section class="card"><h3 class="title">Workflow backups</h3><p class="hint">Tu instancia se respalda automáticamente. Las descargas incluyen solo workflows, nunca credenciales.</p>
      ${c.wf ? `<div class="list">${[1, 2, 3].map((d) => `<div><span>Backup ${d} día${d > 1 ? 's' : ''} atrás<small>${c.wf} workflows</small></span><button class="btn ghost" disabled>Descargar</button></div>`).join('')}</div>` : '<p class="empty">No backups available yet. Es normal si la instancia es nueva.</p>'}</section>`;
  },
};

function agents(c) {
  $app.innerHTML = `<div class="page">${topBar('agents', c)}<main class="content">${head('Agents', `Agentes de ${esc(c.name)}`)}
    <div class="grid">${c.agents.map(([n, st, d, runs, fails, nodes]) => `<article class="card"><div class="cardHead">${ring(n, c.c, st)}<div><h3 class="title">${esc(n)}</h3>
      <span class="pill ${st === 'ACTIVE' ? 'ok' : 'draft'}">${st === 'ACTIVE' ? 'Activo' : 'Borrador'}</span></div></div><p class="desc">${esc(d)}</p>
      <div class="metrics"><span><strong>${runs}</strong>Corridas</span><span><strong>${fails}</strong>Fallos</span><span><strong>${nodes}</strong>Nodos</span></div></article>`).join('')}</div></main></div>`;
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
    else if (/^---+$/.test(l)) out.push('');
    else if (/^- /.test(l)) { let h = '<ul>'; while (i < lines.length && /^- /.test(lines[i])) { h += `<li>${inline(lines[i].slice(2))}</li>`; i++; } out.push(h + '</ul>'); continue; }
    else if (l.trim()) out.push(`<p>${inline(l)}</p>`);
    i++;
  }
  return out.join('\n');
}

async function docs() {
  $app.innerHTML = `<div class="page">${topBar('docs', company())}<main class="content"><div class="doc"><p class="hint">Cargando…</p></div></main></div>`;
  const res = await fetch('docs/n8n-cloud-dashboard-analisis.md');
  document.querySelector('.doc').innerHTML = res.ok ? md(await res.text()) : 'No se pudo cargar el documento.';
}


const ENVS = [['lowenv', 'Lowenv'], ['prod', 'Producción']];
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
const rnd = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function executions(env) {
  const out = [];
  COMPANIES.forEach((c, ci) => {
    const r = rnd(ci * 977 + (env === 'prod' ? 31 : 7));
    for (let d = 13; d >= 0; d--) {
      const n = Math.round(r() * (env === 'prod' ? 9 : 4)) + 1;
      for (let k = 0; k < n; k++) out.push({ org: ci, agent: c.agents[Math.floor(r() * c.agents.length)][0], ok: r() > 0.12, at: new Date(Date.UTC(2026, 11, 4, 12) - d * 864e5 - Math.floor(r() * 4e7)).toISOString(), ms: Math.round(400 + r() * 6000) });
    }
  });
  return out;
}
const INS = { env: 'lowenv', line: 'all', view: 'executions', page: 1 };
function chart(recs, lines) {
  const days = [...new Set(recs.map((r) => r.at.slice(0, 10)))].sort();
  const W = 900, H = 300, P = 36;
  const series = lines.map((ci) => days.map((d) => recs.filter((r) => r.org === ci && r.at.slice(0, 10) === d).length));
  const max = Math.max(1, ...series.flat());
  const x = (i) => P + (i * (W - P * 2)) / Math.max(1, days.length - 1), y = (v) => H - P - (v / max) * (H - P * 2);
  const grid = [0, 1, 2, 3, 4].map((g) => { const v = Math.round((max * g) / 4); return `<line x1="${P}" x2="${W - P}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".15"/><text x="${P - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="currentColor" opacity=".7">${v}</text>`; }).join('');
  const xl = days.map((d, i) => (i % 2 ? '' : `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".7">${d.slice(5)}</text>`)).join('');
  const paths = lines.map((ci, k) => `<polyline fill="none" stroke="${COLORS[ci]}" stroke-width="2.5" points="${series[k].map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>`).join('');
  const legend = lines.map((ci) => `<span class="pill"><i style="background:${COLORS[ci]}"></i>${esc(COMPANIES[ci].name)}</span>`).join('');
  return `<div class="row">${legend}</div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ejecuciones por día y empresa" style="width:100%;color:var(--color-text-secondary)">${grid}${xl}${paths}</svg>`;
}
function tableModel(recs) {
  if (INS.view === 'daily') {
    const m = new Map();
    recs.forEach((r) => { const k = r.org + '|' + r.at.slice(0, 10); (m.get(k) || m.set(k, []).get(k)).push(r); });
    return { cols: ['Empresa', 'Día', 'Ejecuciones', 'Fallidas', 'Tiempo medio'], rows: [...m.entries()].map(([k, g]) => { const [o, d] = k.split('|'); return [COMPANIES[o].name, d, g.length, g.filter((r) => !r.ok).length, Math.round(g.reduce((a, r) => a + r.ms, 0) / g.length) + ' ms']; }).sort((a, b) => b[1].localeCompare(a[1]) || a[0].localeCompare(b[0])) };
  }
  return { cols: ['Empresa', 'Agente', 'Estado', 'Inicio', 'Duración'], rows: [...recs].sort((a, b) => b.at.localeCompare(a.at)).map((r) => [COMPANIES[r.org].name, r.agent, r.ok ? 'Exitosa' : 'Fallida', r.at, r.ms + ' ms']) };
}
const csv = (cols, rows) => [cols, ...rows].map((r) => r.map((v) => { v = String(v); if (/^[=+\-@]/.test(v) && isNaN(Number(v))) v = "'" + v; return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',')).join('\n');
function insights() {
  const lines = INS.line === 'all' ? COMPANIES.map((_, i) => i) : [Number(INS.line)];
  const recs = executions(INS.env).filter((r) => lines.includes(r.org));
  const { cols, rows } = tableModel(recs), size = 10, pages = Math.max(1, Math.ceil(rows.length / size));
  INS.page = Math.min(Math.max(1, INS.page), pages);
  const opt = (list, cur) => list.map(([v, l]) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${l}</option>`).join('');
  dashShell('insights', `${head('Insights', 'Ejecuciones por empresa.')}
    <div class="row" style="align-items:flex-end;gap:var(--space-4)"><label class="field">Ambiente<select class="select" id="i-env">${opt(ENVS, INS.env)}</select></label>
      <label class="field">Línea<select class="select" id="i-line">${opt([['all', 'Todas las empresas'], ...COMPANIES.map((c, i) => [i, c.name])], INS.line)}</select></label></div>
    <section class="card">${chart(recs, lines)}</section>
    <section class="card"><div class="row" style="justify-content:space-between;align-items:flex-end"><label class="field">Datos de la tabla<select class="select" id="i-view">${opt([['executions', 'Ejecuciones'], ['daily', 'Resumen diario']], INS.view)}</select></label><button class="btn ghost" id="i-dl">Descargar CSV</button></div>
      <div style="overflow-x:auto"><table class="tbl"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.slice((INS.page - 1) * size, INS.page * size).map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="row" style="justify-content:space-between"><span class="sub">${rows.length} filas</span><span class="row"><button class="btn ghost" id="i-prev" ${INS.page <= 1 ? 'disabled' : ''}>Anterior</button><span class="sub">Página ${INS.page} de ${pages}</span><button class="btn ghost" id="i-next" ${INS.page >= pages ? 'disabled' : ''}>Siguiente</button></span></div></section>`);
  const on = (id, f) => (document.getElementById(id).onclick = f);
  document.getElementById('i-env').onchange = (e) => { INS.env = e.target.value; INS.page = 1; insights(); };
  document.getElementById('i-line').onchange = (e) => { INS.line = e.target.value; INS.page = 1; insights(); };
  document.getElementById('i-view').onchange = (e) => { INS.view = e.target.value; INS.page = 1; insights(); };
  on('i-prev', () => { INS.page--; insights(); }); on('i-next', () => { INS.page++; insights(); });
  on('i-dl', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv(cols, rows)], { type: 'text/csv;charset=utf-8' })); a.download = `executions-${INS.env}-${INS.view}.csv`; a.click(); });
}

function render() {
  const route = (location.hash.replace(/^#\//, '') || 'login').split('/')[0];
  if (!authed()) return login();
  if (route === 'login') { location.hash = '#/overview'; return; }
  if (route === 'docs') return docs();
  const c = company();
  if (route === 'insights') return insights();
  if (route === 'agents') return c ? agents(c) : (location.hash = '#/overview');
  const page = PAGES[route] ? route : 'overview';
  dashShell(page, PAGES[page](c));
}
document.addEventListener('click', (e) => { const el = e.target.closest('[data-pick]'); if (el) store.setItem('demo-company', el.dataset.pick); });
window.addEventListener('hashchange', render);
render();
