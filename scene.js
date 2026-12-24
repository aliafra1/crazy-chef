import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const host=document.querySelector('#stage'),scene=new THREE.Scene();scene.background=new THREE.Color('#a9d2d1');scene.fog=new THREE.Fog('#a9d2d1',18,34);
const camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(9,8,11);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.3,0);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.48;controls.minDistance=7;controls.maxDistance=19;
scene.add(new THREE.HemisphereLight(0xffffff,0x68745f,2));const sun=new THREE.DirectionalLight(0xffffff,3);sun.position.set(5,10,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const mat=(c,r=.7,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function box(x,y,z,sx,sy,sz,color,round=false){let g=new THREE.BoxGeometry(sx,sy,sz);let o=new THREE.Mesh(g,mat(color));o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
function cyl(x,y,z,rt,rb,h,color,seg=24){let o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat(color));o.position.set(x,y,z);o.castShadow=true;scene.add(o);return o}
function sphere(x,y,z,sx,sy,sz,color){let o=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),mat(color));o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;scene.add(o);return o}
function textSprite(txt){let c=document.createElement('canvas');c.width=256;c.height=64;let ctx=c.getContext('2d');ctx.fillStyle='#33243d';ctx.font='bold 30px Arial';ctx.textAlign='center';ctx.fillText(txt,128,42);let t=new THREE.CanvasTexture(c);let s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true}));s.scale.set(2.5,.62,1);return s}
box(0,-.25,0,13,.5,10,'#c7a77b');box(0,.02,0,12.7,.08,9.7,'#e7d8b8');
for(let x=-5;x<=5;x+=1)for(let z=-4;z<=4;z+=1){if((x+z)%2===0)box(x,.07,z,.96,.025,.96,'#dfcba8')}
box(0,1.0,-3.6,10,1.8,.7,'#4e8b82');box(0,1.95,-3.6,10,.18,.82,'#f1dfbd');
for(let x=-4;x<=4;x+=2){box(x,1.25,-3.12,1.55,1.3,.12,'#e8c99a');box(x,1.95,-3.12,1.65,.12,.16,'#fff0cf')}
box(-3.7,.85,-2.55,1.7,1.5,1.4,'#e9eee9');box(-3.7,1.65,-2.55,1.8,.18,1.5,'#8db4b1');for(let i=0;i<3;i++)box(-4.2+i*.5,1.9,-2.55,.08,.28,.08,'#d7e8e4');
box(0,.85,-2.55,1.8,1.5,1.4,'#514c59');box(0,1.65,-2.55,1.9,.18,1.5,'#35313d');for(let x of [-.55,0,.55]){cyl(x,1.78,-2.55,.28,.28,.08,'#d6d3d8');cyl(x,1.86,-2.55,.18,.18,.04,'#292632')}
box(3.6,.9,-2.55,1.8,1.5,1.4,'#d28d55');box(3.6,1.7,-2.55,1.95,.16,1.55,'#fff0d4');
box(0,.72,.7,6.6,1.35,1.7,'#b76f48');box(0,1.43,.7,6.8,.18,1.9,'#f4dfbb');box(0,1.55,.7,6.5,.08,1.6,'#fff5df');
for(let x of [-2.7,2.7])for(let z of [0,1.4])box(x,.25,z,.18,.5,.18,'#70442f');
const chef=new THREE.Group();scene.add(chef);chef.position.set(-.2,1.65,2.05);
let body=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.75,6,12),mat('#f7f2e9'));body.position.y=.65;body.castShadow=true;chef.add(body);
let head=new THREE.Mesh(new THREE.SphereGeometry(.48,24,18),mat('#f0b98e'));head.position.y=1.65;head.castShadow=true;chef.add(head);
let hat=new THREE.Mesh(new THREE.CylinderGeometry(.43,.39,.2,24),mat('#fff'));hat.position.y=2.12;chef.add(hat);for(let i=0;i<3;i++){let puff=new THREE.Mesh(new THREE.SphereGeometry(.23,16,12),mat('#fff'));puff.position.set((i-1)*.23,2.28,0);chef.add(puff)}
for(let x of [-.17,.17]){let eye=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),mat('#302b35'));eye.position.set(x,1.7,.43);chef.add(eye)}
let smile=new THREE.Mesh(new THREE.TorusGeometry(.12,.025,8,20,Math.PI),mat('#8b493e'));smile.position.set(0,1.52,.43);smile.rotation.z=Math.PI;chef.add(smile);
const chefArms=[];for(let x of [-.62,.62]){let arm=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.55,4,8),mat('#f0b98e'));arm.position.set(x,.85,.05);arm.rotation.z=x>0?-.6:.6;chef.add(arm);chefArms.push(arm)}
let tray=cyl(1,1.67,.55,.72,.72,.08,'#bfc9ce');tray.rotation.x=Math.PI/2;tray.position.set(1.3,1.65,.5);
const foods=[];[['#e3b45e',-2.2,1.65,.65],['#bd473a',-1.6,1.68,.65],['#69a85e',-.95,1.68,.65],['#f1d45b',-.3,1.68,.65]].forEach(([c,x,y,z])=>{let f=sphere(x,y,z,.28,.12,.28,c);foods.push(f)});
for(let x of [-5,5]){box(x,1.1,1.8,.45,2.2,.45,'#9b6b4b');sphere(x,2.35,1.8,.8,.9,.8,'#5e986c')}
const label=textSprite('CRAZY CHEF');label.position.set(0,3.8,-3.5);scene.add(label);

