import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./jsx-runtime.DLXsw1_I.js";import{n}from"./react-dom.B8f1kk6f.js";import{n as r,r as i,t as a}from"./react-three-fiber.esm.CxnHAPeV.js";import{A as o,C as s,H as c,O as l,P as u,R as d,S as f,a as p,b as m,d as h,g,h as _,i as v,k as y,l as b,m as x,r as S,s as C,w,z as T}from"./three.module.B-V4IF3s.js";import{t as E}from"./utils.BjB4llfu.js";var D=t(),O=e(n(),1),k=`
#define PI 3.14159265
#define TAU 6.2831853

vec4 hash4(vec2 p) {
  vec4 q = vec4(
    dot(p, vec2(127.1, 311.7)),
    dot(p, vec2(269.5, 183.3)),
    dot(p, vec2(419.2, 371.9)),
    dot(p, vec2(97.3, 233.1))
  );
  return fract(sin(q) * 43758.5453);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n00 = hash4(i).x;
  float n10 = hash4(i + vec2(1.0, 0.0)).x;
  float n01 = hash4(i + vec2(0.0, 1.0)).x;
  float n11 = hash4(i + vec2(1.0, 1.0)).x;
  return mix(mix(n00, n10, f.x), mix(n01, n11, f.x), f.y);
}



vec2 curl(vec2 p) {
  const float e = 0.08;
  float dy = vnoise(p + vec2(0.0, e)) - vnoise(p - vec2(0.0, e));
  float dx = vnoise(p + vec2(e, 0.0)) - vnoise(p - vec2(e, 0.0));
  return vec2(dy, -dx) / (2.0 * e);
}

vec2 fitToFrame(vec2 uv, float imageAspect, float frameAspect) {
  vec2 extent = imageAspect > frameAspect
    ? vec2(frameAspect, frameAspect / imageAspect)
    : vec2(imageAspect, 1.0);
  return vec2(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0) * extent;
}
`,A=`
uniform sampler2D tFromPos;
uniform sampler2D tToPos;
uniform sampler2D tFromColor;
uniform sampler2D tToColor;
uniform float uFromAspect;
uniform float uToAspect;
uniform float uFromIsFrame;
uniform float uFrameAspect;
uniform float uProgress;
uniform float uTime;
uniform float uDispersion;
uniform float uChaos;
uniform float uMotion;
uniform float uIdle;
uniform float uIdleDrift;
uniform float uIdleSpeed;

struct MorphSample {
  vec2 pos;
  vec3 color;
  float t;
  float size;
  float alpha;
  float depth;
};

