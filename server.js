const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

const SITE = {
  domain: 'KSBuyya.com',
  companyName: 'Subramanayya Engineering Infrastructure Private Limited',
  shortName: 'SEIPL',
  phone: '+91-9036576742',
  whatsapp: '919036576742'
};

const pages = [
  { slug: '/', file: 'home', active: 'Home', title: 'SEIPL — Home' },
  { slug: '/about', file: 'about', active: 'About', title: 'SEIPL — About Us' },
  { slug: '/team', file: 'team', active: 'Team', title: 'SEIPL — Executive Team' },
  { slug: '/mission', file: 'mission', active: 'Mission', title: 'SEIPL — Mission Statement' },
  { slug: '/services', file: 'services', active: 'Services', title: 'SEIPL — Services' },
  { slug: '/clients', file: 'clients', active: 'Clients', title: 'SEIPL — Clients' },
  { slug: '/licenses', file: 'licenses', active: 'Licenses', title: 'SEIPL — Licenses' },
  { slug: '/contact', file: 'contact', active: 'Contact', title: 'SEIPL — Contact Us' }
];

pages.forEach((p) => {
  app.get(p.slug, (req, res) => {
    res.render(p.file, { site: SITE, active: p.active, title: p.title });
  });
});

// Friendly 404
app.use((req, res) => {
  res.status(404).render('404', { site: SITE, active: '', title: 'SEIPL — Page Not Found' });
});

app.listen(PORT, () => {
  console.log(`KSBuyya.com (SEIPL) site running at http://localhost:${PORT}`);
});
