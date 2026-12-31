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
const out=await p.evaluate(()=>{
 hero=2;level=1;fight()
 const a=avatar16
 const ray=new T.Raycaster()
 let error=0,gap=0,contacts=0
 for(let j=0;j<144;j++){
 const x=Math.sin(j*.31)*2,z=-.5-j*.48
 a.root.position.set(x,height16(x,-z)-1.46,z)
 a.root.rotation.y=Math.PI+j*.197
 locomote16(a,j*.322,1,0,0,0,0,j/60)
 plant19(a)
 a.root.updateMatrixWorld(true)
 for(const b of a.bones){
 if(a.steps19.get(b)[2]>.0001)continue
 const at=b.foot.getWorldPosition(new T.Vector3())
 const q=a.root.worldToLocal(at.clone())
 const origin=at.clone();origin.y+=.5
 ray.set(origin,down16)
 const hit=ray.intersectObject(terrainMesh16,false)[0]
 if(!hit)throw Error("terrain miss")
 error=Math.max(error,Math.abs(hit.point.y-a.root.position.y-ground16(a,b,q.z,q.x)))
 gap=Math.max(gap,Math.abs(at.y-hit.point.y-.094*a.body.scale.y))
 contacts++
 }
 }
 return {error,gap,contacts}
})
console.log(out)
assert(out.error<.00001&&out.contacts>=144&&out.gap<.01)
assert.deepEqual(errors,[])
}finally{await b.close();server.close()}
