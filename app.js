/* ============================================================
   Sailor MVP prototype — render engine & interactions
   ============================================================ */

const state = { screen: 'ob1', filter: 'all', leadId: 'sarah', tone: 'Professional' };

const $ = (sel) => document.querySelector(sel);
const screenEl = $('#screen');
const navEl = $('#bottomnav');
const panelEl = $('#eng-panel');

/* ---------- nav icons (inline SVG) ---------- */
const IC = {
  inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 13h5l1.6 2.5h4.8L16 13h5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  bot:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 8V4.8M12 4.8a1.3 1.3 0 1 0-.01 0z"/><circle cx="9.2" cy="13.2" r="1" fill="currentColor"/><circle cx="14.8" cy="13.2" r="1" fill="currentColor"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 20V12M12 20V5M19 20v-5"/></svg>',
  gear:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="7" cy="17" r="2.2"/></svg>'
};

const TABS = [
  { id: 'inbox', label: 'Inbox', icon: IC.inbox, badge: () => LEADS.filter(l => l.unread).length },
  { id: 'followups', label: 'Follow-ups', icon: IC.clock },
  { id: 'bots', label: 'Bots', icon: IC.bot, phase: 'P2' },
  { id: 'reports', label: 'Report', icon: IC.chart },
  { id: 'settings', label: 'Settings', icon: IC.gear }
];
const NAV_SCREENS = ['inbox', 'followups', 'bots', 'reports', 'settings', 'templates', 'broadcast'];

const BUCKET_LABEL = { action: 'Action Needed', waiting: 'Waiting', new: 'New', cold: 'Cold' };
const initials = (n) => n.split(' ').map(w => w[0]).join('').slice(0, 2);
const lead = () => LEADS.find(l => l.id === state.leadId);

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(t._h);
  t._h = setTimeout(() => { t.hidden = true; }, 2600);
}

/* ============================================================
   SCREENS
   ============================================================ */