MorphSample morphAt(vec2 cell) {
  vec4 seed = hash4(cell * 1024.0 + 13.7);
  vec4 fromRaw = texture(tFromPos, cell);
  vec4 toRaw = texture(tToPos, cell);

  vec2 a = uFromIsFrame > 0.5
    ? fromRaw.xy
    : fitToFrame(fromRaw.xy, uFromAspect, uFrameAspect);
  vec2 b = fitToFrame(toRaw.xy, uToAspect, uFrameAspect);





  float family = floor(vnoise(a * 2.4 + 17.0) * 3.0);
  vec2 shift = vec2(family * 7.31 + uTime * 0.05, family * 3.17 - uTime * 0.035);



  float depth = uFromIsFrame > 0.5 ? toRaw.z : 0.5 * (fromRaw.z + toRaw.z);
  float peel = clamp(depth * 0.8 + (vnoise(a * 2.6 + shift) - 0.5) * 0.3 + seed.x * 0.04, 0.0, 1.0);
  float phase = mix(seed.x, peel, uChaos);
  float stagger = 0.35 * uMotion + 0.7 * uChaos;
  float t = smoothstep(0.0, 1.0, clamp(uProgress * (1.0 + stagger) - phase * stagger, 0.0, 1.0));
  float arc = sin(t * PI);

  vec2 pos = mix(a, b, t);

  if (uChaos > 0.0) {



    float hang = pow(max(arc, 0.0), 0.6);
    float handoff = smoothstep(0.3, 0.7, t);
    vec2 base = mix(a, b, handoff);
    float reach = 0.55 + 0.45 * vnoise(base * 3.1 + shift * 0.5) + 0.04 * seed.w;
    float travel = hang * uChaos * reach * 0.17;

    vec2 pa = a;
    vec2 pb = b;
    vec2 outFlow = vec2(0.0);
    vec2 inFlow = vec2(0.0);
    for (int i = 0; i < 5; i++) {
      vec2 va = curl((pa + shift) * 1.15) + curl((pa - shift * 0.7) * 2.8) * 0.22;
      float awayA = length(pa);
      va += (awayA > 1e-4 ? pa / awayA : vec2(0.0)) * 0.3;
      va = normalize(va + vec2(1e-5, 0.0)) * travel;
      pa += va;
      outFlow += va;

      vec2 vb = curl((pb + shift + 5.0) * 1.15) + curl((pb - shift * 0.7 - 5.0) * 2.8) * 0.22;
      float awayB = length(pb);
      vb += (awayB > 1e-4 ? pb / awayB : vec2(0.0)) * 0.3;
      vb = normalize(vb + vec2(1e-5, 0.0)) * travel;
      pb += vb;
      inFlow += vb;
    }
    pos = base + mix(outFlow, inFlow, handoff) * uMotion;
  }

  vec2 dir = b - a;
  float len = length(dir);
  vec2 perp = len > 1e-5 ? vec2(-dir.y, dir.x) / len : vec2(0.0, 1.0);
  float bow = (seed.y * 2.0 - 1.0) * (0.08 + 0.3 * len) * uDispersion;

  float turn = seed.w > 0.5 ? 1.0 : -1.0;
  float spin = seed.z * TAU + turn * (t * TAU * (0.6 + seed.x * 0.8) + uTime * 0.6);
  vec2 orbit = vec2(cos(spin), sin(spin)) * (0.02 + 0.08 * seed.w) * uDispersion;


  pos += (perp * bow + orbit) * arc * uMotion * (1.0 - 0.85 * uChaos);



  float clockIdle = uTime * uIdleSpeed;
  float loopAngle = clockIdle * (0.5 + seed.y * 0.9) + seed.z * TAU;
  vec2 loop = vec2(cos(loopAngle), sin(loopAngle) * 0.7) * (0.004 + 0.006 * seed.w);
  vec2 sway = vec2(
    sin(clockIdle * 0.55 + pos.y * 1.6 + seed.x * 0.5),
    cos(clockIdle * 0.42 + pos.x * 1.3) * 0.6
  ) * 0.008;
  pos += (loop + sway) * uIdleDrift * (1.0 - arc) * uMotion * uIdle;

  vec4 fromColor = texture(tFromColor, cell);
  vec4 toColor = texture(tToColor, cell);
  vec3 color = mix(fromColor.rgb, toColor.rgb, t);
  return MorphSample(pos, color, t, mix(fromRaw.w, toRaw.w, t), mix(fromColor.a, toColor.a, t), mix(fromRaw.z, toRaw.z, t));
}
`,j=`precision highp float;

in vec3 position;
in vec2 uv;

out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}`,M=`precision highp float;

in vec2 vUv;

layout(location = 0) out vec4 outPos;
layout(location = 1) out vec4 outColor;

${k}
${A}

void main() {
  MorphSample m = morphAt(vUv);
  outPos = vec4(m.pos, m.depth, m.size);
  outColor = vec4(m.color, m.alpha);
}`,ee=`precision highp float;

uniform sampler2D tDisp;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uPointerRadius;
uniform float uPointerStrength;
uniform float uPointerSpeed;
uniform float uDt;

in vec2 vUv;

out vec4 outDisp;

${k}
${A}

void main() {
  vec4 state = texture(tDisp, vUv);
  vec2 d = state.xy;
  vec2 v = state.zw;

  MorphSample m = morphAt(vUv);
  vec4 seed = hash4(vUv * 1024.0 + 13.7);

  vec2 rel = m.pos + d - uPointer;
  float dist = length(rel);
  float falloff = 1.0 - smoothstep(0.0, uPointerRadius, dist);
  falloff *= falloff;
  vec2 away = dist > 1e-5 ? rel / dist : vec2(1.0, 0.0);

  v += away * falloff * uPointerStrength * uPointerActive
    * (0.6 + 0.8 * seed.x) * (0.35 + uPointerSpeed) * uDt * 6.0;
  v -= d * 14.0 * uDt;
  v *= exp(-5.0 * uDt);
  d += v * uDt;

  outDisp = vec4(d, v);
}`,te=`precision highp float;

in vec3 position;

uniform sampler2D tDisp;
uniform float uPointSize;
uniform float uOpacity;
uniform vec3 uColor;
uniform float uUseColor;
uniform vec3 uGradA;
uniform vec3 uGradB;
uniform float uUseGradient;
uniform float uSizeByLum;
uniform float uHalo;
uniform vec2 uLook;
uniform float uTilt;
uniform float uFade;

out vec3 vColor;
out float vAlpha;
out float vCore;
out float vCorePx;

${k}
${A}