/* --- Lively restaurant: guests, animated chef, cooking station --- */
const guests=[];
function makeGuest(x,shirt,skin,hair){
 const g=new THREE.Group();g.position.set(x,.1,3.55);scene.add(g);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.7,5,12),mat(shirt));torso.position.y=.82;g.add(torso);torso.castShadow=true;
 const face=new THREE.Mesh(new THREE.SphereGeometry(.38,24,18),mat(skin));face.position.y=1.65;face.castShadow=true;g.add(face);
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.39,20,12,0,Math.PI*2,0,Math.PI/2),mat(hair));cap.position.set(0,1.82,0);g.add(cap);
 for(const ex of [-.13,.13]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),mat('#292532'));eye.position.set(ex,1.68,-.345);g.add(eye)}
 const mouth=new THREE.Mesh(new THREE.TorusGeometry(.09,.018,8,18,Math.PI),mat('#874b48'));mouth.position.set(0,1.51,-.35);mouth.rotation.z=Math.PI;g.add(mouth);
 const armL=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.48,4,8),mat(skin));armL.position.set(-.48,.85,-.02);armL.rotation.z=-.5;g.add(armL);
 const armR=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.48,4,8),mat(skin));armR.position.set(.48,.85,-.02);armR.rotation.z=.5;g.add(armR);
 const bubble=textSprite('YUM!');bubble.position.set(0,2.45,0);bubble.scale.set(1.35,.38,1);g.add(bubble);
 const stool=cyl(x,.32,4.35,.42,.42,.12,'#8b6045');cyl(x,.12,4.35,.08,.08,.34,'#57433a');
 guests.push({g,armL,armR,bubble,phase:Math.random()*5});
}
makeGuest(-2.65,'#e58b65','#eab58e','#49312e');makeGuest(0,'#668ed0','#c98768','#332b32');makeGuest(2.65,'#8cba79','#f0c49e','#79513b');
const flameMat=new THREE.MeshStandardMaterial({color:'#ff9c36',emissive:'#ff5a13',emissiveIntensity:2,roughness:.4});
const flames=[];for(const x of [-.55,0,.55]){const f=new THREE.Mesh(new THREE.ConeGeometry(.19,.62,16),flameMat);f.position.set(x,1.95,-2.55);scene.add(f);flames.push(f)}
const plate=cyl(1.45,1.68,.48,.62,.62,.09,'#f8f5eb');plate.visible=false;
const meal=new THREE.Group();scene.add(meal);meal.position.set(1.45,1.76,.48);
const bun=new THREE.Mesh(new THREE.SphereGeometry(.34,20,14),mat('#d99b42'));bun.scale.set(1,.38,1);bun.position.y=.13;meal.add(bun);
const patty=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.12,24),mat('#70412e'));patty.position.y=.02;meal.add(patty);
const lettuce=new THREE.Mesh(new THREE.CylinderGeometry(.33,.33,.045,24),mat('#69a94d'));lettuce.position.y=-.05;meal.add(lettuce);meal.visible=false;
const cookStatus=document.createElement('div');cookStatus.style.cssText='position:absolute;left:14px;bottom:14px;background:#2c2340dd;color:white;border:1px solid #ffffff44;border-radius:13px;padding:9px 13px;font: bold 13px Tahoma;display:none;';cookStatus.textContent='🔥 در حال پخت: ۰٪';host.appendChild(cookStatus);
let cookStarted=0,cookDuration=3600,shiftStarted=0,shiftEnded=false;
const clock=document.createElement('div');clock.style.cssText='position:absolute;right:14px;top:14px;background:#2c2340dd;color:white;border-radius:12px;padding:9px 13px;font:bold 15px Tahoma;';clock.textContent='⏱️ ۹۰';host.appendChild(clock);

