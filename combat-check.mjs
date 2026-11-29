import assert from 'node:assert/strict';
import { Fighter } from './game/src/fighter.js';
import { startAttack, resolveCombat, finishRound } from './game/src/combat.js';
const sound={play(){}};
function setup(distance=140){const p=new Fighter(0,400),q=new Fighter(1,400+distance);return {fighters:[p,q],audio:sound,burst(){},texts:[],state:'fight',timer:99};}
let g=setup(190);startAttack(g.fighters[0],'light',sound);resolveCombat(g,.08);assert.equal(g.fighters[1].hp,100,'Light must whiff out of range');
g=setup();startAttack(g.fighters[0],'heavy',sound);resolveCombat(g,.1);assert.equal(g.fighters[1].hp,100,'No startup damage');resolveCombat(g,.14);assert.equal(g.fighters[1].hp,84);resolveCombat(g,.02);assert.equal(g.fighters[1].hp,84,'One hit per attack');
g=setup(300);g.fighters[0].meter=49;startAttack(g.fighters[0],'special',sound);assert.equal(g.fighters[0].attack,null);g.fighters[0].meter=50;startAttack(g.fighters[0],'special',sound);assert.equal(g.fighters[0].meter,0);resolveCombat(g,.19);assert.equal(g.fighters[1].hp,76);
g=setup();g.fighters[1].y=140;startAttack(g.fighters[0],'heavy',sound);resolveCombat(g,.24);assert.equal(g.fighters[1].hp,100,'Jump can evade grounded strike');
g=setup();g.fighters[0].x=65;g.fighters[1].x=85;resolveCombat(g,0);assert.equal(g.fighters[0].x,65);assert.equal(g.fighters[1].x,135);
g=setup();g.timer=0;g.fighters[0].hp=70;g.fighters[1].hp=50;finishRound(g);assert.equal(g.winner.id,0);assert.equal(g.winner.wins,1);finishRound(g);assert.equal(g.winner.wins,1,'Round cannot award twice');
g=setup();g.timer=0;finishRound(g);assert.equal(g.winner,null);
console.log('PASS: whiffs, startup, single-hit, special cost/reach, airborne evasion, corner bodies, timeout, draw, single round award.');
