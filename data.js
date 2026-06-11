/* ============================================================
   Sailor MVP — demo data, engineer notes, flow map, build spec
   Feature numbers (F1…F10) reference Sailor_MVP_Phases.pdf
   ============================================================ */

const LEADS = [
  {
    id: 'sarah', name: 'Sarah Mitchell', color: '#006edb', bucket: 'action', unread: true,
    time: '09:12', score: 86,
    snippet: 'Is the Marina apartment still available? I could view this weekend',
    summary: {
      budget: 'AED 1.6–1.8M', area: 'Dubai Marina', type: '2BR Apartment', timeline: 'Within 1 month',
      text: 'Pre-approved buyer relocating from London in July. Wants a furnished 2BR with marina view; prefers higher floors. Asked twice about service charges — price-sensitive on fees.',
      facts: ['Pre-approved mortgage', 'Relocating July', 'Wants furnished', 'High floor', 'Fee-sensitive']
    },
    next: { label: 'Send Marina View brochure & propose Saturday viewing', short: 'Send brochure', why: 'Lead asked about availability 2h ago and offered a concrete time window — highest-intent signal in your pipeline.', due: 'Today' },
    suggestions: [
      "Hi Sarah! Yes, the Marina View 2BR is still available 😊 I'd love to show it to you — would Saturday 11am or 2pm work?",
      "Great timing Sarah — it's available and there's been strong interest this week. Sending the brochure now; shall I pencil you in for Saturday?",
      "Hi Sarah, yes it's available! Service charges are AED 14/sqft — lower than most towers nearby. When suits you this weekend?"
    ],
    thread: [
      { from: 'in', text: 'Hi, I found your listing for the 2BR in Marina View Tower. Is it still available?', time: 'Mon 18:40' },
      { from: 'out', text: 'Hi Sarah! Yes it is — it’s a beautiful furnished 2BR on the 24th floor with a full marina view. Are you currently in Dubai?', time: 'Mon 18:52' },
      { from: 'in', text: 'Moving from London in July. Budget is around 1.6–1.8M and I’m pre-approved. What are the service charges like?', time: 'Mon 19:30' },
      { from: 'out', text: 'Perfect — that budget works well for this tower. Service charges are AED 14/sqft. I can send the full brochure with floor plans if helpful?', time: 'Mon 19:41' },
      { from: 'sys', text: 'AI summary updated · bucket: New → Action Needed', tag: 'F1 F2' },
      { from: 'in', text: 'Is the Marina apartment still available? I could view this weekend', time: '09:12' }
    ]
  },
  {
    id: 'james', name: 'James Okafor', color: '#8b5cf6', bucket: 'action', unread: true,
    time: '08:47', score: 78,
    snippet: 'Tomorrow 4pm works. Do I need to bring anything?',
    summary: {
      budget: 'AED 2.4M', area: 'Downtown / Business Bay', type: '1BR + Study', timeline: 'ASAP',
      text: 'Cash buyer, viewing confirmed for tomorrow 4pm at Burj Vista. Decision-maker is his wife who joins by video call. Wants quick close.',
      facts: ['Cash buyer', 'Viewing tomorrow 4pm', 'Wife joins via video', 'Quick close']
    },
    next: { label: 'Confirm tomorrow’s 4pm viewing & send location pin', short: 'Confirm viewing', why: 'Viewing is in <24h — reminder rule 6b will auto-fire tonight unless you confirm manually first.', due: 'Today' },
    suggestions: [
      'Perfect James, 4pm tomorrow at Burj Vista is confirmed ✅ Just bring your Emirates ID. I’ll send the location pin shortly.',
      'Confirmed for 4pm! Nothing needed from you — I’ll have the floor plans and payment options printed. See you at the lobby.',
      'Great! 4pm it is. I’ll set up a video link for your wife 10 minutes before so she doesn’t miss the walkthrough.'
    ],
    thread: [
      { from: 'out', text: 'Hi James — the 1BR+study at Burj Vista is ready to view. Would tomorrow 4pm or Thursday morning suit you?', time: 'Tue 17:05' },
      { from: 'in', text: 'Tomorrow 4pm works. Do I need to bring anything?', time: '08:47' },
      { from: 'sys', text: 'Viewing detected for Wed 16:00 · reminder scheduled T-24h', tag: 'F6b' }
    ]
  },
  {
    id: 'priya', name: 'Priya Sharma', color: '#23ba7d', bucket: 'waiting', unread: false,
    time: 'Yesterday', score: 64,
    snippet: 'You: Just sent the JVC townhouse brochure — let me know what you think!',
    summary: {
      budget: 'AED 1.2M', area: 'JVC / Arjan', type: 'Townhouse', timeline: '2–3 months',
      text: 'First-time buyer comparing JVC townhouses. Sent brochure yesterday; she usually replies within a day. Mentioned school proximity matters.',
      facts: ['First-time buyer', 'Needs school nearby', 'Comparing 3 options']
    },
    next: { label: 'Wait for reply — auto follow-up in 4h', short: 'Awaiting reply', why: 'Brochure sent 20h ago with no response. Rule 6a fires a polite nudge at the 24h mark.', due: 'Auto · 13:00' },
    suggestions: [
      'Hi Priya! Just checking you received the JVC brochure — happy to answer anything about the schools nearby 😊',
      'Hi Priya, a similar townhouse in Arjan just listed 40k lower — want me to send it across for comparison?',
      'Morning Priya! No rush on the brochure — would a quick call this week be easier to talk through options?'
    ],
    thread: [
      { from: 'in', text: 'Could you send me the brochure for the JVC townhouse? The one near the new school.', time: 'Tue 12:20' },
      { from: 'out', text: 'Just sent the JVC townhouse brochure — let me know what you think!', time: 'Tue 13:02' },
      { from: 'sys', text: 'No reply for 20h · auto follow-up queued for 13:00', tag: 'F6a' }
    ]
  },
  {
    id: 'mohammed', name: 'Mohammed Al Rashid', color: '#f59e0b', bucket: 'new', unread: true,
    time: '10:05', score: 41,
    snippet: 'Salam, I saw your ad for the Palm villa. What is the price?',
    summary: {
      budget: 'Unknown', area: 'Palm Jumeirah', type: 'Villa', timeline: 'Unknown',
      text: 'Brand-new inquiry from a listing ad. No qualification data yet — budget, timeline and financing all unknown.',
      facts: ['Source: listing ad', 'Unqualified']
    },
    next: { label: 'Reply with price + ask 2 qualifying questions', short: 'Reply & qualify', why: 'New leads contacted within 5 minutes are 9x more likely to convert. Qualify budget and timeline in the first reply.', due: 'Now' },
    suggestions: [
      'Wa alaikum salam Mohammed! The Garden Homes villa is AED 12.5M. Are you looking to move in yourself, or is this an investment?',
      'Salam! It’s listed at AED 12.5M — happy to arrange a private viewing. May I ask your ideal budget range so I can also line up alternatives?',
      'Salam Mohammed, price is AED 12.5M. It’s getting strong interest — when would you ideally want to move?'
    ],
    thread: [
      { from: 'in', text: 'Salam, I saw your ad for the Palm villa. What is the price?', time: '10:05' },
      { from: 'sys', text: 'New lead created from +971 50 XXX XXXX · bucket: New', tag: 'F1' }
    ]
  },
  {
    id: 'elena', name: 'Elena Petrova', color: '#e11d72', bucket: 'waiting', unread: false,
    time: 'Tue', score: 71,
    snippet: 'You: I’ll push the seller on the price and come back to you by Thursday',
    summary: {
      budget: 'AED 3.1M (offered 2.95M)', area: 'Emirates Hills', type: '4BR Villa', timeline: 'Flexible',
      text: 'In active negotiation — offered 2.95M against 3.3M asking. Waiting on seller counter. Has sold her previous property already.',
      facts: ['Offer made: 2.95M', 'Awaiting seller counter', 'Chain-free']
    },
    next: { label: 'Chase seller for counter-offer before Thursday', short: 'Chase counter-offer', why: 'You committed to a Thursday deadline. Negotiation-stage leads churn fast when deadlines slip.', due: 'Thu' },
    suggestions: [
      'Hi Elena, quick update — the seller is reviewing your offer with their bank and I expect a response tomorrow. Holding them to it!',
      'Elena — pushed the seller again this morning. If they don’t counter by Thursday I have two similar villas we should look at as leverage.',
      'Hi Elena! Still on track for Thursday. One question — would you stretch to 3.0M if they include the furniture?'
    ],
    thread: [
      { from: 'in', text: 'We’d like to offer 2.95M. That’s our best number for now.', time: 'Mon 16:10' },
      { from: 'out', text: 'I’ll push the seller on the price and come back to you by Thursday', time: 'Tue 09:15' }
    ]
  },
  {
    id: 'david', name: 'David Chen', color: '#0891b2', bucket: 'cold', unread: false,
    time: '3 days ago', score: 28,
    snippet: 'Thanks, I’ll think about it and get back to you',
    summary: {
      budget: 'AED 900K', area: 'JLT', type: 'Studio / 1BR (investment)', timeline: 'No urgency',
      text: 'Investor gone quiet after receiving ROI numbers. Rule 6c re-engagement fires today with a new-listing hook.',
      facts: ['Investor (ROI-driven)', 'Went quiet 3 days ago', 'Asked about rental yields']
    },
    next: { label: 'Auto re-engagement firing today', short: 'Auto re-engaging', why: 'Silent for 3 days — rule 6c sends a new JLT listing with 8.1% yield as a re-spark.', due: 'Auto · 17:00' },
    suggestions: [
      'Hi David — a 1BR in JLT Cluster D just listed at 870K with a tenant in place paying 71K/yr (8.1% yield). Worth a look?',
      'David, JLT prices ticked up 2% this month — the units we discussed are appreciating. Want fresh numbers?',
      'Hi David! No pressure on the last one — but this new listing rents itself: 870K, tenanted, 8.1% net. Shall I send details?'
    ],
    thread: [
      { from: 'out', text: 'Here are the ROI numbers for the three JLT units — the Cluster F studio nets 7.4% after fees.', time: 'Sat 11:30' },
      { from: 'in', text: 'Thanks, I’ll think about it and get back to you', time: 'Sat 14:02' },
      { from: 'sys', text: 'No activity for 3 days · bucket: Waiting → Cold · re-engagement queued', tag: 'F1 F6c' }
    ]
  },
  {
    id: 'fatima', name: 'Fatima Hassan', color: '#7c3aed', bucket: 'new', unread: true,
    time: '09:58', score: 35,
    snippet: 'Hello, do you have any 3 bedroom apartments in Mirdif for rent?',
    summary: {
      budget: 'Unknown (rental)', area: 'Mirdif', type: '3BR Apartment (rent)', timeline: 'Unknown',
      text: 'New rental inquiry. Note: rental lead — different commission profile; qualify move-in date and budget.',
      facts: ['Rental lead', 'Family-sized unit']
    },
    next: { label: 'Reply with 2 matching rentals + ask move-in date', short: 'Send rentals', why: 'Rental leads decide in days, not weeks — speed wins.', due: 'Now' },
    suggestions: [
      'Hi Fatima! Yes — I have two 3BRs in Mirdif at 95K and 110K/yr. When are you looking to move in?',
      'Hello Fatima! Lovely options in Mirdif right now. Is your budget closer to 90K or 110K so I send the right ones?',
      'Hi Fatima, sending two 3BR options now — both near Uptown Mirdif. Would you like a viewing this week?'
    ],
    thread: [
      { from: 'in', text: 'Hello, do you have any 3 bedroom apartments in Mirdif for rent?', time: '09:58' },
      { from: 'sys', text: 'New lead created · classified: rental inquiry', tag: 'F1' }
    ]
  },
  {
    id: 'tom', name: 'Tom Becker', color: '#dc2626', bucket: 'action', unread: false,
    time: 'Yesterday', score: 57,
    snippet: 'What mortgage options would I have as a non-resident?',
    summary: {
      budget: 'AED 1.4M', area: 'Dubai Hills', type: '1BR Apartment', timeline: '3 months',
      text: 'German non-resident buyer blocked on financing knowledge. Needs mortgage guidance before he’ll progress — connect him with a broker.',
      facts: ['Non-resident (Germany)', 'Needs mortgage broker', 'Blocked on financing']
    },
    next: { label: 'Intro to mortgage broker (non-resident desk)', short: 'Intro mortgage broker', why: 'Lead has been blocked on the same financing question for 26h — unblocking it is the only path to a viewing.', due: 'Today' },
    suggestions: [
      'Hi Tom! Non-residents can typically finance 50–60% here. I work with a broker who specialises in German buyers — shall I connect you?',
      'Good question Tom — you’d qualify for up to 60% LTV. I’ll intro you to our mortgage partner today so you have real numbers by Friday.',
      'Tom, short answer: yes, financing is very doable as a non-resident. Want me to set up a 15-min call with my mortgage broker?'
    ],
    thread: [
      { from: 'in', text: 'What mortgage options would I have as a non-resident?', time: 'Tue 15:33' },
      { from: 'sys', text: 'Next action updated: “Intro to mortgage broker” · bucket: Action Needed', tag: 'F3' }
    ]
  }
];

