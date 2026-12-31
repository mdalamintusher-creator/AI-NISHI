// Sculpt the helix, antihelix, concha and lobe as a continuous folded surface.
const earCache17=new Map()
function ear17(head,side,tone,big){
 if(!renderer.isWebGLRenderer){
 shape(head,oval,tone,side*.108,-.021,-.003,.032,.062,.033)
 return
 }
 const key=side+':'+tone
 if(!earCache17.has(key)){
 const xyz=[],color=[],index=[],stride=33
 for(let j=0;j<=10;j++){
 const r=j/10
 for(let i=0;i<stride;i++){
 const a=i*Math.PI/16,x=Math.cos(a),y=Math.sin(a),bowl=Math.exp(-((r-.29)**2)/.035)
 const ridge=Math.exp(-((r-.82)**2)/.012)+.47*Math.exp(-((r-.53)**2)/.008)*(.7+.3*y)
 const lift=.014+.005*ridge-.0035*bowl-.012*Math.pow(r,12)
 xyz.push(side*(lift+.004*y*r),.033*y*r,.018*x*r*(1+.18*y)-.006*r*y)
 const shade=.86+.16*ridge-.32*bowl-.07*r**8
 color.push(shade*1.05,shade*.965,shade*.94)
 if(i&&j){let k=j*stride+i;index.push(k-stride-1,k-1,k,k-stride-1,k,k-stride)}
 }
 }
 const g=new T.BufferGeometry()
 g.setIndex(index);g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.computeVertexNormals()
 earCache17.set(key,new T.Mesh(g,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,color:tone,roughness:.65})))
 }
 const ear=earCache17.get(key).clone()
 ear.position.set(side*(big?.122:.102),-.021,-.001);ear.rotation.y=-side*.37
 shape(head,oval,tone,ear.position.x,-.022,-.001,.023,.060,.032)
 head.add(ear)
}
function resolution17(){
 const scale=prefs.quality||1
 if(prefs.detail17==='fine')return Math.min(1.6,1.27*scale)
 if(prefs.detail17==='lite')return .72*scale
 return scale*(matchMedia('(pointer:coarse)').matches&&innerWidth<1000?.82:1)
}
function weave17(m,zone){
 if(['palm','scales','hand','skin'].includes(zone))return
 m.emissiveIntensity=.115
 m.bumpScale=.0022
 m.onBeforeCompile=s=>{
 s.uniforms.damp17=wet15
 s.fragmentShader='uniform float damp17;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 vec2 yarn=vMapUv*vec2(295.,176.);
 float close17=1.-smoothstep(.22,.65,length(fwidth(yarn)));
 float weave=sin(yarn.x*6.283)*cos(yarn.y*6.283);
 diffuseColor.rgb*=1.+.075*weave*close17;
 float seams17=sin(vMapUv.x*48.+2.5*sin(vMapUv.y*11.));
 float rainPatch=clamp(.45+.19*seams17+.12*sin(vMapUv.y*23.+seams17),0.,1.)*damp17;
 roughnessFactor=clamp(roughnessFactor-.34*rainPatch,.34,.91);
 diffuseColor.rgb*=1.-.16*rainPatch;
 `)
 }
}
// Dynamic ground occlusion in road metres. The shader follows actual feet on sloping geometry.
const footMasks17=Array.from({length:12},()=>new T.Vector4(0,0,0,0))
const stepClock17={value:0},budget17={value:1},plant17=new T.Vector3()
function shadows17(){
 if(!renderer.isWebGLRenderer)return
 stepClock17.value=clock
 budget17.value=prefs.detail17==='lite'?0:1
 let cursor=0
 const contact=(x,z,size,amount)=>{
 if(cursor<footMasks17.length)footMasks17[cursor++].set(x,z,size,amount)
 }
 for(const a of [avatar16,...units.map(u=>u.rig)]){
 if(!a)continue
 const r=a.root.position
 contact(r.x,r.z,.49*a.root.scale.x,.56)
 if(a===avatar16&&a.bones)for(const b of a.bones){
 b.foot.getWorldPosition(plant17)
 const lift=plant17.y+1.46-height16(plant17.x,-plant17.z)-.084
 contact(plant17.x,plant17.z,.18,.68*sat9(1-lift*4))
 }
 }
 for(const u of fallen)contact(u.wx,-u.ws,.62,.49)
 if(case16.visible)contact(case16.position.x,case16.position.z,.57,.62)
 for(;cursor<footMasks17.length;cursor++)footMasks17[cursor].w=0
}
function pavement17(m){
 if(m.userData.contact17)return
 m.userData.contact17=true
 const base=m.onBeforeCompile,cache=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>cache+'-street17'
 m.onBeforeCompile=function(s,r){
 base.call(this,s,r);horizon18(s)
 Object.assign(s.uniforms,{masks17:{value:footMasks17},now17:stepClock17,wet17:wet15,high17:budget17})
 s.vertexShader='varying vec2 surface17;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nsurface17=(modelMatrix*vec4(transformed,1.)).xz;')
 s.fragmentShader='varying vec2 surface17;uniform vec4 masks17[12];uniform float wet17,high17,now17;\n'+s.fragmentShader
 s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
 float ao17=1.;
 for(int k=0;k<12;k++){
 vec4 c=masks17[k];vec2 d=(surface17-c.xy)*vec2(1.,.83);
 float w=clamp(1.-dot(d,d)/max(c.z*c.z,.00001),0.,1.);
 ao17*=1.-c.w*w*w;
 }
 if(high17>.5&&wet17>.01){
 vec2 tile=surface17*1.72;
 vec2 seed=fract(sin(vec2(dot(floor(tile),vec2(73.2,35.8)),dot(floor(tile),vec2(21.9,76.2))))*674.23);
 float age=fract(now17*1.32+seed.x*5.);
 float radius=length(fract(tile)-.29-.42*seed);
 float wave=1.-smoothstep(.008,.032,abs(radius-age*.26));
 float ripple=wave*(1.-age)*smoothstep(.0,.13,age)*step(.53,seed.y);
 outgoingLight+=wet17*ripple*vec3(.063,.089,.102)*(1.-smoothstep(3.,10.,length(vViewPosition)));
 }
 float distance17=length(vViewPosition);
 float horizon17=smoothstep(9.,28.,distance17);
 float curb17=smoothstep(3.4,6.5,abs(surface17.x));
 outgoingLight=mix(outgoingLight*(1.-.7*curb17),vec3(.018,.032,.046),max(.94*horizon17,.59*curb17))*ao17;
 #include <opaque_fragment>`)
 }
 m.needsUpdate=true
}
// Enamel signboards generated once for each district.
const signs17=new Map()
function board17(label,x,y,z,angle,warm){
 const key=label+warm
 if(!signs17.has(key)){
 const c=document.createElement('canvas');c.width=640;c.height=178
 const g=c.getContext('2d')
 g.fillStyle=warm?'#531f17':'#113934';g.fillRect(0,0,640,178)
 g.strokeStyle=warm?'#f4c277':'#96b7a1';g.lineWidth=5;g.strokeRect(7,7,626,164)
 g.fillStyle='#fff2ca';g.textAlign='center';g.font='bold 76px "Noto Sans Bengali", sans-serif'
 g.fillText(label,320,110,578)
 for(let i=0;i<1200;i++){
 g.fillStyle=i%3?'#1d141238':'#ffeacc16'
 g.fillRect((137*i+11*i*i)%641,71*i%179,i%13+1,i%3+1)
 }
 for(const u of [20,620])for(const v of [20,158]){
 g.fillStyle='#14191d';g.beginPath();g.arc(u,v,6,0,7);g.fill()
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 signs17.set(key,new T.Mesh(new T.PlaneGeometry(2.32,.647),new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.42,roughness:.36,metalness:.13})))
 }
 const o=signs17.get(key).clone()
 o.position.set(x,y-1.46,z);o.rotation.y=angle;roadside13.add(o)
}
function streets17(beam,add,pier,wild){
 if(wild)return
 for(const side of [-1,1]){
 const z=side===-1?-4.8:-12.65,x=side*4.88
 beam(0x243039,[x,0,z],[x,4.8,z],.063)
 beam(0x243039,[x,3.36,z],[x-side*1.83,3.36,z],.039)
 const angle=-side*.62,center=x-side*.91
 for(const j of [-1,1]){
 const tx=center+j*.8*Math.cos(angle),tz=z-j*.8*Math.sin(angle)
 beam(0x243039,[tx,3.36,z],[tx,3.36,tz],.018)
 beam(0x243039,[tx,3.36,tz],[tx,3.18,tz],.019)
 }
 board17(side<0?(pier?'লঞ্চঘাট':level===1?'ইটভাটা':'বাজার রোড'):(pier?'নৌ টার্মিনাল':'সতর্কতা'),center,2.88,z,angle,side>0)
 }
 const wire=(t,i)=>[-4.88+9.76*t,4.64-.074*i-(.62+i*.105)*4*t*(1-t),-4.8-7.85*t+.09*i*Math.sin(Math.PI*t)]
 for(let i=0;i<3;i++)for(let j=0;j<15;j++)beam(0x171a1d,wire(j/15,i),wire((j+1)/15,i),.012)
 for(const t of [.24,.76]){
 const [x,y,z]=wire(t,2)
 beam(0x282829,[x,y,z],[x,y-.2,z],.02)
 add(pipe13,0x272727,x,y-.22,z,.14,.073,.14)
 add(pipe13,0xffe4a3,x,y-.29,z,.061,.09,.061)
 glows13.push(point13(roadside13,x,y-1.75,z,0xffa453,1.45))
 }
}
// Ballistic hit droplets stay in world coordinates as the camera turns.
const drips17=[],dropMatrix17=new T.Object3D()
let flecks17
function resetEffects17(){
 drips17.length=0
 if(!renderer.isWebGLRenderer)return
 if(!flecks17){
 const mat=new T.MeshStandardMaterial({color:0x851522,roughness:.26,metalness:.07})
 flecks17=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),mat,192)
 flecks17.instanceMatrix.setUsage(T.DynamicDrawUsage)
 flecks17.frustumCulled=false
 }
 flecks17.count=0;cast.add(flecks17)
}
function scatter17(u,y){
 const height=clamp16((u.y-y)/Math.max(1,u.h),.26,.88)*(u.big?2.6:1.8)
 const a=Math.atan2(u.wx-player16.x,u.ws-player16.s)
 const count=prefs.detail17==='lite'?7:u.hp<=0?24:12
 for(let i=0;i<count;i++){
 const angle=a+Math.sin((i+u.slot)*13.52)*1.7,speed=.72+1.73*(i%7)/7
 const vx=Math.sin(angle)*speed,vz=-Math.cos(angle)*speed
 drips17.push({x:u.wx,z:-u.ws,y:height16(u.wx,u.ws)-1.46+height,vx,vz,vy:1.05+Math.cos(i*4)*1.43,r:.007+.013*(i%5)/5,age:0,land:0})
 }
 if(drips17.length>192)drips17.splice(0,drips17.length-192)
}
function effects17(dt){
 if(!flecks17)return
 let count=0
 for(let i=drips17.length-1;i>=0;i--){
 const b=drips17[i]
 b.age+=dt
 if(!b.land){
 b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=(b.vy-4.905*dt)*dt;b.vy-=9.81*dt
 const floor=height16(b.x,-b.z)-1.45
 if(b.y<floor){b.y=floor;b.land=b.age}
 }
 const r=b.r
 if(b.land){
 const age=b.age-b.land
 if(age>4){drips17.splice(i,1);continue}
 const size=r*(1+2*sat9(age*5))*sat9(4-age)
 dropMatrix17.scale.set(size,.003,size*.76)
 dropMatrix17.rotation.set(0,b.vx,0)
 }else{
 dropMatrix17.scale.set(r,r*(1.2+Math.abs(b.vy)*.45),r)
 dropMatrix17.quaternion.setFromUnitVectors(up13,plant17.set(b.vx,b.vy,b.vz).normalize())
 }
 dropMatrix17.position.set(b.x,b.y,b.z);dropMatrix17.updateMatrix()
 flecks17.setMatrixAt(count++,dropMatrix17.matrix)
 }
 flecks17.count=count
 if(count)flecks17.instanceMatrix.needsUpdate=true
}
const finishes17=new Map()
function prop17(grip,id,tool,len){
 const trim=[0xc6a35e,0x9d8578,0x997345,0x76736b,0x628798,0x867b73,0x939d9b][-1-id]||0x928377
 function inset(c,x,y,z,w,h,l){
 const o=shape(grip,block,c,x,y,z,w,h,l)
 if(!finishes17.has(c))finishes17.set(c,new T.MeshStandardMaterial({color:c,metalness:.62,roughness:.33}))
 o.material=finishes17.get(c);return o
 }
 inset(0x3a4143,0,.045,.023,.054,.067,tool===1?.194:.214)
 inset(0x13171c,0,.083,-.031,.044,.013,.023)
 inset(trim,0,.079,len-.025,.009,.015,.016)
 for(const side of [-1,1]){
 inset(trim,side*.028,.045,.013,.003,.006,.056)
 for(let j=0;j<5;j++)inset(0x121417,side*.028,.053,-.061+j*.008,.003,.033,.004).rotation.x=.18
 }
 tube12(grip,[0,.054,len-.032],[0,.054,len+.002],.024,.022,0x171b1d,true)
 tube12(grip,[0,.054,len+.002],[0,.054,len+.004],.014,.014,0x040606)
 if(tool!==1){
 for(let i=0;i<5;i++)tube12(grip,[0,.019,.226+i*.023],[0,.019,.234+i*.023],.034,.034,0x34241b)
 inset(0x222326,0,.063,-.273,.067,.112,.021)
 }
}
// Broken masonry shared by all ten arenas. The collision footprint stays unchanged.
const rubbleForms17=[]
function debris17(x,s,j){
 if(!renderer.isWebGLRenderer)return
 if(!rubbleForms17.length)for(let k=0;k<5;k++){
 const g=new T.DodecahedronGeometry(.5,2),pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
 const a=pos.getX(i),b=pos.getY(i),c=pos.getZ(i)
 const scale=.96+.14*Math.sin(7*a+3*k)*Math.cos(b*9+k)+.057*Math.cos(26*c+15*a)
 pos.setXYZ(i,scale*a,scale*(b-.18*a),scale*c)
 }
 g.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({color:[0x654235,0x53443a,0x655850,0x6e4d39,0x443e35][k],map:grain16.rough,normalMap:grain16.normal,normalScale:new T.Vector2(.81,.81),roughness:.79})
 scan18(mat,4,1,1);rubbleForms17.push(new T.Mesh(g,mat))
 }
 for(let k=0;k<11;k++){
 const o=rubbleForms17[(k+j)%5].clone(),a=k*2.39+j,d=k<4?.28:.49+.25*Math.sin(k*2.4+j)
 const xx=x+d*Math.cos(a),z=s+d*Math.sin(a)
 const h=k===2?.97:k<4?.48:.09+.14*Math.abs(Math.cos(a))
 o.position.set(xx,height16(xx,z)-1.46+h*.32,-z)
 o.rotation.set(.32*Math.sin(a),a,.25*Math.cos(a))
 o.scale.set(k<4?.76:.31,h,k<4?.64:.22)
 o.userData.height18=o.scale.y;debrisMeshes18.push(o);o.castShadow=k<4;o.receiveShadow=true;cast.add(o)
 }
}
const glowKey17=new T.PointLight(0xffc399,0,7)
function searchLight17(){
 const p=player16
 const sin=Math.sin(p.view),cos=Math.cos(p.view)
 glowKey17.position.set(p.x+sin*1.9-cos*1.35,1.04,-p.s-cos*1.9-sin*1.35)
 glowKey17.intensity=7.4+.53*Math.sin(clock*3.7)
}
