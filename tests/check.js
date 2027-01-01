// Quick syntax check of the script inside index.html, and a warning if a duplicate id would break a lookup.
const fs = require('fs'), path = require('path'), vm = require('vm');
const s = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const js = [...s.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].at(-1)[1];
new vm.Script(js, { filename: 'index.html (script)' });
const ids = [...s.split('<script>')[0].matchAll(/\sid="([\w-]+)"/g)].map(m => m[1]), twice = ids.filter((x, i) => ids.indexOf(x) !== i);
console.log('script parses;', ids.length, 'ids;', twice.length ? 'DUPLICATE IDS: ' + twice.join(', ') : 'no duplicates');
process.exit(twice.length ? 1 : 0);
