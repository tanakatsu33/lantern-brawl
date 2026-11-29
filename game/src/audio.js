export class FestivalAudio {
  constructor(){this.muted=false;this.beat=0;this.clock=0;}
  start(){if(!this.ctx){this.ctx=new AudioContext();this.master=this.ctx.createGain();this.master.gain.value=.16;this.master.connect(this.ctx.destination);} if(this.ctx.state==='suspended')this.ctx.resume();}
  tone(freq,duration,type='sine',volume=.5,end=40){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+duration);g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+duration);}
  play(name){if(name==='hit')this.tone(170,.14,'triangle',1);if(name==='heavy')this.tone(100,.28,'sawtooth',.65);if(name==='swing')this.tone(480,.09,'triangle',.3,120);if(name==='block')this.tone(1300,.18,'sine',.6,700);if(name==='special')this.tone(190,.65,'sawtooth',.35,650);if(name==='ko'){[110,163,229,337].forEach(f=>this.tone(f,2.5,'sine',.5,f*.92));}}
  update(dt){this.clock+=dt;if(this.clock>.4){this.clock-=.4;this.beat++;this.tone(this.beat%4===0?115:75,.14,'sine',.25);if(this.beat%2===0)this.tone(640,.06,'triangle',.05,340);}}
  toggle(){this.muted=!this.muted;}
}
