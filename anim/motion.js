const expressions15={},faceNames15=['blink_L','blink_R','brow_furrow','jaw_open','scream','wince','pant','eye_saccade']
function rig15(id,head,face,spine,bones,hips){
 const eyes=head.children.filter(x=>x.name==='blink')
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
 const chains=[]
 for(let s of [-1,1]){
 if(id===-5||id===-2||id===14||id===17||id===-1||id===6||id===22){
 let joint=id===-5?head:id===-1?hips:spine
 for(let i=0;i<5;i++){
 joint=pivot(joint,i?0:s*(id===-5?.085:.149),i?-.083:id===-5?0:id===-1?-.08:.495,i?0:id===-5?-.104:id===-1?.1:-.155)
 shape(joint,oval,id===-5?0x161219:id===-1?0xad7621:id===14?0x958778:0x283759,0,-.042,0,id===-5?.043:.094,.126,.047)
 chains.push({joint,s,i,v:0})
 }}
 }
 let last=0
 return t=>{
 const dt=Math.min(.04,Math.abs(t-last));last=t
 const blink=Math.max(0,1-Math.abs((t+id+60)%3.73-.15)*10)
 const live=state==='studio'?expressions15:{}
 const look=live.eye_saccade||Math.sin(t*1.3+id)*.27
 eyes.forEach((e,i)=>{e.scale.y=.012*(1-.96*Math.max(blink,live[faceNames15[i]]||0));e.children[0].position.x=.19*look})
 head.rotation.y+=.13*look
 faceNames15.forEach((n,i)=>face.morphTargetInfluences[i]=Math.max(live[n]||0,i<2?blink:i===6?.31+.24*Math.sin(t*4):0))
 for(const c of chains){
 const a=c.joint.rotation
 c.v+=(22*(.18*Math.sin(4*t-c.i*.47+c.s)-a.x)-5*c.v)*dt
 a.x+=dt*c.v
 }
 }
}
