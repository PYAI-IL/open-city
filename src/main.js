import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css';

const app=document.querySelector('#app');
app.innerHTML=`
<div id="hud"><div class="brand">OPEN <span>CITY</span></div><div id="status">FREE ROAM<br>LOS SANTOS DISTRICT</div><div id="crosshair"></div><div id="help">W A S D — Move &nbsp; SHIFT — Sprint<br>MOUSE — Camera &nbsp; SPACE — Jump<br>ESC — Release mouse</div></div>
<div id="start"><div class="panel"><h1>OPEN <span>CITY</span></h1><p>A living city prototype. Explore the streets in third person.</p><button id="play">ENTER THE CITY</button><p class="small">Prototype build 0.1 · Desktop keyboard and mouse recommended</p></div></div>`;

const scene=new THREE.Scene(); scene.background=new THREE.Color(0x9db8c5); scene.fog=new THREE.Fog(0x9db8c5,65,260);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,500);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setSize(innerWidth,innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.1; app.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdceeff,0x59604e,2));
const sun=new THREE.DirectionalLight(0xffe0b0,3.2);sun.position.set(-45,80,35);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-100;sun.shadow.camera.right=100;sun.shadow.camera.top=100;sun.shadow.camera.bottom=-100;scene.add(sun);
const mat=(color,roughness=.85)=>new THREE.MeshStandardMaterial({color,roughness});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(500,500),mat(0x65715e));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const roadMat=mat(0x252b30),sideMat=mat(0x99978e),lineMat=new THREE.MeshBasicMaterial({color:0xd9d1ae});
function box(w,h,d,material,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
box(18,.12,220,roadMat,0,.02,0);box(220,.12,18,roadMat,0,.025,0);
for(let i=-100;i<=100;i+=12){box(.18,.015,5,lineMat,0,.09,i);box(5,.015,.18,lineMat,i,.095,0)}
// City blocks: varied building silhouettes, windows, sidewalks and palms.
const buildingMats=[0x8c8a80,0xb0a18c,0x687780,0x9c9b91,0x776f68].map(c=>mat(c));
const windowMat=new THREE.MeshStandardMaterial({color:0x263c49,metalness:.25,roughness:.3});
for(let gx=-5;gx<=5;gx++)for(let gz=-5;gz<=5;gz++){
 if(Math.abs(gx)<=1||Math.abs(gz)<=1)continue;
 const x=gx*30+(Math.random()-.5)*5,z=gz*30+(Math.random()-.5)*5,w=13+Math.random()*8,d=13+Math.random()*8,h=9+Math.random()*35;
 box(w,.3,d,sideMat,x,.15,z);const b=box(w,h,d,buildingMats[Math.floor(Math.random()*buildingMats.length)],x,h/2+.3,z);
 const floors=Math.max(2,Math.floor(h/3.5));
 for(let f=0;f<floors;f++)for(let c=0;c<Math.floor(w/2.5);c++){
  const win= new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.35),windowMat);win.position.set(x-w/2+1.5+c*2.5,.9+f*3.2,z-d/2-.012);scene.add(win);
  const win2=win.clone();win2.position.z=z+d/2+.012;win2.rotation.y=Math.PI;scene.add(win2);
 }
}
// Palm trees on streets
function palm(x,z){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.38,6,7),mat(0x73583d));trunk.position.set(x,3,z);trunk.castShadow=true;scene.add(trunk);for(let i=0;i<7;i++){const a=i*Math.PI*2/7,leaf=new THREE.Mesh(new THREE.ConeGeometry(.42,4,5),mat(0x315b3d));leaf.position.set(x+Math.cos(a)*1.25,6.2,z+Math.sin(a)*1.25);leaf.rotation.z=-Math.cos(a)*.8;leaf.rotation.x=Math.sin(a)*.8;scene.add(leaf)}}
for(let z=-90;z<=90;z+=18){palm(12,z);palm(-12,z)}
// Player placeholder with articulated limbs; replaceable by /models/player.glb.
const player=new THREE.Group();scene.add(player);
const skin=mat(0xb9825d),shirt=mat(0x263d4b),pants=mat(0x252a30),shoe=mat(0x101418);
const torso=new THREE.Mesh(new THREE.BoxGeometry(.9,1.15,.48),shirt);torso.position.y=1.65;torso.castShadow=true;player.add(torso);
const head=new THREE.Mesh(new THREE.SphereGeometry(.29,16,12),skin);head.position.y=2.42;head.castShadow=true;player.add(head);
const arms=[],legs=[];
for(const side of [-1,1]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.62,4,8),shirt);arm.position.set(side*.62,1.65,0);arm.castShadow=true;player.add(arm);arms.push(arm);
 const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.72,4,8),pants);leg.position.set(side*.25,.62,0);leg.castShadow=true;player.add(leg);legs.push(leg);
 const foot=new THREE.Mesh(new THREE.BoxGeometry(.32,.16,.5),shoe);foot.position.set(side*.25,.13,-.1);player.add(foot)}
let loadedModel=false;
new GLTFLoader().load('/models/player.glb',g=>{player.clear();const model=g.scene;model.scale.setScalar(1.0);model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});player.add(model);loadedModel=true;},undefined,()=>console.info('No /models/player.glb yet — using built-in placeholder character.'));
player.position.set(0,0,6);
let yaw=0,pitch=.18,keys={},velocityY=0,onGround=true,locked=false;
const start=document.querySelector('#start');
document.querySelector('#play').addEventListener('click',()=>{renderer.domElement.requestPointerLock();start.style.display='none'});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===renderer.domElement;if(!locked&&start.style.display==='none')start.style.display='grid'});
document.addEventListener('mousemove',e=>{if(locked){yaw-=e.movementX*.0025;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0018,-.15,.65)}});
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='Space'&&onGround){velocityY=8;onGround=false}});
document.addEventListener('keyup',e=>keys[e.code]=false);
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);
 let f=(keys.KeyW?1:0)-(keys.KeyS?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0),moving=f!==0||s!==0;
 const speed=(keys.ShiftLeft||keys.ShiftRight)?11:6;
 const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
 const dir=forward.multiplyScalar(f).add(right.multiplyScalar(s));if(dir.lengthSq()>0)dir.normalize();
 player.position.addScaledVector(dir,speed*dt);player.position.x=THREE.MathUtils.clamp(player.position.x,-220,220);player.position.z=THREE.MathUtils.clamp(player.position.z,-220,220);
 if(moving)player.rotation.y=Math.atan2(-dir.x,-dir.z);
 velocityY-=20*dt;player.position.y+=velocityY*dt;if(player.position.y<=0){player.position.y=0;velocityY=0;onGround=true}
 if(!loadedModel){const swing=moving?Math.sin(clock.elapsedTime*(keys.ShiftLeft?13:9))*.65:0;legs.forEach((l,i)=>l.rotation.x=swing*(i?1:-1));arms.forEach((a,i)=>a.rotation.x=-swing*(i?1:-1)*.7)}
 const target=new THREE.Vector3(player.position.x,player.position.y+1.5,player.position.z);
 const offset=new THREE.Vector3(Math.sin(yaw)*7,3.2+pitch*5,Math.cos(yaw)*7);camera.position.lerp(target.clone().add(offset),1-Math.pow(.001,dt));camera.lookAt(target);
 renderer.render(scene,camera)}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