void main() {
  MorphSample m = morphAt(position.xy);
  vec4 seed = hash4(position.xy * 1024.0 + 13.7);
  vec2 p = m.pos + texture(tDisp, position.xy).xy;
  float arc = sin(m.t * PI);
  p += uLook * (m.depth - 0.35) * uTilt * 0.07;

  gl_Position = vec4(p.x / uFrameAspect, p.y, 0.0, 1.0);
  float tone = mix(1.0, 0.28 + 0.72 * m.size, uSizeByLum);
  float core = uPointSize * tone * (0.88 + 0.24 * seed.w) * (1.0 + 0.35 * arc * uMotion);
  float spread = 1.0 + uHalo * 1.6;
  gl_PointSize = max(core * spread, 1.0);
  vCore = 1.0 / spread;
  vCorePx = max(core, 0.5);

  vec2 screen = vec2(p.x / uFrameAspect, p.y);
  float along = clamp(0.5 + 0.35 * (screen.x - screen.y) + 0.06 * sin(uTime * 0.4 + screen.x * 2.0), 0.0, 1.0);
  vec3 gradient = mix(uGradA, uGradB, along) * mix(1.0, 0.6 + 0.4 * m.size, uSizeByLum * 0.6);
  vec3 base = mix(m.color, gradient, uUseGradient);
  vColor = mix(base, uColor, uUseColor);
  vAlpha = uOpacity * uFade * m.alpha * (1.0 - 0.25 * arc);
}`,ne=`precision highp float;

in vec3 vColor;
in float vAlpha;
in float vCore;
in float vCorePx;

uniform float uHalo;

out vec4 fragColor;

void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0 / max(vCore, 0.0001);
  float edge = 2.0 / vCorePx;
  float disc = 1.0 - smoothstep(1.0 - edge, 1.0 + edge * 0.5, r);
  float glow = uHalo > 0.0 ? exp(-pow(max(r - 1.0, 0.0) * 1.6, 2.0)) * 0.3 * uHalo * (1.0 - disc) : 0.0;
  float alpha = (disc + glow) * vAlpha;
  if (alpha < 0.003) discard;
  fragColor = vec4(vColor, alpha);
}`,re=`precision highp float;

in vec2 vUv;

uniform sampler2D tInput;
uniform vec2 uStep;

out vec4 fragColor;

void main() {
  vec4 sum = texture(tInput, vUv) * 0.2270270270;
  sum += texture(tInput, vUv + uStep * 1.3846153846) * 0.3162162162;
  sum += texture(tInput, vUv - uStep * 1.3846153846) * 0.3162162162;
  sum += texture(tInput, vUv + uStep * 3.2307692308) * 0.0702702703;
  sum += texture(tInput, vUv - uStep * 3.2307692308) * 0.0702702703;
  fragColor = sum;
}`,N=`precision highp float;

in vec2 vUv;

uniform sampler2D tScene;
uniform sampler2D tGlow;
uniform float uGlow;
uniform vec2 uAberration;

out vec4 fragColor;

