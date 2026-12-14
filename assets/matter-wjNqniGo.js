import{BufferGeometry as e,CanvasTexture as t,Float32BufferAttribute as n,Mesh as r,MeshBasicMaterial as i,ShaderMaterial as a,Sprite as o,SpriteMaterial as s,TorusGeometry as c,Vector3 as l}from"./three.module-CeVBJVoU.js";function u(e=2004){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}var d=Math.PI*2,f=(e,t,n)=>new l(e,t,n);function p(e){let t=new Set,n=new Set;e.traverse(e=>{if(e.geometry&&t.add(e.geometry),e.material)for(let t of[e.material].flat())n.add(t)});for(let e of t)e.dispose();for(let e of n)e.map?.dispose(),e.dispose();e.removeFromParent()}var m=(e=0)=>({value:e}),h=(e,t=1)=>new i({color:e,transparent:t<1,opacity:t,depthWrite:t===1}),g=(e,t,n)=>{let i=new r(t,n);return e.add(i),i};function _(e=`#aeeeff`,n=1,r=n,i=1){let a=document.createElement(`canvas`);a.width=a.height=128;let c=a.getContext(`2d`),l=c.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.04,.74],[.16,.27],[.37,.09],[.68,.024],[1,0]])l.addColorStop(e,`rgba(255,255,255,`+t+`)`);c.fillStyle=l,c.fillRect(0,0,128,128);let u=new o(new s({map:new t(a),color:e,transparent:!0,depthWrite:!1,blending:2,opacity:i}));return u.scale.set(n,r,1),u}var v=`
 varying vec3 vN;varying vec3 vP;varying vec2 st;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vP=p.xyz;st=uv;gl_Position=projectionMatrix*p;}`,y=`
 varying vec3 vN,vP;varying vec2 st;uniform float time,strength,glass;
 vec3 film(float q){return .5+.5*cos(6.28318*(q+vec3(.08,.39,.67)));}
 float band(float x,float w){return 1.-smoothstep(w*.28,w,abs(x));}
 vec3 env(vec3 d){
   float k=d.y+.24*d.x-.17*d.z;
   float f=d.x-.44*d.y+.13*d.z;
   vec3 cool=vec3(.8,.9,1.);
   vec3 light=vec3(.027,.038,.06)+cool*.12*(.52+.4*d.y);
   light+=band(k-.5,.42)*vec3(.34,.52,.58)+band(k-.44,.115)*vec3(1.2,1.25,1.35);
   light+=band(k-.64,.026)*cool*.8+band(k+.53,.11)*vec3(.55,.39,.44);
   light+=band(f+.53,.24)*vec3(.23,.31,.64)+band(f-.88,.21)*vec3(.57,.67,.6);
   light+=band(d.x+.62*d.z+.32,.055)*vec3(.91,1.,.89)+band(k+.83,.045)*vec3(.6,.75,.85);
   return light;
 }
 void main(){
   vec3 N=normalize(vN),I=normalize(vP);
   if(dot(N,I)>0.)N=-N;
   float bias=dot(-I,N);
   float edge=pow(1.-bias,2.);
   vec3 R=reflect(I,N),T=refract(I,N,.726);
   float grain=fract(137.01*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
   vec3 pr=film(.11*R.x+.39*R.y+1.1*bias+.16*sin(vP.x*1.8+vP.y*2.+time*.31)+time*.036);
   vec3 rgb=mix(env(R),env(T+N*.13),glass*(.64-edge*.47));
   rgb*=vec3(.64)+.61*pr;
   rgb+=edge*vec3(.38,.47,.59)+.16*pr*pr;
   rgb+=band(bias-.28,.028)*pr*.32;
   rgb+=pow(abs(sin(3.14159*st.y)),46.)*pr*.071;
   gl_FragColor=vec4(pow(rgb*strength/(.67+rgb*.52),vec3(1.38))+(grain-.5)*.05,1.);
 }`;function b(e,t=1,n=0){return new a({uniforms:{time:e,strength:m(t),glass:m(n)},vertexShader:v,fragmentShader:y,side:2})}function x(e,t,n,r,i=0,a=0,o=0){let s=g(e,new c(t,n,12,192),r);return s.rotation.set(i,a,o,`ZXY`),s}function S(t,r,i,a=.1,o=0,s=168,c=16){let l=[],u=[],f=[],p=r.computeFrenetFrames(s,!1);for(let e=0;e<=s;e++){let t=e/s,n=r.getPointAt(t),i=p.normals[e],m=p.binormals[e],h=typeof a==`function`?a(t):a,g=typeof o==`function`?o(t):o;for(let r=0;r<=c;r++){let a=r/c*d,o=h*Math.cos(a),p=h*.26*Math.sin(a),_=n.clone().addScaledVector(i,o*Math.cos(g)-p*Math.sin(g)).addScaledVector(m,o*Math.sin(g)+p*Math.cos(g));l.push(..._.toArray()),u.push(t,r/c);let v=e*(c+1)+r;e<s&&r<c&&f.push(v,v+1,v+c+1,v+1,v+c+2,v+c+1)}}let m=new e;return m.setAttribute(`position`,new n(l,3)),m.setAttribute(`uv`,new n(u,2)),m.setIndex(f),m.computeVertexNormals(),g(t,m,i)}export{g as a,u as c,f as d,x as i,S as l,p as n,m as o,_ as r,b as s,h as t,d as u};