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
 const origin=new T.Vector3(x+w*(i/cols-.5),y,z+.017*Math.sin(i*2))
 const n=pts.length
 pts.push({origin,j,p:new T.Vector3(),old:new T.Vector3()})
 if(i)edges.push([n-1,n,w/cols])
 if(j)edges.push([n-cols-1,n,h/rows])
 if(i&&j)edges.push([n-cols-2,n,Math.hypot(w/cols,h/rows)],[n-cols-1,n-1,Math.hypot(w/cols,h/rows)])
 }
 sets.push({mesh,pts,edges,bone,h,rows,kind,z})
 }
 if(id===-2)grid('pallu',a.spine,-.132,.522,-.174,.252,1.08,7,12)
 if(id===-5){
 grid('scarf',a.spine,-.138,.483,-.215,.145,.83)
 for(const s of [-1,1])grid('braid',a.head,s*.096,-.029,-.071,.046,.42,2,9)
 }
 if(id===-1)for(const z of [-.136,.136])grid('hem',a.hips,0,.015,z,.42,.365,8,6)
 if(id===17)grid('net',a.spine,.18,.54,-.158,.58,1.18,7,10)
 if(id===16)for(const b of a.bones)grid('chain',b.elbow,b.s*.086,-.097,.075,.081,.47,2,8)
 if([6,22,23].includes(id))for(const s of [-1,1])grid('film',a.spine,.19*s,.53,.25,.29,.81)
 a.fabric16=sets;a.acc16=0;a.time16=0
}
function clothStep16(a,dt,speed=0,turn=0){
 if(!a.fabric16?.length)return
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
 for(let iter=0;iter<6;iter++){
 for(const [i,j,l] of edges){
 const b=pts[i],c=pts[j];delta.subVectors(c.p,b.p)
 const d=delta.length()
 if(d<.000001||!b.j&&!c.j)continue
 delta.multiplyScalar((d-l)/d/(b.j&&c.j?2:1))
 if(b.j)b.p.add(delta)
 if(c.j)c.p.sub(delta)
 }
 for(const q of pts)if(q.j){
 for(const [center,r] of balls){
 delta.subVectors(q.p,center)
 if(delta.lengthSq()<r*r)q.p.copy(center).add(delta.setLength(r))
 }
 if(set.kind==='hem')q.p.z=Math.sign(z)*Math.max(.15,Math.abs(q.p.z))
 }
 }
 }
 const attr=mesh.geometry.attributes.position
 pts.forEach(({p},i)=>attr.setXYZ(i,p.x,p.y,p.z));attr.needsUpdate=true;mesh.geometry.computeVertexNormals()
 }
}
