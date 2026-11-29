import { MOVES } from './combat.js';
export function seededRandom(seed=1){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let z=Math.imul(seed^seed>>>15,1|seed);z=z+Math.imul(z^z>>>7,61|z)^z;return ((z^z>>>14)>>>0)/4294967296;};}
export function stageScreenshot(g,name){
 const [p,q]=g.fighters;g.time=7.25;g.timer=67;g.round=2;g.mode='local';p.wins=1;q.wins=0;g.state=name==='title'?'title':name==='win'?'round-end':'fight';
 p.x=475;q.x=655;p.hp=78;q.hp=42;p.meter=72;q.meter=38;
 if(name==='title'){p.x=221;q.x=1058;p.victory=true;q.victory=true;p.wins=0;}
 if(name==='fight'){p.x=485;q.x=653;p.attack={...MOVES.heavy,kind:'heavy',time:.29,hit:true};q.stun=.3;q.flash=.05;g.burst(636,431,'#ffcf68',44);g.texts.push({x:705,y:326,text:'−16',life:.7,color:'#fff2b8'});}
 if(name==='special'){p.x=371;q.x=790;p.meter=56;q.hp=26;p.attack={...MOVES.special,kind:'special',time:.4,hit:false};q.block=true;g.burst(697,436,'#7effdc',50);g.texts.push({x:527,y:319,text:'LANTERN SURGE',life:1,color:'#a9ffe1'});}
 if(name==='win'){p.x=467;q.x=844;q.hp=0;p.victory=true;q.ko=true;p.wins=2;g.winner=p;g.timer=34;g.burst(640,318,'#ffd67e',100);}
 // Present the same particles 110 ms into their flight, not piled at the origin.
 for(const particle of g.particles){const age=name==='win'?.34:.11;particle.x+=particle.vx*age;particle.y+=particle.vy*age+225*age*age;particle.life=Math.max(.08,particle.life-age);}
}
