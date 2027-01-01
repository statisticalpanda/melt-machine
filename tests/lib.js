// Shared by every test. Runs the page in Chrome and keeps pictures in tests/out.
//   CHROME=/path/to/chrome   use that browser instead of Playwright's own
//   GPU=1                    use the real graphics card (needed for honest timings)
//   SHOW=1                   watch it happen
//   PAGE=/path/to/index.html test another copy, such as v/33/index.html
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const pw = require('playwright');
global.PAGE_FILE = path.resolve(process.env.PAGE || path.join(__dirname, '..', 'index.html'));
global.PAGE_URL = pathToFileURL(PAGE_FILE).href;
process.argv = process.argv.map((a, i) => i > 1 && fs.existsSync(a) && fs.statSync(a).isFile() ? path.resolve(a) : a);
const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true }); process.chdir(out);
const real = process.env.GPU === '1';
exports.chromium = { launch: o => pw.chromium.launch({
  ...o, headless: process.env.SHOW !== '1', ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}),
  args: (o.args || []).filter(a => !real || !/gl=|angle|swiftshader/.test(a)) }) };