const SCREENS = {

  /* ---- S0a welcome ---- */
  ob1: () => `
    <div class="ob">
      <div class="ob-logo">⛵</div>
      <h2>Never lose a<br>lead again</h2>
      <p class="lede">Sailor turns your WhatsApp into an AI-powered CRM — leads sorted, summarized and followed up automatically.</p>
      <div class="ob-points">
        <div class="ob-point"><div class="ic">📥</div><div><b>Auto-sorted inbox <span class="ftag">F1</span></b><span>Every lead lands in the right bucket — no tagging.</span></div></div>
        <div class="ob-point"><div class="ic">🧠</div><div><b>Instant context <span class="ftag">F2</span><span class="ftag">F3</span></b><span>AI summary and next step for every conversation.</span></div></div>
        <div class="ob-point"><div class="ic">⚡</div><div><b>One-tap replies <span class="ftag">F4</span></b><span>Drafts written for you. You stay in control.</span></div></div>
        <div class="ob-point"><div class="ic">🔁</div><div><b>Never forgets <span class="ftag">F6</span></b><span>Auto follow-ups when leads go quiet.</span></div></div>
      </div>
      <button class="btn btn-primary btn-block" onclick="goto('ob2')">Connect WhatsApp</button>
      <p class="ob-note">Works with your existing number — no new SIM, no Business app needed.</p>
    </div>`,

  /* ---- S0b QR link ---- */
  ob2: () => `
    <div class="ob">
      <h2>Link your<br>WhatsApp</h2>
      <p class="lede">Sailor connects as a linked device, just like WhatsApp Web. Your chats stay on your phone.</p>
      <div class="qr">${qrCells()}</div>
      <div class="ob-steps">
        <div class="ob-step"><span class="n">1</span> Open WhatsApp on your phone</div>
        <div class="ob-step"><span class="n">2</span> Settings → Linked devices → Link a device</div>
        <div class="ob-step"><span class="n">3</span> Point your camera at this code</div>
      </div>
      <button id="scanBtn" class="btn btn-accent btn-block" onclick="simulateScan(this)">Simulate scan</button>
      <p class="ob-note">QR refreshes every 30 seconds · end-to-end encrypted</p>
    </div>`,

  /* ---- S0c AI import ---- */
  ob3: () => `
    <div class="ob">
      <h2>Reading your<br>conversations…</h2>
      <p class="lede">Sailor is importing your last 90 days of chats and building your CRM.</p>
      <div class="progress-track"><div class="progress-fill" id="impBar"></div></div>
      <div class="import-steps" id="impSteps">
        <div class="import-step"><span class="tick">✓</span> Found 47 conversations</div>
        <div class="import-step"><span class="tick">✓</span> Identified 31 leads (16 personal chats skipped) <span class="ftag">F1</span></div>
        <div class="import-step"><span class="tick">✓</span> Generated summaries &amp; key stats <span class="ftag">F2</span></div>
        <div class="import-step"><span class="tick">✓</span> Sorted into buckets &amp; set next actions <span class="ftag">F1</span><span class="ftag">F3</span></div>
      </div>
      <button id="impDone" class="btn btn-primary btn-block" style="opacity:.35;pointer-events:none" onclick="goto('inbox')">Open my inbox</button>
    </div>`,

  /* ---- S1 inbox ---- */
  inbox: () => {
    const counts = { all: LEADS.length };
    LEADS.forEach(l => counts[l.bucket] = (counts[l.bucket] || 0) + 1);
    const chips = [['all', 'All'], ['action', 'Action Needed'], ['waiting', 'Waiting'], ['new', 'New'], ['cold', 'Cold']]
      .map(([k, lbl]) => `<button class="chip ${state.filter === k ? 'active' : ''}" onclick="setFilter('${k}')">${lbl}<span class="cnt">${counts[k] || 0}</span></button>`).join('');
    const list = LEADS.filter(l => state.filter === 'all' || l.bucket === state.filter)
      .map(l => `
      <button class="leadcard" onclick="openLead('${l.id}')">
        <div class="avatar" style="background:${l.color}">${initials(l.name)}</div>
        <div class="body">
          <div class="lc-top"><b>${l.name}</b><span class="score">🔥 ${l.score}<span class="ftag p3" style="margin-left:4px">F8</span></span><time>${l.time}</time></div>
          <div class="lc-snippet">${l.snippet}</div>
          <div class="lc-meta"><span class="bucket ${l.bucket}">${BUCKET_LABEL[l.bucket]}</span><span class="lc-next">⚡ ${l.next.label.length > 38 ? l.next.label.slice(0, 38) + '…' : l.next.label}</span></div>
        </div>
        ${l.unread ? '<span class="unread-dot"></span>' : ''}
      </button>`).join('');
    return `
      <div class="appbar"><h1>Inbox <span class="ftag">F1</span></h1><span class="appbar-spacer"></span><button class="icon-btn" onclick="toast('Manual bucket override & sort options')">⇅</button></div>
      <div class="search">🔍 <input placeholder="Search leads, areas, properties…"></div>
      <div class="chips">${chips}</div>
      <div class="leadlist">${list || '<p style="text-align:center;color:var(--muted);padding:30px 0">No leads in this bucket</p>'}</div>`;
  },

  /* ---- S2 lead detail ---- */
  lead: () => {
    const l = lead();
    const msgs = l.thread.map(m => {
      if (m.from === 'sys') return `<div class="sysmsg">${m.text}${m.tag ? ' ' + m.tag.split(' ').map(t => `<span class="ftag">${t}</span>`).join('') : ''}</div>`;
      return `<div class="bubble ${m.from}">${m.bot ? '<span class="botlab">🤖 Sailor Bot</span>' : ''}${m.text}<time>${m.time}</time></div>`;
    }).join('');
    const sugg = l.suggestions.map((s, i) => `<button class="suggestion" onclick="useSuggestion(${i})">${s}</button>`).join('');
    return `
      <div class="appbar">
        <button class="back" onclick="goto('inbox')">‹</button>
        <div class="lead-head">
          <div class="avatar" style="background:${l.color}">${initials(l.name)}</div>
          <div><div class="nm">${l.name}</div><div class="ph">+971 5• ••• ••${(Math.abs(l.id.length * 7) % 90 + 10)}</div></div>
        </div>
        <span class="bucket ${l.bucket}">${BUCKET_LABEL[l.bucket]}</span>
      </div>

      <div class="card summary-card">
        <div class="sc-title">✨ AI Summary <span class="ftag">F2</span><span class="appbar-spacer"></span><span class="score">🔥 ${l.score}<span class="ftag p3" style="margin-left:4px">F8</span></span></div>
        <div class="sc-grid">
          <div class="sc-item"><span>Budget</span><b>${l.summary.budget}</b></div>
          <div class="sc-item"><span>Area</span><b>${l.summary.area}</b></div>
          <div class="sc-item"><span>Property</span><b>${l.summary.type}</b></div>
          <div class="sc-item"><span>Timeline</span><b>${l.summary.timeline}</b></div>
        </div>
        <div class="sc-summary">${l.summary.text}</div>
        <div class="facts">${l.summary.facts.map(f => `<span class="fact">${f}</span>`).join('')}</div>
      </div>

      <div class="card next-card">
        <div class="ic">⚡</div>
        <div style="flex:1">
          <b>${l.next.label} <span class="ftag">F3</span></b>
          <div class="why">${l.next.why}</div>
          <div class="next-actions">
            <button class="btn btn-primary btn-sm" onclick="markDone()">Mark done</button>
            <button class="btn btn-ghost btn-sm" onclick="toast('Snoozed until tomorrow 9:00 — next action due date deferred')">Snooze</button>
            <span style="margin-left:auto;font-size:11px;color:var(--muted);align-self:center">Due: <b>${l.next.due}</b></span>
          </div>
        </div>
      </div>

      <div class="thread">${msgs}</div>

      <div class="suggest-zone">
        <div class="suggest-label">✨ AI drafts — tap to use <span class="ftag">F4</span><span class="appbar-spacer"></span><button style="font-size:10.5px;color:var(--primary);font-weight:600" onclick="toast('Drafts regenerated from latest context (F4)')">↻ Regenerate</button></div>
        <div class="suggests">${sugg}</div>
      </div>
      <div class="composer">
        <button class="icon-btn" onclick="goto('templates')" title="Templates (Phase 3)">📑</button>
        <textarea id="composerInput" rows="1" placeholder="Type a message…"></textarea>
        <button class="send" onclick="sendMessage()">➤</button>
      </div>`;
  },

  /* ---- S3 follow-ups ---- */
  followups: () => {
    const rules = RULES.map((r, i) => `
      <div class="card rule-card">
        <div class="rule-top">
          <div class="ic" style="background:${r.iconBg}">${r.icon}</div>
          <div style="flex:1"><b>${r.name} <span class="ftag">F${r.id}</span></b><p>${r.desc}</p></div>
          <label class="switch"><input type="checkbox" ${r.on ? 'checked' : ''} onchange="toggleRule(${i},this.checked)"><span class="knob"></span></label>
        </div>
        <div class="rule-params" style="${r.on ? '' : 'opacity:.4;pointer-events:none'}">
          <span style="color:var(--muted)">${r.paramLabel}:</span>
          ${r.param === 'fixed'
            ? `<b style="font-family:var(--mono)">${r.unit}</b>`
            : `<span class="stepper"><button onclick="stepRule(${i},-1)">−</button><output>${r.value}</output><button onclick="stepRule(${i},1)">+</button></span><span style="color:var(--muted)">${r.unit}</span>`}
        </div>
      </div>`).join('');
    const queue = QUEUE.map((q, i) => `
      <div class="card queue-item">
        <span class="when">${q.when}</span>
        <div style="flex:1;min-width:0"><b>${q.lead} <span class="ftag">F${q.rule}</span></b><p>${q.msg}</p></div>
        <button class="cancel" onclick="cancelQueued(${i})">Cancel</button>
      </div>`).join('');
    return `
      <div class="appbar"><h1>Follow-ups <span class="ftag">F6</span></h1><span class="appbar-spacer"></span><span class="pill p1">Automated</span></div>
      <div class="section-label">Rules</div>
      ${rules}
      <div class="section-label">Scheduled queue — Sailor sends these unless you cancel</div>
      ${queue || '<p style="text-align:center;color:var(--muted);padding:18px;font-size:13px">Queue is empty</p>'}
      <p style="font-size:11px;color:var(--muted);margin:10px 22px 20px;line-height:1.5">Guardrails: paused during quiet hours (21:00–08:00) · max 1 auto-message per lead per day · any reply from the lead cancels their queued messages.</p>`;
  },

  /* ---- S4 daily report ---- */
  reports: () => `
    <div class="appbar"><h1>Daily Report <span class="ftag">F5</span></h1></div>
    <div class="card report-mail">
      <div class="rm-head">
        <div class="from">⛵ Sailor &lt;reports@sailor.app&gt; · 07:30</div>
        <div class="subj">Your pipeline — Thursday, June 11</div>
      </div>
      <div class="rm-body">
        <div class="stat-grid">
          <div class="stat"><b>3</b><span>New leads</span></div>
          <div class="stat"><b>12</b><span>Replies sent</span></div>
          <div class="stat"><b>2</b><span>Viewings booked</span></div>
          <div class="stat"><b>8m</b><span>Avg response time</span></div>
        </div>
        <div class="rm-section">Needs action today</div>
        <div class="rm-row"><div class="avatar" style="background:#006edb">SM</div>Sarah Mitchell<span class="act">Send brochure +<br>book Sat viewing</span></div>
        <div class="rm-row"><div class="avatar" style="background:#8b5cf6">JO</div>James Okafor<span class="act">Confirm 4pm viewing</span></div>
        <div class="rm-row"><div class="avatar" style="background:#dc2626">TB</div>Tom Becker<span class="act">Mortgage broker intro</span></div>
        <div class="rm-section">Overnight automation</div>
        <p style="font-size:12.5px;color:var(--muted)">2 follow-ups sent (Priya, David) · 1 viewing reminder scheduled · 0 opt-outs</p>
      </div>
    </div>
    <div class="section-label">Delivery</div>
    <div class="card deliver-row"><span class="ic">✉️</span><div><b>Email digest</b><span>ahad@yourbrokerage.ae</span></div><label class="switch"><input type="checkbox" checked onchange="toast('Email digest '+(this.checked?'enabled':'disabled'))"><span class="knob"></span></label></div>
    <div class="card deliver-row"><span class="ic">✅</span><div><b>Todoist tasks</b><span>One task per pending next action <span class="ftag">F3</span></span></div><label class="switch"><input type="checkbox" checked onchange="toast('Todoist sync '+(this.checked?'enabled':'disabled'))"><span class="knob"></span></label></div>
    <div class="card deliver-row"><span class="ic">🕖</span><div><b>Send time</b><span>Your timezone (GST)</span></div><select onchange="toast('Digest time → '+this.value)"><option>07:00</option><option selected>07:30</option><option>08:00</option><option>18:00</option></select></div>`,

  /* ---- S5 settings ---- */
  settings: () => `
    <div class="appbar"><h1>Settings</h1></div>
    <div class="card wa-status">
      <span class="dot"></span>
      <div style="flex:1"><b>WhatsApp connected</b><span>+971 50 ••• ••12 · session healthy · 47 chats synced</span></div>
      <button class="btn btn-ghost btn-sm" onclick="goto('ob2')">Relink</button>
    </div>
    <div class="section-label">Integrations</div>
    <div class="card setting-row"><span class="ic">✉️</span><div style="flex:1"><b>Email reports <span class="ftag">F5</span></b><span>ahad@yourbrokerage.ae</span></div><span class="end" style="color:var(--accent);font-weight:600">Connected</span></div>
    <div class="card setting-row"><span class="ic">✅</span><div style="flex:1"><b>Todoist <span class="ftag">F5</span></b><span>Next actions sync as tasks</span></div><span class="end" style="color:var(--accent);font-weight:600">Connected</span></div>
    <div class="card setting-row"><span class="ic">📅</span><div style="flex:1"><b>Google Calendar <span class="ftag p2">F7b</span></b><span>Needed for the Viewing Booking Bot</span></div><button class="btn btn-ghost btn-sm" onclick="toast('OAuth flow — ships with Phase 2 booking bot (F7b)')">Connect</button></div>
    <div class="section-label">AI behaviour</div>
    <div class="card setting-row"><span class="ic">🎙</span><div><b>Reply tone <span class="ftag">F4</span></b><span>Applied to every AI draft</span></div>
      <span class="seg">${['Professional', 'Friendly', 'Concise'].map(t => `<button class="${state.tone === t ? 'active' : ''}" onclick="setTone('${t}')">${t}</button>`).join('')}</span></div>
    <div class="card setting-row"><span class="ic">🌙</span><div style="flex:1"><b>Quiet hours <span class="ftag">F6</span></b><span>No auto-messages 21:00 – 08:00</span></div><label class="switch"><input type="checkbox" checked onchange="toast('Quiet hours '+(this.checked?'on':'off'))"><span class="knob"></span></label></div>
    <div class="section-label">Phase 3 preview</div>
    <div class="card setting-row"><span class="ic">📑</span><div style="flex:1"><b>Message templates <span class="ftag p3">F9a</span></b><span>Reusable messages with variables</span></div><button class="btn btn-ghost btn-sm" onclick="goto('templates')">Open</button></div>
    <div class="card setting-row"><span class="ic">📣</span><div style="flex:1"><b>Broadcasting <span class="ftag p3">F10</span></b><span>Bulk sends to segments</span></div><button class="btn btn-ghost btn-sm" onclick="goto('broadcast')">Open</button></div>`,

  /* ---- S6 bots ---- */
  bots: () => `
    <div class="appbar"><h1>Bots <span class="ftag p2">F7</span></h1><span class="appbar-spacer"></span><span class="pill p2">Phase 2</span></div>
    <div class="phase-banner p2">🤖 Bots run conversations autonomously on WhatsApp and hand off to you when it matters.</div>
    ${BOTS.map((b, i) => `
      <div class="card bot-card">
        <div class="ic">${b.icon}</div>
        <div style="flex:1"><b>${b.name} <span class="ftag p2">${b.id}</span></b><p>${b.desc}</p>${b.stats ? `<div class="bot-stats">▸ ${b.stats}</div>` : ''}</div>
        <label class="switch"><input type="checkbox" ${b.on ? 'checked' : ''} onchange="toast('${b.name} '+(this.checked?'activated':'paused'))"><span class="knob"></span></label>
      </div>`).join('')}
    <div style="padding:6px 16px 22px"><button class="btn btn-primary btn-block" onclick="goto('builder')">＋ Create custom bot</button></div>`,

  /* ---- S7 builder ---- */
  builder: () => `
    <div class="appbar">
      <button class="back" onclick="goto('bots')">‹</button>
      <div><h1 style="font-size:17px">Custom Bot Builder <span class="ftag p2">F7</span></h1><div class="appbar-sub">My Qualification Bot · draft</div></div>
      <span class="appbar-spacer"></span>
      <button class="btn btn-accent btn-sm" onclick="toast('Bot saved as v1 — running conversations pin to their published version')">Save</button>
    </div>
    <div class="blocks" id="blocks">${BUILDER_BLOCKS.map(blockHTML).join('<div class="block-link"></div>')}</div>
    <div class="add-block">
      <button onclick="addBlock('ask')">＋ Ask question</button>
      <button onclick="addBlock('logic')">＋ Logic / score</button>
      <button onclick="addBlock('handoff')">＋ Handoff</button>
    </div>
    <p style="font-size:11px;color:var(--muted);margin:4px 22px 20px;line-height:1.5">Stored as a JSON graph, executed by the same runtime as the pre-built bots. Test mode simulates the chat before publishing.</p>`,

  /* ---- S8 templates ---- */
  templates: () => `
    <div class="appbar">
      <button class="back" onclick="goto('lead')">‹</button>
      <h1>Templates <span class="ftag p3">F9a</span></h1>
      <span class="appbar-spacer"></span><span class="pill p3">Phase 3</span>
    </div>
    <div class="phase-banner p3">📑 Reusable messages with merge variables — insertable from any composer.</div>
    ${TEMPLATES.map(t => `
      <button class="card tpl-card" style="display:block;width:calc(100% - 32px);text-align:left" onclick="toast('Inserted into composer with variables resolved from the lead record')">
        <span class="cat">${t.cat}</span><b>${t.name}</b>
        <p>${t.body.replace(/\{\{(\w+)\}\}/g, '<span class="var">{{$1}}</span>')}</p>
      </button>`).join('')}
    <div style="padding:6px 16px 22px"><button class="btn btn-ghost btn-block" onclick="toast('Template editor — name, category, body with variable picker')">＋ New template</button></div>`,

  /* ---- S9 broadcast ---- */
  broadcast: () => `
    <div class="appbar"><h1>Broadcast <span class="ftag p3">F10</span></h1><span class="appbar-spacer"></span><span class="pill p3">Phase 3</span></div>
    <div class="card bc-step">
      <span class="num">1</span><b>Audience</b>
      <div class="body">
        <div class="seg-chips" id="segChips">
          ${[['Warm leads', 1], ['Dubai Marina', 1], ['Score > 70', 0], ['Viewed: Marina View Tower', 0], ['Cold leads', 0]].map(([c, on]) => `<button class="seg-chip ${on ? 'on' : ''}" onclick="this.classList.toggle('on');bcCount()">${c}</button>`).join('')}
        </div>
        <div class="bc-count" id="bcCount">23 contacts match · <b>19 opted-in will receive it</b></div>
      </div>
    </div>
    <div class="card bc-step">
      <span class="num">2</span><b>Message</b>
      <div class="body">
        <select style="width:100%;border:1px solid var(--border);border-radius:8px;padding:9px;font-size:13px;background:#fff" onchange="toast('Template selected — preview updates')">
          <option>Template: New listing announcement</option><option>Template: Open house invite</option><option>Template: Market update Q2</option>
        </select>
        <p style="font-size:12.5px;color:var(--muted);font-style:italic;margin-top:9px">“Hi {{name}} — a new 2BR just listed in Dubai Marina at AED 1.65M, below market for the tower. Want the brochure? Reply STOP to opt out.”</p>
      </div>
    </div>
    <div class="card bc-step">
      <span class="num">3</span><b>Review &amp; schedule</b>
      <div class="body"><button class="btn btn-primary btn-block" onclick="toast('Queued via WhatsApp Cloud API — approved template, throttled send, opt-out honored')">Schedule send · Thu 10:00</button></div>
    </div>
    <div class="compliance">⚠️ Compliance: broadcasts go only to opted-in contacts, use Meta-approved template messages via the Business Cloud API, and every message carries an opt-out. Opt-outs suppress all future automation instantly.</div>`
};

