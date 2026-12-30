import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./jsx-runtime.DLXsw1_I.js";import{n}from"./react-dom.B8f1kk6f.js";import{C as r,F as i,L as a,O as o,P as s,T as c,_ as l,b as u,f as d,o as f,t as p,v as m,x as h,z as g}from"./three.module.B-V4IF3s.js";var _=t(),v=e(n(),1),y=640,b=48,ee=44,te=Math.PI*2,x=[{src:`https://pro.reactbits.dev/demo-media/portrait-indigo.webp`,alt:`Studio portrait with short dark hair and a cobalt jacket`,title:`Indigo`,subtitle:`Studio portrait`},{src:`https://pro.reactbits.dev/demo-media/portrait-sienna.webp`,alt:`Studio portrait with short natural hair and a burnt-orange top`,title:`Sienna`,subtitle:`Studio portrait`},{src:`https://pro.reactbits.dev/demo-media/portrait-pearl.webp`,alt:`Studio portrait with long black hair and an ivory shirt`,title:`Pearl`,subtitle:`Studio portrait`},{src:`https://pro.reactbits.dev/demo-media/portrait-ochre.webp`,alt:`Studio portrait with curly dark hair and an ochre knit`,title:`Ochre`,subtitle:`Studio portrait`},{src:`https://pro.reactbits.dev/demo-media/portrait-teal.webp`,alt:`Studio portrait with a shaved head and a teal jacket`,title:`Teal`,subtitle:`Studio portrait`},{src:`https://pro.reactbits.dev/demo-media/portrait-olive.webp`,alt:`Studio portrait with a dark bob and an olive top`,title:`Olive`,subtitle:`Studio portrait`},{src:`https://pro.reactbits.dev/demo-media/portrait-rose.webp`,alt:`Studio portrait with curly red hair and burgundy clothing`,title:`Rose`,subtitle:`Studio portrait`},{src:`https://pro.reactbits.dev/demo-media/portrait-silver.webp`,alt:`Studio portrait with cropped grey hair and a black shirt`,title:`Silver`,subtitle:`Studio portrait`}],S=(e,t,n)=>Math.min(n,Math.max(t,e)),ne=e=>{let t=S(e,0,1);return t*t*(3-2*t)},C=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},w=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,T=e=>{let t=e.replace(`#`,``);if(!/^[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(t))return!1;let n=t.length===3?t.replace(/./g,e=>e+e):t,r=Number.parseInt(n.slice(0,2),16),i=Number.parseInt(n.slice(2,4),16),a=Number.parseInt(n.slice(4,6),16);return(.2126*r+.7152*i+.0722*a)/255>.6},E=(e,t,n,r,i,a=1)=>{let o=te/Math.max(i,.02),s=Math.max(1,Math.ceil(r/(1/120))),c=r/s,l=t,u=e;for(let e=0;e<s;e++)l+=(o*o*(n-u)-2*a*o*l)*c,u+=l*c;return[u,l]},re={position:`absolute`,inset:0,touchAction:`pan-y`,userSelect:`none`,WebkitUserSelect:`none`,WebkitTouchCallout:`none`},D={position:`absolute`,inset:0,display:`flex`,alignItems:`center`,justifyContent:`center`,pointerEvents:`none`},ie=`
attribute vec4 aTile;
attribute vec4 aLook;
varying vec2 vLocal;
varying float vSize;
varying vec4 vLook;

void main() {
  vLocal = position.xy;
  vSize = aTile.z;
  vLook = aLook;
  vec3 world = vec3(aTile.x + position.x * aTile.z, -aTile.y + position.y * aTile.z, aTile.w);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
}
`,ae=`
precision highp float;

uniform sampler2D uAtlas;
uniform vec2 uGrid;
uniform float uInset;
uniform float uLoaded[${b}];
uniform float uRadius;
uniform float uDim;
varying vec2 vLocal;
varying float vSize;
varying vec4 vLook;

float roundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = vLocal * vSize;
  float d = roundBox(p, vec2(vSize * 0.5), uRadius * vSize);
  float aa = max(fwidth(d), 1e-3) * 0.75;
  float cover = 1.0 - smoothstep(-aa, aa, d);
  if (cover < 0.004) discard;
  float which = floor(vLook.x + 0.5);
  vec2 slot = vec2(mod(which, uGrid.x), floor(which / uGrid.x));
  vec2 uv = clamp(vLocal + 0.5, 0.0, 1.0);
  float inner = 1.0 - 2.0 * uInset;
  vec2 atlasUv = vec2(
    (slot.x + uInset + uv.x * inner) / uGrid.x,
    1.0 - (slot.y + uInset + (1.0 - uv.y) * inner) / uGrid.y
  );
  vec3 image = texture2D(uAtlas, atlasUv).rgb;
  float luma = dot(image, vec3(0.2126, 0.7152, 0.0722));
  vec3 color = mix(vec3(luma), image, clamp(vLook.y, 0.0, 1.0));
  float loaded = uLoaded[int(which)];
  color = mix(vec3(0.5), color, loaded);
  float alpha = cover * vLook.z * mix(0.35, 1.0, loaded) * (1.0 - uDim);
  gl_FragColor = vec4(color * alpha, alpha);
}
`,oe=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,se=`
precision highp float;

uniform sampler2D uImage;
uniform float uImageAspect;
uniform vec2 uSize;
uniform float uRadius;
uniform float uSaturation;
varying vec2 vUv;

float roundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = (vUv - 0.5) * uSize;
  float d = roundBox(p, uSize * 0.5, uRadius);
  float aa = max(fwidth(d), 1e-3) * 0.75;
  float cover = 1.0 - smoothstep(-aa, aa, d);
  if (cover < 0.004) discard;
  float planeAspect = uSize.x / max(uSize.y, 1.0);
  vec2 uv = vUv - 0.5;
  if (planeAspect < uImageAspect) {
    uv.x *= planeAspect / uImageAspect;
  } else {
    uv.y *= uImageAspect / planeAspect;
  }
  vec3 image = texture2D(uImage, uv + 0.5).rgb;
  float luma = dot(image, vec3(0.2126, 0.7152, 0.0722));
  vec3 color = mix(vec3(luma), image, uSaturation);
  gl_FragColor = vec4(color * cover, cover);
}
`,ce=(e,t,n,_,v,te)=>{let x=e.ownerDocument,C=x.createElement(`canvas`);C.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block`;let w;try{w=new p({canvas:C,alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:`high-performance`})}catch{return null}t.appendChild(C),w.setClearColor(0,0);let T=Array(b).fill(0),re=Array(b).fill(!1),D={uAtlas:{value:null},uGrid:{value:new g(1,1)},uInset:{value:.004},uLoaded:{value:T},uRadius:{value:.16},uDim:{value:0}},ce=new i({uniforms:D,vertexShader:ie,fragmentShader:ae,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1}),O=new o(1,1),k=new m;k.index=O.index,k.setAttribute(`position`,O.getAttribute(`position`)),k.setAttribute(`uv`,O.getAttribute(`uv`));let A=new Float32Array(y*4),j=new Float32Array(y*4),le=new l(A,4),ue=new l(j,4);le.setUsage(d),ue.setUsage(d),k.setAttribute(`aTile`,le),k.setAttribute(`aLook`,ue),k.instanceCount=0;let M=new r(k,ce);M.frustumCulled=!1;let N={uImage:{value:null},uImageAspect:{value:.8},uSize:{value:new g(1,1)},uRadius:{value:8},uSaturation:{value:1}},de=new i({uniforms:N,vertexShader:oe,fragmentShader:se,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1}),fe=new o(1,1),P=new r(fe,de);P.frustumCulled=!1,P.renderOrder=2,P.visible=!1;let F=new s;F.add(M,P);let I=new c(0,1,0,-1,.1,20);I.position.set(0,0,5);let L=null,R=null,z=[],pe=new Map,me=``,he=``,B=1,V=1,ge=1,H=0,U=80,W=1,G=1,K=[],_e=[],q={x:0,y:0,vx:0,vy:0,strength:0,strengthV:0},ve=!1,ye=0,J=null,be=-1,Y=null,X=0,xe=0,Se=!1,Ce=!1,we=!1,Z={x:0,y:0,inside:!1},Q=null,Te=()=>{let e=_.current.slice(0,b),t=e.map(e=>e.src).join(`\0`);if(t===me)return;me=t,z.forEach(e=>{e.onload=null}),pe.forEach(e=>e.dispose()),pe.clear(),R?.dispose(),T.fill(0),re.fill(!1);let n=Math.max(e.length,1),r=n<=36?320:256,i=Math.ceil(Math.sqrt(n)),a=Math.ceil(n/i),o=x.createElement(`canvas`);o.width=i*r,o.height=a*r,L=o;let s=o.getContext(`2d`);R=new f(o),R.colorSpace=``,R.minFilter=h,R.magFilter=u,R.generateMipmaps=!0,R.anisotropy=w.capabilities.getMaxAnisotropy(),D.uAtlas.value=R,D.uGrid.value.set(i,a),D.uInset.value=1.5/r,z=e.map((e,t)=>{let n=new Image;return n.crossOrigin=`anonymous`,n.decoding=`async`,n.onload=()=>{if(Ce||L!==o||!s)return;let a=Math.min(n.naturalWidth,n.naturalHeight);s.drawImage(n,(n.naturalWidth-a)/2,(n.naturalHeight-a)*(e.focus??.3),a,a,t%i*r,Math.floor(t/i)*r,r,r),R&&(R.needsUpdate=!0),re[t]=!0,$()},n.src=e.src,n}),he=``},Ee=()=>{let t=n.current,r=e.getBoundingClientRect(),i=Math.min(window.devicePixelRatio||1,Math.max(t.dpr,.5)),a=Math.max(1,Math.round(r.width)),o=Math.max(1,Math.round(r.height)),s=Math.round(a/S(Math.round(t.columns),3,40)*.5),c=Math.max(1,Math.min(_.current.length,b)),l=[a,o,s,i,t.columns,t.seed,c].join(`|`);if(l===he)return!1;for(he=l,B=a,V=o,ge=i,w.setPixelRatio(ge),H=s,w.setSize(B+2*H,V+2*H,!1),C.style.cssText=`position:absolute;left:${-H}px;top:${-H}px;width:${B+2*H}px;height:${V+2*H}px;display:block;pointer-events:none`,I.left=-H,I.right=B+H,I.top=H,I.bottom=-(V+H),I.updateProjectionMatrix(),U=Math.max(B/S(Math.round(t.columns),3,40),ee),W=Math.max(1,Math.floor(B/U)),G=Math.max(1,Math.floor(V/U+.02));W*G>y;)U*=1.08,W=Math.max(1,Math.floor(B/U)),G=Math.max(1,Math.floor(V/U));let u=(B-W*U)/2+U/2,d=(V-G*U)/2+U/2,f=Array.from({length:c},(e,t)=>t),p=Math.imul(Math.floor(t.seed)+5,0x9e3779b1)>>>0||1;for(let e=f.length-1;e>0;e--){p^=p<<13,p^=p>>>17,p^=p<<5,p>>>=0;let t=p%(e+1);[f[e],f[t]]=[f[t],f[e]]}let m=c>6?[5,7,3,11,13].find(e=>c%e!==0&&e<c)??1:1;K=[];for(let e=0;e<G;e++)for(let t=0;t<W;t++)K.push({gx:u+t*U,gy:d+e*U,x:0,y:0,size:0,z:0,image:W*G===c?t+e*W:f[(t+e*m)%c]});return _e=K.map((e,t)=>t),ve||=(q.x=B/2,q.y=V/2,!0),J&&(J.col=S(J.col,0,W-1),J.row=S(J.row,0,G-1)),Y&&Y.tile>=K.length&&(Y=null,P.visible=!1),!0},De=e=>({x:B/2+B*.32*Math.sin(e*.23+.7),y:V/2+V*.28*Math.sin(e*.31+.2)}),Oe=(e,t)=>{let n=U*.18,r=-1,i=1/0;for(let a=0;a<K.length;a++){let o=K[a],s=o.size/2,c=Math.max(Math.abs(e-o.x)-s,0),l=Math.max(Math.abs(t-o.y)-s,0),u=Math.hypot(c,l);if(u>n)continue;let d=u-o.z*.01;d<i&&(i=d,r=a)}return r},$=()=>{Ce||we||!Se||X||(X=requestAnimationFrame(Me))},ke=e=>{let t=z[e];if(!t||!t.complete||!t.naturalWidth)return null;let n=pe.get(e);return n||(n=new a(t),n.colorSpace=``,n.minFilter=h,n.magFilter=u,n.generateMipmaps=!0,n.anisotropy=w.capabilities.getMaxAnisotropy(),n.needsUpdate=!0,pe.set(e,n),w.initTexture(n)),n},Ae=t=>{let n=K[t];if(!n)return;let r=z[n.image],i=ke(n.image);r&&i&&(N.uImage.value=i,N.uImageAspect.value=r.naturalWidth/Math.max(r.naturalHeight,1),Y={tile:t,image:n.image,e:0,v:0,target:1,x:n.x,y:n.y,size:n.size,aspect:1,aspectV:0},be=-1,e.style.cursor=``,v(n.image),$())},je=()=>{Y&&Y.target!==0&&(Y.target=0,v(-1),$())};function Me(t){if(X=0,Ce||we)return;let r=n.current,i=xe?Math.min(Math.max((t-xe)/1e3,0),.05):1/60;xe=t;let a=r.reduced,o=!r.paused&&!a,s=!1,c=q.x,l=q.y,u=0,d=!!Y&&Y.target===1;if(!d&&r.interactive&&Z.inside)c=Z.x,l=Z.y,u=1;else if(!d&&J){let e=K[J.row*W+J.col];e&&(c=e.gx,l=e.gy,u=1)}else if(!d&&r.autoplay&&o){ye+=i*Math.max(r.autoplaySpeed,0);let e=De(ye);c=e.x,l=e.y,u=1,s=!0}let f=a?.05:S(r.follow,.05,2);[q.x,q.vx]=E(q.x,q.vx,c,i,f),[q.y,q.vy]=E(q.y,q.vy,l,i,f),[q.strength,q.strengthV]=E(q.strength,q.strengthV,u,i,a?.05:u>q.strength?.5:.8),(Math.abs(q.x-c)+Math.abs(q.y-l)>.05||Math.abs(q.vx)+Math.abs(q.vy)>.05||Math.abs(q.strength-u)>.001||Math.abs(q.strengthV)>.001)&&(s=!0);let p=S(r.tileSize,.05,.98),m=Math.max(S(r.fill,.2,1),p),h=Math.max(S(r.magnify,1,3)-1,0),g=Math.max(r.lensSize,.2)*U,_=1/(2*g*g),v=S(r.saturation,0,1),y=S(r.dim,0,.9),ee=S(q.strength,0,1.2);for(let e=0;e<K.length;e++){let t=K[e],n=t.gx-q.x,r=t.gy-q.y,i=ee*Math.exp(-(n*n+r*r)*_),a=1+h*i;t.x=q.x+n*a,t.y=q.y+r*a,t.size=U*a*(p+(m-p)*i),t.z=i}_e.sort((e,t)=>K[e].z-K[t].z||e-t);let x=0;for(let e of _e){let t=K[e];if(Y&&Y.tile===e)continue;let n=ne((t.z-.12)/.7),r=x*4;A[r]=t.x,A[r+1]=t.y,A[r+2]=t.size,A[r+3]=0,j[r]=t.image,j[r+1]=v+(1-v)*n,j[r+2]=1-y+y*n,j[r+3]=1,x++}if(k.instanceCount=x,le.needsUpdate=!0,ue.needsUpdate=!0,D.uRadius.value=S(r.radius,0,.5),Z.inside&&!Q&&!d){let t=Oe(Z.x,Z.y);t!==be&&(be=t,r.openOnClick&&(e.style.cursor=t>=0?`pointer`:``),t>=0&&(r.openOnClick&&ke(K[t].image),te?.(K[t].image)))}if(Y){[Y.e,Y.v]=E(Y.e,Y.v,Y.target,i,a?.08:.7,.9);let t=S(Y.e,0,1),o=N.uImageAspect.value;[Y.aspect,Y.aspectV]=E(Y.aspect,Y.aspectV,Y.target?o:1,i,a?.08:.8);let c=K[Y.tile];Y.target===0&&c&&(Y.x=c.x,Y.y=c.y,Y.size=c.size);let l=V*.72,u=B*.84,d=l;d*o>u&&(d=u/o);let f=S(Y.aspect,Math.min(1,o),Math.max(1,o)),p=Math.max(Y.size,1),m=Math.sqrt(d*d*o),h=(p+(m-p)*t)/Math.sqrt(f),g=h*f,_=V/2-(n.current.captions?22:0),v=Y.x+(B/2-Y.x)*t,y=Y.y+(_-Y.y)*t;P.position.set(v,-y,1.5),P.scale.set(g,h,1),N.uSize.value.set(g,h);let b=S(r.radius,0,.5)*p;N.uRadius.value=b+(Math.min(18,m*.04)-b)*t,N.uSaturation.value=1,P.visible=!0,D.uDim.value=.8*t,e.style.setProperty(`--grid-caption-y`,`${_+d/2+18}px`),s=!0,Y.target===0&&Y.e<.002&&Math.abs(Y.v)<.02&&(Y=null,P.visible=!1,D.uDim.value=0)}for(let e=0;e<b;e++)re[e]&&T[e]<1&&(T[e]=a?1:Math.min(1,T[e]+i/.5),s=!0);w.render(F,I),(s||Z.inside)&&$()}let Ne=t=>{let n=e.getBoundingClientRect();Z.x=t.clientX-n.left,Z.y=t.clientY-n.top},Pe=e=>{e.pointerType!==`touch`&&(Ne(e),Z.inside=!0,J=null,$())},Fe=()=>{Z.inside=!1,be=-1,e.style.cursor=``,$()},Ie=e=>{if(!(!e.isPrimary||e.button>0)&&(Q={id:e.pointerId,x:e.clientX,y:e.clientY},e.pointerType===`touch`)){Ne(e);let t=Oe(Z.x,Z.y);t>=0&&te?.(K[t].image)}},Le=e=>{if(!Q||Q.id!==e.pointerId)return;let t=Math.hypot(e.clientX-Q.x,e.clientY-Q.y)>8;if(Q=null,t)return;let r=n.current;if(Y&&Y.target===1){je();return}if(!r.openOnClick||!r.interactive)return;Ne(e);let i=Oe(Z.x,Z.y);i>=0&&Ae(i)},Re=t=>{let r=n.current;if(!r.interactive)return;if(t.key===`Escape`){je(),J=null,$();return}let i={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];i?(t.preventDefault(),J?(J.col=S(J.col+i[0],0,W-1),J.row=S(J.row+i[1],0,G-1)):J={col:S(Math.round((q.x-(B-W*U)/2-U/2)/U),0,W-1),row:S(Math.round((q.y-(V-G*U)/2-U/2)/U),0,G-1)},$()):t.key===`Enter`&&t.target===e&&(t.preventDefault(),Y&&Y.target===1?je():J&&r.openOnClick&&Ae(J.row*W+J.col))};t.addEventListener(`pointermove`,Pe),t.addEventListener(`pointerleave`,Fe),t.addEventListener(`pointerdown`,Ie),t.addEventListener(`pointerup`,Le),e.addEventListener(`keydown`,Re);let ze=new ResizeObserver(()=>{Ee()&&$()});ze.observe(e);let Be=typeof IntersectionObserver>`u`?null:new IntersectionObserver(([e])=>{Se=e.isIntersecting,Se?(xe=0,$()):X&&=(cancelAnimationFrame(X),0)},{rootMargin:`80px`});Be?Be.observe(e):Se=!0;let Ve=e=>{e.preventDefault(),we=!0,X&&cancelAnimationFrame(X),X=0},He=()=>{we=!1,me=``,Te(),Ee(),$()};if(C.addEventListener(`webglcontextlost`,Ve),C.addEventListener(`webglcontextrestored`,He),Te(),Ee(),P.visible=!0,w.compile(F,I),P.visible=!1,n.current.autoplay&&!n.current.reduced){let e=De(0);q.x=e.x,q.y=e.y}return $(),{sync:()=>{Te(),Ee(),xe=0,$()},open:e=>{let t=K.findIndex(t=>t.image===e);t>=0&&Ae(t)},close:je,clearFocus:()=>{J=null,$()},focusAt:(e,t)=>{J={col:S(Math.round(e),0,W-1),row:S(Math.round(t),0,G-1)},$()},destroy:()=>{Ce=!0,X&&cancelAnimationFrame(X),Be?.disconnect(),ze.disconnect(),t.removeEventListener(`pointermove`,Pe),t.removeEventListener(`pointerleave`,Fe),t.removeEventListener(`pointerdown`,Ie),t.removeEventListener(`pointerup`,Le),e.removeEventListener(`keydown`,Re),e.style.cursor=``,C.removeEventListener(`webglcontextlost`,Ve),C.removeEventListener(`webglcontextrestored`,He),z.forEach(e=>{e.onload=null}),pe.forEach(e=>e.dispose()),R?.dispose(),O.dispose(),k.dispose(),fe.dispose(),ce.dispose(),de.dispose(),w.dispose(),w.getContext().isContextLost()||w.forceContextLoss(),C.remove()}}},O=(0,v.forwardRef)(function({items:e=x,columns:t=12,tileSize:n=.36,magnify:r=1.5,lensSize:i=1.3,fill:a=.92,radius:o=.14,saturation:s=0,dim:c=.25,follow:l=.45,autoplay:u=!1,autoplaySpeed:d=1,openOnClick:f=!1,captions:p=!1,interactive:m=!0,backgroundColor:h=`transparent`,seed:g=0,paused:y=!1,dpr:b=2,ariaLabel:ee=`Portrait grid. Move the pointer or use the arrow keys to magnify, click or press Enter to open a photo.`,onOpen:te,onActiveChange:S,className:ne,style:E,children:ie},ae){let oe=(0,v.useRef)(null),se=(0,v.useRef)(null),O=(0,v.useRef)(null),k=(0,v.useSyncExternalStore)(C,w,()=>!1),[A,j]=(0,v.useState)(-1),[le,ue]=(0,v.useState)(!1),M=e.length?e:x,N=(0,v.useRef)(M),de={items:M,columns:t,tileSize:n,magnify:r,lensSize:i,fill:a,radius:o,saturation:s,dim:c,follow:l,autoplay:u,autoplaySpeed:d,openOnClick:f,captions:p,interactive:m,backgroundColor:h,seed:g,paused:y,dpr:b,reduced:k},fe=(0,v.useRef)(de),P=(0,v.useRef)(te),F=(0,v.useRef)(S);(0,v.useEffect)(()=>{fe.current=de,N.current=M,P.current=te,F.current=S,O.current?.sync()}),(0,v.useEffect)(()=>{let e=oe.current,t=se.current;if(!e||!t)return;let n=ce(e,t,fe,N,e=>{j(e);let t=e>=0?N.current[e]??null:null;P.current?.(t,e),t?.href&&e>=0&&window.location.assign(t.href)},e=>F.current?.(e));if(!n){let e=requestAnimationFrame(()=>ue(!0));return()=>cancelAnimationFrame(e)}return O.current=n,()=>{n.destroy(),O.current=null}},[]),(0,v.useImperativeHandle)(ae,()=>({open:e=>O.current?.open(e),close:()=>O.current?.close(),focusAt:(e,t)=>O.current?.focusAt(e,t),clearFocus:()=>O.current?.clearFocus()}),[]);let I=h.trim().toLowerCase(),L=I===`transparent`||I===``,R=!L&&T(I),z=A>=0?M[A]:null;return(0,_.jsxs)(`div`,{ref:oe,className:[`pp-eg`,ne].filter(Boolean).join(` `),style:{backgroundColor:L?void 0:h,...E},"aria-hidden":`true`,children:[(0,_.jsx)(`div`,{ref:se,style:re}),le?(0,_.jsx)(`div`,{style:{...D,gap:8,flexWrap:`wrap`,padding:24,alignContent:`center`},children:M.slice(0,24).map(e=>(0,_.jsx)(`img`,{src:e.src,alt:e.alt,style:{width:56,height:56,objectFit:`cover`,borderRadius:8}},e.src))}):null,ie?(0,_.jsx)(`div`,{style:{...D,opacity:+!z,transition:`opacity 300ms ease`},children:(0,_.jsx)(`div`,{style:{pointerEvents:z?`none`:`auto`},children:ie})}):null,p?(0,_.jsx)(`div`,{"aria-live":`polite`,style:{position:`absolute`,left:0,right:0,top:`min(var(--grid-caption-y, 88%), calc(100% - 52px))`,display:`flex`,flexDirection:`column`,alignItems:`center`,gap:2,pointerEvents:`none`,opacity:+!!z,transform:z?`translateY(0)`:`translateY(6px)`,transition:z?`opacity 420ms ease 360ms, transform 520ms cubic-bezier(0.22, 1, 0.36, 1) 360ms`:`opacity 160ms ease, transform 160ms ease`,color:R?`rgba(10, 10, 10, 0.92)`:L?`inherit`:`rgba(255, 255, 255, 0.94)`,textAlign:`center`},children:z?(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(`span`,{style:{fontSize:15,fontWeight:600,lineHeight:1.35},children:z.title??z.alt}),z.subtitle?(0,_.jsx)(`span`,{style:{fontSize:13,opacity:.6,lineHeight:1.35},children:z.subtitle}):null]}):null}):null]})});O.displayName=`ExpandingGrid`;export{O as ExpandingGrid,O as default};