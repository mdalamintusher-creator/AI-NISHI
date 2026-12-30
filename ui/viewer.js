let imported15,pose15='walk',debug15='PBR',token15=0
const poses15=['idle','walk','run','sprint','crouch','strafe','aim','attack','reload','dodge','hit','stagger','death']
const baseStudio15=studio
studio=function(i){
 token15++;imported15=null;pose15='walk';debug15='PBR';showAction=false
 baseStudio15(i)
 el('panel').insertAdjacentHTML('beforeend','<select aria-label="Roster" onchange="studio(+this.value)">'+[...names,...enemyNames,...chapters.map(c=>c[1])].map((n,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+n+'</option>').join('')+'</select> <select onchange="debugView15(this.value)"><option>PBR</option><option>Wire</option><option>Normal</option><option>Roughness</option></select><div>'+menuButton('viewerLight=!viewerLight','ফ্লেয়ার','Flare')+menuButton('viewerRain=!viewerRain','বৃষ্টি','Rain')+menuButton('spin+=1.57','ঘোরাও','Rotate')+'</div><details><summary>'+tr('ভঙ্গি ও অভিব্যক্তি','Motion and expression')+'</summary>'+poses15.map(n=>menuButton("pose15=\'"+n+"\';previewTime=0;showAction=false",n,n)).join('')+faceNames15.map(n=>'<label>'+n+' <input type=range min=0 max=1 step=.01 value="'+(expressions15[n]||0)+'" oninput="expressions15.'+n+'=+this.value"></label>').join('')+'</details><label>＋ GLB <input style="max-width:70%" type=file accept=".glb" onchange="drop15(this.files[0])"></label><div id="glb15"></div>')
 if(manifest15.models[i])fetch(manifest15.models[i]).then(r=>r.blob()).then(f=>{if(state==='studio'&&i===stageIndex)drop15(f)}).catch(()=>{})
}
function debugView15(mode){
 debug15=mode
 model.root.traverse(o=>{
 if(!o.isMesh)return
 if(!o.original15)o.original15=o.material
 if(o.material!==o.original15)o.material.dispose()
 o.material=mode==='PBR'?o.original15:mode==='Wire'?new T.MeshBasicMaterial({wireframe:true,color:0xd3e7eb}):mode==='Normal'?new T.MeshNormalMaterial():new T.MeshBasicMaterial({color:new T.Color().setScalar(o.original15.roughness??.5),map:o.original15.roughnessMap})
 })
}
async function drop15(f){
 if(!f)return
 const token=++token15
 try{
 const rig=await normalizer.load(await f.arrayBuffer(),imported15?.root||model.body)
 if(token!==token15||state!=='studio')return
 cast.remove(model.root)
 const holder=pivot(cast);holder.add(rig.root)
 imported15=rig;model={root:holder,body:rig.root,animate() {rig.update(0,wet15.value,{})}}
 el('glb15').textContent='GLB ✓ '
 const select=document.createElement('select')
 rig.clips.forEach((c,i)=>select.add(new Option(c.name||'Clip '+i,i)))
 select.onchange=()=>rig.play(+select.value)
 if(rig.clips.length)el('glb15').append(select)
 }catch{if(el('glb15'))el('glb15').textContent=tr('এই GLB পড়া যায়নি।','Unsupported GLB or missing rig.')}
}
window.addEventListener('dragover',e=>e.preventDefault())
window.addEventListener('drop',e=>{e.preventDefault();if(state==='studio')drop15(e.dataTransfer.files[0])})
function poseView15(dt,t,strike){
 if(imported15){imported15.update(dt,wet15.value,Object.fromEntries(Object.entries(expressions15).map(([k,v])=>[k.replaceAll('_','').toLowerCase(),v])));return}
 const p=pose15,a=model,v=Math.min(1,t*2),sin=Math.sin(t*5),rate={idle:.06,run:1.55,sprint:1.95,aim:.09,crouch:.44}[p]||1
 const bones=a.bones||[],parts=bones.flatMap(b=>[b.leg,b.arm,b.elbow,b.foot,b.knee]),rot=parts.map(o=>o.quaternion.clone())
 a.animate(t*rate,p==='attack'?.84+.16*sin:strike,showAction&&stageIndex<7,['hit','stagger'].includes(p)?Math.abs(sin):0)
 a.body.rotation.z=p==='dodge'?Math.PI*2*v:p==='stagger'?.22*sin:p==='death'?1.53*v:0
 a.body.position.x=p==='strafe'?.31*sin:0
 if(p==='death')a.collapse?.(v,1,0)
 for(const b of bones){
 if(p==='crouch'){a.hips.position.y-=.16;b.leg.rotation.x=-.9;b.knee.rotation.x=1.71;b.foot.rotation.x=-.81}
 if(p==='aim'||p==='reload'||p==='attack'){b.arm.rotation.x=-1.18+(p==='attack'?.89*sin:0);b.elbow.rotation.x=p==='reload'?-.96+.6*sin:-.32}
 }
 parts.forEach((o,i)=>o.quaternion.slerp(rot[i],Math.exp(-dt*21)))
}
