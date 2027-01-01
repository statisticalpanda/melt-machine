// pairing when the direct link never opens. usage: pairing.js file
const {chromium}=require('./lib.js'),fs=require('fs'),http=require('http'),mq=require('./message-server.js');
http.createServer((q,a)=>{if(q.url.startsWith('/relay')){a.statusCode=404;return a.end()}a.setHeader('content-type','text/html');a.end(fs.readFileSync(process.argv[2],'utf8').replace(/const NET=\[.*?\];/,"const NET=['ws://127.0.0.1:1/x','ws://public:public@localhost:8099/mqtt'];"))}).listen(8090);
// Peer that finds the TV but whose channel never opens: what the user saw
const fake=`window.Peer=class{constructor(id){this.h={};setTimeout(()=>this.h.open?.(id||'x'),300)}on(e,f){this.h[e]=f}connect(){return{on(){},open:false}}reconnect(){}destroy(){}}`;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const mk=async(w,h,n)=>{const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.on('pageerror',e=>console.log(n,'ERR',e.stack.slice(0,300)));await p.route('**fonts.g*/**',r=>r.abort());await p.route('**/peerjs.min.js',r=>r.fulfill({contentType:'text/javascript',body:fake}));return p};
const tv=await mk(160,90,'tv');await tv.goto('http://localhost:8090/#screen');await tv.waitForTimeout(1500);const code=(await tv.textContent('#paircode')).trim();
const ph=await mk(300,600,'phone');const t0=Date.now();await ph.goto('http://localhost:8090/#join-'+code);
let ok=false;for(let i=0;i<50&&!ok;i++){await ph.waitForTimeout(500);ok=await tv.evaluate(()=>document.getElementById('pairing').hidden)&&/Drag/.test(await ph.textContent('#padnote'))}
console.log(ok?'PAIRED':'STUCK',Date.now()-t0,'ms | phone says:',await ph.textContent('#padnote'));if(!ok)return b.close();
await ph.evaluate(()=>[...document.querySelectorAll('#looks button')].find(b=>b.textContent==='Butterfly storm').click());await ph.waitForTimeout(2500);console.log('TV look pressed:',await tv.evaluate(()=>[...document.querySelectorAll('#looks button[aria-pressed=true]')].map(b=>b.textContent).join()));
console.log('TV says',await tv.textContent('#pairstat'));mq.stat();await ph.mouse.move(80,100);await ph.mouse.down();for(let i=0;i<40;i++){await ph.mouse.move(80+i*3,100+i);await ph.waitForTimeout(40)}await ph.mouse.up();console.log('drag [messages,bytes]',mq.stat().join());
await ph.waitForTimeout(6000);console.log('idle 6s',mq.stat().join());
await ph.context().close();await tv.waitForTimeout(2500);console.log('phone gone, code back:',await tv.evaluate(()=>!document.getElementById('pairing').hidden));
const p3=await mk(300,600,'wrong');await p3.goto('http://localhost:8090/#join-ZZZZZZ');await p3.waitForTimeout(19000);console.log('wrong code:',await p3.textContent('#padnote'));
await b.close();process.exit()})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit()});
