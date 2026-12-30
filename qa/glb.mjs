export async function glbTest(page,assert){
 const result=await page.evaluate(async()=>{
 studio(0)
 const json={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:'mixamorigHips'}],meshes:[{primitives:[{attributes:{POSITION:0}}]}],accessors:[{bufferView:0,componentType:5126,count:3,type:'VEC3',min:[0,0,0],max:[1,1,0]}],bufferViews:[{buffer:0,byteLength:36}],buffers:[{byteLength:36}]}
 let str=JSON.stringify(json)
 while(str.length%4)str+=' '
 const blob=new Blob([new Uint32Array([0x46546c67,2,64+str.length,str.length,0x4e4f534a]),str,new Uint32Array([36,0x004e4942]),new Float32Array([0,0,0,1,0,0,0,1,0])])
 await drop15(blob)
 preview(.03)
 const ok=imported15?.bones.has('hips')
 home()
 return ok
 })
 assert(result,'GLB import')
 console.log('GLB loaded')
 await page.evaluate(()=>{selectHero(5);editFace12(5)})
 await page.locator('#selfie12 input[type=file]').setInputFiles({name:'test.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=','base64')})
 console.log('test portrait selected')
 await page.waitForFunction(()=>!el('selfie12').querySelector('.primary').disabled,null,{polling:60,timeout:6000});await page.evaluate(()=>el('selfie12').querySelector('.primary').click())
 assert(await page.evaluate(()=>faces12.has(5)&&!!localStorage.nishiFace5))
 await page.evaluate(()=>{localStorage.removeItem('nishiFace5');setFace12(5,null);switch15();route()})
 assert((await page.locator('#panel').innerText()).includes('Select chapter'))
 await page.evaluate(()=>{switch15();home()})
}
