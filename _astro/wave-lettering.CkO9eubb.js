import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{n as t}from"./react-dom.B8f1kk6f.js";import{B as n,C as r,E as i,F as a,M as o,N as s,P as c,_ as l,b as u,d,h as f,i as p,l as m,m as h,o as g,p as _,t as v,v as ee,w as y,x as b,z as te}from"./three.module.B-V4IF3s.js";import{t as ne}from"./utils.BjB4llfu.js";import{t as x}from"./jsx-runtime.DLXsw1_I.js";var S=e(t(),1),C=x(),w=64,T=160,E=10,D=1/240,O=72,k=28,A=.98,j=.32,M=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},N=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,P=(e,t,n)=>Math.min(n,Math.max(t,e)),re=e=>typeof Intl>`u`||Intl.Segmenter===void 0?Array.from(e):Array.from(new Intl.Segmenter(void 0,{granularity:`grapheme`}).segment(e),e=>e.segment),F=null,ie=(e,t)=>{if(F||=document.createElement(`canvas`).getContext(`2d`),!F)return t;F.fillStyle=`#010203`,F.fillStyle=e;let n=String(F.fillStyle);if(n===`#010203`&&e.trim().toLowerCase()!==`#010203`)return t;if(n.startsWith(`#`)){let e=n.slice(1);return[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255]}let r=n.match(/[\d.]+/g);return!r||r.length<3?t:[Number(r[0])/255,Number(r[1])/255,Number(r[2])/255]},I=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,L=([e,t,n])=>{let r=I(e),i=I(t),a=I(n),o=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),s=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*c,1.9779984951*o-2.428592205*s+.4505937099*c,.0259040371*o+.7827717662*s-.808675766*c]},R=`
uniform float uTime;
uniform float uAmp;
uniform float uK;
uniform float uSharp;
uniform vec2 uDir;
uniform float uEnvelope;
uniform float uHalf;
uniform sampler2D uStrings;
uniform float uRowZ[${w}];
uniform float uRowHalf[${w}];

float crest(float p) {
  float s = 0.5 + 0.5 * sin(p);
  return pow(s, uSharp) * 2.0 - 1.0;
}

float swellAt(vec2 q) {
  vec2 d2 = vec2(uDir.x * 0.8 - uDir.y * 0.6, uDir.x * 0.6 + uDir.y * 0.8);
  vec2 d3 = vec2(uDir.x * 0.9 + uDir.y * 0.44, -uDir.x * 0.44 + uDir.y * 0.9);
  vec2 d4 = vec2(uDir.y, -uDir.x);
  float w = sqrt(uK * 9.8) * 0.42;
  float t = uTime;
  float h = crest(dot(q, uDir) * uK - t * w) * 0.56;
  h += crest(dot(q, d2) * uK * 1.71 + 1.3 - t * w * 1.31) * 0.27;
  h += sin(dot(q, d3) * uK * 2.93 + 2.1 - t * w * 1.71) * 0.13;
  float group = 0.7 + 0.3 * sin(dot(q, d4) * uK * 0.37 + t * 0.21) * sin(dot(q, uDir) * uK * 0.19 - t * 0.13 + 1.7);
  float env = mix(1.0, 0.16 + 1.3 * exp(-pow(q.x / (uHalf * 0.6), 2.0)), uEnvelope);
  return uAmp * h * group * env;
}

float stringAt(float x, int row) {
  float u = clamp((x / uRowHalf[row] * 0.5 + 0.5) * 159.0, 0.0, 159.0);
  float i = floor(u);
  float a = texelFetch(uStrings, ivec2(int(i), row), 0).r;
  float b = texelFetch(uStrings, ivec2(int(min(i + 1.0, 159.0)), row), 0).r;
  return mix(a, b, u - i);
}

float lineAt(float x, float z, int row) {
  return swellAt(vec2(x, z)) + stringAt(x, row);
}
`,ae=`
precision highp float;
${R}
in float aRow;
in float aX;
in float aBottom;

void main() {
  int row = int(aRow);
  float z = uRowZ[row];
  float h = lineAt(aX, z, row);
  vec3 p = vec3(aX, aBottom > 0.5 ? h - 60.0 : h, z);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,oe=`