/* ---------- auto follow-up rules (F6) ---------- */
const RULES = [
  { id: '6a', icon: '⏱', iconBg: 'var(--primary-soft)', name: 'Follow up if no reply', desc: 'Nudge the lead if they haven’t replied to your last message.', on: true, param: 'hours', value: 4, paramLabel: 'Send after', unit: 'hours of silence' },
  { id: '6b', icon: '📅', iconBg: 'var(--accent-soft)', name: 'Viewing reminder', desc: 'Remind the lead 24h before a scheduled viewing with time, address & your contact.', on: true, param: 'fixed', value: 24, paramLabel: 'Sends at', unit: 'T-24h before viewing' },
  { id: '6c', icon: '🔥', iconBg: 'var(--warn-soft)', name: 'Re-engage cold leads', desc: 'Revive silent leads with a new listing or a check-in message.', on: true, param: 'days', value: 3, paramLabel: 'Trigger after', unit: 'days of silence' }
];

const QUEUE = [
  { lead: 'Priya Sharma', initials: 'PS', color: '#23ba7d', rule: '6a', when: '13:00 today', msg: '“Hi Priya! Just checking you received the JVC brochure…”' },
  { lead: 'James Okafor', initials: 'JO', color: '#8b5cf6', rule: '6b', when: '16:00 today', msg: '“Reminder: viewing tomorrow 4pm at Burj Vista, Downtown. I’ll meet you in the lobby…”' },
  { lead: 'David Chen', initials: 'DC', color: '#0891b2', rule: '6c', when: '17:00 today', msg: '“Hi David — a 1BR in JLT just listed at 870K with a tenant in place (8.1% yield)…”' }
];

