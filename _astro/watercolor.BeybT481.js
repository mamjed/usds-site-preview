import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./jsx-runtime.DLXsw1_I.js";import{n}from"./react-dom.B8f1kk6f.js";import{n as r,r as i,t as a}from"./react-three-fiber.esm.CxnHAPeV.js";import{B as o,z as s}from"./three.module.B-V4IF3s.js";import{t as c}from"./utils.BjB4llfu.js";import{a as l,i as u,n as d,r as f,t as p}from"./useBackdropRuntime.CgvpM7a5.js";var m=t(),h=e(n(),1),g=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,_=`
precision highp float;

uniform float uTime;
uniform vec2 uRes;
uniform float uSpeed;
uniform float uScale;
uniform int uOctaves;
uniform float uPersist;
uniform float uLacun;
uniform float uDrift;
uniform float uWarp;
uniform vec3 uCol1;
uniform vec3 uCol2;
uniform float uGain;
uniform float uSat;
uniform float uBright;
uniform float uAlpha;
uniform vec2 uPointer;
uniform float uCursorActive;
uniform float uCursorIntensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(41.713, 83.457))) * 35718.549);
}

float vnoise(vec2 p) {
  vec2 g = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);

  float tl = hash(g);
  float tr = hash(g + vec2(1.0, 0.0));
  float bl = hash(g + vec2(0.0, 1.0));
  float br = hash(g + vec2(1.0, 1.0));

  return mix(mix(tl, tr, w.x), mix(bl, br, w.x), w.y);
}

float layers(vec2 p) {
  float total = 0.0;
  float amp = 0.5;
  float angle = 0.47;
  float ca = cos(angle), sa = sin(angle);
  mat2 bend = mat2(ca, -sa, sa, ca);

  for (int k = 0; k < 8; k++) {
    if (k >= uOctaves) break;
    total += amp * vnoise(p);
    p = bend * p * uLacun + 193.7;
    amp *= uPersist;
  }

  return total;
}

