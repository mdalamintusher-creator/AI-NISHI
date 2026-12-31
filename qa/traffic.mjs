import {server} from '../scripts/serve.mjs'
import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const b=await chromium.launch({executablePath:process.env.CHROME||(fs.existsSync('/tmp/chromium')?'/tmp/chromium':undefined),args:['--no-sandbox','--enable-unsafe-swiftshader']})
const p=await b.newPage({viewport:{width:1100,height:680}})
const errors=[]
p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,320))})
p.on('pageerror',e=>errors.push(e.message))
p.on('response',r=>{if(r.status()>=400)errors.push(r.status())})
const dir=process.argv[2]||'qa/screenshots/manual-movement'
fs.mkdirSync(dir,{recursive:true})
try{
await p.addInitScript(()=>{window.requestAnimationFrame=()=>{}})
await p.goto('http://127.0.0.1:'+server.address().port+'/AI-NISHI/',{timeout:120000})
await p.evaluate(async()=>{await window.scansReady18;preloadCast18();await Promise.all([...sheets.values()].map(i=>i.decode()))})
await p.evaluate(()=>{hero=1;level=1;muted=true;fight()})
await p.waitForTimeout(500)
const state=await p.evaluate(()=>{
 const draw=renderer.render;renderer.render=()=>{}
 keys16.add('up')
 for(let j=0;j<24;j++)tickBattle(.04)
 keys16.clear();renderer.render=draw;tickBattle(.033)
 const player=player16.s,car=car16.s
 renderer.render=()=>{}
 for(let j=0;j<6;j++)tickBattle(.04)
 renderer.render=draw;tickBattle(.033)
 return [player===player16.s,car16.s>car,rims16[0].rotation.z,particle16.visible,!!world.environment,!!paint16.envMap]
})
console.log(state)
assert(state.every(Boolean))
await p.screenshot({path:dir+'/convoy.jpg',quality:93,timeout:120000})
await p.evaluate(()=>{
 const q=convoy16.position,cam=new T.PerspectiveCamera(46,1100/680,.06,55)
 cam.position.copy(q).add(new T.Vector3(-3.5,1.55,2.8));cam.lookAt(q.x,q.y+.8,q.z)
 el('hud').hidden=el('tools').hidden=field.hidden=true
 renderer.render(stage,cam)
})
await p.screenshot({path:dir+'/car-detail.jpg',quality:94,timeout:120000})
assert.deepEqual(errors,[])
}finally{console.log(errors.slice(0,3));await b.close();server.close()}
