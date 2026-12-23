// One-off script: renders every EJS view to static HTML for www-folder hosting.
// Not part of the Node app itself — run once, then delete if you like.
const ejs = require('ejs');
const fs = require('fs');
const path = require('path');

const SITE = {
  domain: 'KSBuyya.com',
  companyName: 'Subramanayya Engineering Infrastructure Private Limited',
  shortName: 'SEIPL',
  phone: '+91-9036576742',
  whatsapp: '919036576742'
};

const pages = [
  { out: 'index.html', file: 'home', active: 'Home', title: 'SEIPL — Home' },
  { out: 'about/index.html', file: 'about', active: 'About', title: 'SEIPL — About Us' },
  { out: 'team/index.html', file: 'team', active: 'Team', title: 'SEIPL — Executive Team' },
  { out: 'mission/index.html', file: 'mission', active: 'Mission', title: 'SEIPL — Mission Statement' },
  { out: 'services/index.html', file: 'services', active: 'Services', title: 'SEIPL — Services' },
  { out: 'clients/index.html', file: 'clients', active: 'Clients', title: 'SEIPL — Clients' },
  { out: 'licenses/index.html', file: 'licenses', active: 'Licenses', title: 'SEIPL — Licenses' },
  { out: 'contact/index.html', file: 'contact', active: 'Contact', title: 'SEIPL — Contact Us' },
  { out: '404.html', file: '404', active: '', title: 'SEIPL — Page Not Found' }
];

const distDir = path.join(__dirname, 'www');
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

// Nav/footer link to clean paths like "/about" — Apache serves "/about/index.html"
// for that automatically as long as DirectoryIndex is index.html (the default),
// so no link rewriting is needed.

pages.forEach((p) => {
  const html = ejs.render(
    fs.readFileSync(path.join(__dirname, 'views', `${p.file}.ejs`), 'utf8'),
    { site: SITE, active: p.active, title: p.title },
    { views: [path.join(__dirname, 'views')], filename: path.join(__dirname, 'views', `${p.file}.ejs`) }
  );
  const outPath = path.join(distDir, p.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
  console.log('wrote', p.out);
});

// Copy static assets
fs.cpSync(path.join(__dirname, 'public'), distDir, { recursive: true });
console.log('copied public/ assets into www/');
