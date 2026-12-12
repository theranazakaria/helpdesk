// Public, search-engine friendly pages (served at /, /features, /about, /help, /privacy) plus /sitemap.xml and /robots.txt
// The site address is read from the request, so no domain needs to be edited anywhere.
const SITE_NAME = 'CIT Office Desk';
const COLLEGE = 'Government College of Technology, Kamalia';
const PAGES = {
  home: {
    path: '/', title: 'CIT Office Desk | Department management system',
    desc: 'CIT Office Desk helps the Computer Information Technology department at Government College of Technology, Kamalia manage tasks, timetables, leave, progress and marks in one place.',
    h1: 'Run the CIT department from one secure desk',
    body: `<p class="lead">CIT Office Desk is the task, timetable, leave and evaluation system of the Computer Information Technology department at ${COLLEGE}. The HOD assigns work, teachers update their progress, and everyone can see who is free.</p>
<p><a class="btn" href="/app">Staff sign in</a> <a class="btn ghost" href="/features">See all features</a></p>
<h2>What it does</h2>
<div class="grid">
<section><h3>Tasks with deadlines and marks</h3><p>Assign work to one teacher, selected teachers, all staff or class tutors, set marks, and follow progress with clear charts.</p></section>
<section><h3>Digital timetable</h3><p>A weekly timetable in the familiar period format, with free-slot search so meetings and cover are easy to plan.</p></section>
<section><h3>Leave and short leave</h3><p>Apply for leave, or for a few hours with a free colleague covering your lectures. Everyone can see the cover load.</p></section>
<section><h3>Reminders and WhatsApp</h3><p>In-app notifications, hourly overdue alerts and one-tap WhatsApp messages that open ready to send.</p></section>
<section><h3>Progress and evaluation</h3><p>Individual progress, grades and achievements for every staff member and class tutor.</p></section>
<section><h3>Private and role based</h3><p>Staff, class tutors, admins and the super admin each see only what they should. Read the <a href="/privacy">privacy and security page</a>.</p></section>
</div>`
  },
  features: {
    path: '/features', title: 'Features | CIT Office Desk',
    desc: 'Task assignment with marks, weekly timetable, leave and short leave with cover, notifications, WhatsApp messages, progress dashboards and evaluation for the CIT department.',
    h1: 'Features of CIT Office Desk',
    body: `<h2>For the head of department</h2><ul>
<li>Assign tasks to one person, selected people, all staff, class tutors only, or everyone, with deadlines, priority, instructions and optional marks.</li>
<li>Repeat a task weekly for up to 12 weeks, for example the weekly lesson plan.</li>
<li>Overdue follow-up queue showing how many days late each task is, with one-tap WhatsApp reminders.</li>
<li>Staff, tutor and leave dashboards with charts, individual progress pages and printable reports.</li>
<li>Leave approval, short leave approval, misconduct reports, announcements and a weekly summary message.</li>
<li>Super admin view of every admin team, with each admin report available separately.</li>
</ul>
<h2>For teachers and class tutors</h2><ul>
<li>See assigned tasks, update the status, add a note or a photo of the work, and read the HOD's instructions.</li>
<li>Check your timetable, find free time of colleagues, and request short leave with a free colleague as cover.</li>
<li>Personal to-do list, notifications, achievements and your own marks.</li>
<li>Works on phones and computers and can be installed like an app.</li>
</ul>
<h2>Built-in assistant</h2><p>Ask the assistant to open a page, show overdue tasks, find a colleague's free slots, add a to-do or prefill a new task.</p>
<p><a class="btn" href="/app">Staff sign in</a></p>`
  },
  about: {
    path: '/about', title: 'About | CIT Office Desk',
    desc: `About CIT Office Desk, the department management system of the Computer Information Technology department at ${COLLEGE}.`,
    h1: 'About CIT Office Desk',
    body: `<p>CIT Office Desk was created for the Computer Information Technology (CIT) department at ${COLLEGE}. It replaces scattered notices, messages and paper registers with a single place where responsibilities, deadlines, timetables and leave are managed.</p>
<h2>Why it exists</h2><p>A head of department coordinates teaching, practical work, staff duties, student activities and records. This system keeps that work organised, makes progress visible and saves time on routine follow-ups.</p>
<h2>Who uses it</h2><ul><li>The head of department and admins who assign and review work.</li><li>Teachers and class tutors who complete tasks and manage their timetable and leave.</li><li>The super admin who oversees every admin team.</li></ul>
<p>Accounts are created by the department. There is no public sign-up. <a href="/app">Staff sign in</a></p>`
  },
  help: {
    path: '/help', title: 'Help and FAQ | CIT Office Desk',
    desc: 'Answers to common questions about signing in, WhatsApp messages, short leave, notifications and installing CIT Office Desk on a phone.',
    h1: 'Help and frequently asked questions',
    faq: [
      ['How do I get an account?', 'Accounts are created by the head of department or an admin. Ask them for your username and a temporary password, then change the password from My account after you sign in.'],
      ['I forgot my password. What should I do?', 'Ask your HOD or admin to reset it. After five wrong attempts the sign-in is paused for 15 minutes.'],
      ['How do WhatsApp messages work?', 'The system opens WhatsApp with the message already written to the right person. You only press send. For this to work, a valid phone number must be saved in the profile, for example 0300 1234567.'],
      ['How does short leave work?', 'Choose the date and hours, then pick a colleague who is free in that slot to cover your lectures. Your admin approves the request and the cover colleague is notified.'],
      ['How do I get notifications on my phone or computer?', 'Open the bell, choose Enable alerts and allow notifications in your browser. Alerts appear while the site is open in a browser tab.'],
      ['Can I install it like an app?', 'Yes. In Chrome or Edge choose Install app or Add to Home screen. On iPhone use Share and then Add to Home Screen.'],
      ['Who can see my data?', 'You see your own tasks and notes. Admins see only their own team. Only the super admin sees every team. Read the privacy and security page for details.']
    ],
    body: ''
  },
  privacy: {
    path: '/privacy', title: 'Privacy and security | CIT Office Desk',
    desc: 'How CIT Office Desk protects staff data: role based access, encrypted connections, hashed passwords, activity logging and private team scopes.',
    h1: 'Privacy and security',
    body: `<p>CIT Office Desk holds work records for the department. It is a private system: there is no public sign-up and search engines are asked not to index the application.</p>
<h2>How data is protected</h2><ul>
<li>All traffic uses HTTPS and the site tells browsers to always use it.</li>
<li>Passwords are stored only as salted hashes. They cannot be read, even by administrators.</li>
<li>Sessions end after 12 hours and are cancelled when a password changes. Repeated wrong passwords pause sign-in.</li>
<li>Every user has a role. Staff see their own work, admins see only their own team, and the super admin oversees all teams.</li>
<li>Sensitive reports such as misconduct records are limited to admins.</li>
<li>Important actions are written to an activity log with the time and the person responsible.</li>
<li>Strict browser security headers block scripts from other sites.</li>
</ul>
<h2>Your responsibilities</h2><ul><li>Use a password of at least 8 characters with letters and numbers, and do not share it.</li><li>Sign out on shared computers.</li><li>Tell the HOD at once if you think someone else knows your password.</li></ul>`
  }
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const CSS = `:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;font:16px/1.6 "Segoe UI",system-ui,-apple-system,Roboto,sans-serif;background:#070b1a;color:#e8ecff}
body::before{content:"";position:fixed;inset:0;z-index:-1;background:radial-gradient(900px 500px at 10% -10%,rgba(139,92,255,.3),transparent 60%),radial-gradient(800px 450px at 100% 0,rgba(0,229,255,.2),transparent 55%)}
a{color:#00e5ff}header,main,footer{max-width:62rem;margin:0 auto;padding:1rem}header{display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between}
.logo{font-weight:900;letter-spacing:.08em;text-decoration:none;color:#fff;padding:.3rem .6rem;border-radius:10px;background:linear-gradient(135deg,#00e5ff,#ff2bd6)}nav a{margin-right:1rem;text-decoration:none;color:#c9d2ff}nav a:hover,nav a[aria-current]{color:#00e5ff}
h1{font-size:clamp(2rem,5vw,3.2rem);line-height:1.1;text-shadow:0 0 24px rgba(0,229,255,.45)}h2{margin-top:2rem}.lead{font-size:1.15rem;color:#c9d2ff}
.btn{display:inline-block;padding:.7rem 1.2rem;border-radius:11px;background:linear-gradient(135deg,#00e5ff,#8b5cff);color:#021018;font-weight:700;text-decoration:none;box-shadow:0 4px 0 rgba(0,0,0,.4),0 10px 24px -8px #00e5ff}.btn.ghost{background:transparent;color:#e8ecff;border:1px solid #3a4684;box-shadow:none}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:1rem}.grid section{background:rgba(18,24,54,.75);border:1px solid rgba(130,150,255,.25);border-radius:16px;padding:1rem}.grid h3{margin:.2rem 0 .4rem}
details{background:rgba(18,24,54,.75);border:1px solid rgba(130,150,255,.25);border-radius:12px;padding:.8rem 1rem;margin:.6rem 0}summary{cursor:pointer;font-weight:600}footer{color:#93a0d0;font-size:.9rem;border-top:1px solid rgba(130,150,255,.2);margin-top:2rem}footer a{margin-right:1rem}
@media(max-width:600px){nav a{display:inline-block;margin:.2rem .8rem .2rem 0}}`;
function render(key, site, cfg) {
  const raw = PAGES[key], url = site + raw.path, S1 = x => subst(x, cfg, false), S2 = x => subst(x, cfg, true);
  const p = { ...raw, title: S1(raw.title), desc: S1(raw.desc), h1: S1(raw.h1), body: S2(raw.body || ''), faq: raw.faq ? raw.faq.map(f => [S1(f[0]), S1(f[1])]) : null };
  const org = { '@type': 'EducationalOrganization', name: cfg.college, department: { '@type': 'Organization', name: cfg.department + ' Department' } };
  if (cfg.college === DEF.college) org.address = { '@type': 'PostalAddress', addressLocality: 'Kamalia', addressCountry: 'PK' };
  const ld = [{ '@context': 'https://schema.org', '@type': 'WebSite', name: cfg.short + ' Office Desk', url: site + '/', inLanguage: 'en', publisher: org }];
  if (key !== 'home') ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.h1, item: url }] });
  if (p.faq) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(f => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) });
  const nav = [['/', 'Home'], ['/features', 'Features'], ['/about', 'About'], ['/help', 'Help'], ['/privacy', 'Privacy']].map(n => `<a href="${n[0]}"${n[0] === p.path ? ' aria-current="page"' : ''}>${n[1]}</a>`).join('');
  const faq = p.faq ? p.faq.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('') : '';
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}"><link rel="canonical" href="${url}">
<meta name="theme-color" content="#070b1a"><meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(cfg.short)} Office Desk"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="en_PK">
<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(p.title)}"><meta name="twitter:description" content="${esc(p.desc)}">
<link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="manifest" href="/manifest.webmanifest">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script></head><body>
<header><a class="logo" href="/" aria-label="${esc(cfg.short)} Office Desk home">${esc(cfg.short)}</a><nav aria-label="Main">${nav}<a href="/app">Sign in</a></nav></header>
<main><h1>${esc(p.h1)}</h1>${p.body}${faq}</main>
<footer><p>${esc(cfg.short)} Office Desk · ${esc(cfg.department)} Department · ${esc(cfg.college)}</p><p><a href="/">Home</a><a href="/features">Features</a><a href="/about">About</a><a href="/help">Help</a><a href="/privacy">Privacy</a></p></footer></body></html>`;
}
const DEF = { college: 'Government College of Technology, Kamalia', department: 'Computer Information Technology', short: 'CIT' };
async function loadCfg() {
  try {
    if (!process.env.DATABASE_URL && !process.env.DB_HOST) return DEF;
    const r = await require('./_pool').getPool().query('SELECT k,v FROM settings');
    const c = { ...DEF }; r.rows.forEach(x => { if (DEF[x.k] !== undefined) c[x.k] = x.v; }); return c;
  } catch (e) { return DEF; }
}
const subst = (str, c, escape) => { const e = escape ? esc : (x => x); return String(str).split(DEF.college).join(e(c.college)).split(DEF.department).join(e(c.department)).split('CIT Office Desk').join(e(c.short) + ' Office Desk').split('>CIT<').join('>' + e(c.short) + '<').split('CIT department').join(e(c.short) + ' department').split('CIT Department').join(e(c.short) + ' Department'); };
module.exports = async (req, res) => {
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost', proto = (req.headers['x-forwarded-proto'] || 'https').split(',')[0], site = proto + '://' + host;
  const p = String((req.query && req.query.p) || 'home');
  if (p === 'robots') { res.setHeader('Content-Type', 'text/plain; charset=utf-8'); res.setHeader('Cache-Control', 'public, s-maxage=3600'); return res.end(`User-agent: *\nAllow: /\nDisallow: /app\nDisallow: /api\n\nSitemap: ${site}/sitemap.xml\n`); }
  if (p === 'sitemap') {
    const d = new Date().toISOString().slice(0, 10);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8'); res.setHeader('Cache-Control', 'public, s-maxage=3600');
    return res.end(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(PAGES).map(k => `<url><loc>${site}${PAGES[k].path}</loc><lastmod>${d}</lastmod><changefreq>monthly</changefreq><priority>${k === 'home' ? '1.0' : '0.6'}</priority></url>`).join('\n')}\n</urlset>\n`);
  }
  if (!PAGES[p]) { res.statusCode = 404; res.setHeader('Content-Type', 'text/plain'); return res.end('Not found'); }
  res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return res.end(render(p, site, await loadCfg()));
};
