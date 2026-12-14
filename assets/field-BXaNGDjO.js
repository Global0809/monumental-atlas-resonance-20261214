import{BufferGeometry as e,CanvasTexture as t,Color as n,Float32BufferAttribute as r,MathUtils as i,Mesh as a,MirroredRepeatWrapping as o,Points as s,ShaderMaterial as c,SphereGeometry as l}from"./three.module-CeVBJVoU.js";import{c as u,d,o as f,u as p}from"./matter-wjNqniGo.js";var m;function h(){if(!m){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`,{alpha:!1}),n=u(86137),r=document.createElement(`canvas`);t.globalCompositeOperation=`lighter`,t.imageSmoothingQuality=`medium`;for(let[i,a]of[.34,.24,.156,.1,.068,.047,.03,.019].entries()){r.width=r.height=4<<i;let o=r.getContext(`2d`),s=o.createImageData(r.width,r.height),c=s.data;for(let e=0;e<c.length;e+=4){let t=n()*16777216;c[e]=t&255,c[e+1]=t>>>8&255,c[e+2]=t>>>16&255,c[e+3]=255}o.putImageData(s,0,0),t.globalAlpha=a,t.drawImage(r,0,0,e.width,e.height)}m=e}let e=new t(m);return e.wrapS=e.wrapT=o,e}var g=`
 varying vec3 dir;
 uniform sampler2D tex;
 uniform float intensity,motion,level,chamber;
 uniform vec3 tint;
 float gauss(float t){return exp(-t*t);}
 void main(){
   vec3 ray=normalize(dir);
   // Oblique projections avoid a seam at either pole. One belt is behind the
   // eclipse. A tilted second one comes up into view in the planetary atlas.
   vec2 uv=ray.xy+vec2(-.53,.37)*(ray.z+1.);
   vec2 st=mat2(.955,-.305,.305,.955)*uv+vec2(.39,.59);
   vec2 drift=vec2(.00020,-.00009)*motion;
   vec3 base=texture2D(tex,st*.9+drift).rgb-.5;
   vec2 flow=st+base.gr*.29;
   vec3 mid=texture2D(tex,flow*vec2(1.31,2.16)+.18-drift).rgb-.5;
   vec2 knot=flow+mid.gb*vec2(.154,.078);
   vec3 high=texture2D(tex,knot*vec2(3.15,4.31)+.611+drift*1.6).rgb-.5;
   vec3 dust=texture2D(tex,knot*vec2(11.4,17.2)+high.gb*.11).rgb-.5;
   float haze=texture2D(tex,st*32.41+high.rb).b-.5;
   float ripple=base.g*.40+mid.g*.23+high.r*.086+dust.r*.038+haze*.008;
   float front=ray.y-.37*ray.x-.222+.095*ray.x*ray.x;
   float rear=ray.y-.395*ray.x+.47+.23*ray.x*ray.x;
   // Smooth the switch between great circles to avoid a visible horizon.
   float d=abs(front)<abs(rear)?front:rear;
   float envelope=smoothstep(0.,.13,abs(abs(front)-abs(rear)));
   float n=d+ripple;
   float gas=clamp(.53+base.r*2.1+mid.b*1.6+high.b*1.26+dust.g*.68+haze*.46,0.,1.25);
   float cloud=gauss((d+base.g*.36)*4.8);
   float concentration=gauss(n*15.);
   float valley=n+.19*high.b+.066*dust.g;
   float cut=gauss(valley*35.);
   float folds=gauss((abs(valley)-.019)*133.);
   float spray=gauss((n+.075+mid.r*.51+high.b*.18)*31.);
   float body=.065+envelope*(.5*cloud+concentration*.77+spray*.47);
   float ridge=folds*(.24+cloud*.76)*(.45+high.g*3.+dust.r*1.5)*envelope;
   vec3 edge=vec3(.235,.55,.67);
   vec3 sea=mix(vec3(.062,.224,.295),vec3(.202,.132,.326),smoothstep(-.12,.59,ray.x+base.b*1.13-ray.z*.12));
   float furnace=smoothstep(.065,.31,mid.r+base.r*.75+high.b*.23);
   vec3 gasColor=mix(sea,vec3(.475,.25,.158),furnace);
   vec3 light=gasColor*body*(.054+.87*gas*gas);
   light+=mix(edge,vec3(.8,.63,.46),furnace)*ridge*gas*gas*.52;
   light+=vec3(.11,.2,.27)*concentration*gas*.24*envelope;
   light*=1.-.9*cut*envelope;
   light*=1.09+.68*dust.b+.51*haze;
   // A cool scattered bloom on one side of the void, behind the actual sun.
   vec3 back=vec3(.009,.015,.026)+vec3(.035,.079,.10)*pow(max(0.,dot(ray,normalize(vec3(-.4,.35,-1.)))),11.);
   float aperture=smoothstep(-.69,.22,ray.y+abs(ray.x)*.58);
   float veil=.61+.39*aperture;
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
   // Broad edgelight falls off into a quiet, almost black chamber.
   float caress=pow(max(0.,dot(ray,normalize(vec3(-.54,.58,-1.)))),17.);
   float sweep=pow(max(0.,dot(ray,normalize(vec3(.62,-.44,-1.)))),14.);
   vec3 stage=vec3(.043,.061,.066)+vec3(.10,.244,.23)*caress+vec3(.069,.056,.091)*sweep;
   back=mix(.81*back+vec3(.009,.014,.016),stage,chamber);
   light=mix(light,vec3(dot(light,vec3(.23,.66,.11))),.26)*mix(.42,.048,chamber);
   gl_FragColor=vec4(max(vec3(0.),back+light*level*veil)*tint*intensity+(grain-.5)*.014,1.);
 }`;function _(t,n,a){let o=new e,l=[],f=[],m=u(4322),h=26e3;for(let e=0;e<h;e++){let e=m()*p,t=m()*2-1,n=Math.sqrt(1-t*t),r=d(Math.cos(e)*n,t,Math.sin(e)*n);m()<.36&&(r.y=r.x*.38+(m()+m()+m()-1.5)*.19+(m()<.48?.2:-.47),r.normalize()),f.push(...r.multiplyScalar(274).toArray()),l.push(m(),m(),m())}o.setAttribute(`position`,new r(f,3)),o.setAttribute(`seed`,new r(l,3));let g=new s(o,new c({depthWrite:!1,transparent:!0,blending:2,uniforms:n,vertexShader:`attribute vec3 seed;uniform float density,level,motion,intensity,chamber;varying vec3 hue;varying vec2 scale;
    void main(){
      float age=seed.x;
      float mag=pow(age,12.);
      float highlight=pow(age,145.);
      float depth=seed.z*seed.z;
      vec3 pos=(modelMatrix*vec4(position,1.)).xyz;
      pos-=cameraPosition*.034*depth*level;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      gl_PointSize=(2.3+mag*1.8+highlight*8.)*density;
      vec3 tint=mix(vec3(.51,.75,1.),vec3(.97,.92,.84),seed.y*1.3);
      if(seed.y>.84)tint=vec3(1.,.61,.31);
      float pulse=sin(26.32*seed.y+motion*(.4+seed.z*1.5));
      hue=tint*(.125+mag*.49+highlight*.84)*(.96+.28*pulse)*min(.16+.9*intensity,1.13)*(.35+level*.65);
      scale=vec2(gl_PointSize,highlight);
    }`,fragmentShader:`uniform float chamber;varying vec3 hue;varying vec2 scale;
    void main(){
      vec2 p=abs(gl_PointCoord-.5)*scale.x;
      float r=dot(p,p);
      float flux=exp(-r*(1.14-.69*scale.y));
      float glow=exp(-sqrt(r)*.47)*.32;
      float beam=exp(-min(p.x,p.y)*3.-(p.x+p.y)*.15);
      float fade=1.-smoothstep(.31,.5,length(gl_PointCoord-.5));
      gl_FragColor=vec4(hue*(.73-.41*chamber),fade*(flux+scale.y*(glow+.04*beam)));
    }`}));g.renderOrder=-10,t.add(g),t.onBeforeRender=e=>{let t=a.quality===`performance`||a.fx===`low`,r=a.fx===`off`;n.level.value=r?0:t?.64:a.fx===`high`?1.13:1,n.density.value=i.clamp(e.domElement.height/880,.92,1.56),o.setDrawRange(0,r?5e3:t?13e3:h)}}function v(e={}){let t=h(),r={tex:f(t),intensity:f(1),tint:f(new n(.88,1,1)),motion:f(0),chamber:f(0),level:f(1),density:f(1)},i=new a(new l(360,44,32),new c({side:1,depthWrite:!1,depthTest:!1,uniforms:r,vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:g}));i.renderOrder=-12,_(i,r,e);let{intensity:o,tint:s,motion:u}=r;return{sky:i,intensity:o,tint:s,motion:u,chamber:r.chamber,dispose:()=>t.dispose()}}export{v as n,h as t};