import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{n as t}from"./react-dom.B8f1kk6f.js";import{n,r,t as i}from"./react-three-fiber.esm.CxnHAPeV.js";import{t as a}from"./utils.BjB4llfu.js";import{B as o,D as s,I as c,N as l,V as u,i as d,j as f,l as p,r as m,z as h}from"./three.module.B-V4IF3s.js";import{t as g}from"./jsx-runtime.DLXsw1_I.js";var _=e(t(),1),v=g(),y=14,b=4,x=50,S=1.35,C=36,w=1e3,T=380,E=[`#6E6E80`,`#FFFFFF`],D=`
#define WAVES ${y}
#define MAX_RIPPLES ${b}

uniform float uTime;
uniform float uNear;
uniform float uFar;
uniform float uSpread;
uniform float uSpreadBase;
uniform vec4 uWave[WAVES];
uniform vec4 uWaveMotion[WAVES];
uniform float uHeight;
uniform vec4 uCursor;
uniform float uCursorRadius;
uniform vec4 uRipple[MAX_RIPPLES];

float gridDepth(float v) {
  float inverse = 1.0 / uFar + (1.0 / uNear - 1.0 / uFar) * pow(clamp(1.0 - v, 0.0, 1.0), 1.8);
  return 1.0 / inverse;
}

vec3 surfacePoint(vec2 ground, out vec3 normal, out float fold, out float swell) {
  vec3 offset = vec3(0.0);
  normal = vec3(0.0, 1.0, 0.0);
  fold = 1.0;
  float calm = mix(0.3, 1.0, smoothstep(uNear * 0.9, uNear * 4.0, -ground.y));
  for (int i = 0; i < WAVES; i++) {
    vec4 wave = uWave[i];
    vec4 motion = uWaveMotion[i];
    float phase = wave.z * dot(wave.xy, ground) - motion.x * uTime + motion.y;
    float s = sin(phase);
    float c = cos(phase);
    float amplitude = wave.w * uHeight * calm;
    float steep = motion.z;
    offset.x += steep * amplitude * wave.x * c;
    offset.z += steep * amplitude * wave.y * c;
    offset.y += amplitude * s;
    float ka = wave.z * amplitude;
    normal.x -= wave.x * ka * c;
    normal.z -= wave.y * ka * c;
    normal.y -= steep * ka * s;
    fold -= steep * ka * s;
  }

  vec2 toCursor = ground - uCursor.xy;
  float radius2 = max(uCursorRadius * uCursorRadius, 1e-4);
  swell = uCursor.z * exp(-dot(toCursor, toCursor) / radius2);
  offset.y += swell;
  normal.x += swell * 2.0 * toCursor.x / radius2;
  normal.z += swell * 2.0 * toCursor.y / radius2;

  for (int k = 0; k < MAX_RIPPLES; k++) {
    vec4 ripple = uRipple[k];
    if (ripple.w <= 0.001) continue;
    vec2 away = ground - ripple.xy;
    float r = max(length(away), 1e-4);
    float band = r - ripple.z;
    float envelope = exp(-band * band * 3.0) * ripple.w * 0.26;
    offset.y += sin(band * 9.0) * envelope;
    float slope = (9.0 * cos(band * 9.0) - 6.0 * band * sin(band * 9.0)) * envelope;
    normal.x -= slope * away.x / r;
    normal.z -= slope * away.y / r;
  }

  return vec3(ground.x + offset.x, offset.y, ground.y + offset.z);
}
`,O=`
${D}

attribute vec2 aGrid;

void main() {
  float depth = gridDepth(aGrid.y);
  float halfWidth = uSpreadBase + depth * uSpread;
  vec2 ground = vec2(aGrid.x * halfWidth * 1.03, -depth);
  vec3 normal;
  float fold;
  float swell;
  vec3 world = surfacePoint(ground, normal, fold, swell);
  world.y -= 0.035 + depth * 0.004;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,k=`
void main() {
  gl_FragColor = vec4(0.0);
}
`,A=`
${D}

attribute vec2 aGrid;
attribute vec2 aJitter;

uniform float uRows;
uniform float uColumns;
uniform vec3 uSun;
uniform float uFogDistance;
uniform float uFoam;
uniform float uSize;
uniform float uFocal;
uniform float uPixelRatio;
uniform float uGlow;

varying float vBright;
varying float vTone;