/* ---------- bot builder blocks ---------- */
let BUILDER_BLOCKS = [
  { type: 'trigger', title: 'New lead sends first message', desc: 'Runs once per lead · skips if agent already replied' },
  { type: 'ask', title: '“What’s your budget range?”', desc: 'Expects: number/range · saves to summary.budget' },
  { type: 'ask', title: '“Which areas are you considering?”', desc: 'Expects: free text · saves to summary.area' },
  { type: 'ask', title: '“When are you looking to move?”', desc: 'Expects: choice (ASAP / 1–3mo / 3mo+) · saves to summary.timeline' },
  { type: 'logic', title: 'Score the lead', desc: 'budget known +30 · timeline ASAP +40 · area match +20' },
  { type: 'handoff', title: 'Hand off to agent', desc: 'If score ≥ 70 → notify now · else → bucket: New with summary' }
];
const BLOCK_META = {
  trigger: ['Trigger', '⚡'], ask: ['Ask', '💬'], logic: ['Logic', '🔀'], handoff: ['Handoff', '🤝']
};
function blockHTML(b) {
  const [label] = BLOCK_META[b.type];
  return `<div class="card block ${b.type}"><div class="btype">${label}</div><b>${b.title}</b><p>${b.desc}</p></div>`;
}
function addBlock(type) {
  const presets = {
    ask: { type, title: '“New question…”', desc: 'Expects: free text · tap to configure' },
    logic: { type, title: 'New rule', desc: 'Score, tag or branch on a previous answer' },
    handoff: { type, title: 'Hand off to agent', desc: 'Define the escalation condition' }
  };
  BUILDER_BLOCKS.push(presets[type]);
  render();
  toast('Block added — drag to reorder in the real builder');
}

