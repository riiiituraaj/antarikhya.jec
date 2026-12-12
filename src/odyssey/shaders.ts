// Screen coordinates are measured in viewport heights. Each body uses an
// off-axis projection so a large limb stays circular at the edge of a shot.
export const vertex = `#version 300 es
void main(){
 vec2 p = vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(p*2.-1.,0.,1.);
}`;

export const fragment = `#version 300 es
precision highp float;
out vec4 outputColor;
uniform vec2 resolution, pointer, pan;
uniform sampler2D dayMap,nightMap,cloudMap,normalMap,lunarMap,gasMap,ringMap,skyMap,stars,veil;
uniform sampler2D atlasMap;
uniform vec3 atlas,atlasLight;
uniform mat3 atlasRotation;
uniform float world, surfaceMode, hideRings, showAxis;
uniform vec3 axisPole;
uniform vec3 subject;
uniform vec3 earth,moon,saturn,hole;
uniform mat3 eRot,mRot,sRot;
uniform vec3 sun, light, marker;
uniform float eclipse,clockTime, dawn, gasLight, mist, dim, focus, lensTilt, roll, quality, focal;
const float pi=3.14159265;
mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float sat(float a){return clamp(a,0.,1.);}
float sq(float x){return x*x;}
vec2 sphereUV(vec3 n){
 return vec2(.5+atan(n.x,n.z)/(2.*pi),.5-asin(clamp(n.y,-1.,1.))/pi);
}
// Use periodic UV derivatives to avoid the dark mip seam at the antimeridian.
vec3 sampleMap(sampler2D tex,vec2 uv){
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 dx.x-=round(dx.x);dy.x-=round(dy.x);
 return textureGrad(tex,uv,dx,dy).rgb;
}
vec3 normalAt(vec2 v,float f){
 float rho=min(length(v),1.);
 float angle=asin(min(1.,rho*sqrt((f*f+1.)/(f*f+rho*rho))))-atan(rho,f);
 return vec3(v*(sin(angle)/max(rho,.00001)),cos(angle));
}
// The optical grade and additive glow are authored in display space.
vec3 displayColor(vec3 linearRGB){
 return mix(12.92*linearRGB,1.055*pow(linearRGB,vec3(1./2.4))-.055,step(vec3(.0031308),linearRGB));
}
vec3 shadeEarth(vec2 p,vec3 sky){
 vec2 v=(p-earth.xy)/earth.z;
 float r=length(v),h=(r-1.)*earth.z;
 float f=focal/earth.z;
 vec2 direction=normalize(v+.00001);
 float brightness=mix(.08+.92*sat(dot(direction,sun.xy)*1.5),.75+.25*direction.y,dawn);
 float airScale=min(.023,.032*earth.z);
 float air=h/airScale;
 float distanceFromSun=(direction.x-.155)*earth.z;
 float warm=exp(-abs(distanceFromSun)*6.)*dawn;
 vec3 blue=vec3(.11,.45,1.);
 float edgeWidth=max(.5*fwidth(r),.5/resolution.y);
 float coverage=1.-smoothstep(1.-edgeWidth,1.+edgeWidth,r);
 vec3 surfaceColor=sky;
 if(r<1.+edgeWidth){
  vec3 n=normalAt(v,f);
  vec3 axis=eRot*n;
  vec2 uv=sphereUV(axis);
  vec3 albedo=displayColor(sampleMap(dayMap,uv));
  vec3 night=displayColor(sampleMap(nightMap,uv));
  vec2 wind=uv+vec2(.00012*clockTime,.001);
  float clouds=sampleMap(cloudMap,wind).r;
  float shade=quality>.5?sampleMap(cloudMap,wind+vec2(.0006,-.001)).r:clouds;
  float detail=quality>.5?sampleMap(cloudMap,wind*vec2(4.,3.)+.1).r:clouds;
  float relief=quality>.5?sampleMap(normalMap,uv).g-.5:0.;
  float incidence=dot(n,sun);
  float noon=smoothstep(-.06,.55,incidence);
  float lit=pow(max(incidence,0.),.58);
  float ocean=smoothstep(.05,.23,albedo.b-albedo.r);
  vec3 halfVector=normalize(sun+normalize(vec3(-v,f)));
  float spec=pow(sat(dot(n,halfVector)),65.)*ocean;
  vec3 surface=mix(albedo*vec3(.89,.89,.85),albedo*vec3(.24,.45,.67),ocean);
  float cloudShape=sat(pow(clouds,.8)*(.84+detail*.45)+(clouds-shade)*.36);
  vec3 terrain=mix(surface*(1.-shade*.46+relief*.45),vec3(.96,.98,1.),cloudShape);
  vec3 day=terrain*(.04+lit*1.27)+spec*vec3(.65,.75,.95)*(1.-clouds);
  float grazing=exp(min(0.,h)*6.);
  vec3 nightside=vec3(.005,.012,.029)+vec3(.10,.25,.49)*(.2+grazing)*
   (albedo.g*.22+cloudShape*(.52+grazing*.76));
  float city=sat((night.r-night.b*.63-.026)*1.52);
  vec3 lights=vec3(1.,.55,.19)*pow(city,1.14)*2.15+vec3(.18,.34,.46)*pow(city,3.);
  nightside+=lights*(1.-clouds*.52)*(1.-grazing*.64);
  surfaceColor=mix(nightside,day,noon);
  surfaceColor+=brightness*vec3(.045,.20,.49)*exp(air*.59);
  surfaceColor+=vec3(.13,.36,.72)*exp(air*2.75)*brightness;
  surfaceColor+=vec3(.65,.56,.41)*warm*grazing*grazing*(.33+cloudShape);
  float pin=length(axis-marker)*earth.z*resolution.y;
  if(marker!=vec3(0.) && pin<10.){
   surfaceColor*=.23;
   surfaceColor+=vec3(1.,.8,.47)*(1.-smoothstep(2.,3.,pin)+exp(-sq(pin-7.)));
  }
 }
 vec3 atmosphereColor=sky+brightness*(blue*.46*exp(-air*1.48)+vec3(.04,.15,.38)*exp(-air*.29));
 vec3 color=mix(atmosphereColor,surfaceColor,coverage);
 color+=brightness*vec3(.47,.77,1.)*exp(-abs(air)*6.);
 color=mix(color,vec3(.99,.76,.47)+vec3(.51,.45,.41)*exp(-abs(air)),warm*exp(-abs(air)*.4));
 vec2 delta=p-(earth.xy+earth.z*vec2(.155,.9879));
 float d=length(delta);
 float glare=.95*exp(-d*59.)+.27*exp(-d*11.)+.86*exp(-d*190.);
 glare+=.33*exp(-abs(delta.y)*850.-abs(delta.x)*9.);
 return color+dawn*glare*vec3(1.48,.88,.45);
}
vec3 shadeMoon(vec2 v,float radius){
 vec3 n=normalAt(v,focal/radius);
 vec2 uv=sphereUV(mRot*n);
 vec3 sampleColor=displayColor(sampleMap(lunarMap,uv));
 float l=sampleColor.r;
 vec2 delta=vec2(.00042,0.);
 vec2 bump=vec2(sampleMap(lunarMap,uv+delta).r,sampleMap(lunarMap,uv+delta.yx).r);bump=displayColor(vec3(bump,0.)).rg-l;
 vec3 normal=normalize(n+transpose(mRot)*vec3(-bump.x,bump.y,0.)*.95);
 float diffuse=sat(dot(normal,light)) * smoothstep(-.1,.1,dot(n,light));
 return sampleColor*vec3(.99,1.,1.04)*(.048+1.67*pow(diffuse,.55));
}
vec3 shadeSaturn(vec2 v,vec3 sky){
 float bodyRadius=length(v);
 float edgeWidth=max(.5*fwidth(bodyRadius),.5/resolution.y);
 float coverage=1.-smoothstep(1.-edgeWidth,1.+edgeWidth,bodyRadius);
 float f=focal/saturn.z;
 float distanceToBody=sqrt(f*f+1.);
 vec3 camera=vec3(0.,0.,distanceToBody);
 vec3 ray=normalize(vec3(v,-f));
 vec3 pole=transpose(sRot)*vec3(0.,1.,0.);
 vec3 lamp=normalize(vec3(-.85,.52,gasLight));
 float t=-dot(camera,pole)/(dot(ray,pole)+.000001);
 vec3 point=camera+ray*t;
 float radius=length(point);
 vec3 bodyColor=sky;
 float front=1000.;
 if(bodyRadius<1.+edgeWidth){
  vec3 n=normalAt(v,f);
  front=length(camera-n);
  vec2 uv=sphereUV(sRot*n);
  vec3 band=displayColor(sampleMap(gasMap,uv));
  float shadowDistance=-dot(n,pole)/(dot(lamp,pole)+.000001);
  float ringR=length(n+lamp*shadowDistance);
  float shade=(shadowDistance>0. && ringR>1.18 && ringR<2.34)?texture(ringMap,vec2((ringR-1.18)/1.16,.5)).a:0.;
  float lit=pow(sat(dot(lamp,n)),.59);
  bodyColor=band*(vec3(.048,.04,.041)+lit*(1.09-.84*shade*(1.-hideRings))*vec3(1.09,1.,.91));
  bodyColor+=vec3(.068,.05,.039)*exp(-abs(dot(pole,n))*3.);
 }
 vec3 color=mix(sky,bodyColor,coverage);
 if(hideRings<.5 && t>0. && t<front && radius>1.18 && radius<2.34){
  vec4 ring=texture(ringMap,vec2((radius-1.18)/1.16,.5));
  float along=dot(point,lamp);
  float shadow=along<0.?smoothstep(.94,1.025,length(point-lamp*along)):1.;
  vec3 tint=vec3(1.37,1.22,1.09)*(.14+.86*shadow);
  color=mix(color,displayColor(ring.rgb)*tint,sat(ring.a*1.27));
 }
 return color;
}
// Rocky relief is a luminance gradient. Atmospheric motion is illustrative.
vec3 atlasBody(vec2 p,vec3 sky){
 vec2 v=(p-atlas.xy)/atlas.z;
 vec3 pole=transpose(atlasRotation)*vec3(0.,1.,0.);
 float flatten=world==5.?.065:world==6.?.023:world==7.?.017:0.;
 v+=pole.xy*dot(pole.xy,v)*flatten/(1.-flatten);
 float r=length(v);
 float edge=r-1.;
 float edgeWidth=max(.5*fwidth(r),.5/resolution.y);
 float coverage=1.-smoothstep(1.-edgeWidth,1.+edgeWidth,r);
 float t=clockTime;
 float angle=atan(v.y,v.x);
 if(world==1.){
   float wisps=sin(angle*39.+.6*sin(15.*angle+t*.11)+edge*3.)*.06+.09*sin(angle*9.-.14*t);
   vec3 halo=vec3(1.,.48,.16)*(.65*exp(-abs(edge)*39.)+.26*exp(-abs(edge)*(5.+wisps*12.)));
   vec3 outsideColor=sky+halo;
   if(r>=1.+edgeWidth)return outsideColor;
   vec3 n=normalAt(v,focal/atlas.z);
   vec2 uv=sphereUV(atlasRotation*n);
   uv.x+=.00035*t*sq(uv.y-.5);
   uv+=.0018*sin(n.xy*52.+vec2(.31,-.22)*t+sin(n.yx*23.));
   vec3 fire=displayColor(sampleMap(atlasMap,uv));
   float grain=sampleMap(atlasMap,uv*vec2(5.,3.)+vec2(t*.0005,.1)).g;
   float filament=sin(uv.y*1550.+grain*3.+sin(uv.x*150.)*4.+t*.5);
   vec3 surfaceColor=(fire*vec3(1.08,.94,.83)+vec3(.07,.03,.013))*(.78+.16*n.z+.18*grain+.022*filament)+halo*.37;
   return mix(outsideColor,surfaceColor,coverage);
 }
 bool cloud=world==3. && surfaceMode<.5;
 vec3 air=world==2.|| (world==3.&&!cloud)?vec3(0.):world==3.?vec3(.97,.69,.32):world==4.?vec3(.56,.25,.12):world==5.?vec3(.6,.41,.27):vec3(.26,.63,.84);
 float glow=exp(-abs(edge)*(cloud?32.:69.))*(.05+.27*sat(dot(normalize(v+.00001),atlasLight.xy)));
 vec3 outsideColor=sky+air*glow;
 if(r>=1.+edgeWidth)return outsideColor;
 vec3 n=normalAt(v,focal/atlas.z);
 vec3 point=atlasRotation*n;
 vec2 uv=sphereUV(point);
 if(world>=5.)uv.x+=.00075*t*sin(point.y*26.);
 vec3 albedo=displayColor(sampleMap(atlasMap,uv));
 float incidence=dot(atlasLight,n);
 float diffuse=incidence;
 if(world==2.||world==4.){
   vec2 d=vec2(.00052,0.);
   vec2 grad=vec2(sampleMap(atlasMap,uv+d).r,sampleMap(atlasMap,uv+d.yx).r);
   grad-=sampleMap(atlasMap,uv).r;
   diffuse+=dot(atlasLight,transpose(atlasRotation)*vec3(-grad.x,grad.y,0.))*(world==2.?2.3:1.3);
   albedo*=world==2.?vec3(1.14,1.04,.94):vec3(1.03,1.,.96);
 }else if(cloud){
   vec2 wind=uv+vec2(t*.004,.036*sin(point.x*4.+point.z*3.)*point.y);
   float vapor=sampleMap(cloudMap,wind).r*.65+sampleMap(cloudMap,wind*vec2(2.,1.)+vec2(t*.002,0.)).r*.35;
   albedo=mix(vec3(.79,.61,.37),vec3(1.,.96,.84),.42+.55*vapor+.085*sin(wind.y*50.));
 }else if(world==7.)albedo=mix(albedo,vec3(.55,.77,.86),.48);
 float noon=pow(sat(diffuse),cloud?.39:world>=5.?.5:.64)*smoothstep(-.055,.05,incidence);
 vec3 surfaceColor=albedo*(.042+noon*(world==2.?1.6:1.18))+air*(glow+.17*pow(1.-n.z,3.)*sat(incidence+.4));
 return mix(outsideColor,surfaceColor,coverage);
}
float bands(float r,float a){
 float phi=a+clockTime*.12/(.05+r*r);
 float dust=texture(veil,vec2(phi/pi,.5+r*.068)).r;
 return .65+.14*sin(288.*r+sin(6.*phi+4.*r))+.085*sin(766.*r+sin(9.*phi))+dust*3.;
}
vec3 blackHole(vec2 v,vec3 background){
 float r=length(v), a=atan(v.y,v.x);
 float thickness=.14+lensTilt*.065;
 float disk=length(vec2(v.x,v.y/thickness));
 float arc=length(vec2(v.x,v.y*(v.y>0.?1.:1.48)));
 float back=smoothstep(.264,.283,arc)*exp(-max(0.,arc-.28)*21.)*smoothstep(.003,.15,abs(v.y));
 float surface=smoothstep(.24,.36,disk)*exp(-max(0.,disk-.34)*3.3)*(v.y<0.?1.:smoothstep(.265,.28,r));
 float doppler=1.-.53*sin(2.6*v.x);
 float glow=(surface*bands(disk,a)+back*bands(arc*1.7,a))*doppler;
 float haze=.15*exp(-abs(disk-.36)*3.)+.13*exp(-abs(r-.27)*12.);
 vec3 heat=mix(vec3(.95,.32,.11),vec3(1.,.82,.61),sat(glow*.81));
 vec3 col=background*smoothstep(.264,.272,r)+heat*(glow+haze);
 col+=vec3(.96,.73,.51)*exp(-abs(r-.268)*540.)*.75;
 return mix(background,col,1.-smoothstep(1.2,2.,r));
}
void main(){
 vec2 p=(gl_FragCoord.xy-.5*resolution)/resolution.y;
 vec2 lens=rotate(.14+lensTilt*.28)*(p-hole.xy)/max(.0001,hole.z);
 vec2 space=rotate(roll)*p;
 if(hole.z>0.)space-=(p-hole.xy)*.11/max(.045,dot(lens,lens));
 vec2 st=space+pan;
 vec2 field=rotate(-.35)*(space*.45+pan*.6)+vec2(.52,.48)+pointer*.009;
 vec3 dust=texture(skyMap,field).rgb;
 vec3 cloud=texture(veil,rotate(.61)*space*.36+vec2(.49,.51)+pan+pointer*.02).rgb;
 vec3 sky=vec3(.007,.013,.031)+dust*vec3(.37,.5,.78)+cloud*vec3(.21,.29,.46);
 if(mist>0.){
  vec2 uv=rotate(.41)*(space+pointer*.017)*vec2(.42,.66)+vec2(.63,.49);
  float fold=texture(skyMap,uv).r;
  float ridge=texture(veil,uv+fold*.11).b;
  vec3 spun=texture(skyMap,uv+vec2(-ridge*.35,.08+fold*.11)).rgb;
  vec3 color=mix(vec3(.32,.48,.92),vec3(1.16,.51,.28),smoothstep(.02,.25,fold+space.x*.08));
  vec2 filament=rotate(-.73)*(space+pointer*.036)*vec2(.25,.62)+vec2(.57,.49);
  float vapor=texture(veil,filament).b;
  float knots=texture(skyMap,filament+vec2(vapor*.2,-vapor*.53)).r;
  float warm=smoothstep(-.1,.55,space.x);
  vec3 cloudTint=mix(vec3(.26,.35,.74),vec3(1.38,.74,.37),warm);
  sky+=mist*(spun*color*1.8+cloud*vec3(.54,.31,.86)+dust*.46+cloudTint*max(0.,knots*1.65+vapor*.86-.055));
 }
 vec3 points=texture(stars,st*.54+pointer*.005).rgb;
 points+=texture(stars,st*.29+pointer*.018+.4).bgr*(.49+.07*sin(clockTime+p.x*18.));
 sky+=points;
 sky*=1.-dim*.78;
 sky+=vec3(1.,.74,.46)*focus*(exp(-length(p-vec2(0.,.19))*18.)*.24+exp(-length(p-vec2(0.,.19))*350.)*2.);
 if(atlas.z>.0001)sky=atlasBody(p,sky);
 if(hole.z>0. && length(lens)<2.)sky=blackHole(lens,sky);
 if(saturn.z>0. && length(p-saturn.xy)<saturn.z*3.)sky=shadeSaturn((p-saturn.xy)/saturn.z,sky);
 if(moon.z>0.){
  vec2 moonPosition=(p-moon.xy)/moon.z;
  float radius=length(moonPosition);
  float edgeWidth=max(.5*fwidth(radius),.5/resolution.y);
  float coverage=1.-smoothstep(1.-edgeWidth,1.+edgeWidth,radius);
  if(coverage>0.)sky=mix(sky,shadeMoon(moonPosition,moon.z),coverage);
 }
 if(earth.z>.0001)sky=shadeEarth(p,sky);
 if(showAxis>.5 && subject.z>.001){
  vec2 local=(p-subject.xy)/subject.z;
  float line=abs(dot(local,vec2(-axisPole.y,axisPole.x)));
  if(abs(dot(local,axisPole.xy))<1.23 && length(local)<1.26 && length(axisPole.xy)>.05)
    sky=mix(sky,vec3(1.,.86,.64),.88*(1.-smoothstep(.0,1.6/(resolution.y*subject.z),line/length(axisPole.xy))));
 }
 sky*=1.-.20*smoothstep(.35,1.2,length(p));
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 outputColor=vec4(sky*(1.-eclipse)+(grain-.5)*.012,1.);
}`;
