const expressions15={},faceNames15=['blink_L','blink_R','brow_furrow','jaw_open','scream','wince','pant','eye_saccade']
function rig15(id,head,face,spine,bones,hips){
 const geo=face.geometry.morphAttributes.position?face.geometry:face.geometry.clone(),base=geo.attributes.position
 geo.morphAttributes.position??=faceNames15.map((name,k)=>{
 const p=base.clone();p.name=name
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
 if(z<=0)continue
 const lips=Math.exp(-((x/.044)**2+((y+.091)/.031)**2)),brow=Math.exp(-(((Math.abs(x)-.04)/.03)**2+((y-.029)/.016)**2))
 p.setY(i,y+[x<0?-.006*brow:0,x>0?-.006*brow:0,-.011*brow,-.023*lips,-.041*lips,.01*lips-.008*brow,-.009*lips,0][k])
 }
 return p
 })
 if(!skull.morphAttributes.position)skull.morphAttributes.position=geo.morphAttributes.position;face.geometry=geo;face.updateMorphTargets()
 return t=>{
 const blink=Math.max(0,1-Math.abs((t+id+60)%3.73-.15)*10)
 const live=state==='studio'?expressions15:{}
 const look=live.eye_saccade||Math.sin(t*1.3+id)*.27
 const tension=state==="fight"?.55:state==="studio"&&["aim","hit","attack","stagger"].includes(pose15)?.69:0
 head.rotation.y+=.13*look
 faceNames15.forEach((n,i)=>face.morphTargetInfluences[i]=Math.max(live[n]||0,i<2?blink:i===2?tension:i===6?.31+.24*Math.sin(t*4):0))
 }
}
