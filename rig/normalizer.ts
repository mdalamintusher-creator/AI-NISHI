import {Box3,Vector3,AnimationMixer,LoadingManager,Mesh,MeshStandardMaterial,AnimationClip,Object3D} from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const canonical=(n:string)=>n.toLowerCase().replace(/^mixamorig[:_]?/,'').replace(/[_. :]/g,'').replace(/^pelvis$/,'hips')
export async function load(bytes:ArrayBuffer,target?:Object3D){
 const manager=new LoadingManager()
 manager.setURLModifier(url=>{if(!/^(blob:|data:)/.test(url))throw Error('Embedded GLB resources only');return url})
 const g=await new GLTFLoader(manager).parseAsync(bytes,'')
 let root:Object3D=g.scene
 const bounds=new Box3().setFromObject(root)
 if(bounds.isEmpty()){
 if(!target||!g.animations.length)throw Error('Select a rig first')
 root=target
 }else{
 const height=bounds.getSize(new Vector3()).y
 if(height<1e-6)throw Error('Empty height')
 root.scale.multiplyScalar(1.86/height)
 bounds.setFromObject(root)
 const c=bounds.getCenter(new Vector3())
 root.position.sub(new Vector3(c.x,bounds.min.y,c.z))
 }
 const bones=new Map<string,Object3D>(),faces:Mesh[]=[],mats=new Map<MeshStandardMaterial,number>()
 root.traverse(o=>{
 if(o.name)bones.set(canonical(o.name),o)
 if(!(o instanceof Mesh))return
 if(!o.geometry.attributes.normal)o.geometry.computeVertexNormals()
 if(o.morphTargetDictionary)faces.push(o)
 for(const m of [o.material].flat())if(m instanceof MeshStandardMaterial){
 const skin=/skin|body|face|head/i.test(o.name+m.name)
 if(skin){m.emissive.set(0x491b10);m.emissiveIntensity=.16}
 mats.set(m,/eye|cornea/i.test(o.name+m.name)?.16:m.roughness)
 }
 })
 const mixer=new AnimationMixer(root)
 const clips=g.animations.map(a=>new AnimationClip(a.name,a.duration,a.tracks.map(t=>{
 const k=t.clone(),i=k.name.indexOf('.'),b=bones.get(canonical(k.name.slice(0,i)))
 if(b)k.name=b.name+k.name.slice(i)
 return k
 })))
 function play(i:number){mixer.stopAllAction();if(clips[i])mixer.clipAction(clips[i]).reset().play()}
 play(0)
 return {root,clips,play,bones,update(dt:number,rain:number,expression:Record<string,number>){
 mixer.update(dt)
 mats.forEach((v,m)=>m.roughness=Math.max(.09,v*(1-rain*.38)))
 faces.forEach(m=>Object.entries(m.morphTargetDictionary!).forEach(([name,i])=>{
 const value=expression[canonical(name)]
 if(value!=null)m.morphTargetInfluences![i]=value
 }))
 }}
}
