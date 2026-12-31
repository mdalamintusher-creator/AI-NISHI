export default p=>{
 p("<title>NISHI • The Last Survivor</title>", "<title>নিশি | প্রকৃতি যখন প্রতিশোধ নেয় | NISHI THE LAST SURVIVOR</title>")
 p('skin=friendly?0xb26c48:big?', 'skin=friendly?tones19[-1-id]:big?')
 p('rig.id=id;clothRig16(rig,id);','rig.id=id;if(friendly){proportion19(rig);dressAO19(rig)}clothRig16(rig,id);')
 p('athlete.body.scale.setScalar(h);','proportion19(athlete);')
 p('const y=closeUp?(animal?1:1.565):1.02;', 'const y=(closeUp?(animal?1:1.565):1.02)*(stageIndex<7&&!imported15?model.body.scale.y:1);')
 p(` athlete.body.traverse(o=>{
  if(!o.isMesh)return;
  const a=o.geometry;
  if(a===shirt)clothe(o,-hero-1,'back');
  if(a===hem)clothe(o,-hero-1,'backHem');
  if(a===wrap)clothe(o,-hero-1,'backWrap');
  if(a===thigh&&[0,4,5].includes(hero)){
   o.position.y=-.348;o.scale.set(.66,.295,.63)
  }
  
 });`,' rear19(athlete,true);')
}
