const patterns15=[
 ['ঢেউ|Sludge wave','প্রপেলার|Rotor','ডাক|Summon'],
 ['অঙ্গার|Embers','কালো ধোঁয়া|Smoke','ধাক্কা|Charge'],
 ['শিকল|Chains','জলোচ্ছ্বাস|Tide','আঁশের বর্ম|Scales'],
 ['ফাঁস|Snare','ছায়া|Decoys','ঘূর্ণি|Vortex'],
 ['ঝাঁপ|Leap','গর্জন|Roar','তেল|Oil dash']
]
function boss15(u){
 u.phase=1;u.next=clock+2.6;u.max=u.hp=30+2*level;u.shield=level===2?6:0
 u.cores=0;u.speed=.6;u.turn=0
 tone(130,28,1)
}
function attack15(u){
 const k=kit15
 if(k.immune||k.stun)return
 const m=level*3+u.phase-1
 if([3,17,19,26,27].includes(m)){
 for(let i=-1;i<=1;i++)projectile15(u,[3,27].includes(m)?'ember':'scrap',i*70)
 }else if([4,13,16,21,24].includes(m)&&!fire15){
 k.fog=4;if(hero!==4)k.slow=2
 }else if([2,10].includes(m)){
 for(let j=0;j<2;j++)units.push({big:false,add:true,id:m===2?2:6,hp:2,max:2,slot:j?pack-1:0,row:1,entry:clock,p:.22,speed:1.24,blink:0})
 }else if([0,7,15,29].includes(m)){
 k.puddle=3;k.slow=1.5;impact=.27;u.p=.71
 }else if([6,9,18].includes(m)){
 k.slow=3;k.energy=Math.max(0,k.energy-30);u.p=.76
 }else if([8,25,28].includes(m)){
 u.shield=Math.min(8,u.shield+3)
 }else{
 u.p=1;u.rush15=.54
 if(m===14)k.puddle=2
 }
}
function cycle15(u,dt){
 const phase=u.hp>u.max*.67?1:u.hp>u.max*.34?2:3
 if(phase>u.phase){
 u.phase=phase;u.next=clock+1.4
 if(level===2||level===8&&phase===2||level===9&&phase===2)u.shield=5
 if(level===9&&phase===3){u.shield=0;u.cores=3}
 if(level===3&&phase===2)attack15(u)
 tone(97,28,.78)
 }
 const until=u.next-clock
 if(kit15.stun){u.next+=dt;return}
 if(until<=0){attack15(u);u.turn++;u.next=clock+4.25-.55*u.phase}
 u.rush15=Math.max(0,(u.rush15||0)-dt)
}
function bossHUD15(){
 const u=units.find(a=>a.big)
 if(!u)return
 const x=W*.5,y=W<780?224:202,span=Math.min(W*.72,580),soon=u.next-clock<1.15
 ctx.save();ctx.translate(x,y);ctx.textAlign='center';ctx.fillStyle='#071115e6';ctx.fillRect(-span/2,-32,span,47)
 ctx.font='bold '+Math.min(20,W/25)+'px sans-serif';ctx.fillStyle=soon?'#ff9954':'#fff0d4'
 // Draw the warning independently of system color-emoji support.
 if(soon){
 ctx.save();ctx.translate(-span/2+16,-14)
 ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(11,9);ctx.lineTo(-11,9);ctx.closePath();ctx.fill()
 ctx.fillStyle='#261b11';ctx.fillRect(-1,-5,2,7);ctx.fillRect(-1,4,2,2);ctx.restore()
 }
 ctx.fillText(tr('পর্যায় ','Phase ')+u.phase+' / 3   '+patterns15[level][u.phase-1].split('|')[+prefs.en]+(soon?' · C':'')+(u.shield?'   ◈ '+u.shield:'')+(u.cores?'  ◎ '+u.cores:''),0,-6,span-(soon?60:10))
 ctx.fillStyle='#7a4232';ctx.fillRect(-span/2,4,span,7);ctx.fillStyle=u.shield?'#85e8ff':'#e85d1a';ctx.fillRect(-span/2,4,span*u.hp/u.max,7)
 ctx.restore()
 if(u.cores||u.shield){ctx.strokeStyle='#fff6ad';ctx.lineWidth=3;for(let i=0;i<(u.cores||1);i++){ctx.beginPath();ctx.arc(u.x+u.w*(i-1)*.2,u.y-.64*u.h,14,0,7);ctx.stroke()}}
}
function hit15(u){
 const dmg=gun[2]*(kit15.power?2:1)
 if(u.shield){u.shield=Math.max(0,u.shield-Math.ceil(dmg));return}
 if(u.cores){
 if(Math.abs(aimY-u.y+.64*u.h)<.18*u.h)u.cores--
 else say15(tr('সোনালি দাগে মারো','Hit the gold targets'))
 return
 }
 u.hp=Math.max(u.phase===1?Math.floor(u.max*.67):u.phase===2?Math.floor(u.max*.34):0,u.hp-dmg)
}
function moveBoss15(u){
 if(!u.big)return
 const f=clock*2
 if(level===3||level===7)u.y-=36+21*Math.sin(f)
 if(level===7&&u.phase>1)u.x+=.23*W*Math.sign(Math.sin(clock*1.6))
 if(level===4){u.x+=W*.185*Math.sin(f);u.y-=Math.max(0,Math.sin(f*2))*32}
 if(u.rush15)u.h*=1+.2*Math.sin(5.8*u.rush15)
}
function leviathan15(a){
 const {head,spine,bones}=a
 head.children.forEach(o=>o.visible=false)
 const shell=contour('ilish15',[[-.18,.08,.14,.12],[-.11,.19,.25,.095],[0,.22,.258,.066],[.089,.182,.213,.036],[.166,.082,.128],[.19,.012,.02]],.008,30)
 shape(head,shell,0x548198,0,0,0,1,1,1).material=scale15();spine.children.filter(o=>o.geometry===shirt).forEach(o=>o.material=scale15())
 for(const s of [-1,1]){
 shape(head,oval,0xbbfbff,.119*s,.021,.28,.064,.027,.034,true).rotation.z=.24*s
 tube12(head,[s*.171,.07,.241],[s*.06,.033,.319],.031,.023,0x244558,true)
 tube12(head,[s*.139,-.126,.261],[0,-.084,.36],.019,.013,0x142332)
 for(let j=0;j<4;j++)shape(head,oval,0x132b37,s*.184,-.032,.16-j*.052,.056,.193,.016).rotation.x=.24
 }
 for(let j=0;j<7;j++)shape(head,horn,0x397d98,0,.211,.13-j*.052,.062,.28-j*.018,.077).rotation.x=-.43
 for(const b of bones){
 shape(b.arm,oval,0x7a4232,.056*b.s,0,0,.397,.29,.45).material=grainMaterial12(paint.get(0x7a4232+':false'),'steel')
 for(let j=0;j<4;j++)shape(b.arm,oval,0xa7acac,b.s*(.02+j*.041),.035,.204,.026,.026,.031)
 }
 spine.scale.set(1.27,1.06,1.25)
}
patterns15.push(
 ['ফাটল|Fissure','ধুলাঝড়|Dust storm','কাঁটা|Thorns'],
 ['পাক|Coils','বোতল|Bottle mortar','লেজের আঘাত|Tail whip'],
 ['বিষবাষ্প|Poison','কাস্তে|Scythe','ঝাঁপ|Blink strike'],
 ['বাষ্প|Steam','ঢাল|Shield','ধাতব বৃষ্টি|Scrap'],
 ['আগুন|Firestorm','প্লাস্টিক|Membrane','তিন উৎস|Tidal cores'])
