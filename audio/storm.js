let pulse15=0,storm15=0,thunder15=6
const overrides15={}
for(const [key,url] of Object.entries(manifest15.audio))overrides15[key]=new Audio(url)
function sound15(name){
 const a=overrides15[name]
 if(!a||muted)return false
 a.currentTime=0;a.volume=prefs.volume;a.play().catch(()=>{})
 return true
}
function ambience15(dt){
 if(!audio||muted||!prefs.volume||!['fight','run','gate','reel'].includes(state))return
 storm15-=dt;thunder15-=dt
 if(storm15<0){
 if(prefs.rain&&!sound15('rain'))noise(2.6,3700,.034*prefs.rain)
 storm15=1.3
 }
 if(thunder15<=0){if(!sound15('thunder')){noise(2.9,144,.35);tone(58,27,1.3)}thunder15=10+Math.random()*16}
 const boss=state==='fight'&&units.find(a=>a.big)
 if(!boss)return
 pulse15-=dt
 if(pulse15<=0){
 const p=boss.phase
 if(!sound15('phase'+p)){
 const n=audio.currentTime
 for(let f of [41,61.7,82.4+p*.41]){
 const o=audio.createOscillator(),g=audio.createGain()
 o.type='sine';o.frequency.value=f;o.frequency.linearRampToValueAtTime(f*.975,n+1.44)
 g.gain.value=.0001;g.gain.linearRampToValueAtTime(.057*prefs.volume,n+.08);g.gain.exponentialRampToValueAtTime(.0001,n+1.54)
 o.connect(g).connect(audio.destination);o.start();o.stop(n+1.55)
 }
 }
 pulse15=1.12-.22*p
 }
}
document.addEventListener('click',e=>{if(e.target.closest('button')&&audio&&!sound15('ui'))tone(489,310,.051)})
