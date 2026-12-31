import './fetch-assets.mjs'
import fs from 'node:fs'
import {build} from 'esbuild'
const read=f=>fs.readFileSync(f,'utf8')
let src=read('source/game.html')
let extra='const manifest15='+read('public/assets/manifest.json')+';'
for(let dir of ['core','data','render','rig','anim','entities','levels','audio','ui'])for(let f of fs.readdirSync(dir).sort((a,b)=>Number(b.endsWith('.ts'))-Number(a.endsWith('.ts')))){
 if(f.endsWith('.ts')){
 const r=await build({entryPoints:[dir+'/'+f],bundle:true,write:false,format:'iife',globalName:f.split('.')[0],minify:true,plugins:[{name:'engine',setup(b){b.onResolve({filter:/^three$/},()=>({path:'three',namespace:'local'}));b.onLoad({filter:/.*/,namespace:'local'},async()=>({contents:'export const {'+Object.keys(await import('three')).join(',')+'}=window.THREE'}))}}]})
 extra+=r.outputFiles[0].text+';\n'
 }else if(f.endsWith('.js'))extra+=read(dir+'/'+f)+';\n'
}
const patch=(from,to)=>{if(!src.includes(from))throw Error(from);src=src.replace(from,()=>to)}
const range=(a,b,s)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);if(i<0||j<0)throw Error(a+" to "+b);src=src.slice(0,i)+s+src.slice(j)}
for(let f of fs.readdirSync('scripts').sort())if(f.endsWith('.patch.mjs'))(await import('./'+f)).default(patch,range)
patch('home();requestAnimationFrame(frame)',extra+'launch15();requestAnimationFrame(frame)')
patch('</style>',read('ui/game.css')+'</style>')
for(let [,code] of src.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new Function(code)
fs.writeFileSync('index.html',src)
let offline=src.replace('function preload13(pass){','function preload13(pass){return;').replace(/<script src="\.\/(.*?)" defer><\/script>/g,(_,f)=>'<script>'+read(f)+'</script>')
offline=offline.replace('</html>',()=>[1,2,3].map(n=>'<script>'+read('pass13-'+n+'.js')+'</script>').join('')+'</html>')
fs.writeFileSync('offline.html',offline)
