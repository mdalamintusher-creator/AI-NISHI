names[0]='আবীর'
prefs.custom??={build:1,tone:1,tint:195,hair:1,power:1,health:1,weapon:1}
const custom15=prefs.custom
guns.push(['কুড়াল',1,4,.61,0],['শাবল',1,2,.34,0])
const starter15=()=>[5,1,2,6,1,custom15.weapon,custom15.weapon][hero]
let kit15={},weapon15=1
const melee15=()=>weapon15>=5
function equip15(id){
 weapon15=id;gun=guns[id].slice()
 if(hero===1)gun[4]*=.58
 if(hero>=5)gun[2]+=custom15.power*.25
 ammo=gun[1];reloading=cool=flare=0;held=trigger9=false
}
function init15(){
 const max=[7,6,10,6,6,6+custom15.health,6+custom15.health][hero]
 kit15={max,energy:100,immune:0,ability:0,kits:2,flares:3,slow:0,stun:0,power:0,roll:0,notice:'',ttl:0}
 fire15=0;life=max;equip15(starter15())
}
const say15=(msg,d=2)=>{kit15.notice=msg;kit15.ttl=d}
const buttons15=[['dodge','D','সরো','Dodge'],['flare','F','আলো','Flare'],['kit','H','ওষুধ','Heal'],['skill','Q','শক্তি','Skill'],['swap','X','বদল','Swap'],['reload','R','লোড','Load'],['fire','Space','আঘাত','Attack']]
function combatKeys15(){
 el('keys').innerHTML=buttons15.map(([k,key,b,e])=>'<button '+(k==='fire'?'class="primary"':'')+' data-key="'+k+'">'+tr(b,e)+' <span>'+key+'</span></button>').join('')
}
addEventListener('keydown',e=>{
 const k=buttons15.slice(0,5).find(a=>'Key'+a[1]===e.code)
 if(state==='fight'&&k&&!e.repeat)command(k[0])
})
function use15(c){
 const k=kit15
 if(c==='swap'&&!cool&&!reloading){
 const alt=chapters[level][2]||1
 equip15(weapon15===starter15()?(alt===weapon15?3:alt):starter15())
 }else if(c==='dodge'&&k.energy>=30&&!k.roll){
 k.roll=.56;k.immune=hero===3?1.32:.88;k.energy-=hero===3?21:30;noise(.22,400,.16)
 }else if(c==='kit'&&k.kits&&life<k.max){life=Math.min(k.max,life+4);k.kits--;k.bleed=0;tone(350,760,.4)}
 else if(c==='flare'&&k.flares){
 fire15=5;k.flares--;k.stun=2.4;k.slow=k.fog=0;noise(1.4,5100,.22)
 }else if(c==='skill'&&!k.ability){
 k.ability=10;k.power=3
 if(hero===1){reloading=cool=0;ammo=gun[1]}
 if(hero===3){k.kits++;k.energy=100}
 if(hero===4){k.stun=5;k.fog=0;fire15=6}
 if(hero===2||hero===0){units.forEach(u=>u.p=Math.max(.01,u.p-.29));k.stun=1.45}
 say15(skill15());tone(180,720,.33)
 }
}
function skill15(){return tr(['প্রবল কোপ','দ্রুত গুলি','ধাক্কা','বাক্স খোলো','আলোর ঝলক','দ্বিগুণ শক্তি','দ্বিগুণ শক্তি'],['Cleave','Burst','Shockwave','Pry for supplies','Stun pulse','Double power','Double power'])[hero]}
function heroTick15(dt){
 const k=kit15
 for(const key of ['immune','ability','slow','stun','roll','power','ttl','fog'])k[key]=Math.max(0,(k[key]||0)-dt)
 fire15=Math.max(0,fire15-dt);k.energy=Math.min(100,k.energy+dt*(k.slow?5:14))
 renderer.domElement.style.rotate=k.roll&&prefs.shake?(-5*Math.sin(k.roll*5.61))+'deg':''
}
function info15(){
 const k=kit15
 el('info15').textContent=(k.ttl?k.notice+'   ':'')+'⚡ '+Math.floor(k.energy)+'    F × '+k.flares+'    H × '+k.kits+'    Q '+(k.ability?Math.ceil(k.ability):'✓')
 if(melee15())el('distance').textContent=gun[0]
}
const selectBase15=selectHero
selectHero=function(i=hero){
 selectBase15(i)
 const d=document.createElement('div')
 d.innerHTML='<small>'+guns[starter15()][0]+'　 /　 Q · '+skill15()+'</small>'
 if(hero>=5){
 d.innerHTML+='<details open><summary>'+tr('চরিত্র সাজাও','Customize')+'</summary>'+[['build','গড়ন','Build',.82,1.24,.02],['tone','ত্বক','Skin',.72,1.28,.02],['hair','চুল','Hair',.7,1.2,.05],['tint','পোশাক','Tint',0,360,1],['health','স্বাস্থ্য','HP',0,4,1],['power','শক্তি','Power',0,4,1]].map(([k,b,e,m,x,s])=>'<label>'+tr(b,e)+' <input id="c'+k+'" type=range min="'+m+'" max="'+x+'" step="'+s+'" value="'+custom15[k]+'" oninput="adjust15(\''+k+'\',+this.value)"><output>'+custom15[k]+'</output></label>').join('')+'<select onchange="custom15.weapon=+this.value;storeGame();selectHero(hero)">'+[1,2,5,6].map(n=>'<option value="'+n+'" '+(custom15.weapon===n?'selected':'')+'>'+guns[n][0]+'</option>').join('')+'</select> '+menuButton('studio(hero)','৩ডি','3D')+'</details>'
 }
 el('choices').after(d)
}
function adjust15(k,v){
 custom15[k]=v
 if(custom15.health+custom15.power>4)custom15[k==='power'?'health':'power']=4-v
 for(let key in custom15){let control=el('c'+key);if(control){control.value=custom15[key];control.nextSibling.value=custom15[key]}}
 storeGame()
}
function tool15(parent,id){
 const iron=0x778486
 tube12(parent,[0,-.25,0],[0,.32,0],.019,.017,id===5?0x70452a:iron,id!==5)
 if(id===6){
 tube12(parent,[0,.32,0],[-.045,.36,0],.017,.018,iron,true)
 tube12(parent,[-.045,.36,0],[-.117,.332,0],.018,.009,iron,true)
 }else{
 const blade=new T.Shape();blade.moveTo(.036,.298);blade.lineTo(-.176,.37);blade.quadraticCurveTo(-.226,.25,-.18,.164);blade.lineTo(-.023,.222);blade.lineTo(.036,.222);blade.closePath()
 shape(parent,new T.ExtrudeGeometry(blade,{depth:.024,bevelSize:.004,bevelThickness:.004,bevelSegments:2}),iron,0,0,-.012,1,1,1)
 }
}
function drawTool15(){
 if(setup12!=='tool'+hero+weapon15){
 firearm.clear();tool15(firearm,weapon15);bare12(firearm,1,[0,-.064,0],true);setup12='tool'+hero+weapon15
 }
 eye.aspect=W/H;eye.updateProjectionMatrix()
 const swing=Math.sin(Math.PI*cool/gun[3])
 firearm.position.set(.24*Math.min(1,eye.aspect)-.29*swing,-.21+.017*Math.sin(clock*3),-.66-.12*swing)
 firearm.rotation.set(-.42-swing,.16,.17+1.18*swing)
 renderer.autoClear=false;renderer.clearDepth();renderer.render(hands,eye);renderer.autoClear=true
}
function gear15(a,id){
 if(id>=0)return
 const hand=a.bones[1].hand
 const tool=[5,1,2,6,1,custom15.weapon,custom15.weapon][-id-1]
 const grip=pivot(hand,0,-.072,.036)
 grip.rotation.x=1.13
 if(tool>=5){tool15(grip,tool);return}
 const len=tool===2?.56:.164
 tube12(grip,[0,-.071,0],[0,.064,0],.021,.024,0x392a23)
 tube12(grip,[0,.054,-.064],[0,.054,len],.025,.019,0x353c44,true)
 if(tool===2){
 tube12(grip,[0,.019,.18],[0,.019,.37],.032,.033,0x765033)
 tube12(grip,[0,.036,-.057],[0,.067,-.279],.024,.061,0x493126)
 }else shape(grip,block,0x262e37,0,.047,.038,.045,.06,.214)
 if(id===-5){
 const beam=a.bones[0].hand
 tube12(beam,[0,-.07,-.068],[0,-.07,.152],.021,.037,0x39404d,true)
 shape(beam,oval,0xfff0cd,0,-.07,.15,.065,.065,.012,true)
 }
}
