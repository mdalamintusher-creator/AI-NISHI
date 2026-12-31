// Distances in head-local metres. Texture crops and selfies share the same geometry.
const slate16=new T.HemisphereLight(0x2b3238,0x1e1916,1.2)
stage.add(slate16)
const fill16=stage.children.find(v=>v.isHemisphereLight&&v!==slate16)
function portraitLight16(){
 const view=state==='studio'
 fill16.intensity=view?.61:1.12
 moon.position.set(-5.6,4.2,2.75);moon.intensity=view?2.32:2.1
 rim.position.set(3.1,1.8,-3)
 if(view){rim.color.set(viewerLight?0xe85d1a:0x899eb9);rim.intensity=viewerLight?4.9:1.2}
 else rim.intensity=3.2
 lamp15.position.set(view?2.1:-1.35,.43,view?-3.5:-2)
}
function skin16(mat,id=-1){
 mat.clearcoat=.42;mat.clearcoatRoughness=.24
 mat.roughness=.88;mat.emissiveIntensity=id>=0?.19:.024
 mat.bumpMap=pores15(1024);mat.bumpScale=.00056
 mat.customProgramCacheKey=()=> 'cheek16'
 mat.onBeforeCompile=shader=>{
 shader.uniforms.rain16=wet15
 shader.uniforms.tone19={value:new T.Color(tones19[-1-id]||0x827764)}
 shader.vertexShader='varying vec3 local16;varying float closed16;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocal16=position;closed16=0.;\n#ifdef USE_MORPHTARGETS\nclosed16=position.x<0.?morphTargetInfluences[0]:morphTargetInfluences[1];\n#endif\n')
 shader.fragmentShader='uniform vec3 tone19;uniform mat3 mapTransform;varying vec3 local16;varying float closed16;uniform float rain16;\nfloat patch16(vec2 d,vec2 w){vec2 p=d/w;return exp(-dot(p,p));}\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 h16=vec2(abs(local16.x),local16.y);
 float front16=smoothstep(.015,.085,local16.z);
 vec2 ocular=h16-vec2(.044,.008);
 float lens16=front16*patch16(ocular,vec2(.021,.008));
 float irisDist=length(ocular*vec2(1.,1.23));
 float pupil19=1.-smoothstep(.0023,.0042,irisDist);
 float ring16=smoothstep(.005,.007,irisDist)*(1.-smoothstep(.008,.010,irisDist));
 diffuseColor.rgb*=1.-lens16*(.16*pupil19+.42*ring16+.26*smoothstep(-.001,.006,ocular.y));
 vec2 eyeOffset16=vec2(ocular.x*sign(local16.x),ocular.y);
 float light16=patch16(eyeOffset16-vec2(-.003,.002),vec2(.00135,.00105));
 diffuseColor.rgb+=vec3(.85,.93,1.)*light16*front16*(1.-closed16);
 float lid16=(1.-smoothstep(.78,1.12,length(ocular/vec2(.026,.011))))*front16;
 vec3 flesh16=texture2D(map,vMapUv-vec2(0.,.068*length(dFdy(vMapUv))/max(length(dFdy(local16)),.0001)*.34)).rgb;
 float edge16=.005-.009*closed16;
 float cover16=smoothstep(edge16-.002,edge16+.001,ocular.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,flesh16*(.75-.5*exp(-abs(ocular.y-edge16)*1200.)),closed16*lid16*cover16);
 // Reproject the cheek rather than stretching the background behind the ear.
 float jaw17=1.-smoothstep(-.138,-.052,local16.y);
 float temple17=max(1.-smoothstep(.004,.140,local16.z),smoothstep(.022,.075,h16.x+.010*jaw17)*(1.-.985*patch16(h16-vec2(.042,.014),vec2(.038,.027))));
 vec2 crop17=vec2(mapTransform[0][0],mapTransform[1][1]);
 vec2 center17=mapTransform[2].xy+.5*crop17;
 vec2 cheek17=center17+crop17*vec2(sign(local16.x)*.187,-.111);
 vec3 base17=texture2D(map,cheek17).rgb*.46+
 texture2D(map,cheek17+crop17*vec2(.018,-.029)).rgb*.27+
 texture2D(map,cheek17+crop17*vec2(-.023,.016)).rgb*.27;
 float hairline17=smoothstep(.024,.069,local16.y+.21*max(0.,.064-local16.z));
 float beard17=1.-smoothstep(-.13,-.061,local16.y);
 vec2 wrap18=vec2(sign(local16.x)*(.184+.095*clamp((.092-local16.z)*9.,0.,1.)),clamp((local16.y-.019)*1.72+.31*(local16.z-.06),-.24,-.053));
 vec3 cheek18=texture2D(map,center17+wrap18*crop17).rgb;
 vec3 profile17=mix(base17,cheek18,.16*(1.-smoothstep(-.052,.003,h16.y)))*vec3(1.04,.986,.948)*(.94-.19*beard17);
 profile17*=.945+.12*patch16(h16-vec2(.071,-.029),vec2(.029,.025))-.12*patch16(h16-vec2(.097,-.029),vec2(.014,.026));
 float pore19=fract(sin(dot(floor(local16.xy*1230.+local16.z*420.),vec2(43.13,26.43)))*3243.231);
 profile17*=1.+(pore19-.5)*.078*(1.-smoothstep(.0006,.002,length(fwidth(local16))));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(profile17,vec3(.014,.011,.013),hairline17),temple17);
 float jawShade19=1.-smoothstep(-.126,-.057,h16.y);
 float soft17=temple17*temple17*(3.-2.*temple17);
 float warm19=soft17*(1.-hairline17)*(.42*(1.-smoothstep(.012,.081,local16.z))+.28*jawShade19);
 diffuseColor.rgb=mix(diffuseColor.rgb,tone19*(.88-.25*jawShade19),warm19);
 float roots17=smoothstep(.065,.093,h16.x)*(1.-smoothstep(.038,.082,local16.z));
 float stubble17=smoothstep(.009,.035,local16.y+.012*sin(local16.z*43.)+.003*sin(local16.z*535.));
 float sideburn17=patch16(vec2(local16.z,h16.y)-vec2(.042,.015),vec2(.015,.042));
 float mask17=roots17*max(stubble17,sideburn17);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.009,.011),mask17);
 float nape17=1.-smoothstep(-.068,.004,local16.z);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(profile17*.71,vec3(.012,.009,.013),smoothstep(-.10,-.064,h16.y)),nape17);
 float socket16=patch16(h16-vec2(.044,.013),vec2(.030,.015));
 float fold16=patch16(h16-vec2(.024-(h16.y+.05)*.5,-.068),vec2(.003,.024));
 float shade16=.27*socket16+.25*patch16(h16-vec2(.014,-.054),vec2(.013,.005))+.18*patch16(h16-vec2(0.,-.097),vec2(.031,.006))+.115*fold16;
 float moisture16=front16*rain16*min(1.,.69*patch16(h16-vec2(.01,.063),vec2(.067,.028))+.86*patch16(h16-vec2(.057,-.027),vec2(.03,.017))+patch16(h16-vec2(0.,-.04),vec2(.018,.024)));
 diffuseColor.rgb*=1.-front16*shade16-.24*(1.-smoothstep(-.147,-.118,h16.y));
 `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor-=.39*moisture16+.49*lens16*(1.-closed16);').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat*=moisture16+1.5*lens16*(1.-closed16);').replace('#include <opaque_fragment>','float wrap19=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);outgoingLight+=diffuseColor.rgb*vec3(.35,.132,.074)*wrap19*front16;outgoingLight+=vec3(.084,.028,.014)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);\n#include <opaque_fragment>')
 }
}
function hair16(mane){
 const mat=mane.material
 if(mat.userData.fringe)return
 mat.userData.fringe=true
 const c=document.createElement('canvas');c.width=1024;c.height=128
 const g=c.getContext('2d')
 for(let x=0;x<c.width;x++){
 const end=127-5*(1+Math.sin(x*1.37))+3*Math.sin(.051*x)
 const f=g.createLinearGradient(0,96,0,end)
 f.addColorStop(0,'white');f.addColorStop(.7,'#a0a0a0');f.addColorStop(1,'black')
 g.fillStyle=f;g.fillRect(x,0,1,128)
 }
 mat.alphaMap=new T.CanvasTexture(c);mat.alphaTest=.09;mat.transparent=true;mat.roughness=.54
 mat.onBeforeCompile=s=>{
 s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 vec2 hairUV=vAlphaMapUv;
 float lock17=hairUV.x*370.+.85*sin(hairUV.y*5.+hairUV.x*44.);
 float fiber17=sin(lock17*6.283)+.45*sin(11.3*lock17);
 float weight17=1.-smoothstep(.12,.55,fwidth(lock17));
 diffuseColor.rgb*=1.+.29*weight17*fiber17;
 roughnessFactor=clamp(.52+.05*weight17*fiber17+.08*sin(lock17*.39),.34,.68);
 `)
 }
 mat.needsUpdate=true
}
