import fs from 'node:fs'
export default async function movement(p,assert,full){
 const dir='qa/screenshots/manual-movement'
 fs.mkdirSync(dir,{recursive:true})
 const shot=async n=>p.screenshot({path:dir+'/'+(full?'webgl-':'')+n+'.jpg',quality:91})
 await p.evaluate(()=>{muted=true;start();window.coords=()=>[player16.x,player16.s,player16.yaw,player16.view,state]})
 const initial=await p.evaluate(()=>coords())
 await p.waitForTimeout(2050)
 assert.deepEqual(await p.evaluate(()=>coords()),initial)
 console.log('idle 2s',initial)
 await shot('idle')
 await p.evaluate(()=>{window.oldFrame=frame;frame=()=>{}})
 await p.waitForTimeout(110)
 const press=async code=>{
 await p.keyboard.down(code)
 await p.evaluate(()=>{for(let i=0;i<8;i++)update(.04)})
 await p.keyboard.up(code)
 const stopped=await p.evaluate(()=>coords())
 await p.evaluate(()=>update(.04))
 assert.deepEqual((await p.evaluate(()=>coords())).slice(0,3),stopped.slice(0,3))
 return stopped
 }
 const right=await press('ArrowRight'),forward=await press('ArrowUp')
 const back=await press('ArrowDown'),left=await press('ArrowLeft')
 assert(right[0]===0&&right[1]===0&&right[2]>.4&&right[3]>.3)
 assert(forward[0]>0&&forward[1]>0&&back[0]<forward[0]&&back[1]<forward[1])
 assert(Math.abs(left[2])<.001&&left[0]===back[0]&&left[1]===back[1])
 console.log('Native keyboard passed')
 const runs=await p.evaluate(()=>{
 window.sendKey=(code,type)=>{
 const key=code.startsWith('Key')?code.slice(3).toLowerCase():code==='Space'?' ':code
 const e=new KeyboardEvent(type,{code,key,bubbles:true,cancelable:true})
 document.body.dispatchEvent(e)
 if(type==='keydown'&&(code.startsWith('Arrow')||code==='Space')&&!e.defaultPrevented)throw Error('Scroll not suppressed')
 }
 window.holdKey=(code,n=0)=>{
 sendKey(code,'keydown')
 const render=renderer.render;renderer.render=()=>{}
 const step=()=>state==='fight'?tickBattle(.04):update(.04)
 for(let i=0;i<n;i++)step()
 sendKey(code,'keyup')
 const stop=coords()
 if(n){step();if(coords().slice(0,3).some((x,i)=>x!==stop[i]))throw Error('drift '+code)}
 renderer.render=render
 return coords()
 }
 const turns=[['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'],['KeyD','KeyA','KeyW','KeyS']].map(([r,l,u,d])=>{
 start()
 return [holdKey(r,9),holdKey(u,12),holdKey(d,6),holdKey(l,9)]
 })
 pauseGame();el('mode16').value='strafe';el('mode16').dispatchEvent(new Event('change'));pauseGame()
 const sides=[coords(),holdKey('ArrowLeft',6),holdKey('KeyD',6)]
 prefs.mode='turn';storeGame();home();choose(1);hero=2;fight()
 tickBattle(.03);atmos(lastFX+100)
 return {turns,sides,count:units.length}
 })
 console.log(JSON.stringify(runs))
 for(const [r,f,b,l] of runs.turns){
 assert(r[2]>.5&&r[3]>.35&&r[0]===0&&r[1]===0)
 assert(f[0]>.4&&f[1]>.5&&b[0]<f[0]&&b[1]<f[1])
 assert(Math.abs(l[2])<.001&&l[0]===b[0]&&l[1]===b[1])
 }
 const [before,side,other]=runs.sides
 assert(side[0]<before[0]&&side[2]===before[2]&&other[0]>side[0])
 assert.equal(runs.count,0);await shot('before')
 assert(await p.evaluate(()=>{
 holdKey('KeyE');holdKey('KeyE');holdKey('ArrowUp',23)
 tickBattle(.04);atmos(lastFX+100)
 return prefs.logs.includes(1)&&units.length===4&&wave===1
 }))
 await shot('after')
 assert(await p.evaluate(()=>{
 holdKey('KeyF');holdKey('KeyQ');holdKey('Space');holdKey('Escape')
 return ammo<gun[1]&&kit15.immune>0&&fire15>0&&state==='paused'
 }))
 await shot('pause')
 console.log('movement passed')
 await p.evaluate(()=>{home();frame=oldFrame;requestAnimationFrame(frame)})
}
