import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./jsx-runtime.DLXsw1_I.js";import{n}from"./react-dom.B8f1kk6f.js";import{B as r,C as i,F as a,H as o,O as s,P as c,R as l,T as u,V as d,_ as f,b as p,f as m,g as h,k as g,l as _,t as ee,v,z as y}from"./three.module.B-V4IF3s.js";import{t as b}from"./utils.BjB4llfu.js";import{a as x,i as S,r as C,t as w}from"./useBackdropRuntime.CgvpM7a5.js";var T=t(),E=e(n(),1),te=192,ne=96,D=Math.PI*2,O=(e,t,n)=>Math.min(n,Math.max(t,e)),re=e=>{let t=O(e,0,1);return t*t*t*(t*(t*6-15)+10)},k=e=>{let t=(e+Math.PI)%D;return t<0&&(t+=D),t-Math.PI},ie=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},A=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,j=new _,M=e=>{let t=e.trim().toLowerCase();if(!t||t===`transparent`||t===`none`||t===`auto`)return null;try{j.setStyle(t,``)}catch{return null}return[j.r,j.g,j.b]},N=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,ae=e=>{let t=Math.floor(Math.abs(e))%0x7ffffffe+1;return()=>(t=t*16807%0x7fffffff,(t-1)/0x7ffffffe)},P={ficus:[{offset:0,length:.95,segments:6,curl:.16,droop:.05,depth:.12,spread:0},{offset:-.44,length:.74,segments:5,curl:-.1,droop:.06,depth:.55,spread:-.12},{offset:.42,length:.66,segments:5,curl:.2,droop:.04,depth:.95,spread:.1},{offset:.88,length:.52,segments:4,curl:-.14,droop:.07,depth:.35,spread:.2}],olive:[{offset:.02,length:1.15,segments:10,curl:.1,droop:.035,depth:.18,spread:0},{offset:-.36,length:.92,segments:8,curl:-.07,droop:.04,depth:.6,spread:-.1},{offset:.4,length:.86,segments:8,curl:.14,droop:.03,depth:1,spread:.12}],palm:[{offset:.04,length:1.28,segments:14,curl:.02,droop:.05,depth:.14,spread:0},{offset:-.5,length:1.05,segments:12,curl:-.02,droop:.06,depth:.6,spread:-.08},{offset:.56,length:1,segments:12,curl:.03,droop:.065,depth:.95,spread:.1}],fern:[{offset:0,length:1.1,segments:18,curl:.22,droop:.06,depth:.15,spread:0},{offset:-.42,length:.88,segments:15,curl:.12,droop:.07,depth:.55,spread:-.1},{offset:.45,length:.82,segments:14,curl:.3,droop:.06,depth:.95,spread:.12},{offset:.9,length:.62,segments:11,curl:.18,droop:.08,depth:.4,spread:.2}]},oe={"top-right":{x:1,y:1,angle:-2.42},"top-left":{x:-1,y:1,angle:-.72},right:{x:1,y:.18,angle:Math.PI-.18},left:{x:-1,y:.18,angle:.18},"bottom-right":{x:1,y:-1,angle:2.42},"bottom-left":{x:-1,y:-1,angle:.72}},se=(e,t,n,r,i,a)=>{let o=ae(a*7919+e.length*131+t.length*17),s=oe[t]??oe[`top-right`],c=s.x<0?-1:1,l=s.y<0?-1:1,u=O(.5+.5*i,.25,1),d=.82+.18*O(i,.3,1.6),f=s.x*(n/2+.05),p=s.y===1||s.y===-1?s.y*.56:s.y;return(P[e]??P.ficus).map((t,n)=>{let i=s.angle+Math.PI/2,a=t.spread*r,m={base:[f+Math.cos(i)*a*.6,p+Math.sin(i)*a*.6*(Math.abs(s.y)<1?1:.4)],angle:s.angle+t.offset*c*l,length:t.length*r*(.92+o()*.16),segments:t.segments,curl:t.curl*c*l,droop:t.droop,depth:t.depth,phase:o()*D+n,thickness:e===`palm`?.0036:e===`fern`?.0028:.0042,leaves:[],bend:0,velocity:0,kick:0,kickAt:0},h=t.segments;for(let t=1;t<=h;t++){let n=t/h,i=t===h?[0]:[-1,1];for(let a of i)if(!(a!==0&&o()>u)){if(e===`ficus`){if(a!==0&&(t+ +(a>0))%2==0&&o()<.35)continue;m.leaves.push({at:t,side:a,length:(.13+o()*.08)*r*d*(a===0?1.12:1),width:.4+o()*.14,tilt:a===0?0:.62+o()*.45,droop:.22,flutter:o()*D,rate:1.1+o()*1.1,kind:0})}else if(e===`olive`)m.leaves.push({at:t,side:a,length:(.095+o()*.05)*r*d,width:.15+o()*.06,tilt:a===0?0:.42+o()*.32,droop:.12,flutter:o()*D,rate:1.6+o()*1.4,kind:0});else if(e===`fern`){let e=Math.sin(Math.PI*O(n*.9+.08,0,1))**.85*(1-.35*n);m.leaves.push({at:t,side:a,length:(.03+.11*e)*r*d*(.92+o()*.16),width:.3+o()*.08,tilt:a===0?0:1.05+o()*.12,droop:.18,flutter:o()*D,rate:1.6+o()*1.4,kind:0})}else{let e=Math.sin(Math.PI*O(n*.94+.04,0,1))**.7;m.leaves.push({at:t,side:a,length:(.06+.2*e)*r*d*(.92+o()*.16),width:.11+o()*.04,tilt:a===0?0:.92+o()*.18,droop:.38,flutter:o()*D,rate:1.8+o()*1.6,kind:0})}}}return m})},ce=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,le=`
attribute vec4 iLeaf;
attribute vec4 iShape;
uniform vec2 uHalf;
varying vec2 vLocal;
varying vec4 vShape;
varying float vLength;
void main() {
  float r = iLeaf.w * 0.5;
  float halfWidth = r * iShape.x;
  vec2 extent = vec2(r, halfWidth) + iShape.y * 2.4 + 0.003;
  vec2 local = position.xy * extent;
  float c = cos(iLeaf.z);
  float s = sin(iLeaf.z);
  vec2 world = iLeaf.xy + vec2(c * local.x - s * local.y, s * local.x + c * local.y);
  gl_Position = vec4(world / uHalf, 0.0, 1.0);
  vLocal = local;
  vShape = iShape;
  vLength = iLeaf.w;
}
`,ue=`
varying vec2 vLocal;
varying vec4 vShape;
varying float vLength;

