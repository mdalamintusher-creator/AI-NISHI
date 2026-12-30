import {server} from '../scripts/serve.mjs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const b=await chromium.launch({executablePath:process.env.CHROME||(fs.existsSync('/tmp/chromium')?'/tmp/chromium':undefined),args:['--no-sandbox','--enable-unsafe-swiftshader']})
const errors=[]
const p=await b.newPage({viewport:{width:1080,height:676}})
p.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,300));errors.push(m.text().slice(0,160))}})
p.on('pageerror',e=>{console.log(e.stack.slice(0,420));errors.push(e.message)})
p.on('response',r=>{if(r.status()>=400)errors.push(r.status())})
try{
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0})
await p.goto('http://127.0.0.1:'+server.address().port+'/AI-NISHI/?viewer=1')
await p.evaluate(()=>{
 const orig=T.BufferGeometry.prototype.computeBoundingSphere
 T.BufferGeometry.prototype.computeBoundingSphere=function(){
 if(this.attributes.position&&!this.attributes.position.array.every(Number.isFinite))throw Error(this.type+' '+this.attributes.position.count+' '+state+' '+new Error().stack.slice(0,450))
 orig.call(this)
 }
})
for(let code of ['hero=1;start();keys16.add("up");for(let i=0;i<66;i++){update(.036);followRunner(.036)}keys16.clear();renderLane14();renderer.render(world,camera)','hero=2;level=1;fight()','keys16.add("up");const fn=renderer.render;renderer.render=()=>{};for(let i=0;i<32;i++)tickBattle(.055);keys16.clear();renderer.render=fn;tickBattle(.032)']){
 await p.evaluate(code);console.log(code.slice(0,24))
}
assert.deepEqual(errors,[])
}finally{await b.close();server.close()}
