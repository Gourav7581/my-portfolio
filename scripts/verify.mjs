import assert from 'node:assert/strict';
import {ws,call,ev,wait,errors,size,visit} from './browser.mjs';

try {
  for (const mode of ['', '?view=quick']) {
    await visit(mode);
    for (const width of [1440,1280,1024,900,851,768,480,390,375,320]) {
      await size(width);
      assert.ok(await ev('document.documentElement.scrollWidth<=innerWidth'), mode+' overflow '+width);
      console.log(mode || 'standard', width, 'passed');
    }
    assert.equal(await ev('document.querySelectorAll("[data-media]").length'),7);
    await ev('document.querySelector(".entry summary").focus()');
    assert.ok(await ev('document.activeElement.matches(".entry summary")'));
    await call('Input.dispatchKeyEvent',{type:'rawKeyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
    await call('Input.dispatchKeyEvent',{type:'char',text:'\r',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
    await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
    await wait(100);
    assert.ok(await ev('!!document.querySelector(".entry details[open]")'));
    await call('Input.dispatchKeyEvent',{type:'rawKeyDown',key:' ',code:'Space',windowsVirtualKeyCode:32});
    await call('Input.dispatchKeyEvent',{type:'keyUp',key:' ',code:'Space',windowsVirtualKeyCode:32});
    assert.ok(await ev('!document.querySelector(".entry details[open]")'));
    assert.equal(await ev('document.querySelectorAll(".entry").length'),mode ? 10 : 7);
    assert.ok(await ev(`[...document.querySelectorAll('a[href^="#"]')].every(a=>document.getElementById(a.hash.slice(1)))`));
    await ev('document.querySelector(".menu").focus();document.querySelector(".menu").click()');
    await wait(80);
    assert.equal(await ev('document.querySelectorAll("nav.open a").length'),7);
    await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape'});
    await wait(80);
    assert.ok(await ev('!document.querySelector("nav.open")'));
    await ev('document.querySelector(".menu").click()');
    await wait(80);
    await ev(`document.querySelector('nav a[href="#projects"]').click()`);
    await wait(150);
    assert.ok(await ev('location.hash==="#projects" && !document.querySelector("nav.open")'));
    assert.ok(await ev('!!document.querySelector("#resume [download]")'));
    assert.ok(await ev('fetch("/resume/GouravRathi.pdf").then(r=>r.ok && r.headers.get("content-type").includes("pdf"))'));
  }
  assert.deepEqual(errors,[]);
} finally {ws.close()}
