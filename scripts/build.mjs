/**
 * LDS v2 build: tokens -> CSS/JSON, guards, API extraction, docs bundle (single HTML).
 * Usage: node scripts/build.mjs [outfile]
 */
import { build } from 'esbuild';
import fs from 'fs';
import path from 'path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
process.chdir(root);
const out = process.argv[2] || 'dist/lumberfi-design-system-v2.html';
const gen = 'apps/docs/src/generated';
fs.mkdirSync(gen, { recursive: true });
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

// 0. generated indexes (theme styles, docs, specs) from the component folders
await import('./gen-index.mjs');

// 1. tokens
await build({ entryPoints: ['packages/tokens/src/tokens.ts'], bundle: true, platform: 'node', format: 'esm', outfile: 'scripts/.tokens.mjs', logLevel: 'error' });
const tok = await import('./.tokens.mjs?' + Date.now());
fs.mkdirSync('packages/tokens/dist', { recursive: true });
fs.writeFileSync('packages/tokens/dist/tokens.css', '/* @lumberfi/tokens: generated. Do not edit. */\n' + tok.tokensCss());
fs.writeFileSync('packages/tokens/dist/tokens.json', JSON.stringify(tok.tokens, null, 2));
// Figma variables: one collection, light mode only
const figma = { collection: 'Lumber', modes: ['Light'], variables: Object.entries(tok.tokens).filter(([, t]) => ['color', 'space', 'radius', 'size'].includes(t.group)).map(([n, t]) => ({ name: n.replace(/\./g, '/'), type: t.group === 'color' ? 'COLOR' : 'FLOAT', value: t.value, description: t.description })) };
fs.writeFileSync('packages/tokens/dist/figma-variables.json', JSON.stringify(figma, null, 2));

