// Downsample a local Radiance panorama in linear light before encoding RGBE.
import fs from 'node:fs'
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js'
import {FloatType} from 'three'
const b=fs.readFileSync(process.argv[2])
const {width:w,height:h,data}=new RGBELoader().setDataType(FloatType).parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))
const out=Buffer.alloc(256*128*4)
for(let y=0;y<128;y++)for(let x=0;x<256;x++){
 const rgb=[0,0,0],k=4*(x+y*256)
 for(let j=Math.floor(y*h/128);j<(y+1)*h/128;j++)for(let i=Math.floor(x*w/256);i<(x+1)*w/256;i++)for(let c=0;c<3;c++)rgb[c]+=data[4*(j*w+i)+c]*32768/w/h
 const e=Math.ceil(Math.log2(Math.max(1e-7,...rgb)))
 for(let c=0;c<3;c++)out[k+c]=Math.round(rgb[c]*255/2**e)
 out[k+3]=e+128
}
fs.writeFileSync('render/sky.js',"const skyRGBE16='"+out.toString('base64')+"'\n")
