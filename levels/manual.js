const cam16=new T.PerspectiveCamera(61,1,.05,80),case16=new T.Group(),rubble16=[],beacon16=new T.Group()
let avatar16,terrainMesh16,witch16
const trigger16=()=>wave===12?72:4+wave*5.5
const height16=(x,s)=>.028*Math.sin(s*.78)+.019*Math.sin(x*2.3+s*1.5)+.034*Math.sin(s*.31+x)
function terrain16(){
 if(!renderer.isWebGLRenderer||!floors.length)return
 if(terrainMesh16){cast.remove(terrainMesh16);terrainMesh16.geometry.dispose()}
 path12.remove(...floors)
 const geo=new T.PlaneGeometry(22,110,32,224),pos=geo.attributes.position,source=floors[floorId()].material
 for(let i=0;i<pos.count;i++)pos.setZ(i,height16(pos.getX(i),41+pos.getY(i)))
 geo.computeVertexNormals()
 const m=source;pavement17(m);m.vertexColors=false;m.depthWrite=true;m.transparent=false;m.map.repeat.set(5.5,27.5);m.needsUpdate=true
 terrainMesh16=new T.Mesh(geo,m);terrainMesh16.rotation.x=-Math.PI/2;terrainMesh16.position.set(0,-1.46,-41);terrainMesh16.receiveShadow=true;cast.add(terrainMesh16);terrainMesh16.updateMatrixWorld()
}
function makeMarkers16(){
 if(beacon16.children.length)return
 const ring=shape(beacon16,new T.TorusGeometry(.46,.023,6,32),0xff922e,0,.085,0,1,1,1,true);ring.rotation.x=Math.PI/2
 shape(beacon16,trunk,0x783527,0,.19,0,.063,.4,.063)
 shape(beacon16,trunk,0xffcf81,0,.43,0,.055,.18,.055,true)
 point13(beacon16,0,.55,0,0xff641b,1.76)
 const l=new T.PointLight(0xe85d1a,4,4);l.position.y=.56;beacon16.add(l)
 shape(case16,block,0x573c29,0,.31,0,.89,.58,.65)
 for(let s of [-1,1]){
 shape(case16,block,0xef8528,s*.31,.31,0,.06,.62,.686,true)
 shape(case16,block,0xffeedc,0,.33,.337,.31,.077,.018,true).rotation.z=s>0?0:Math.PI/2
 }
 point13(case16,0,.74,0,0xffb155,.55)
}
function arena16(){
 reset16(sector*16.5);chase.visible=false
 avatar16=actor(-1-hero)
 avatar16.body.traverse(o=>{if(!o.isMesh)return;if(o.geometry===shirt)clothe(o,-hero-1,"back");if(o.geometry===hem)clothe(o,-hero-1,"backHem");if(o.geometry===wrap)clothe(o,-hero-1,"backWrap")})
 if(hero===3||hero===4)avatar16.body.scale.setScalar(.91)
 terrain16();resetEffects17();initTraffic16();beams16();cast.add(shafts16,glowKey17,torch18,torch18.target);makeMarkers16();cast.add(case16,beacon16)
 debrisMeshes18.length=0;rubble16.length=0
 for(let j=0;j<10;j++){
 const x=(movable16()&&j<=1?-1:j%2?1:-1)*(2.1+.47*Math.sin(j*7)),s=7+j*8
 rubble16.push({x,s,w:.94,d:.93})
 if(renderer.isWebGLRenderer)debris17(x,s,j);else for(let k=0;k<4;k++)shape(cast,rocks13,0x544943,x+.28*Math.sin(k*2),-1.26,s*-1+.27*Math.cos(k*2),.72,k===2?1.25:.64,.77).rotation.y=k
 }
 skyTex.wrapS=T.MirroredRepeatWrapping;skyTex.needsUpdate=true
}
function objective16(){
 const p=player16
 if(state!=='fight'){
 const e=events.find(a=>a.at>p.s-.47)
 return {x:e?.kind==='left'?-1.85:e?.kind==='right'?1.85:0,s:e?.at??length,label:e?({left:tr('বাঁ পাশ','Left gap'),right:tr('ডান পাশ','Right gap'),jump:tr('লাফ · J','Jump · J'),duck:tr('নিচু · Ctrl','Duck · Ctrl')}[e.kind]):tr('ফটক','Gate')}
 }
 if(units.length){
 const u=nearest16()
 return {x:u.wx,s:u.ws,label:u.big?tr(chapters[level][1],enBoss15[level]):tr('শত্রু','Enemy')+' × '+units.length}
 }
 return {x:0,s:trigger16(),label:wave===12?tr('বসের ফটক','Boss gate'):tr('ধাপ ','Stage ')+(Math.floor(wave/3)+1)+'/4 · '+tr('দল ','Wave ')+(wave%3+1)+'/3'}
}
function guide16(){
 const p=player16,o=objective16(),d=Math.hypot(o.s-p.s,o.x-p.x),dir=angle16(Math.atan2(o.x-p.x,o.s-p.s)-p.yaw)
 const arrow=['↑','↗︎','→','↘︎','↓','↙︎','←','↖︎'][(Math.round(dir*4/Math.PI)+8)%8]
 el('guide').textContent=state==='gate'?tr('ফটক বন্ধ করো','Seal gate')+' · E × '+(5-shut):finish9&&state==='fight'?tr('বস পরাজিত','Boss defeated'):arrow+'  '+o.label+'  ·  '+Math.ceil(d)+' m'
 el('health').textContent='♥'.repeat(Math.max(0,life))
 el('distance').textContent=state!=='fight'?names[hero]+' · '+Math.round(length-p.s)+' m':gun[0]+(melee15()?'':reloading?' …':' '+bn(ammo)+' / '+bn(gun[1]))
 el('progress').style.width=(state==='fight'?100*kills/(total+1):100*p.s/length)+'%'
 if(state==='fight'){
 info15()
 if(kit15.crate&&Math.hypot(p.x-case16.position.x,p.s+case16.position.z)<2.15)el('info15').textContent='E · '+tr('বাক্স খোলো','Open case')+' × '+kit15.crate
 }else el('info15').textContent='⚡ '+Math.floor(kit15.energy)
 if(el('hint16'))el('hint16').hidden=p.dist>4
}
function update(dt){
 const p=player16
 heroTick15(dt);step16(dt);meters=p.s;runnerX=p.x
 jump=Math.max(0,jump-dt);duck=Math.max(0,duck-dt)
 index=events.filter(e=>e.at<meters-.48).length
 if(meters>=length-.35&&state==='run'){state='gate';shut=0;combatKeys15()}
 if(state==='gate'&&meters<length-1.6){state='run';combatKeys15()}
 if(!witch16)witch16={x:-.94,s:-2.3,wake:false}
 const w=witch16
 if(p.dist>2)w.wake=true
 if(w.wake&&state==='run'){
 const gap=p.s-w.s
 w.s+=dt*clamp16(gap*1.27,-3.4,5.9)
 w.x+=(p.x+(p.x>0?-.62:.62)-w.x)*Math.min(1,dt*1.68)
 if(Math.hypot(w.s-p.s,w.x-p.x)<.86&&!kit15.immune){
 life--;w.s=p.s-4;kit15.immune=2.35;shake=.41;tone(121,28,.36)
 if(!life){finish(false);return}
 }
 }
 guide16()
}
function followRunner(dt){
 const p=player16,w=witch16||{x:-.94,s:-2.3}
 scroll14();townTick13()
 athlete.root.position.set(p.x,.03,-p.s);athlete.root.rotation.y=Math.PI-p.yaw
 playerPose16(athlete,dt,false)
 pursuer.root.position.set(w.x,.035,-w.s);pursuer.root.rotation.y=Math.atan2(p.x-w.x,w.s-p.s)
 pursuer.animate(p.elapsed,.7);pursuer.hunt(p.elapsed,1-sat9((p.s-w.s)/5))
 clothStep16(pursuer,dt)
 follow16(camera,false)
 if(athlete.root.parent!==chase)chase.add(athlete.root)
}
function nearest16(){
 return units.reduce((a,u)=>!a||u.range<a.range?u:a,null)
}
function target16(x,y){
 const p=player16
 const pool=units.filter(u=>u.range<=(melee15()?2.65:33))
 let u=x==null?pool.filter(v=>v.inView).sort((a,b)=>a.range-b.range)[0]||pool.sort((a,b)=>a.range-b.range)[0]:pool.filter(v=>v.inView&&Math.abs(v.x-x)<v.w*.6+13&&Math.abs(v.y-v.h*.5-y)<v.h*.54+10).sort((a,b)=>a.range-b.range)[0]
 if(u&&x==null){
 const a=angle16(Math.atan2(u.wx-p.x,u.ws-p.s)-p.yaw)
 p.targetYaw=u.inView?null:p.yaw+a
 if(!u.inView){p.aim=.45;return null}
 }
 if(!u&&x==null&&units.length&&melee15())say15(tr('আরও কাছে যাও','Move closer'),.45)
 return u
}
function repel16(u){
 if(!u.range)return
 u.ws=clamp16(u.ws+2*(u.ws-player16.s)/u.range,-3,87)
}
function spawn16(u){
 const p=player16
 u.wx=u.big?0:clamp16(((u.slot+.5)/pack-.5)*7.8,-3.48,3.48)
 u.ws=clamp16(trigger16()-(u.big?0:5.5)+6+(u.slot%2)*1.55,-2,85)
 if(u.add){u.ws=p.s+3;u.wx=u.slot?3:-3}
 for(const o of rubble16)if(Math.abs(u.wx-o.x)<o.w&&Math.abs(u.ws-o.s)<o.d)u.wx=o.x-Math.sign(o.x)*(o.w+.14)
 u.range=Math.hypot(u.wx-p.x,u.ws-p.s);u.cooldown=.6;u.step=0;u.rig=actor(u.id);u.rig.body.traverse(m=>{if(m.isMesh&&m.scale.x>=.065)m.castShadow=true})
 if(u.id===2)tube12(u.rig.bones[0].hand,[0,-.065,-.08],[0,-.065,.1],.02,.04,0x77674b,true)
 if(u.id===4)shape(u.rig.bones[1].hand,new T.TorusGeometry(.124,.015,6,13,3.5),0x99a6aa,.1,-.08,.013,1,1,1)
}
function stalk16(u,dt){
 if(!u.rig)spawn16(u)
 const p=player16
 u.blink=Math.max(0,u.blink-dt);u.cooldown-=dt
 const dx=p.x-u.wx,ds=p.s-u.ws,r=Math.max(.001,Math.hypot(dx,ds)),gap=u.big?1.9:1.06
 u.p=sat9(1-(r-gap)/9)
 if(u.big)cycle15(u,dt);else ai15(u,dt)
 const leap=u.rush15>0||u.id===2&&r<3||u.id===6&&r<2.5
 const advance=kit15.stun||u.blink>.11?0:r>gap*.9?dt*u.speed*prefs.difficulty*(leap?5.8:u.big?1.6:1.32):0
 let x=dx/r,s=ds/r
 if(u.big&&level===7&&u.turn!==u.lastTurn&&u.phase>1){u.lastTurn=u.turn;u.wx=clamp16(p.x+(u.turn%2?-2:2),-3.65,3.65);u.ws=clamp16(p.s+3,-2,86)}
 if(!u.alert&&r<13)u.alert=true
 if(!u.alert){x=Math.cos(clock*.76+u.slot)*.46;s=0}
 else if(r>2.2&&!u.big){const side=(u.slot%2?1:-1)*(u.id===4?.69:.24);x+=ds/r*side;s-=dx/r*side}
 for(const v of units)if(v!==u&&v.rig){let ax=u.wx-v.wx,az=u.ws-v.ws,m=Math.hypot(ax,az);if(m<.8&&m>.001){x+=ax/m*(.8-m)*2;s+=az/m*(.8-m)*2}}
 // Round either inward corner before returning to pursuit.
 for(const o of rubble16){
 if(Math.abs(u.ws-o.s)>1.78||Math.abs(u.wx-o.x)>o.w+.18||(o.s-u.ws)*ds<=0)continue
 const inward=o.x-Math.sign(o.x)*(o.w+.15)
 if((p.s-o.s)*ds>=0){x=clamp16((inward-u.wx)*5,-1,1);s=Math.sign(ds)*.78}
 }
 const q={x:u.wx,s:u.ws}
 slide16(q,x*advance,s*advance,true)
 if(advance&&Math.abs(q.s-u.ws)<.0001&&Math.abs(s)>.35){q.x=u.wx;slide16(q,(u.wx>0?-1:1)*advance,0,true)}
 const moved=Math.hypot(q.x-u.wx,q.s-u.ws)
 u.step+=moved*(u.big?3.2:4.15);u.wx=q.x;u.ws=q.s;u.range=Math.hypot(p.x-q.x,p.s-q.s)
 if(u.range<gap+.17&&u.cooldown<=0&&!kit15.stun){
 u.cooldown=u.big?2.1:1.65
 if(!kit15.immune){contact15(u);life=Math.max(0,life-(u.big?2:1));kit15.immune=.92;impact=.31;noise(.36,540,.36)}
 }
 const a=u.rig,flinch=Math.sin(Math.PI*u.blink/.19),h=height16(q.x,q.s)-1.46
 a.root.position.set(q.x,h+(u.id===17?.24+.09*Math.sin(clock*2):u.id===18&&leap?.32:0),-q.s)
 a.root.rotation.set(-flinch*.09,Math.atan2(dx,-ds),-(u.side||1)*flinch*.085)
 a.root.scale.setScalar(u.big?1.38:1)
 a.step16=u.step
 const attack=u.range<gap+.6?1-sat9(u.cooldown/1.6):0
 a.animate(clock+u.slot*.23,attack,false,flinch*.7);blend16(a,flinch?"hit":attack>.52?"attack":"walk",dt)
 if(u.id===22)a.spine.rotation.x+=.42
 if(u.id===6){a.spine.rotation.x+=.56;a.hips.position.y-=.16}
 clothStep16(a,dt)
 const base=a.root.position.clone().project(cam16),top=a.root.position.clone();top.y+=u.big?2.96:2.04;top.project(cam16)
 u.x=(1+base.x)*W/2;u.y=(1-base.y)*400;u.h=Math.abs(top.y-base.y)*400;u.w=u.h*(u.id===18?1.09:u.big?.59:.42)
 u.inView=base.z<1&&base.z>0&&Math.abs(base.x)<1.05
 if(u.inView&&u.hp<u.max&&!u.big){ctx.fillStyle='#e85d1a';ctx.fillRect(u.x-24,u.y-u.h,48*u.hp/u.max,4)}
}
function progress16(){
 const p=player16
 if(!units.length&&!finish9&&Math.hypot(p.x,trigger16()-p.s)<1.95){
 if(wave&&wave%3===0&&wave<12){
 sector=wave/3;savePoint15();preload13(sector+1);backdrop();life=Math.min(kit15.max,life+1);ammo=gun[1];reloading=0;place12();terrain16()
 }
 sendWave(wave===12)
 }
 case16.position.set(-1.24,-1.46, -sector*16.5-1.27);case16.visible=kit15.crate>0
 beacon16.position.set(0,-1.46,-trigger16());beacon16.visible=!units.length&&!finish9
}
function settle16(dt){
 for(let i=fallen.length-1;i>=0;i--){
 const u=fallen[i],a=u.rig;u.age+=dt
 const t=sat9(u.age/u.duration),e=ease16(t)
 a.root.rotation.x=-1.48*e;a.root.rotation.z=u.side*.32*e;a.root.position.y=-1.46+height16(u.wx,u.ws)+.18*e
 a.collapse?.(t,u.side,.06*Math.sin(9*t));blend16(a,"death",dt);clothStep16(a,dt)
 if(t===1&&!u.landed){u.landed=true;noise(.13,152,.14)}
 if(u.age>u.duration+2.5){cast.remove(a.root);fallen.splice(i,1)}
 }
}
function tickBattle(dt){
 if(Math.abs(W-800*innerWidth/innerHeight)>1)backdrop()
 clock+=dt;heroTick15(dt);step16(dt)
 const p=player16
 if(avatar16.tool!==weapon15){avatar16.grip.removeFromParent();gear15(avatar16,-1-hero,weapon15);avatar16.history=null;avatar16.mode=null}
 cool=Math.max(0,cool-dt);flare=Math.max(0,flare-dt);impact=Math.max(0,impact-dt)
 if(reloading){reloading=Math.max(0,reloading-dt);if(!reloading){ammo=gun[1];tone(340,150,.12)}}
 if(finish9){finish9-=dt;if(finish9<=0){finish9=0;cleared(100*kills+250*life+1000);return}}
 progress16();follow16(cam16,true);ctx.clearRect(0,0,W,H)
 for(const u of units)stalk16(u,dt)
 if(!life){panel('lost','<h2>'+tr('রাত এখনো বাকি','The night continues')+'</h2>'+menuButton('continue15()','আবার খেলো','Retry')+menuButton('route()','সব অধ্যায়','Chapters')+menuButton('home()','মেনু','Menu'),bosses[level]);return}
 if(held16('fire'))command('fire')
 if(trigger9&&cursor9&&gun[1]===24)command('fire',cursor9.x,cursor9.y)
 settle16(dt);updateGun9(dt)
 avatar16.root.position.set(p.x,height16(p.x,p.s)-1.46,-p.s)
 avatar16.root.rotation.y=Math.PI-p.yaw;playerPose16(avatar16,dt,true)
 tick13()
 roadside13.position.z=-Math.round((p.s-2)/18)*18
 laneLight12.position.set(p.x+1,1,-p.s-2);cold12.position.set(-3,.8,-p.s-3)
 moon.position.set(-4,8,-p.s);moon.target.position.z=-p.s-4;rim.position.z=-p.s-4
 lamp15.position.set(p.x-1,.4,-p.s-1)
 skyTex.repeat.set(.94,.78);skyTex.offset.set(.03+Math.sin(p.view)*.18+p.x*.004,.004)
 blast.position.set(p.x+.36,.03,-p.s-.61);blast.intensity=flare*148
 shafts16.position.z=roadside13.position.z;depth18();light18();searchLight17();drive16(dt);shadows17();effects17(dt);reflect13();renderer.render(stage,cam16)
 traces9(dt);hazard15(dt);gunFX(dt);bossHUD15()
 el('flash').style.opacity=impact;guide16()
}
