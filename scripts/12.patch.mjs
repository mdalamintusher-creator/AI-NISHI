export default p=>{
 p('new T.MeshStandardMaterial({map,roughness:.89,emissive:', 'new (face?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({map,roughness:.89,emissive:')
 p('weatherSkin15(mat,id,face);','if(face&&id!==18)skin16(mat);else weatherSkin15(mat,id,false);')
 p('const mat=new T.MeshStandardMaterial({map:tex,roughness:.78,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.3});','const mat=new T.MeshPhysicalMaterial({map:tex,emissive:0xffffff,emissiveMap:tex});skin16(mat);')
 p('face.material.color.multiplyScalar(custom15.tone)','face.material.color.multiplyScalar(custom15.tone);skin16(face.material)')
 p('comb(mane,hair);mane.material.roughness=.46;', 'comb(mane,hair);hair16(mane);')
 p('const locks=woman||','const locks=woman&&id!==-5||')
 p('subdivide(faceRows,3),0,56','subdivide(faceRows,4),0,76')
 p('z+bridge+socket+mouth','z+bridge+socket+mouth-.0024*hill(.014,-.052,.006,.004)-.0018*hill(.029,-.065,.005,.017)')
 p('lens.aspect=W/H;lens.updateProjectionMatrix();blast.intensity=flare','portraitLight16();lens.aspect=W/H;lens.updateProjectionMatrix();blast.intensity=flare')
 p('previewTime+=dt;const t','portraitLight16();previewTime+=dt;const t')
 p('closeUp?(animal?.77:.55)','closeUp?(animal?.77:compact?.50:.42)')
 p('animal?1:1.46','animal?1:1.565')
 p('let [x,y,w,h]=face?a:a.slice(4);',`let [x,y,w,h]=face?a:a.slice(4);
 if(face&&k<7){
 const [center,eyeline,span]=[[98,128,86],[93.5,124,89],[90,120,76],[93,137,94],[121.5,128,97],[114,118,90],[99.5,120,87]][k]
 x+=w*(center/225-.5);y+=h*(eyeline/255-.5);w*=span/85.4
 }`)
}
