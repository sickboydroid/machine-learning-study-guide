'use strict';

// A shared timeline drives both renderers and the soundscape. Distances are
// in shadow radii. These are cinematic trajectories, not a relativity solver.
const encounters = {
  // Each voice sets the pitch, overtone ratio and pulse rate.
  humpback: {seconds:34, label:'Humpback whale', song:'whale', voice:[91,2.01,.12]},
  sperm:    {seconds:32, label:'Sperm whale', song:'click', voice:[74,3.01,.29]},
  octopus:  {seconds:31, label:'Giant octopus', song:'pulse', voice:[106,1.5,.32]},
  squid:    {seconds:26, label:'Colossal squid', song:'pulse', voice:[143,2.03,.54]},
  manta:    {seconds:28, label:'Giant manta ray', song:'whale', voice:[132,1.49,.18]},
  oarfish:  {seconds:32, label:'Ribbon oarfish', song:'whale', voice:[166,2.02,.22]},
  angler:   {seconds:25, label:'Abyssal anglerfish', song:'click', voice:[112,3.17,.47]},
  shark:    {seconds:30, label:'Whale shark', song:'whale', voice:[68,2.98,.15]},
  leviathan:{seconds:38, label:'Void jellyfish', song:'pulse', voice:[63,1.49,.12]},
  swarm:    {seconds:24, label:'Lantern swarm', song:'pulse', voice:[188,1.27,.62]},
  wreck:   {seconds:21, label:'Shuttle wreckage', voice:[86,2.04,.7]},
  ring:    {seconds:29, label:'Fractured habitat', voice:[56,2.53,.22]},
  dish:    {seconds:19, label:'Relay dish', voice:[151,2.98,1.25]},
  scope:   {seconds:22, label:'Drifting telescope', voice:[103,1.52,.41]},
  sail:    {seconds:26, label:'Torn solar sail', voice:[139,1.5,.17]},
  capsule: {seconds:20, label:'Escape capsule', voice:[116,2.01,.92]},
  probe:   {seconds:19, label:'Survey probe', voice:[173,1.33,1.45]},
  blue: {label:'Blue giant', color:[.16,.57,1], size:.23, seconds:13, pitch:168},
  red: {label:'Red giant', color:[1,.12,.035], size:.36, seconds:16, pitch:92},
  white: {label:'White dwarf', color:[.68,.81,1], size:.115, seconds:10, pitch:260},
};

function encounterAt(kind, age, direction, offset, flight) {
  const spec = encounters[kind];
  const u = Math.max(0,Math.min(1,age/spec.seconds));
  const smooth = (a,b) => {
    const f = Math.min(1,Math.max(0,(u-a)/(b-a)));
    return f*f*(3-2*f);
  };
  if (spec.voice) {
    const {roll,spin,bank,curve,depth,pace,behind=false} = flight ??
      {roll:0,spin:1,bank:0,curve:.25,depth:1,pace:1};
    // The audio and both renderers use the same path and approach envelope.
    const phase = u + .055*curve*Math.sin(2*Math.PI*u);
    const pass = 2*phase-1;
    const height = bank + curve*Math.sin(pass*3.14)*.4 + .1*Math.sin(age*.4+roll);
    const proximity = Math.sin(Math.PI*phase)**2 / depth * (behind ? .46 : 1);
    return {visitor:kind, song:spec.song, behind, phase, direction, height, roll, spin, depth, pace, proximity,
      pan:direction*Math.tanh(pass*3.6), voice:spec.voice, age};
  }
  const approach = Math.min(1,u/.76);
  const winding = kind === 'red' ? 3.1 : kind === 'white' ? 6.8 : 4.5;
  const sweep = 1.1*approach+winding*approach**3;
  const angle = offset + direction*sweep;
  const separation = .84 + 3.35*(1-approach)**.72;
  const strength = smooth(0,.1)*(1-smooth(.92,1));
  const fade = smooth(0,.11)*(1-smooth(.62,.76));
  const shock = Math.max(0,(u-.71)/.29);
  const burst = smooth(.67,.77)*(1-smooth(.77,1));
  const stretch = smooth(kind === 'white' ? .47 : kind === 'red' ? .2 : .3,.74);
  const x = separation*Math.cos(angle), y = separation*Math.sin(angle)*.83;
  return {...spec,direction,x,y,angle:Math.atan2(y,x),fade,shock,burst,stretch,
    zoom:1-.23*strength+.12*burst, pull:.04*fade,
    pitch:spec.pitch*(1+1.4*approach**5)*(1-.76*smooth(.73,.91))};
}