float sdLeaf(vec2 p, float len, float ratio) {
  float r = len * 0.5;
  float w = max(r * ratio, 1e-4);
  float R = (r * r + w * w) / (2.0 * w);
  float d = R - w;
  vec2 q = abs(p);
  return max(length(vec2(q.x, q.y + d)) - R, q.x - r);
}

void main() {
  float sd = sdLeaf(vLocal, vLength, vShape.x);
  float occ = 1.0 - smoothstep(-vShape.y, vShape.y, sd);
  gl_FragColor = vec4(occ * vShape.z);
}
`,de=`
attribute vec4 iStem;
attribute vec4 iStemShape;
uniform vec2 uHalf;
varying vec2 vWorld;
varying vec4 vSegment;
varying vec4 vShape;
void main() {
  vec2 a = iStem.xy;
  vec2 b = iStem.zw;
  vec2 axis = b - a;
  float len = max(length(axis), 1e-5);
  vec2 dir = axis / len;
  vec2 perp = vec2(-dir.y, dir.x);
  float pad = iStemShape.x + iStemShape.y * 2.4 + 0.003;
  vec2 center = (a + b) * 0.5;
  vec2 world = center + dir * position.x * (len * 0.5 + pad) + perp * position.y * pad;
  gl_Position = vec4(world / uHalf, 0.0, 1.0);
  vWorld = world;
  vSegment = iStem;
  vShape = iStemShape;
}
`,fe=`
varying vec2 vWorld;
varying vec4 vSegment;
varying vec4 vShape;
void main() {
  vec2 pa = vWorld - vSegment.xy;
  vec2 ba = vSegment.zw - vSegment.xy;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
  float sd = length(pa - ba * h) - vShape.x;
  float occ = 1.0 - smoothstep(-vShape.y, vShape.y, sd);
  gl_FragColor = vec4(occ * vShape.z);
}
`,pe=`
uniform vec2 uHalf;
uniform vec4 uWindow;
uniform float uWindowAngle;
uniform float uWindowOn;

