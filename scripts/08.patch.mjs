export default p=>{
p('troop15(units.at(-1))','big?boss15(units.at(-1)):troop15(units.at(-1))')
p('ai15(u,dt);','if(u.big)cycle15(u,dt);else ai15(u,dt);')
p('u.hp-=gun[2]*(kit15.power?2:1);','hit15(u);')
p('kills++;reward15(u);','if(!u.add)kills++;reward15(u);')
p('u.y=400+u.h*1.46/2.1;','u.y=400+u.h*1.46/2.1;moveBoss15(u);')
p('gunFX(dt);drawCrate15();','gunFX(dt);drawCrate15();bossHUD15();')
p('fish=id===16,cat','fish=false,cat')
p('return human(id,root,body,coat,skin,woman,big,friendly,hot)','const rig=human(id,root,body,coat,skin,woman,big,friendly,hot);if(id===16)leviathan15(rig);return rig')
p('stageIndex===22||stageIndex===24','stageIndex===24')
p('if(u.big&&[2,4].includes(level))','if(u.big&&level===4)')
}