// Shuffle without replacement and avoid a repeat across bag boundaries.
function shuffledPasses(names) {
  let bag = [], previous;
  return () => {
    if (!bag.length) {
      bag = [...names];
      for (let i=bag.length-1; i>0; i--) {
        const j = Math.floor(Math.random()*(i+1));
        [bag[i],bag[j]] = [bag[j],bag[i]];
      }
      if (bag.at(-1) === previous) bag.reverse();
    }
    previous = bag.pop();
    return previous;
  };
}

const stars = Object.keys(encounters).filter(key => !encounters[key].voice);
const flybys = Object.keys(encounters).filter(key => encounters[key].voice);
const creatures = flybys.filter(key => encounters[key].song);
const vessels = flybys.filter(key => !encounters[key].song);
function encounterSequence() {
  const nextCreature = shuffledPasses(creatures), nextVessel = shuffledPasses(vessels);
  const nextMajor = shuffledPasses(stars);
  // Space the vessels evenly through a full shuffled rotation. Every model
  // gets one turn, even though the two pools are different sizes.
  let slot = 0;
  function nextDrift() {
    const index = slot++ % flybys.length;
    const before = Math.round(index*vessels.length/flybys.length);
    const after = Math.round((index+1)*vessels.length/flybys.length);
    return before===after ? nextCreature() : nextVessel();
  }
  const quiet = () => 150+Math.random()*100;
  let major = quiet(), drift = 9+Math.random()*8;
  let start, kind, direction, offset, flight;
  let untilFar = Math.floor(Math.random()*3);
  const signed = () => Math.random()*2-1;
  function trigger(name, now, behind=false, lead=0) {
    if (!Object.hasOwn(encounters,name)) return;
    kind = name;
    direction = Math.sign(signed()) || 1;
    offset = Math.PI - direction*(.7+Math.random()*.75);
    flight = {roll:signed()*Math.PI,spin:(Math.random()<.5?-1:1)*(.48+Math.random()),
      bank:signed()*.47,curve:signed(),depth:.9+Math.random()*.31,behind,
      pace:encounters[name].voice ? .9+Math.random()*.2 : 1};
    start = now-lead*encounters[name].seconds/flight.pace;
  }
  return {trigger, sample(now) {
    if (kind && (now-start)*flight.pace >= encounters[kind].seconds) {
      if (!encounters[kind].voice) major = now+quiet();
      else major = Math.max(major,now+6);
      drift = now+32+Math.random()*24;
      kind = null;
    }
    // Let a pass finish if a star comes due during its crossing.
    if (!kind && now >= major) trigger(nextMajor(),now);
    if (!kind && now >= drift) {
      const behind = untilFar-- === 0;
      if (behind) untilFar = 1+Math.floor(Math.random()*3);
      trigger(nextDrift(),now,behind);
    }
    return kind ? encounterAt(kind,(now-start)*flight.pace,direction,offset,flight) : null;
  }};
}

// Project the same crossing onto both backends. Distant tracks intersect the
// actual shadow even when it sits off-centre over the study pane.
function crossing(e,w,h,x,y,r) {
  const pass = 2*e.phase-1, close = Math.sin(Math.PI*e.phase);
  const jelly = e.visitor==='leviathan';
  const extent = jelly ? 5.8 : e.song ? 2.25 : 1.75;
  const tall=['octopus','angler','manta'].includes(e.visitor);
  const unit = Math.min(w*.233,h*(tall ? .265 : .315));
  const size = (e.behind ? Math.min(r*.82,unit*.61) : unit*(.52+.48*close)) / e.depth;
  const margin = extent*(e.behind ? size : unit*.6/e.depth);
  const px = w/2 + e.direction*pass*(w/2+margin);
  const arc = Math.tanh((px-x)/(2.45*r));
  const nearY = .72*y+.14*h-e.height*Math.min(h*.47,2.2*r);
  const py = e.behind ? y+r*(1.34*arc-e.height*.88) : nearY;
  return {px,py,size};
}

