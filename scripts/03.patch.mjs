export default p=>{
 p('skins.set(code,mat)','weatherSkin15(mat,id,face);skins.set(code,mat)')
 p('atmosphere15(t,w,h);','atmosphere15(t,w,h);wet15.value=state==="studio"&&!viewerRain?0:prefs.rain;')
 p('comb(mane,hair);','comb(mane,hair);mane.material.roughness=.46;')
}