precision highp float;
uniform vec3 uBackground;
out vec4 fragColor;

void main() {
  fragColor = vec4(uBackground, 1.0);
}
`,se=`
precision highp float;
${R}
in float aRow;
in float aX;
in vec4 aRect;
in float aWidth;
uniform float uRowLength[${w}];
uniform float uRowShift[${w}];
uniform float uRowCount;
uniform float uGlyph;
uniform float uLean;
uniform float uGap;
uniform float uFocus;
uniform float uDof;
uniform float uRange;
uniform float uPad;
out vec2 vUv;
out float vLift;
out float vNear;
out float vRing;
out float vBlur;

void main() {
  int row = int(aRow);
  float z = uRowZ[row];
  float span = uRowLength[row];
  float x = mod(aX + uRowShift[row] + span * 0.5, span) - span * 0.5;
  float swell = swellAt(vec2(x, z));
  float ring = stringAt(x, row);
  float h = swell + ring;
  float e = uGlyph * 0.45;
  float slope = (lineAt(x + e, z, row) - lineAt(x - e, z, row)) / (2.0 * e);
  vec4 view = modelViewMatrix * vec4(x, h, z, 1.0);
  vec2 corner = position.xy;
  vec2 local = vec2(corner.x * aWidth, mix(-${j} - uPad, ${A} + uPad, corner.y + 0.5) * uGlyph);
  float angle = atan(slope) * uLean;
  float c = cos(angle);
  float s = sin(angle);
  view.xy += vec2(c * local.x - s * local.y, s * local.x + c * local.y);
  view.z += uGlyph * 0.02;
  gl_Position = projectionMatrix * view;
  vUv = vec2(aRect.x + (corner.x + 0.5) * aRect.z, aRect.y + (0.5 - corner.y) * aRect.w);
  vLift = clamp(swell / max(uAmp, 1e-4) * 0.5 + 0.5, 0.0, 1.0);
  vNear = 1.0 - aRow / max(uRowCount - 1.0, 1.0);
  vRing = clamp(abs(ring) / max(uGap, 1e-4), 0.0, 1.0);
  float off = abs((1.0 - vNear) - uFocus);
  vBlur = uDof * smoothstep(uRange * 0.5, uRange * 0.5 + 0.42, off);
}
`,ce=`
precision highp float;
uniform sampler2D uAtlas;
uniform vec3 uLabHigh;
uniform vec3 uLabLow;
uniform float uInk;
uniform float uFog;
uniform vec2 uAtlasSize;
in vec2 vUv;
in float vLift;
in float vNear;
in float vRing;
in float vBlur;
out vec4 fragColor;

vec3 labToLinear(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return max(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0);
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}

