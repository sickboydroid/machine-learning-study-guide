// Run with node --test test_eclipse.cjs. No browser or third-party modules needed.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function timeline(seed) {
  const math = Object.create(Math);
  math.random = () => ((seed = (1664525*seed+1013904223) >>> 0) / 2**32);
  const code = fs.readFileSync(path.join(__dirname,'../mlp/assets/sky.js'),'utf8');
  return vm.runInNewContext(code+'\n({encounters, flybys, creatures, crossing, encounterAt, encounterSequence})',{Math:math});
}

test('whole flyby catalog plays before reuse and major events remain rare', () => {
  const {flybys,encounterSequence} = timeline(42);
  const sequence = encounterSequence(), seen = [];
  let previous, lastMajorEnd = 0;
  for (let now=0; now<30000; now+=.25) {
    const event = sequence.sample(now);
    if (!previous && event) {
      if (flybys.includes(event.visitor)) {
        assert.notEqual(event.visitor, seen.at(-1));
        seen.push(event.visitor);
      } else {
        assert.ok(now-lastMajorEnd>=150 && now-lastMajorEnd<=300.25);
      }
    }
    if (previous && !event && !flybys.includes(previous.visitor)) lastMajorEnd=now;
    previous = event;
  }
  assert.ok(seen.length>flybys.length*10);
  for (let i=0;i+flybys.length<=seen.length;i+=flybys.length) {
    assert.equal(new Set(seen.slice(i,i+flybys.length)).size,flybys.length);
  }
});

test('passes pan both ways, peak at closest approach and fade to silence', () => {
  const {flybys,encounters,encounterAt,encounterSequence}=timeline(17);
  const sequence=encounterSequence();
  assert.ok(flybys.length>=11);
  for (const key of flybys) {
    for (const direction of [-1,1]) {
      const at = u => encounterAt(key,u*encounters[key].seconds,direction,0);
      assert.ok(at(0).pan*direction<0 && at(1).pan*direction>0);
      assert.ok(at(0).proximity<1e-6 && at(1).proximity<1e-6);
      assert.ok(at(.5).proximity>.95);
      assert.ok(at(.5).voice.every(n=>n>0));
    }
    sequence.trigger(key,0);
    const first=sequence.sample(5);
    sequence.trigger(key,10);
    const next=sequence.sample(15);
    for (const property of ['height','roll','pace','depth','spin']) {
      assert.notEqual(first[property],next[property]);
    }
  }
});

test('sea creatures recur, with quiet gaps and regular trips behind the shadow', () => {
  const {encounters,creatures,encounterSequence}=timeline(123);
  assert.equal(encounters.binary,undefined);
  assert.equal(creatures.length,10);
  const sequence=encounterSequence();
  let end=0, previous, near=0, distant=0, sea=0;
  for (let now=0; now<6000; now+=.25) {
    const event=sequence.sample(now);
    if (previous && !event) end=now;
    if (event && !previous) {
      assert.ok(now-end<=56.25);
      if (event.visitor) {
        assert.ok(end ? now-end>=32 : now>=9 && now<=17.25);
        if (event.song) sea++;
        if (event.behind) {
          assert.ok(near<=3);
          if (event.song) distant++;
          near=0;
        } else near++;
      }
    }
    previous=event;
  }
  assert.ok(sea>30 && distant>5 && distant<sea/2);
});

test('manual passes use the same lead time and cross the off-centre shadow in either direction', () => {
  const {encounters,crossing,encounterSequence,encounterAt}=timeline(92);
  const sequence=encounterSequence();
  for (const key of ['humpback','octopus','wreck']) {
    sequence.trigger(key,100,true,.28);
    const event=sequence.sample(100);
    assert.ok(Math.abs(event.age/encounters[key].seconds-.28)<1e-6);
    assert.equal(event.behind,true);
    for(const sign of [-1,1]) {
      const flight={depth:1,roll:0,spin:1,pace:1,bank:.22,curve:.4,behind:true};
      let distance=Infinity;
      for(let i=0;i<=100;i++) {
        const e=encounterAt(key,encounters[key].seconds*i/100,sign,0,flight);
        const {px,py}=crossing(e,1400,800,1100,260,108);
        distance=Math.min(distance,Math.hypot(px-1100,py-260));
      }
      assert.ok(distance<108);
    }
  }
});

test('every new creature has a finite, moving 3D surface', async () => {
  const {buildCreature}=await import('../mlp/assets/marine.js');
  const {creatures}=timeline(93);
  const models=creatures.filter(key=>!['leviathan','swarm'].includes(key));
  assert.equal(models.length,8);
  for (const key of models) {
    const animal=buildCreature(key);
    animal.userData.animate(0);
    const {position,normal}=animal.geometry.attributes;
    const rest=position.array.slice();
    animal.userData.animate(2);
    assert.ok(position.array.every(Number.isFinite) && normal.array.every(Number.isFinite),key);
    assert.ok(position.array.some((v,i)=>Math.abs(v-rest[i])>.01),key);
    animal.geometry.dispose();
    animal.material.dispose();
  }
});