/* ---------- bots (F7) ---------- */
const BOTS = [
  { id: '7a', icon: '🎯', name: 'Lead Qualification Bot', desc: 'Asks budget, location, timeline & property type, then scores the lead before handoff.', on: true, stats: '23 leads qualified this week' },
  { id: '7b', icon: '📅', name: 'Viewing Booking Bot', desc: 'Lets the lead pick a slot and syncs it to your calendar.', on: false },
  { id: '7c', icon: '💬', name: 'Follow-Up Bot', desc: 'Runs check-in sequences and escalates when the lead re-engages.', on: false },
  { id: '7d', icon: '🧊', name: 'Cold Lead Reactivation Bot', desc: 'Multi-touch revival: new listings, market updates, price drops.', on: false },
  { id: '7e', icon: '🤝', name: 'Agent Handoff Bot', desc: 'Detects negotiation or complex queries and hands off with full context.', on: true, stats: '7 handoffs · avg 38s to agent' },
  { id: '7f', icon: '🔔', name: 'Viewing Reminder Bot', desc: 'Pre- & post-viewing messages: reminders, directions, feedback requests.', on: false },
  { id: '7g', icon: '⭐', name: 'Post-Viewing Bot', desc: 'Collects feedback after viewings and pushes toward next steps.', on: false }
];

/* ---------- templates (F9a) ---------- */
const TEMPLATES = [
  { cat: 'Intro', name: 'New buyer welcome', body: 'Hi {{name}}! Thanks for reaching out about {{property}}. It’s available — when would be a good time for a quick call?' },
  { cat: 'Follow-up', name: 'Gentle nudge', body: 'Hi {{name}}, just floating this to the top of your inbox 😊 Any thoughts on {{property}}?' },
  { cat: 'Viewing confirmation', name: 'Viewing confirmed', body: 'Confirmed! {{date}} at {{time}}, {{property}}. I’ll meet you at the entrance — my number is {{agent_phone}}.' },
  { cat: 'Rejection', name: 'Polite close-out', body: 'Totally understand, {{name}}. I’ll keep an eye out for something closer to what you’re after and reach out when it lands.' }
];

/* ============================================================
   ENGINEER NOTES — right-hand panel, keyed by screen id
   ============================================================ */