// 2. guards: rem only (1px hairlines allowed) in CSS; no raw colours outside tokens
{
  const offenders = [];
  const srcFiles = [...walk('packages/ui/src'), ...walk('packages/theme/src')].filter(f => /\.(css|tsx?)$/.test(f) && !f.endsWith('icons.generated.ts') && !f.endsWith('.docs.tsx'));
  for (const f of srcFiles) {
    const src = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
    if (f.endsWith('.css')) for (const m of src.matchAll(/(?<![\w.#-])(\d*\.?\d+)px\b/g)) if (!['1', '0.5'].includes(m[1])) offenders.push(`${f}: ${m[0]} (use rem)`);
    for (const m of src.matchAll(/#[0-9a-fA-F]{3,8}\b(?![\w-])|rgba?\(/g)) offenders.push(`${f}: ${m[0]} (use a colour token)`);
  }
  if (offenders.length) throw new Error('Guard failed:\n' + offenders.slice(0, 30).join('\n'));
}

// 3. sources for API extraction
const files = {};
for (const f of walk('packages/ui/src').filter(f => f.endsWith('.tsx'))) files[f] = fs.readFileSync(f, 'utf8');

// 4. API extraction from TypeScript interfaces and destructuring defaults
const api = {};
for (const [f, src] of Object.entries(files)) {
  if (!f.endsWith('.tsx')) continue;
  const re = /(\/\*\*([\s\S]*?)\*\/\s*)?export interface (\w+)(?:<[^>]+>)?(?:\s+extends\s+[^{]+)?\s*\{/g;
  let m;
  while ((m = re.exec(src))) {
    const name = m[3]; let i = re.lastIndex, depth = 1;
    while (depth && i < src.length) { if (src[i] === '{') depth++; else if (src[i] === '}') depth--; i++; }
    const body = src.slice(re.lastIndex, i - 1);
    const props = []; let doc = '';
    const lines = body.split('\n'); let k = 0;
    while (k < lines.length) {
      let line = lines[k].trim();
      if (line.startsWith('/**')) { let d = line; while (!d.includes('*/') && k + 1 < lines.length) d += ' ' + lines[++k].trim(); doc = d.replace(/\/\*\*|\*\/|\s\*\s?/g, ' ').replace(/\s+/g, ' ').trim(); k++; continue; }
      const pm = line.match(/^(\w+)(\?)?:\s*(.*)$/);
      if (pm) {
        let type = pm[3]; let dd = (type.match(/[({<]/g) || []).length - (type.match(/[)}>]/g) || []).length;
        while ((dd > 0 || !/;\s*$/.test(type)) && k + 1 < lines.length && dd >= 0) { const nx = lines[++k].trim(); type += ' ' + nx; dd += (nx.match(/[({<]/g) || []).length - (nx.match(/[)}>]/g) || []).length; if (dd <= 0 && /;\s*$/.test(nx)) break; }
        props.push({ name: pm[1], optional: !!pm[2], type: type.replace(/;\s*$/, '').replace(/\s+/g, ' ').trim(), doc }); doc = '';
      } else if (line && !line.startsWith('*')) doc = '';
      k++;
    }
    const comp = name.replace(/Props$/, '');
    const dm = src.match(new RegExp(`\\(\\{([\\s\\S]*?)\\}\\s*:\\s*${name}(?:<\\w+>)?\\)`)) || src.match(new RegExp(`forwardRef<[^,]+,\\s*${name}>\\(function \\w+\\(\\s*\\{([\\s\\S]*?)\\}\\s*,\\s*\\w+\\)`));
    if (dm) for (const d of dm[1].matchAll(/(\w+)\s*=\s*('[^']*'|-?[\d.]+|true|false|\[[^\]]*\]|\{\})/g)) { const p = props.find(x => x.name === d[1]); if (p) p.default = d[2]; }
    api[name] = { doc: (m[2] || '').replace(/\s*\*\s?/g, ' ').replace(/\s+/g, ' ').trim(), props, component: comp, file: f };
  }
}
fs.writeFileSync(`${gen}/api.json`, JSON.stringify(api));
fs.copyFileSync('../refs/mui-map.json', `${gen}/mui-map.json`);
console.log('api interfaces', Object.keys(api).length);

// 4. bundle
const logo = fs.existsSync('scripts/logo.txt') ? fs.readFileSync('scripts/logo.txt', 'utf8').trim() : '';
// MUI X licence key: from the environment or the untracked .env.local, never from source. Without it MUI X shows its watermark.
const envLocal = fs.existsSync('.env.local') ? Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split('\n').filter(l => /^\w+=/.test(l)).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()])) : {};
const muiXLicense = process.env.LUMBER_MUI_X_LICENSE || envLocal.LUMBER_MUI_X_LICENSE || '';
console.log(muiXLicense ? 'MUI X licence: set' : 'MUI X licence: not set (watermark shows)');
const res = await build({
  entryPoints: ['apps/docs/src/main.tsx'], bundle: true, minify: true, format: 'iife', target: 'es2020', outdir: 'dist', write: false,
  define: { 'process.env.NODE_ENV': '"production"', __LOGO__: JSON.stringify(logo), __MUI_X_LICENSE__: JSON.stringify(muiXLicense) }, loader: { '.json': 'json' }, jsx: 'automatic', logLevel: 'warning', legalComments: 'none',
});
const js = res.outputFiles.find(f => f.path.endsWith('.js')).text;
const css = res.outputFiles.find(f => f.path.endsWith('.css'))?.text || '';
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lumber Design System v2</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js.replace(/<\/script/gi, '<\\/script')}</script>
</body>
</html>`;
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
// Artifact form: the host adds doctype/head/body, so the page starts with its title. Light only by design (v2 scope).
const artifact = `<title>Lumber Design System v2</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>:root{color-scheme:light}html,body{background:#f4f4f5;color:#111927}${css}</style>
<div id="root"></div>
<script>${js.replace(/<\/script/gi, '<\\/script')}</script>`;
fs.writeFileSync(out.replace(/\.html$/, '.artifact.html'), artifact);
console.log('wrote', out, (html.length / 1024).toFixed(0) + ' KB');