/* ---------- QR mock ---------- */
function qrCells() {
  let out = '';
  for (let i = 0; i < 64; i++) out += `<i class="${(i * 7 + Math.floor(i / 8) * 3) % 5 < 2 ? 'o' : ''}"></i>`;
  return out;
}

/* ============================================================
   INTERACTIONS
   ============================================================ */
function goto(screen) {
  state.screen = screen;
  render();
  if (screen === 'ob3') runImport();
}
function setFilter(f) { state.filter = f; render(); }
function openLead(id) {
  state.leadId = id;
  const l = LEADS.find(x => x.id === id);
  if (l) l.unread = false;
  goto('lead');
}
function setTone(t) { state.tone = t; render(); toast(`AI reply tone → ${t} (feeds every F4 prompt)`); }

function simulateScan(btn) {
  btn.textContent = 'Connecting…';
  btn.style.opacity = .6;
  setTimeout(() => { toast('WhatsApp linked — session established'); goto('ob3'); }, 900);
}

function runImport() {
  const steps = [...document.querySelectorAll('#impSteps .import-step')];
  const bar = $('#impBar');
  let i = 0;
  const tick = () => {
    if (i > 0) steps[i - 1].classList.replace('active', 'done');
    if (i < steps.length) {
      steps[i].classList.add('active');
      bar.style.width = `${(i + 1) / steps.length * 100}%`;
      i++; setTimeout(tick, 750);
    } else {
      const btn = $('#impDone');
      btn.style.opacity = 1; btn.style.pointerEvents = 'auto';
    }
  };
  setTimeout(tick, 350);
}

