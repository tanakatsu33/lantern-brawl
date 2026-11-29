// Browser verification and unedited captures of the game's fixed scene renderer.
import puppeteer from '/home/hatch/workspace/tools/pptr/node_modules/puppeteer/lib/puppeteer/puppeteer.js';
import { mkdir, readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import './serve.ts';
const browser=await puppeteer.launch({executablePath:'/home/hatch/workspace/tools/render/chrome-headless-shell-linux64/chrome-headless-shell',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try {
 const page=await browser.newPage();await page.setViewport({width:1280,height:720,deviceScaleFactor:1});
 const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
 await mkdir('screenshots',{recursive:true});
 for(const shot of JSON.parse(await readFile('shots.json','utf8'))){
  await page.goto('http://127.0.0.1:8080/'+shot.url);await page.waitForFunction(()=>document.documentElement.dataset.ready==='true');
  const first=await page.$eval('canvas',c=>c.toDataURL());await new Promise(r=>setTimeout(r,80));assert.equal(await page.$eval('canvas',c=>c.toDataURL()),first,'Frozen scene must not drift');
  await page.screenshot({path:'screenshots/'+shot.file,type:'jpeg',quality:88});
  assert.ok((await stat('screenshots/'+shot.file)).size<=262144);console.log('Captured',shot.file);
 }
 await page.goto('http://127.0.0.1:8080/');await page.keyboard.press('Digit2');await page.waitForFunction(()=>window.lanternBrawl.game.state==='fight');
 await page.keyboard.down('KeyD');await new Promise(r=>setTimeout(r,200));await page.keyboard.up('KeyD');assert.ok(await page.evaluate(()=>window.lanternBrawl.game.fighters[0].x>370));
 // Position bodies within heavy reach, but leave the actual input and damage system running.
 await page.evaluate(()=>{const [p,q]=window.lanternBrawl.game.fighters;p.x=500;q.x=650;});
 await page.keyboard.press('KeyG');await new Promise(r=>setTimeout(r,420));assert.equal(await page.evaluate(()=>window.lanternBrawl.game.fighters[1].hp),84);
 await new Promise(r=>setTimeout(r,450));await page.evaluate(()=>{const [p,q]=window.lanternBrawl.game.fighters;p.x=500;q.x=650;q.hp=100;});
 await page.keyboard.down('ArrowDown');await page.keyboard.press('KeyG');await new Promise(r=>setTimeout(r,420));assert.equal(await page.evaluate(()=>window.lanternBrawl.game.fighters[1].hp),97);await page.keyboard.up('ArrowDown');
 await new Promise(r=>setTimeout(r,450));await page.evaluate(()=>{const [p,q]=window.lanternBrawl.game.fighters;p.x=500;q.x=650;p.wins=1;q.hp=10;});await page.keyboard.press('KeyG');await page.waitForFunction(()=>window.lanternBrawl.game.state==='round-end');assert.equal(await page.evaluate(()=>window.lanternBrawl.game.winner.id),0);await page.waitForFunction(()=>window.lanternBrawl.game.state==='match-end');await page.keyboard.press('Enter');await page.waitForFunction(()=>window.lanternBrawl.game.state==='fight');
 await page.keyboard.press('Escape');await page.keyboard.press('Digit1');assert.equal(await page.evaluate(()=>window.lanternBrawl.game.mode),'cpu');
 assert.deepEqual(errors,[]);assert.ok(requests.every(url=>url.startsWith('http://127.0.0.1:8080/')));console.log('PASS: static imports, zero browser errors, no external requests, local/CPU menus, movement, heavy hit, guard, KO, match win, rematch, deterministic scenes.');
} finally {await browser.close();process.exit();}
