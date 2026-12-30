import fs from 'node:fs';

const js = fs.readdirSync('dist/assets').find((n) => n.endsWith('.js'));
const t = fs.readFileSync(`dist/assets/${js}`, 'utf8');
const i = t.indexOf('images/hero/hero.jpeg');
console.log(t.slice(i - 30, i + 40));

const base = 'http://127.0.0.1:4173';
const paths = [
  '/',
  '/gallery/wedding',
  '/gallery/birthday',
  '/gallery/pre-wedding',
  '/gallery/baby-shoot',
  '/images/hero/hero.jpeg',
  '/images/wedding/1.jpeg',
  '/images/birthday/1001104497.jpg.jpeg',
  '/images/pre-wedding/1001213178.jpg.jpeg',
  '/images/baby-shoot/1001104498.jpg.jpeg',
];
let failed = 0;
for (const p of paths) {
  const res = await fetch(base + p);
  const type = res.headers.get('content-type') || '';
  const ok = p.startsWith('/images/')
    ? res.status === 200 && type.startsWith('image/')
    : res.status === 200 && type.includes('text/html');
  console.log(ok ? 'OK' : 'FAIL', res.status, type, p);
  if (!ok) failed += 1;
}
if (failed) process.exitCode = 1;
