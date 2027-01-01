// Walking through the TV setup guide and then typing a code must still pair. (The guide and Autopilot once shared an id.)
const {chromium}=require('./lib.js'),{spawn}=require('child_process'),path=require('path');
(async()=>{const srv=spawn('node',[path.join(__dirname,'..','server.js')],{env:{...process.env,PORT:'8077'}});await new Promise(r=>setTimeout(r,700));
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let errs=0;
const mk=async(w,h,n)=>{const c=await b.newContext({viewport:{width:w,height:h}}),p=await c.newPage();p.on('pageerror',e=>{if(errs++<2)console.log(n,'ERROR',e.message)});await p.route('**fonts.g*/**',r=>r.abort());return p};
const tv=await mk(160,90,'tv');await tv.goto('http://localhost:8077/#screen');await tv.waitForTimeout(1500);const code=(await tv.textContent('#paircode')).trim();
const ph=await mk(390,844,'phone');await ph.goto('http://localhost:8077/');await ph.waitForTimeout(1200);await ph.click('#tv');
const open=await ph.$$eval('#pickset button',l=>l.filter(x=>x.offsetWidth).map(x=>x.id||x.textContent));console.log('choices:',open.join(', '));
await ph.evaluate(()=>{const g=[...document.querySelectorAll('#pickset button')].find(b=>/^(Different|Phone|TV|Use|Walk|Open|Smart|Another)/i.test(b.textContent));(g||document.querySelector('#pickset button')).click()});await ph.waitForTimeout(200);
console.log('guide open:',await ph.evaluate(()=>!document.getElementById('guide').hidden));
await ph.evaluate(c=>{document.getElementById('typed').value=c;document.getElementById('joinbtn').click()},code);await ph.waitForTimeout(2500);
const ok=/Drag/.test(await ph.textContent('#padnote'));console.log(ok&&!errs?'PAIRED after the guide':'BROKEN after the guide','| errors',errs);await b.close();srv.kill();process.exit(ok&&!errs?0:1)})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit(1)});
