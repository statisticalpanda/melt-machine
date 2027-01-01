// Melt machine on your home Wi-Fi. Needs Node 18+, nothing to install.
// Run:  node server.js     then open the printed address on the TV and phone.
// Also runs on any Node host (it uses the PORT that the host sets).
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path');
const PORT = process.env.PORT || 8080;
const rooms = new Map(); // pairing code -> Map(page id -> open stream)

const lan = Object.values(os.networkInterfaces()).flat()
  .find(n => n && n.family === 'IPv4' && !n.internal && /^(192\.168|10|172\.(1[6-9]|2\d|3[01]))\./.test(n.address));
const url = `http://${lan ? lan.address : 'localhost'}:${PORT}/`;

const tell = (code, from, text) => {
  for (const [id, res] of rooms.get(code) || []) if (id !== from) res.write(`data: ${text}\n\n`);
};

http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/relay/ping') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({ melt: true, url: process.env.PORT ? '' : url }));
  }
  const m = /^\/relay\/([A-Z2-9]{6})$/.exec(u.pathname);
  if (m && req.method === 'GET') {
    const code = m[1], id = (u.searchParams.get('u') || '').slice(0, 20);
    if (!id) { res.writeHead(400); return res.end(); }
    if (!rooms.has(code)) { if (rooms.size > 500) { res.writeHead(503); return res.end(); } rooms.set(code, new Map()); }
    const room = rooms.get(code);
    if (room.size > 12) { res.writeHead(503); return res.end(); }
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' });
    res.write(': hi\n\n');
    room.set(id, res);
    const beat = setInterval(() => res.write(': \n\n'), 15000);
    return req.on('close', () => {
      clearInterval(beat);
      if (room.get(id) !== res) return;
      room.delete(id);
      tell(code, id, JSON.stringify({ u: id, bye: 1 }));
      if (!room.size) rooms.delete(code);
    });
  }
  if (m && req.method === 'POST') {
    let body = '';
    req.on('data', d => { body += d; if (body.length > 8192) req.destroy(); });
    return req.on('end', () => {
      try { const d = JSON.parse(body); tell(m[1], d.u, JSON.stringify(d)); res.writeHead(204); } catch { res.writeHead(400); }
      res.end();
    });
  }
  if (u.pathname === '/' || u.pathname === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    return fs.createReadStream(path.join(__dirname, 'index.html')).pipe(res);
  }
  res.writeHead(404); res.end('Not found');
}).listen(PORT, () => console.log(`Melt machine is running.\n  TV:    ${url}#screen\n  Phone: scan the code the TV shows, or open ${url}`));
