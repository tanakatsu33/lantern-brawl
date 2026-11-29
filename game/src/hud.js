export function text(c,s,x,y,size=20,color='#fff0cb',align='left',font='sans-serif'){c.fillStyle=color;c.font=`900 ${size}px ${font}`;c.textAlign=align;c.fillText(s,x,y);}
export function panel(c,x,y,w,h,fill='#131e32eb',stroke='#d5a66c'){c.fillStyle=fill;c.strokeStyle=stroke;c.lineWidth=2;c.beginPath();c.roundRect(x,y,w,h,8);c.fill();c.stroke();}
export function drawHud(c,g){
 const [p,q]=g.fighters;
 for(const f of [p,q]){const x=f.id?770:55;panel(c,x-6,29,467,91);text(c,f.name,x+8,54,17,f.color);text(c,f.id?'PLAYER 02':'PLAYER 01',f.id?1216:490,54,11,'#d1b78f','right');c.fillStyle='#3e3140';c.fillRect(x+7,65,435,25);c.fillStyle=f.color;const w=435*f.hp/100;c.fillRect(f.id?x+442-w:x+7,65,w,25);c.fillStyle='#ffffff44';c.fillRect(f.id?x+442-w:x+7,65,w,4);text(c,`${Math.ceil(f.hp)} / 100`,x+225,83,13,'#fff6dc','center');for(let i=0;i<2;i++){c.fillStyle=f.wins>i?'#ffd47e':'#5c5260';c.beginPath();c.arc(x+18+i*24,105,6,0,Math.PI*2);c.fill();}text(c,'ROUND WINS',x+58,110,10,'#c6b397');
 const mx=f.id?908:55;panel(c,mx,624,317,36);c.fillStyle='#393b4b';c.fillRect(mx+9,633,297,18);c.fillStyle=f.meter>=50?'#ffd883':f.color;c.fillRect(mx+9,633,297*f.meter/100,18);c.fillStyle='#142337';c.fillRect(mx+155,630,2,23);text(c,`FESTIVAL FIRE  ${Math.floor(f.meter)}%${f.meter>=50?'  •  READY':''}`,mx+15,647,11,'#152034');}
 panel(c,561,22,158,101,'#f3d49e','#f9e6b8');text(c,String(Math.ceil(g.timer)).padStart(2,'0'),640,88,62,'#20243b','center','Georgia');text(c,`ROUND ${g.round} / 3`,640,112,12,'#20243b','center');
 text(c,'LANTERN BRAWL',640,650,15,'#e1b47a','center','Georgia');text(c,'FESTIVAL OF FISTS',640,669,9,'#a59384','center');
 text(c,`M ${g.audio.muted?'SOUND OFF':'MUTE'}   •   ESC MENU`,1230,708,10,'#c8b291','right');text(c,g.mode==='cpu'?'SOLO DUEL • CPU':'LOCAL DUEL • TWO PLAYERS',50,708,10,'#c8b291');
 if(g.state==='round-end'||g.state==='match-end'){
 panel(c,335,159,610,142,'#152135ee','#e9bf79');text(c,g.winner?'WINNER':'DRAW',640,210,46,'#ffdc8b','center','Georgia');text(c,g.winner?g.winner.name:'A PERFECT BALANCE',640,245,24,g.winner?.color||'#fff0cb','center');text(c,g.state==='match-end'?'MATCH COMPLETE   •   ENTER TO REMATCH':'ROUND COMPLETE   •   THE FESTIVAL CONTINUES',640,277,13,'#e8d3ae','center');
 }
}
export function drawTitle(c){
 c.fillStyle='#0c172caa';c.fillRect(0,0,1280,720);
 text(c,'THE ROOFTOP TOURNAMENT',640,74,15,'#e4b77e','center');text(c,'LANTERN',640,183,104,'#ffe3a7','center','Georgia');text(c,'BRAWL',640,280,116,'#ffe3a7','center','Georgia');
 c.fillStyle='#f28b56';c.fillRect(458,301,364,3);text(c,'F E S T I V A L   O F   F I S T S',640,335,18,'#f2b06e','center');
 text(c,'TWO RIVALS. ONE ROOFTOP. ALL FIRE.',640,376,12,'#cabba3','center');
 panel(c,432,419,416,57,'#eed09b','#ffebbd');text(c,'1   SOLO DUEL  /  VS CPU',640,455,22,'#1a253a','center');panel(c,432,489,416,51,'#183341','#65ccb3');text(c,'2   LOCAL TWO-PLAYER',640,522,20,'#9cebd4','center');
 text(c,'AO • JADE TIGER',228,235,19,'#67dbc0','center');text(c,'AKA • CRIMSON CRANE',1050,235,18,'#ff9c85','center');
 panel(c,51,590,560,75);panel(c,669,590,560,75);text(c,'P1   W A S D  +  F G H',79,620,20,'#78dfc4');text(c,'P2   ARROWS  +  K L ;',697,620,20,'#ff9b86');text(c,'MOVE / JUMP / GUARD      LIGHT • HEAVY • FIRE',79,647,12);text(c,'MOVE / JUMP / GUARD      LIGHT • HEAVY • FIRE',697,647,12);
 text(c,'READ THE REACH. PUNISH THE RECOVERY.   •   SPECIAL COSTS 50 FIRE   •   FIRST TO TWO ROUNDS',640,699,11,'#c8b291','center');
}