const NOTES = {
  ob1: {
    sid: 'S0a', title: 'Onboarding — Value prop', phase: 'p1', feats: 'Entry point (supports F1–F6)',
    html: `
      <h3>What to build</h3>
      <p>First-run screen. One job: get the agent to tap <b>Connect WhatsApp</b>. Mirror meethadi.com hero copy ("Never lose a lead again").</p>
      <h3>Key decisions</h3>
      <ul>
        <li>Auth happens <i>before</i> this screen (phone OTP or Apple/Google sign-in) — not mocked here.</li>
        <li>No feature tour carousel — agents convert on speed, not education.</li>
      </ul>
      <h3>Events</h3>
      <ul><li><code>onboarding_started</code>, <code>connect_tapped</code></li></ul>
      <div class="ep-try">▶ Try it: tap <b>Connect WhatsApp</b> to walk the full onboarding flow.</div>`
  },
  ob2: {
    sid: 'S0b', title: 'Onboarding — WhatsApp link', phase: 'p1', feats: 'Infrastructure for all features',
    html: `
      <h3>What to build</h3>
      <p>WhatsApp connection via <b>linked-device session</b> (WhatsApp Web multi-device protocol) so the agent keeps their existing number — this is Hadi's core promise ("no separate number").</p>
      <h3>Engineering notes</h3>
      <ul>
        <li>QR is generated server-side per session; poll or socket for scan confirmation.</li>
        <li>Handle session drops gracefully — show reconnect banner in-app (see S5 Settings).</li>
        <li>Alternative path for brokerages: WhatsApp Business API (Cloud API) — Phase 2+, needed for Broadcasting (F10) template messages anyway.</li>
      </ul>
      <h3>States</h3>
      <ul><li><code>awaiting_scan → connecting → connected | expired</code> (QR refresh every 30s)</li></ul>
      <div class="ep-try">▶ Try it: tap <b>Simulate scan</b>.</div>`
  },
  ob3: {
    sid: 'S0c', title: 'Onboarding — AI import', phase: 'p1', feats: 'F1 F2 F3 (first run)',
    html: `
      <h3>What to build</h3>
      <p>Backfill pipeline: pull recent chats (last 90 days, cap ~200 conversations), run the AI pipeline on each, and land the agent in a <b>pre-sorted inbox</b>. This is the magic moment — the inbox must not be empty.</p>
      <h3>Pipeline (per conversation)</h3>
      <ul>
        <li>1. Classify: is this a lead? (filter friends/family/groups)</li>
        <li>2. Bucket: New / Action Needed / Waiting / Cold <span class="ftag">F1</span></li>
        <li>3. Summarize + extract facts (budget, area, type, timeline) <span class="ftag">F2</span></li>
        <li>4. Generate next action <span class="ftag">F3</span></li>
      </ul>
      <h3>Engineering notes</h3>
      <ul>
        <li>Run as background jobs; stream progress to client via WebSocket.</li>
        <li>Show inbox as soon as ≥10 leads are processed; finish in background.</li>
        <li>Budget: ~1 LLM call per conversation for steps 2–4 combined (single structured-output prompt).</li>
      </ul>
      <div class="ep-try">▶ Watch the import finish, then tap <b>Open my inbox</b>.</div>`
  },
  inbox: {
    sid: 'S1', title: 'Inbox — CRM Buckets', phase: 'p1', feats: 'F1 · Lead Filtering / CRM Buckets (+F8 score, Phase 3)',
    html: `
      <h3>What to build</h3>
      <p>The home screen. Every WhatsApp lead, auto-sorted into buckets. Replaces manual tagging — agent should find "who needs me right now" in &lt;3 seconds.</p>
      <h3>Bucket state machine <span class="ftag">F1</span></h3>
      <ul>
        <li><code>New</code> — first inbound, no agent reply yet</li>
        <li><code>Action Needed</code> — last message is from the lead, or next-action due</li>
        <li><code>Waiting</code> — agent replied last, awaiting lead</li>
        <li><code>Cold</code> — no activity 72h (configurable)</li>
      </ul>
      <p>Transitions run server-side on every message event. Manual override pins the bucket until the next inbound message.</p>
      <h3>API</h3>
      <ul>
        <li><code>GET /leads?bucket=&q=</code> → sorted by priority score, then recency</li>
        <li>WebSocket <code>lead.updated</code> re-sorts the list live</li>
      </ul>
      <h3>Phase 3 on this screen</h3>
      <ul><li>Score badge (purple) <span class="ftag p3">F8</span> — render behind a feature flag; ship hidden in Phase 1.</li></ul>
      <div class="ep-try">▶ Try it: tap the filter chips, then open <b>Sarah Mitchell</b>.</div>`
  },
  lead: {
    sid: 'S2', title: 'Lead Detail', phase: 'p1', feats: 'F2 Summaries · F3 Next Action · F4 AI Replies',
    html: `
      <h3>What to build</h3>
      <p>The core loop: <b>read summary → see next action → tap an AI draft → send</b>. Target: re-engage any lead in under 10 seconds without scrolling history.</p>
      <h3>AI Summary <span class="ftag">F2</span></h3>
      <ul>
        <li>Structured fields (budget / area / type / timeline) + prose + fact chips.</li>
        <li>Regenerate async after each inbound message, debounced 60s.</li>
        <li>Store as <code>lead.summary</code> JSON; show staleness indicator if &gt;24h old.</li>
      </ul>
      <h3>Next Action <span class="ftag">F3</span></h3>
      <ul>
        <li>One action per lead: <code>{label, reason, due}</code>. "Mark done" regenerates; "Snooze" defers due date.</li>
        <li>Powers inbox hints, daily report (F5) and Todoist tasks.</li>
      </ul>
      <h3>AI Replies <span class="ftag">F4</span></h3>
      <ul>
        <li>3 drafts per context, generated on thread-open (don't block render — skeleton chips).</li>
        <li>Tap → fills composer, fully editable. <b>Never auto-send in Phase 1.</b></li>
        <li>Log accept / edit-distance / reject per draft — this is the eval dataset for prompt tuning.</li>
      </ul>
      <h3>Send path</h3>
      <ul><li><code>POST /leads/:id/messages</code> → relayed through the WA session → bucket flips to Waiting → follow-up timer (6a) arms.</li></ul>
      <div class="ep-try">▶ Try it: tap an AI draft, hit send, and watch the bucket flip + follow-up arm.</div>`
  },
  followups: {
    sid: 'S3', title: 'Auto Follow-ups', phase: 'p1', feats: 'F6 · rules 6a 6b 6c',
    html: `
      <h3>What to build</h3>
      <p>A rule engine with exactly three rule types in Phase 1, plus a visible queue of everything Sailor is about to send on the agent's behalf. <b>Transparency is the trust feature</b> — agents must see and cancel anything before it fires.</p>
      <h3>Rules</h3>
      <ul>
        <li><span class="ftag">F6a</span> No-reply nudge after X hours (default 4, agent-tunable)</li>
        <li><span class="ftag">F6b</span> Viewing reminder at T-24h (time/address/agent contact merged in)</li>
        <li><span class="ftag">F6c</span> Cold re-engagement after 3 days (new listing or check-in)</li>
      </ul>
      <h3>Scheduler</h3>
      <ul>
        <li>Delayed job per (lead, rule) — e.g. BullMQ / Cloud Tasks. <b>Cancel on any inbound reply.</b></li>
        <li>Message content generated at send time (not queue time) so it reflects the latest context.</li>
      </ul>
      <h3>Guardrails</h3>
      <ul>
        <li>Quiet hours 21:00–08:00 lead-local; max 1 auto-message per lead per day.</li>
        <li>Opt-out detection ("stop messaging me") → suppress all automation, flag the lead.</li>
      </ul>
      <div class="ep-try">▶ Try it: toggle a rule, adjust the hours stepper, cancel a queued send.</div>`
  },
  reports: {
    sid: 'S4', title: 'Daily Report', phase: 'p1', feats: 'F5 · Daily Lead Reports (Email / Todoist)',
    html: `
      <h3>What to build</h3>
      <p>A daily digest cron (per agent timezone, default 07:30) delivered to <b>email</b> and optionally <b>Todoist</b> (one task per pending next-action). This screen previews exactly what gets sent.</p>
      <h3>Digest contents</h3>
      <ul>
        <li>Stats: new leads, replies sent, viewings booked, avg response time</li>
        <li>"Needs action today" — top 5 leads by priority with their next action (F3)</li>
        <li>Auto-activity summary: what the follow-up engine (F6) sent overnight</li>
      </ul>
      <h3>Engineering notes</h3>
      <ul>
        <li>Email: transactional provider (Resend/SES), MJML/React-Email template.</li>
        <li>Todoist: REST API, <code>POST /tasks</code> with due dates from next-action <code>due</code>.</li>
        <li>Idempotency key per (agent, date) — never double-send.</li>
      </ul>
      <div class="ep-try">▶ The mail card here is the literal email layout — hand to the email template dev as-is.</div>`
  },
  settings: {
    sid: 'S5', title: 'Settings & Integrations', phase: 'p1', feats: 'Supports F5 F6 (+F7b calendar, Phase 2)',
    html: `
      <h3>What to build</h3>
      <ul>
        <li><b>WhatsApp connection card</b> — session health, reconnect flow (links back to S0b QR).</li>
        <li><b>Integrations</b> — Email (built-in), Todoist OAuth <span class="ftag">F5</span>, Google Calendar OAuth (ship the row now, gate behind Phase 2 flag — needed by Viewing Booking Bot <span class="ftag p2">F7b</span>).</li>
        <li><b>AI tone</b> — Professional / Friendly / Concise; injected into every reply-gen prompt (F4).</li>
        <li><b>Quiet hours</b> — feeds the F6 scheduler guardrail.</li>
      </ul>
      <h3>Engineering notes</h3>
      <ul><li>Session-drop is the #1 support issue for WA-Web products — push-notify on disconnect and make reconnect one tap.</li></ul>`
  },
  bots: {
    sid: 'S6', title: 'Bot Gallery', phase: 'p2', feats: 'F7 · bots 7a–7g',
    html: `
      <h3>What to build <span class="pill p2">Phase 2</span></h3>
      <p>Gallery of 7 pre-built bots (7a–7g). Each bot is a <b>stored conversation graph</b> executed by one shared runtime — the pre-built bots and custom bots (S7) use the same engine and schema.</p>
      <h3>Runtime model</h3>
      <ul>
        <li>When a bot is active on a lead, inbound messages route to the bot engine instead of (or before) the agent.</li>
        <li>Every bot has a <b>handoff condition</b>; handoff = bucket → Action Needed + context note pinned to thread + push notification.</li>
        <li>Bot messages are visibly labeled in the thread (see Sarah's thread style) — agents must always distinguish bot vs. human sends.</li>
      </ul>
      <h3>Per-bot notes</h3>
      <ul>
        <li><span class="ftag p2">7a</span> Qualification: structured Q&A → writes facts into <code>lead.summary</code> + score</li>
        <li><span class="ftag p2">7b</span> Booking: slot picker → Google Calendar insert (needs S5 OAuth)</li>
        <li><span class="ftag p2">7e</span> Handoff: intent classifier on every bot-handled message ("negotiation", "complaint", "complex") → escalate</li>
      </ul>
      <div class="ep-try">▶ Try it: toggle a bot, then open <b>＋ Create custom bot</b>.</div>`
  },
  builder: {
    sid: 'S7', title: 'Custom Bot Builder', phase: 'p2', feats: 'F7 · no-code builder',
    html: `
      <h3>What to build <span class="pill p2">Phase 2</span></h3>
      <p>No-code, <b>linear-with-branches</b> block editor (keep it vertical like this mock — don't build a freeform canvas for v1). Four block types:</p>
      <ul>
        <li><b>Trigger</b> — what starts the bot (new lead, keyword, bucket change, manual)</li>
        <li><b>Ask</b> — question + expected answer type (choice / number / date / free text)</li>
        <li><b>Logic</b> — score, tag, branch on answer</li>
        <li><b>Handoff</b> — exit conditions to the agent</li>
      </ul>
      <h3>Storage & execution</h3>
      <ul>
        <li>Persist as a JSON graph: <code>{nodes:[{id,type,config,next}]}</code> — interpreter walks it per inbound message.</li>
        <li>Version on publish; running conversations finish on their pinned version.</li>
        <li>Test mode: simulated chat in a drawer before publishing.</li>
      </ul>
      <div class="ep-try">▶ Try it: tap the dashed buttons to append blocks.</div>`
  },
  templates: {
    sid: 'S8', title: 'Templates', phase: 'p3', feats: 'F9a · message templates',
    html: `
      <h3>What to build <span class="pill p3">Phase 3</span></h3>
      <p>CRUD for reusable messages with merge variables, surfaced inside the composer (S2) via a templates button.</p>
      <h3>Engineering notes</h3>
      <ul>
        <li>Variables: <code>{{name}} {{property}} {{date}} {{time}} {{agent_phone}}</code> — resolve from lead + viewing records at insert time; highlight unresolved vars red before send.</li>
        <li>Categories fixed in v1: Intro / Follow-up / Viewing confirmation / Rejection.</li>
        <li>Brokerage-shared template libraries = Phase 3 stretch (ties into F9 customization).</li>
        <li>AI reply drafts (F4) should prefer wording from the agent's templates — feed them into the reply-gen prompt as style examples.</li>
      </ul>`
  },
  broadcast: {
    sid: 'S9', title: 'Broadcasting', phase: 'p3', feats: 'F10 · bulk messaging',
    html: `
      <h3>What to build <span class="pill p3">Phase 3</span></h3>
      <p>Three-step wizard: <b>Audience → Message → Review & schedule</b>. Segments combine bucket, area, score and listing-interest filters.</p>
      <h3>Compliance is the feature <span class="ftag p3">F10</span></h3>
      <ul>
        <li>Only contacts with recorded opt-in are sendable; show the excluded count honestly (like this mock: 23 matched, 19 opted-in).</li>
        <li>Bulk sends via linked-device sessions risk WhatsApp bans — <b>route broadcasts through the WhatsApp Business Cloud API with approved template messages</b>, throttled.</li>
        <li>Every broadcast message carries an opt-out path; opt-outs propagate to the suppression list instantly.</li>
      </ul>
      <h3>Data</h3>
      <ul><li><code>Broadcast {id, segmentQuery, templateId, scheduledAt, status, sent/delivered/replied counts}</code> — replies route back into the inbox as Action Needed.</li></ul>`
  }
};

