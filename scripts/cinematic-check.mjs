import fs from 'node:fs';
import assert from 'node:assert/strict';
import {call,ev,errors,size,visit,wait,shot,ws} from './browser.mjs';
import {cinematicMedia} from '../src/components/cinematic/media.js';

const results = [];
const ids = cinematicMedia.map(item => item.id);
const requests = [];
ws.addEventListener('message', ({data}) => {
  const {method,params} = JSON.parse(data);
  if (method === 'Network.requestWillBeSent' && params.request.url.endsWith('.mp4')) requests.push(params.request.url);
});
const inspect = async fn => ev('('+fn+')()');
const select = id => ev('window.frameEl=document.querySelector("[data-media='+id+']");true');

async function waitFor(predicate, label, timeout=6000) {
  const end=Date.now()+timeout;
  while(Date.now()<end) {
    if(await inspect(predicate)) return;
    await wait(60);
  }
  throw Error(label);
}
const clock = () => ev('frameEl.querySelector("video").currentTime');
const center = () => ev('frameEl.scrollIntoView({block:"center",behavior:"instant"})');
const running = () => {
  const v=frameEl.querySelector('video');
  return frameEl.dataset.ready && v.muted && v.autoplay && v.loop && v.playsInline &&
    !v.paused && v.readyState>=2 && v.playbackRate===1;
};
try {
  await call('Network.enable');
  await call('Page.addScriptToEvaluateOnNewDocument',{source:`
    window.cls=0; window.peak=0;
    new PerformanceObserver(list=>list.getEntries().forEach(e=>{if(!e.hadRecentInput) cls+=e.value})).observe({type:'layout-shift',buffered:true});
    document.addEventListener('playing',()=>requestAnimationFrame(()=>{
      peak=Math.max(peak,[...document.querySelectorAll('video')].filter(v=>!v.paused).length);
    }),true);
  `});
  for(const [w,h] of [[1440,900],[1280,800],[768,1024],[390,844],[360,800]]) {
    await size(w,h);
    await wait(200);
    requests.length=0;
    await visit('?check='+w);
    const variant=w<h?'mobile':'desktop';
    const times={};
    for(let n=0;n<100 && !requests.length;n++) await wait(50);
    const initial=[...new Set(requests)];
    assert.ok(initial.length>0 && initial.length<=2, w+' initial '+JSON.stringify(initial));
    for(const id of ids) {
      await select(id);
      await center();
      await waitFor(running,w+' '+id+' autoplay');
      const first=await clock();
      await wait(260);
      const second=await clock();
      const asset=cinematicMedia.find(c=>c.id===id)[variant];
      assert.ok((second-first+asset.duration)%asset.duration>.08,w+' '+id+' stationary');
      assert.ok((await ev('frameEl.querySelector("video").currentSrc')).endsWith(asset.video));
      assert.ok(await inspect(()=>getComputedStyle(document.querySelector('.intro')).position!=='sticky' &&
        document.querySelector('.hero').offsetHeight<=document.querySelector('.intro').offsetHeight+1));
      if(w===1440 || w===390) {
        if(['skills','resume','contact'].includes(id)) {
          await waitFor(()=>[...frameEl.closest('section').querySelectorAll('[data-cue]')].every(n=>n.style.getPropertyValue('--cue')==='1'),id+' cue');
        }
        await shot(variant+'-'+id);
        if(id==='skills') {
          assert.ok(await inspect(()=>{
            const rows=[...document.querySelectorAll('.skill-row')], f=frameEl.getBoundingClientRect();
            return rows.length===6 && rows.every(row=>{
              const b=row.getBoundingClientRect();
              return b.top>=f.bottom-1 || (b.left>=f.left+f.width*.56 && b.bottom<=f.bottom);
            });
          }),w+' skill rows overlap the portrait');
          await waitFor(()=>frameEl.querySelector('video').currentTime<1,'natural loop',8000);
          assert.ok(await inspect(()=>[...document.querySelectorAll('.skill-row')].every(row=>getComputedStyle(row).opacity==='1')));
        }
      }
      await ev('document.getElementById("'+(id==='home'?'contact':'home')+'").scrollIntoView({behavior:"instant"})');
      await waitFor(()=>frameEl.querySelector('video').paused,id+' pause');
      const stopped=await clock();
      await wait(130);
      assert.ok(Math.abs(await clock()-stopped)<.05,id+' offscreen drift');
      await center();
      await waitFor(running,id+' resume');
      const resumed=await clock();
      assert.ok((resumed-stopped+asset.duration+.01)%asset.duration<1,id+' resume position');
      times[id]={first,second,stopped,resumed};
    }
    await inspect(()=>{for(const id of ['home','contact','about','skills','projects'])document.getElementById(id).scrollIntoView({behavior:'instant'})});
    await select('projects');
    await waitFor(running,'rapid jump');
    for(const id of ids){
      const target = id === "home" ? 0 : await ev('Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,document.getElementById("'+id+'").getBoundingClientRect().top+scrollY))');
      await ev('document.querySelector("a[href=\\\"#'+id+'\\\"]").click()');
      for(let n=0;n<60;n++) {
        await wait(50);
        if(Math.abs(await ev('scrollY')-target)<1) break;
      }
      await wait(110);
      const actual=await ev('scrollY');
      assert.ok(Math.abs(actual-target)<3, 'anchor '+w+' '+id+' expected '+target+' got '+actual);
    }
    assert.ok(requests.every(url=>url.includes('/cinematic/optimized/') && url.endsWith('-'+variant+'.mp4')));
    const metrics=await inspect(()=>({peak,cls,overflow:document.documentElement.scrollWidth>innerWidth,
      domReady:performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd,
      fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime}));
    assert.ok(!metrics.overflow && metrics.peak<=2);
    results.push({w,h,initial:initial.length,unique:new Set(requests).size,times,...metrics});
    console.log(w,JSON.stringify(metrics));
    fs.writeFileSync('artifacts/metrics.json',JSON.stringify(results,null,2));
  }
  await size(1440,900);
  await wait(300);
  requests.length=0;
  await visit('?view=quick');
  await shot('quick-view');
  assert.equal(await ev('document.querySelectorAll("video").length'),0);
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await visit();
  await shot('reduced-motion');
  assert.equal(await ev('document.querySelectorAll("video").length'),0);
  assert.equal(requests.length,0);
  await call('Emulation.setEmulatedMedia',{features:[]});
  await wait(450);
  await ev('document.querySelector("video").dispatchEvent(new Event("error"))');
  await wait(250);
  assert.ok(await ev('document.querySelector(".photo").dataset.fallback==="poster" && document.querySelector(".photo img").naturalWidth>0 && !document.querySelector(".photo video[src]")'));
  assert.deepEqual(errors,[]);
  console.log('PASS: 35 scene checks, source selection, rapid jumps, anchors, stationary playback, loops, pause/resume, static modes and error fallback');
} finally {ws.close()}
