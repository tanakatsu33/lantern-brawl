export const MOVES={light:{startup:.075,active:.09,duration:.28,range:110,damage:7,push:150,stun:.17},heavy:{startup:.23,active:.13,duration:.65,range:151,damage:16,push:340,stun:.36},special:{startup:.18,active:.35,duration:.8,range:360,damage:24,push:440,stun:.48}};
export function startAttack(f,kind,audio){if(f.attack||f.stun||f.ko||f.block)return;if(kind==='special'){if(f.meter<50)return;f.meter-=50;}f.attack={...MOVES[kind],kind,time:0,hit:false};audio.play(kind==='special'?'special':'swing');}
export function resolveCombat(game,dt){
  const [p,q]=game.fighters;
  for(const [a,b] of [[p,q],[q,p]]){
    if(!a.attack)continue;const m=a.attack;m.time+=dt;
    if(!m.hit&&m.time>=m.startup&&m.time<=m.startup+m.active){
      const dx=(b.x-a.x)*a.face,dy=Math.abs(a.y-b.y);
      if(dx>0&&dx<m.range+25&&dy<110&&!b.ko){
        m.hit=true;const blocked=b.block&&b.face!==a.face;const damage=blocked?Math.ceil(m.damage*.15):m.damage;
        b.hp=Math.max(0,b.hp-damage);a.meter=Math.min(100,a.meter+damage*.85);b.meter=Math.min(100,b.meter+damage*.65);
        b.stun=blocked?.09:m.stun;b.vx=a.face*m.push*(blocked?.3:1);b.flash=blocked?0:.1;
        if(!blocked)b.attack=null;
        game.hitstop=blocked?.035:m.kind==='light'?.055:.105;game.shake=blocked?3:m.kind==='light'?5:13;
        game.burst(b.x-a.face*25,576-b.y-140,blocked?'#a0faff':'#ffcd66',blocked?14:30);
        game.texts.push({x:b.x,y:576-b.y-238,text:blocked?'GUARD':'−'+damage,life:.85,color:blocked?'#a0faff':'#fff2bb'});
        game.audio.play(blocked?'block':m.kind==='light'?'hit':'heavy');
      }
    }
    if(m.time>=m.duration)a.attack=null;
  }
  // Transfer the blocked half of a corner push to the other body.
  if(Math.abs(p.y-q.y)<140&&Math.abs(p.x-q.x)<70){
    const left=p.x<q.x?p:q,right=left===p?q:p;
    const overlap=70-(right.x-left.x);
    left.x-=overlap/2;right.x+=overlap/2;
    if(left.x<65){right.x+=65-left.x;left.x=65;}
    if(right.x>1215){left.x-=right.x-1215;right.x=1215;}
  }
}
export function finishRound(game){if(game.state!=='fight')return;const [p,q]=game.fighters;if(p.hp>0&&q.hp>0&&game.timer>0)return;game.winner=p.hp===q.hp?null:p.hp>q.hp?p:q;if(game.winner)game.winner.wins++;for(const f of game.fighters){f.attack=null;f.ko=f.hp<=0;f.victory=f===game.winner;}game.state='round-end';game.wait=3.6;game.audio.play('ko');game.burst(640,240,'#ffd67e',90);}
export function drawAttackRanges(c,f,t){const a=f.attack;if(!a)return;const active=a.time>=a.startup&&a.time<=a.startup+a.active;const reach=a.range;c.save();c.translate(f.x,576-f.y-140);c.scale(f.face,1);c.globalAlpha=active?.8:.25;c.strokeStyle=a.kind==='special'?'#7effdc':'#ffde8a';c.lineWidth=a.kind==='heavy'?13:6;c.beginPath();c.ellipse(0,-4,reach,52,0,-1.12,1.12);c.stroke();if(a.kind==='special'){for(let i=0;i<5;i++){c.globalAlpha=.16+i*.1;c.fillStyle=i%2?'#fff0b7':'#56e6bf';c.beginPath();c.ellipse(65+i*49,Math.sin(t*9+i)*12,44,46-i*4,0,0,Math.PI*2);c.fill();}c.globalAlpha=.9;c.fillStyle='#fff2b6';c.beginPath();c.arc(300,0,28,0,Math.PI*2);c.fill();}c.restore();}
