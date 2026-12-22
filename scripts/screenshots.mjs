import fs from 'node:fs';
import assert from 'node:assert/strict';
import {ws,call,ev,wait,errors,size,visit,shot} from './browser.mjs';

async function capture(name, first, last, scale = 1.5) {
  const clip = await ev(`(() => {
    const top = Math.max(0, Math.floor(document.querySelector('${first}').getBoundingClientRect().top));
    const bottom = Math.ceil(document.querySelector('${last}').getBoundingClientRect().bottom);
    return {x:0,y:top,width:document.documentElement.clientWidth,height:bottom-top};
  })()`);
  clip.scale = Math.min(scale, 15800/clip.height);
  const {data} = await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});
  fs.writeFileSync('artifacts/'+name+'.png',Buffer.from(data,'base64'));
}

async function prepare(width,height) {
  await size(width,height);
  await visit();
  await ev('Promise.all([...document.images].map(i=>{i.loading="eager";return i.decode()})).then(()=>true)');
  await wait(850);
  assert.equal(await ev('scrollY'),0);
  assert.ok(await ev('document.documentElement.scrollWidth <= innerWidth'));
}

try {
  for (const [width,height,label] of [[1280,800,'desktop-1280'],[768,1024,'tablet'],[390,844,'mobile']]) {
    await prepare(width,height);
    await shot(label);
    await capture('full-'+label,'header','footer',width===390 ? 2 : 1);
  }
  await prepare(1440,900);
  await shot('desktop');
  await capture('hero','header','#home',2);
  await capture('about-experience','#about','#experience');
  await capture('featured-projects','#projects','#featured-projects');
  await capture('skills','#skills','#skills');
  await capture('resume-contact','#resume','footer');
  await capture('full-desktop','header','footer');
  assert.deepEqual(errors,[]);
} finally {ws.close()}
