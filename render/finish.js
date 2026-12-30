const leaves16=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.83})
leaves16.onBeforeCompile=s=>{
 s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 back16=normalize(mat3(viewMatrix)*vec3(-.55,.54,-.5));
 float transmission16=pow(max(0.,dot(normalize(vViewPosition),-back16)),3.);
 outgoingLight+=diffuseColor.rgb*vec3(.74,1.,.29)*(.085+transmission16)*(1.-abs(dot(normal,back16)));
 #include <opaque_fragment>`)
}
function roadway16(){
 let random16=87415
 const rnd=()=>((random16=random16*16807%2147483647)/2147483647)
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d'),pixels=g.createImageData(512,512)
 for(let i=0;i<512*512;i++){
 const v=143+45*rnd()+13*rnd()
 pixels.data.set([v,v,v,255],i*4)
 }
 g.putImageData(pixels,0,0)
 for(let i=0;i<95;i++){
 const x=rnd()*512,y=rnd()*512,r=5+rnd()*67
 const glow=g.createRadialGradient(x,y,1,x,y,r)
 glow.addColorStop(0,i%2?'#2424215e':'#fff4d844');glow.addColorStop(1,'#00000000')
 g.fillStyle=glow;g.fillRect(x-r,y-r,2*r,2*r)
 }
 for(let i=0;i<13;i++){
 let x=rnd()*512,y=rnd()*512,a=rnd()*6.28
 g.beginPath();g.moveTo(x,y)
 for(let j=0;j<32;j++){a+=(rnd()-.5)*1.13;x+=Math.sin(a)*rnd()*7;y+=Math.cos(a)*rnd()*7;g.lineTo(x,y)}
 g.lineWidth=.56+rnd();g.strokeStyle='#1c1f20b0';g.stroke()
 }
 const img=g.getImageData(0,0,512,512),n=new Uint8Array(512*512*4)
 for(let i=0;i<512**2;i++){
 const get=k=>img.data[((i+k)&262143)*4]
 const vec=new T.Vector3(get(-1)-get(1),get(-512)-get(512),140).normalize()
 n.set([128+126*vec.x,128+126*vec.y,128+126*vec.z,255],4*i)
 }
 const normal=new T.DataTexture(n,512,512),rough=new T.CanvasTexture(c)
 normal.generateMipmaps=true;normal.minFilter=T.LinearMipMapLinearFilter;normal.magFilter=T.LinearFilter;normal.needsUpdate=true
 for(const tex of [normal,rough]){tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4}
 return {normal,rough}
}
const grain16=roadway16()
function roadMaterial16(m,street){
 const {normal,rough}=grain16
 m.normalMap=normal.clone();m.roughnessMap=rough.clone()
 for(const tex of [m.normalMap,m.roughnessMap]){tex.repeat.set(street?2:5.5,street?84:27.5);tex.needsUpdate=true}
 m.normalScale.set(.44,.44);m.roughness*=1.22
}
function installSky16(){
 if(!renderer.isWebGLRenderer)return
 const bytes=atob(skyRGBE16),f=new Uint16Array(bytes.length)
 for(let i=0;i<f.length;i+=4){
 const scale=Math.pow(2,bytes.charCodeAt(i+3)-128)/255
 for(let k=0;k<3;k++)f[i+k]=T.DataUtils.toHalfFloat(Math.min(12,bytes.charCodeAt(i+k)*scale*[.135,.195,.26][k]))
 f[i+3]=T.DataUtils.toHalfFloat(1)
 }
 const tex=new T.DataTexture(f,256,128,T.RGBAFormat,T.HalfFloatType)
 tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true
 const pm=new T.PMREMGenerator(renderer)
 const sky=pm.fromEquirectangular(tex)
 world.environment=stage.environment=hands.environment=sky.texture
 pm.dispose();tex.dispose()
 renderer.shadowMap.type=T.PCFSoftShadowMap
 for(const light of [moon,sun]){light.shadow.radius=3;light.shadow.normalBias=.022;light.shadow.bias=-.0006}
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:.05,far:31})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(768,768);world.add(sun.target)
}
function ageWall16(mat){
 mat.roughnessMap=grain16.rough;mat.roughness=.98
 mat.onBeforeCompile=s=>{
 s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 wall16=vMapUv*vec2(3.5,.8);
 float water16=texture2D(roughnessMap,wall16).r;
 float grime16=pow(max(0.,1.-vMapUv.y),3.);
 diffuseColor.rgb*=mix(vec3(.8,.83,.76),vec3(1.04),smoothstep(.41,.81,water16))*(1.-grime16*.25);
 `)
 }
}
const shafts16=new T.Group()
function beams16(){
 if(!renderer.isWebGLRenderer||shafts16.children.length)return
 const geo=new T.CylinderGeometry(.045,1.38,5.35,22,1,true)
 for(let j=0;j<4;j++){
 const light=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 uniforms:{color16:{value:new T.Color(j%2?0xffb370:0xaddaff)}},
 vertexShader:`varying vec2 v;varying float softness;
 void main(){v=uv;vec4 mv=modelViewMatrix*vec4(position,1.);
 softness=abs(dot(normalize(normalMatrix*normal),normalize(mv.xyz)));
 gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`uniform vec3 color16;varying vec2 v;varying float softness;
 void main(){float edge=smoothstep(.0,.25,v.y)*smoothstep(.0,.48,softness);
 gl_FragColor=vec4(color16,edge*(.011+.056*v.y*v.y));}`})
 const shaft=new T.Mesh(geo,light);shaft.rotation.z=j%2?-.32:.32;shaft.position.set(j%2?2.6:-2.6,1.24,-3.6-4.9*j);shafts16.add(shaft)
 }
}
function speedBlur16(){
 if(!renderer.isWebGLRenderer||!active16()||!player16.sprint||player16.speed<4||prefs.quality<.75)return
 const w=dust.width,h=dust.height
 fx.save()
 for(const side of [-1,1]){
 fx.save();fx.beginPath();fx.rect(side<0?0:w*.82,0,.18*w,h);fx.clip()
 for(let j=1;j<=3;j++){
 const d=j*.004
 fx.globalAlpha=.095;fx.drawImage(renderer.domElement,-w*d,-h*d,w*(1+2*d),h*(1+2*d))
 }
 fx.restore()
 }
 fx.restore()
}