/* ============================================================
   FLOW MAP — nodes & edges
   ============================================================ */
const FLOW_NODES = [
  { id: 'fob1', x: 20,  y: 70,  ph: 'p1', fid: 'S0a', name: 'Welcome', desc: 'Value prop → Connect WhatsApp', go: 'ob1' },
  { id: 'fob2', x: 20,  y: 190, ph: 'p1', fid: 'S0b', name: 'Link WhatsApp', desc: 'QR scan, keeps own number', go: 'ob2' },
  { id: 'fob3', x: 20,  y: 310, ph: 'p1', fid: 'S0c', name: 'AI Import', desc: 'Backfill 90d of chats → buckets', go: 'ob3' },

  { id: 'finbox', x: 310, y: 190, ph: 'p1', fid: 'S1 · F1', name: 'Inbox / Buckets', desc: 'Action Needed · Waiting · New · Cold', go: 'inbox' },
  { id: 'flead',  x: 600, y: 110, ph: 'p1', fid: 'S2 · F2 F3 F4', name: 'Lead Detail', desc: 'Summary → Next action → AI draft → Send', go: 'lead' },
  { id: 'fsend',  x: 890, y: 110, ph: 'p1', fid: 'sys', name: 'Message sent', desc: 'Bucket → Waiting · follow-up timer arms', sys: true },

  { id: 'frules', x: 600, y: 330, ph: 'p1', fid: 'S3 · F6', name: 'Follow-up Rules', desc: '6a no-reply · 6b viewing · 6c cold', go: 'followups' },
  { id: 'fqueue', x: 890, y: 330, ph: 'p1', fid: 'sys', name: 'Scheduler', desc: 'Queued sends · cancel on reply · quiet hours', sys: true },
  { id: 'freport', x: 890, y: 470, ph: 'p1', fid: 'S4 · F5', name: 'Daily Report', desc: '07:30 digest → Email / Todoist', go: 'reports' },
  { id: 'fsettings', x: 310, y: 470, ph: 'p1', fid: 'S5', name: 'Settings', desc: 'WA session · integrations · tone · quiet hours', go: 'settings' },

  { id: 'fbots', x: 310, y: 640, ph: 'p2', fid: 'S6 · F7', name: 'Bot Gallery', desc: '7 pre-built bots, one runtime', go: 'bots' },
  { id: 'fbuilder', x: 20, y: 640, ph: 'p2', fid: 'S7 · F7', name: 'Bot Builder', desc: 'No-code blocks → JSON graph', go: 'builder' },
  { id: 'fhandoff', x: 600, y: 640, ph: 'p2', fid: 'sys · 7e', name: 'Bot ↔ Agent handoff', desc: 'Escalates to Action Needed with context', sys: true },

  { id: 'fscore', x: 1040, y: 640, ph: 'p3', fid: 'F8', name: 'Lead Scoring', desc: 'Badge in inbox & detail · sort order', sys: true },
  { id: 'ftpl', x: 20, y: 770, ph: 'p3', fid: 'S8 · F9a', name: 'Templates', desc: 'Merge-variable messages → composer', go: 'templates' },
  { id: 'fbc', x: 310, y: 770, ph: 'p3', fid: 'S9 · F10', name: 'Broadcasting', desc: 'Segment → template → throttled send', go: 'broadcast' }
];

