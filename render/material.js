const maps15=new Map(),wet15={value:1}
function pores15(size){
 if(maps15.has(size))return maps15.get(size)
 const c=document.createElement('canvas');c.width=c.height=size
 const g=c.getContext('2d'),im=g.createImageData(size,size)
 let seed=size
 for(let i=0;i<size*size;i++){
 const a=(seed=seed*16807%2147483647)/2147483647
 im.data.set([130+40*a,142+100*a,35+a*50,255],4*i)
 }
 g.putImageData(im,0,0)
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping
 maps15.set(size,tex);return tex
}
function weatherSkin15(mat,id,face){
 mat.bumpMap=mat.roughnessMap=pores15(id<0||id>13?1024:512);mat.bumpScale=face?.0013:.0024
 mat.customProgramCacheKey=()=>face?'skin15':'fabric15'
 mat.onBeforeCompile=s=>{
 s.uniforms.wet15=wet15
 s.fragmentShader='uniform float wet15;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor *= 1.0 - wet15 * '+(face?'0.38':'0.2')+';')
 if(face)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight += vec3(.115,.036,.018)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);\n#include <opaque_fragment>')
 }
}
let steel15
function scale15(){
 if(steel15)return steel15
 const c=document.createElement('canvas');c.width=c.height=1024
 const g=c.getContext('2d');g.fillStyle='#354c57';g.fillRect(0,0,1024,1024)
 for(let j=-1;j<34;j++)for(let i=-1;i<34;i++){
 let x=i*32+j%2*16,y=j*32
 const gr=g.createLinearGradient(x,y-14,x,y+23)
 gr.addColorStop(0,'#243542');gr.addColorStop(.65,'#6393a6');gr.addColorStop(1,'#c5e1dd')
 g.fillStyle=gr;g.beginPath();g.moveTo(x-16,y-3);g.lineTo(x,y-18);g.lineTo(x+16,y-3);g.quadraticCurveTo(x+13,y+14,x,y+22);g.quadraticCurveTo(x-14,y+14,x-16,y-3);g.fill()
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 return steel15=new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.004,roughness:.34,metalness:.23,emissive:0x173745})
}