// Encounter sounds follow the visible pass.
function createAmbience(control, player) {
  const volume = document.getElementById('volume');
  let context, master;
  function level() {
    if (!context) return;
    master.gain.setTargetAtTime((Number(volume?.value ?? 35)/100)**1.5, context.currentTime, .08);
  }
  function drone(bus, pitch, amplitude, drift, beat) {
    const voice = context.createOscillator(), gain = context.createGain();
    const lfo = context.createOscillator(), depth = context.createGain();
    voice.frequency.value = pitch;
    gain.gain.value = amplitude;
    lfo.frequency.value = beat;
    depth.gain.value = amplitude*.74;
    lfo.connect(depth).connect(gain.gain);
    const detune = context.createGain();
    detune.gain.value = drift;
    lfo.connect(detune).connect(voice.detune);
    voice.connect(gain).connect(bus);
    lfo.start();
    voice.start();
  }
  function build() {
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);
    level();
    // A beating pedal tone, minor ninth and a slow, receding dual pulse.
    drone(master,43.65,.19,19,.073);
    drone(master,44.05,.12,12,.047);
    drone(master,87.31,.065,22,.125);
    drone(master,130.81,.047,9,.031);
    drone(master,185,.023,11,.052);
    // A rising chirp follows orbital acceleration, then decays into a low rumble.
    const chirp = context.createOscillator(), rumble = context.createOscillator();
    const tone = context.createGain(), bass = context.createGain(), position = context.createStereoPanner();
    tone.gain.value = bass.gain.value = 0;
    chirp.connect(tone).connect(position).connect(master);
    rumble.connect(bass).connect(master);
    chirp.start();
    rumble.start();
    // Continuous tones glide into each pass instead of restarting on a trigger.
    const hum = context.createOscillator(), overtone = context.createOscillator();
    const near = context.createGain(), harmonics = context.createGain();
    const stereo = context.createStereoPanner(), lowpass = context.createBiquadFilter();
    near.gain.value = 0;
    harmonics.gain.value = .31;
    hum.connect(near);
    overtone.connect(harmonics).connect(near);
    near.connect(lowpass).connect(stereo).connect(master);
    hum.start();
    overtone.start();
    // A soft upper partial and a short reflected call give the animals a
    // different timbre from the machinery. Both follow the animation clock.
    const formant = context.createOscillator(), resonance = context.createGain();
    const reflection = context.createDelay(1), wet = context.createGain();
    resonance.gain.value = wet.gain.value = 0;
    reflection.delayTime.value = .47;
    formant.connect(resonance).connect(near);
    stereo.connect(reflection).connect(wet).connect(master);
    formant.start();
    sync.encounter = encounter => {
      const pass = encounter?.visitor ? encounter : null;
      const event = pass ? null : encounter;
      const at = context.currentTime;
      if (pass) {
        const [base, ratio, rate] = pass.voice;
        const phase = pass.age*rate*6.283+pass.roll;
        const wave = Math.sin(phase);
        const click = pass.song === 'click';
        const answer = Math.sin(phase*.5);
        const bend = click ? .08*wave : .23*wave+.11*answer+.018*Math.sin(phase*14);
        const hz = base*(1-.057*pass.pan*pass.direction*pass.pace + (pass.song ? bend : .008*wave));
        let gain = .049*(.84+.16*wave);
        if (pass.song === 'whale') gain = .11*(.5+.5*Math.cos(phase-1.2))**1.6;
        if (pass.song === 'pulse') gain = .085*(.5+.5*Math.cos(phase))**3;
        if (click) gain = .024+.16*(.5+.5*Math.cos(phase*6))**9*(.55+.45*answer);
        hum.frequency.setTargetAtTime(hz,at,.08);
        overtone.frequency.setTargetAtTime(hz*ratio,at,.09);
        formant.frequency.setTargetAtTime(hz*(click ? 7.5 : 3.98),at,.06);
        resonance.gain.setTargetAtTime(pass.song ? (click ? .6 : .15+.07*wave) : 0,at,.08);
        wet.gain.setTargetAtTime(pass.song ? .32 : 0,at,.1);
        lowpass.frequency.setTargetAtTime((click ? 650 : 220)+pass.proximity*800,at,.26);
        stereo.pan.setTargetAtTime(pass.pan*.85,at,.17);
        near.gain.setTargetAtTime(gain*pass.proximity,at,click ? .024 : .12);
      } else near.gain.setTargetAtTime(0,at,.35);
      const now = context.currentTime;
      chirp.frequency.setTargetAtTime(event?.pitch ?? 60,now,.09);
      tone.gain.setTargetAtTime(event ? event.fade*.055 : 0,now,.16);
      position.pan.setTargetAtTime(Math.tanh((event?.x ?? 0)*.5),now,.1);
      rumble.frequency.setTargetAtTime(78-45*(event?.shock ?? 0),now,.15);
      bass.gain.setTargetAtTime((event?.burst ?? 0)*.23,now,.16);
    };
    const noise = context.createBuffer(2,context.sampleRate*6,context.sampleRate);
    for (let i=0; i<2; i++) {
      const data = noise.getChannelData(i);
      for (let j=0; j<data.length; j++) data[j] = Math.random()*2-1;
    }
    const wind = context.createBufferSource();
    wind.buffer = noise;
    wind.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 370;
    filter.Q.value = 3;
    const breath = context.createOscillator(), range = context.createGain();
    breath.frequency.value = .061;
    range.gain.value = 245;
    breath.connect(range).connect(filter.frequency);
    const air = context.createGain();
    air.gain.value = .34;
    wind.connect(filter).connect(air).connect(master);
    breath.start();
    wind.start();
  }
  function sync() {
    const playing = document.documentElement.dataset.theme === 'eclipse' && control.checked &&
                    !document.hidden && !player.open;
    if (!playing) {
      if (context) context.suspend().catch(() => {});
      return;
    }
    if (control.disabled || navigator.userActivation?.hasBeenActive === false) return;
    try {
      if (!context) build();
      context.resume().catch(() => {});
    } catch {
      control.disabled = true;
      context?.close().catch(() => {});
      context = null;
    }
  }
  control.addEventListener('change',sync);
  volume?.addEventListener('input',level);
  document.addEventListener('visibilitychange',sync);
  const resumeOnInteraction = () => { if (context?.state !== 'running') sync(); };
  document.addEventListener('click',resumeOnInteraction);
  document.addEventListener('keydown',resumeOnInteraction);
  return sync;
}

