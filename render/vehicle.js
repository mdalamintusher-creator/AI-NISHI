// An abandoned relief convoy on the brick-yard road, separate from the player controller.
const convoy16=new T.Group(),rims16=[],dust16=[],car16={s:5,v:0,travel:0,age:0}
let paint16,glass16,capture16,particle16
const movable16=()=>level===1||level===8
function carBody16(){
 const car=convoy16
 paint16=new T.MeshPhysicalMaterial({color:0x20434c,roughness:.29,roughnessMap:grain16.rough,metalness:.44,clearcoat:.92,clearcoatRoughness:.145,envMapIntensity:1.6})
 glass16=new T.MeshPhysicalMaterial({color:0x193247,roughness:.105,metalness:.58,clearcoat:1,envMapIntensity:2.05})
 const tire=new T.MeshStandardMaterial({color:0x141417,roughness:.98,metalness:0,roughnessMap:grain16.rough,envMapIntensity:.06})
 const chrome=new T.MeshStandardMaterial({color:0x999c9e,roughness:.31,metalness:.82})
 const lamp=new T.MeshBasicMaterial({color:0xff4826})
 const mesh=(parent,geo,mat,x,y,z)=>{
 const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m
 }
 function shell(rows,mat){
 const pts=[],idx=[],uv=[]
 for(let j=0;j<rows.length;j++){
 const [y,x,z,d,r]=rows[j]
 const ring=[[x-r,d+z],[x,d+z-r],[x,d-z+r],[x-r,d-z],[r-x,d-z],[-x,d-z+r],[-x,d+z-r],[r-x,d+z]]
 ring.forEach(([a,b],i)=>{
 pts.push(a,y,b);uv.push(i/8,j/(rows.length-1))
 if(j){const q=j*8+i,n=j*8+(i+1)%8;idx.push(q-8,n-8,q,q,n-8,n)}
 })
 }
 const base=(rows.length-1)*8
 for(let k=1;k<7;k++)idx.push(base,base+k,base+k+1)
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pts,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(idx);geometry.computeVertexNormals()
 mat.side=T.DoubleSide;mesh(car,geometry,mat,0,0,0)
 }
 shell([[.25,.68,1.76,0,.17],[.34,.82,1.86,0,.155],[.73,.84,1.87,0,.135],[.835,.824,1.855,0,.138],[.877,.79,1.81,0,.144],[.91,.749,1.79,0,.16]],paint16)
 shell([[.9,.743,1.43,.322,.09],[1.33,.635,1.08,.492,.115],[1.406,.601,.985,.51,.118]],glass16)
 shell([[1.39,.621,1.039,.50,.128],[1.445,.604,1.01,.50,.12],[1.48,.55,.958,.5,.125]],paint16)
 const detail=(mat,x,y,z,w,h,d)=>mesh(car,new T.BoxGeometry(w,h,d),mat,x,y,z)
 detail(tire,0,.33,1.866,1.49,.14,.062)
 detail(chrome,0,.585,1.87,1.32,.029,.034)
 detail(tire,0,.48,1.884,.47,.155,.034)
 detail(chrome,0,.48,1.906,.395,.103,.014)
 detail(lamp,0,1.368,1.544,.32,.027,.023)
 for(let side of [-1,1]){
 detail(lamp,.585*side,.73,1.863,.327,.135,.042)
 detail(chrome,.573*side,.712,1.889,.198,.025,.012)
 point13(car,.58*side,.76,1.95,0xff2a08,.74)
 detail(paint16,.684*side,1.151,.275,.061,.526,.106).rotation.z=side*.263
 detail(paint16,.686*side,1.15,1.532,.105,.55,.122).rotation.z=side*.24
 detail(tire,.726*side,1.11,1.641,.094,.532,.081).rotation.x=-.42
 detail(chrome,.831*side,.785,.112,.022,.037,.218)
 detail(chrome,.831*side,.785,1.041,.022,.037,.21)
 detail(paint16,.825*side,1.017,-.657,.245,.106,.162)
 for(let z of [-1.153,1.175]){
 const wheel=pivot(car,.811*side,.341,z)
 wheel.rotation.y=side*Math.PI/2
 mesh(wheel,new T.TorusGeometry(.254,.086,10,30),tire,0,0,0)
 const disc=mesh(wheel,new T.CylinderGeometry(.21,.21,.095,28),chrome,0,0,.02);disc.rotation.x=Math.PI/2
 const hub=pivot(wheel);rims16.push(hub)
 for(let i=0;i<7;i++){
 const a=i*2*Math.PI/7
 mesh(hub,new T.BoxGeometry(.058,.109,.015),tire,.133*Math.sin(a),.133*Math.cos(a),.073).rotation.z=-a
 }
 const smudge=mesh(wheel,new T.RingGeometry(.086,.196,32),new T.MeshBasicMaterial({color:0x525967,transparent:true,opacity:0,depthWrite:false}),0,0,.083)
 hub.userData.smudge=smudge
 const shade=mesh(car,new T.PlaneGeometry(.98,1.12),new T.MeshBasicMaterial({map:glow13,color:0x040204,transparent:true,opacity:.96,depthWrite:false}),side*.79,.054,z)
 shade.rotation.x=-Math.PI/2;shade.castShadow=false
 }}
 const ao=mesh(car,new T.PlaneGeometry(3.1,6.75),new T.MeshBasicMaterial({map:glow13,color:0x020305,transparent:true,opacity:1,depthWrite:false}),0,.051,0)
 ao.rotation.x=-Math.PI/2;ao.castShadow=false
 const particles=new T.BufferGeometry()
 particles.setAttribute('position',new T.BufferAttribute(new Float32Array(72*3),3))
 particle16=new T.Points(particles,new T.PointsMaterial({color:0xc8a986,transparent:true,opacity:.64,size:.048,depthWrite:false}))
 particle16.frustumCulled=false;car.add(particle16)
 for(let i=0;i<72;i++)dust16.push({age:i/72,x:Math.sin(i*85.23),y:.12+.44*Math.abs(Math.sin(i*731))})
 const rt=new T.WebGLCubeRenderTarget(64,{type:T.HalfFloatType})
 capture16=new T.CubeCamera(.13,33,rt)
}
function initTraffic16(){
 if(!movable16()||!renderer.isWebGLRenderer)return
 if(!capture16)carBody16()
 Object.assign(car16,{s:sector?15:5,travel:0,v:0,age:0,last:-1})
 cast.add(convoy16)
}
function drive16(dt){
 if(!movable16()||!renderer.isWebGLRenderer)return
 const a=car16
 if(player16.s>1.2||a.v>0){
 const speed=Math.min(5.1,Math.sqrt(Math.max(0,9*(15-a.s))))
 a.v=Math.min(speed,a.v+dt*4)
 if(player16.x>1.65&&player16.s>a.s&&player16.s-a.s<2.75)a.v=0
 a.s=Math.min(15,a.s+a.v*dt);a.travel+=dt*a.v
 }
 const slope=(height16(2.91,a.s+1)-height16(2.91,a.s-1))*.5
 convoy16.position.set(2.91,-1.455+height16(2.91,a.s),-a.s);convoy16.rotation.x=slope
 for(let j=0;j<4;j++){
 const hub=rims16[j];hub.rotation.z=(j<2?-1:1)*a.travel/.341
 hub.userData.smudge.material.opacity=.123*a.v
 }
 const pos=particle16.geometry.attributes.position
 particle16.visible=a.v>.1
 dust16.forEach((p,i)=>{
 p.age=(p.age+dt*1.82)%1
 pos.setXYZ(i,(i%2?-.81:.81)+p.x*p.age*.24,.055+p.y*Math.sin(Math.PI*p.age),1.22+p.age*(a.v*.46+.3))
 })
 pos.needsUpdate=true
 if(a.last<0||a.s-a.last>4.5){
 a.last=a.s;convoy16.visible=false
 capture16.position.copy(convoy16.position);capture16.position.y+=1.27
 const old=stage.background;stage.background=stage.environment
 capture16.update(renderer,stage);stage.background=old
 paint16.envMap=glass16.envMap=capture16.renderTarget.texture
 paint16.needsUpdate=glass16.needsUpdate=true;convoy16.visible=true
 }
}
