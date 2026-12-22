import assert from 'node:assert/strict';
import {ws,call,ev,wait,errors,size,visit} from './browser.mjs';

try {
  await size(1440);
  await visit();
  await wait(600);
  assert.ok(await ev('document.querySelector(".photo img").naturalWidth>0'));
  await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:1100,y:400});
  await wait(500);
  assert.ok(await ev('!!document.querySelector(".hero").style.getPropertyValue("--drift")'));
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  assert.ok(await ev('getComputedStyle(document.documentElement).scrollBehavior==="auto" && getComputedStyle(document.querySelector(".photo img")).animationName==="none"'));
  await visit('?view=quick');
  assert.ok(await ev('getComputedStyle(document.querySelector(".photo")).display==="none" && !document.querySelector("canvas,video")'));
  assert.deepEqual(errors,[]);
  console.log('Portrait, parallax, reduced motion and quick view passed');
} finally {ws.close()}
