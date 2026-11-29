export class Input {
  constructor(canvas, audio) {
    this.held = new Set(); this.pressed = new Set();
    addEventListener('keydown', e => { if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault(); audio.start(); if(!e.repeat) this.pressed.add(e.code); this.held.add(e.code); });
    addEventListener('keyup', e => this.held.delete(e.code));
    addEventListener('blur', () => { this.held.clear(); this.pressed.clear(); });
    canvas.addEventListener('pointerdown', e => {audio.start(); const r=canvas.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(x>.337&&x<.663&&y>.58&&y<.752)this.pressed.add(y>.678?'Digit2':'Digit1'); canvas.focus();});
  }
  player(id) { const k=id===0?['KeyA','KeyD','KeyW','KeyS','KeyF','KeyG','KeyH']:['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyK','KeyL','Semicolon']; return {left:this.held.has(k[0]),right:this.held.has(k[1]),jump:this.pressed.has(k[2]),block:this.held.has(k[3]),light:this.pressed.has(k[4]),heavy:this.pressed.has(k[5]),special:this.pressed.has(k[6])}; }
  end(){this.pressed.clear();}
}
