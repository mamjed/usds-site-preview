import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./jsx-runtime.DLXsw1_I.js";import{n}from"./react-dom.B8f1kk6f.js";import{n as r,r as i,t as a}from"./react-three-fiber.esm.CxnHAPeV.js";import{B as o,V as s,l as c,z as l}from"./three.module.B-V4IF3s.js";import{t as u}from"./utils.BjB4llfu.js";import{a as d,i as f,r as p,t as m}from"./useBackdropRuntime.qq_Zhn1O.js";var h=t(),g=e(n(),1),_=4,v=[`#2A2A30`,`#A1A1B5`],y=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,b=`
precision highp float;

#define MAX_RIPPLES ${_}

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uShadow;
uniform vec3 uBody;
uniform vec3 uSheen;
uniform vec2 uAlong;
uniform float uScale;
uniform float uDepth;
uniform float uWarp;
uniform float uDetail;
uniform float uGloss;
uniform float uHighlight;
uniform float uSheenStrength;
uniform vec3 uLight;
uniform float uSeed;
uniform vec3 uSwell;
uniform float uSwellRadius;
uniform vec4 uRipple[MAX_RIPPLES];

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}

float gradientNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float surface(vec2 p) {
  float t = uTime;
  vec2 across = vec2(uAlong.y, -uAlong.x);
  vec2 q = vec2(dot(p, across), dot(p, uAlong)) * uScale + uSeed * vec2(3.7, 1.9);
  vec2 bend = vec2(
    gradientNoise(q * vec2(0.45, 0.28) + vec2(0.0, t * 0.05)),
    gradientNoise(q * vec2(0.45, 0.28) + vec2(5.2, -t * 0.04))
  );
  q += bend * uWarp * 1.6;
  float h = sin(q.x * 2.4 + sin(q.y * 0.7 + t * 0.21) * 1.1 + t * 0.35) * 0.6;
  h += sin(q.x * 3.9 - q.y * 0.9 + t * 0.27 + 1.7) * 0.3;
  h += sin(q.x * 6.7 + q.y * 1.6 - t * 0.43 + 4.1) * 0.12 * uDetail;
  h += gradientNoise(q * vec2(1.2, 0.6) + vec2(t * 0.06, 0.0)) * 0.35 * uDetail;
  h *= uDepth;

  vec2 m = p - uSwell.xy;
  h += uSwell.z * exp(-dot(m, m) / max(uSwellRadius * uSwellRadius, 1e-4));

  for (int k = 0; k < MAX_RIPPLES; k++) {
    vec4 ripple = uRipple[k];
    if (ripple.w <= 0.001) continue;
    float r = length(p - ripple.xy);
    float offset = r - ripple.z;
    float band = exp(-offset * offset / 0.0035);
    h += sin(offset * 42.0) * band * ripple.w * 0.12;
  }
  return h;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  float e = 1.5 / max(uResolution.y, 1.0);
  float h0 = surface(p);
  float hx = surface(p + vec2(e, 0.0));
  float hy = surface(p + vec2(0.0, e));
  vec2 slope = vec2(hx - h0, hy - h0) / e;
  vec3 normal = normalize(vec3(-slope * 0.32, 1.0));

  vec3 view = vec3(0.0, 0.0, 1.0);
  vec3 halfway = normalize(uLight + view);
  float facing = max(dot(normal, uLight), 0.0);
  float spec = pow(max(dot(normal, halfway), 0.0), uGloss);
  float rim = pow(1.0 - max(dot(normal, view), 0.0), 2.2);

  float t = uTime;
  vec2 drift = p * 0.9 + vec2(t * 0.03, -t * 0.02) + uSeed * 2.3;
  float tint = smoothstep(-0.25, 0.45, gradientNoise(drift) + 0.35 * gradientNoise(drift * 2.1 + 3.3));

  float valley = smoothstep(-1.1, 0.9, h0 / max(uDepth, 0.05));
  float light = pow(facing, 1.6) * mix(0.45, 1.0, valley);
  vec3 body = mix(uBody, mix(uBody, uSheen, 0.3), tint * 0.5);
  vec3 color = mix(uShadow, body, light);
  vec3 lift = uSheen * rim * uSheenStrength * 0.6 * light;
  color = 1.0 - (1.0 - color) * (1.0 - clamp(lift, 0.0, 1.0));

  vec3 glint = mix(uSheen, vec3(1.0), 0.75);
  float shine = clamp(spec * uHighlight, 0.0, 1.0);
  color = 1.0 - (1.0 - color) * (1.0 - glint * shine);

  gl_FragColor = linearToOutputTexel(vec4(max(color, 0.0), 1.0));
  float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  gl_FragColor.rgb += (dither - 0.5) / 255.0;
}
`,x=(e,t,n)=>Math.min(n,Math.max(t,e)),S=e=>e*Math.PI/180,C=(e,t,n)=>{let r=t.trim();try{e.set(/^#[0-9a-f]{8}$/i.test(r)?r.slice(0,7):r)}catch{e.set(n)}return e},w=e=>{let t=window.matchMedia(`(min-resolution: 2dppx)`);return t.addEventListener(`change`,e),window.addEventListener(`resize`,e),()=>{t.removeEventListener(`change`,e),window.removeEventListener(`resize`,e)}},T=()=>typeof window>`u`?1:window.devicePixelRatio||1,E=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},D=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,O=()=>({uResolution:{value:new l(1,1)},uTime:{value:0},uShadow:{value:new c},uBody:{value:new c},uSheen:{value:new c},uAlong:{value:new l(0,1)},uScale:{value:2.4},uDepth:{value:1},uWarp:{value:1},uDetail:{value:1},uGloss:{value:90},uHighlight:{value:1},uSheenStrength:{value:.5},uLight:{value:new o(0,.5,.86)},uSeed:{value:0},uSwell:{value:new o(0,0,0)},uSwellRadius:{value:.22},uRipple:{value:Array.from({length:_},()=>new s)}}),k=({settings:e,pointerRef:t,wakeRef:n})=>{let{size:a,invalidate:o}=i(),s=(0,g.useRef)(null),c=(0,g.useRef)({time:6,x:0,y:0,vx:0,vy:0,lift:0,seeded:!1,presses:0,ripples:Array.from({length:_},()=>({x:0,y:0,age:99})),next:0}),l=(0,g.useMemo)(()=>O(),[]),[u,d]=e.colors,{backgroundColor:f}=e;return(0,g.useEffect)(()=>(n.current=o,()=>{n.current=null}),[o,n]),(0,g.useEffect)(()=>{let e=s.current;if(!e)return;let t=e.uniforms;C(t.uBody.value,u??v[0],v[0]),C(t.uSheen.value,d??u??v[1],v[1]),C(t.uShadow.value,f,`#0a0a0a`),o()},[u,d,f,o]),(0,g.useEffect)(()=>{o()},[e,a,o]),r((n,r)=>{let i=s.current;if(!i)return;let l=i.uniforms,u=c.current,d=e,f=t.current,p=Math.min(Math.max(r,0),.05),m=!d.paused&&!d.reduced&&d.speed>0;m&&(u.time+=p*x(d.speed,0,4)*x(d.flow,0,4));let h=a.width/Math.max(a.height,1),g=d.interactive&&!d.reduced&&f.inside,v=(f.x-.5)*h,y=f.y-.5;g&&!u.seeded&&(u.x=v,u.y=y,u.seeded=!0);let b=2*Math.sqrt(38)*.9;u.vx+=((v-u.x)*38-u.vx*b)*p,u.vy+=((y-u.y)*38-u.vy*b)*p,u.x+=u.vx*p,u.y+=u.vy*p;let C=+!!g;if(u.lift+=(C-u.lift)*(1-Math.exp(-p*(C>u.lift?3.2:1.8))),!g&&u.lift<.002&&(u.seeded=!1),f.presses!==u.presses){let e=Math.min(f.presses-u.presses,_);if(u.presses=f.presses,d.clickRipples&&!d.reduced)for(let t=0;t<e;t++){let e=u.ripples[u.next];e.x=(f.pressX-.5)*h,e.y=f.pressY-.5,e.age=0,u.next=(u.next+1)%_}}let w=!1;for(let e=0;e<_;e++){let t=u.ripples[e];t.age<4&&(t.age+=p);let n=t.age<4?Math.exp(-t.age*1.1):0;n>.002&&(w=!0),l.uRipple.value[e].set(t.x,t.y,t.age*.45,n)}let T=S(d.angle);l.uAlong.value.set(Math.sin(T),Math.cos(T));let E=S(d.lightAngle);l.uLight.value.set(Math.sin(E)*.62,Math.cos(E)*.62,.78).normalize(),l.uResolution.value.set(a.width*n.viewport.dpr,a.height*n.viewport.dpr),l.uTime.value=u.time,l.uScale.value=2.4*x(d.scale,.2,5),l.uDepth.value=x(d.depth,0,3),l.uWarp.value=x(d.warp,0,3),l.uDetail.value=x(d.detail,0,2),l.uGloss.value=10+x(d.gloss,0,1)*250,l.uHighlight.value=x(d.highlight,0,3),l.uSheenStrength.value=x(d.sheen,0,2),l.uSeed.value=d.seed,l.uSwell.value.set(u.x,u.y,u.lift*x(d.swell,0,3)*.45),l.uSwellRadius.value=x(d.swellRadius,.03,1);let D=w||u.lift>.002&&u.lift<.998||Math.abs(u.vx)+Math.abs(u.vy)>5e-4;!m&&(D||g)&&o()}),(0,h.jsxs)(`mesh`,{frustumCulled:!1,children:[(0,h.jsx)(`planeGeometry`,{args:[1,1]}),(0,h.jsx)(`shaderMaterial`,{ref:s,vertexShader:y,fragmentShader:b,uniforms:l,depthTest:!1,depthWrite:!1})]})},A=({colors:e=v,backgroundColor:t=`#050505`,angle:n=-20,scale:r=1,depth:i=1,warp:o=1,detail:s=1,gloss:c=.4,highlight:l=1,sheen:d=.5,lightAngle:f=10,flow:p=1,speed:m=1,interactive:_=!0,swell:y=1,swellRadius:b=.22,clickRipples:x=!0,seed:S=0,paused:C=!1,dpr:O=1.5,className:A,style:j,children:M})=>{let N=(0,g.useRef)(null),P=(0,g.useRef)({x:.5,y:.5,inside:!1,presses:0,pressX:.5,pressY:.5}),F=(0,g.useRef)(null),[I,L]=(0,g.useState)(!0),R=(0,g.useSyncExternalStore)(E,D,()=>!1),z=(0,g.useSyncExternalStore)(w,T,()=>1),B=Math.min(z,Math.max(O,.5)),V=!C&&!R&&m>0,H={colors:e,backgroundColor:t,angle:n,scale:r,depth:i,warp:o,detail:s,gloss:c,highlight:l,sheen:d,lightAngle:f,flow:p,speed:m,interactive:_,swell:y,swellRadius:b,clickRipples:x,seed:S,paused:C,reduced:R};return(0,g.useEffect)(()=>{let e=N.current;if(!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(([e])=>L(e.isIntersecting),{rootMargin:`80px`});return t.observe(e),()=>t.disconnect()},[]),(0,g.useEffect)(()=>{let e=N.current;if(!e)return;let t=t=>{let n=e.getBoundingClientRect(),r=P.current;r.x=(t.clientX-n.left)/Math.max(n.width,1),r.y=1-(t.clientY-n.top)/Math.max(n.height,1),r.inside=!0},n=e=>{t(e),F.current?.()},r=e=>{t(e);let n=P.current;n.pressX=n.x,n.pressY=n.y,n.presses+=1,F.current?.()},i=e=>{(e.type!==`pointerup`||e.pointerType!==`mouse`)&&(P.current.inside=!1,F.current?.())};return e.addEventListener(`pointermove`,n,{passive:!0}),e.addEventListener(`pointerdown`,r,{passive:!0}),e.addEventListener(`pointerleave`,i,{passive:!0}),e.addEventListener(`pointercancel`,i,{passive:!0}),e.addEventListener(`pointerup`,i,{passive:!0}),()=>{e.removeEventListener(`pointermove`,n),e.removeEventListener(`pointerdown`,r),e.removeEventListener(`pointerleave`,i),e.removeEventListener(`pointercancel`,i),e.removeEventListener(`pointerup`,i)}},[]),(0,h.jsxs)(`div`,{ref:N,className:u(`relative isolate overflow-hidden`,A),style:{backgroundColor:t,...j},children:[(0,h.jsx)(`div`,{className:`absolute inset-0`,"aria-hidden":`true`,children:(0,h.jsx)(a,{orthographic:!0,dpr:B,frameloop:I&&V?`always`:`demand`,gl:{antialias:!1,alpha:!1,powerPreference:`high-performance`},style:{pointerEvents:`none`},children:(0,h.jsx)(k,{settings:H,pointerRef:P,wakeRef:F})})}),M?(0,h.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:M}):null]})},j={navy:.7},M=`linear-gradient(to right, rgba(0,0,0,.35) 0, #000 55%)`;function N({tone:e=`navy`,intensity:t=`quiet`,interactive:n=!1,className:r,style:i}){let a=m(),o=f(t);return(0,h.jsx)(d,{id:`satin-ridges`,tone:e,rt:a,className:r,style:i,mask:M,opacity:p(j,e,t),children:(0,h.jsx)(A,{colors:[`#000000`,`#1a4f86`],backgroundColor:`#000000`,scale:.9,depth:.9,detail:.25,warp:.6,gloss:.15,highlight:.25,sheen:.6,flow:.5,speed:o.speed*.6,interactive:n,clickRipples:!1,paused:!a.running,dpr:a.dpr,style:{position:`absolute`,inset:0}})})}export{j as MAX,N as default};