function useSuggestion(i) {
  const ta = $('#composerInput');
  ta.value = lead().suggestions[i];
  ta.rows = 3;
  ta.focus();
  toast('Draft loaded — edit freely, then send (accept/edit logged for F4 evals)');
}

function sendMessage() {
  const ta = $('#composerInput');
  if (!ta.value.trim()) { toast('Tap an AI draft or type a message first'); return; }
  const l = lead();
  const now = new Date();
  const hh = `${now.getHours()}`.padStart(2, '0') + ':' + `${now.getMinutes()}`.padStart(2, '0');
  l.thread.push({ from: 'out', text: ta.value.trim(), time: hh });
  if (l.bucket === 'action' || l.bucket === 'new') {
    l.bucket = 'waiting';
    l.thread.push({ from: 'sys', text: 'Bucket: Action Needed → Waiting', tag: 'F1' });
    l.thread.push({ from: 'sys', text: `Auto follow-up armed — fires in ${RULES[0].value}h if no reply`, tag: 'F6a' });
  }
  l.snippet = 'You: ' + l.thread[l.thread.length - 3 < 0 ? 0 : l.thread.length - 3].text;
  render();
  toast('Sent via WhatsApp · bucket → Waiting · follow-up timer armed');
  screenEl.scrollTop = screenEl.scrollHeight;
}

