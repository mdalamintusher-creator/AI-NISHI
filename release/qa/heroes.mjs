import {server} from '../scripts/serve.mjs'
import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const dir='qa/screenshots/'+process.argv[2]
fs.mkdirSync(dir,{recursive:true})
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
 const sweep=await p.evaluate(()=>{
 const a=model
 let error=0,stretch=1
 for(const [f,s,turn,run] of [[1,0,0,0],[-1,0,0,0],[1,0,0,1],[0,1,0,0],[0,0,-2,0],[0,0,2,0]]){
 for(let j=0;j<64;j++){
 const angle=j*Math.PI/32
 locomote16(a,angle,f,s,turn,run,0,j/60)
 plant19(a);clothStep16(a,1/60,run?5:2,turn)
 a.root.updateMatrixWorld(true)
 for(const b of a.bones){
 if(a.steps19.get(b)[2]>.00001)continue
 const p=a.root.worldToLocal(b.foot.getWorldPosition(new T.Vector3()))
 error=Math.max(error,Math.abs(p.y-.094*b.foot.scale.y*a.body.scale.y))
 }
 for(const set of a.fabric16)for(const [n,m,l] of set.edges){
 const p=set.pts[n],q=set.pts[m]
 if(p.j&&q.j)stretch=Math.max(stretch,p.p.distanceTo(q.p)/l)
 }
 }
 }
 return {error,stretch}
 })
 console.log(i,sweep)
 assert(sweep.error<.001&&sweep.stretch<1.15)
 if(process.env.SWEEP)continue
 for(const pose of ['walk','aim','back','profile','idle']){
 const stats=await p.evaluate(pose=>{
 const a=model,draw=renderer.render
 renderer.render=()=>{}
 pose15=pose==='profile'?'idle':pose==='back'?'run':pose;spin=pose==='profile'?-1.12:pose==='back'?2.92:pose==='walk'?.33:pose==='aim'?-.49:.54;closeUp=pose==='idle'||pose==='profile'
 for(let j=0;j<26;j++)preview(1/60)
 renderer.render=draw;preview(1/60)
 a.root.updateMatrixWorld(true)
 const local=b=>a.root.worldToLocal(b.getWorldPosition(new T.Vector3()))
 const feet=a.bones.map(b=>local(b.foot).y-.094*b.foot.scale.y*a.body.scale.y)
 return [a.id,pose,a.body.scale.y,feet,local(a.grip).distanceTo(local(a.bones[1].hand)),a.fabric16.every(x=>x.pts.every(q=>Number.isFinite(q.p.length())))]
 },pose)
 console.log(JSON.stringify(stats));if(errors.length)console.log(errors[0])
 assert(Math.abs(Math.min(...stats[3]))<.001);assert(stats[5]&&stats[4]<.14);assert.deepEqual(errors,[])
 await p.screenshot({path:dir+'/'+i+'-'+pose+'.jpg',quality:94})
 }
}
console.log('viewer passed')
}finally{await b.close();server.close()}
