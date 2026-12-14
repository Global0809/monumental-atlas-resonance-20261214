import{BufferAttribute as e,BufferGeometry as t,Color as n,Group as r,LineSegments as i,PerspectiveCamera as a,Points as o,Scene as s,ShaderMaterial as c,Vector2 as l,Vector3 as u,WebGLRenderer as d}from"./three.module-CeVBJVoU.js";import{createBody as f}from"./bodies-CgISoPnV.js";import{i as p}from"./earth-B5E4yVB2.js";import{c as m}from"./matter-wjNqniGo.js";function h(n,r,a){let s=m(818),l=a?47:91,u=new Float32Array(l*360*6),d=new Float32Array((a?9900:26e3)*3),f=0;for(let e=0;e<l;e++){let t=s();for(let n=0;n<360;n++)for(let r=0;r<2;r++)u[f++]=(n+r)/360,u[f++]=e/l,u[f++]=t}for(let e=0;e<d.length;e++)d[e]=s();let p=[];for(let a of[!0,!1]){let s=new t,l=a?d:u;s.setAttribute(`position`,new e(l,3));let f=new c({defines:a?{SPECK:1}:{},uniforms:r,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
 uniform float time,reach,beat,gap,accent,hand,ratio;
 uniform vec3 hue;
 varying vec3 tone;varying float fade;
 void main(){
   float j=position.y,h=position.z;
   float x=position.x;
   #ifdef SPECK
     x=fract(x+time*(.004+.009*h));
   #endif
   float t=time*.16;
   float a=(x-.5)*5.78+.07*sin(t+2.*j);
   float r=1.53+.83*pow(j,2.)+.085*sin(4.*a+t+j*2.);
   float ripple=sin(3.*a+8.*j+t*1.81);
   float d=j-.5;
   float curl=cos(1.6*a+6.*j+t);
   float edge=.6+.4*sin(a*3.+t-j*1.7);
   float pulse=exp(-abs(gap-j)*29.)*.91+beat*.81;
   float rise=(.29+reach*.17)*ripple+.08*curl+pulse*.062;
   vec3 p=vec3(r*cos(a),rise+d*.39,r*sin(a));
   p.xz*=1.+.16*cos(1.72*a+j*.4+t);
   p.y+=.17*cos(a*1.1-j*3.-t)+.094*hand;
   float v=fract(sin(h*247.61)*3981.);
   #ifdef SPECK
     float fly=pow(v,2.);
     p+=vec3(sin(h*64.),sin(h*89.+a+.23*t),cos(h*175.))*fly*(.226+.81*reach);
     p.xz*=1.+fly*.19;
   #endif
   vec4 eye=modelViewMatrix*vec4(p,1.);
   float sparkle=pow(max(0.,cos(a*3.-j*7.+t*.53+h*.21)),15.);
   float trace=smoothstep(.0,.09,x)*(1.-smoothstep(.80,1.,x));
   float visibility=(.24+.73*edge+.3*pulse)*trace*(.9+.74*reach);
   tone=mix(vec3(.30,.78,.82),hue,.18+.76*smoothstep(.18,.86,j));
   tone=mix(tone,vec3(1.,.95,.77),sparkle*.83);
   #ifdef SPECK
   float rare=pow(h,23.);
   gl_PointSize=clamp((1.22+rare*3.1+sparkle*.67)*ratio*6./max(-eye.z,1.),1.,11.);
   fade=visibility*(.16+rare*.5+sparkle*.66)*(.48+.46*v);
   #else
   fade=visibility*(.021+pow(h,6.)*.16+.11*sparkle)*(.42+.65*accent);
   #endif
   gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`varying vec3 tone;varying float fade;
       void main(){
         float light=fade;
         #ifdef SPECK
         vec2 d=gl_PointCoord-.5;light*=exp(-16.*dot(d,d));
         #endif
         gl_FragColor=vec4(tone,light);
       }`}),m=a?new o(s,f):new i(s,f);m.frustumCulled=!1,n.add(m),p.push(s,f)}return()=>p.forEach(e=>e.dispose())}function g(e,t,i){let o=t.reduced,c=t.quality===`performance`||t.fx===`low`,m=document.createElement(`canvas`),g=m.getContext(`webgl2`,{alpha:!0,antialias:!c,powerPreference:`high-performance`});if(!g)throw Error(`Directory uses its illustrated fallback.`);let _=new d({canvas:m,context:g,alpha:!0,antialias:!c,powerPreference:`high-performance`});m.setAttribute(`aria-hidden`,`true`),e.append(m);let v=new s,y=new a(32,1,.01,40),b=new r,x=new r;v.add(b,x);let S=e=>({value:e}),C={time:S(0),ratio:S(1),reach:S(0),beat:S(0),gap:S(.5),accent:S(1),hand:S(0),hue:S(new n(.89,.73,.44))},w=h(x,C,c);x.visible=t.fx!==`off`;let T=new u(-.86,.37,.24),E=new l,D=new l,O=new n,k=!0,A=0,j=0,M=0,N=0,P=null,F=null,I=0,L=0,R=0,z=0,B=1;function V(){k&&!A&&!document.hidden&&(A=requestAnimationFrame(J))}function H(){if(L=e.clientWidth,R=e.clientHeight,!L||!R)return;let t=Math.min(c?1.13:1.65,Math.max(1,devicePixelRatio),Math.sqrt(2e6/(L*R)));_.setPixelRatio(t),_.setSize(L,R,!1),C.ratio.value=t,y.aspect=L/R,y.updateProjectionMatrix(),V()}let U=new ResizeObserver(H);U.observe(e),H();let W=e=>{o||e.pointerType===`touch`||(D.set(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5),V())};function G(){j=0,V()}let K=e=>{e.preventDefault(),i()};window.addEventListener(`pointermove`,W,{passive:!0}),document.addEventListener(`visibilitychange`,G),m.addEventListener(`webglcontextlost`,K);async function q(e,t=`#ffdfaa`){if(!k)return;if(O.set(t).convertLinearToSRGB(),P===e){N=.55,V();return}let n=++I;P=e;let r=()=>{k&&n===I&&V()},i;if(e===`earth`){let e=await p();i={group:e.earth,update(t,n,r){e.earth.rotation.set(.18,-1.43+t*.062,.17),e.uniforms.sun.value.copy(r).applyQuaternion(e.earth.quaternion.clone().invert()),e.uniforms.drift.value=t*41e-5},dispose(){e.dispose(),e.earth.material.dispose(),e.earth.geometry.dispose()}}}else i=f(e,{quality:c?`performance`:`high`,reduced:o,onAsset:r});!k||n!==I?i.dispose():(F?.dispose(),b.clear(),F=i,b.add(i.group),B=e===`saturn`?.692:e===`uranus`?.83:e===`sun`?.82:.967,z=+!!o,N=+!o,V())}function J(t){if(A=0,!k||!L||!R||document.hidden)return;let n=o?0:Math.min(.071,j?(t-j)*.001:.016);j=t,M+=n,E.lerp(D,1-Math.exp(-n*4.3)),z=Math.min(1,z+n*1.88),N*=Math.exp(-n*4.8),C.hue.value.lerp(O,o?1:1-Math.exp(-n*5.5)),C.time.value=M,C.hand.value=E.y,C.reach.value=N,C.beat.value*=Math.exp(-n*6.8);let r=1-(1-z)**3,i=(e.classList.contains(`composer-orbit`)?6.2:6.72)*Math.max(1,1.05/y.aspect);y.position.set(.36*E.x,.39+.28*E.y+.074*Math.sin(M*.24),i),y.lookAt(0,0,0),x.rotation.set(.18+.097*Math.sin(M*.19)+.17*E.y,.33+.1*Math.cos(M*.18),.35+.095*Math.cos(M*.23)-.09*E.x+.08*N,`ZXY`),x.scale.setScalar(1+C.beat.value*.043),F&&(b.rotation.set(.11-.18*E.y,.17*E.x-.23*(1-r),.04*Math.cos(.32*M)+.35*(1-r)),b.scale.setScalar(B*(.81+.19*r+.008*C.beat.value)),T.set(-.83+.12*E.x,.47+.28*E.y,.29+.09*Math.sin(.29*M)).normalize(),F.update(M,n,T,1)),_.render(v,y),F&&e.classList.add(`orb-ready`),o||V()}return V(),{show:q,beat(e,t){o||(C.gap.value=(e+.5)/8,C.beat.value=t,V())},dispose(){k&&(k=!1,I++,cancelAnimationFrame(A),U.disconnect(),window.removeEventListener(`pointermove`,W),document.removeEventListener(`visibilitychange`,G),m.removeEventListener(`webglcontextlost`,K),F?.dispose(),w(),_.dispose(),_.forceContextLoss(),m.remove(),e.classList.remove(`orb-ready`))}}}export{g as mountNavigator};