// Keep the scene alive across course changes, independently of the scrolling panes.
function createEclipse(motion, reducedMotion, audio) {
  const sequence = encounterSequence();
  const picker = document.getElementById('encounter');
  const root = document.documentElement;
  const tools = document.querySelector('.scene-tools');
  const view = document.getElementById('scene-view');
  const back = document.getElementById('scene-back');
  const sound = document.getElementById('ambient');
  const soundButton = document.getElementById('scene-sound');
  const motionButton = document.getElementById('scene-motion');
  let canvas, renderer, frame, time = 0, last = 0, slow = 0;
  let motionPreference;
  let x = 0, y = 0, dx = 0, dy = 0;
  let cx, cy, radius;
  const pane = document.querySelector('main');

  function measure() {
    if (!canvas) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const full = !tools.hidden;
    const bounds = pane.getBoundingClientRect();
    const style = getComputedStyle(pane);
    const narrow = bounds.width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) <= 605;
    radius = full ? Math.min(w*.205,h*.218) : Math.min(bounds.width*.116,h*.129,138);
    cx = full ? w*.5 : bounds.left + bounds.width*(narrow ? .54 : .76);
    cy = full ? h*.5 : document.querySelector('header').offsetHeight +
      (w<=650 ? 58 : 0) + (narrow ? 102 : 30 + radius*1.52);
    refresh();
  }
  function draw() {
    x += (dx-x)*.06;
    y += (dy-y)*.06;
    const encounter = sequence.sample(time);
    const event = encounter?.visitor ? null : encounter;
    const size = radius*(1+.018*Math.sin(time*.52))*(event?.zoom ?? 1);
    const px = cx+radius*x*.105 - (event ? size*event.pull*event.x : 0);
    const py = cy+radius*y*.075 + (event ? size*event.pull*event.y : 0);
    if (encounter?.visitor) {
      encounter.track = crossing(encounter,canvas.clientWidth,canvas.clientHeight,px,py,size);
    }
    renderer.draw(time,px,py,size,x,y,encounter);
    audio?.encounter?.(motion.checked ? encounter : null);
  }
  function tick(now) {
    const elapsed = now-last;
    if (elapsed >= 32) {
      slow = elapsed > 75 ? slow+1 : Math.max(0,slow-1);
      if (slow >= 12) {
        renderer.reduce();
        slow = 0;
      }
      time += Math.min(.5, elapsed/1000);
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (!renderer || document.hidden || document.querySelector('dialog[open]')) {
      audio?.encounter?.(null);
      return;
    }
    draw();
    last = performance.now();
    if (motion.checked) frame = requestAnimationFrame(tick);
  }
  function immersive(on) {
    tools.hidden = !on;
    root.classList.toggle('immersive',on);
    for (const node of document.querySelectorAll('header,.layout')) node.inert = on;
    (on ? back : view).focus({preventScroll:true});
    measure();
  }
  view.addEventListener('click', () => immersive(true));
  back.addEventListener('click', () => immersive(false));
  document.addEventListener('keydown', event => {
    if (!tools.hidden && event.key === 'Escape') immersive(false);
  });
  function labels() {
    root.classList.toggle('still', root.dataset.theme === 'eclipse' ? !motion.checked : reducedMotion.matches);
    motionButton.textContent = motion.checked ? 'Pause' : 'Play';
    soundButton.textContent = sound.checked ? 'Sound on' : 'Sound off';
    soundButton.setAttribute('aria-pressed',String(sound.checked));
  }
  function updateMotion() {
    motion.checked = motionPreference ?? !reducedMotion.matches;
    labels();
    refresh();
  }
  reducedMotion.addEventListener('change',updateMotion);
  if (picker) {
    picker.length = 1;
    const groups = [['Sea creatures',creatures], ['Spacecraft',vessels], ['Stellar disruptions',stars]];
    for (const [label, keys] of groups) {
      const group = document.createElement('optgroup');
      group.label = label;
      for (const key of keys) group.append(new Option(encounters[key].label,key));
      picker.append(group);
    }
  }
  const lastPass = new Map();
  picker?.addEventListener('change', () => {
    const key = picker.value;
    if (!key) return;
    const flyby = Boolean(encounters[key].voice);
    const behind = lastPass.get(key) === false;
    if (flyby) lastPass.set(key,behind);
    sequence.trigger(key,time,behind,flyby ? .28 : 0);
    picker.selectedIndex = 0;
    if (!motion.checked) motion.click();
    refresh();
  });
  soundButton.addEventListener('click', () => sound.click());
  motionButton.addEventListener('click', () => motion.click());
  sound.addEventListener('change',labels);
  motion.addEventListener('change', () => {
    motionPreference = motion.checked;
    updateMotion();
  });
  updateMotion();
  document.addEventListener('visibilitychange',refresh);
  document.addEventListener('pointermove', event => {
    if (!canvas || !motion.checked) return;
    dx = event.clientX/innerWidth*2 - 1;
    dy = event.clientY/innerHeight*2 - 1;
  }, {passive:true});
  const size = new ResizeObserver(measure);
  size.observe(pane);
  size.observe(document.querySelector('header'));
  return {refresh, restoreMotion(preference) {
    motionPreference = preference;
    updateMotion();
  }, async select(active) {
    labels();
    if (active === Boolean(canvas)) return;
    if (!active) {
      cancelAnimationFrame(frame);
      audio?.encounter?.(null);
      renderer?.dispose();
      renderer = null;
      size.unobserve(canvas);
      canvas.remove();
      canvas = null;
      return;
    }
    const surface = document.createElement('canvas');
    canvas = surface;
    surface.className = 'universe';
    surface.setAttribute('aria-hidden','true');
    document.body.prepend(surface);
    size.observe(surface);
    try {
      const {eclipse} = await import('./eclipse.js');
      if (canvas !== surface) return;
      renderer = eclipse(canvas);
    } catch {
      if (canvas !== surface) return;
      // Keep a full-screen animated scene on devices without WebGL 2.
      const flat = surface.cloneNode();
      size.unobserve(surface);
      surface.replaceWith(flat);
      canvas = flat;
      size.observe(flat);
      renderer = eclipseFallback(flat);
    }
    measure();
  }};
}

