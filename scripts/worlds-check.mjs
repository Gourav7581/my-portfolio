import assert from 'node:assert/strict';
import {ws,ev,wait,errors,size,visit} from './browser.mjs';

try {
  await size(1280);
  await visit();
  assert.deepEqual(await ev('[...document.querySelectorAll("[data-scene]")].map(s=>s.id)'),['home','about','experience','projects','skills','resume','contact']);
  assert.equal(await ev('document.querySelectorAll(".feature").length'),3);
  assert.equal(await ev('document.querySelectorAll(".entry").length'),6);
  assert.equal(await ev('document.querySelectorAll("#projects a[href^=\'https://github.com/Gourav7581/\']").length'),7);
  await ev('document.querySelector(".entry summary").click()');
  assert.ok(await ev('!!document.querySelector(".entry details[open]")'));
  assert.equal(await ev('document.querySelectorAll("#projects article a").length'),14);
  assert.ok(await ev('!!document.querySelector("a[href^=mailto]") && !!document.querySelector("a[href^=tel]")'));
  assert.deepEqual(errors,[]);
  console.log('Scenes, project lists, disclosures, demo and contact links passed');
} finally {ws.close()}
