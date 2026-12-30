import fs from 'node:fs'
const dir='public/assets'
fs.mkdirSync(dir,{recursive:true})
const catalog=JSON.parse(fs.readFileSync('assets/approved.json','utf8'))
const credits=[]
for(const {url,creator,license,name} of catalog){
 if(!['CC0-1.0','Public Domain'].includes(license)||!creator||!/^https:\/\//.test(url)||!/^\w+\.(ogg|mp3|glb)$/.test(name))throw Error('Invalid licensed entry')
 try{
 const r=await fetch(url,{signal:AbortSignal.timeout(15000),redirect:'error'})
 if(!r.ok)throw Error('Asset unavailable')
 fs.writeFileSync(dir+'/'+name,new Uint8Array(await r.arrayBuffer()))
 credits.push([name,url,creator,license].join(' · '))
 }catch{console.log('Using built-in procedural asset for',name)}
}
for(const c of credits)if(!fs.readFileSync('CREDITS.md','utf8').includes(c))fs.appendFileSync('CREDITS.md','\n'+c+'\n')
const manifest={models:{},audio:{}}
for(const file of fs.readdirSync(dir).sort()){
 if(!/^\w+\.(ogg|mp3|glb)$/.test(file))continue
 const [id,ext]=file.split('.')
 manifest[ext==='glb'?'models':'audio'][id]='./'+dir+'/'+file
}
fs.writeFileSync(dir+'/manifest.json',JSON.stringify(manifest)+'\n')