function resize(){let w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}new ResizeObserver(resize).observe(host);resize();
function loop(now=0){requestAnimationFrame(loop);controls.update();
 const t=now*.001;chef.rotation.y=Math.sin(t*1.4)*.08;chef.position.y=1.65+Math.sin(t*3)*.035;
 chefArms.forEach((a,i)=>{a.rotation.x=(cookStarted?Math.sin(t*12+i)*.45:Math.sin(t*2+i)*.05);a.rotation.z=(i?-.6:.6)+(cookStarted?Math.sin(t*12+i)*.18:0)});
 guests.forEach((g,i)=>{g.g.position.y=.1+Math.sin(t*2+g.phase)*.025;g.g.rotation.y=Math.sin(t*.8+g.phase)*.04;g.armR.rotation.x=Math.sin(t*2+g.phase)*.18});
 flames.forEach((f,i)=>{f.scale.y=.7+Math.sin(t*12+i)*.35;f.rotation.z=Math.sin(t*8+i)*.12});
 foods.forEach((f,i)=>{f.position.y=1.65+Math.sin(t*2+i)*.035});
 if(cookStarted&&!cooked){const p=Math.min(1,(performance.now()-cookStarted)/cookDuration);cookStatus.style.display='block';cookStatus.textContent='🔥 در حال پخت: '+Math.round(p*100).toLocaleString('fa-IR')+'٪';if(p>=1){cookStarted=0;cooked=true;cookStatus.textContent='✅ غذا آماده تحویل است!';meal.visible=true;plate.visible=true;toast('غذا آماده شد! چه عطری 😍')}}
 if(shiftStarted&&!shiftEnded){const left=Math.max(0,90-(performance.now()-shiftStarted)/1000);clock.textContent='⏱️ '+Math.ceil(left).toLocaleString('fa-IR');if(left<=0){shiftEnded=true;toast('شیفت تموم شد! امتیاز: '+score);document.querySelector('#start').textContent='شروع شیفت جدید ↻';}}
 renderer.render(scene,camera)}loop();
let score=0,coins=0,selected=0,started=false,prepared=false,cooked=false;const recipes=[['🍔 برگر','نان · گوشت · پنیر'],['🍕 پیتزا','خمیر · پنیر · گوجه'],['🥗 سالاد','کاهو · گوجه · خیار']];const orders=document.querySelector('#orders');
orders.innerHTML=recipes.map((r,i)=>'<button class="order '+(!i?'active':'')+'" data-i="'+i+'">'+r[0]+'<small>'+r[1]+'</small></button>').join('');
orders.addEventListener('click',e=>{let b=e.target.closest('[data-i]');if(!b)return;selected=+b.dataset.i;document.querySelectorAll('.order').forEach(x=>x.classList.toggle('active',x===b));prepared=false;cooked=false;toast('سفارش '+recipes[selected][0]+' انتخاب شد!')});
function toast(t){let el=document.querySelector('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1900)}
document.querySelector('#start').onclick=()=>{started=true;shiftStarted=performance.now();shiftEnded=false;toast('شیفت شروع شد! بزن بریم سرآشپز!')};
document.querySelector('#prep').onclick=()=>{if(!started)return toast('اول شیفت رو شروع کن!');prepared=true;toast('مواد اولیه آماده شد 🥬')};
document.querySelector('#cook').onclick=()=>{if(!started)return toast('اول شیفت رو شروع کن!');if(shiftEnded)return toast('شیفت تموم شده؛ دوباره شروع کن!');if(!prepared)return toast('اول مواد رو آماده کن!');if(cookStarted)return toast('غذا هنوز روی اجاقه!');cooked=false;meal.visible=false;plate.visible=false;cookStarted=performance.now();cookStatus.style.display='block';cookStatus.textContent='🔥 در حال پخت: ۰٪';score+=20;document.querySelector('#score').textContent=score.toLocaleString('fa-IR');toast('آشپز داره با عشق غذا رو می‌پزه!')};
document.querySelector('#serve').onclick=()=>{if(!cooked)return toast('غذا هنوز آماده نیست!');coins+=15;document.querySelector('#coins').textContent=coins.toLocaleString('fa-IR');prepared=false;cooked=false;meal.visible=false;plate.visible=false;cookStatus.style.display='none';guests[selected%guests.length].bubble.material.map.needsUpdate=true;toast('سفارش تحویل شد! مشتری خوشحاله 😋 +۱۵ سکه')};
