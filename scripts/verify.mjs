import fs from 'node:fs';
const pages=await fetch('http://127.0.0.1:9222/json/list').then(r=>r.json());
const page=pages.find(p=>!p.url.startsWith('edge:'));
const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let next=0;const pending=new Map();const errors=[];
ws.addEventListener('message',({data})=>{const m=JSON.parse(data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text+': '+m.params.exceptionDetails.exception?.description);if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')errors.push(m.params.entry.text+' '+(m.params.entry.url||''))});
const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++next;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const evaluate=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
await call('Runtime.enable');await call('Log.enable');await call('Page.enable');
await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
await call('Page.navigate',{url:'http://127.0.0.1:5174'});await wait(4000); for(let i=0;i<25;i++){if(await evaluate(`document.querySelector('.world-canvas[data-ready="true"] canvas')!==null`))break;await wait(1000)} await wait(2000);
const report={};
report.initial=await evaluate(`({title:document.title,headings:[...document.querySelectorAll('h1')].map(n=>n.textContent),canvas:document.querySelectorAll('canvas').length,body:document.body.innerText.slice(0,150)})`);
await call('Page.captureScreenshot',{format:'png'}).then(r=>fs.writeFileSync('artifacts/desktop.png',Buffer.from(r.data,'base64')));
report.portrait=await evaluate(`!!document.querySelector('.world-canvas[data-ready="true"] canvas')`);
report.widths=[];
for(const width of [1440,1280,1024,768,480,390,375]){await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});await wait(600);report.widths.push(await evaluate(`({width:innerWidth,scroll:document.documentElement.scrollWidth,overflow:document.documentElement.scrollWidth>innerWidth,canvas:[...document.querySelectorAll('canvas')].map(c=>({width:c.clientWidth,height:c.clientHeight}))})`));}
await evaluate(`document.querySelector('.menu-toggle').click()`);await wait(350);report.menuOpen=await evaluate(`document.querySelector('.menu-toggle').getAttribute('aria-expanded')==='true'&&document.querySelectorAll('#mobile-nav a').length===6`);
await evaluate(`document.querySelector('#mobile-nav a[href="#projects"]').click()`);await wait(1300);report.menuCloses=await evaluate(`document.querySelector('.menu-toggle').getAttribute('aria-expanded')==='false'&&location.hash==='#projects'`);
await evaluate(`document.querySelector('.detail-button').click()`);report.details=await evaluate(`document.querySelector('.detail-button').getAttribute('aria-expanded')==='true'&&!!document.querySelector('#project-details-0')`);
report.anchors=await evaluate(`[...document.querySelectorAll('a[href^="#"]')].every(a=>document.getElementById(a.hash.slice(1)))`);
report.links=await evaluate(`[...document.querySelectorAll('a[target="_blank"]')].map(a=>a.href)`);
await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await evaluate(`window.scrollTo({top:0,behavior:'instant'})`);await wait(1200);
report.reducedMotion=await evaluate(`matchMedia('(prefers-reduced-motion: reduce)').matches&&getComputedStyle(document.documentElement).scrollBehavior==='auto'`);
await call('Page.captureScreenshot',{format:'png'}).then(r=>fs.writeFileSync('artifacts/mobile.png',Buffer.from(r.data,'base64')));
report.errors=errors;fs.writeFileSync('artifacts/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));ws.close();


if(report.errors.length||report.widths.some(w=>w.overflow)||!report.portrait||!report.menuOpen||!report.menuCloses||!report.details||!report.anchors||!report.reducedMotion)process.exitCode=1;