void main() {
  float radius = vBlur * 26.0;
  float coverage;
  if (radius < 0.6) {
    coverage = texture(uAtlas, vUv).r;
  } else {
    float lod = log2(max(radius * 0.55, 1.0));
    vec2 step_ = radius * 0.62 / uAtlasSize;
    coverage = textureLod(uAtlas, vUv, lod).r * 0.28;
    coverage += textureLod(uAtlas, vUv + vec2(step_.x, 0.0), lod).r * 0.12;
    coverage += textureLod(uAtlas, vUv - vec2(step_.x, 0.0), lod).r * 0.12;
    coverage += textureLod(uAtlas, vUv + vec2(0.0, step_.y), lod).r * 0.12;
    coverage += textureLod(uAtlas, vUv - vec2(0.0, step_.y), lod).r * 0.12;
    coverage += textureLod(uAtlas, vUv + step_ * 0.7071, lod).r * 0.06;
    coverage += textureLod(uAtlas, vUv - step_ * 0.7071, lod).r * 0.06;
    coverage += textureLod(uAtlas, vUv + vec2(step_.x, -step_.y) * 0.7071, lod).r * 0.06;
    coverage += textureLod(uAtlas, vUv + vec2(-step_.x, step_.y) * 0.7071, lod).r * 0.06;
    coverage *= 1.0 + vBlur * 0.35;
  }
  if (coverage < 0.004) discard;
  float ring = smoothstep(0.02, 0.6, vRing);
  float t = clamp(0.2 + 0.5 * smoothstep(0.25, 0.95, vLift) + 0.42 * vNear * vNear, 0.0, 1.0);
  t = max(t, 0.55 + 0.45 * ring);
  vec3 lab = mix(uLabLow, uLabHigh, t);
  if (uInk < 0.5) lab = mix(lab, vec3(min(uLabHigh.x * 1.04 + 0.04, 0.99), uLabHigh.yz * 0.25), smoothstep(0.84, 1.0, t) * 0.55);
  vec3 color = encode(labToLinear(lab));
  float fog = exp(-(1.0 - vNear) * uFog * 2.4);
  float strength = (0.34 + 0.66 * smoothstep(0.0, 0.85, t)) * mix(fog, 1.0, ring * 0.6) * (1.0 - vBlur * 0.3);
  float alpha = coverage * clamp(strength, 0.0, 1.0);
  fragColor = vec4(color * alpha, alpha);
}
`,le=(e,t)=>{let n=Array.from(new Set(e.filter(e=>e.trim()))),r=document.createElement(`canvas`).getContext(`2d`),i=e=>r?(r.font=t,r.measureText(e).width):O*.5,a=n.map(i),o=2048,s=0,c=0,l=[];a.forEach(e=>{let t=Math.ceil(e)+56;s+t>o&&(s=0,c+=150),l.push({x:s,y:c,w:t}),s+=t});let d=Math.max(150,2**Math.ceil(Math.log2(c+150))),f=document.createElement(`canvas`);f.width=o,f.height=d;let p=f.getContext(`2d`),m=new Map;p&&(p.fillStyle=`#000`,p.fillRect(0,0,o,d),p.fillStyle=`#fff`,p.font=t,p.textBaseline=`alphabetic`,p.textAlign=`left`,n.forEach((e,t)=>{let n=l[t];p.fillText(e,n.x+k,n.y+k+O*A),m.set(e,{u:n.x/o,v:n.y/d,w:n.w/o,h:150/d,advance:a[t]/O,width:n.w/O})}));let h=i(` `)/O;m.set(` `,{u:0,v:0,w:0,h:0,advance:h,width:0});let _=new g(f);return _.flipY=!1,_.minFilter=b,_.magFilter=u,_.generateMipmaps=!0,_.anisotropy=4,_.colorSpace=``,_.needsUpdate=!0,{texture:_,glyphs:m,size:[o,d]}},z=(e,t)=>{let u=document.createElement(`canvas`);u.setAttribute(`aria-hidden`,`true`),u.style.position=`absolute`,u.style.inset=`0`,u.style.width=`100%`,u.style.height=`100%`,u.style.display=`block`,u.style.pointerEvents=`none`,e.prepend(u);let g;try{g=new v({canvas:u,alpha:!1,antialias:!0,powerPreference:`high-performance`})}catch{return u.remove(),null}if(!g.capabilities.isWebGL2)return g.dispose(),u.remove(),null;let b=new i(30,1,.1,400),ne=new c,x=new Float32Array(w),S=new Float32Array(w).fill(1),C=new Float32Array(w).fill(1),A=new Float32Array(w),j=new Float64Array(w),M=new Float32Array(10240),N=new Float32Array(10240),F=new d(M,T,w,o,h);F.minFilter=y,F.magFilter=y,F.needsUpdate=!0;let I={uTime:{value:0},uAmp:{value:.3},uK:{value:2},uSharp:{value:1.6},uDir:{value:new te(0,-1)},uEnvelope:{value:0},uHalf:{value:4},uStrings:{value:F},uRowZ:{value:x},uRowHalf:{value:S}},R=new a({glslVersion:f,vertexShader:ae,fragmentShader:oe,uniforms:{...I,uBackground:{value:new n}},depthTest:!0,depthWrite:!0}),z=new a({glslVersion:f,vertexShader:se,fragmentShader:ce,uniforms:{...I,uRowLength:{value:C},uRowShift:{value:A},uRowCount:{value:2},uGlyph:{value:.1},uLean:{value:.6},uGap:{value:.3},uFocus:{value:.3},uDof:{value:.6},uRange:{value:.12},uPad:{value:k/O},uAtlasSize:{value:new te(1,1)},uAtlas:{value:null},uLabHigh:{value:new n},uLabLow:{value:new n},uInk:{value:0},uFog:{value:.5}},transparent:!0,depthTest:!0,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205}),B=new p,ue=new ee,V=new r(B,R),de=new r(ue,z);V.frustumCulled=!1,de.frustumCulled=!1,V.renderOrder=0,de.renderOrder=1,ne.add(V),ne.add(de);let H=null,fe=``,pe=``,U=1,W=1,me=1,G=2,K=.1,he=4,ge=0,_e=0,q=0,ve=0,ye=0,J=!1,Y=!0,be=!1,X={x:0,y:0,inside:!1},Z={value:P(t.current.focusDepth,0,1),velocity:0},xe=[],Se=[],Ce=.09,we=new n,Te=()=>{let n=t.current,r=n.fontFamily||getComputedStyle(e).fontFamily;return`${P(n.fontWeight,100,900)} ${O}px ${r}`},Q={k:.3,aspect:1,depthNear:8},Ee=e=>{let n=P(t.current.tilt,4,85)*Math.PI/180;return b.position.y*Math.sin(n)+(b.position.z-e)*Math.cos(n)},De=()=>{let e=t.current,n=U/W,r=3+P(e.perspective,0,1)*57,i=Math.tan(r*Math.PI/360),a=P(e.tilt,4,85)*Math.PI/180,o=.92*Math.tan(a)/i,s=Math.min(1-2*P(e.horizon,.02,.9),o,.96),c=e=>(Math.sin(a)-e*i*Math.cos(a))/(Math.cos(a)+e*i*Math.sin(a)),l=c(-1.18),u=c(s),d=E*u/Math.max(l-u,1e-4),f=d*l;b.fov=r,b.aspect=n,b.position.set(0,f,d),b.lookAt(0,f-Math.sin(a),d-Math.cos(a)),b.near=Math.max(.01,Math.min(d,f)*.05),b.far=(d+f+E)*4+50,b.updateProjectionMatrix(),b.updateMatrixWorld(),Q.k=i,Q.aspect=n,Q.depthNear=Ee(0),he=Q.depthNear*i*n;let p=W/2/(Q.depthNear*i);K=Math.min(P(e.glyphSize,4,120)/p,Q.depthNear*i*.25)},Oe=()=>{let e=t.current;De();let n=Te(),r=re(`${e.text.trim()?e.text.trim():`·`} `),i=`${n}|${r.join(``)}`;i===fe&&H||(fe=i,H?.texture.dispose(),H=le(r,n),z.uniforms.uAtlas.value=H.texture,z.uniforms.uAtlasSize.value.set(H.size[0],H.size[1])),G=Math.round(P(e.rows,2,w));let a=P(e.letterSpacing,-.1,1),o=e=>((H?.glyphs.get(e)?.advance??.3)+a)*K,s=r.reduce((e,t)=>e+o(t),0),c=[],u=[],d=[],f=[],m=[],h=[],g=[],v=[];for(let e=0;e<G;e++){let t=-10*(e/Math.max(G-1,1));x[e]=t;let n=Ee(t)*Q.k*Q.aspect*1.1+K*3;S[e]=n;let i=Math.max(1,Math.ceil(n*2/Math.max(s,1e-4))+1),l=i*s;C[e]=l,j[e]>0||(j[e]=Math.random()*l);let p=-l/2;for(let t=0;t<i;t++)for(let t of r){let n=o(t),r=H?.glyphs.get(t);r&&r.width>0&&(c.push(e),u.push(p+n/2-a*K/2),d.push(r.u,r.v,r.w,r.h),f.push(r.width*K)),p+=n}let _=m.length;for(let t=0;t<=260;t++){let r=-n+2*n*t/260;if(m.push(e,e),h.push(r,r),g.push(0,1),t<260){let e=_+t*2;v.push(e,e+1,e+2,e+1,e+3,e+2)}}}let y=new p;y.setAttribute(`position`,new _(new Float32Array(m.length*3),3)),y.setAttribute(`aRow`,new _(m,1)),y.setAttribute(`aX`,new _(h,1)),y.setAttribute(`aBottom`,new _(g,1)),y.setIndex(v),B.dispose(),B=y,V.geometry=y;let b=new ee;b.setAttribute(`position`,new _([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,-.5,0,.5,.5,0,-.5,.5,0],3)),b.setAttribute(`aRow`,new l(new Float32Array(c),1)),b.setAttribute(`aX`,new l(new Float32Array(u),1)),b.setAttribute(`aRect`,new l(new Float32Array(d),4)),b.setAttribute(`aWidth`,new l(new Float32Array(f),1)),b.instanceCount=c.length,ue.dispose(),ue=b,de.geometry=b,M.fill(0),N.fill(0)},ke=()=>{let n=t.current,r=[n.text,n.fontFamily,n.fontWeight,n.letterSpacing,n.glyphSize,n.rows,n.perspective,n.tilt,n.horizon,Math.round(U),Math.round(W),getComputedStyle(e).fontFamily].join(`|`);r===pe?De():(pe=r,Oe())},Ae=(()=>{let e=(e,t)=>(.5+.5*Math.sin(e))**t*2-1;return(t,n)=>{let r=I,i=r.uDir.value.x,a=r.uDir.value.y,o=r.uK.value,s=r.uSharp.value,c=r.uTime.value,l=Math.sqrt(o*9.8)*.42,u=t*i+n*a,d=t*(i*.8-a*.6)+n*(i*.6+a*.8),f=t*(i*.9+a*.44)+n*(-i*.44+a*.9),p=t*a-n*i,m=e(u*o-c*l,s)*.56;m+=e(d*o*1.71+1.3-c*l*1.31,s)*.27,m+=Math.sin(f*o*2.93+2.1-c*l*1.71)*.13;let h=.7+.3*Math.sin(p*o*.37+c*.21)*Math.sin(u*o*.19-c*.13+1.7),g=1+(.16+1.3*Math.exp(-((t/(r.uHalf.value*.6))**2))-1)*r.uEnvelope.value;return r.uAmp.value*m*h*g}})(),je=()=>{let e=t.current,n=ie(e.backgroundColor,[.04,.04,.04]),r=.2126*n[0]+.7152*n[1]+.0722*n[2],i=e.mode===`ink`||e.mode===`auto`&&r>.5,a=L(ie(e.colors[0],[1,1,1])),o=L(ie(e.colors[1],[.49,.36,1])),c=E/Math.max(G-1,1),l=P(e.direction,-180,180)*Math.PI/180,u=I;u.uTime.value=ge,u.uAmp.value=P(e.amplitude,0,8)*c,u.uK.value=2*Math.PI/Math.max(P(e.wavelength,.05,4)*he*2,.001),u.uSharp.value=1+P(e.sharpness,0,1)*2.4,u.uDir.value.set(Math.sin(l),-Math.cos(l)),u.uEnvelope.value=P(e.envelope,0,1),u.uHalf.value=he;let d=z.uniforms;d.uRowCount.value=G,d.uGlyph.value=K,d.uFocus.value=e.reduced?P(e.focusDepth,0,1):Z.value,d.uDof.value=P(e.depthOfField,0,1),d.uRange.value=P(e.focusRange,0,1),d.uGap.value=c,d.uLabHigh.value.set(a[0],a[1],a[2]),d.uLabLow.value.set(o[0],o[1],o[2]),d.uInk.value=+!!i,d.uFog.value=P(e.fog,0,3),R.uniforms.uBackground.value.set(n[0],n[1],n[2]),g.setClearColor(new m().setRGB(n[0],n[1],n[2],s),1);for(let e=0;e<G;e++){let t=C[e];A[e]=(j[e]%t+t)%t}},Me=()=>{ke(),je(),g.setRenderTarget(null),g.render(ne,b)},Ne=(e,t,n)=>{let r=S[e],i=P(t/r*.5+.5,0,1)*159,a=Math.max(3,K*7/(r*2)*159);Se.push({row:e,center:i,spread:a,amount:n,left:Ce})},Pe=e=>{for(let t=Se.length-1;t>=0;t--){let n=Se[t],r=Math.min(e,n.left)/Ce;n.left-=e;let i=Math.max(1,Math.floor(n.center-n.spread*3)),a=Math.min(158,Math.ceil(n.center+n.spread*3)),o=n.row*T;for(let e=i;e<=a;e++){let t=(e-n.center)/n.spread;M[o+e]+=n.amount*r*Math.exp(-t*t)}n.left<=0&&Se.splice(t,1)}},Fe=e=>{let n=t.current,r=62*P(n.tension,.1,3),i=Math.min(.95,r*D)**2/(D*D),a=1/P(n.sustain,.2,10);_e+=e;let o=0;for(;_e>=D&&o<16;){_e-=D,o++,Pe(D);for(let e=0;e<G;e++){let t=e*T;for(let e=1;e<159;e++){let n=t+e,r=M[n-1]+M[n+1]-2*M[n],o=Math.min(e,159-e),s=o<14?(14-o)*1.6:0;N[n]+=(i*r-(a+s)*N[n])*D}for(let e=1;e<159;e++)M[t+e]+=N[t+e]*D}}o===16&&(_e=0),F.needsUpdate=!0},Ie=(e,t)=>{let n=t/U*2-1,r=x[e],i=n*Ee(r)*Q.k*Q.aspect,a=Ae(i,r);return we.set(i,a,r).project(b),[i,(1-we.y)*.5*W]},Le=(e,t)=>{let n=Ie(0,e)[1];if(t>=n)return 0;for(let r=1;r<G;r++){let i=Ie(r,e)[1];if(t>=i){let e=n-i,a=e>.001?(n-t)/e:0;return(r-1+P(a,0,1))/Math.max(G-1,1)}n=i}return 1},Re=e=>{let n=t.current,r=P(n.focusDepth,0,1);X.inside&&n.interactive&&n.hoverFocus&&(r=Le(X.x,X.y));let i=6.5;Z.velocity+=(i*i*(r-Z.value)-2*i*Z.velocity)*e,Z.value+=Z.velocity*e},ze=n=>{if(q=0,be)return;let r=Math.min(.05,Math.max(0,(n-ve)/1e3));ve=n;let i=t.current,a=!i.paused&&!i.reduced;if(ye++,ye%30==0&&(Math.abs(e.clientWidth-U)>1||Math.abs(e.clientHeight-W)>1)&&Be(),!J)Y&&!document.hidden&&(q=requestAnimationFrame(ze));else{if(a){ge+=r*P(i.speed,0,4);let e=P(i.flow,-20,20)*K;for(let t=0;t<G;t++){let n=i.alternate&&t%2==1?-1:1;j[t]+=e*n*r}for(let e=xe.length-1;e>=0;e--){let t=xe[e];t.at>ge||(t.row<G&&Ne(t.row,t.x,t.amount),xe.splice(e,1))}Re(r),Fe(r)}Me(),Y&&!document.hidden&&a&&(q=requestAnimationFrame(ze))}};function $(){be||q||!Y||(ve=performance.now(),q=requestAnimationFrame(ze))}let Be=()=>{let n=e.getBoundingClientRect();n.width<2||n.height<2?(J=!1,$()):(J=!0,U=n.width,W=n.height,me=Math.min(window.devicePixelRatio||1,2)*P(t.current.quality,.25,1),g.setPixelRatio(me),g.setSize(U,W,!1),pe=``,Me(),$())},Ve=t=>{let n=e.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top]},He=e=>{if(e.pointerType===`touch`)return;let[t,n]=Ve(e);X.x=t,X.y=n,X.inside=!0,$()},Ue=()=>{X.inside=!1},We=(e,n)=>{let r=t.current;if(r.reduced||r.paused)return;let i=E/Math.max(G-1,1),a=0,o=1/0;for(let t=0;t<G;t++){let[,r]=Ie(t,e),i=Math.abs(r-n);i<o&&(o=i,a=t)}let s=i*.75*P(r.strumStrength,0,3);for(let t=0;t<G;t++){let[n]=Ie(t,e),r=Math.abs(t-a);xe.push({row:t,x:n,at:ge+r*.045,amount:s*Math.exp(-r/12)})}$()},Ge=e=>{let n=t.current;if(!n.interactive||!n.clickStrum)return;let[r,i]=Ve(e);We(r,i)};e.addEventListener(`pointermove`,He),e.addEventListener(`pointerleave`,Ue),e.addEventListener(`click`,Ge);let Ke=new ResizeObserver(Be);Ke.observe(e);let qe=new IntersectionObserver(e=>{Y=e.some(e=>e.isIntersecting),Y&&$()},{rootMargin:`80px`});qe.observe(e);let Je=()=>{document.hidden||$()};document.addEventListener(`visibilitychange`,Je),document.fonts?.ready&&document.fonts.ready.then(()=>{be||(fe=``,pe=``,J&&Me())}).catch(()=>{});let Ye=e=>e.preventDefault();return u.addEventListener(`webglcontextlost`,Ye),Be(),{sync:()=>{let e=Math.min(window.devicePixelRatio||1,2)*P(t.current.quality,.25,1);!J||Math.abs(e-me)>.001?Be():Me(),$()},destroy:()=>{be=!0,cancelAnimationFrame(q),e.removeEventListener(`pointermove`,He),e.removeEventListener(`pointerleave`,Ue),e.removeEventListener(`click`,Ge),document.removeEventListener(`visibilitychange`,Je),u.removeEventListener(`webglcontextlost`,Ye),Ke.disconnect(),qe.disconnect(),H?.texture.dispose(),F.dispose(),B.dispose(),ue.dispose(),R.dispose(),z.dispose(),g.dispose(),g.forceContextLoss(),u.remove()},strum:(e,t)=>We(P(e,0,1)*U,P(t,0,1)*W)}},B=(0,S.forwardRef)(function({text:e=`FORM FOLLOWS FEELING ·`,colors:t=[`#FFFFFF`,`#7C5CFF`],backgroundColor:n=`#0A0A0A`,mode:r=`auto`,fontFamily:i=``,fontWeight:a=500,letterSpacing:o=.08,glyphSize:s=13,rows:c=30,perspective:l=.55,tilt:u=24,horizon:d=.36,amplitude:f=1.6,wavelength:p=.7,speed:m=1,direction:h=0,sharpness:g=.5,envelope:_=0,flow:v=.8,alternate:ee=!1,fog:y=.6,interactive:b=!0,hoverFocus:te=!0,focusDepth:x=.3,depthOfField:w=.7,focusRange:T=.14,clickStrum:E=!0,strumStrength:D=1,tension:O=1,sustain:k=1.6,paused:A=!1,quality:j=1,className:P,style:re,children:F},ie){let I=(0,S.useRef)(null),L=(0,S.useRef)(null),R=(0,S.useSyncExternalStore)(M,N,()=>!1),ae=(0,S.useRef)({text:e,colors:t,backgroundColor:n,mode:r,fontFamily:i,fontWeight:a,letterSpacing:o,glyphSize:s,rows:c,perspective:l,tilt:u,horizon:d,amplitude:f,wavelength:p,speed:m,direction:h,sharpness:g,envelope:_,flow:v,alternate:ee,fog:y,interactive:b,hoverFocus:te,focusDepth:x,depthOfField:w,focusRange:T,clickStrum:E,strumStrength:D,tension:O,sustain:k,paused:A,quality:j,reduced:R});return(0,S.useEffect)(()=>{ae.current={text:e,colors:t,backgroundColor:n,mode:r,fontFamily:i,fontWeight:a,letterSpacing:o,glyphSize:s,rows:c,perspective:l,tilt:u,horizon:d,amplitude:f,wavelength:p,speed:m,direction:h,sharpness:g,envelope:_,flow:v,alternate:ee,fog:y,interactive:b,hoverFocus:te,focusDepth:x,depthOfField:w,focusRange:T,clickStrum:E,strumStrength:D,tension:O,sustain:k,paused:A,quality:j,reduced:R},L.current?.sync()}),(0,S.useEffect)(()=>{let e=I.current;if(!e)return;let t=z(e,ae);return L.current=t,()=>{t?.destroy(),L.current=null}},[]),(0,S.useImperativeHandle)(ie,()=>({strum:(e=.5,t=.6)=>L.current?.strum(e,t)}),[]),(0,C.jsx)(`div`,{ref:I,role:`img`,"aria-label":e,className:ne(`relative isolate h-full min-h-[240px] w-full overflow-hidden`,P),style:{backgroundColor:n,...re},children:F&&(0,C.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:F})})});B.displayName=`WaveLettering`;export{B as WaveLettering,B as default};