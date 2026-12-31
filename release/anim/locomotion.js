const down16=new T.Vector3(0,-1,0),groundRay16=new T.Raycaster()
function armIK16(b,target){
 const dir=target.clone().sub(b.arm.position),len=clamp16(dir.length(),.08,.66)
 dir.normalize()
 const axis=new T.Vector3(.58*b.s,-1,-.15)
 axis.addScaledVector(dir,-axis.dot(dir)).normalize()
 const reach=(.356**2-.306**2+len*len)/(2*len)
 const upper=dir.clone().multiplyScalar(reach).addScaledVector(axis,Math.sqrt(Math.max(0,.356**2-reach**2)))
 const lower=dir.multiplyScalar(len).sub(upper)
 b.arm.quaternion.setFromUnitVectors(down16,upper.normalize())
 b.elbow.quaternion.copy(b.arm.quaternion).invert().multiply(new T.Quaternion().setFromUnitVectors(down16,lower.normalize()))
 b.hand.quaternion.copy(b.elbow.quaternion).invert().multiply(b.arm.quaternion.clone().invert())
}
function stance16(a,p,t,shot=0,load=0){
 if(!a.grip)return
 const long=a.tool===2||a.tool===3||a.tool===4
 for(const b of a.bones)if(b.s===1||a.tool<5){
 let i=0
 for(const f of b.hand.children)if(f.userData.tip){
 const angle=i++===3?.79:1.05
 f.rotation.x=-angle;f.userData.tip.rotation.x=-1.12
 }
 }
 const kick=shot*(long?.117:.058),swing=p==='attack'&&a.tool>=5?strike16(t%1):0
 const target=new T.Vector3(long?.128:.044,.405+kick*.49-load*.116,.285-kick+load*.025)
 armIK16(a.bones[1],target)
 if(a.tool<5){
 const support=target.clone().add(new T.Vector3(long?-.012:-.059,long?-.097:-.019,long?.221-.085*load:.027))
 if(long){
 const offset=support.sub(target).sub(a.grip.position)
 offset.applyAxisAngle(new T.Vector3(1,0,0),-shot*.22+load*.32)
 support.add(target).add(a.grip.position)
 }
 armIK16(a.bones[0],support)
 if(long)a.bones[0].hand.rotateX(-1.45-shot*.22+load*.32)
 }
 a.grip.rotation.set(-shot*.22+load*.32,0,.04)
 if(a.tool>=5){
 const b=a.bones[1]
 b.arm.rotation.x+=swing*.84;b.arm.rotation.z-=swing*.79
 a.grip.rotation.x=-.6+swing*.88
 }
 a.spine.rotation.x-=kick*1.55;a.spine.rotation.y-=.11+kick*1.36+swing*.46
}
function strike16(f){
 if(f<.29)return -.34*ease16(f/.29)
 if(f<.47)return -.34+1.42*ease16((f-.29)/.18)
 const x=f-.47
 return 1.08*(1-ease16(x/.53))+.15*Math.sin(22*x)*Math.exp(-7*x)
}
function blend16(a,pose,dt){
 if(!a.bones)return
 if(!a.history){
 a.history=[a.body,a.hips,a.spine,a.head,...a.bones.flatMap(b=>[b.arm,b.elbow,b.hand,b.leg,b.knee,b.foot]),...(a.grip?[a.grip]:[])].map(o=>({o,p:o.position.clone(),q:o.quaternion.clone()}))
 }
 if(a.mode!==pose){
 a.mode=pose;a.blend=0;a.span=({aim:.16,hit:.12,attack:.13,reload:.21,death:.28,dodge:.12})[pose]||.19
 for(const h of a.history){h.from=h.p.clone();h.rot=h.q.clone()}
 }
 a.blend=Math.min(1,a.blend+dt/a.span)
 const alpha=1-ease16(a.blend)
 if(a.steps19){
 a.previousStep19??=new Map()
 for(const [b,step] of a.steps19){
 const prev=a.previousStep19.get(b)
 if(prev&&alpha)for(let i=0;i<3;i++)step[i]+=(prev[i]-step[i])*alpha
 a.previousStep19.set(b,step)
 }
 }
 for(const h of a.history){
 if(alpha){h.o.position.lerp(h.from,alpha);h.o.quaternion.slerp(h.rot,alpha)}
 h.p.copy(h.o.position);h.q.copy(h.o.quaternion)
 }
}
function ground16(a,b,reach,side){
 if(state!=='fight'||!terrainMesh16?.parent)return 0
 const q=new T.Vector3(side,.52,reach).applyMatrix4(a.root.matrixWorld)
 groundRay16.set(q,down16);groundRay16.far=1.1
 // PlaneGeometry is a regular grid. Probe only the two triangles below this sole.
 const geo=terrainMesh16.geometry,{width,height,widthSegments:n,heightSegments:m}=geo.parameters
 const local=terrainMesh16.worldToLocal(q.clone())
 const col=Math.floor((local.x/width+.5)*n),row=Math.floor((.5-local.y/height)*m)
 if(col<0||col>=n||row<0||row>=m)return 0
 const at=(row*n+col)*6,range=geo.drawRange,start=range.start,count=range.count
 geo.setDrawRange(at,6)
 const hit=groundRay16.intersectObject(terrainMesh16,false)[0]
 geo.setDrawRange(start,count)
 return hit?clamp16(hit.point.y-a.root.position.y,-.097,.097):0
}
function locomote16(a,phase,forward,side,turn,run,stop,t){
 const factor=sat9(Math.hypot(forward,side)/1.2),rotate=(1-factor)*sat9(Math.abs(turn)*.67)
 const plant=Math.abs(Math.sin(phase)),w=factor+rotate*.57
 const drop=(.064+Math.max(0,1-a.body.scale.y)*.40-.034*plant)*w+.066*stop+.077*run
 a.hips.position.set(.027*Math.sin(phase)*w,.954-drop,0)
 a.hips.rotation.set(0,.11*Math.cos(phase)*w,.043*Math.sin(phase)*w)
 a.spine.rotation.set(.032+run*.238+.052*factor+.011*Math.sin(t*3),-.214*Math.cos(phase-.14)*w,-.032*side*.27)
 a.head.rotation.x-=run*.17
 a.steps19??=new Map()
 for(const b of a.bones){
 const f=phase+(b.s<0?Math.PI:0),s=Math.sin(f),swing=Math.cos(f),lift=Math.max(0,-s)**1.5
 const stride=(.227+.086*run)*Math.asin(swing)*(a.drape19?.75:1)/a.body.scale.y
 const reach=stride*forward+rotate*.04*b.s*Math.asin(swing)*Math.sign(turn)
 a.steps19.set(b,[b.s*.127-stride*side,reach,lift*(factor*(1+.54*run)+rotate*.47)])
 b.arm.position.y=.489+.005*Math.sin(t*3.1+b.s*.12)
 b.arm.rotation.x=.075+(.47+.27*run)*swing*w;b.elbow.rotation.x=-.22-.54*run-.08*plant
 }
}
function playerPose16(a,dt,fight){
 const p=player16,t=p.elapsed,m=Math.max(.01,p.speed),roll=p.roll>0
 const pose=roll?'dodge':fight&&reloading?'reload':fight&&p.shot?'attack':fight&&p.aim?'aim':p.speed>.02?p.sprint?'sprint':p.forward<-.1?'back':Math.abs(p.strafe)>.2?'strafe':'walk':p.turn?'turn':'idle'
 p.phase=(p.phase||0)+(p.speed>.02?p.speed*dt*(p.sprint?3.195:4.405)/(a.drape19?.75:1):Math.abs(p.turn)*dt*3.16)
 a.animate(t,0)
 a.body.position.y=0;a.body.rotation.set(0,0,0)
 if(a.grip)a.grip.rotation.set(1.13,0,0)
 locomote16(a,p.phase,p.forward/m*sat9(m),p.strafe/m*sat9(m),p.turn,p.sprint?1:0,p.brake,t)
 if(!fight&&(jump||duck))a.runPose(p.phase,Math.sin(Math.PI*jump/.95),Math.min(1,duck*6,(1.1-duck)*6),p.turn,false)
 if(fight&&(!melee15()||p.shot))stance16(a,pose,(.34-p.shot)/.34,Math.sin(Math.PI*sat9(p.shot/.34))**3,reloading?Math.sin(Math.PI*reloading/gun[4]):0)
 if(roll){
 const v=1-p.roll/.54
 a.hips.position.y-=.32*Math.sin(v*Math.PI);a.body.rotation.x=2*Math.PI*ease16(v)
 a.body.position.y=.68*(1-Math.cos(a.body.rotation.x))
 }
 blend16(a,pose,dt);if(!roll&&(fight||!jump&&!duck))plant19(a);clothStep16(a,dt,p.speed,p.turn)
}

