// All parts are built in the animal's rest frame, nose along +X. One skin
// mesh lets a swimming wave travel through the body, markings and fins together.
import * as T from './three/three.module.min.js';

const tau = 2*Math.PI;
const {sin,cos,abs,pow} = Math;
const vec = (x,y,z) => new T.Vector3(x,y,z);
const color = hex => new T.Color(hex);

export function buildCreature(kind) {
  const xyz=[], rgb=[], indices=[], armPhase=[];
  const dark=color(0x263448), pearl=color(0xc2b7a6), bronze=color(0xab684d);
  const ink=color(0x080c18), iris=color(0xe2a967), ivory=color(0xffedcc);
  const squid=kind==='squid', octopus=kind==='octopus', manta=kind==='manta';
  const shark=kind==='shark', sperm=kind==='sperm', ribbon=kind==='oarfish';
  const angler=kind==='angler';
  const skin = color(octopus ? 0x904939 : squid ? 0x956356 : ribbon ? 0x758394 :
                     sperm ? 0x4b4b52 : angler ? 0x533e46 : 0x36485d);

  // Circumferential rings; normal direction follows the cross product of
  // the angular and longitudinal tangents. Close each seam by sharing vertices.
  function surface(rows,sides,point,paint,phase=0) {
    const start=xyz.length/3;
    for (let i=0;i<=rows;i++) for (let j=0;j<sides;j++) {
      const u=i/rows, a=tau*j/sides, p=point(u,a,i);
      xyz.push(p.x,p.y,p.z);
      const c=typeof paint==='function' ? paint(u,a,p) : paint;
      rgb.push(c.r,c.g,c.b);
      armPhase.push(phase);
      if (i===rows) continue;
      const k=start+i*sides+j, l=start+i*sides+(j+1)%sides;
      indices.push(k,l,k+sides,l,l+sides,k+sides);
    }
  }
  function oval(c,x,y,z,w,h=w,d=w,phase=0) {
    const n=w>.04 ? 20 : 8;
    surface(n/2,n,(u,a)=>{
      const lat=Math.PI*(u-.5);
      return vec(x+w*sin(lat),y+h*cos(lat)*cos(a),z+d*cos(lat)*sin(a));
    },c,phase);
  }
  // Sweep a tapered tube along a spline, with a transported frame at bends.
  function strand(c,points,radius,phase=0,n=32) {
    const path=new T.CatmullRomCurve3(points.map(p=>vec(...p)));
    const line=path.getSpacedPoints(n), axes=path.computeFrenetFrames(n,false);
    surface(n,phase ? 14 : 8,(u,a,i)=>{
      const r=radius(u);
      return line[i].clone().addScaledVector(axes.normals[i],r*cos(a))
        .addScaledVector(axes.binormals[i],r*sin(a));
    },c,phase);
    return line;
  }
  // Sections describe x, vertical offset and vertical radius of the body.
  function body(profile,width,paint=skin) {
    const spine = new T.CatmullRomCurve3(profile.map(p=>vec(...p)));
    surface(112,56,(u,a)=>{
      const p=spine.getPoint(u);
      const r=Math.max(.001,p.z);
      const ridge=kind==='humpback' && p.x>.32 && cos(a)<0 ? .006*cos(a*38) : 0;
      return vec(p.x,p.y+(r+ridge)*cos(a),r*width*sin(a));
    },paint);
  }
  // Airfoil cross sections swept laterally for flippers, vertically for dorsal fins.
  function fin(c,x,y,z,span,chord,sweep,lift,vertical=false,shape=u=>1-u*u) {
    surface(ribbon?6:36,ribbon?6:20,(u,a)=>{
      const width=chord*shape(u);
      const tubercles=kind==='humpback' && c===pearl ? .07*(1+cos(18*Math.PI*u)) : 0;
      const dx=width*(cos(a)+tubercles), thickness=width*.19*sin(a);
      return vertical ? vec(x+sweep*u+dx,y+span*u,z+thickness)
        : vec(x+sweep*u+dx,y+lift*u+thickness,z+span*u);
    },c);
  }
  function eyes(x,y,z,r) {
    for (const s of [-1,1]) {
      oval(dark,x,y,s*z,r*1.45,r*1.27,r*.85);
      oval(iris,x,y,s*(z+r*.42),r,r,r*.58);
      oval(ink,x+.06*r,y,s*(z+r*.64),r*.75,r*(octopus ? .27:.72),r*.48);
      oval(ivory,x+r*.3,y+r*.32,s*(z+r*1.04),.14*r);
    }
  }
  function countershade(u,a,p) {
    const underside = T.MathUtils.smoothstep(-cos(a)+.06*sin(p.x*11),.34,.85);
    const c=skin.clone().lerp(pearl,underside*(sperm ? .3:.76));
    // The whale shark's pale checkerboard of spots and transverse stripes.
    if (shark && cos(a)>-.55) {
      const stripe=cos(26*p.x+cos(a)*.54);
      c.lerp(pearl,.16*pow(.5+.5*stripe,7)+.68*pow((2-stripe+cos(a*24))*.25,5));
    }
    return c;
  }

  if (octopus || squid) {
    body(squid ? [[-.37,0,0],[-.24,0,.25],[.06,0,.23],[.29,.02,.31],
      [.81,.03,.25],[1.18,.02,.14],[1.45,0,0]] :
      [[-.38,-.09,0],[-.16,-.07,.33],[.1,.02,.38],[.36,.13,.46],
       [.72,.19,.52],[1.06,.19,.37],[1.19,.18,0]],.91,
      (u,a)=>skin.clone().lerp(bronze,.22+.17*sin(8*a+u*21)));
    eyes(squid?-.08:.08,.035,squid ? .19:.3,squid ? .104:.092);
    if (squid) for (const s of [-1,1]) fin(bronze,.93,.035,0,s*.57,.48,.15,.06);
    for (let i=0;i<(squid?10:8);i++) {
      const a=i*tau/8+.25, phase=a+.1;
      const dy=i>=8 ? (i===8 ? .22:-.27) : cos(a), dz=sin(a);
      const length=squid ? (i>=8?1.82:.9+.2*dz) : 1.32+.25*sin(i*9);
      const spread=squid ? .46:.91;
      const points=Array.from({length:14},(_,j)=>{
        const u=j/13, curl=Math.max(0,u-.65)*10;
        return [-.09-length*u+(!squid ? .19*(1-cos(curl)):0),
          -.09+dy*(.21+spread*u)+.13*u*sin(i*5+u*6)+.17*u*sin(curl+i*3),
          dz*(.2+spread*u)+.22*u*sin(i+u*4)];
      });
      const radius=u=>i>=8 ? .021+.045*Math.exp(-((u-.94)**2)*380) :
        (squid ? .086:.14)*pow(1-u,1.12)+.006;
      const line=strand(skin,points,radius,phase,48);
      if (i<8) for (let j=8;j<43;j+=2) {
        const p=line[j], r=radius(j/48);
        oval(pearl,p.x,p.y-.68*r,p.z+.55*r,.34*r,.22*r,.29*r,phase);
      }
    }
  } else if (manta) {
    body([[-.85,0,0],[-.39,0,.11],[.24,0,.19],[.64,0,.13],[.73,0,0]],2.1,countershade);
    for (const s of [-1,1]) {
      fin(skin,.04,0,0,s*1.66,.75,-.5,.065,false,u=>pow(1-u,1.25));
      strand(skin,[[.38,0,s*.26],[.72,-.01,s*.24],[.94,.04,s*.38],[1,.12,s*.33]],u=>.105*(1-u)+.009);
      for(let i=1;i<=15;i++) {
        const u=i/18;
        oval(pearl,.08-.5*u,.069*u+.125*pow(1-u,1.25),s*u*1.66,.026*(1-u)+.007);
      }
    }
    eyes(.56,.045,.305,.04);
    strand(dark,[[-.51,0,0],[-1,.04,0],[-1.55,0,.2],[-2.04,-.03,.4]],u=>.042*(1-u)+.005);
  } else if (ribbon) {
    body([[-2,0,0],[-1.65,0,.061],[-.58,0,.145],[.74,0,.18],[1.22,0,.19],[1.48,.016,0]],.53,countershade);
    for (let j=0;j<78;j++) {
      const u=j/78;
      fin(bronze,-1.88+3.21*u,.026+.141*Math.sqrt(u),0,.08+.061*u,.033,-.08,0,true);
    }
    for (let j=0;j<6;j++) {
      strand(bronze,[[1.21,.12,0],[1.02,.39,j*.02],[.58,.4+j*.06,.08],[.02-j*.16,.34+.06*j,.1]],u=>.014-.007*u);
    }
    eyes(1.26,.025,.072,.052);
  } else if (angler) {
    body([[-1.14,0,0],[-.94,0,.11],[-.42,0,.35],[.15,.01,.66],[.59,.12,.55],
      [.89,.24,.29],[1.06,.26,0]],.86);
    fin(skin,-.98,0,0,.46,.08,-.49,0,true,u=>1-u**5);
    fin(skin,-.98,0,0,-.46,.08,-.49,0,true,u=>1-u**5);
    eyes(.53,.29,.424,.096);
    strand(bronze,[[.26,.53,0],[.34,1.01,0],[.95,1.19,0],[1.35,.85,0]],u=>.034-.021*u);
    oval(ivory,1.35,.82,0,.088,.11,.088);
    for (const s of [-1,1]) {
      fin(dark,-.08,-.1,s*.36,s*.56,.2,-.5,-.26);
      strand(bronze,[[.21,-.28,s*.32],[.68,-.46,s*.3],[1.11,-.34,0]],u=>.111-.074*u);
      for (let i=0;i<10;i++) {
        const u=i/10, x=.61+.47*u, z=s*.32*(1-u*u);
        for (const upper of [true,false]) {
          const y=upper ? -.16+.312*u : -.43+.07*u;
          strand(pearl,[[x,y,z],[x-.016,y+(upper?-.1:.14),z*.97],
            [x-.058,y+(upper?-.16:.24),z*.9]],v=>.022*(1-v),0,6);
        }
      }
    }
  } else {
    // Different jaw lines, tail orientations, dorsal fins and flipper proportions.
    body(sperm ? [[-1.49,0,0],[-1.24,0,.086],[-.73,.012,.192],[.24,0,.3],
      [.65,.06,.37],[1.28,.09,.33],[1.46,.1,.27],[1.51,.1,0]] :
      [[-1.48,0,0],[-1.28,0,.065],[-.84,.036,.14],[-.21,.04,.255],
       [.47,.02,.34],[.85,.01,.312],[1.19,.02,.214],[1.46,.065,shark ? .15:.083],[1.54,.075,0]],
       shark?1.15:.89,countershade);
    fin(skin,-.55,.166,0,shark ? .39:.14,shark ? .26:.16,-.26,0,true,u=>1-Math.sqrt(u));
    for (const s of [-1,1]) {
      if (shark) fin(skin,-1.32,0,0,s>0 ? .64:-.4,.14,-.34,0,true);
      else fin(skin,-1.35,0,0,s*.68,.19,-.29,-.045,false,u=>1-u**3);
      const long=kind==='humpback';
      fin(long?pearl:skin,.47,-.1,s*.17,s*(long ? .97:.55),long ? .175:.15,
        long?-1.06:-.53,long?-.41:-.18,false,u=>Math.sqrt(1-u));
      const jaw=sperm ? [[.52,-.09,s*.293],[.88,-.19,s*.201],[1.39,-.19,s*.09]] :
        [[.71,.006,s*.3],[1.05,-.027,s*.25],[1.43,.048,s*.113],[1.53,.065,0]];
      strand(ink,jaw,()=>.012);
      if (sperm && s>0) oval(skin,.88,-.222,0,.51,.056,.125);
      if (long) for (let j=0;j<9;j++) {
        const u=j/9;
        oval(skin,1.39-.47*u,.149+.112*u,s*(.051+.076*u),.016);
      }
      if (shark) for (let j=0;j<5;j++) {
        const x=.46+j*.059;
        strand(dark,[[x,.14,s*.349],[x-.024,0,s*.38],[x,-.13,s*.335]],()=>.012);
      }
    }
    eyes(sperm ? .56:shark?1.28:.827,sperm?-.057:.046,sperm ? .293:shark ? .222:.272,.036);
  }

  const geometry=new T.BufferGeometry();
  const position=new T.Float32BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',position);
  geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geometry.setIndex(indices);
  const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.46});
  // Fine mottling in rest coordinates stays attached to the moving skin.
  geometry.setAttribute('rest',new T.Float32BufferAttribute(xyz,3));
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec3 rest; varying vec3 hidePos;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nhidePos=rest;');
    shader.fragmentShader='varying vec3 hidePos;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec3 p=hidePos*vec3(28.,49.,41.);
        float m=sin(p.x+sin(p.z*2.))*sin(p.y+sin(p.x*.42))*cos(p.z+p.y);
        diffuseColor.rgb*=.95+.19*m+.06*sin(p.x*3.+sin(p.y*5.));
      `)
      .replace('#include <opaque_fragment>',`#include <opaque_fragment>
        // Cool sheen on grazing edges and a warm glint on the iris and lure.
        float edge=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
        gl_FragColor.rgb+=vec3(.035,.061,.078)*edge;
        gl_FragColor.rgb+=vec3(.69,.31,.072)*smoothstep(.74,.98,vColor.r);
      `);
  };
  const animal=new T.Mesh(geometry,material);
  animal.frustumCulled=false;
  const rest=geometry.attributes.rest.array;
  geometry.computeBoundingSphere();
  animal.userData.animate=t=>{
    const beat=t*(squid?2.12:octopus?1.35:1.06);
    for (let i=0;i<position.count;i++) {
      let x=rest[3*i], y=rest[3*i+1], z=rest[3*i+2];
      const u=Math.max(0,.43-x)*.53, a=armPhase[i];
      if (a) {
        y+=u*(.12*sin(beat+a-4*u)+.09*cos(beat*1.31-u*7));
        z+=u*.14*sin(beat+a*3-u*5);
        x+=u*.072*cos(beat-u*3);
      } else if (manta) {
        y+=.33*z*z*sin(beat*1.6-abs(z)*1.36+x);
        z+=.22*u*u*sin(beat-3*u);
      } else if (octopus || squid) {
        y*=1+.037*sin(beat-x);
        z*=1+.037*sin(beat-x);
      } else if (ribbon || shark || angler) {
        z+=.36*u*sin(beat*1.74-u*4.7);
        y+=ribbon ? .145*sin(beat*1.25-x*3.5) : .037*sin(beat+x);
      } else {
        y+=.32*u*u*sin(beat-u*2.8)+.17*z*z*sin(beat-.9);
        z+=.08*u*sin(beat-u*2.);
      }
      position.setXYZ(i,x,y,z);
    }
    position.needsUpdate=true;
    geometry.computeVertexNormals();
  };
  return animal;
}