function markDone() {
  const l = lead();
  l.next = { label: 'Log the outcome & set a reminder', why: 'Generated after you completed the previous action — keeps the lead moving.', due: 'Tomorrow' };
  render();
  toast('Action completed — next action regenerated (F3)');
}

function toggleRule(i, on) { RULES[i].on = on; render(); toast(`Rule ${RULES[i].id} ${on ? 'enabled' : 'paused'}${on ? '' : ' — queued sends for this rule cancelled'}`); }
function stepRule(i, d) {
  RULES[i].value = Math.max(1, RULES[i].value + d);
  render();
}
function cancelQueued(i) { const q = QUEUE.splice(i, 1)[0]; render(); toast(`Cancelled — ${q.lead} won't receive the ${q.rule} message`); }

function bcCount() {
  const on = document.querySelectorAll('#segChips .on').length;
  const match = [0, 9, 23, 31, 38, 42][Math.min(on, 5)];
  const opt = Math.round(match * 0.82);
  $('#bcCount').innerHTML = `${match} contacts match · <b>${opt} opted-in will receive it</b>`;
}

/* ============================================================
   RENDER
   ============================================================ */
function render() {
  SCREENS[state.screen] || (state.screen = 'inbox');
  screenEl.innerHTML = SCREENS[state.screen]();
  screenEl.scrollTop = 0;

  // bottom nav
  if (NAV_SCREENS.includes(state.screen)) {
    navEl.innerHTML = TABS.map(t => `
      <button class="${state.screen === t.id ? 'active' : ''}" onclick="goto('${t.id}')">
        ${t.icon}${t.label}
        ${t.badge && t.badge() ? `<span class="nav-badge">${t.badge()}</span>` : ''}
        ${t.phase ? `<span class="nav-phase">${t.phase}</span>` : ''}
      </button>`).join('');
  } else navEl.innerHTML = '';

  // screen jump list
  document.querySelectorAll('.screen-list button').forEach(b => {
    const tgt = b.dataset.go;
    const grp = { ob2: 'ob1', ob3: 'ob1' }[state.screen] || state.screen;
    b.classList.toggle('active', tgt === grp);
  });

  // engineer panel
  const note = NOTES[state.screen] || NOTES.inbox;
  panelEl.innerHTML = `
    <div class="ep-screen">${note.sid} · sailor-mvp prototype</div>
    <h2>${note.title} <span class="pill ${note.phase}">${{ p1: 'Phase 1', p2: 'Phase 2', p3: 'Phase 3' }[note.phase]}</span></h2>
    <div class="ep-featrefs">Spec: ${note.feats}</div>
    ${note.html}`;
  panelEl.scrollTop = 0;
}

