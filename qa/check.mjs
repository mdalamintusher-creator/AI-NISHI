import {glbTest} from './glb.mjs'
export default async function check(p,full,base,assert){
 if(full){await p.goto('file://'+process.cwd()+'/offline.html',{timeout:90000});await p.evaluate(()=>window.scansReady18);await p.evaluate(()=>{hero=1;level=5;fight()});assert(await p.evaluate(()=>scanData18.length===7&&terrainMesh16.material.userData.scanned===4));return}
 console.log('GLB and portrait')
 await p.goto(base)
 await glbTest(p,assert)
 console.log('campaign simulation')
 const result=await p.evaluate(()=>{
 const report=[]
 muted=true
 const render=renderer.render;renderer.render=()=>{}
 for(let i=0;i<30;i++){studio(i);preview(.04);if(!Number.isFinite(model.root.position.y))throw Error('position')}
 console.log("QA gallery passed")
 for(hero=0;hero<7;hero++){
 start();prefs.mode='strafe';keys16.add('up')
 for(let j=0;j<2600&&state==='run';j++){
 const e=events[index]
 keys16.delete('left');keys16.delete('right')
 if(e){
 const side=e.kind==='left'?-1:e.kind==='right'?1:0
 if(side&&side*player16.x<1.72)keys16.add(side<0?'left':'right')
 if(!side&&e.at-meters<1.39&&e.at>meters)key16(e.kind)
 }
 update(.04)
 }
 if(state!=='gate')throw Error('chase '+[state,hero,meters,index,life])
 for(let i=0;i<5;i++)key16('use')
 if(state!=='fight')throw Error('gate')
 }
 prefs.mode='turn'
 for(level=0;level<10;level++){
 console.log("QA chapter", level+1)
 hero=level%7;fight()
 const phases=new Set()
 for(let j=0;j<4800&&state==='fight';j++){
 keys16.delete("up");keys16.delete("left");keys16.delete("right")
 if(!units.length&&!finish9){const err=angle16(Math.atan2(-player16.x,trigger16()-player16.s)-player16.yaw);if(Math.abs(err)>.16)keys16.add(err>0?"right":"left");else keys16.add("up")}
 if(life<5)key16('kit')
 if(units.length){key16('skill');if(!kit15.stun&&nearest16().range<2.4)key16('flare');command('fire')}
 const boss=units.find(u=>u.big)
 if(boss)phases.add(boss.phase)
 tickBattle(.08)
 }
 report.push([level,state,wave,kills,sector,[...phases],player16.s,player16.x,life,units.map(u=>[u.id,Math.round(u.range)])])
 }
 renderer.render=render;level=0;hero=0;home()
 return report
 })
 console.log(JSON.stringify(result));assert(result.every(a=>a[1]==='won'&&a[2]===12&&a[4]===3&&a[5].length===3))
}
