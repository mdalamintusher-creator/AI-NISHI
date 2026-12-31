// Lazy GPU upload. Retain the original procedural fallback until all three tiles decode.
const scanData18=[],scanUsers18=[]
function scan18(mat,i,u,v){
 if(!renderer.isWebGLRenderer)return
 const apply=()=>{
 const [color,normal,arm]=scanData18[i].map(image=>{
 const texture=new T.Texture(image)
 texture.wrapS=texture.wrapT=T.RepeatWrapping
 texture.repeat.set(u,v);texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 texture.needsUpdate=true
 return texture
 })
 color.colorSpace=T.SRGBColorSpace
 mat.map=color;mat.normalMap=normal;mat.roughnessMap=arm;mat.aoMap=arm
 mat.aoMapIntensity=.78;mat.bumpMap=null
 mat.normalScale.setScalar([.62,.57,.82,.91,.87,.57,.58][i])
 mat.roughness=[.63,.78,.73,.98,.84,.94,.68][i]
 if(i<4)mat.color.setHex([0xcbd7e2,0xb7b6bc,0xb3c0b8,0xd6b7a2][i])
 if(i===4)mat.color.setHex(0xb8b4ac)
 mat.needsUpdate=true;mat.userData.scanned=i+1
 }
 if(scanData18[i])apply()
 else (scanUsers18[i]??=[]).push(apply)
}
function installScans18(packed){
 if(!renderer.isWebGLRenderer)return
 window.scansReady18=Promise.all(packed.map(async(row,i)=>{
 const ims=row.map(src=>{const im=new Image();im.src=src;return im})
 await Promise.all(ims.map(im=>im.decode()))
 scanData18[i]=ims
 for(const fn of scanUsers18[i]||[])fn()
 scanUsers18[i]=[]
 }))
}
// Apply the same projection and crop as Three's background pass at the road perimeter.
function horizon18(shader){
 shader.uniforms.plate18={value:skyTex}
 shader.uniforms.plateMatrix18={value:skyTex.matrix}
 shader.vertexShader='varying vec4 proj18;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nproj18=gl_Position;')
 shader.fragmentShader='uniform sampler2D plate18;uniform mat3 plateMatrix18;varying vec4 proj18;\n'+shader.fragmentShader
 shader.fragmentShader=shader.fragmentShader.replace('#include <colorspace_fragment>',`
 #include <colorspace_fragment>
 vec2 p18=proj18.xy/proj18.w*.5+.5;
 vec3 photo18=texture2D(plate18,(plateMatrix18*vec3(p18,1.)).xy).rgb;
 float dissolve18=max(smoothstep(8.5,18.,distance17),smoothstep(4.7,9.,abs(surface17.x)));
 gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(vec4(photo18,1.)).rgb,dissolve18);
 `)
}
// A weathered passenger coach, kept outside the playable platform.
function coach18(add,beam){
 const paint=0x20423d,cream=0xa9a48a,steel=0x282e2f
 for(let i=0;i<3;i++){
 const z=2.5-i*6
 add(block,paint,-6.82,1.54,z,2.15,2.44,5.94)
 add(block,0x444949,-6.82,2.83,z,2.24,.18,5.96)
 add(block,cream,-5.728,.84,z,.052,.13,5.9)
 add(block,0x881f16,-5.728,.72,z,.057,.056,5.9)
 for(let j=0;j<4;j++){
 const t=z+j*1.42-2.18
 add(block,cream,-5.71,1.84,t,.082,1.09,1.19)
 add(block,i===1&&j===1?0xffe4a3:0x0b181a,-5.65,1.84,t,.05,.98,1.08)
 for(const h of [1.54,1.73,1.92,2.11])beam(steel,[-5.6,h,t-.56],[-5.6,h,t+.56],.016)
 add(block,steel,-5.6,1.84,t,.029,1.02,.046)
 }
 for(const s of [-1,1]){
 beam(steel,[-5.61,.47,z+s*2.87],[-5.61,2.53,z+s*2.87],.035)
 add(pipe13,steel,-6,.17,z+s*1.87,.41,.22,.41,new T.Quaternion().setFromAxisAngle(up13.clone().set(0,0,1),Math.PI*.5))
 }
 }
}
const torch18=new T.SpotLight(0xffe5be,48,16,.475,.83,1.58)
function light18(){
 const a=player16.view,x=player16.x,z=-player16.s
 const dx=Math.sin(a),dz=-Math.cos(a)
 torch18.position.set(x-.42*dz+dx*.6,.23,z+.42*dx+dz*.6)
 torch18.target.position.set(x+dx*6,-.21,z+dz*6)
 torch18.intensity=45+Math.min(26,player16.shot*145)
}
const locks18=new Map()
function strands18(mane,id,long){
 if(id>=0||!renderer.isWebGLRenderer)return
 if(!locks18.has(id)){
 const p=[],c=[],idx=[]
 let seed=391-id*61
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const point=(a,f,offset,bend)=>{
 const pos=mane.geometry.attributes.position
 const col=(a/(2*Math.PI)+8)%1*96,row=Math.max(0,Math.min(18.999,f*19))
 const i=Math.floor(col),j=Math.floor(row),k=j*97+i
 const mix=r=>new T.Vector3().fromBufferAttribute(pos,r).lerp(new T.Vector3().fromBufferAttribute(pos,r+1),col-i)
 const v=mix(k).lerp(mix(k+97),row-j)
 const n=new T.Vector3(v.x,Math.max(0,v.y)*.85,v.z+.01).normalize()
 return v.addScaledVector(n,offset).addScaledVector(new T.Vector3(1,0,0),bend)
 }
 for(let n=0;n<440;n++){
 const a=rnd()*Math.PI*2,front=Math.cos(a)>.52
 const start=rnd()*.74,stop=Math.min(1,start+.29+rnd()*.5)
 const fine=n%4===0,w=(fine?.00042:.00123)*(.55+rnd())
 const turn=(rnd()-.62)*.39,phase=rnd()*6.28,shade=.009+rnd()**3*.032
 const swell=(long?.005:.013)*(.25+rnd()),tail=(long?.012:.018)*rnd()
 for(let t=0;t<=10;t++){
 const u=t/10,f=start+(stop-start)*u
 const angle=a+turn*u+.043*Math.sin(4*u+phase)
 const v=point(angle,f,.0006+Math.sin(Math.PI*u)*swell,front?-.018*Math.sin(u*Math.PI):0)
 if(f>.87)v.y-=tail*((f-.87)/.13)**2
 const r=w*(.065+.94*Math.pow(Math.sin(u*Math.PI),.65))
 const startIdx=p.length/3
 for(const d of [-1,1]){
 p.push(v.x+Math.cos(angle)*r*d,v.y+d*r*.21,v.z-Math.sin(angle)*r*d)
 c.push(shade*.99,shade*.84,shade*.79)
 }
 if(t)idx.push(startIdx-2,startIdx-1,startIdx,startIdx,startIdx-1,startIdx+1)
 }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
 geo.setIndex(idx);geo.computeVertexNormals()
 const strands=new T.Mesh(geo,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.52}))
 locks18.set(id,strands)
 }
 if(prefs.detail17!=='lite')mane.add(locks18.get(id).clone())
}
const debrisMeshes18=[]
function depth18(){
 for(const m of debrisMeshes18){
 const d=Math.abs(m.position.z+player16.s)
 const f=1-ease16((d-8.8)/5.2)
 m.visible=f>.001
 m.scale.y=m.userData.height18*f
 }
}
function preloadCast18(){
 for(const [i,src] of [...foes,...bosses].entries()){
 if(sheets.has(i+7))continue
 const im=new Image();im.src=src;sheets.set(i+7,im)
 }
}
const collars18=new Map()
function tailor18(neck,spine,id,skin){
 if(!renderer.isWebGLRenderer||id>=0)return
 const color=id===-3?0x842f28:0xad772f
 if(!collars18.has(id)){
 const fabric=new T.MeshStandardMaterial({color,roughness:.79,bumpMap:pores15(512),bumpScale:.0008})
 const group=new T.Group()
 if(id===-1){
 const geo=new T.CylinderGeometry(.088,.109,.046,46,1,true,.27,Math.PI*2-.54)
 const band=new T.Mesh(geo,fabric);const rgb=[];const pos=geo.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);const v=(.75+.21*Math.sin(29*x)+.07*Math.cos(220*x)+.12*Math.sin(y*60))*(.94+.18*Math.cos(41*z));rgb.push(v,v,v);pos.setY(i,y-.016*Math.max(0,z*10)**3)}geo.setAttribute("color",new T.Float32BufferAttribute(rgb,3));fabric.vertexColors=true
 fabric.side=T.DoubleSide
 band.position.y=.598
 group.add(band)
 for(const s of [-1,1]){
 const edge=new T.Mesh(new T.TorusGeometry(.088,.0007,5,56,Math.PI*1.36),new T.MeshStandardMaterial({color:0x896735}))
 edge.position.y=.619+s*.002;edge.rotation.set(-Math.PI/2,0,-Math.PI/2+1.005)
 group.add(edge)
 }
 }
 const tube=new T.CylinderGeometry(.074,.079,.205,48,16,true)
 const p=tube.attributes.position,colors=[]
 for(let k=0;k<p.count;k++){
 const y=p.getY(k),x=p.getX(k),z=p.getZ(k)
 const tendon=Math.exp(-(((Math.abs(x)-.044-y*.24)/.012)**2))
 const base=sat9((-y-.017)/.081),front=sat9(z/.078)
 const open=id===-2||id===-3
 p.setX(k,x*(1+.33*base*base-.038*Math.exp(-((y/.04)**2))))
 p.setY(k,y-(open?.043:.019)*front*base)
 p.setZ(k,z*(1+.19*base)+front*(.005*tendon+.004*Math.exp(-((y/.024)**2)))+.007*base)

 const shade=.72+.086*tendon-.32*sat9((y+.015)/.083)-.14*base*(1-front)+.044*Math.sin(x*43)
 colors.push(shade,shade*.96,shade*.93)
 }
 tube.setAttribute('color',new T.Float32BufferAttribute(colors,3));tube.computeVertexNormals()
 const n=new T.Mesh(tube,new T.MeshStandardMaterial({color:skin,roughness:.77,vertexColors:true,bumpMap:pores15(512),bumpScale:.00034}))
 n.position.set(0,.625,.004);group.add(n)
 neckline19(group,id)
 collars18.set(id,group)
 }
 spine.add(collars18.get(id).clone())
}
function coachFinish18(mat,color){
 if(mat.userData.coach18)return
 if(color===0x20423d||color===0xa9a48a||color===0x881f16){
 mat.userData.coach18=true;mat.metalness=.31
 scan18(mat,6,1.8,1)
 }else if(color===0x0b181a){
 mat.metalness=.4;mat.roughness=.13;mat.color.setHex(0x162736)
 }
}