const FLOW_EDGES = [
  ['fob1','fob2'], ['fob2','fob3'], ['fob3','finbox'],
  ['finbox','flead'], ['flead','fsend'],
  ['fsend','fqueue','dash'],            // sending arms follow-up timer
  ['frules','fqueue'], ['fqueue','finbox','dash'],  // auto-sends update buckets
  ['fqueue','freport','dash'],
  ['finbox','frules'],
  ['finbox','fsettings'],
  ['fbots','fhandoff'], ['fbuilder','fbots'], ['fhandoff','flead','dash'],
  ['fscore','finbox','dash'],
  ['ftpl','fbc'], ['fbc','finbox','dash']
];

/* ============================================================
   BUILD SPEC — long-form engineering document
   ============================================================ */
const SPEC_HTML = `
<h1>Sailor — Engineering Build Spec</h1>
<p class="lede">AI WhatsApp CRM for real estate agents. Product reference: <b>meethadi.com</b> · Feature source: <b>Sailor_MVP_Phases.pdf</b> · Interactive reference: the Prototype tab of this document.</p>

<div class="callout"><b>One-line product:</b> the agent keeps working in WhatsApp; Sailor watches every conversation, sorts leads into buckets, tells the agent what to do next, drafts the replies, and follows up automatically when the agent doesn't.</div>

<h2>1 · Architecture</h2>
<pre>
WhatsApp (agent's own number)
   │  linked-device session (Phase 1) / Business Cloud API (broadcasts, Phase 3)
   ▼
┌──────────────┐   message events    ┌──────────────────────────────┐
│  WA Gateway   │ ──────────────────▶ │  Ingest service               │
│  (session mgr)│ ◀────────────────── │  • dedupe, persist Message    │
└──────────────┘    send commands     │  • emit lead.message event    │
                                      └──────────┬───────────────────┘
                                                 ▼
                       ┌─────────────────────────────────────────────┐
                       │  AI Pipeline (async workers, queue-driven)  │
                       │  1 classify lead vs. noise                  │
                       │  2 bucket state machine            (F1)     │
                       │  3 summary + fact extraction       (F2)     │
                       │  4 next-action generation          (F3)     │
                       │  5 reply drafts (on thread open)   (F4)     │
                       └──────────┬──────────────────────────────────┘
                                  ▼
   ┌────────────┐      ┌──────────────────┐      ┌───────────────────┐
   │ Scheduler  │      │  Core API + WS   │      │ Digest cron (F5)  │
   │ (F6 rules) │◀────▶│  REST + realtime │      │ email + Todoist   │
   └────────────┘      └────────┬─────────┘      └───────────────────┘
                                ▼
                        Mobile app (this prototype)
</pre>
<ul>
  <li><b>WA Gateway:</b> one linked-device session per agent (multi-device protocol). Session health is critical path — heartbeat, auto-reconnect, push notification on drop.</li>
  <li><b>AI pipeline:</b> steps 2–4 are a single structured-output LLM call per inbound message (JSON: bucket, summary fields, facts, next action). Step 5 runs on demand when a thread opens. Use the latest Claude model via the API; temperature low; every output logged with accept/edit/reject feedback for evals.</li>
  <li><b>Scheduler:</b> delayed jobs keyed <code>(leadId, ruleId)</code>; hard invariant — <b>any inbound message from the lead cancels that lead's pending jobs</b>.</li>
</ul>

<h2>2 · Data model</h2>
<table>
<tr><th>Entity</th><th>Key fields</th><th>Notes</th></tr>
<tr><td><code>Agent</code></td><td>id, name, phone, email, tz, tonePreference, quietHours, integrations{}</td><td>One WA session per agent</td></tr>
<tr><td><code>Lead</code></td><td>id, agentId, name, phone, bucket, bucketPinned, score, source, optedOut</td><td>bucket ∈ new | action | waiting | cold</td></tr>
<tr><td><code>Message</code></td><td>id, leadId, direction, body, sentBy (agent|auto|bot), waMessageId, ts</td><td>sentBy drives thread labels & analytics</td></tr>
<tr><td><code>Summary</code></td><td>leadId, budget, area, propertyType, timeline, prose, facts[], updatedAt</td><td>regenerated async, debounced 60s (F2)</td></tr>
<tr><td><code>NextAction</code></td><td>leadId, label, reason, due, status (open|done|snoozed)</td><td>one open action per lead (F3)</td></tr>
<tr><td><code>ReplyDraft</code></td><td>id, leadId, body, outcome (accepted|edited|rejected), editDistance</td><td>eval dataset for F4 prompt tuning</td></tr>
<tr><td><code>FollowUpRule</code></td><td>agentId, type (6a|6b|6c), enabled, params{hours|days}</td><td>3 fixed types in Phase 1</td></tr>
<tr><td><code>ScheduledMessage</code></td><td>id, leadId, ruleId, fireAt, status (queued|sent|cancelled), bodyPreview</td><td>body generated at send time</td></tr>
<tr><td><code>Viewing</code></td><td>id, leadId, propertyAddress, startsAt, calendarEventId</td><td>feeds 6b + Phase 2 booking bot</td></tr>
<tr><td><code>Bot</code> <span class="pill p2">P2</span></td><td>id, agentId, name, graph(JSON), version, enabled</td><td>shared runtime for 7a–7g + custom</td></tr>
<tr><td><code>Template</code> <span class="pill p3">P3</span></td><td>id, agentId, category, name, body (merge vars)</td><td>F9a</td></tr>
<tr><td><code>Broadcast</code> <span class="pill p3">P3</span></td><td>id, segmentQuery, templateId, scheduledAt, counts{}</td><td>Cloud API template messages only (F10)</td></tr>
</table>

<h2>3 · API surface (Phase 1)</h2>
<table>
<tr><th>Endpoint</th><th>Purpose</th></tr>
<tr><td><code>POST /session/qr</code> · <code>GET /session/status</code></td><td>WhatsApp linking (S0b) + health (S5)</td></tr>
<tr><td><code>GET /leads?bucket=&q=</code></td><td>Inbox list, priority-sorted (S1)</td></tr>
<tr><td><code>GET /leads/:id</code> · <code>PATCH /leads/:id</code></td><td>Detail incl. summary + next action; bucket override (S2)</td></tr>
<tr><td><code>GET /leads/:id/messages?cursor=</code></td><td>Thread, paginated (S2)</td></tr>
<tr><td><code>POST /leads/:id/messages</code></td><td>Send via WA gateway; flips bucket; arms 6a (S2)</td></tr>
<tr><td><code>GET /leads/:id/drafts</code> · <code>POST /drafts/:id/outcome</code></td><td>AI reply drafts + feedback logging (F4)</td></tr>
<tr><td><code>GET/PATCH /rules</code> · <code>GET /scheduled</code> · <code>DELETE /scheduled/:id</code></td><td>Follow-up rules & queue (S3, F6)</td></tr>
<tr><td><code>GET /report/preview</code> · <code>PATCH /report/settings</code></td><td>Digest preview & delivery config (S4, F5)</td></tr>
<tr><td><code>WS /realtime</code></td><td>lead.updated · message.created · session.status</td></tr>
</table>

<h2>4 · AI pipeline details</h2>
<h3>Single inbound-message call (F1+F2+F3)</h3>
<p>One structured-output call per inbound message returning <code>{bucket, summary{...}, facts[], nextAction{label,reason,due}}</code>. Context window: last 30 messages + current summary. Debounce rapid-fire messages 60s so bursts cost one call.</p>
<h3>Reply drafts (F4)</h3>
<p>Generated when the agent opens a thread (skeleton chips while loading). Prompt inputs: thread, summary, next action, agent tone preference, 3 recent agent-written messages as style examples (and templates, once F9a ships). Three drafts with distinct strategies: <i>direct answer · advance-the-deal · add-value</i>. <b>No auto-send anywhere in Phase 1</b> — the agent always taps.</p>
<h3>Quality loop</h3>
<p>Every draft logs accepted / edited (with diff) / rejected. Weekly eval against this dataset before any prompt change ships.</p>

<h2>5 · Follow-up engine guardrails (F6)</h2>
<ul>
  <li>Inbound reply cancels all queued jobs for that lead — enforced at send time, not just enqueue time.</li>
  <li>Quiet hours (default 21:00–08:00 lead-local) and max 1 auto-message / lead / day.</li>
  <li>Opt-out phrases detected → suppress automation, flag lead, surface in agent's report.</li>
  <li>Every auto-send appears in the thread labeled "Auto" — agents must never be surprised by what Sailor sent.</li>
</ul>

<h2>6 · Phase rollout & acceptance criteria</h2>
<table>
<tr><th>Phase</th><th>Scope</th><th>Done when…</th></tr>
<tr><td><span class="pill p1">Phase 1</span></td><td>S0–S5: onboarding, inbox buckets, lead detail (summary / next action / AI replies), follow-up rules 6a–6c, daily report, settings</td><td>An agent can onboard in &lt;3 min, see a pre-sorted inbox, send an AI draft in ≤2 taps, and receives the 07:30 digest. Follow-ups never fire after a lead replies, in quiet hours, or twice in a day.</td></tr>
<tr><td><span class="pill p2">Phase 2</span></td><td>S6–S7: bot runtime, 7 pre-built bots, no-code builder, calendar integration</td><td>Qualification bot can take a brand-new lead to scored-and-handed-off with zero agent input; every handoff lands as Action Needed with a context note in &lt;60s.</td></tr>
<tr><td><span class="pill p3">Phase 3</span></td><td>F8 scoring (inbox badges + sort), S8 templates, S9 broadcasting via Cloud API</td><td>Scores update on every message event; broadcasts send only to opted-in contacts through approved WhatsApp templates with per-message opt-out.</td></tr>
</table>

<h2>7 · Suggested stack</h2>
<ul>
  <li><b>Mobile app:</b> React Native (Expo) — screens map 1:1 to S0–S9 in the prototype.</li>
  <li><b>Backend:</b> Node/TypeScript, Postgres, Redis (+BullMQ scheduler), WebSockets.</li>
  <li><b>WA layer:</b> multi-device linked session lib for Phase 1; Meta WhatsApp Cloud API onboarding in parallel for Phase 3 broadcasts.</li>
  <li><b>AI:</b> Claude API with structured outputs; one prompt file per pipeline step, versioned in repo.</li>
  <li><b>Email:</b> Resend/SES + React-Email. <b>Todoist:</b> REST v2. <b>Calendar (P2):</b> Google Calendar API.</li>
</ul>

<h2>8 · Prototype → spec mapping</h2>
<table>
<tr><th>Prototype screen</th><th>PDF feature</th><th>Phase</th></tr>
<tr><td>S0 Onboarding (3 steps)</td><td>infrastructure for all</td><td>1</td></tr>
<tr><td>S1 Inbox</td><td>F1 buckets (+F8 score badge)</td><td>1 (+3)</td></tr>
<tr><td>S2 Lead Detail</td><td>F2 summaries · F3 next action · F4 AI replies</td><td>1</td></tr>
<tr><td>S3 Follow-ups</td><td>F6 (6a 6b 6c)</td><td>1</td></tr>
<tr><td>S4 Daily Report</td><td>F5 email/Todoist digest</td><td>1</td></tr>
<tr><td>S5 Settings</td><td>supporting all + calendar for 7b</td><td>1</td></tr>
<tr><td>S6 Bot Gallery</td><td>F7 (7a–7g)</td><td>2</td></tr>
<tr><td>S7 Bot Builder</td><td>F7 custom bots</td><td>2</td></tr>
<tr><td>S8 Templates</td><td>F9a</td><td>3</td></tr>
<tr><td>S9 Broadcasting</td><td>F10</td><td>3</td></tr>
</table>
`;
