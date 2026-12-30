export default p=>{
 p('skins.set(code,mat)','weatherSkin15(mat,id,face);skins.set(code,mat)')
 p('atmosphere15(t,w,h);','atmosphere15(t,w,h);wet15.value=state==="studio"&&!viewerRain?0:prefs.rain;')
 p('comb(mane,hair);','comb(mane,hair);mane.material.roughness=.46;')
 p('mesh(head,oval,skin,s*.109',`if(id!==16){
 const eye15=mesh(head,oval,0xb7aaa1,s*.042,.004,.105,.035,.012,.011)
 eye15.name="blink";const iris=mesh(eye15,oval,id>0?0xd3eeea:0x301910,0,0,.34,.33,.91,.58)
 mesh(iris,oval,0xbddae1,.11,.15,.44,.18,.2,.17)
 }
 mesh(head,oval,skin,s*.109`)
}