// Compact Canvas silhouettes for the same catalog on non-WebGL devices.
function drawSilhouette(ctx,e) {
  const t=e.age*e.spin+e.roll;
  const shape=(path,color='#566986')=>{
    const p=new Path2D(path);
    ctx.fillStyle=color;
    ctx.fill(p);
    ctx.stroke(p);
  };
  const ring=(x,y,w,h,a=0,arc=Math.PI*2)=>{
    ctx.beginPath();
    ctx.ellipse(x,y,w,h,a,0,arc);
    ctx.stroke();
  };
  ctx.lineWidth=.026;
  ctx.strokeStyle='#d9ebff';
  ctx.rotate(e.visitor==='swarm'?0:e.roll+.21*t);
  switch(e.visitor) {
    case 'ring':
      ctx.rotate(.3*t);
      ctx.lineWidth=.115;
      ring(0,0,.79,.63,0,5.2);
      ctx.lineWidth=.035;
      shape('M-.77 0H.77M0-.63V.63M-.52 .44L.52 -.44');
      break;
    case 'dish':
      shape('M-.12 .73V.21H.12V.73Z M-.93 -.27Q0 .91 .93 -.27Q0 .02 -.93 -.27Z M-.75 -.24L0 -.82L.75 -.24');
      break;
    case 'scope':
      shape('M-1 -.21H1V.21H-1Z','#243969');
      shape('M-.24 -.8H.24V.8H-.24Z M-.24 -.8L-.65 -.95');
      break;
    case 'sail':
      shape('M-1 0L0 -1L1 0L0 1V0Z M0 -1V0H1','#b98b4e');
      break;
    case 'capsule':
      shape('M-.62 .6L-.26 -.61H.26L.62 .6Z M-.62 .49H.62','#929eaf');
      ring(0,-.16,.12,.12);
      break;
    case 'probe':
      for(let i=0;i<8;i++) {
        ctx.rotate(Math.PI/4);
        shape('M0 0H.91');
        ring(.91,0,.035,.035);
      }
      shape('M-.3 -.3H.3V.3H-.3Z','#b37824');
      break;
    case 'swarm':
      for(let i=0;i<8;i++) {
        ctx.save();
        ctx.translate(.62*Math.sin(i*4+.31*t),.62*Math.cos(i*2+.4*t));
        ctx.scale(1,.68+.31*Math.sin(i+2.7*t));
        shape('M-.4 0H0L-.11 -.23L.16 0L-.11 .23L0 0','#7796a9');
        ctx.restore();
      }
  }
}

