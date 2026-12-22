import fs from 'node:fs';
const pages=await fetch('http://127.0.0.1:9222/json/list').then(r=>r.json());
const page=pages.find(p=>p.type==='page' && p.url.startsWith('http://127.0.0.1:5174/'));
if (!page) throw new Error('Open the local portfolio preview on port 5174');
const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let next=0;const pending=new Map();const errors=[];
ws.addEventListener('message',({data})=>{const m=JSON.parse(data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text+': '+m.params.exceptionDetails.exception?.description);if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')errors.push(m.params.entry.text+' '+(m.params.entry.url||''))});
const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++next;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const evaluate=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
await call('Runtime.enable');await call('Log.enable');await call('Page.enable');

await call('Runtime.enable');
await call('Log.enable');
await call('Page.enable');
await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
async function size(width,height=900) {
  await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
  await wait(150);
}
async function visit(query='') {
  await call('Page.navigate',{url:'http://127.0.0.1:5174/'+query});
  await wait(550);
  await evaluate('document.fonts.ready.then(()=>true)');
}
async function shot(name) {
  const result=await call('Page.captureScreenshot',{format:'png'});
  fs.writeFileSync('artifacts/'+name+'.png', Buffer.from(result.data,'base64'));
}
export {ws,call,evaluate as ev,wait,errors,size,visit,shot};