float windowMask(vec2 p, out float falloff) {
  falloff = 1.0;
  if (uWindowOn < 0.5) return 1.0;
  vec2 d = p - uWindow.xy;
  if (uWindowOn > 1.5) {
    vec2 e = d / vec2(uWindow.z * 1.35, uWindow.z);
    float r = length(e);
    falloff = mix(0.55, 1.0, 1.0 - smoothstep(0.0, 1.0, r));
    return 1.0 - smoothstep(0.35, 1.0, r);
  }
  float c = cos(uWindowAngle);
  float s = sin(uWindowAngle);
  vec2 r = vec2(c * d.x + s * d.y, -s * d.x + c * d.y);
  float size = uWindow.z;
  float soft = uWindow.w;
  float halfLen = size * 1.3;
  float persp = 1.0 + 0.3 * clamp(r.x / halfLen, -1.0, 1.0);
  float y = r.y / persp;
  float halfW = size * 0.5;
  float across = smoothstep(-halfW - soft, -halfW + soft, y) * (1.0 - smoothstep(halfW - soft, halfW + soft, y));
  float along = smoothstep(-halfLen - soft * 2.0, -halfLen + soft * 2.0, r.x) * (1.0 - smoothstep(halfLen - soft * 2.0, halfLen + soft * 2.0, r.x));
  float bar = size * 0.016;
  float mullion = 1.0 - (1.0 - smoothstep(bar, bar + soft * 0.8, abs(y))) * 0.94;
  float transom = 1.0 - (1.0 - smoothstep(bar, bar + soft * 0.8, abs(r.x + halfLen * 0.28))) * 0.9;
  falloff = mix(0.5, 1.0, 1.0 - smoothstep(-halfLen, halfLen, r.x)) * mix(0.8, 1.0, 1.0 - smoothstep(0.0, halfW, abs(y)));
  return across * along * mullion * transom;
}
`,me=`
uniform sampler2D uMask;
uniform vec3 uBackground;
uniform vec3 uShadowTint;
uniform float uSun;
uniform float uStrength;
uniform float uGrain;
uniform float uTime;
varying vec2 vUv;
${pe}
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec2 p = (vUv * 2.0 - 1.0) * uHalf;
  float shade = texture2D(uMask, vUv).r;
  float falloff;
  float win = windowMask(p, falloff);
  float lit = win * (1.0 - shade);
  float amount = clamp((1.0 - lit) * uSun * uStrength, 0.0, 1.0);
  vec3 color = uBackground * (1.0 - amount * (1.0 - uShadowTint));
  float n = hash(gl_FragCoord.xy + fract(uTime * 17.0) * 911.0) - 0.5;
  float mask = smoothstep(0.0, 0.05, amount);
  color += n * uGrain * 0.09 * mask;
  color += (hash(gl_FragCoord.xy * 1.7) - 0.5) / 255.0 * mask;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`,he=`
