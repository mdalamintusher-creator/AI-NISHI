prefs.mode=prefs.mode==='strafe'?'strafe':'turn'
prefs.follow??=true;prefs.sensitivity??=1
const keys16=new Set(),touch16=new Map(),player16={},held16=k=>keys16.has(k)||[...touch16.values()].includes(k)
const active16=()=>['run','gate','fight'].includes(state)
const clamp16=(x,a,b)=>Math.max(a,Math.min(b,x)),angle16=x=>Math.atan2(Math.sin(x),Math.cos(x))
const ease16=x=>{x=sat9(x);return x*x*(3-2*x)}
const axes16={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ShiftLeft:'speed',ShiftRight:'speed',KeyF:'fire',Enter:'fire'}
const action16={Space:'dodge',KeyC:'dodge',KeyQ:'flare',KeyG:'flare',KeyE:'use',KeyR:'reload',KeyH:'kit',KeyX:'skill',Digit1:'primary',Digit2:'secondary',KeyJ:'jump',ControlLeft:'duck'}
function resetInput16(){keys16.clear();touch16.clear();held=trigger9=false;cursor9=null}
function reset16(s=0){
 resetInput16()
 Object.assign(player16,{x:0,s,phase:0,brake:0,forward:0,strafe:0,yaw:0,view:0,vx:0,vs:0,speed:0,turn:0,dist:0,elapsed:0,roll:0,shot:0,targetYaw:null,rx:0,rs:0,aim:0,sprint:false})
}
function interact16(){
 if(state==='gate'){tone(180,65,.17);if(++shut===5)finish(true);return}
 if(state!=='fight')return
 const b=case16.position
 if(kit15.crate&&Math.hypot(player16.x-b.x,player16.s+b.z)<2.15)loot15()
 else say15(tr('কমলা বাক্সের কাছে যাও','Approach the orange case'))
}
function key16(c){
 const p=player16
 if(c==='use')return interact16()
 if(c==='dodge'&&kit15.energy>=30&&!p.roll){
 const f=+held16('up')-held16('down'),r=+held16('right')-held16('left')
 const a=p.yaw+Math.atan2(r,f)
 p.rx=Math.sin(a);p.rs=Math.cos(a);p.roll=.54
 kit15.energy-=hero===3?21:30;kit15.immune=hero===3?1.2:.84;noise(.18,380,.16)
 }
 if(state==='run'){
 if(c==='jump'&&!duck&&!jump)jump=.95
 if(c==='duck'&&!jump&&!duck)duck=1.1
 }
 if(state!=='fight')return
 if(c==='primary'||c==='secondary'){if(!reloading&&!cool){const id=starter15(),alt=chapters[level][2]||1,n=c==='primary'?id:alt===id?3:alt;if(weapon15!==n)equip15(n)}return}
 if(c!=='dodge')command(c)
}
window.onkeydown=e=>{
 if(e.target.closest?.('input,select,textarea,dialog')||e.ctrlKey&&e.code!=='ControlLeft'||e.metaKey||e.altKey)return
 const code=e.code
 if(['Escape','KeyP'].includes(code)&&!e.repeat){pauseGame();return}
 if(state==='reel'&&['Enter','Space'].includes(code)){e.preventDefault();if(!e.repeat)fight();return}
 if(!active16())return
 if(code in axes16||code in action16)e.preventDefault()
 if(e.repeat)return
 if(axes16[code]){keys16.add(axes16[code]);if(axes16[code]==='fire')key16('fire')}
 else if(action16[code])key16(action16[code])
}
addEventListener('keyup',e=>{keys16.delete(axes16[e.code])})
addEventListener('blur',resetInput16)
addEventListener('wheel',e=>{if(state==='fight'){e.preventDefault();key16('swap')}},{passive:false})
el('keys').onpointerdown=e=>{
 const b=e.target.closest('button');if(!b)return
 e.preventDefault();b.setPointerCapture(e.pointerId);const c=b.dataset.key
 touch16.set(e.pointerId,c);if(!['up','down','left','right','speed'].includes(c))key16(c)
}
for(const k of ['pointerup','pointercancel','lostpointercapture'])el('keys').addEventListener(k,e=>touch16.delete(e.pointerId))
const bounds16=()=>state==='fight'?[4.04,-3,Math.min(87,4+wave*5.5+5+(wave===12?14:0))]:[2.28,0,length]
function slide16(p,dx,ds,enemy=false){
 const fight=state==='fight',[wall,lo,hi]=bounds16()
 const move=(axis,val)=>{
 if(!val)return
 let x=clamp16(p.x+(axis==='x'?val:0),-wall,wall),s=clamp16(p.s+(axis==='s'?val:0),lo,enemy?87:hi)
 if(fight){
 if(movable16()&&renderer.isWebGLRenderer&&x>1.73&&Math.abs(s-car16.s)<2.24&&!enemy)return
 for(const o of rubble16)if(Math.abs(x-o.x)<o.w&&Math.abs(s-o.s)<o.d)return
 }else{
 for(const e of events){
 if(Math.abs(s-e.at)>.48)continue
 if(e.kind==='jump'||e.kind==='duck'){
 if(Math.abs(p.s-e.at)>.48&&p.roll<=0&&(e.kind==='jump'?jump<.13||jump>.84:duck<.1))return
 }else if(e.kind==='left'?x> -1.25:x<1.25)return
 }
 }
 p.x=x;p.s=s
 }
 move('x',dx);move('s',ds)
}
function step16(dt){
 const p=player16,oldX=p.x,oldS=p.s,oldSpeed=p.speed
 const r=+held16('right')-held16('left'),f=+held16('up')-held16('down'),side=prefs.mode==='strafe'?r:0
 p.elapsed+=dt;p.shot=Math.max(0,p.shot-dt);p.aim=Math.max(0,p.aim-dt)
 p.turn=prefs.mode==='turn'&&r?p.turn+(r*2.38-p.turn)*(1-Math.exp(-dt*16)):0
 p.yaw+=p.turn*dt;aim16(dt)
 p.view+=angle16(p.yaw-p.view)*(prefs.follow?1-Math.exp(-dt*14):1)
 const speedKey=held16('speed')&&(f||side)
 p.sprint=!!speedKey&&kit15.energy>(p.sprint?1:23)
 if(p.sprint)kit15.energy=Math.max(0,kit15.energy-dt*31)
 const pace=(p.sprint?6.65:3.25)*(kit15.slow?.55:1)*(f<0?.78:1)/Math.max(1,Math.hypot(side,f))
 const vx=pace*(Math.sin(p.yaw)*f+Math.cos(p.yaw)*side),vs=pace*(Math.cos(p.yaw)*f-Math.sin(p.yaw)*side)
 const acc=1-Math.exp(-dt*18)
 p.vx+=(vx-p.vx)*acc;p.vs+=(vs-p.vs)*acc
 if(!f&&!side){p.vx=p.vs=0}
 if(p.roll){
 const l=2.16*(ease16(p.roll/.54)-ease16((p.roll-dt)/.54))
 slide16(p,p.rx*l,p.rs*l);p.roll=Math.max(0,p.roll-dt)
 }else slide16(p,p.vx*dt,p.vs*dt)
 const d=Math.hypot(p.x-oldX,p.s-oldS)
 p.speed=dt?d/dt:0;p.dist+=d;p.brake=Math.max(0,(p.brake||0)-dt*5)
 if(oldSpeed>1&&p.speed<.15)p.brake=1
 p.forward=dt?((p.x-oldX)*Math.sin(p.yaw)+(p.s-oldS)*Math.cos(p.yaw))/dt:0
 p.strafe=dt?((p.x-oldX)*Math.cos(p.yaw)-(p.s-oldS)*Math.sin(p.yaw))/dt:0
}
function follow16(cam,fight){
 const p=player16,a=p.view,dx=Math.sin(a),ds=Math.cos(a),narrow=innerWidth<innerHeight
 const y=fight?-1.46+height16(p.x,p.s):.025
 let distance=narrow?4.3:3.35
 const [wall]=bounds16()
 const flank=fight?(narrow?.29:.52):0
 let x=p.x+flank*ds,z=p.s-flank*dx
 for(let d=.3;d<distance;d+=.13){
 const cx=x-dx*d,cs=z-ds*d
 if(Math.abs(cx)>wall+.36||!fight&&events.some(e=>Math.abs(e.at-cs)<.38&&(e.kind==='left'?cx> -1.05:e.kind==='right'?cx<1.05:e.kind==='duck'))){distance=Math.max(.65,d-.16);break}
 }
 cam.aspect=innerWidth/innerHeight;cam.fov=narrow?74:61;cam.updateProjectionMatrix()
 const kick=fight&&prefs.shake?Math.min(.065,p.shot*.2+impact*.08):0
 cam.position.set(clamp16(x-dx*distance,-wall-.28,wall+.28),y+(distance<1.7?2.29:2.16)+kick,-z+ds*distance)
 cam.rotation.order='YXZ';cam.rotation.set(-.195+kick,-a,0)
 cam.updateMatrixWorld()
}
function aim16(dt){
 const p=player16
 if(p.aim>0&&p.targetYaw!=null&&!p.turn)p.yaw+=angle16(p.targetYaw-p.yaw)*(1-Math.exp(-dt*11))
 p.pointerLife=Math.max(0,(p.pointerLife||0)-dt);if(p.pointerLife&&state==='fight'&&cursor9&&!p.turn&&Math.abs(cursor9.x/W-.5)>.424)p.yaw+=Math.sign(cursor9.x-W*.5)*dt*prefs.sensitivity*1.46
}
