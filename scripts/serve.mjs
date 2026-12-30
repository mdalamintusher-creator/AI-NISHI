import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
export const server=http.createServer((req,res)=>{
const f=path.resolve('.'+new URL(req.url,'http://localhost').pathname.replace(/^\/AI-NISHI\//,'/'))
let file=f===process.cwd()?f+'/index.html':f
if(!file.startsWith(process.cwd()+'/')||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404).end();return}
res.setHeader('Content-Type',file.endsWith('.js')?'application/javascript':file.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream')
fs.createReadStream(file).pipe(res)
}).listen(Number(process.env.PORT||4173),'127.0.0.1')