void main() {
  float depth = gridDepth(aGrid.y + aJitter.y / uRows);
  float halfWidth = uSpreadBase + depth * uSpread;
  vec2 ground = vec2((aGrid.x + aJitter.x / uColumns) * halfWidth, -depth);
  float side = 1.0 - smoothstep(0.9, 1.0, abs(aGrid.x));
  vec3 normal;
  float fold;
  float swell;
  vec3 world = surfacePoint(ground, normal, fold, swell);
  vec3 offset = vec3(world.x - ground.x, world.y, world.z - ground.y);
  vec4 view = viewMatrix * vec4(world, 1.0);
  gl_Position = projectionMatrix * view;

  vec3 n = normalize(normal);
  vec3 toEye = normalize(cameraPosition - world);
  float lit = max(dot(n, uSun), 0.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(n, toEye), 0.0), 5.0);
  float glint = pow(max(dot(reflect(-uSun, n), toEye), 0.0), 40.0) * (0.04 + 3.6 * fresnel);
  float crest = smoothstep(0.25, 1.0, offset.y / max(uHeight * 0.5, 0.01));
  float froth = smoothstep(0.7, 0.2, fold) * uFoam;
  float near = smoothstep(uNear * 0.95, uNear * 1.2, depth) * side;
  float distant = smoothstep(uNear * 1.1, uNear * 5.0, depth);
  float far = exp(-depth / max(uFogDistance, 0.5)) * smoothstep(uFar, uFar * 0.9, depth);

  float edgeOn = clamp(abs(dot(n, toEye)) / 0.35, 0.06, 1.0);
  float pileUp = mix(edgeOn, 1.0, smoothstep(uNear * 3.0, uNear * 14.0, depth));
  float brightness = (0.24 + 0.05 * lit + 0.9 * fresnel * distant + (glint * 2.6 + 2.4 * crest * crest * crest + froth * 2.6) * mix(0.3, 1.0, distant)) * pileUp * near * far;
  vTone = clamp(glint * 0.9 + crest * 0.6 + froth, 0.0, 1.0);

  float pixels = uSize * uFocal / max(-view.z, 0.05) * (1.0 + crest * 0.35) * uPixelRatio;
  float coverage = min(pixels, 1.0);
  vBright = brightness * coverage;
  gl_PointSize = clamp(pixels, 1.0, 6.0 * uPixelRatio) * (1.0 + uGlow * 1.6);
}
`,j=`
precision highp float;

uniform vec3 uTrough;
uniform vec3 uCrest;
uniform float uGlow;
uniform float uInk;
uniform float uIntensity;

