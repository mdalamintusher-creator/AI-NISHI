export default p=>{
p('gain.gain.value=.14','gain.gain.value=.14*prefs.volume')
p('gain.gain.value=volume','gain.gain.value=volume*prefs.volume')
p('function tone(from,to,duration){','function tone(from,to,duration){if(!prefs.volume)return;')
p('function noise(seconds,freq,volume){','function noise(seconds,freq,volume){if(!prefs.volume)return;')
p("if(state==='run'||state==='gate')update(dt);","ambience15(dt);if(state==='run'||state==='gate')update(dt);")
p('function bn(n){return n.toLocaleString(\'bn-BD\')}',"function bn(n){return n.toLocaleString(prefs.en?'en-US':'bn-BD')}")
p('el(\'panel\').innerHTML=html;', "el('panel').innerHTML=html;el('panel').scrollTop=0;")
p('if(u.big){held=trigger9=false;finish9','if(u.big){for(let e of units)if(e.rig)cast.remove(e.rig.root);units=[];held=trigger9=false;finish9')
}
