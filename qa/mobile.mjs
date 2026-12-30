import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const b=await chromium.launch({executablePath:process.env.CHROME||(fs.existsSync('/tmp/chromium')?'/tmp/chromium':undefined),args:['--no-sandbox','--disable-webgl']})
try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true})
 const issues=[]
 p.on('pageerror',e=>issues.push(e.message))
 p.on('response',r=>{if(r.status()>=400)issues.push(r.status())})
 await p.goto('file://'+process.cwd()+'/offline.html')
 for(const [label,code] of Object.entries({title:'home()',chapters:'route()',hero:'choose(3);selectHero(6)',view:'studio(4)',hud:'hero=4;fight()'})){
 await p.evaluate(code)
 await p.waitForTimeout(180)
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
 await p.screenshot({path:'qa/screenshots/mobile-'+label+'.jpg'})
 }
 const status=await p.evaluate(()=>{
 command('dodge');command('flare');command('swap');pauseGame();pauseGame()
 const c=state==='fight'&&fire15>0&&kit15.energy<100
 command('fire',W*.114,602);command('fire',W*.114,602)
 savePoint15();home();continue15()
 return [c,state,prefs.logs.includes(level),kit15.max,sector]
 })
 console.log(status)
 assert(status[0]&&status[1]==='fight'&&status[2])
 assert.deepEqual(issues,[])
}finally{await b.close()}
