import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = new URL('../dist/', import.meta.url);
const html = await fs.readFile(new URL('index.html', root), 'utf8');
assert.ok(!html.includes('<!-- GUIDE_CONTENT -->'), 'Guide rendu à la compilation');
for (const id of ['accueil', 'explorer', 'guide', 'methode', 'quiz', 'auteur']) assert.ok(html.includes(`id="${id}"`), id);
assert.ok(html.includes('Une méthode de travail dans un dossier'));
assert.ok(html.includes('14 décembre 2026'));
assert.equal((html.match(/class="skill-card"/g) || []).length, 3);
const base = '/GUIDE-Decouverte-Agents-Skills/';
async function checkFile(relative) {
  const file = new URL(relative, root);
  const stat = await fs.stat(file);
  return stat.isDirectory() ? fs.stat(new URL(relative.replace(/\/?$/, '/') + 'index.html', root)) : stat;
}
for (const [page, markup] of [['index.html', html], ['auteur/index.html', await fs.readFile(new URL('auteur/index.html', root), 'utf8')]]) {
  const ids = new Set([...markup.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const match of markup.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let url = match[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    if (url.startsWith('#')) { assert.ok(ids.has(url.slice(1)), `${page}: ${url}`); continue; }
    url = url.split('#')[0].split('?')[0];
    const relative = url.startsWith(base) ? url.slice(base.length) : path.posix.normalize(path.posix.join(path.posix.dirname(page), url));
    assert.ok(!relative.startsWith('..'), `Hors dist : ${url}`);
    await checkFile(relative);
  }
}
const hash = buffer => createHash('sha256').update(buffer).digest('hex');
assert.equal(hash(await fs.readFile(new URL('assets/logo-LN-IA.png', root))), hash(await fs.readFile(new URL('../docs/assets/logo-LN-IA.png', import.meta.url))));
assert.ok(!html.includes('localhost'));
console.log('RÉUSSI · Guide pré-rendu, six sections, trois exemples, ancres, ressources guide/auteur, sous-chemin Pages et logo.');