// Keep the profiles and swimming rhythms recognizable without WebGL.
function drawSeaCreature(ctx,event,light) {
  const t=event.age, key=event.visitor, wave=Math.sin(t*1.3);
  const shape=(path,fill=light)=>{
    const outline=new Path2D(path);
    ctx.fillStyle=fill;
    ctx.fill(outline);
    ctx.stroke(outline);
  };
  function eye(x,y,r) {
    ctx.beginPath();
    ctx.arc(x,y,r,0,2*Math.PI);
    ctx.fillStyle='#ffce89';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x,y,r*.62,0,2*Math.PI);
    ctx.fillStyle='#171523';
    ctx.fill();
  }
  ctx.lineWidth=.009;
  ctx.strokeStyle='#e8ae7188';
  ctx.rotate(.08*wave);
  if (key==='octopus' || key==='squid') {
    const squid=key==='squid';
    for (let i=0;i<(squid?10:8);i++) {
      const y=.21*(i-3.5), curl=.38*Math.sin(t*1.25+i);
      let x0=.15, y0=0;
      for(let j=1;j<=28;j++) {
        const u=j/28;
        const x=.15-(i>=8?2.1:1.4+.27*Math.cos(i))*u;
        const nextY=u*(y+curl*Math.sin(6*u+i))+.16*Math.sin(i+u*4+t);
        ctx.beginPath();
        ctx.moveTo(x0,y0);
        ctx.lineTo(x,nextY);
        ctx.strokeStyle=i%2 ? '#925744' : '#653a36';
        ctx.lineWidth=.16*(1-u)+.009;
        ctx.stroke();
        x0=x;
        y0=nextY;
      }
    }
    ctx.lineWidth=.012;
    shape(squid ? 'M-.23 0Q.14 -.44 .61 -.27L1.22 -.54L1.47 0L1.22 .54L.61 .27Q.14 .44 -.23 0' :
      'M-.23 0C-.14 -.75 1.31 -.9 1.17 -.1C1.06 .55 -.08 .44 -.23 0');
    eye(.12,-.05,.081);
  } else if (key==='manta') {
    const span=1.32+.26*wave;
    shape(`M.7 0L.87 -.32Q.34 -.1 -.56 ${-span}L-.72 -.8L-.48 -.09L-2 0L-.48 .09L-.72 .8L-.56 ${span}Q.34 .1 .87 .32Z`);
    eye(.58,-.12,.034);
    eye(.58,.12,.034);
  } else if (key==='oarfish') {
    ctx.beginPath();
    for(let i=0;i<=70;i++) ctx.lineTo(1.36-i*.047,.18*Math.sin(i*.15-t*1.44));
    ctx.strokeStyle='#a96d4c';
    ctx.lineWidth=.32;
    ctx.stroke();
    ctx.translate(0,.035);
    ctx.strokeStyle=light;
    ctx.lineWidth=.26;
    ctx.stroke();
    eye(1.31,.18*Math.sin(-t*1.44),.05);
  } else if (key==='angler') {
    shape('M-1 0L-1.41 -.55L-1.32 0L-1.41 .55Z M-1 0Q.29 -1.37 1.05 -.21L.52 .2L1.03 .34Q.1 1.09 -1 0');
    ctx.strokeStyle='#d19967';
    ctx.lineWidth=.025;
    shape('M.18 -.54Q.86 -1.57 1.25 -.72','transparent');
    eye(1.25,-.72,.085);
    eye(.55,-.24,.09);
  } else {
    ctx.save();
    ctx.translate(-1.11,0);
    ctx.rotate(.32*wave);
    shape('M0 0Q-.31 -.36 -.78 -.42L-.5 0L-.78 .42Q-.31 .35 0 0');
    ctx.restore();
    shape(key==='sperm' ? 'M-1.42 0Q-.47 -.48 1.36 -.4Q1.57 -.35 1.44 .2Q.15 .44 -1.42 0' :
      'M-1.42 0L-.75 -.16L-.82 -.39L-.43 -.21Q.86 -.64 1.54 -.06Q1.01 .67 -1.42 0');
    shape(key==='humpback' ? 'M.57 .08Q.27 .71 -.75 .87L.22 .07' : 'M.45 .09L-.22 .58L.14 .09');
    eye(.91,.015,.032);
  }
}