/* ============================================================
   FLOW MAP
   ============================================================ */
function buildFlow() {
  const canvas = $('#flow-canvas');
  const NW = 200, NH = 80;
  let svg = `<svg viewBox="0 0 1240 880" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="#9aa3b0"/>
      </marker>
    </defs>`;
  const box = (n) => ({ cx: n.x + NW / 2, cy: n.y + NH / 2 });
  const edgePoint = (n, tx, ty) => {
    const { cx, cy } = box(n);
    const dx = tx - cx, dy = ty - cy;
    const sx = (NW / 2) / Math.abs(dx || .0001), sy = (NH / 2) / Math.abs(dy || .0001);
    const s = Math.min(sx, sy);
    return [cx + dx * s, cy + dy * s];
  };
  FLOW_EDGES.forEach(([a, b, dash]) => {
    const na = FLOW_NODES.find(n => n.id === a), nb = FLOW_NODES.find(n => n.id === b);
    const ca = box(na), cb = box(nb);
    const [x1, y1] = edgePoint(na, cb.cx, cb.cy);
    const [x2, y2] = edgePoint(nb, ca.cx, ca.cy);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    svg += `<path d="M${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}" fill="none" stroke="#9aa3b0" stroke-width="1.6" ${dash ? 'stroke-dasharray="5 4"' : ''} marker-end="url(#arr)"/>`;
  });
  svg += '</svg>';

  const lanes = `
    <span class="flow-lane" style="left:20px;top:30px">Onboarding · Phase 1</span>
    <span class="flow-lane" style="left:600px;top:30px">Core loop · Phase 1</span>
    <span class="flow-lane" style="left:600px;top:295px">Automation · Phase 1</span>
    <span class="flow-lane" style="left:20px;top:608px">Phase 2 · Bots</span>
    <span class="flow-lane" style="left:1040px;top:608px">Phase 3 · Scoring</span>
    <span class="flow-lane" style="left:20px;top:740px">Phase 3 · Scale</span>`;

  const nodes = FLOW_NODES.map(n => `
    <div class="fnode ${n.ph} ${n.sys ? 'sys' : ''}" style="left:${n.x}px;top:${n.y}px" ${n.go ? `onclick="jumpToProto('${n.go}')"` : ''}>
      <span class="fid">${n.fid}</span><b>${n.name}</b><p>${n.desc}</p>
    </div>`).join('');

  canvas.innerHTML = svg + lanes + nodes;
}
function jumpToProto(screen) {
  setMode('proto');
  goto(screen);
}

/* ============================================================
   MODES & BOOT
   ============================================================ */
function setMode(mode) {
  document.querySelectorAll('#modes button').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  $('#proto-view').hidden = mode !== 'proto';
  $('#flow-view').hidden = mode !== 'flow';
  $('#spec-view').hidden = mode !== 'spec';

  // Auto-scroll to the relevant section heading once the view is visible.
  const target = mode === 'flow' ? $('#flow-view .flow-intro h2')
               : mode === 'spec' ? $('#spec-doc h1')
               : null;
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
$('#modes').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) setMode(b.dataset.mode);
});
document.querySelectorAll('.screen-list button').forEach(b =>
  b.addEventListener('click', () => goto(b.dataset.go)));
$('#ftagToggle').addEventListener('change', (e) =>
  document.body.classList.toggle('hide-ftags', !e.target.checked));

$('#spec-doc').innerHTML = SPEC_HTML;
buildFlow();
render();
