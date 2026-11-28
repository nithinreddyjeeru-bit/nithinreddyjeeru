import { useEffect, useRef } from 'react'
import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { SVGRenderer } from 'three/addons/renderers/SVGRenderer.js'

function model(study:number, gpu:boolean) {
  const group=new T.Group()
  const silver=gpu?new T.MeshStandardMaterial({color:0xeef2fa,metalness:1,roughness:.13}):new T.MeshPhongMaterial({color:0xb7c0d4,shininess:100})
  const blue=gpu?new T.MeshPhysicalMaterial({color:0x154bff,metalness:.3,roughness:.1,transmission:study===0?.54:0,thickness:.8,ior:1.5,clearcoat:1}):new T.MeshPhongMaterial({color:0x1346ef,shininess:95})
  if(study===0){
    const cross=new T.Shape()
    const corners=[[-.42,1.12],[.42,1.12],[.42,.42],[1.12,.42],[1.12,-.42],[.42,-.42],[.42,-1.12],[-.42,-1.12],[-.42,-.42],[-1.12,-.42],[-1.12,.42],[-.42,.42]]
    corners.forEach(([x,y],i)=>i?cross.lineTo(x,y):cross.moveTo(x,y));cross.closePath()
    const geom=new T.ExtrudeGeometry(cross,{depth:.52,bevelEnabled:true,bevelSize:.095,bevelThickness:.095,bevelSegments:5})
    geom.center();group.add(new T.Mesh(geom,blue))
    const ring=new T.Mesh(new T.TorusGeometry(1.52,.079,16,96),silver)
    ring.rotation.set(.96,.25,.3);group.add(ring)
  }else if(study===1){
    group.add(new T.Mesh(new T.TorusKnotGeometry(.94,.28,144,20,2,3),silver))
  }else{
    const points=Array.from({length:161},(_,i)=>{const t=2*Math.PI*i/160;return new T.Vector3(Math.cos(t)*(1+.28*Math.cos(3*t)),Math.sin(t)*(1+.28*Math.cos(3*t)),.53*Math.sin(3*t))})
    group.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points,true),160,.21,18,true),blue))
  }
  return {group,dispose(){group.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose()});silver.dispose();blue.dispose()}}
}
export default function Sculpture({study,playing,reset}:{study:number;playing:boolean;reset:number}){
 const host=useRef<HTMLDivElement>(null),motion=useRef(playing)
 useEffect(()=>{motion.current=playing},[playing])
 useEffect(()=>{
   const el=host.current;if(!el)return
   let renderer:T.WebGLRenderer|SVGRenderer
   try{renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.24}
   catch{renderer=new SVGRenderer();renderer.setQuality('high')}
   el.appendChild(renderer.domElement)
   const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,30)
   camera.position.z=6.9
   const gpu=renderer instanceof T.WebGLRenderer
   let env:T.WebGLRenderTarget|undefined
   if(renderer instanceof T.WebGLRenderer){const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment();env=pm.fromScene(room,.035);scene.environment=env.texture;room.dispose();pm.dispose()}
   const hemi=new T.HemisphereLight(0xffffff,0x8c99c2,2),light=new T.DirectionalLight(0xffffff,3)
   light.position.set(2,4,4);scene.add(hemi,light)
   const sculpture=model(study,gpu),obj=sculpture.group;scene.add(obj);obj.rotation.set(.25,-.4,-.27)
   const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(w&&h){renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}}
   const observer=new ResizeObserver(resize);observer.observe(el);resize()
   let frame=0,last=0,inView=false,pointer:number|null=null,x=0,y=0
   const draw=(t:number)=>{const delta=Math.min((t-last)/1000,.05);last=t;if(motion.current&&document.documentElement.dataset.motion!=='off'&&pointer===null)obj.rotation.y+=delta*.3;renderer.render(scene,camera);frame=requestAnimationFrame(draw)}
   const visible=new IntersectionObserver(([entry])=>{if(entry.isIntersecting===inView)return;inView=entry.isIntersecting;if(inView)frame=requestAnimationFrame(draw);else cancelAnimationFrame(frame)});visible.observe(el)
   const start=(e:PointerEvent)=>{pointer=e.pointerId;x=e.clientX;y=e.clientY;el.setPointerCapture(pointer)}
   const move=(e:PointerEvent)=>{if(pointer!==e.pointerId)return;obj.rotation.y+=(e.clientX-x)*.012;obj.rotation.x+=(e.clientY-y)*.012;x=e.clientX;y=e.clientY}
   const end=()=>{pointer=null}
   const key=(e:KeyboardEvent)=>{const step=.16;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')obj.rotation.y-=step;if(e.key==='ArrowRight')obj.rotation.y+=step;if(e.key==='ArrowUp')obj.rotation.x-=step;if(e.key==='ArrowDown')obj.rotation.x+=step}
   el.addEventListener('pointerdown',start);el.addEventListener('pointermove',move);el.addEventListener('lostpointercapture',end);el.addEventListener('keydown',key)
   return ()=>{cancelAnimationFrame(frame);observer.disconnect();visible.disconnect();el.removeEventListener('pointerdown',start);el.removeEventListener('pointermove',move);el.removeEventListener('lostpointercapture',end);el.removeEventListener('keydown',key);sculpture.dispose();env?.dispose();if(renderer instanceof T.WebGLRenderer){renderer.dispose();renderer.forceContextLoss()}renderer.domElement.remove()}
 },[study,reset])
 return <div className="sculpture" ref={host} tabIndex={0} role="group" aria-label="Interactive 3D sculpture. Drag or press arrow keys to rotate."/>
}
