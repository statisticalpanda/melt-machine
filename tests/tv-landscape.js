// a phone held sideways, driving the TV
const {chromium}=require('./lib.js');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const mk=async(w,h,n)=>{const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.on('pageerror',e=>console.log(n,'ERR',e.stack.slice(0,300)));await p.route('**fonts.g*/**',r=>r.abort());return p};
const tv=await mk(320,180,'tv');await tv.goto('http://localhost:8080/#screen');await tv.waitForTimeout(1500);const code=(await tv.textContent('#paircode')).trim(),ph=await mk(844,390,'phone');await ph.goto('http://localhost:8080/#join-'+code);await ph.waitForTimeout(3000);
for(const[x,y]of[[380,20],[604,195],[830,370]]){await ph.mouse.move(x,y);await ph.mouse.down();await ph.waitForTimeout(700);console.log('phone',x,y,'-> TV',await tv.evaluate(()=>{const t=melt.tg(),m=Math.min(innerWidth,innerHeight);return[(.5+t.x*m/innerWidth).toFixed(2),(.5-t.y*m/innerHeight).toFixed(2)].join()}));await ph.mouse.up();await ph.waitForTimeout(400)}
await ph.screenshot({path:'l_9_remote.png'});for(const t of['blend','sound']){await ph.evaluate(t=>document.getElementById('t-'+t)?.click(),t==='blend'?'make':t);await ph.waitForTimeout(300);await ph.screenshot({path:`l_9_${t}.png`})}
await ph.setViewportSize({width:390,height:844});await ph.waitForTimeout(500);await ph.screenshot({path:'l_9_up.png'});
await b.close()})().catch(e=>console.log('FAIL',e.message.slice(0,300)));
