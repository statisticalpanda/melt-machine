// creature looks. usage: look-photos.js "look,look" ticks [q]
const {chromium}=require('./lib.js');const fs=require('fs');const[,,looks,ticks='40',q='.9']=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:300,height:520}});let er=0;p.on('pageerror',e=>{if(er++<4)console.log('ERR',e.stack.slice(0,400))});p.on('console',m=>{if(m.type()==='error'&&!/Failed to load/.test(m.text()))console.log('CON',m.text().slice(0,500))});await p.route('**fonts.g*/**',r=>r.abort());await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});await p.goto(PAGE_URL);await p.waitForTimeout(300);await p.click('#hide');
const J=(f,a)=>p.evaluate(f,a);let n=0;
for(const l of looks.split(',')){await J(([l,q])=>{melt.q(q);melt.set({...melt.fill(melt.LOOKS.find(x=>x.name===l)),flair:0})},[l,+q]);await J(n=>{for(let i=0;i<n;i++)melt.tick(1)},+ticks);const u=await J(()=>{melt.show();return document.getElementById('c').toDataURL('image/jpeg',.93)});fs.writeFileSync(`w_${String(n++).padStart(2,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'));console.log(l,await J(()=>melt.ap().err+' n'+melt.flock().n+' seen '+melt.flock().a.filter(o=>o.in>.5).length))}
await b.close()})().catch(e=>console.log('FAIL',e.message.slice(0,300)));
