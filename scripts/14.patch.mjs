export default p=>{
 p('gear15(rig,id);return rig','gear15(rig,id);rig.id=id;clothRig16(rig,id);return rig')
 p('a.animate(reel,0)','a.animate(reel,0);clothStep16(a,dt)')
 p('parade.animate(reel,0,true);','parade.animate(reel,0,true);clothStep16(parade,dt);')
 p('const walk=won?0:friendly?.85:1,wind=clamp((p-.7)/.135),strike=clamp((p-.835)/.13)**2;','const walk=won?0:friendly?.85:1,wind=ease16((p-.52)/.23)*(1-ease16((p-.75)/.13)),strike=ease16((p-.74)/.14)*(1+.11*Math.sin(26*(p-.88)));')
 p('const cycle=t*((big?', 'const cycle=this.step16??t*((big?')
}