function pollution15(a,id){
 if(id===20){
 for(let i=0;i<10;i++){
 const m=shape(a.hips,new T.TorusGeometry(.27+i*.012,.048,6,17),i%2?0x7a4232:0x44342f,0,-i*.09,0,1,1,1)
 m.rotation.x=Math.PI/2+.19*Math.cos(i)
 }}
 if(id!==22&&id!==23)return
 const film=new T.MeshPhysicalMaterial({color:0xa9c8bb,roughness:.18,transparent:true,opacity:.37,side:T.DoubleSide,depthWrite:false,clearcoat:1})
 for(let i=0;i<9;i++){
 let t=i*.697
 const sheet=new T.PlaneGeometry(.255,.79,5,10),p=sheet.attributes.position
 for(let j=0;j<p.count;j++)p.setZ(j,.029*Math.sin(j*13.43)+.023*Math.sin(j*.32))
 sheet.computeVertexNormals()
 const m=new T.Mesh(sheet,film);m.position.set(Math.sin(t)*.28,.29,Math.cos(t)*.195);m.rotation.y=t;a.spine.add(m)
 for(let j=0;j<3;j++)shape(m,block,[0xbf293c,0xe6c04d,0x229d9a,0x376aa8][(i+j)%4],.052*Math.cos(i+j),.25-j*.216,.036,.082,.111,.012).rotation.z=i+j
 }
 for(let s of [-1,1])tube12(a.spine,[s*.19,.31,-.1],[s*.44,.899,-.09],.083,.064,0x7a4232,true)
}
