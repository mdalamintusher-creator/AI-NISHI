const menace15=['','ঘণ্টা','ঝাঁপ','দড়ির ফাঁস','কাস্তে','আগুন','প্লাস্টিকের জাল','বিষাক্ত কাদা']
const danger15=['','Rush','Lunge','Rope','Sickle','Ember','Snare','Sludge']
function troop15(u){
 if(u.big)return
 if(u.id===1&&!sound15('bell')){tone(1140,820,.26);tone(1740,1420,.35)}
 if(u.id===7){u.hp+=2;u.max=u.hp}
 u.speed*=[1,1.25,.79,.73,1,.77,.96,.65][u.id]||1
}
function ai15(u,dt){
 const k=kit15
 if(u.big||k.stun)return
 if(u.id===2&&u.p>.69)u.p+=dt*.17
 if(u.id===6&&u.p>.62)u.p+=dt*.11
 if(u.id===5&&u.p>.5&&!u.shot){
 u.shot=1;k.fog=2
 projectile15(u,'ember')
 }
 if(u.id===3&&u.p>.76&&!u.pulled){
 u.pulled=1;units.forEach(a=>{if(a!==u&&!a.big)a.p+=.06})
 }
 if(u.p>.78&&!u.warned){u.warned=true;say15((tr(menace15,danger15)[u.id]||tr('আক্রমণ','Attack'))+' · C',1.1)}
}
function contact15(u){
 const k=kit15
 if(u.id===4)k.bleed=2.3
 if([3,6,7].includes(u.id))k.slow=3.5
 if(u.id===7)k.puddle=3
 if(u.id===5)k.fog=3
}
function projectile15(u,type,offset=0){
 const k=kit15;k.arcs??=[]
 k.arcs.push({tx:player16.x+offset/90,ts:player16.s,x:u.x||W/2,y:u.y-u.h*.5||370,t:0,type,offset})
}
function hazard15(dt){
 const k=kit15
 if(k.bleed>0){k.bleed-=dt;if(k.bleed<=0&&!k.immune)life=Math.max(1,life-1)}
 ctx.save()
 if(k.puddle>0){k.puddle-=dt;ctx.fillStyle='#5c6e3b96';ctx.beginPath();ctx.ellipse(W/2,655,W*.3,34,0,0,7);ctx.fill();if(!k.immune)k.energy=Math.max(0,k.energy-dt*20)}
 if(k.fog&&!fire15){ctx.fillStyle='rgba(99,114,68,'+Math.min(.54,k.fog*.38)*(hero===4?.28:1)+')';ctx.fillRect(0,0,W,H)}
 for(const a of k.arcs||[]){
 a.t+=dt*.74;let f=a.t
 ctx.fillStyle=a.type==='ember'?'#ff863a':'#92b3be'
 ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=15
 ctx.beginPath();ctx.arc(a.x*(1-f)+(W/2+a.offset)*f,a.y+(643-a.y)*f-180*Math.sin(f*Math.PI),5+17*f,0,7);ctx.fill()
 if(f>=1&&!fire15&&!k.immune&&Math.hypot(a.tx-player16.x,a.ts-player16.s)<1.4){life=Math.max(1,life-1);impact=.32;k.immune=.61}
 }
 k.arcs=k.arcs?.filter(a=>a.t<1)
 ctx.restore()
}
function reward15(u){
 if(u.big)return
 if(kills%11===0){kit15.kits++;say15(tr('ওষুধ +১','Kit +1'))}
 else if(kills%7===0){kit15.flares++;say15(tr('ফ্লেয়ার +১','Flare +1'))}
 else kit15.energy=Math.min(100,kit15.energy+4)
}