// Lower-cost silhouettes for the Canvas renderer on machines without WebGL.
function drawVisitor(ctx,t,event,x,y) {
  const {direction,visitor,track:{px,py,size}} = event;
  const jelly = visitor === 'leviathan';
  ctx.save();
  ctx.translate(px,py);
  ctx.scale(direction*size,size);
  const angle=Math.atan2(y-py,direction*(x-px));
  const a=Math.cos(angle), b=Math.sin(angle);
  const light=ctx.createLinearGradient(-a,-b,a,b);
  light.addColorStop(0,'#151c30');
  light.addColorStop(.55,'#3b4151');
  light.addColorStop(1,'#e99d61');
  ctx.shadowColor='#ffb37388';
  ctx.shadowOffsetX=a*2*direction;
  ctx.shadowOffsetY=b*2;
  if (jelly) {
    ctx.rotate(.78);
    for (let i=0; i<58; i++) {
      const base = .88*Math.cos(i*2.4);
      ctx.beginPath();
      for (let j=0; j<60; j++) {
        const v = j/59*(2.45+.85*Math.sin(i*5.2));
        ctx.lineTo(base+.11*Math.sin(4*v-t+i)-.11*v*v,v);
      }
      ctx.strokeStyle = i%3 ? '#accfdbaa' : '#c78a728a';
      ctx.lineWidth = i%6 ? .006 : .041;
      ctx.stroke();
    }
    const body = ctx.createRadialGradient(0,-.3,.1,0,-.3,1.13);
    body.addColorStop(0,'#483942ed');
    body.addColorStop(.75,'#213049ea');
    body.addColorStop(1,'#ffca88');
    ctx.beginPath();
    ctx.ellipse(0,0,1+.06*Math.sin(t*1.48),.9,0,Math.PI,2*Math.PI);
    for(let i=0;i<=80;i++) ctx.lineTo((1-i/40)*(1+.06*Math.sin(t*1.48)),.075*Math.sin(i*.63));
    ctx.fillStyle = body;
    ctx.fill();
    ctx.lineWidth=.015;
    ctx.strokeStyle='#e0b48f';
    ctx.stroke();
  } else if (event.song && visitor!=='swarm') {
    drawSeaCreature(ctx,event,light);
  } else if (visitor !== 'wreck') {
    drawSilhouette(ctx,event);
  } else {
    ctx.rotate(event.roll+t*.33*event.spin);
    ctx.fillStyle='#161b32';
    ctx.fillRect(.1,-.04,1.15,.07);
    for(let i=0;i<5;i++) for(let j=0;j<3;j++) {
      ctx.fillStyle='#566083';
      ctx.fillRect(.42+i*.17,j*.2-.3,.17,.2);
      ctx.fillStyle='#161b32';
      ctx.fillRect(.43+i*.17,j*.2-.29,.15,.18);
    }
    ctx.fillStyle=light;
    ctx.fillRect(-.3,-.55,.6,.99);
    ctx.fillStyle='#0d1019';
    for(const y of [-.51,-.42,.19,.33]) ctx.fillRect(-.31,y,.62,.06);
    for(let i=0;i<9;i++) ctx.fillRect(-.1-i*.018,.43+i*.042,.2+i*.036,.035);
  }
  ctx.restore();
}

