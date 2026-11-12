const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'projetos_github_com_apis.md'), 'utf8');
const rows = source.split(/\r?\n/).filter(line => /^\|\s*\d+\s*\|/.test(line));
if (rows.length !== 10) throw new Error('A tabela de referências deve conter os dez projetos.');

const clean = value => value.replace(/\*\*/g, '').trim();
const escape = value => value.replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const cards = rows.map(line => {
  const cells = line.split('|').slice(1, -1).map(clean);
  if (cells.length !== 7) throw new Error('Linha inválida na tabela de projetos.');
  const [id, name, link, description, stack, apis, level] = cells;
  const url = link.match(/\]\((https:\/\/github\.com\/[\w.-]+\/[\w.-]+)\)/)?.[1];
  if (!url) throw new Error('Link GitHub inválido: ' + name);
  const slug = normalize(name);
  const theme = /poke/.test(slug) ? 'pokemon' : /d&d|mtg|open5e/.test(slug) ? 'rpg' : /animex/.test(slug) ? 'anime' : 'jogos';
  const themeLabel = { pokemon:'Pokémon', rpg:'RPG e cartas', anime:'Anime', jogos:'Jogos' }[theme];
  return `<article class="project-card" data-theme="${theme}">
    <div class="card-top"><span class="theme">${themeLabel}</span><span class="project-number">${id.padStart(2, '0')}</span></div>
    <h3>${escape(name)}</h3><p class="description">${escape(description)}</p>
    <dl><dt>TECNOLOGIAS</dt><dd>${escape(stack)}</dd><dt>APIs E SERVIÇOS</dt><dd>${escape(apis)}</dd></dl>
    <div class="card-bottom"><span class="level" aria-label="Complexidade sugerida: ${[...level].length} de 5">${escape(level)}</span><a href="${escape(url)}" target="_blank" rel="noreferrer">Ver no GitHub <span aria-hidden="true">↗</span><span class="sr-only">: ${escape(name)} (nova aba)</span></a></div>
  </article>`;
}).join('\n');

const output = path.join(root, 'dist');
fs.mkdirSync(output, { recursive: true });
for (const file of ['styles.css', 'app.js', 'favicon.svg']) fs.copyFileSync(path.join(root, 'web', file), path.join(output, file));
const template = fs.readFileSync(path.join(root, 'web', 'index.html'), 'utf8');
fs.writeFileSync(path.join(output, 'index.html'), template.replace('{{PROJECTS}}', cards));
fs.copyFileSync(path.join(root, 'projetos_github_com_apis.md'), path.join(output, 'projetos_github_com_apis.md'));
console.log('Build concluído: página inicial com 10 projetos em dist.');
