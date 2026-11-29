export const FLOOR=576;
export class Fighter {
  constructor(id,x){this.id=id;this.name=id?'AKA • CRIMSON CRANE':'AO • JADE TIGER';this.color=id?'#ed615b':'#56d6bb';this.reset(x);this.wins=0;}
  reset(x){this.x=x;this.y=0;this.vx=0;this.vy=0;this.face=this.id?-1:1;this.hp=100;this.meter=25;this.attack=null;this.stun=0;this.block=false;this.walk=0;this.ko=false;this.flash=0;this.victory=false;}
  update(dt,keys){this.stun=Math.max(0,this.stun-dt);this.flash=Math.max(0,this.flash-dt);this.block=keys.block&&this.y===0&&!this.attack&&!this.stun&&!this.ko; if(!this.ko&&!this.stun&&!this.attack){this.vx=(keys.right-keys.left)*(this.block?0:255);if(keys.jump&&this.y===0){this.vy=650;this.block=false;}}else this.vx*=Math.pow(.025,dt);this.x=Math.max(65,Math.min(1215,this.x+this.vx*dt));this.y+=this.vy*dt;this.vy-=1650*dt;if(this.y<0){this.y=0;this.vy=0;}this.walk+=Math.abs(this.vx)*dt*.035;}
  draw(c,t){
    c.save();c.translate(this.x,FLOOR-this.y);c.scale(this.face,1);
    c.fillStyle='#050c1d66';c.beginPath();c.ellipse(0,this.y+4,65,13,0,0,Math.PI*2);c.fill();
    if(this.ko){c.translate(0,-15);c.rotate(-1.44);}
    const a=this.attack,kind=a?.kind;
    const strike=a&&a.time>=a.startup&&a.time<a.startup+a.active+.09;
    const crouch=this.block?22:0;const bob=this.y?0:Math.sin(t*3+this.id)*3;
    c.translate(0,crouch+bob);
    if(this.stun&&!this.block)c.rotate(-.16);
    const ink='#17192a',cream=this.flash?'#ffffff':'#f7dfad';
    const limb=(points,width,color)=>{c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.lineCap='round';c.lineJoin='round';c.strokeStyle=ink;c.lineWidth=width+8;c.stroke();c.strokeStyle=color;c.lineWidth=width;c.stroke();};
    const step=Math.abs(this.vx)>20?Math.sin(this.walk)*18:0;
    limb([[-13,-68],[-32-step,-30],[-42-step,-6]],24,cream);limb([[17,-66],[35+step,-31],[46+step,-5]],26,cream);
    limb([[-43-step,-6],[-19-step,-6]],15,ink);limb([[37+step,-5],[64+step,-5]],15,ink);
    // The rear arm and pleated festival coat share a strong ink outline.
    limb([[-22,-134],[-53,-105],[-31,-81]],22,cream);
    c.fillStyle=cream;c.strokeStyle=ink;c.lineWidth=6;c.beginPath();c.moveTo(-28,-151);c.lineTo(27,-150);c.lineTo(44,-62);c.quadraticCurveTo(0,-44,-40,-63);c.closePath();c.fill();c.stroke();
    limb([[-9,-140],[12,-86]],4,'#b5a383');limb([[20,-140],[-5,-90]],4,'#b5a383');
    c.fillStyle=this.color;c.fillRect(-36,-88,72,18);c.strokeRect(-36,-88,72,18);
    c.beginPath();c.moveTo(-20,-74);c.quadraticCurveTo(-60,-60,-66,-91);c.lineTo(-42,-80);c.lineTo(-18,-85);c.fill();c.stroke();
    const arm=this.block?[[23,-134],[47,-152],[48,-185]]:this.victory?[[22,-136],[54,-179],[60,-229]]:strike?[[22,-137],[70,-133],[kind==='light'?101:kind==='special'?116:135,-142]]:[[23,-137],[53,-109],[63,-139]];
    limb(arm,25,cream);const hand=arm[2];c.fillStyle=this.color;c.beginPath();c.arc(hand[0],hand[1],18,0,Math.PI*2);c.fill();c.stroke();limb([[hand[0]-8,hand[1]-6],[hand[0]+8,hand[1]-6]],3,'#fff0ca');
    // Ribbed paper-lantern mask, expressive eyes and a tied headband.
    c.fillStyle=this.id?'#ffb675':'#ffe5ac';c.beginPath();c.roundRect(-31,-220,67,72,23);c.fill();c.stroke();
    c.save();c.globalAlpha=.25;c.strokeStyle='#a45a37';c.lineWidth=2;for(let yy=-206;yy<-154;yy+=11){c.beginPath();c.moveTo(-28,yy);c.quadraticCurveTo(0,yy+7,33,yy);c.stroke();}c.restore();
    c.fillStyle=ink;c.fillRect(-31,-202,67,13);c.fillStyle=this.color;c.fillRect(-32,-207,69,9);
    limb([[-29,-202],[-57,-211-Math.sin(t*4)*6],[-75,-199]],7,this.color);
    c.fillStyle=ink; if(this.ko){limb([[8,-184],[23,-174]],3,ink);limb([[8,-174],[23,-184]],3,ink);}else{c.fillRect(4,-187,9,7);c.fillRect(24,-187,7,7);limb([[1,-193],[14,-190]],3,ink);}
    c.beginPath();c.moveTo(12,-164);c.lineTo(25,-164);c.stroke();
    c.fillStyle=this.color;
    if(this.id){for(let i=0;i<3;i++){c.beginPath();c.moveTo(-8,-222);c.quadraticCurveTo(-32+i*15,-260-i*4,13+i*12,-248);c.lineTo(7,-223);c.fill();c.stroke();}}
    else{for(const x of [-22,24]){c.beginPath();c.moveTo(x-13,-214);c.lineTo(x,-240);c.lineTo(x+13,-214);c.fill();c.stroke();}}
    if(this.block){c.strokeStyle='#9dedee';c.lineWidth=5;c.beginPath();c.ellipse(67,-130,22,68,0,-1.5,1.5);c.stroke();}
    c.restore();
  }
}
