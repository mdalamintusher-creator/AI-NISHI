let freeze15=0,fire15=0,viewerLight=true,viewerRain=true
const lamp15=new T.PointLight(0xe85d1a,0,10)
lamp15.position.set(-1.35,.5,-2);stage.add(lamp15)
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13
world.fog.color.setHex(0x2b3238)
function atmosphere15(t,w,h){
 const fight=state==='fight',studio=state==='studio',lit=studio?viewerLight:fight&&fire15>0
 lamp15.intensity=lit?(studio?4:24)*(1+.11*Math.sin(18*t)):0
 drops.visible=prefs.rain>0
 fx.save()
 const vignette=fx.createRadialGradient(w*.5,h*.48,h*.25,w*.5,h*.5,Math.hypot(w,h)*.58)
 vignette.addColorStop(0,'#1e222000');vignette.addColorStop(1,fight&&impact>.1?'#6d0e10c0':'#070c12ad')
 fx.fillStyle=vignette;fx.fillRect(0,0,w,h)
 if(lit||fight&&(hero===4||units.some(u=>u.id===2))){
 fx.globalCompositeOperation='lighter'
 let x=lit?.18*w:w*.55,y=h*.46
 let g=fx.createRadialGradient(x,y,1,x,y,h*.68)
 g.addColorStop(0,lit?'#e85d1a42':'#ceeafa28');g.addColorStop(1,'#2b323800')
 fx.fillStyle=g
 if(lit)fx.fillRect(0,0,w,h)
 else{fx.beginPath();fx.moveTo(.67*w,h);fx.lineTo(.25*w,.24*h);fx.lineTo(.74*w,.24*h);fx.fill()}
 }
 fx.restore()
 const kick=fight&&prefs.shake?impact*12:0
 renderer.domElement.style.transform=kick?'translate('+kick*Math.sin(t*83)+'px,'+kick*Math.cos(t*56)+'px)':''
}
