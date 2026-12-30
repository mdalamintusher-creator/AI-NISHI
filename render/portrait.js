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
function skin16(mat){
 mat.clearcoat=.42;mat.clearcoatRoughness=.24
 mat.roughness=.88;mat.emissiveIntensity=.085
 mat.bumpMap=pores15(1024);mat.bumpScale=.00056
 mat.customProgramCacheKey=()=> 'cheek16'
 mat.onBeforeCompile=shader=>{
 shader.uniforms.rain16=wet15
 shader.vertexShader='varying vec3 local16;varying float closed16;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocal16=position;closed16=0.;\n#ifdef USE_MORPHTARGETS\nclosed16=position.x<0.?morphTargetInfluences[0]:morphTargetInfluences[1];\n#endif\n')
 shader.fragmentShader='varying vec3 local16;varying float closed16;uniform float rain16;\nfloat patch16(vec2 d,vec2 w){vec2 p=d/w;return exp(-dot(p,p));}\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 h16=vec2(abs(local16.x),local16.y);
 float front16=smoothstep(.015,.085,local16.z);
 vec2 ocular=h16-vec2(.044,.008);
 float lens16=front16*patch16(ocular,vec2(.021,.008));
 float irisDist=length(ocular*vec2(1.,1.23));
 float ring16=smoothstep(.005,.007,irisDist)*(1.-smoothstep(.008,.010,irisDist));
 diffuseColor.rgb*=1.-lens16*(.33*ring16+.26*smoothstep(-.001,.006,ocular.y));
 vec2 eyeOffset16=vec2(ocular.x*sign(local16.x),ocular.y);
 float light16=patch16(eyeOffset16-vec2(-.003,.002),vec2(.00135,.00105));
 diffuseColor.rgb+=vec3(.72,.85,.91)*light16*front16*(1.-closed16);
 float lid16=(1.-smoothstep(.78,1.12,length(ocular/vec2(.026,.011))))*front16;
 vec3 flesh16=texture2D(map,vMapUv-vec2(0.,.068*length(dFdy(vMapUv))/max(length(dFdy(local16)),.0001)*.34)).rgb;
 float edge16=.005-.009*closed16;
 float cover16=smoothstep(edge16-.002,edge16+.001,ocular.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,flesh16*(.75-.5*exp(-abs(ocular.y-edge16)*1200.)),closed16*lid16*cover16);
 float side16=(1.-smoothstep(.041,.085,local16.z))*(1.-smoothstep(-.04,.012,h16.y));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.31,.15,.083),.84*side16);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.29,.13,.067),vec3(.019,.013,.016),smoothstep(-.091,-.058,h16.y)),1.-smoothstep(-.018,.025,local16.z));
 float socket16=patch16(h16-vec2(.044,.013),vec2(.030,.015));
 float fold16=patch16(h16-vec2(.024-(h16.y+.05)*.5,-.068),vec2(.003,.024));
 float shade16=.27*socket16+.25*patch16(h16-vec2(.014,-.054),vec2(.013,.005))+.18*patch16(h16-vec2(0.,-.097),vec2(.031,.006))+.115*fold16;
 float moisture16=front16*rain16*min(1.,.69*patch16(h16-vec2(.01,.063),vec2(.067,.028))+.86*patch16(h16-vec2(.057,-.027),vec2(.03,.017))+patch16(h16-vec2(0.,-.04),vec2(.018,.024)));
 diffuseColor.rgb*=1.-front16*shade16-.24*(1.-smoothstep(-.147,-.118,h16.y));
 `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor-=.39*moisture16+.49*lens16*(1.-closed16);').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat*=moisture16+1.5*lens16*(1.-closed16);').replace('#include <opaque_fragment>','outgoingLight+=vec3(.063,.018,.009)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);\n#include <opaque_fragment>')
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
 mat.needsUpdate=true
}
