import {server} from '../scripts/serve.mjs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1040,height:680}})
p.setDefaultTimeout(150000)
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,450))})
p.on('response',r=>{if(r.status()>=400)errors.push(r.status())})
await p.addInitScript(()=>window.requestAnimationFrame=()=>0)
await p.goto('http://127.0.0.1:'+server.address().port+'/AI-NISHI/?viewer=1')
await p.evaluate(async()=>{await scansReady18;muted=true;await Promise.all(portraits.map(src=>{let im=new Image();im.src=src;return im.decode()}))})
for(const i of [0,1,2,3,4,5,6]){
 await p.evaluate(i=>{studio(i)},i)
 await p.evaluate(async()=>await sheets.get(stageIndex)?.decode())
 const checks=await p.evaluate(()=>{
 const a=model
 const parts=[a.spine,a.head,...a.bones.flatMap(b=>[b.arm,b.hand,b.leg,b.foot])]
 let jump=0,drift=0,peak=""
 const poses=['idle','walk','aim','attack','reload','hit','strafe','idle','death']
 const draw=renderer.render;renderer.render=()=>{}
 for(const pose of poses){
 pose15=pose;previewTime=0
 for(let j=0;j<30;j++){
 const rotations=parts.map(o=>o.quaternion.clone())
 preview(1/60)
 if(!j)for(const [k,o] of parts.entries()){const delta=rotations[k].angleTo(o.quaternion);if(delta>jump){jump=delta;peak=pose+" "+k}}
 const hand=a.bones[1].hand
 const socket=hand.worldToLocal(a.grip.getWorldPosition(new T.Vector3()))
 drift=Math.max(drift,socket.distanceTo(new T.Vector3(0,-.072,.036)))
 }
 }
 renderer.render=draw
 return {jump,drift,peak}
 })
 console.log(i,checks)
 assert(checks.drift<.0001&&checks.jump<.125)
 assert.deepEqual(errors,[])
}
}finally{await b.close();server.close()}
