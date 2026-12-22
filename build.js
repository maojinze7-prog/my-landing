// 零依赖静态构建：把根目录站点复制到 dist/，并写入构建信息。
const fs = require('fs');
const path = require('path');

const root = __dirname;
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const f of ['index.html', 'styles.css', 'app.js']) {
  fs.copyFileSync(path.join(root, f), path.join(dist, f));
}
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const title = (html.match(/<title>(.*?)<\/title>/) || [, ''])[1];
fs.writeFileSync(path.join(dist, 'build-info.json'), JSON.stringify({
  name: pkg.name, version: pkg.version, title,
  builtAt: new Date().toISOString(),
}, null, 2) + '\n');
console.log('[build] dist/ ready, title =', title);