uniform sampler2D uMask;
uniform vec3 uLightColor;
uniform vec3 uShadowColor;
uniform float uSun;
uniform float uIntensity;
varying vec2 vUv;
${pe}
void main() {
  vec2 p = (vUv * 2.0 - 1.0) * uHalf;
  float shade = texture2D(uMask, vUv).r;
  float falloff;
  float win = windowMask(p, falloff);
  vec3 light = uLightColor * (1.0 - shade) + uShadowColor * shade * 0.08;
  vec3 emission = light * win * falloff * uSun * uIntensity;
  gl_FragColor = vec4(emission, 1.0);
}
`,ge=`
uniform sampler2D uSource;
uniform vec2 uTexel;
varying vec2 vUv;
vec3 tap(vec2 d) { return texture2D(uSource, vUv + d * uTexel).rgb; }
void main() {
  vec3 a = tap(vec2(-2.0, 2.0));
  vec3 b = tap(vec2(0.0, 2.0));
  vec3 c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0));
  vec3 e = tap(vec2(0.0, 0.0));
  vec3 f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0));
  vec3 h = tap(vec2(0.0, -2.0));
  vec3 i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0));
  vec3 k = tap(vec2(1.0, 1.0));
  vec3 l = tap(vec2(-1.0, -1.0));
  vec3 m = tap(vec2(1.0, -1.0));
  vec3 color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(color, 1.0);
}
`,_e=`
uniform sampler2D uSource;
uniform vec2 uTexel;
varying vec2 vUv;
vec3 tap(vec2 d) { return texture2D(uSource, vUv + d * uTexel).rgb; }
void main() {
  vec3 color = tap(vec2(0.0)) * 4.0
    + (tap(vec2(-1.0, 0.0)) + tap(vec2(1.0, 0.0)) + tap(vec2(0.0, -1.0)) + tap(vec2(0.0, 1.0))) * 2.0
    + tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0));
  gl_FragColor = vec4(color / 16.0, 1.0);
}
`,ve=`
uniform sampler2D uEmission;
uniform sampler2D uBloom;
uniform vec3 uBackground;
uniform vec2 uResolution;
uniform float uBloomStrength;
uniform float uGrain;
uniform float uTime;
varying vec2 vUv;
vec3 neutral(vec3 color) {
  const float start = 0.76;
  const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < start) return color;
  const float d = 1.0 - start;
  float next = 1.0 - d * d / (peak + d - start);
  color *= next / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - next) + 1.0);
  return mix(color, vec3(next), g);
}
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec2 c = vUv - 0.5;
  vec2 shift = c * 1.4 / uResolution.y;
  vec3 emission;
  emission.r = texture2D(uEmission, vUv + shift).r;
  emission.g = texture2D(uEmission, vUv).g;
  emission.b = texture2D(uEmission, vUv - shift).b;
  emission += texture2D(uBloom, vUv).rgb * uBloomStrength;
  vec3 light = neutral(max(emission, 0.0));
  light = pow(light, vec3(1.0 / 2.2));
  vec3 color = 1.0 - (1.0 - uBackground) * (1.0 - light);
  float l = max(light.r, max(light.g, light.b));
  float mask = smoothstep(0.0, 0.04, l);
  float n = hash(gl_FragCoord.xy + fract(uTime * 17.0) * 911.0) - 0.5;
  color += n * uGrain * 0.1 * mask;
  color += (hash(gl_FragCoord.xy * 1.7) - 0.5) / 255.0 * mask;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`,F=(e,t,n)=>{let _=e.ownerDocument,b=_.defaultView??window,x=_.createElement(`canvas`);x.setAttribute(`aria-hidden`,`true`),x.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block`;let S;try{S=new ee({canvas:x,alpha:!1,antialias:!1,powerPreference:`high-performance`})}catch{return null}t.appendChild(x),S.autoClear=!1;let C=new u(-1,1,1,-1,-1,1),w=new s(2,2),T=new c,E=new i(w);E.frustumCulled=!1,T.add(E);let ie=new y(1,.5),A=new v;A.index=w.index,A.setAttribute(`position`,w.getAttribute(`position`));let j=new Float32Array(768),ae=new Float32Array(768),P=new f(j,4),pe=new f(ae,4);P.setUsage(m),pe.setUsage(m),A.setAttribute(`iLeaf`,P),A.setAttribute(`iShape`,pe),A.instanceCount=0;let F=new v;F.index=w.index,F.setAttribute(`position`,w.getAttribute(`position`));let ye=new Float32Array(384),be=new Float32Array(384),xe=new f(ye,4),Se=new f(be,4);xe.setUsage(m),Se.setUsage(m),F.setAttribute(`iStem`,xe),F.setAttribute(`iStemShape`,Se),F.instanceCount=0;let Ce={transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201,depthTest:!1,depthWrite:!1},we=new a({uniforms:{uHalf:{value:ie}},vertexShader:le,fragmentShader:ue,...Ce}),Te=new a({uniforms:{uHalf:{value:ie}},vertexShader:de,fragmentShader:fe,...Ce}),Ee=new c,De=new i(A,we),Oe=new i(F,Te);De.frustumCulled=!1,Oe.frustumCulled=!1,Ee.add(Oe),Ee.add(De);let ke={uHalf:{value:ie},uWindow:{value:new d(0,0,.6,.03)},uWindowAngle:{value:0},uWindowOn:{value:0}},Ae=new r(1,1,1),je=new r(.8,.78,.88),Me=new r(.6,.5,1.2),Ne=new r(.2,.15,.45),Pe=e=>new o(1,1,{type:e?h:l,format:g,depthBuffer:!1,stencilBuffer:!1,minFilter:p,magFilter:p,generateMipmaps:!1}),Fe=Pe(!1),I=Pe(!0),L=Array.from({length:5},()=>Pe(!0)),R=new a({uniforms:{...ke,uMask:{value:Fe.texture},uBackground:{value:Ae},uShadowTint:{value:je},uSun:{value:1},uStrength:{value:1},uGrain:{value:0},uTime:{value:0}},vertexShader:ce,fragmentShader:me,depthTest:!1,depthWrite:!1}),Ie=new a({uniforms:{...ke,uMask:{value:Fe.texture},uLightColor:{value:Me},uShadowColor:{value:Ne},uSun:{value:1},uIntensity:{value:1}},vertexShader:ce,fragmentShader:he,depthTest:!1,depthWrite:!1}),Le=new a({uniforms:{uSource:{value:null},uTexel:{value:new y}},vertexShader:ce,fragmentShader:ge,depthTest:!1,depthWrite:!1}),Re=new a({uniforms:{uSource:{value:null},uTexel:{value:new y}},vertexShader:ce,fragmentShader:_e,blending:2,transparent:!0,depthTest:!1,depthWrite:!1}),z=new a({uniforms:{uEmission:{value:I.texture},uBloom:{value:L[0].texture},uBackground:{value:Ae},uResolution:{value:new y(1,1)},uBloomStrength:{value:.5},uGrain:{value:0},uTime:{value:0}},vertexShader:ce,fragmentShader:ve,depthTest:!1,depthWrite:!1}),B=0,V=0,ze=1,H=!1,U=[],Be=``,W={x:0,y:0},G=!0,K=[1,1,1],Ve=``,He=-10,Ue=0,q=0,J=0,Y={x:0,y:0},X=null,We=-1,Ge=!1,Z=0,Q=0,Ke=!1,qe=!1,Je=!1,Ye=()=>performance.now()/1e3,Xe=()=>{let t=n.current,r=Math.round(e.clientWidth),i=Math.round(e.clientHeight);if(r<2||i<2)return H=!1,!1;let a=Math.min(b.devicePixelRatio||1,Math.max(t.dpr,.5));if(H&&r===B&&i===V&&a===ze)return!1;H=!0,B=r,V=i,ze=a,S.setPixelRatio(ze),S.setSize(B,V,!1),Fe.setSize(B,V),I.setSize(B,V);let o=B,s=V;for(let e of L)o=Math.max(1,Math.round(o/2)),s=Math.max(1,Math.round(s/2)),e.setSize(o,s);return ie.set(B/V/2,.5),z.uniforms.uResolution.value.set(B,V),Be=``,!0},Ze=()=>{let t=e.parentElement;for(;t;){let e=b.getComputedStyle(t).backgroundColor.match(/rgba?\(([^)]+)\)/);if(e){let t=e[1].split(`,`).map(e=>Number.parseFloat(e));if(t.length<4||t[3]>.05)return[t[0]/255,t[1]/255,t[2]/255]}t=t.parentElement}let n=b.getComputedStyle(e).color.match(/rgba?\(([^)]+)\)/);if(n){let e=n[1].split(`,`).map(e=>Number.parseFloat(e));return e[0]+e[1]+e[2]>382?[.04,.04,.04]:[1,1,1]}return[1,1,1]},Qe=()=>{K=M(n.current.backgroundColor)??Ze()},$e=()=>{let e=n.current,t=[K.join(`,`),e.lightColor,e.shadowColor].join(`|`);if(t===Ve)return;Ve=t,G=.2126*K[0]+.7152*K[1]+.0722*K[2]>.5,Ae.set(K[0],K[1],K[2]);let r=M(e.shadowColor)??(G?[.71,.69,.82]:[.24,.18,.5]),i=M(e.lightColor)??(G?[1,.96,.9]:[.56,.49,1]);je.set(r[0],r[1],r[2]),Me.set(N(i[0]),N(i[1]),N(i[2])),Ne.set(N(r[0]),N(r[1]),N(r[2]))},et=()=>O(B/V/1.5,.48,1),tt=()=>{let e=n.current,t=B/V,r=[e.plant,e.placement,e.scale,e.density,e.seed,t.toFixed(3)].join(`|`);if(r===Be)return;Be=r,U=se(e.plant,e.placement,t,O(e.scale,.3,2.5)*et(),O(e.density,.2,1.6),Math.round(e.seed));let i=0;W.x=0,W.y=0;for(let e of U){let t=e.length;W.x+=(e.base[0]+Math.cos(e.angle)*e.length*.55)*t,W.y+=(e.base[1]+Math.sin(e.angle)*e.length*.55)*t,i+=t}i>0&&(W.x/=i,W.y/=i)},$=()=>{qe||Je||!Ke||Z||(Z=requestAnimationFrame(ct))},nt=(e=1)=>{if(n.current.reduced)return;let t=O(e,0,3),r=Ye();U.forEach((e,n)=>{e.kick=Math.min(e.kick+t*(.75+.2*Math.sin(n*2.3)),2.2),e.kickAt=r+.05+.09*n+e.depth*.08}),J=Math.min(J+.6*t,1.5),$()},rt=()=>{We=-1,Ge=!1,$()},it=(e,t)=>.55*Math.sin(.71*e+t)+.3*Math.sin(1.37*e+t*2.1)+.15*Math.sin(2.93*e+t*.7),at=(e,t,r)=>{let i=n.current,a=t?0:O(i.wind,0,2),o=O(i.softness,0,3),s=O(i.depth,0,1.5),c=.55+.45*Math.sin(q*.21)*Math.sin(q*.13+1.1),l=0,u=0;for(let n of U){let d=-Math.sin(n.angle),f=Math.cos(n.angle),p=Y.x*d+Y.y*f,m=a*it(q,n.phase)*c*.16+p*.3;n.kick>0&&Ye()>=n.kickAt&&!t&&(n.velocity+=n.kick*(n.angle>-Math.PI/2&&n.angle<Math.PI/2?1:-1)*.55,n.kick=0);let h=D/(1.5+n.depth*.9+n.length*.4);if(t)n.bend=0,n.velocity=0;else{let t=Math.max(1,Math.ceil(e*120)),r=e/t;for(let e=0;e<t;e++)n.velocity+=(h*h*(m-n.bend)-.6*h*n.velocity)*r,n.bend+=n.velocity*r}let g=n.depth*s,_=(.0016+.028*g*g+.004*g)*(.3+o*.7)*r,ee=O(.98-.36*g,.3,1),v=n.length/n.segments,y=n.base[0],b=n.base[1],x=n.angle,S=[[y,b,x]];for(let e=1;e<=n.segments;e++){let r=e/n.segments,o=r**1.4;x+=n.curl/n.segments*2,x+=k(-Math.PI/2-x)*n.droop*.5;let s=x+n.bend*o*.9+(t?0:.012*a*Math.sin(3.1*q+e+n.phase)),c=y+Math.cos(s)*v,l=b+Math.sin(s)*v;u<ne&&(ye.set([y,b,c,l],u*4),be.set([n.thickness*(1.25-r*.8)*O(i.scale,.3,2.5)*et(),_,ee,0],u*4),u++),y=c,b=l,S.push([y,b,s])}for(let e of n.leaves){if(l>=te)break;let n=S[Math.min(e.at,S.length-1)],r=t?0:Math.sin(q*e.rate+e.flutter)*(.05+.22*Math.abs(m)*6)*a,i=n[2]+(e.side===0?e.tilt+r*.6:e.side*(e.tilt+r));i+=k(-Math.PI/2-i)*e.droop*.35;let o=e.length*.55,s=n[0]+Math.cos(i)*o,c=n[1]+Math.sin(i)*o;j.set([s,c,i,e.length],l*4),ae.set([e.width,_,ee,e.kind],l*4),l++}}A.instanceCount=l,F.instanceCount=u,P.needsUpdate=!0,pe.needsUpdate=!0,xe.needsUpdate=!0,Se.needsUpdate=!0},ot=e=>{let t=n.current,r=t.window,i=r===`on`||r===`auto`&&!G;ke.uWindowOn.value=i?1:G?0:2;let a=oe[t.placement]??oe[`top-right`],o=B/V,s=O(t.windowSize,.2,2)*et()*(i?1:1.25),c=o*.5-s*.35;ke.uWindow.value.set(O(W.x*.68,-Math.max(c,0),Math.max(c,0)),O(W.y*.62,-.32,.32),s,(.018+.03*O(t.softness,0,3))*e),ke.uWindowAngle.value=O(t.windowAngle,-90,90)*Math.PI*a.x*(a.y<0?-1:1)/180},st=e=>{let t=n.current;if(S.setRenderTarget(Fe),S.setClearColor(0,0),S.clear(),S.render(Ee,C),G){R.uniforms.uSun.value=e,R.uniforms.uStrength.value=O(t.shadowStrength,0,1.5),R.uniforms.uGrain.value=O(t.grain,0,1),R.uniforms.uTime.value=Ue,E.material=R,S.setRenderTarget(null),S.render(T,C);return}Ie.uniforms.uSun.value=e,Ie.uniforms.uIntensity.value=O(t.intensity,0,4),E.material=Ie,S.setRenderTarget(I),S.render(T,C);let r=O(t.bloom,0,2);if(r>0){E.material=Le;let e=I;for(let t of L)Le.uniforms.uSource.value=e.texture,Le.uniforms.uTexel.value.set(1/e.width,1/e.height),S.setRenderTarget(t),S.render(T,C),e=t;E.material=Re;for(let e=L.length-1;e>0;e--){let t=L[e];Re.uniforms.uSource.value=t.texture,Re.uniforms.uTexel.value.set(1/t.width,1/t.height),S.setRenderTarget(L[e-1]),S.render(T,C)}}z.uniforms.uBloomStrength.value=r*.6,z.uniforms.uGrain.value=O(t.grain,0,1),z.uniforms.uTime.value=Ue,E.material=z,S.setRenderTarget(null),S.render(T,C)};function ct(e){if(Z=0,qe||Je||!H&&(Xe(),!H))return;let t=n.current,r=Q&&e-Q<100?Math.min(Math.max((e-Q)/1e3,0),.05):1/60;Q=e;let i=Ye(),a=t.reduced;Xe(),i-He>1.2&&(He=i,Qe()),$e(),tt();let o=!t.paused&&!a;o&&(Ue+=r,q+=r*O(t.windSpeed,0,4)*(1+.8*Math.min(Math.hypot(Y.x,Y.y),1.5)+J));let s=Math.exp(-r/1.3);Y.x*=s,Y.y*=s,J*=Math.exp(-r/1.6),J<.001&&(J=0),We<0&&(We=i,Ge=a||!t.intro);let c=1;Ge||(c=re((i-We)/2.4),c>=1&&(Ge=!0));let l=a?0:O(t.clouds,0,1),u=l>0?re((Math.sin(Ue*.037+1.3)*Math.sin(Ue*.023)-.25)/.45):0,d=c*(1-.6*l*u),f=(1+1.6*l*u)*(1+2.6*(1-c));at(r,a,f),ot(1+.8*l*u+1.5*(1-c)),st(d);let p=Math.abs(Y.x)+Math.abs(Y.y)>.001||J>0||U.some(e=>Math.abs(e.velocity)>1e-4||Math.abs(e.bend)>1e-4||e.kick>0);(o||!Ge||p)&&$()}let lt=t=>{let r=n.current;if(!r.breeze||r.reduced)return;let i=e.getBoundingClientRect(),a=t.clientX-i.left,o=t.clientY-i.top,s=performance.now();if(X){let e=Math.max((s-X.t)/1e3,1/240),t=1/Math.max(V,1),n=(a-X.x)*t/e,r=-(o-X.y)*t/e,i=O(e/.12,0,1)*.35;Y.x+=(O(n,-4,4)-Y.x)*i,Y.y+=(O(r,-4,4)-Y.y)*i;let c=Math.hypot(Y.x,Y.y);c>2&&(Y.x*=2/c,Y.y*=2/c)}X={x:a,y:o,t:s},$()},ut=()=>{X=null},dt=e=>{if(!n.current.breeze||!e.isPrimary||e.button>0)return;let t=e.target;t instanceof Element&&t.closest(`a,button,input,textarea,select,label,[role=button]`)||nt(.9)};e.addEventListener(`pointermove`,lt),e.addEventListener(`pointerleave`,ut),e.addEventListener(`pointerdown`,dt);let ft=new ResizeObserver(()=>{Xe()&&$()});ft.observe(e);let pt=typeof IntersectionObserver>`u`?null:new IntersectionObserver(([e])=>{Ke=e.isIntersecting,Ke?(Q=0,$()):(Z&&cancelAnimationFrame(Z),Z=0)},{rootMargin:`80px`});pt?pt.observe(e):Ke=!0;let mt=e=>{e.preventDefault(),Je=!0,Z&&cancelAnimationFrame(Z),Z=0},ht=()=>{Je=!1,Ve=``,$()};return x.addEventListener(`webglcontextlost`,mt),x.addEventListener(`webglcontextrestored`,ht),Xe(),Qe(),$e(),$(),{sync:()=>{Xe(),Qe(),$()},gust:nt,replay:rt,destroy:()=>{qe=!0,Z&&cancelAnimationFrame(Z),pt?.disconnect(),ft.disconnect(),e.removeEventListener(`pointermove`,lt),e.removeEventListener(`pointerleave`,ut),e.removeEventListener(`pointerdown`,dt),x.removeEventListener(`webglcontextlost`,mt),x.removeEventListener(`webglcontextrestored`,ht),Fe.dispose(),I.dispose(),L.forEach(e=>e.dispose()),[we,Te,R,Ie,Le,Re,z].forEach(e=>e.dispose()),A.dispose(),F.dispose(),w.dispose(),S.dispose(),S.getContext().isContextLost()||S.forceContextLoss(),x.remove()}}},ye=(0,E.forwardRef)(function({plant:e=`ficus`,placement:t=`top-right`,scale:n=1,density:r=1,depth:i=.7,softness:a=1,shadowStrength:o=1,lightColor:s=`auto`,shadowColor:c=`auto`,backgroundColor:l=`transparent`,window:u=`auto`,windowAngle:d=28,windowSize:f=.52,intensity:p=.9,bloom:m=.6,wind:h=.6,windSpeed:g=1,clouds:_=.25,breeze:ee=!0,grain:v=.25,seed:y=1,intro:x=!0,paused:S=!1,dpr:C=2,children:w,className:te,style:ne},D){let O=(0,E.useRef)(null),re=(0,E.useRef)(null),k=(0,E.useRef)(null),j={plant:e,placement:t,scale:n,density:r,depth:i,softness:a,shadowStrength:o,lightColor:s,shadowColor:c,backgroundColor:l,window:u,windowAngle:d,windowSize:f,intensity:p,bloom:m,wind:h,windSpeed:g,clouds:_,breeze:ee,grain:v,seed:y,intro:x,paused:S,dpr:C,reduced:(0,E.useSyncExternalStore)(ie,A,()=>!1)},M=(0,E.useRef)(j);(0,E.useEffect)(()=>{M.current=j,k.current?.sync()}),(0,E.useEffect)(()=>{let e=O.current,t=re.current;if(!e||!t)return;let n=F(e,t,M);return k.current=n,()=>{n?.destroy(),k.current=null}},[]),(0,E.useImperativeHandle)(D,()=>({gust:e=>k.current?.gust(e),replay:()=>k.current?.replay()}),[]);let N=l.trim().toLowerCase(),ae=N===`transparent`||N===``;return(0,T.jsxs)(`div`,{ref:O,className:b(`relative isolate h-full min-h-[320px] w-full overflow-hidden`,te),style:{backgroundColor:ae?void 0:l,...ne},children:[(0,T.jsx)(`div`,{ref:re,"aria-hidden":`true`,style:{position:`absolute`,inset:0,zIndex:0}}),w?(0,T.jsx)(`div`,{style:{position:`relative`,zIndex:1,height:`100%`},children:w}):null]})});ye.displayName=`DappledLight`;var be={paper:1},xe=`linear-gradient(to right, transparent 0, #000 35%, #000 100%)`;function Se({tone:e=`paper`,intensity:t=`quiet`,interactive:n=!1,className:r,style:i}){let a=w(),o=S(t);return(0,T.jsx)(x,{id:`dappled-light`,tone:e,rt:a,className:r,style:i,mask:xe,opacity:C(be,e,t),children:(0,T.jsx)(ye,{backgroundColor:`#ffffff`,lightColor:`#ffffff`,shadowColor:`#5b4d36`,shadowStrength:.32,intensity:.5,bloom:.35,grain:.06,clouds:0,wind:.5,windSpeed:o.speed*2,window:`off`,breeze:n,intro:!1,paused:!a.running,dpr:a.dpr,style:{position:`absolute`,inset:0}})})}export{be as MAX,Se as default};