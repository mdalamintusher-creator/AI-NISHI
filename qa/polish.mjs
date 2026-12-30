import {server} from '../scripts/serve.mjs'
import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const dir=process.argv[2]||'qa/screenshots/polish-pass'
fs.mkdirSync(dir,{recursive:true})
const errors=[]
const b=await chromium.launch({executablePath:process.env.CHROME||(fs.existsSync('/tmp/chromium')?'/tmp/chromium':undefined),args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1280,height:800}})
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,520))})
p.on('response',r=>{if(r.status()>=400)errors.push(r.url().slice(0,120))})
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0})
await p.goto('http://127.0.0.1:'+server.address().port+'/AI-NISHI/?viewer=1',{timeout:90000})
await p.evaluate(()=>{muted=true})
if(errors.length)console.log(errors.slice(0,3))
assert(await p.evaluate(()=>renderer.isWebGLRenderer&&state==='studio'))
const views=[
 ['abir-face',0,'idle',.47,true],['abir-body',0,'walk',.2,false],
 ['nila-pallu',1,'walk',2.74,false],['nila-turn',1,'run',3.57,false],
 ['kabir-aim',2,'aim',-.34,false],['kabir-close',2,'aim',.55,true],
 ['aduri-front',4,'walk',.58,true],['aduri-braids',4,'run',3.33,true],
 ['leviathan',22,'walk',.05,false],['net',23,'attack',.64,false],['ogre',28,'attack',.08,false]]
for(const [name,i,pose,turn,zoom] of views){
 await p.evaluate(i=>{if(stageIndex!==i)studio(i)},i)
 await p.waitForTimeout(100)
 await p.evaluate(([pose,turn,zoom])=>{
 pose15=pose;closeUp=zoom;spin=turn;previewTime=0
 const draw=renderer.render;renderer.render=()=>{}
 for(let j=0;j<52;j++)preview(1/60)
 renderer.render=draw;atmos(lastFX+100);preview(1/60)
 model.root.traverse(m=>{if(m.isMesh&&m.userData.fabric){if(!m.geometry.attributes.position.array.every(Number.isFinite))throw Error('cloth nonfinite')}})
 },[pose,turn,zoom])
 await p.screenshot({path:dir+'/'+name+'.jpg',quality:93})
 console.log(name,errors[0]||'ok');assert.deepEqual(errors,[])
}
await p.evaluate(()=>{hero=1;start();keys16.add("up");for(let i=0;i<66;i++){update(.036);followRunner(.036)}keys16.clear();renderLane14();renderer.render(world,camera);atmos(lastFX+100)})
await p.screenshot({path:dir+'/chase.jpg',quality:92})
await p.evaluate(()=>{hero=2;level=1;fight()})
await p.waitForTimeout(250)
await p.evaluate(()=>{keys16.add("up");const fn=renderer.render;renderer.render=()=>{};for(let i=0;i<32;i++)tickBattle(.055);keys16.clear();renderer.render=fn;tickBattle(.032);atmos(lastFX+100)})
await p.screenshot({path:dir+'/gameplay.jpg',quality:92})
assert.deepEqual(errors,[]);console.log('Passed')
}finally{await b.close();server.close()}