function eclipseFallback(canvas) {
  const ctx = canvas.getContext('2d');
  const stars = Array.from({length:1200}, () => [Math.random(),Math.random(),Math.random()]);
  return {reduce(){}, dispose(){}, draw(t,x,y,r,panX,panY,event) {
    if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    }
    const shade = ctx.createRadialGradient(x,y,r,x,y,r*5);
    shade.addColorStop(0,'#ae4517');
    shade.addColorStop(.22,'#351a22');
    shade.addColorStop(1,'#060b1b');
    ctx.fillStyle = shade;
    ctx.fillRect(0,0,canvas.width,canvas.height);
    for (const [u,v,k] of stars) {
      ctx.fillStyle = 'rgba(200,218,255,'+ (.55+.4*Math.sin(k*42+t))+')';
      ctx.fillRect((u+t*.001*k)%1*canvas.width,v*canvas.height,k*2,k*2);
    }
    if (event?.behind) drawVisitor(ctx,t,event,x,y);
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(-.21);
    for (let i=0;i<2;i++) {
      if (i) {
        ctx.beginPath();
        ctx.arc(0,0,r,0,Math.PI*2);
        ctx.fillStyle = 'black';
        ctx.fill();
        ctx.strokeStyle = '#fff1c7';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      for (let n=0;n<220;n++) {
        const a = 1.65+n*.022;
        ctx.strokeStyle = 'rgba(255,'+(196-n*.56)+',90,'+(.5+.4*Math.sin(n*4+t))*Math.exp(-n*.013)+')';
        ctx.beginPath();
        ctx.ellipse(0,0,a*r,r*(i ? a*.16 : 1+n*.003),0,i ? 0 : Math.PI,i ? Math.PI : Math.PI*2);
        ctx.stroke();
      }
    }
    ctx.restore();
    if (!event || event.behind) return;
    if (event.visitor) return drawVisitor(ctx,t,event,x,y);
    const {color,fade,angle,stretch,direction,burst,shock} = event;
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(r,-r);
    ctx.strokeStyle = 'rgb(' + color.map(c => Math.round(c*255)).join(',') + ')';
    ctx.globalAlpha = burst*.65;
    ctx.lineWidth = .04;
    ctx.beginPath();
    ctx.arc(0,0,1+shock*5,0,Math.PI*2);
    ctx.stroke();
    ctx.globalAlpha = fade;
    ctx.beginPath();
    for (let i=0; i<120; i++) {
      const a = angle-direction*stretch*i*.035;
      const d = Math.hypot(event.x,event.y)+stretch*i*.008;
      ctx.lineTo(Math.cos(a)*d,Math.sin(a)*d);
    }
    ctx.stroke();
    ctx.translate(event.x,event.y);
    ctx.shadowColor = ctx.strokeStyle;
    ctx.shadowBlur = 17;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(0,0,event.size*(1-.72*stretch),0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }};
}
