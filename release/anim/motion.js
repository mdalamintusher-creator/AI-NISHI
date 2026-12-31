const expressions15={},faceNames15=['blink_L','blink_R','brow_furrow','jaw_open','scream','wince','pant','eye_saccade']
function rig15(id,head,face,spine,bones,hips){
 const geo=id<0&&renderer.isWebGLRenderer?profile19(id):face.geometry.morphAttributes.position?face.geometry:face.geometry.clone(),base=geo.attributes.position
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
 if(id>=0&&!skull.morphAttributes.position)skull.morphAttributes.position=geo.morphAttributes.position;face.geometry=geo;face.updateMorphTargets()
 return t=>{
 const blink=Math.max(0,1-Math.abs((t+id+60)%3.73-.15)*10)
 const live=state==='studio'?expressions15:{}
 const look=live.eye_saccade||Math.sin(t*1.3+id)*.27
 const tension=state==="fight"?.55:state==="studio"&&["aim","hit","attack","stagger"].includes(pose15)?.69:0
 head.rotation.y+=.13*look
 faceNames15.forEach((n,i)=>face.morphTargetInfluences[i]=Math.max(live[n]||0,i<2?blink:i===2?tension:i===6?.31+.24*Math.sin(t*4):0))
 }
}

const heads19=new Map()
function profile19(id){
 if(heads19.has(id))return heads19.get(id)
 const geo=skull.clone()
 geo.morphAttributes={}
 const [jaw,bridge,chin,cheek,brow]=[
 [.01,.001,.004,.001,.002],[-.07,-.003,-.002,.004,-.002],
 [.103,.002,.008,.001,.004],[-.064,-.005,-.004,.005,-.002],
 [-.109,-.008,-.007,.006,-.003],[-.052,-.002,-.003,.003,-.001],
 [.065,.003,.002,-.001,.003]
 ][-1-id]
 const points=geo.attributes.position
 for(let i=0;i<points.count;i++){
 const x=points.getX(i),y=points.getY(i),z=points.getZ(i)
 const lobe=(cx,cy,w,h)=>Math.exp(-(((Math.abs(x)-cx)/w)**2+((y-cy)/h)**2))
 const front=sat9((z-.015)/.065)
 points.setXYZ(i,x*(1+jaw*lobe(.062,-.107,.065,.045)),y-chin*lobe(0,-.137,.078,.036),
 z+front*(bridge*lobe(0,-.03,.023,.05)+cheek*lobe(.061,-.043,.027,.029)+brow*lobe(.042,.034,.036,.016)+.7*chin*lobe(0,-.122,.047,.02)))
 }
 geo.computeVertexNormals()
 heads19.set(id,geo)
 return geo
}