void main() {
  vec2 coord = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  coord *= uScale;

  float t = uTime * uSpeed;

  vec2 pointerCoord = (uPointer * 2.0 - 1.0) * vec2(uRes.x / uRes.y, 1.0) * uScale;
  float cursorDist = length(coord - pointerCoord);
  float cursorInfluence = smoothstep(0.8, 0.0, cursorDist) * uCursorActive * uCursorIntensity;

  vec2 cursorDir = normalize(coord - pointerCoord + 0.001);
  vec2 warpedCoord = coord + cursorDir * cursorInfluence * 0.12;

  float q = layers(warpedCoord + t * uDrift);
  float r = layers(warpedCoord + q * (1.0 + cursorInfluence * 0.08) + t * uWarp);

  float blend = r * uGain;
  vec3 raw = mix(uCol1, uCol2, smoothstep(0.3, 0.7, blend));

  float luma = dot(raw, vec3(0.299, 0.587, 0.114));
  vec3 col = mix(vec3(luma), raw, uSat) + uBright;
  col = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col, uAlpha);
}
`;function v(e){let t=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return t?[parseInt(t[1],16)/255,parseInt(t[2],16)/255,parseInt(t[3],16)/255]:[0,0,0]}var y=({speed:e,scale:t,octaves:n,persistence:a,lacunarity:c,driftSpeed:l,warpSpeed:u,col1Rgb:d,col2Rgb:f,colorGain:p,saturation:v,brightness:y,opacity:b,pointer:x,cursorInteraction:S,cursorIntensity:C})=>{let w=(0,h.useRef)(null),{size:T,viewport:E}=i(),D=(0,h.useRef)(new s(.5,.5)),O=(0,h.useMemo)(()=>({uTime:{value:0},uRes:{value:new s(1,1)},uSpeed:{value:1},uScale:{value:1},uOctaves:{value:6},uPersist:{value:.6},uLacun:{value:2},uDrift:{value:.1},uWarp:{value:.3},uCol1:{value:new o(.1,.1,.1)},uCol2:{value:new o(.9,.9,.9)},uGain:{value:.95},uSat:{value:.7},uBright:{value:.1},uAlpha:{value:1},uPointer:{value:new s(.5,.5)},uCursorActive:{value:0},uCursorIntensity:{value:1}}),[]);return r((r,i)=>{if(!w.current)return;let o=w.current.material;o.uniforms.uTime.value=r.clock.elapsedTime,o.uniforms.uRes.value.set(T.width*E.dpr,T.height*E.dpr),o.uniforms.uSpeed.value=e,o.uniforms.uScale.value=t,o.uniforms.uOctaves.value=n,o.uniforms.uPersist.value=a,o.uniforms.uLacun.value=c,o.uniforms.uDrift.value=l,o.uniforms.uWarp.value=u,o.uniforms.uCol1.value.set(...d),o.uniforms.uCol2.value.set(...f),o.uniforms.uGain.value=p,o.uniforms.uSat.value=v,o.uniforms.uBright.value=y,o.uniforms.uAlpha.value=b,o.uniforms.uCursorActive.value=+!!S,o.uniforms.uCursorIntensity.value=C;let s=1-Math.exp(-i/.15);D.current.x+=(x[0]-D.current.x)*s,D.current.y+=(x[1]-D.current.y)*s,o.uniforms.uPointer.value.set(D.current.x,D.current.y)}),(0,m.jsxs)(`mesh`,{ref:w,children:[(0,m.jsx)(`planeGeometry`,{args:[2,2]}),(0,m.jsx)(`shaderMaterial`,{vertexShader:g,fragmentShader:_,uniforms:O,transparent:!0})]})},b=({frameloop:e=`always`,dpr:t=1.5,width:n=`100%`,height:r=`100%`,className:i,children:o,speed:s=.6,scale:l=.6,octaves:u=6,persistence:d=.6,lacunarity:f=2.4,driftSpeed:p=.04,warpSpeed:g=.08,color1:_=`#0a0a0a`,color2:b=`#e0e0e0`,colorGain:x=1,saturation:S=0,brightness:C=.15,opacity:w=1,cursorInteraction:T=!1,cursorIntensity:E=1})=>{let D=(0,h.useMemo)(()=>v(_),[_]),O=(0,h.useMemo)(()=>v(b),[b]),k=(0,h.useRef)(null),[A,j]=(0,h.useState)([.5,.5]),M=(0,h.useCallback)(e=>{if(!T)return;let t=k.current?.getBoundingClientRect();if(!t)return;let n=(e.clientX-t.left)/t.width,r=1-(e.clientY-t.top)/t.height;j([n,r])},[T]);return(0,h.useEffect)(()=>{let e=k.current;if(e)return e.addEventListener(`pointermove`,M,{passive:!0}),()=>e.removeEventListener(`pointermove`,M)},[M]),(0,m.jsxs)(`div`,{ref:k,className:c(`relative overflow-hidden`,i),style:{width:n,height:r},children:[(0,m.jsx)(a,{frameloop:e,dpr:t,className:`absolute inset-0 h-full w-full`,orthographic:!0,camera:{position:[0,0,1],zoom:1,left:-1,right:1,top:1,bottom:-1},gl:{antialias:!0,alpha:!0},children:(0,m.jsx)(y,{speed:s,scale:l,octaves:u,persistence:d,lacunarity:f,driftSpeed:p,warpSpeed:g,col1Rgb:D,col2Rgb:O,colorGain:x,saturation:S,brightness:C,opacity:w,pointer:A,cursorInteraction:T,cursorIntensity:E})}),o&&(0,m.jsx)(`div`,{className:`pointer-events-none relative z-10`,children:o})]})};b.displayName=`Watercolor`;var x={paper:1,navy:1},S=`radial-gradient(ellipse 95% 115% at 70% 80%, #000 35%, transparent 100%)`;function C({tone:e=`paper`,intensity:t=`quiet`,interactive:n=!1,className:r,style:i}){let a=p(),o=u(t),s=e===`paper`;return(0,m.jsx)(l,{id:`watercolor`,tone:e,rt:a,className:r,style:i,mask:S,opacity:f(x,e,t),children:(0,m.jsx)(b,{color1:s?d.ivory:d.navy,color2:s?`#d6c9a8`:`#1f5a96`,saturation:1,brightness:0,scale:.35,speed:o.speed*1.5,driftSpeed:.02,warpSpeed:.04,octaves:3,cursorInteraction:n,frameloop:a.running?`always`:`demand`,dpr:Math.min(a.dpr,1)})})}export{x as MAX,C as default};