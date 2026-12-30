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
 const kick=shot*(long?.117:.058),swing=p==='attack'&&a.tool>=5?strike16(t%1):0
 const target=new T.Vector3(long?.128:.044,.405+kick*.49-load*.116,.285-kick+load*.025)
 armIK16(a.bones[1],target)
 if(a.tool<5){
 const support=target.clone().add(new T.Vector3(long?-.062:-.047,long?.055:-.016,long?.207-.085*load:.019))
 armIK16(a.bones[0],support)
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
 for(const h of a.history){
 if(alpha){h.o.position.lerp(h.from,alpha);h.o.quaternion.slerp(h.rot,alpha)}
 h.p.copy(h.o.position);h.q.copy(h.o.quaternion)
 }
}
function ground16(a,b,reach,side){
 if(state!=='fight'||!terrainMesh16?.parent)return 0
 const q=new T.Vector3(side,.52,reach).applyMatrix4(a.root.matrixWorld)
 groundRay16.set(q,down16);groundRay16.far=1.1
 const hit=groundRay16.intersectObject(terrainMesh16,false)[0]
 return hit?clamp16(hit.point.y-a.root.position.y,-.097,.097):0
}
function locomote16(a,phase,forward,side,turn,run,stop,t){
 const factor=sat9(Math.hypot(forward,side)/1.2),rotate=(1-factor)*sat9(Math.abs(turn)*.67)
 const plant=Math.abs(Math.sin(phase)),w=factor+rotate*.57
 const drop=.038*plant*w+.066*stop+.056*run
 a.hips.position.set(.027*Math.sin(phase)*w,.954-drop,0)
 a.hips.rotation.set(0,.11*Math.cos(phase)*w,.043*Math.sin(phase)*w)
 a.spine.rotation.set(.032+run*.238+.052*factor+.011*Math.sin(t*3),-.214*Math.cos(phase-.14)*w,-.032*side*.27)
 a.head.rotation.x-=run*.17
 a.root.updateMatrixWorld(true)
 for(const b of a.bones){
 const f=phase+(b.s<0?Math.PI:0),s=Math.sin(f),swing=Math.cos(f),lift=Math.max(0,-s)**1.5
 const reach=(.273+.074*run)*swing*forward+rotate*.11*b.s*swing*Math.sign(turn)
 const h=.862-drop-(.123+.131*run)*lift*(factor+rotate*.58)-ground16(a,b,reach,b.s*.119)
 const bend=Math.acos(clamp16((h*h+reach*reach-.456**2-.437**2)/(2*.456*.437),-1,1))
 b.leg.rotation.set(-Math.atan2(reach,h)-bend*.487,0,b.s*.05+.246*side*swing)
 b.knee.rotation.x=bend;b.foot.rotation.x=-bend-b.leg.rotation.x+.24*lift*factor
 b.arm.position.y=.489+.005*Math.sin(t*3.1+b.s*.12)
 b.arm.rotation.x=.075+(.47+.27*run)*swing*w;b.elbow.rotation.x=-.22-.54*run-.08*plant
 }
}
function playerPose16(a,dt,fight){
 const p=player16,t=p.elapsed,m=Math.max(.01,p.speed),roll=p.roll>0
 const pose=roll?'dodge':fight&&reloading?'reload':fight&&p.shot?'attack':fight&&p.aim?'aim':p.speed>.02?p.sprint?'sprint':p.forward<-.1?'back':Math.abs(p.strafe)>.2?'strafe':'walk':p.turn?'turn':'idle'
 p.phase=(p.phase||0)+(p.speed>.02?p.speed*dt*(p.sprint?3.12:4.41):Math.abs(p.turn)*dt*3.16)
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
 blend16(a,pose,dt);clothStep16(a,dt,p.speed,p.turn)
}
