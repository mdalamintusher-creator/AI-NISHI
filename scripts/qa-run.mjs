import {server} from './serve.mjs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const errors=[],full=process.argv.includes('--full')
const b=await chromium.launch({executablePath:process.env.CHROME||(fs.existsSync('/tmp/chromium')?'/tmp/chromium':undefined),args:['--no-sandbox','--enable-unsafe-swiftshader',...full?[]:['--disable-webgl']]})
try{
const page=await b.newPage({viewport:{width:1100,height:680}})
page.setDefaultTimeout(120000)
page.on('pageerror',e=>{errors.push(e.message);console.log(e.stack?.slice(0,300))})
page.on('console',m=>{if(m.text().startsWith('QA '))console.log(m.text())})
page.on('console',m=>{if(m.type()==='error'){errors.push(m.text().slice(0,350));console.log(errors.at(-1))}})
page.on('response',r=>{if(r.status()>=400)errors.push(r.url().slice(0,120))})
const base='http://127.0.0.1:'+server.address().port+'/AI-NISHI/'
await page.goto(base)
assert.equal(await page.evaluate(()=>state),'home')
if(full){await page.evaluate(()=>window.scansReady18);assert(await page.evaluate(()=>scanData18.filter(row=>row.length===3&&row.every(t=>t.naturalWidth>0)).length===7))}
await (await import('../qa/movement.mjs')).default(page,assert,full)
if(fs.existsSync('qa/check.mjs'))await (await import('../qa/check.mjs')).default(page,full,base,assert)
await page.waitForTimeout(250)
assert.deepEqual(errors,[])
console.log('Browser checks passed')
}finally{await b.close();server.close()}
