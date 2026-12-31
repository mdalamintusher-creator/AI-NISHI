// Convert verified 1K Poly Haven JPG triplets into one local deferred data script.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const src=process.argv[2]
const assets=JSON.parse(fs.readFileSync('assets/scans18.json'))
const packed=assets.map(({id},i)=>['diff','nor_gl','arm'].map((k,j)=>{
 const dim=i===0?[1024,1024,512][j]:[768,512,384][j]
 const file=src+'/'+id+'_'+k+'_1k.jpg'
 const bytes=execFileSync('convert',[file,'-resize',dim+'x'+dim,'-strip','-quality',['83','88','78'][j],'webp:-'],{maxBuffer:2000000})
 return 'data:image/webp;base64,'+bytes.toString('base64')
}))
fs.writeFileSync('surfaces18.js','installScans18('+JSON.stringify(packed)+')\n')