void main() {
  vec2 dir = vUv - 0.5;
  vec2 shift = dir * uAberration;
  vec4 r = texture(tScene, vUv + shift);
  vec4 g = texture(tScene, vUv);
  vec4 b = texture(tScene, vUv - shift);
  vec4 scene = vec4(r.r, g.g, b.b, max(max(r.a, g.a), b.a));

  vec4 glow = texture(tGlow, vUv) * uGlow * (1.0 - scene.a);
  fragColor = vec4(scene.rgb + glow.rgb, min(scene.a + glow.a, 1.0));
}`,P=400,F=40,I=512,L=-1e3;function ie(e){return Math.min(I,Math.max(16,Math.ceil(Math.sqrt(Math.max(e,1)))))}function R(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function z(){return{from:null,to:null,toIndex:-1,start:0,progress:1,active:!1}}function B(e,t,n=!1){let r=e.naturalWidth||e.width,i=e.naturalHeight||e.height;if(!r||!i)throw Error(`Image has no dimensions`);let a=Math.min(1,P/Math.max(r,i)),o=Math.max(1,Math.round(r*a)),s=Math.max(1,Math.round(i*a)),c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`,{willReadFrequently:!0});if(!l)throw Error(`2D context unavailable`);l.drawImage(e,0,0,o,s);let u=l.getImageData(0,0,o,s).data,d=t*255,f=e=>u[e+3]>F&&u[e]*.2126+u[e+1]*.7152+u[e+2]*.0722>=d,p=0;for(let e=0;e<u.length;e+=4)f(e)&&p++;if(p===0)throw Error(`Image has no visible pixels`);let m=new Float32Array(o*s);for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=e*o+t;if(!f(n*4)){m[n]=0;continue}let r=t===0||e===0||t===o-1||e===s-1?1:1e9;e>0&&(r=Math.min(r,m[n-o]+1),t>0&&(r=Math.min(r,m[n-o-1]+1.4142)),t<o-1&&(r=Math.min(r,m[n-o+1]+1.4142))),t>0&&(r=Math.min(r,m[n-1]+1)),m[n]=r}let h=0;for(let e=s-1;e>=0;e--)for(let t=o-1;t>=0;t--){let n=e*o+t;if(m[n]===0)continue;let r=m[n];e<s-1&&(r=Math.min(r,m[n+o]+1),t>0&&(r=Math.min(r,m[n+o-1]+1.4142)),t<o-1&&(r=Math.min(r,m[n+o+1]+1.4142))),t<o-1&&(r=Math.min(r,m[n+1]+1)),m[n]=r,r>h&&(h=r)}let g=new Float32Array(p*2),_=new Float32Array(p),v=new Uint8Array(p*3),y=new Float32Array(p),b=new Int32Array(o*s).fill(-1),x=0;for(let e=0;e<s;e++)for(let t=0;t<o;t++){let r=e*o+t,i=r*4;f(i)&&(g[x*2]=(t+.5)/o,g[x*2+1]=(e+.5)/s,_[x]=h>0?m[r]/h:0,v[x*3]=u[i],v[x*3+1]=u[i+1],v[x*3+2]=u[i+2],y[x]=n?u[i+3]/255:(u[i]*.2126+u[i+1]*.7152+u[i+2]*.0722)/255,b[r]=x,x++)}return{aspect:r/i,count:p,coords:g,depth:_,colors:v,luminance:y,lookup:b,width:o,height:s}}function V(e,t,n){return new Promise((r,i)=>{let a=new Image;a.crossOrigin=`anonymous`,a.decoding=`async`,a.onload=()=>{try{r(B(a,t,n))}catch(e){i(e)}},a.onerror=()=>i(Error(`Failed to load ${e}`)),a.src=e})}function H(e,t,n=!1){let r=`${t}
${n}
${e.join(`
`)}`,[i,a]=(0,O.useState)(()=>({key:r,slots:e.map(()=>({status:`loading`}))}));(0,O.useEffect)(()=>{let i=!0,o=e.slice(),s=(e,t)=>{i&&a(n=>{let i=n.key===r?n.slots.slice():o.map(()=>({status:`loading`}));return i[e]=t,{key:r,slots:i}})};return o.forEach((e,r)=>{V(e,t,n).then(e=>s(r,{status:`ready`,sample:e})).catch(()=>s(r,{status:`failed`}))}),()=>{i=!1}},[r]);let o=(0,O.useMemo)(()=>e.map(()=>({status:`loading`})),[r]);return i.key===r?i.slots:o}function U(e,t){let n=Math.max(Math.sqrt(e.count/(.8660254*t))*1.03,.5),r=[];for(let i=0;i<10;i++){r=[];let i=n*.8660254,a=0;for(let t=i*.5;t<e.height;t+=i,a++){let i=a%2?n*.5:0;for(let a=n*.5+i;a<e.width;a+=n){let n=e.lookup[Math.floor(t)*e.width+Math.floor(a)];n>=0&&r.push({x:a/e.width,y:t/e.height,k:n})}}if(r.length<=t)break;n*=1.04}return r}function ae(e,t,n,r){let i=t*t,a=R(n),o=new Float32Array(i*4),s=new Uint8Array(i*4),c=(t,n,r,i,a)=>{o[t*4]=n,o[t*4+1]=r,o[t*4+2]=e.depth[i],o[t*4+3]=e.luminance[i],s[t*4]=e.colors[i*3],s[t*4+1]=e.colors[i*3+1],s[t*4+2]=e.colors[i*3+2],s[t*4+3]=a?255:0},l=r===`matrix`?U(e,i):[];if(l.length>0){let t=l.map(t=>e.depth[t.k]+a()*.12),n=Array.from({length:l.length},(e,t)=>t).sort((e,n)=>t[e]-t[n]);for(let e=0;e<i;e++){let t=e<l.length,r=l[n[t?e:e*7919%l.length]];c(e,r.x,r.y,r.k,t)}}else{let t=new Float32Array(e.count);for(let n=0;n<e.count;n++)t[n]=e.depth[n]+a()*.12;let n=Uint32Array.from({length:e.count},(e,t)=>t).sort((e,n)=>t[e]-t[n]),r=.5/e.width,o=.5/e.height;for(let t=0;t<i;t++){let s=n[Math.min(e.count-1,Math.floor((t+.5)/i*e.count))];c(t,e.coords[s*2]+(a()*2-1)*r,e.coords[s*2+1]+(a()*2-1)*o,s,!0)}}let u=new h(o,t,t,y,x);u.minFilter=w,u.magFilter=w,u.generateMipmaps=!1,u.needsUpdate=!0;let f=new h(s,t,t,y,d);return f.minFilter=w,f.magFilter=w,f.generateMipmaps=!1,f.needsUpdate=!0,{pos:u,color:f,aspect:e.aspect,isFrame:!1}}function W(e){e.pos.dispose(),e.color.dispose()}function G(){let[e,t]=(0,O.useState)(!1);return(0,O.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),n=()=>t(e.matches);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}function oe(e){let[t,n]=(0,O.useState)(!0);return(0,O.useEffect)(()=>{let t=e.current;if(!t)return;let r=new IntersectionObserver(([e])=>n(e.isIntersecting),{threshold:.01});return r.observe(t),()=>r.disconnect()},[e]),t}function se(e){let[t,n]=(0,O.useState)({width:0,height:0});return(0,O.useEffect)(()=>{let t=e.current;if(!t)return;let r=null,i=()=>{let e=t.getBoundingClientRect();n(t=>t.width===e.width&&t.height===e.height?t:{width:e.width,height:e.height})};i();let a=new ResizeObserver(()=>{r&&clearTimeout(r),r=setTimeout(i,200)});return a.observe(t),()=>{a.disconnect(),r&&clearTimeout(r)}},[e]),t}function K(){return{tFromPos:{value:null},tToPos:{value:null},tFromColor:{value:null},tToColor:{value:null},uFromAspect:{value:1},uToAspect:{value:1},uFromIsFrame:{value:0},uFrameAspect:{value:1},uProgress:{value:1},uTime:{value:0},uDispersion:{value:1},uChaos:{value:0},uMotion:{value:1},uIdle:{value:1},uIdleDrift:{value:1},uIdleSpeed:{value:1}}}function ce(e,t,n,r,i,a,o,s,c){t.from&&t.to&&(e.tFromPos.value=t.from.pos,e.tToPos.value=t.to.pos,e.tFromColor.value=t.from.color,e.tToColor.value=t.to.color,e.uFromAspect.value=t.from.aspect,e.uToAspect.value=t.to.aspect,e.uFromIsFrame.value=+!!t.from.isFrame,e.uFrameAspect.value=n,e.uProgress.value=t.progress,e.uTime.value=r,e.uDispersion.value=i,e.uChaos.value=a,e.uMotion.value=o,e.uIdleDrift.value=s,e.uIdleSpeed.value=c)}var le=30,ue=2500,de=.25;function fe({slots:e,grid:t,index:n,activeFailed:a,transitionDuration:h,particleSize:E,particleOpacity:k,dispersion:A,chaos:P,idleDrift:F,idleSpeed:I,pointerStrength:ie,pointerRadius:R,glow:B,aberration:V,color:H,layout:U,colors:G,sizeByLuminance:oe,halo:se,tilt:fe,reducedMotion:q,inView:pe,root:me}){let J=U===`matrix`?F*.35:F,{gl:he,invalidate:ge}=i(),Y=(0,O.useRef)(`full`),_e=(0,O.useRef)(0);(0,O.useEffect)(()=>{let e=0,t=0,n=r=>{if(e=requestAnimationFrame(n),!pe)return;let i=Y.current;i!==`rest`&&(i===`idle`&&r-t<1e3/le-1||(t=r,ge()))};return e=requestAnimationFrame(n),()=>cancelAnimationFrame(e)},[pe,ge]),(0,O.useEffect)(()=>{Y.current=`full`,ge()});let ve=(0,O.useRef)({key:``,map:new Map});(0,O.useEffect)(()=>{let e=ve.current;return()=>{e.map.forEach(W),e.map.clear(),e.key=``}},[]);let ye=(0,O.useRef)(z()),be=(0,O.useRef)(n),X=(0,O.useRef)(0),xe=(0,O.useRef)(0),Se=(0,O.useRef)({x:L,y:L,smoothX:L,smoothY:L,speed:0,active:0,engaged:!1});(0,O.useEffect)(()=>{be.current=n},[n]),(0,O.useEffect)(()=>{let e=me.current??he.domElement,t=Se.current,n=t=>{let n=e.getBoundingClientRect(),r=Math.max(n.width,1),i=Math.max(n.height,1),a=(t.clientX-n.left)/r*2-1,o=(t.clientY-n.top)/i*2-1;return{x:r/i*a,y:-o}},r=e=>{let r=n(e);t.engaged||=(t.smoothX=r.x,t.smoothY=r.y,!0),t.x=r.x,t.y=r.y},i=()=>{t.engaged=!1};return e.addEventListener(`pointermove`,r),e.addEventListener(`pointerdown`,r),e.addEventListener(`pointerleave`,i),e.addEventListener(`pointercancel`,i),()=>{e.removeEventListener(`pointermove`,r),e.removeEventListener(`pointerdown`,r),e.removeEventListener(`pointerleave`,i),e.removeEventListener(`pointercancel`,i)}},[me,he]);let Ce=(0,O.useMemo)(()=>new b().setStyle(H??`#ffffff`,f),[H]),we=G?.[0],Te=G?.[1],Ee=(0,O.useMemo)(()=>[new b().setStyle(we??`#5227FF`,f),new b().setStyle(Te??we??`#FF9FFC`,f)],[we,Te]),Z=(0,O.useRef)(new T),De=(0,O.useMemo)(()=>{let e=t*t,n=new Float32Array(e*3);for(let r=0;r<e;r++)n[r*3]=(r%t+.5)/t,n[r*3+1]=(Math.floor(r/t)+.5)/t;let r=new v;return r.setAttribute(`position`,new S(n,3)),r},[t]);(0,O.useEffect)(()=>()=>De.dispose(),[De]);let Q=(0,O.useMemo)(()=>new o({glslVersion:_,vertexShader:te,fragmentShader:ne,uniforms:{...K(),tDisp:{value:null},uPointSize:{value:4},uOpacity:{value:1},uColor:{value:new b(`#ffffff`)},uUseColor:{value:0},uGradA:{value:new b(`#5227FF`)},uGradB:{value:new b(`#FF9FFC`)},uUseGradient:{value:0},uSizeByLum:{value:.75},uHalo:{value:.4},uLook:{value:new T},uTilt:{value:1},uFade:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,blending:1}),[]);(0,O.useEffect)(()=>()=>Q.dispose(),[Q]);let Oe=(0,O.useRef)(null);(0,O.useEffect)(()=>(Oe.current=Q,()=>{Oe.current=null}),[Q]);let ke=(0,O.useRef)(null);(0,O.useEffect)(()=>{let e=he.getContext().getExtension(`EXT_color_buffer_float`)===null?g:x,n=n=>new c(t,t,{count:n,type:e,format:y,minFilter:w,magFilter:w,wrapS:C,wrapT:C,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),r=[n(2),n(2)],i=[n(1),n(1)],a=new o({glslVersion:_,vertexShader:j,fragmentShader:M,uniforms:K(),depthTest:!1,depthWrite:!1});a.uniforms.uIdle.value=0;let f=new o({glslVersion:_,vertexShader:j,fragmentShader:ee,uniforms:{...K(),tDisp:{value:null},uPointer:{value:new T(L,L)},uPointerActive:{value:0},uPointerRadius:{value:.3},uPointerStrength:{value:1},uPointerSpeed:{value:0},uDt:{value:1/60}},depthTest:!1,depthWrite:!1}),h=(e,t)=>new c(e,t,{type:d,format:y,minFilter:m,magFilter:m,wrapS:C,wrapT:C,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),v=h(1,1),b=[h(1,1),h(1,1)],S=new o({glslVersion:_,vertexShader:j,fragmentShader:re,uniforms:{tInput:{value:null},uStep:{value:new T}},depthTest:!1,depthWrite:!1}),E=new o({glslVersion:_,vertexShader:j,fragmentShader:N,uniforms:{tScene:{value:null},tGlow:{value:null},uGlow:{value:0},uAberration:{value:new T}},blending:0,depthTest:!1,depthWrite:!1}),D=new l(2,2),O=new s(D,a);O.frustumCulled=!1;let k=new u;return k.add(O),ye.current=z(),ke.current={scene:k,camera:new p,quad:O,freezeMaterial:a,turbulenceMaterial:f,freezeTargets:r,freezeFront:0,dispTargets:i,dispFront:0,dispCleared:!1,dispDirty:!1,sceneTarget:v,glowTargets:b,blurMaterial:S,compositeMaterial:E,release:()=>{r.forEach(e=>e.dispose()),i.forEach(e=>e.dispose()),v.dispose(),b.forEach(e=>e.dispose()),a.dispose(),f.dispose(),S.dispose(),E.dispose(),D.dispose()}},()=>{ke.current?.release(),ke.current=null}},[he,t]);let Ae=(0,O.useRef)(new T(1,1)),je=(0,O.useRef)(new T(1,1)),Me=(0,O.useRef)(new b),$=(0,O.useRef)(0);return r((n,r)=>{let i=ke.current,o=Oe.current;if(!i||!o)return;let s=n.gl,c=s.getSize(Ae.current),l=Math.max(c.x,1)/Math.max(c.y,1),u=Math.min(r,1/30),d=+!q,f=performance.now(),p=q?0:Math.max(h,1);xe.current+=u;let m=xe.current,g=ye.current,_=ve.current,v=`${t}:${U}`;_.key!==v&&(_.map.forEach(W),_.map.clear(),_.key=v);let y=new Set;for(let t of e)t.status===`ready`&&y.add(t.sample);_.map.forEach((e,t)=>{y.has(t)||(W(e),_.map.delete(t))});let b=new Set(_.map.values()),x=e=>e!==null&&!e.isFrame&&!b.has(e);(x(g.from)||x(g.to))&&Object.assign(g,z());let S=be.current,C=e[S],w=null;if(C?.status===`ready`&&(w=_.map.get(C.sample)??null,w||(w=ae(C.sample,t,S+1,U),_.map.set(C.sample,w))),w&&S!==g.toIndex){if(!g.to||p===0)g.from=w,g.to=w,g.toIndex=S,g.progress=1,g.active=!1,X.current=0;else{if(g.active){let e=1-i.freezeFront,t=i.freezeTargets[e];ce(i.freezeMaterial.uniforms,g,l,m,A,P,d,J,I),i.quad.material=i.freezeMaterial,s.setRenderTarget(t),s.render(i.scene,i.camera),s.setRenderTarget(null),i.freezeFront=e,g.from={pos:t.textures[0],color:t.textures[1],aspect:1,isFrame:!0}}else g.from=g.to;g.to=w,g.toIndex=S,g.start=f,g.progress=0,g.active=!0}}g.active&&(g.progress=Math.min((f-g.start)/p,1),g.progress>=1&&(g.active=!1));let T=+(g.to!==null&&!a);X.current+=(T-X.current)*Math.min(1,u*6),Math.abs(T-X.current)<.002&&(X.current=T);let D=Se.current,O=D.engaged&&ie>0&&!q?1:0;if(D.active+=(O-D.active)*Math.min(1,u*8),D.engaged){let e=D.smoothX,t=D.smoothY;D.smoothX+=(D.x-D.smoothX)*Math.min(1,u*14),D.smoothY+=(D.y-D.smoothY)*Math.min(1,u*14);let n=Math.hypot(D.smoothX-e,D.smoothY-t)/Math.max(u,1e-4);D.speed+=(Math.min(n,2)-D.speed)*Math.min(1,u*6)}else D.speed*=Math.max(0,1-u*6);D.active>.002&&(_e.current=f+ue);let j=f<_e.current;if(!j&&i.dispCleared&&i.dispDirty&&(i.dispCleared=!1),!i.dispCleared){s.getClearColor(Me.current);let e=s.getClearAlpha();s.setClearColor(0,0),i.dispTargets.forEach(e=>{s.setRenderTarget(e),s.clear(!0,!1,!1)}),s.setRenderTarget(null),s.setClearColor(Me.current,e),i.dispCleared=!0,i.dispDirty=!1}if(g.to&&j){i.dispDirty=!0;let e=i.dispTargets[i.dispFront],t=i.dispTargets[1-i.dispFront],n=i.turbulenceMaterial.uniforms;ce(n,g,l,m,A,P,d,J,I),n.tDisp.value=e.texture,n.uPointer.value.set(D.smoothX,D.smoothY),n.uPointerActive.value=D.active,n.uPointerRadius.value=R*2/Math.max(c.y,1),n.uPointerStrength.value=ie,n.uPointerSpeed.value=D.speed,n.uDt.value=u,i.quad.material=i.turbulenceMaterial,s.setRenderTarget(t),s.render(i.scene,i.camera),s.setRenderTarget(null),i.dispFront=1-i.dispFront}let M=o.uniforms;ce(M,g,l,m,A,P,d,J,I),M.tDisp.value=i.dispTargets[i.dispFront].texture,M.uPointSize.value=E*s.getPixelRatio(),M.uOpacity.value=k,M.uColor.value.copy(Ce),M.uUseColor.value=+!!H,M.uGradA.value.copy(Ee[0]),M.uGradB.value.copy(Ee[1]),M.uUseGradient.value=G&&!H?1:0,M.uSizeByLum.value=Math.min(Math.max(oe,0),1),M.uHalo.value=Math.min(Math.max(se,0),3),M.uTilt.value=Math.min(Math.max(fe,0),3);let ee=D.engaged?D.smoothX/Math.max(l,.01):0,te=D.engaged?D.smoothY:0,ne=q?0:J;Z.current.x+=(ee+Math.sin(m*.31)*.25*ne-Z.current.x)*Math.min(1,u*3),Z.current.y+=(te+Math.cos(m*.23)*.18*ne-Z.current.y)*Math.min(1,u*3),M.uLook.value.copy(Z.current),M.uFade.value=X.current,o.visible=g.to!==null;let re=w!==null&&S!==g.toIndex,N=Math.max(g.active?Math.sin(g.progress*Math.PI):0,D.active);if($.current+=(N-$.current)*Math.min(1,u*5),Math.abs(N-$.current)<.002&&($.current=N),B>0||V>0){let e=s.getDrawingBufferSize(je.current),t=Math.max(1,Math.round(e.x)),r=Math.max(1,Math.round(e.y));if(i.sceneTarget.width!==t||i.sceneTarget.height!==r){i.sceneTarget.setSize(t,r);let e=Math.max(1,Math.round(t*de)),n=Math.max(1,Math.round(r*de));i.glowTargets.forEach(t=>t.setSize(e,n))}s.setRenderTarget(i.sceneTarget),s.clear(!0,!1,!1),s.render(n.scene,n.camera);let a=i.blurMaterial.uniforms;if(i.quad.material=i.blurMaterial,B>0){let[e,t]=i.glowTargets;a.tInput.value=i.sceneTarget.texture,a.uStep.value.set(1/e.width,0),s.setRenderTarget(e),s.render(i.scene,i.camera),a.tInput.value=e.texture,a.uStep.value.set(0,1/e.height),s.setRenderTarget(t),s.render(i.scene,i.camera)}let o=i.compositeMaterial.uniforms;o.tScene.value=i.sceneTarget.texture,o.tGlow.value=i.glowTargets[1].texture,o.uGlow.value=B*X.current;let c=V*(.35+.65*$.current*d);o.uAberration.value.set(c*2*s.getPixelRatio()/t,c*2*s.getPixelRatio()/r),i.quad.material=i.compositeMaterial,s.setRenderTarget(null),s.render(i.scene,i.camera)}else s.setRenderTarget(null),s.render(n.scene,n.camera);let F=X.current!==T||D.active>.002||$.current!==N||fe>0&&D.engaged;g.active||re||F||j?Y.current=`full`:J>0&&!q&&g.to?Y.current=`idle`:Y.current=`rest`},1),(0,D.jsx)(`points`,{geometry:De,material:Q,frustumCulled:!1})}function q(e,t,n,r){let[i,a]=(0,O.useState)(t),o=e!==void 0,s=n>0?Math.min(Math.max(Math.round(o?e:i),0),n-1):0,c=(0,O.useRef)(r);return(0,O.useEffect)(()=>{c.current=r},[r]),[s,(0,O.useCallback)(e=>{o||a(e),c.current?.(e)},[o])]}var pe=({images:e,activeIndex:t,defaultIndex:n=0,autoplay:r=!0,interval:i=3e3,transitionDuration:o=1800,particleDensity:s,particleSize:c=6,particleOpacity:l=.9,dispersion:u=1,chaos:d=0,idleDrift:f=1,idleSpeed:p=1,pointerStrength:m=1,pointerRadius:h=120,glow:g=.35,aberration:_=0,color:v,layout:y=`matrix`,colors:b,sizeByLuminance:x=.75,halo:S=.4,tilt:C=1,backgroundColor:w=`#0a0a0a`,luminanceThreshold:T=0,sizeFromAlpha:k=!1,onReady:A,loop:j=!0,onIndexChange:M,width:ee=`100%`,height:te=`100%`,className:ne,children:re,dpr:N=2})=>{let P=(0,O.useRef)(null),F=oe(P),I=se(P),L=G(),R=H(e,T,k),[z,B]=q(t,n,e.length,M),V=s??(y===`matrix`?3:80),U=(0,O.useMemo)(()=>ie(Math.max(I.width*I.height,1)/1e3*V),[I.width,I.height,V]);(0,O.useEffect)(()=>{if(!r||e.length<2||!F)return;let t=e.length-1;if(z>=t&&!j)return;let n=setTimeout(()=>B(z>=t?0:z+1),i+(L?0:o));return()=>clearTimeout(n)},[r,e.length,z,i,o,j,F,L,B]);let ae=R[z]?.status===`failed`,W=(0,O.useRef)(A);W.current=A;let K=R[z]?.status===`ready`;return(0,O.useEffect)(()=>{K&&W.current?.()},[K]),(0,D.jsxs)(`div`,{ref:P,className:E(`relative overflow-hidden`,ne),style:{width:ee,height:te,backgroundColor:w},children:[(0,D.jsx)(a,{className:`absolute inset-0`,dpr:[1,Math.min(Math.max(N,1),2)],frameloop:`demand`,gl:{antialias:!1,alpha:!0,depth:!1,powerPreference:`high-performance`},children:I.width>0&&(0,D.jsx)(fe,{slots:R,grid:U,index:z,activeFailed:ae,transitionDuration:o,particleSize:c,particleOpacity:l,dispersion:u,chaos:d,idleDrift:f,idleSpeed:p,pointerStrength:m,pointerRadius:h,glow:g,aberration:_,color:v,layout:y,colors:b,sizeByLuminance:x,halo:S,tilt:C,reducedMotion:L,inView:F,root:P})}),e.map((e,t)=>R[t]?.status===`failed`?(0,D.jsx)(`img`,{src:e,alt:``,"aria-hidden":!0,draggable:!1,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,objectFit:`contain`,pointerEvents:`none`,userSelect:`none`,transition:`opacity 500ms`,opacity:+(t===z)}},`${t}-${e}`):null),re&&(0,D.jsx)(`div`,{className:`relative z-10`,children:re})]})};export{pe as default};