// stand-in message server: speaks just enough MQTT to test the relay
const {WebSocketServer}=require('ws');let bytes=0,msgs=0;const all=new Set();
const pk=(h,b)=>{let n=b.length,z=[h];do{let v=n&127;n>>=7;if(n)v|=128;z.push(v)}while(n);return Buffer.concat([Buffer.from(z),b])};
new WebSocketServer({port:8099,handleProtocols:()=>'mqtt'}).on('connection',w=>{all.add(w);let buf=Buffer.alloc(0);w.clean=false;
 w.on('message',d=>{buf=Buffer.concat([buf,d]);for(;;){if(buf.length<2)break;let n=0,i=1,v=128;for(let s=0;i<buf.length&&v&128;s+=7){v=buf[i++];n+=(v&127)<<s}if(buf.length<i+n)break;const t=buf[0]>>4,b=buf.subarray(i,i+n);buf=buf.subarray(i+n);
  if(t===1){let o=10;const rd=()=>{const l=b.readUInt16BE(o),r=b.subarray(o+2,o+2+l);o+=2+l;return r};rd();w.wt=rd();w.wm=rd();if(b[7]&128)w.who=rd()+':'+rd();if(o!==b.length||b.toString('utf8',2,6)!=='MQTT')console.log('BAD CONNECT');{if(w.who)console.log('guest login',w.who);w.send(Buffer.from([0x20,2,0,0]))}}
  else if(t===8){const l=b.readUInt16BE(2);w.topic=b.toString('utf8',4,4+l);if(5+l!==b.length)console.log('BAD SUB');w.send(Buffer.from([0x90,3,b[0],b[1],0]))}
  else if(t===3){msgs++;bytes+=b.length;const l=b.readUInt16BE(0),tp=b.toString('utf8',2,2+l);if(b.toString('latin1').includes('"u"'))console.log('NOT ENCRYPTED');all.forEach(c=>c.topic===tp&&c.send(pk(0x30,b)))}
  else if(t===12)w.send(Buffer.from([0xD0,0]));else if(t===14)w.clean=true}});
 w.on('close',()=>{all.delete(w);if(!w.clean&&w.wt){const b=Buffer.concat([Buffer.from([0,w.wt.length]),w.wt,w.wm]);all.forEach(c=>c.topic===w.wt.toString()&&c.send(pk(0x30,b)))}})});
exports.stat=()=>{const r=[msgs,bytes];msgs=bytes=0;return r};