// Solve in hip space after cross-fades. Ground probes follow the animated root.
function plant19(a){
 if(!a.steps19||!renderer.isWebGLRenderer)return
 a.root.updateWorldMatrix(true,false)
 a.body.updateMatrix();a.hips.updateMatrix()
 const inv=a.hips.matrix.clone().invert(),scale=a.body.scale
 for(const b of a.bones){
 const [x,z,lift]=a.steps19.get(b)
 const probe=offset=>ground16(a,b,z*scale.z+offset,x*scale.x)/scale.y
 const heel=probe(-.044),toe=probe(.152)
 const pitch=Math.atan2(heel-toe,.196)+.14*lift
 const sole=.094*b.foot.scale.y
 const y=Math.max(heel+.044*Math.sin(pitch),toe+.152*Math.sin(pitch),probe(0))+sole+.136*lift
 const axis=new T.Vector3(x,y,z).applyMatrix4(inv).sub(b.leg.position)
 const len=clamp16(axis.length(),.15,.89295)
 axis.normalize()
 const pole=new T.Vector3(0,0,1)
 pole.addScaledVector(axis,-axis.z).normalize()
 const along=(len*len+.456**2-.437**2)/(2*len)
 const upper=axis.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(.456**2-along**2))
 const lower=axis.multiplyScalar(len).sub(upper)
 b.leg.quaternion.setFromUnitVectors(down16,upper.normalize())
 const calfQ=new T.Quaternion().setFromUnitVectors(down16,lower.normalize())
 b.knee.quaternion.copy(b.leg.quaternion).invert().multiply(calfQ)
 b.foot.quaternion.copy(calfQ).invert().multiply(a.hips.quaternion.clone().invert()).multiply(new T.Quaternion().setFromEuler(new T.Euler(pitch,b.s*.054,0)))
 }
 // Cross-fade from the visible solved pose, including toes and knees.
 if(a.history)for(const h of a.history)h.q.copy(h.o.quaternion)

}
