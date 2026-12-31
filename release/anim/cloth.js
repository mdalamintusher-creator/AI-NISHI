// Verlet particles in rig space, pinned per row to live bone transforms.
const textile16=new Map()
function fabric16(kind){
 if(textile16.has(kind))return textile16.get(kind)
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=256
 const g=canvas.getContext('2d'),net=kind==='net',chain=kind==='chain',braid=kind==='braid',film=kind==='film'
 if(!net&&!chain) {
 g.fillStyle=({pallu:'#1f315d',hem:'#d49d49',braid:'#1d1720',film:'#a1b3af',scarf:'#182545'})[kind]||'#705050'
 g.fillRect(0,0,128,256)
 for(let j=0;j<128;j++){g.fillStyle='rgba(5,8,14,'+(.14+.1*Math.cos(j*.3))+')';g.fillRect(j,0,1,256)}
 }
 g.strokeStyle=chain?'#978776':net?'#c2bda5':'#514039'
 if(braid||chain||net){
 for(let j=-1;j<18;j++){
 g.lineWidth=chain?15:braid?9:2;g.beginPath()
 if(chain)g.ellipse(64,16+j*32,j%2?13:37,18,0,0,7)
 else for(let k=-1;k<10;k++){let x=k*(braid?128:16);g.moveTo(x,j*16);g.lineTo(x+(braid?64:8),j*16+10);g.lineTo(x+(braid?128:16),j*16)}
 g.stroke()
 }
 }else for(let s of [0,116]){
 g.fillStyle=kind==='pallu'?'#8d222d':'#ffffff1d';g.fillRect(s,0,12,256)
 g.fillStyle=kind==='pallu'?'#d6a95e':'#faf3c224';g.fillRect(s+4,0,2,256)
 }
 if(kind==='pallu'||kind==='scarf'){
 const gold=kind==='pallu'?'#d69962':'#96b6c1'
 g.strokeStyle=gold;g.lineWidth=1;g.globalAlpha=.56
 for(let j=0;j<12;j++)for(let i=0;i<4;i++){
 const x=19+i*26+j%2*12,y=10+j*18
 g.beginPath();g.moveTo(x,y-3);g.lineTo(x+4,y);g.lineTo(x,y+3);g.lineTo(x-4,y);g.closePath();g.stroke()
 }
 g.globalAlpha=.83
 g.fillStyle=gold;for(const y of [217,221,246,250])g.fillRect(0,y,128,1)
 for(let x=0;x<128;x+=16){g.beginPath();g.moveTo(x,224);g.lineTo(x+8,242);g.lineTo(x+16,224);g.stroke()}
 g.globalAlpha=1
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:film?.21:.68,transparent:film,opacity:film?.47:1,alphaTest:net||chain?.16:0,depthWrite:!film})
 textile16.set(kind,mat);return mat
}
function clothRig16(a,id){
 const sets=[]
 function grid(kind,bone,x,y,z,w,h,cols=5,rows=8){
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h,cols,rows),fabric16(kind))
 mesh.userData.fabric=true;mesh.frustumCulled=false;a.body.add(mesh)
 const pts=[],edges=[]
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
 const pleat=kind==='pallu'||kind==='scarf'
 const origin=new T.Vector3(x+w*(i/cols-.5)*(pleat?.77:1),y-(pleat?.027*Math.abs(i/cols-.5):0),z+(pleat?.016:.004)*Math.sin(i*2))
 const n=pts.length
 pts.push({origin,j,p:new T.Vector3(),old:new T.Vector3()})
 if(i)edges.push([n-1,n,w/cols])
 if(j)edges.push([n-cols-1,n,h/rows])
 if(i&&j)edges.push([n-cols-2,n,Math.hypot(w/cols,h/rows)],[n-cols-1,n-1,Math.hypot(w/cols,h/rows)])
 }
 sets.push({mesh,pts,edges,bone,h,rows,kind,z})
 }
 if(id===-2)grid('pallu',a.spine,-.132,.491,-.119,.258,1.08,7,12)
 if(id===-5){
 grid('scarf',a.spine,-.138,.483,-.215,.145,.83)
 for(const s of [-1,1])grid('braid',a.head,s*.074,-.015,-.055,.046,.42,2,9)
 }
 if(id===-1)for(const z of [-.136,.136])grid('hem',a.hips,0,.015,z,.42,.365,8,6)
 if(id===17)grid('net',a.spine,.18,.54,-.158,.58,1.18,7,10)
 if(id===16)for(const b of a.bones)grid('chain',b.elbow,b.s*.086,-.097,.075,.081,.47,2,8)
 if([6,22,23].includes(id))for(const s of [-1,1])grid('film',a.spine,.19*s,.53,.25,.29,.81)
 if(id<0&&renderer.isWebGLRenderer){
 const mesh=a.hips.children.find(o=>o.geometry===hem||o.geometry===wrap)
 if(mesh){
 a.drape19={mesh,rest:mesh.geometry.attributes.position}
 mesh.userData.wardrobe19=mesh.geometry
 mesh.geometry=mesh.geometry.clone()
 for(const set of sets)if(set.kind==='hem')set.mesh.visible=false
 }
 }
 a.fabric16=sets;a.acc16=0;a.time16=0
}
function clothStep16(a,dt,speed=0,turn=0){
 if(!a.fabric16?.length){drape19(a);return}
 if(!renderer.isWebGLRenderer){for(const set of a.fabric16)set.mesh.visible=false;return}
 a.body.updateWorldMatrix(true,true)
 const inverse=a.body.matrixWorld.clone().invert()
 const point=(bone,x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(bone.matrixWorld).applyMatrix4(inverse)
 const balls=[[point(a.spine,0,.31,0),.207],[point(a.hips,0,0,0),.205]]
 for(const b of a.bones){
 balls.push([point(b.arm,0,0,0),.112])
 for(let j=0;j<3;j++)balls.push([point(b.leg,0,-.096-j*.134,0),.126])
 }
 if(a.id===-5)balls.push([point(a.spine,0,.28,-.165),.221])
 const delta=new T.Vector3(),fixed=1/60
 a.acc16=Math.min(.084,a.acc16+dt)
 const steps=Math.floor(a.acc16/fixed)
 a.acc16-=steps*fixed;a.time16+=steps*fixed
 const drag=clamp16((speed-(a.lastSpeed16||0))*.0015,-.006,.006)
 a.lastSpeed16=speed
 for(const set of a.fabric16){
 const {mesh,pts,edges,bone,h,rows,z}=set
 const local=inverse.clone().multiply(bone.matrixWorld)
 for(const q of pts)if(!q.j||!set.ready){
 q.p.copy(q.origin).applyMatrix4(local);q.p.y-=q.j*h/rows;q.old.copy(q.p)
 }
 set.ready=true
 for(let k=0;k<steps;k++){
 for(const q of pts)if(q.j){
 delta.subVectors(q.p,q.old).multiplyScalar(.944).clampLength(0,.046)
 q.old.copy(q.p);q.p.add(delta)
 const wind=Math.sin(a.time16*2.06+q.j*.32)+.5*Math.sin(a.time16*5.5)
 q.p.x+=.00072*wind+.00038*clamp16(turn,-4,4);q.p.y-=.00269
 q.p.z+=.00035*wind-.00029*speed-drag
 }
 for(let iter=0;iter<(a.id<0?12:6);iter++){
 for(const [i,j,l] of edges){
 const b=pts[i],c=pts[j];delta.subVectors(c.p,b.p)
 const d=delta.length()
 if(d<.000001||!b.j&&!c.j)continue
 delta.multiplyScalar((d-l)/d/(b.j&&c.j?2:1))
 if(b.j)b.p.add(delta)
 if(c.j)c.p.sub(delta)
 }
 for(const q of pts)if(q.j){
 const sign=z<0?-1:1
 for(const [center,r] of balls){
 delta.subVectors(q.p,center)
 if(a.id<0){
 // Project the cloth to its own side of the capsule, even after a fast
 // knee reversal. Never push a trapped vertex through the opposite side.
 const d=r*r-delta.x**2-delta.y**2
 if(d>0&&sign*delta.z<Math.sqrt(d)){
 const bound=center.z+sign*Math.sqrt(d)
 q.p.z+=clamp16(bound-q.p.z,-.012,.012)
 }
 }else if(delta.lengthSq()<r*r)q.p.copy(center).add(delta.setLength(r))
 }
 if(a.id<0)q.p.z=sign*Math.max(.08,q.p.z*sign)

 }
 }
 }
 if(a.id<0){
 // Limit tensile strain before publishing the surface to the renderer.
 for(let pass=0;pass<(set.kind==="braid"||set.kind==="scarf"?96:32);pass++){
 let strain=1
 for(const [i,j,l] of edges){
 const b=pts[i],c=pts[j]
 if(!b.j&&!c.j)continue
 delta.subVectors(c.p,b.p)
 const length=delta.length()
 if(length<=1.045*l)continue
 strain=Math.max(strain,length/l)
 delta.multiplyScalar((1-1.045*l/length)/(b.j&&c.j?2:1))
 if(b.j)b.p.add(delta)
 if(c.j)c.p.sub(delta)
 }
 if(strain<1.075)break
 }
 }
 if(set.kind==="braid"){braid19(a,set);continue}
 const attr=mesh.geometry.attributes.position
 const stride=pts.length/(rows+1)
 pts.forEach(({p,j},i)=>{
 const u=i%stride/(stride-1),v=j/rows
 const gathered=set.kind==='pallu'||set.kind==='scarf'
 const fold=gathered?.012*Math.sin(14*u+v*.93+Math.sin(a.time16*2+v)*.26)*Math.sin(v*2):0
 attr.setXYZ(i,p.x,p.y+(gathered?.046*v*v*Math.abs(2*u-1)**2:0),p.z+fold)
 });attr.needsUpdate=true;mesh.geometry.computeVertexNormals()
 }
 drape19(a)
}

// Articulated plaits follow the spring grid's centerline.
function braid19(a,set){
 if(!set.links){
 set.mesh.visible=false
 const hair=new T.MeshStandardMaterial({color:0x211923,roughness:.49})
 const tie=new T.MeshStandardMaterial({color:0x932228,roughness:.72})
 const shape=new T.SphereGeometry(1,10,8)
 set.links=Array.from({length:set.rows},(_,j)=>{
 const link=new T.Bone()
 a.body.add(link)
 for(const s of [-1,1]){
 const knot=new T.Mesh(shape,j===set.rows-2?tie:hair)
 const r=.014-.006*j/set.rows
 knot.position.set(s*r*.57,-.023,0)
 knot.scale.set(r,.034,r*1.21);knot.rotation.z=s*.34
 link.add(knot)
 }
 return link
 })
 }
 set.links.forEach((bone,j)=>{
 const start=set.pts[j*3+1].p,end=set.pts[j*3+4].p
 bone.position.copy(start)
 const d=end.clone().sub(start)
 bone.scale.y=d.length()*set.rows/set.h
 bone.quaternion.setFromUnitVectors(down16,d.normalize())
 })
}

// Carry the mapped garment around both articulated legs. The two simulated
// panels drive the front and back folds of Abir's continuous hem.
function drape19(a){
 const d=a.drape19
 if(!d)return
 const {mesh,rest}=d,pos=mesh.geometry.attributes.position
 mesh.rotation.x=0;mesh.scale.z=1
 const joints=a.bones.map(b=>{
 const knee=b.knee.position.clone().applyQuaternion(b.leg.quaternion).add(b.leg.position)
 const ankle=b.foot.position.clone().applyQuaternion(b.knee.quaternion).applyQuaternion(b.leg.quaternion).add(knee)
 return [b.leg.position,knee,ankle]
 })
 const inv=a.hips.matrix.clone().invert()
 const edges=a.fabric16.filter(s=>s.kind==='hem').map(s=>s.pts.slice(-9).map(q=>q.p.clone().applyMatrix4(inv)))
 for(let i=0;i<pos.count;i++){
 const x=rest.getX(i),y=rest.getY(i),z=rest.getZ(i)
 const t=sat9(-y/(a.id===-2?.72:.34)),k=sat9(.5+x*2.5)
 let dx=0,dz=0,low=0,high=0
 for(let j=0;j<2;j++){
 const [hip,knee,ankle]=joints[j]
 const kneeUp=y>knee.y
 const start=kneeUp?hip:knee,end=kneeUp?knee:ankle
 const f=sat9((start.y-y)/Math.max(.01,start.y-end.y))
 const zz=start.z+(end.z-start.z)*f,xx=start.x+(end.x-start.x)*f
 const weight=j?k:1-k
 dx+=(xx-hip.x)*weight
 dz+=zz*weight
 const r=Math.sqrt(Math.max(0,.129**2-(xx-(x*mesh.scale.x+dx))**2))
 if(r){low=Math.min(low,zz-r);high=Math.max(high,zz+r)}
 }
 const edge=edges[z>0?1:0]?.[Math.round(k*8)]
 const ripple=edge?clamp16(edge.z-Math.sign(z)*.17,-.038,.038)*t*t:0
 const zz=z*(1.12+.12*t)+dz+ripple
 pos.setXYZ(i,x+dx/mesh.scale.x,y+.011*t*Math.sin(43*x+6*dz),z>.03?Math.max(high,zz):z<-.03?Math.min(low,zz):zz)
 }
 pos.needsUpdate=true;mesh.geometry.computeVertexNormals()
}
