import{Mesh as e,RepeatWrapping as t,ShaderMaterial as n,SphereGeometry as r,TextureLoader as i,Vector3 as a}from"./three.module-CeVBJVoU.js";import{t as o}from"./solar-V53oOFfj.js";var s=a,c=Math.PI/180;function l(e,t){let n=Math.cos(e*c);return new s(n*Math.cos(t*c),Math.sin(e*c),-n*Math.sin(t*c))}var u=`
 varying vec3 eye,N,pos,solarView;
 varying vec2 st;
 uniform vec3 sun;
 void main(){
   vec4 view=modelViewMatrix*vec4(position,1.);
   eye=-view.xyz;
   N=normalMatrix*normal;
   pos=normal;
   st=uv;
   solarView=normalize(normalMatrix*sun);
   gl_Position=projectionMatrix*view;
 }`,d=`
 varying vec3 eye,N,pos,solarView;
 varying vec2 st;
 uniform sampler2D day,night,wet,clouds,heightMap;
 uniform vec3 sun,umbra;
 uniform float relief,weather,lights,localTime,drift;
 float luma(vec3 c){return dot(c,vec3(.25,.65,.10));}
 float sat(float x){return clamp(x,0.,1.);}
 void main(){
    vec3 n=normalize(N),v=normalize(eye),p=normalize(pos);
    vec3 ray=normalize(mix(vec3(-.74,.68,.45),solarView,localTime));
    float ocean=texture2D(wet,st).r;
    vec3 tex=texture2D(day,st).rgb;
    float sunCos=dot(p,sun);
    float incidence=mix(.60,sunCos,localTime);
    float sunlight=smoothstep(-.115,.245,incidence);
    float warm=exp(-abs(incidence-.095)*10.0);
    float h=sat(dot(n,v)), edge=1.-h;
    vec3 longitude=normalize(vec3(p.z,0.,-p.x)+vec3(.00001,0.,0.));
    vec3 latitude=cross(p,longitude);
    vec2 slope=vec2(dot(longitude,sun),dot(latitude,sun));
    vec2 texel=vec2(1./3072.,1./1536.);
    vec2 dx=texel*slope;
    float reliefSun=texture2D(heightMap,st-dx).r-texture2D(heightMap,st+dx).r;
    float terrain=1.+clamp(2.4*reliefSun*relief,-.54,.66);
    vec3 halfV=normalize(ray+v);
    float spec=sat(dot(halfV,n));
    float glitter=pow(spec,56.)*.29+pow(spec,264.)*.43;
    float blue=dot(tex,vec3(.06,.43,.51));
    vec3 sea=vec3(.012,.057,.094)+blue*vec3(.19,.59,.77)+tex*vec3(.075,.13,.22);
    float landGrey=luma(tex);
    vec3 rock=mix(vec3(landGrey),tex,.67)*vec3(.85,.91,.98);
    vec3 pigment=mix(rock,sea,ocean);
    vec3 dazzle=vec3(.97,.86,.71)*glitter*ocean*(.28+.72*sunlight);
    float direct=.33+.81*pow(max(0.,incidence),.65);
    vec3 daylight=(pigment*terrain*direct+dazzle)*(vec3(.92,.97,1.)+vec3(.18,.05,-.12)*warm);

    // The higher cloud sample lags its shadow at low solar angles. A second
    // shifted lookup catches the sunlit edges of storm systems at low cost.
    vec2 air=st+vec2(drift*(.84+.22*cos(17.*st.y)),.0007*sin(st.x*31.416+drift*44.));
    float vapor=texture2D(clouds,air).r;
    float shadow=texture2D(clouds,air+dx*(3.1+7.*warm)).r;
    float loft=texture2D(clouds,air+dx*1.5).r;
    float cover=weather*(.35*vapor+.69*smoothstep(.012,.91,vapor));
    float cloudLight=clamp(.72+.42*(vapor-loft)+.15*vapor,.36,1.);
    daylight*=1.-weather*.38*shadow;
    vec3 cirrus=mix(vec3(.99,.76,.62),vec3(.84,.91,.99),1.-warm*.84);
    daylight=mix(daylight,cirrus*(.54+.63*direct)*cloudLight,cover*.94);

    // The source night raster includes blue terrain. Warm-channel extraction
    // keeps city lights distinct from it, even at lower mip levels.
    vec3 nightTex=texture2D(night,st).rgb;
    vec3 citySoft=texture2D(night,st,2.6).rgb;
    float cities=max(0.,nightTex.r-.42*nightTex.b-.008);
    float spill=max(0.,citySoft.r-.43*citySoft.b-.011);
    vec3 unlit=vec3(.006,.012,.028)+pigment*vec3(.085,.166,.225)+nightTex*vec3(.041,.106,.19);
    unlit+=cover*vec3(.031,.053,.075);
    unlit+=(vec3(1.,.76,.54)*pow(cities,.77)*2.42+vec3(.98,.58,.25)*spill*1.21)*lights*(1.-cover*.42);
    vec3 rgb=mix(unlit,daylight,sunlight);

    // Forward scattering, an opal core to the illuminated limb, and a warm
    // penumbra. Keep fill on the dark side low enough to silhouette the disc.
    float sunward=smoothstep(-.39,.73,incidence);
    float facing=sat(.5-.5*dot(v,ray));
    float shaft=pow(facing,3.);
    float rim=pow(edge,3.);
    vec3 scatter=mix(vec3(.10,.28,.59),vec3(.17,.47,.79),sunward);
    rgb+=vec3(.009,.044,.071)*sunlight;
    rgb+=vec3(.022,.069,.15)*exp(-abs(incidence+.095)*8.);
    rgb+=vec3(.11,.079,.063)*warm*sunlight*(.27+.73*edge);
    rgb+=scatter*(.12+.73*sunward+shaft*.45)*(.45*rim+.43*pow(edge,8.));
    rgb+=vec3(.70,.88,1.)*(.17+sunward*.78+shaft*.32)*pow(edge,14.);
    float transit=1.-smoothstep(.045,.31,distance(p,umbra));
    rgb*=1.-.95*transit;
    rgb=rgb/(1.+max(vec3(0.),rgb-.76)*.66);
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
    gl_FragColor=vec4(rgb+(grain-.5)*.014,1.);
 }`;function f(t){let i=new n({uniforms:t,side:1,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform vec3 sun;
      varying vec3 ray,centre,illum;
      void main(){
        vec4 view=modelViewMatrix*vec4(position,1.);
        centre=modelViewMatrix[3].xyz/length(modelViewMatrix[0].xyz);
        illum=normalize(normalMatrix*sun);
        ray=view.xyz;
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      uniform float localTime;
      varying vec3 ray,centre,illum;
      void main(){
        vec3 r=normalize(ray);
        vec3 tang=r*dot(r,centre)-centre;
        float d=length(tang),e=max(0.,d-1.);
        float facing=dot(tang/max(.001,d),illum);
        float edge=mix(.74,smoothstep(-.35,.90,facing),localTime);
        float forward=pow(max(dot(r,illum),.0),4.);
        float power=.18+.97*edge+.31*forward;
        vec3 c=vec3(.21,.60,1.)*exp(-e*104.)*.64+
               vec3(.72,.89,1.)*exp(-e*305.)*.46+
               vec3(.13,.38,.71)*exp(-e*26.)*.43+
               vec3(.14,.38,.57)*exp(-e*8.)*.20;
        c+=vec3(.41,.24,.16)*forward*exp(-e*13.);
        gl_FragColor=vec4(c*power,1.-smoothstep(.19,.31,e));
      }`});return new e(new r(1.32,96,58),i)}async function p(){let a=new i,c=await Promise.all([`earth_day.jpg`,`earth_night.jpg`,`earth_water.png`,`earth_clouds.png`,`earth-elevation.jpg`].map(async e=>{let n=await a.loadAsync(`./earth/`+e);return n.wrapS=t,n.anisotropy=4,n})),p=Object.fromEntries([`day`,`night`,`wet`,`clouds`,`heightMap`,`sun`,`relief`,`weather`,`lights`,`localTime`].map((e,t)=>[e,{value:c[t]??1}]));p.drift={value:0},p.umbra={value:new s};let m=new e(new r(1,192,128),new n({vertexShader:u,fragmentShader:d,uniforms:p})),h=f(p);h.renderOrder=-7,m.add(h);let g=()=>{let e=o();p.sun.value=l(e.latitude,e.longitude)};return g(),{earth:m,uniforms:p,now:g,dispose(){c.forEach(e=>e.dispose()),h.removeFromParent(),h.geometry.dispose(),h.material.dispose()}}}export{p as i,c as n,l as r,s as t};