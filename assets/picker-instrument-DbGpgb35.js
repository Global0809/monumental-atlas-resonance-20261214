import{BufferAttribute as e,BufferGeometry as t,CatmullRomCurve3 as n,Group as r,MathUtils as i,PerspectiveCamera as a,Points as o,RepeatWrapping as s,Scene as c,ShaderMaterial as l,SphereGeometry as u,TextureLoader as d,Vector3 as f,WebGLRenderer as p}from"./three.module-CeVBJVoU.js";import{createBody as m}from"./bodies-CgISoPnV.js";import{a as h,c as g,d as _,i as v,l as y,n as b,o as x,r as S,u as C}from"./matter-wjNqniGo.js";function w(e){let t=[],n=new d;function i(r){let i=n.load(`./earth/`+r,e);return i.wrapS=s,t.push(i),{value:i}}let a=x(_(-1,.36,.25)),o=x(0),c=new r,f=h(c,new u(1,104,64),new l({uniforms:{day:i(`earth_day.jpg`),night:i(`earth_night.jpg`),cloud:i(`earth_clouds.png`),sun:a,clock:o},vertexShader:`varying vec2 st;varying vec3 n,v;
  void main(){st=uv;n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform sampler2D day,night,cloud;uniform vec3 sun;uniform float clock;
   varying vec2 st;varying vec3 n,v;
   void main(){
     vec3 N=normalize(n),V=normalize(v);
     float light=dot(N,sun),diff=smoothstep(-.12,.4,light);
     float fresnel=1.-clamp(dot(N,V),0.,1.);
     vec2 s=st+vec2(clock*.0005,0.);
     float vapor=texture2D(cloud,s).r;
     vec3 albedo=texture2D(day,st).rgb;
     vec3 glitter=texture2D(night,st).rgb;
     float fires=max(0.,glitter.r-.54*glitter.b-.03);
     float shadow=texture2D(cloud,s+vec2(.002,.002)).r;
     vec3 sunlit=albedo*(.4+.82*max(light,0.))*(1.-.61*shadow);
     vec3 dark=vec3(.009,.024,.04)+vec3(1.,.71,.35)*fires*2.1;
     vec3 orb=mix(dark,sunlit,diff);
     orb=mix(orb,vec3(.83,.93,1.)*(.09+diff*(.36+.62*light)),vapor*.82);
     orb+=vec3(.1,.38,.74)*pow(fresnel,1.91)*(.29+.89*diff);
     orb+=vec3(.91,.98,1.)*pow(fresnel,9.)*(.04+diff);
     gl_FragColor=vec4(orb,1.);
   }`}));return{group:c,update(e,t,n){f.rotation.set(.27,-1.74+e*.041,-.22),o.value=e,a.value.copy(n)},dispose(){c.removeFromParent(),b(c),t.forEach(e=>e.dispose())}}}function T(e,t,n){return new l({side:2,uniforms:{strength:x(t),polish:x(n),time:e},vertexShader:`varying vec3 N,V;varying vec2 st;
    void main(){st=uv;vec4 p=modelViewMatrix*vec4(position,1.);V=-p.xyz;N=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 N,V;varying vec2 st;uniform float time,strength,polish;
   float strip(float t,float w){return exp(-t*t/(w*w));}
   void main(){
     vec3 eye=normalize(V),n=normalize(N);
     if(dot(eye,n)<0.)n=-n;
     vec3 r=reflect(-eye,n);
     float fresnel=pow(1.-max(0.,dot(n,eye)),3.);
     float x=r.x+.37*r.z+.085*sin(.48*time),y=r.y+.37*r.x;
     vec3 bright=vec3(.74,.92,.92),deep=vec3(.063,.115,.126),gold=vec3(.91,.76,.51);
     float facet=pow(.5+.5*sin(st.y*31.41593),4.);
     vec3 c=mix(deep,bright,fresnel*.65+facet*.09);
     c+=bright*(.34*strip(x+.61,.24)+.83*strip(x+.62,.058)+.43*strip(y-.56,.084));
     c+=gold*(.72*strip(y+.65,.153)+.31*strip(x-.61,.20));
     c+=vec3(.2,.57,.72)*strip(y-.29,.34)*polish;
     gl_FragColor=vec4(c*strength,1.);
   }`})}function E(i,a){let s=T(a,.68,.68),c=T(a,.91,.47),d=new r,f=new r,p=new r;i.add(d),d.add(f,p),v(f,1.185,.017,c),v(f,1.237,.004,s);let m=[];for(let e=0;e<80;e++){let t=C*e/80,n=1.32+.029*Math.sin(3*t);m.push(_(n*Math.cos(t),n*Math.sin(t),.073*Math.cos(2*t)))}y(p,new n(m,!0),s,e=>.036+.021*Math.sin(2*e*C),e=>e*2*C,218,10),v(p,1.38,.005,s);let b=new u(.029,20,16);for(let e=0;e<2;e++)h(f,b,c).position.x=e===0?1.185:-1.185;let x=S(`#d5edea`,.41,.29,.78);p.add(x);let w=S(`#f9ddae`,.7,.032,.52);p.add(w);let E=g(2491),D=new Float32Array(22800);for(let e=0;e<D.length;e+=3){let t=E()*C,n=1.38+(E()+E()+E()-1.5)*.094;D[e]=n*Math.sin(t),D[e+1]=n*Math.cos(t),D[e+2]=(E()-.5)*.095}let O=new t;O.setAttribute(`position`,new e(D,3));let k=new o(O,new l({transparent:!0,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,depthWrite:!1,uniforms:{time:a},vertexShader:`uniform float time;varying vec3 glow;
    void main(){
     float h=fract(dot(position,vec3(194.74,47.93,35.34)));
     float proximity=pow(.5+.5*cos(3.*atan(position.y,position.x)-time*.28),5.);
     vec4 p=modelViewMatrix*vec4(position,1.);
     float power=.08+.87*proximity+.22*cos(h*62.+time*.51);
     glow=mix(vec3(.32,.64,.73),vec3(.95,.84,.6),h)*max(0.,power);
     gl_Position=projectionMatrix*p;gl_PointSize=(1.12+2.35*pow(h,7.))*6./max(-p.z,.1);
    }`,fragmentShader:`varying vec3 glow;void main(){vec2 r=gl_PointCoord-.5;gl_FragColor=vec4(glow,.73*exp(-11.*dot(r,r)));}`}));return p.add(k),(e,t,n,r,i)=>{d.rotation.set(-r*.34,n*.31,.18+.041*Math.cos(.37*e)),f.rotation.set(.27+.12*Math.sin(.28*e),.43+.14*Math.cos(e*.25),-.41+.06*Math.sin(.51*e)+.34*t,`ZXY`),p.rotation.set(-.68-.09*Math.sin(.28*e),.29+.11*Math.cos(.44*e),.64+.08*Math.sin(.19*e)-.31*t,`ZXY`),f.scale.setScalar(i?1.079:1);let a=.16*e-.43+t*.18;x.position.set(Math.sin(a)*1.38,Math.cos(a)*1.38,0),w.position.copy(x.position),k.rotation.z=.044*e}}function D(e,t,n){let o=document.createElement(`canvas`),s=o.getContext(`webgl2`,{antialias:!0,alpha:!0,powerPreference:`low-power`});if(!s)return;let l=new p({canvas:o,context:s,antialias:!0,alpha:!0});l.setClearColor(0,0);let u=new c,d=x(0),h=new a(28,1,.01,16);h.position.z=7;let g=E(u,d),_=new f,v=new Map,y=new r;u.add(y);let S,C=``,T=0,D=0,O=0,k=0,A=0,j=0,M=0,N=0,P=0,F=!1,I=!1;function L(){I||F||O||document.hidden||!e.isConnected||(O=requestAnimationFrame(R))}function R(n){if(O=0,I||F||!e.isConnected||document.hidden||!S)return;let r=n-D;if(!t&&D&&r<1e3/53){L();return}D=n;let a=t?0:Math.min(.06,r*.001);T+=a,d.value=T,j=i.damp(j,N,5,a),M=i.damp(M,P,5,a),A=i.damp(A,0,6,a),k=i.damp(k,0,7,a);let o=C===`saturn`||C===`uranus`;g(T,A,j,M,o);let s=C===`sun`?.774:o?.519:.904;y.scale.setScalar(s*(1-.21*Math.abs(k))),y.rotation.set(M*.17-.06,-j*.22+.33*k,-.069*A),_.set(-.8+j*.33,.47-M*.19,.32+Math.sin(T*.24)*.17).normalize(),S.update(T,a,_,.11),l.render(u,h),e.classList.add(`ready`),t||L()}function z(e,n){if(!(e===C||I)){if(C=e,S&&y.remove(S.group),S=v.get(e),S?v.delete(e):S=e===`earth`?w(L):m(e,{quality:`performance`,reduced:t,onAsset:L}),v.set(e,S),v.size>3){let e=v.keys().next().value;v.get(e).dispose(),v.delete(e)}y.add(S.group),t||(k=n,A=i.clamp(A+n,-1.5,1.5)),L()}}function B(){let t=Math.round(Math.min(1120,e.clientWidth*Math.min(2,Math.max(1.5,devicePixelRatio))));t>0&&l.setSize(t,t,!1),L()}let V=new ResizeObserver(B);V.observe(e),e.append(o),B();function H(){D=0,L()}document.addEventListener(`visibilitychange`,H);function U(){I||(I=!0,V.disconnect(),document.removeEventListener(`visibilitychange`,H),cancelAnimationFrame(O),o.removeEventListener(`webglcontextlost`,W),v.forEach(e=>e.dispose()),v.clear(),b(u),l.dispose(),F||l.forceContextLoss(),e.classList.remove(`ready`),o.remove())}function W(e){e.preventDefault(),F=!0,U(),n()}return o.addEventListener(`webglcontextlost`,W),{select:z,move(e,t){N=e,P=t},dispose:U}}export{D as instrument};