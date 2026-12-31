// Distances in metres. Preserve the native weapon grip pivot on every hero.
const builds19=[
 [1,1,1,1],[.96,.97,.97,1.025],[1.05,1.045,1.08,1],
 [.839,.89,.88,1.11],[.806,.852,.858,1.14],[.969,.979,.975,1.015],[1.019,1.012,1.02,.99]]
function proportion19(a){
 const [x,y,z,h]=builds19[-a.id-1]
 a.body.scale.set(x,y,z)
 a.head.scale.set(h*y/x,h,h*y/z)
 if(a.id===-4||a.id===-5){
 for(const b of a.bones){b.hand.scale.setScalar(.95);b.foot.scale.setScalar(.965)}
 }
}
const occlusion19=new Map()
function ambient19(mesh,zone){
 const g=mesh.geometry
 if(!g.attributes.uv||!renderer.isWebGLRenderer)return
 const key=g.uuid+zone
 if(!occlusion19.has(key)){
 const geo=g.clone(),p=geo.attributes.position,values=[]
 for(let i=0;i<p.count;i++){
 const x=Math.abs(p.getX(i)),y=p.getY(i),z=Math.abs(p.getZ(i))
 const pocket=(a,b)=>Math.exp(-((a/b)**2))
 let ao=1
 if(zone==='torso')ao-=.41*pocket(y-.577,.047)*pocket(x,.147)+.26*pocket(y-.373,.117)*pocket(x-.19,.052)+.18*pocket(y-.018,.06)
 if(zone==='arms')ao-=.27*pocket(y+.32,.074)+.24*pocket(y,.09)*pocket(z,.051)
 if(zone==='legs')ao-=.24*pocket(y+.39,.092)+.17*pocket(y,.09)
 values.push(ao,ao,ao)
 }
 if(zone==='legs'&&g===thigh){
 for(let i=0;i<p.count;i++){
 const y=p.getY(i),fade=sat9((y+.13)/.19)
 p.setXYZ(i,p.getX(i)*(1-.21*fade),y-.078*fade*fade,p.getZ(i)*(1-.26*fade))
 }
 geo.computeVertexNormals()
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(values,3))
 occlusion19.set(key,geo)
 }
 mesh.userData.wardrobe19=g
 mesh.geometry=occlusion19.get(key)
 mesh.material.vertexColors=true
}
function dressAO19(a){
 if(a.id>=0)return
 finish19(a)
 a.body.traverse(o=>{
 if(!o.isMesh)return
 if(o.geometry===shirt)ambient19(o,'torso')
 if(o.geometry===sleeve||o.geometry===fore)ambient19(o,'arms')
 if(o.geometry===thigh||o.geometry===calf)ambient19(o,'legs')
 })
}

const shoes19=new Map()
function finish19(a){
 if(!renderer.isWebGLRenderer)return
 if(!shoes19.has(a.id)){
 const leather=new T.MeshStandardMaterial({color:a.id===-1?0x4a3124:a.id===-2?0x321d25:0x24242a,roughness:.58,bumpMap:pores15(512),bumpScale:.0014})
 const thread=new T.MeshStandardMaterial({color:a.id===-1?0x97704e:0x666367,roughness:.84})
 const seams=new T.Group()
 const seam=(points,r)=>{
 const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
 seams.add(new T.Mesh(new T.TubeGeometry(curve,14,r,5),thread))
 }
 seam([[-.069,-.059,.119],[-.053,-.027,.116],[0,-.012,.107],[.053,-.027,.116],[.069,-.059,.119]],.0015)
 for(let j=0;j<3;j++){
 const y=.027-j*.012,z=.106+j*.023
 seam([[-.038,y-.012,z-.009],[0,y+.003,z],[.038,y-.012,z+.009]],.003)
 }
 shoes19.set(a.id,{leather,seams})
 }
 for(const b of a.bones){
 const {leather,seams}=shoes19.get(a.id)
 const cuff=b.elbow.children.find(m=>m.geometry===trunk&&Math.abs(m.position.y+.284)<.001)
 if(cuff){
 const sleeveMat=b.elbow.children.find(m=>m.geometry===fore)?.material
 if(sleeveMat){
 cuff.material=sleeveMat.clone()
 cuff.material.vertexColors=false
 cuff.material.color.setScalar(.66)
 cuff.scale.set(.099,.034,.098)
 }
 }
 const upper=b.foot.children.find(o=>o.geometry===boot)
 if(upper){upper.material=leather;b.foot.add(seams.clone())}
 }
 if(a.id===-4||a.id===-5){
 const textile=new T.MeshStandardMaterial({color:a.id===-5?0x292641:0x243143,bumpMap:pores15(512),bumpScale:.002,roughness:.83})
 for(const m of a.spine.children)if(m.geometry===oval&&m.position.z<-.15)m.material=textile
 const piping=new T.CatmullRomCurve3([[-.192,.25,-.23],[-.154,.45,-.227],[0,.536,-.235],[.154,.45,-.227],[.192,.25,-.23]].map(v=>new T.Vector3(...v)))
 a.spine.add(new T.Mesh(new T.TubeGeometry(piping,28,.005,6),new T.MeshStandardMaterial({color:0x898374})))
 shape(a.spine,block,0xb7a479,.105,.225,-.322,.012,.047,.007)
 shape(a.spine,block,0x966446,0,.371,-.302,.079,.052,.006)
 }
}

// Cloned vertex buffers must keep their wardrobe identity in rear views.
function rear19(a,runner){
 a.body.traverse(o=>{
 if(!o.isMesh)return
 const source=o.userData.wardrobe19||o.geometry
 if(source===shirt){
 clothe(o,a.id,'back')
 o.material.vertexColors=!!o.geometry.attributes.color
 }
 if(source===hem)clothe(o,a.id,'backHem')
 if(source===wrap)clothe(o,a.id,'backWrap')
 if(runner&&source===thigh&&[-1,-5,-6].includes(a.id)){
 o.position.y=-.348;o.scale.set(.66,.295,.63)
 }
 })
}

// Diffuse skin under the slate key. Individual base tones keep the ear,
// wrist and neck from inheriting the same orange material for every hero.
const tones19=[0xbd8a73,0x976653,0xaa7661,0xb87d63,0xc99278,0xbb8469,0xab7966]

function neckline19(group,id){
 if([-1,-2,-6].includes(id))return
 const color=[0,0x29315b,0x582332,0xc3c6ce,0xd0d7df,0x174554,0x393d46][-1-id]
 const band=new T.MeshStandardMaterial({color,roughness:.84,side:T.DoubleSide,bumpMap:pores15(512),bumpScale:.0006})
 const pos=[],uv=[],tri=[],shades=[]
 for(let i=0;i<=44;i++){
 const u=i/44,t=.29+u*(Math.PI*2-.58),x=Math.sin(t),z=Math.cos(t)
 const lapel=Math.max(0,z)**4
 for(let j=0;j<=4;j++){
 const v=j/4,r=.081+.022*v+.009*v*v
 const value=.63+.16*Math.cos(4.4*v)+.07*Math.sin(21*t)+.055*Math.cos(39*t+v*.6)+.075*x
 shades.push(value,value,value)
 pos.push(x*r*(1+.25*v),.619-.053*v-.072*lapel-.013*x*x*v,z*r+.003+.016*lapel*v)
 uv.push(u,v)
 if(i&&j){const k=i*5+j;tri.push(k-6,k-5,k,k-6,k,k-1)}
 }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Float32BufferAttribute(shades,3));band.vertexColors=true
 g.setIndex(tri);g.computeVertexNormals()
 group.add(new T.Mesh(g,band))
}
