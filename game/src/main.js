import { Input } from './input.js';
import { Fighter } from './fighter.js';
import { startAttack,resolveCombat,finishRound,drawAttackRanges } from './combat.js';
import { drawStage } from './stage.js';
import { drawHud,drawTitle,text } from './hud.js';
import { CPU } from './cpu.js';
import { FestivalAudio } from './audio.js';
import { seededRandom,stageScreenshot } from './shots.js';
const canvas=document.getElementById('game'),c=canvas.getContext('2d');
const query=new URLSearchParams(location.search),shot=query.get('shot');
const audio=new FestivalAudio(),input=new Input(canvas,audio);
const g={fighters:[new Fighter(0,350),new Fighter(1,930)],audio,state:'title',mode:'local',round:1,timer:99,time:0,wait:0,particles:[],texts:[],shake:0,hitstop:0,random:seededRandom(Number(query.get('seed')||1)),cpu:new CPU(),winner:null,
 burst(x,y,color,n){for(let i=0;i<n;i++){const angle=this.random()*Math.PI*2,s=80+this.random()*480;this.particles.push({x,y,vx:Math.cos(angle)*s,vy:Math.sin(angle)*s,color,life:.25+this.random()*.6,max:.85,size:2+this.random()*6});}}
};
function newRound(){g.fighters[0].reset(350);g.fighters[1].reset(930);g.timer=99;g.state='fight';g.wait=0;g.particles=[];g.texts=[];g.winner=null;g.hitstop=0;}
function newMatch(mode){g.mode=mode;g.fighters.forEach(f=>f.wins=0);g.round=1;newRound();}
function update(dt){
 g.time+=dt;audio.update(dt);if(input.pressed.has('KeyM'))audio.toggle();if(input.pressed.has('Escape'))g.state='title';
 if(g.state==='title'){if(input.pressed.has('Digit1')||input.pressed.has('Enter'))newMatch('cpu');if(input.pressed.has('Digit2'))newMatch('local');return;}
 if(g.state==='match-end'){if(input.pressed.has('Enter')||input.pressed.has('Digit1')||input.pressed.has('Digit2'))newMatch(g.mode);}
 if(g.state==='round-end'){g.wait-=dt;if(g.wait<=0){if(g.fighters.some(f=>f.wins>=2))g.state='match-end';else{if(g.winner)g.round++;newRound();}}}
 if(g.state==='fight'){
  if(g.hitstop>0){g.hitstop-=dt;return;}
  g.timer=Math.max(0,g.timer-dt);
  const [p,q]=g.fighters;
  for(const f of g.fighters){const other=f===p?q:p;if(!f.attack&&!f.stun)f.face=other.x>f.x?1:-1;const keys=f.id&&g.mode==='cpu'?g.cpu.update(dt,f,other,g.random):input.player(f.id);f.update(dt,keys);for(const kind of ['special','heavy','light'])if(keys[kind])startAttack(f,kind,audio);}
  resolveCombat(g,dt);finishRound(g);
 }
 for(const p of g.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=450*dt;p.life-=dt;}g.particles=g.particles.filter(p=>p.life>0);
 for(const t of g.texts){t.y-=38*dt;t.life-=dt;}g.texts=g.texts.filter(t=>t.life>0);g.shake=Math.max(0,g.shake-dt*45);
}
function render(){
 c.save();if(g.shake&&!shot)c.translate(Math.sin(g.time*140)*g.shake,Math.cos(g.time*163)*g.shake*.5);
 drawStage(c,g.time,g.state==='round-end'||g.state==='match-end');
 if(g.state==='title'){
  // The title's rival portraits use exactly the same articulated fighter renderer.
  drawTitle(c);for(const f of g.fighters){c.save();c.translate(f.id?-42:42,0);c.translate(f.x,565);c.scale(1.18,1.18);c.translate(-f.x,-576);f.draw(c,g.time);c.restore();}
 }else{
  for(const f of g.fighters)drawAttackRanges(c,f,g.time);
  g.fighters.forEach(f=>f.draw(c,g.time));
  for(const p of g.particles){c.globalAlpha=Math.min(1,p.life*2);c.fillStyle=p.color;c.save();c.translate(p.x,p.y);c.rotate(p.vx*.015);c.fillRect(-p.size,-p.size*.4,p.size*3,p.size*.8);c.restore();}c.globalAlpha=1;
  for(const t of g.texts)text(c,t.text,t.x,t.y,t.text.length>5?22:37,t.color,'center');
  drawHud(c,g);
  if(g.state==='fight'){text(c,'F / K  QUICK PALM  ·  110',55,607,11,'#d9c5a5');text(c,'G / L  HEAVY FIST  ·  151',640,607,11,'#d9c5a5','center');text(c,'H / ;  LANTERN SURGE  ·  360',1225,607,11,'#d9c5a5','right');}
 }
 c.restore();
}
// Fixed scenes never advance physics, animation, particles or random state.
if(shot){stageScreenshot(g,shot);render();document.documentElement.dataset.ready='true';}
else{g.fighters[0].x=221;g.fighters[1].x=1058;g.fighters.forEach(f=>f.victory=true);let previous=performance.now();const loop=now=>{const dt=Math.min(.025,(now-previous)/1000);previous=now;update(dt);render();input.end();requestAnimationFrame(loop);};requestAnimationFrame(loop);}
window.lanternBrawl={game:g,newMatch,render};