varying float vBright;
varying float vTone;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  float edge = 1.0 / (1.0 + uGlow * 1.6);
  float core = 1.0 - smoothstep(edge * 0.45, edge, r);
  float halo = exp(-r * r * 7.0) * uGlow * 0.28;
  float amount = (core + halo) * vBright * uIntensity;
  if (amount < 0.002) discard;
  vec3 color = mix(uTrough, uCrest, vTone);
  if (uInk > 0.5) {
    float alpha = clamp(amount * 1.6, 0.0, 1.0);
    gl_FragColor = vec4(color * alpha, alpha);
  } else {
    float alpha = clamp(amount, 0.0, 1.0);
    gl_FragColor = vec4(color * amount, alpha);
  }
}
`,M=(e,t,n)=>Math.min(n,Math.max(t,e)),N=e=>e*Math.PI/180,P=e=>{let t=e.trim().toLowerCase();return t===`transparent`?!0:/^#[0-9a-f]{8}$/.test(t)?t.endsWith(`00`):/^#[0-9a-f]{4}$/.test(t)?t.endsWith(`0`):t.match(/^(?:rgba?|hsla?)\(.*[,/]\s*(0|0?\.0+|0%)\s*\)$/)!==null},F=new p,I=(e,t,n)=>{let r=t.trim();try{F.set(/^#[0-9a-f]{8}$/i.test(r)?r.slice(0,7):r)}catch{F.set(n)}let i={r:0,g:0,b:0};return F.getRGB(i,l),e.set(i.r,i.g,i.b)},L=e=>{let t=(Math.floor(e*9973)^0x9e3779b9)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},R=e=>{let t=window.matchMedia(`(min-resolution: 2dppx)`);return t.addEventListener(`change`,e),window.addEventListener(`resize`,e),()=>{t.removeEventListener(`change`,e),window.removeEventListener(`resize`,e)}},z=()=>typeof window>`u`?1:window.devicePixelRatio||1,B=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},V=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,H=(e,t,n)=>{let r=e*t,i=new Float32Array(r*2),a=new Float32Array(r*2),s=new Float32Array(r*3),l=L(n+.5);for(let n=0;n<t;n++)for(let r=0;r<e;r++){let o=n*e+r;i[o*2]=r/(e-1)*2-1,i[o*2+1]=1-n/(t-1),a[o*2]=(l()-.5)*.7,a[o*2+1]=(l()-.5)*.7}let u=new d;return u.setAttribute(`position`,new m(s,3)),u.setAttribute(`aGrid`,new m(i,2)),u.setAttribute(`aJitter`,new m(a,2)),u.boundingSphere=new c(new o,1e6),u},U=(e,t)=>{let n=new Float32Array(e*t*2);for(let r=0;r<t;r++)for(let i=0;i<e;i++){let a=r*e+i;n[a*2]=i/(e-1)*2-1,n[a*2+1]=r/(t-1)}let r=[];for(let n=0;n<t-1;n++)for(let t=0;t<e-1;t++){let i=n*e+t,a=i+1,o=i+e,s=o+1;r.push(i,o,a,a,o,s)}let i=new d;return i.setAttribute(`position`,new m(new Float32Array(e*t*3),3)),i.setAttribute(`aGrid`,new m(n,2)),i.setIndex(r),i.boundingSphere=new c(new o,1e6),i},W=()=>({uTime:{value:0},uNear:{value:1.5},uFar:{value:C},uSpread:{value:.85},uSpreadBase:{value:.85},uRows:{value:T},uColumns:{value:w},uWave:{value:Array.from({length:y},()=>new u)},uWaveMotion:{value:Array.from({length:y},()=>new u)},uHeight:{value:1},uSun:{value:new o(.06,.07,-1).normalize()},uFogDistance:{value:22},uFoam:{value:1},uSize:{value:.006},uFocal:{value:900},uPixelRatio:{value:1},uGlow:{value:1},uCursor:{value:new u(0,-8,0,0)},uCursorRadius:{value:1.2},uRipple:{value:Array.from({length:b},()=>new u)},uTrough:{value:new o},uCrest:{value:new o},uInk:{value:0},uIntensity:{value:1}}),G=({settings:e,pointerRef:t,wakeRef:i})=>{let{size:a,invalidate:c}=r(),l=(0,_.useRef)(null),u=(0,_.useRef)({time:30,lookX:0,lookY:0,cursorX:0,cursorZ:-8,cursorLift:0,seeded:!1,presses:0,ripples:Array.from({length:b},()=>({x:0,z:0,age:99})),next:0}),d=(0,_.useMemo)(()=>({raycaster:new f,pointer:new h,plane:new s(new o(0,1,0),0),hit:new o}),[]),p=(0,_.useMemo)(()=>W(),[]),m=M(e.density,.3,2),g=Math.round(w*m),D=Math.round(T*m),R=(0,_.useMemo)(()=>H(g,D,e.seed),[g,D,e.seed]),z=(0,_.useMemo)(()=>U(200,150),[]),[B,V]=e.colors,{backgroundColor:G,wavelength:K,windAngle:q,choppiness:J,seed:Y}=e;return(0,_.useEffect)(()=>()=>R.dispose(),[R]),(0,_.useEffect)(()=>()=>z.dispose(),[z]),(0,_.useEffect)(()=>(i.current=c,()=>{i.current=null}),[c,i]),(0,_.useEffect)(()=>{let e=l.current;if(!e)return;let t=e.uniforms;I(t.uTrough.value,B??E[0],E[0]),I(t.uCrest.value,V??B??E[1],E[1]);let n=P(G);F.set(n?`#000000`:G);let r=F.r*.2126+F.g*.7152+F.b*.0722,i=!n&&r>.35;t.uInk.value=+!!i,e.blending=5,e.blendEquation=100,e.blendSrc=201,e.blendDst=i?205:201,e.blendSrcAlpha=201,e.blendDstAlpha=205,e.needsUpdate=!0,c()},[B,V,G,c]),(0,_.useEffect)(()=>{let e=l.current;if(!e)return;let t=e.uniforms,n=L(Y+1.7),r=N(q),i=M(K,.2,5),a=11*i,o=.4*i,s=M(J,0,1.5),u=0,d=[];for(let e=0;e<y;e++){let i=e/13,s=a*(o/a)**+i*(.85+n()*.3),c=r+(n()-.5)*N(150)*(.45+i*.55),l=Math.PI*2/s,f=s**1.2*.012*(.7+n()*.6);d.push(f),u+=f,t.uWave.value[e].set(Math.sin(c),Math.cos(c),l,f),t.uWaveMotion.value[e].set(Math.sqrt(9.8*l)*.55,n()*Math.PI*2,0,0)}for(let e=0;e<y;e++){let n=t.uWave.value[e];n.w=d[e]/Math.max(u,1e-5)*.8;let r=n.z;t.uWaveMotion.value[e].z=Math.min(s*.9/Math.max(r*n.w*y,1e-4),4)}c()},[Y,q,K,J,c]),(0,_.useEffect)(()=>{c()},[e,a,c]),n((n,r)=>{let i=l.current;if(!i)return;let o=i.uniforms,s=u.current,f=e,p=t.current,m=Math.min(Math.max(r,0),.05),h=!f.paused&&!f.reduced&&f.speed>0;h&&(s.time+=m*M(f.speed,0,4));let _=a.width/Math.max(a.height,1),v=Math.tan(N(x)/2),y=M(f.horizon,.02,.45),w=Math.atan((1-2*y)*v),T=f.interactive&&!f.reduced&&p.inside,E=T?(p.x-.5)*2:0,O=T?(p.y-.5)*2:0,k=1-Math.exp(-m*2.2);s.lookX+=(E-s.lookX)*k,s.lookY+=(O-s.lookY)*k;let A=M(f.parallax,0,3),j=n.camera;j.fov=x,j.near=.05,j.far=200,j.aspect=_,j.position.set(s.lookX*.12*A,S+Math.sin(s.time*.35)*.04,0),j.rotation.set(-w+s.lookY*.025*A,-s.lookX*.045*A,Math.sin(s.time*.27)*.006,`YXZ`),j.updateProjectionMatrix(),j.updateMatrixWorld();let P=0;if(T){d.pointer.set(p.x*2-1,p.y*2-1),d.raycaster.setFromCamera(d.pointer,j);let e=d.raycaster.ray.intersectPlane(d.plane,d.hit);if(e&&e.z<-.5&&e.z>-36*.6){s.seeded||=(s.cursorX=e.x,s.cursorZ=e.z,!0);let t=1-Math.exp(-m*5);s.cursorX+=(e.x-s.cursorX)*t,s.cursorZ+=(e.z-s.cursorZ)*t,P=1}}if(s.cursorLift+=(P-s.cursorLift)*(1-Math.exp(-m*(P>s.cursorLift?3:1.6))),s.cursorLift<.002&&!P&&(s.seeded=!1),p.presses!==s.presses){let e=Math.min(p.presses-s.presses,b);if(s.presses=p.presses,f.clickRipples&&!f.reduced){d.pointer.set(p.pressX*2-1,p.pressY*2-1),d.raycaster.setFromCamera(d.pointer,j);let t=d.raycaster.ray.intersectPlane(d.plane,d.hit);if(t&&t.z<-.5)for(let n=0;n<e;n++){let e=s.ripples[s.next];e.x=t.x,e.z=t.z,e.age=0,s.next=(s.next+1)%b}}}let F=!1;for(let e=0;e<b;e++){let t=s.ripples[e];t.age<6&&(t.age+=m);let n=t.age<6?Math.exp(-t.age*.75):0;n>.002&&(F=!0),o.uRipple.value[e].set(t.x,t.z,t.age*2.2,n)}let I=w+N(x)/2+.025*M(f.parallax,0,3)+.03,L=S/Math.tan(I)*.8,R=n.viewport.dpr;o.uTime.value=s.time,o.uNear.value=L,o.uFar.value=C;let z=M(f.parallax,0,3),B=_*v*1.2;o.uSpread.value=Math.cos(w)*B+Math.tan(.06*z),o.uSpreadBase.value=S*Math.sin(w)*B+.14*z+.35,o.uRows.value=D,o.uColumns.value=g,o.uHeight.value=M(f.waveHeight,0,3),o.uFogDistance.value=140/M(f.fog,.1,4),o.uFoam.value=M(f.foam,0,3),o.uSize.value=.0028*M(f.particleSize,.2,4),o.uFocal.value=a.height/2/v,o.uPixelRatio.value=R,o.uGlow.value=M(f.glow,0,2),o.uCursor.value.set(s.cursorX,s.cursorZ,s.cursorLift*M(f.swell,0,3)*.14,0),o.uCursorRadius.value=M(f.swellRadius,.1,5);let V=F||s.cursorLift>.002&&s.cursorLift<.998||Math.abs(s.lookX-E)>.001||Math.abs(s.lookY-O)>.001;!h&&(V||T)&&c()}),(0,v.jsxs)(v.Fragment,{children:[e.occlude&&(0,v.jsx)(`mesh`,{geometry:z,frustumCulled:!1,renderOrder:0,children:(0,v.jsx)(`shaderMaterial`,{vertexShader:O,fragmentShader:k,uniforms:p,colorWrite:!1,depthWrite:!0,depthTest:!0,side:2})}),(0,v.jsx)(`points`,{geometry:R,frustumCulled:!1,renderOrder:1,children:(0,v.jsx)(`shaderMaterial`,{ref:l,vertexShader:A,fragmentShader:j,uniforms:p,transparent:!0,depthTest:e.occlude,depthWrite:!1})})]})},K=({colors:e=E,backgroundColor:t=`#0a0a0a`,density:n=1,particleSize:r=1,waveHeight:o=1,choppiness:s=.8,wavelength:c=1,windAngle:l=0,horizon:u=.1,fog:d=1,glow:f=.35,foam:p=1,speed:m=1,interactive:h=!0,parallax:g=1,swell:y=1,swellRadius:b=.9,clickRipples:C=!0,seed:w=0,occlude:T=!0,paused:D=!1,dpr:O=1.5,className:k,style:A,children:j})=>{let M=(0,_.useRef)(null),N=(0,_.useRef)({x:.5,y:.5,inside:!1,presses:0,pressX:.5,pressY:.5}),F=(0,_.useRef)(null),[I,L]=(0,_.useState)(!0),H=(0,_.useSyncExternalStore)(B,V,()=>!1),U=(0,_.useSyncExternalStore)(R,z,()=>1),W=Math.min(U,Math.max(O,.5)),K=!D&&!H&&m>0,q=P(t),J={colors:e,backgroundColor:t,density:n,particleSize:r,waveHeight:o,choppiness:s,wavelength:c,windAngle:l,horizon:u,fog:d,glow:f,foam:p,speed:m,interactive:h,parallax:g,swell:y,swellRadius:b,clickRipples:C,seed:w,occlude:T,paused:D,reduced:H};return(0,_.useEffect)(()=>{let e=M.current;if(!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(([e])=>L(e.isIntersecting),{rootMargin:`80px`});return t.observe(e),()=>t.disconnect()},[]),(0,_.useEffect)(()=>{let e=M.current;if(!e)return;let t=t=>{let n=e.getBoundingClientRect(),r=N.current;r.x=(t.clientX-n.left)/Math.max(n.width,1),r.y=1-(t.clientY-n.top)/Math.max(n.height,1),r.inside=!0},n=e=>{t(e),F.current?.()},r=e=>{t(e);let n=N.current;n.pressX=n.x,n.pressY=n.y,n.presses+=1,F.current?.()},i=e=>{(e.type!==`pointerup`||e.pointerType!==`mouse`)&&(N.current.inside=!1,F.current?.())};return e.addEventListener(`pointermove`,n,{passive:!0}),e.addEventListener(`pointerdown`,r,{passive:!0}),e.addEventListener(`pointerleave`,i,{passive:!0}),e.addEventListener(`pointercancel`,i,{passive:!0}),e.addEventListener(`pointerup`,i,{passive:!0}),()=>{e.removeEventListener(`pointermove`,n),e.removeEventListener(`pointerdown`,r),e.removeEventListener(`pointerleave`,i),e.removeEventListener(`pointercancel`,i),e.removeEventListener(`pointerup`,i)}},[]),(0,v.jsxs)(`div`,{ref:M,className:a(`relative isolate overflow-hidden`,k),style:{backgroundColor:q?void 0:t,...A},children:[(0,v.jsx)(`div`,{className:`absolute inset-0`,"aria-hidden":`true`,children:(0,v.jsx)(i,{dpr:W,frameloop:I&&K?`always`:`demand`,camera:{fov:x,near:.05,far:200,position:[0,S,0]},gl:{antialias:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`},style:{pointerEvents:`none`},children:(0,v.jsx)(G,{settings:J,pointerRef:N,wakeRef:F})})}),j?(0,v.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:j}):null]})};export{K as ContourTide,K as default};