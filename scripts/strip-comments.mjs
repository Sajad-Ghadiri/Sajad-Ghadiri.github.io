// Post-build: remove <!-- comments --> from the generated HTML so private notes
// (TODOs in Markdown) never reach the published site. Source files keep them.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

let files = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) {
      const html = readFileSync(p, 'utf8');
      const out = html.replace(/<!--[\s\S]*?-->/g, '');
      if (out !== html) { writeFileSync(p, out); files++; }
    }
  }
};
walk('dist');
console.log(`strip-comments: cleaned ${files} file(s)`);
