import {glbTest} from "./glb.mjs"
import fs from 'node:fs'
export default async function check(p,full,base,assert){
 if(!full)await glbTest(p,assert)
 const result=full?null:await p.evaluate(()=>{
 const report=[]
 muted=true
 const render=renderer.render
 renderer.render=()=>{}
 for(let i=0;i<30;i++){studio(i);preview(.05);if(!Number.isFinite(model.root.position.y))throw Error('position')}
 for(hero=0;hero<7;hero++){
 start();let timer=0
 while(state==='run'){
 const e=events[index]
 if(e){const side=e.kind==='left'?-1:1;timer-=.04
 if(['left','right'].includes(e.kind)){if(e.at-meters<13&&lane*side<2&&timer<=0){act(e.kind);timer=.285}}else if(e.at-meters<2.3)act(e.kind)}
 update(.04);followRunner(.04)
 }
 for(let j=0;j<5;j++)act('seal')
 if(state!=='fight')throw Error('gate '+hero+' '+state)
 }
 const orig=[renderCast,drawGun,settle9,impact9]
 renderCast=drawGun=settle9=impact9=()=>{}
 for(level=0;level<10;level++){
 hero=level%7;fight();command('swap');command('swap');command('flare')
 loot15(W*.114,602);loot15(W*.114,602)
 let phases=new Set()
 for(let j=0;j<3900&&state==='fight';j++){
 const u=units.find(a=>a.big)
 if(u){phases.add(u.phase);if(u.next-clock<.32)command('dodge')}
 if(life<4)command('kit')
 command('skill');command('fire');tickBattle(.08)
 }
 report.push([level,state,kills,sector,[...phases]])
 }
 ;[renderCast,drawGun,settle9,impact9]=orig
 renderer.render=render;level=0;hero=0;home()
 return report
 })
 console.log(JSON.stringify(result))
 if(result)assert(result.every(a=>a[1]==='won'&&a[3]===3&&a[4].length===3))
 if(!full)return
 await p.evaluate(()=>localStorage.clear())
 await p.goto(base+'?viewer=1')
 await p.evaluate(()=>{window.requestAnimationFrame=()=>{};muted=true})
 assert(await p.evaluate(()=>renderer.isWebGLRenderer))
 const shot=async name=>{await p.waitForTimeout(340);const buffer=await p.screenshot({path:'qa/screenshots/'+name+'.jpg',quality:87});assert(buffer.length>12000)}
 for(let i of [0,1,2,4,22,24,28,29]){
 await p.evaluate(i=>{studio(i);closeUp=true},i)
 await p.waitForTimeout(250)
 await p.evaluate(()=>{preview(.05);atmos(performance.now()+200)})
 await shot('viewer-'+i)
 }
 await p.evaluate(()=>home());await shot('home')
 await p.evaluate(()=>choose(2));await shot('select')
 await p.evaluate(()=>selectHero(5));await shot('custom')
 await p.evaluate(()=>{hero=0;start();followRunner(.04);renderer.render(world,camera)});await shot('run')
 for(let i of [1,2,4,8,9]){
 await p.evaluate(i=>{level=i;hero=i%5;fight();if(i!==1){cast.clear();place12();units=[];kills=total;sendWave(true)}},i)
 await p.waitForTimeout(300)
 const stats=await p.evaluate(()=>{renderer.info.autoReset=false;renderer.info.reset();for(let u of units)u.p=.55;clock=2;tickBattle(.06);return [renderer.info.render.calls,renderer.info.render.triangles]});console.log(stats);assert(stats[0]>0&&stats[0]<4500&&stats[1]>0)
 await shot('combat-'+i)
 }
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>{}});await p.goto(new URL('file://'+process.cwd()+'/offline.html').href,{timeout:90000});await p.evaluate(()=>{choose(1);fight()});await shot('offline')
}
