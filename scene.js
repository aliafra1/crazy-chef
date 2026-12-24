import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const host=document.querySelector('#stage');
const scene=new THREE.Scene();
scene.background=new THREE.Color('#a9cbd0');
scene.fog=new THREE.Fog('#a9cbd0',20,42);
const camera=new THREE.PerspectiveCamera(32,1,.1,100);
camera.position.set(12,13,15);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
host.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);
controls.target.set(0,1.4,0);
controls.enableDamping=true;
controls.minDistance=10;controls.maxDistance=23;
controls.maxPolarAngle=Math.PI*.46;
controls.minPolarAngle=.25;
controls.update();

scene.add(new THREE.HemisphereLight(0xfff4df,0x68766d,2.1));
const sun=new THREE.DirectionalLight(0xffedcf,3.2);
sun.position.set(-5,13,9);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-13;sun.shadow.camera.right=13;
sun.shadow.camera.top=13;sun.shadow.camera.bottom=-13;
sun.shadow.bias=-.0002;scene.add(sun);
const fill=new THREE.DirectionalLight(0xb9dcff,1.1);fill.position.set(8,7,-8);scene.add(fill);

const M=(color,roughness=.72,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const mats={
 cream:M('#fff0d5'),white:M('#fffaf0'),wood:M('#986044'),wood2:M('#bd8153'),
 darkwood:M('#573b35'),teal:M('#3c8984'),teal2:M('#69aaa0'),
 steel:M('#aebfc2',.28,.72),black:M('#34343e',.38,.2),
 skin:M('#efbd98'),red:M('#d85a49'),yellow:M('#f4c65f'),
 green:M('#79a95d'),lettuce:M('#75b85c'),tomato:M('#d94c3e'),
 cheese:M('#f5c64c'),bun:M('#d89b4c'),patty:M('#654033')
};
function mesh(geo,material,parent=scene,pos=[0,0,0]) {
 const o=new THREE.Mesh(geo,material);o.position.set(...pos);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
}
function block(parent,pos,size,material,bevel=.06){
 const g=new THREE.Group();g.position.set(...pos);parent.add(g);
 const o=mesh(new THREE.BoxGeometry(...size),material,g);
 return g;
}
function sphere(parent,pos,scale,material){
 const o=mesh(new THREE.SphereGeometry(1,24,16),material,parent,pos);o.scale.set(...scale);return o;
}
function cylinder(parent,pos,rTop,rBottom,height,material,segments=24){
 return mesh(new THREE.CylinderGeometry(rTop,rBottom,height,segments),material,parent,pos);
}
function capsule(parent,pos,radius,length,material){
 return mesh(new THREE.CapsuleGeometry(radius,length,6,12),material,parent,pos);
}
function label(text,scale=[2.1,.48,1]){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#33283b';ctx.font='bold 54px Tahoma,Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,64);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));s.scale.set(...scale);return s;
}

// A fully modelled little restaurant room.
const floor=block(scene,[0,-.28,0],[14,.48,12],M('#b88c69'));
const tileColors=['#e9d8b8','#d7bd99'];
for(let x=-6.5;x<=6.5;x+=1)for(let z=-5.5;z<=5.5;z+=1){
 const tile=mesh(new THREE.BoxGeometry(.96,.035,.96),M(((Math.round(x)+Math.round(z))%2===0)?tileColors[0]:tileColors[1]),scene,[x,-.015,z]);
 tile.receiveShadow=true;
}
// Back wall, trim and windows
block(scene,[0,2.55,-5.75],[14,5.2,.35],M('#76a9a0'));
block(scene,[0,5.15,-5.53],[14,.18,.18],mats.cream);
for(const x of [-4.6,0,4.6]){
 block(scene,[x,3.55,-5.48],[2.5,2.1,.16],M('#f4e3c3'));
 block(scene,[x,3.55,-5.36],[2.15,1.72,.1],M('#a8d7dc'));
 block(scene,[x,3.55,-5.27],[.09,1.8,.08],mats.white);
 block(scene,[x,3.55,-5.25],[2.2,.09,.08],mats.white);
}
// Left wall creates a diorama corner
block(scene,[-6.85,2.45,0],[.3,4.9,11.5],M('#e3b98d'));
block(scene,[-6.62,4.9,0],[.15,.18,11.5],mats.cream);

// Cabinets, hanging shelves, jars and utensils
block(scene,[0,1.15,-4.95],[11.7,1.8,.8],mats.teal);
block(scene,[0,2.12,-4.48],[12,.18,1.15],mats.wood2);
for(let x=-5;x<=5;x+=2){
 block(scene,[x,1.15,-4.48],[1.75,1.35,.08],M('#d8b78c'));
 block(scene,[x,1.15,-4.40],[.055,1.2,.05],mats.darkwood);
 cylinder(scene,[x+.65,1.2,-4.34],.045,.045,.12,mats.steel,12).rotation.x=Math.PI/2;
}
block(scene,[0,3.55,-5.05],[8,.16,.7],mats.wood2);
for(let x=-3.3;x<=3.3;x+=1.1){
 cylinder(scene,[x,3.92,-4.95],.18,.18,.5,M(['#df7654','#d8b35e','#6eaa91'][Math.abs(Math.round(x*2))%3]),20);
 cylinder(scene,[x,4.2,-4.95],.19,.19,.12,mats.cream,20);
}
// Pots and pans on the upper shelf
for(const x of [-4.8,-3.9,3.9,4.8]){
 cylinder(scene,[x,2.55,-4.65],.27,.22,.35,mats.steel);
 const handle=mesh(new THREE.CylinderGeometry(.035,.035,.55,10),mats.black,scene,[x+.35,2.55,-4.65]);handle.rotation.z=Math.PI/2;
}

// Fridge
block(scene,[-5.25,1.55,-2.8],[1.35,2.8,1.45],M('#dce9e6'));
block(scene,[-5.25,2.95,-2.04],[1.38,.08,.08],mats.steel);
block(scene,[-4.72,1.55,-2.04],[.08,2.45,.08],mats.steel);
block(scene,[-5.25,.25,-2.8],[1.5,.15,1.55],mats.steel);
for(let y of [1.05,2.1])block(scene,[-4.7,y,-2.05],[.06,.55,.06],mats.steel);

// Stainless stove with four burners and orange flames
block(scene,[-1.85,.92,-3.45],[2.55,1.65,2.15],mats.black);
block(scene,[-1.85,1.78,-3.45],[2.7,.18,2.28],mats.steel);
const flames=[];
for(const x of [-2.65,-1.05])for(const z of [-4.05,-2.85]){
 cylinder(scene,[x,1.91,z],.42,.42,.09,mats.black);
 const ring=mesh(new THREE.TorusGeometry(.27,.055,10,28),M('#4b4b55',.3,.4),scene,[x,1.98,z]);ring.rotation.x=Math.PI/2;
 const fire=mesh(new THREE.ConeGeometry(.19,.48,16),M('#ff8c35'),scene,[x,2.18,z]);fire.material.emissive=new THREE.Color('#e95a16');fire.material.emissiveIntensity=1.2;flames.push(fire);
}
// Oven door
block(scene,[-1.85,.8,-2.33],[1.65,.78,.08],M('#282a32'));
block(scene,[-1.85,.8,-2.27],[1.35,.52,.035],M('#6d9295',.25,.25));
block(scene,[-1.85,1.28,-2.25],[.8,.07,.07],mats.steel);

// Serving counter with detailed wood front
block(scene,[1.45,1.05,-3.05],[4.4,1.75,1.8],mats.wood);
block(scene,[1.45,1.98,-3.05],[4.65,.2,2.02],mats.cream);
block(scene,[1.45,1.86,-2.05],[4.35,.08,.08],mats.wood2);
for(let x of [-.35,.25,.85,1.45,2.05,2.65,3.25])block(scene,[x,1.05,-2.12],[.045,1.4,.035],mats.darkwood);
for(let x of [-.1,1.45,3.0])cylinder(scene,[x,1.05,-2.02],.055,.055,.12,mats.steel,12).rotation.x=Math.PI/2;

// Kitchen island in foreground
block(scene,[0,.78,.05],[5.3,1.45,1.75],mats.teal);
block(scene,[0,1.55,.05],[5.55,.2,1.98],mats.cream);
block(scene,[0,1.68,.05],[5.4,.08,1.82],mats.white);
for(const x of [-2.1,2.1])for(const z of [-.62,.72])block(scene,[x,.25,z],[.16,.5,.16],mats.darkwood);
for(let x=-1.8;x<=1.8;x+=.6)block(scene,[x,.85,.96],[.035,1.0,.04],mats.wood2);

// Ingredients arranged like a colourful prep station
const ingredientGroups=[];
const ingredientPositions=[[-1.85,1.82,.12],[-.95,1.82,.12],[-.05,1.82,.12],[.85,1.82,.12],[1.75,1.82,.12]];
const ingredientColors=['#d99b42','#d84e3e','#70aa52','#f0c64e','#e7e1d5'];
ingredientPositions.forEach((p,i)=>{
 const g=new THREE.Group();g.position.set(...p);scene.add(g);
 cylinder(g,[0,.08,0],.31,.31,.09,M('#d9d4c8'));
 sphere(g,[0,.22,0],[.23,.12,.23],M(ingredientColors[i]));
 if(i===0)sphere(g,[0,.3,0],[.18,.09,.18],M('#e7b95e'));
 if(i===1)for(let a=0;a<3;a++)sphere(g,[(a-1)*.12,.28,0],[.07,.06,.07],M('#f28a70'));
 if(i===2)for(let a=0;a<3;a++)sphere(g,[(a-1)*.1,.29,0],[.11,.07,.14],M('#7fc45d'));
 ingredientGroups.push(g);
});

// Chef character: torso, apron, face, hat, eyes, smile and articulated arms
const chef=new THREE.Group();chef.position.set(1.0,1.68,-.95);scene.add(chef);
const chefBody=capsule(chef,[0,.62,0],.39,.72,M('#fffaf2'));chefBody.scale.set(1,1,.82);
const apron=mesh(new THREE.BoxGeometry(.56,.72,.08),M('#d85d4d'),chef,[0,.62,.34]);
const apronPocket=mesh(new THREE.BoxGeometry(.25,.18,.035),M('#f2b56c'),chef,[0,.5,.395]);
const head=sphere(chef,[0,1.55,.02],[.43,.47,.4],mats.skin);
const ears=[-.42,.42].map(x=>sphere(chef,[x,1.54,0],[.12,.16,.12],mats.skin));
const hair=sphere(chef,[0,1.82,-.02],[.43,.23,.4],M('#49352f'));
const hatBase=cylinder(chef,[0,2.02,0],.42,.42,.15,mats.white);
for(let i=-1;i<=1;i++)sphere(chef,[i*.2,2.2,0],[.22,.25,.22],mats.white);
for(const x of [-.15,.15])sphere(chef,[x,1.61,.38],[.045,.06,.035],M('#292832'));
const smile=mesh(new THREE.TorusGeometry(.11,.025,8,20,Math.PI),M('#994f49'),chef,[0,1.43,.385]);smile.rotation.z=Math.PI;
const arms=[];
for(const side of [-1,1]){
 const pivot=new THREE.Group();pivot.position.set(side*.38,1.12,.02);chef.add(pivot);
 const arm=capsule(pivot,[side*.19,-.2,.04],.12,.42,mats.skin);arm.rotation.z=side*-.45;
 const hand=sphere(pivot,[side*.34,-.43,.08],[.14,.13,.14],mats.skin);
 arms.push(pivot);
}
const chefLabel=label('CHEF!',[1.2,.3,1]);chefLabel.position.set(0,2.75,0);chef.add(chefLabel);

// Three seated guests, with clothing, hair, faces and small table settings
const guests=[];
function createGuest(x,shirt,skin,hairColor,orderText){
 const g=new THREE.Group();g.position.set(x,0,3.05);scene.add(g);
 cylinder(g,[0,.62,.42],.42,.42,.13,mats.wood);
 cylinder(g,[0,.32,.42],.07,.07,.55,mats.darkwood);
 const torso=capsule(g,[0,1.0,0],.34,.62,M(shirt));
 const head=sphere(g,[0,1.78,-.03],[.36,.4,.34],M(skin));
 sphere(g,[0,2.0,-.08],[.37,.22,.35],M(hairColor));
 for(const ex of [-.13,.13])sphere(g,[ex,1.82,-.33],[.035,.045,.025],M('#27252c'));
 const mouth=mesh(new THREE.TorusGeometry(.075,.018,8,18,Math.PI),M('#914d48'),g,[0,1.65,-.35]);mouth.rotation.z=Math.PI;
 const arm1=capsule(g,[-.39,1.03,-.05],.11,.38,M(skin));arm1.rotation.z=-.5;
 const arm2=capsule(g,[.39,1.03,-.05],.11,.38,M(skin));arm2.rotation.z=.5;
 const bubble=label(orderText,[1.7,.42,1]);bubble.position.set(0,2.48,-.02);g.add(bubble);
 const table=block(scene,[x,1.12,4.05],[1.35,.13,.85],mats.wood2);
 cylinder(scene,[x,1.0,4.05],.1,.1,.18,mats.steel);
 const cup=cylinder(scene,[x-.35,1.28,4.0],.12,.14,.24,M('#e8f0ed'));
 guests.push({g,arm1,arm2,bubble,torso,phase:Math.random()*5});
}
createGuest(-3.8,'#e98261','#e8b28e','#54362e','برگر لطفاً!');
createGuest(0,'#638fc7','#c98768','#332b32','پیتزا!');
createGuest(3.8,'#78a96c','#f0c49e','#79513b','سالاد!');

// Food plating: a layered burger and a pizza, switched during cooking
const servingPlate=cylinder(scene,[2.8,1.72,-2.7],.58,.58,.09,M('#f9f4e8'));servingPlate.visible=false;
const food=new THREE.Group();food.position.set(2.8,1.8,-2.7);scene.add(food);
function burger(){
 const bottom=mesh(new THREE.CylinderGeometry(.34,.36,.15,32),mats.bun,food,[0,.13,0]);
 const patty=mesh(new THREE.CylinderGeometry(.32,.33,.13,32),mats.patty,food,[0,.25,0]);
 const cheese=mesh(new THREE.CylinderGeometry(.36,.36,.055,6),mats.cheese,food,[0,.34,0]);cheese.rotation.y=.3;
 const lettuce=sphere(food,[0,.39,0],[.36,.07,.34],mats.lettuce);
 const top=sphere(food,[0,.54,0],[.36,.22,.36],mats.bun);
 for(let i=0;i<7;i++)sphere(food,[(Math.random()-.5)*.45,.69, (Math.random()-.5)*.42],[.018,.012,.018],mats.cream);
}
burger();food.visible=false;
const pizza=new THREE.Group();pizza.position.copy(food.position);scene.add(pizza);
cylinder(pizza,[0,.16,0],.48,.48,.12,mats.bun,40);
cylinder(pizza,[0,.23,0],.43,.43,.045,mats.tomato,40);
cylinder(pizza,[0,.27,0],.4,.4,.045,mats.cheese,40);
for(let i=0;i<7;i++){const a=i*Math.PI*2/7;sphere(pizza,[Math.cos(a)*.25,.32,Math.sin(a)*.25],[.09,.035,.09],mats.tomato)}
pizza.visible=false;
const cookingEffects=[];
for(let i=0;i<9;i++){
 const p=mesh(new THREE.SphereGeometry(.055,8,8),M('#f8df9b'),scene,[0,-20,0]);cookingEffects.push(p);
}

// Decorative pendant lamps
for(const x of [-4,0,4]){
 cylinder(scene,[x,4.6,-1.4],.045,.045,1.1,mats.darkwood);
 cylinder(scene,[x,4.0,-1.4],.38,.15,.25,M('#e6ad58'));
 const light=new THREE.PointLight('#ffd99a',24,7,2);light.position.set(x,3.85,-1.4);scene.add(light);
}

// Responsive renderer
function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}
new ResizeObserver(resize).observe(host);resize();
const hud=document.createElement('div');
hud.style.cssText='position:absolute;right:14px;top:14px;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;pointer-events:none';
host.appendChild(hud);
const timerChip=document.createElement('div');timerChip.style.cssText='background:#30243cdd;color:white;border:1px solid #ffffff55;border-radius:12px;padding:9px 13px;font:bold 15px Tahoma';timerChip.textContent='⏱️ ۹۰';hud.appendChild(timerChip);
const stateChip=document.createElement('div');stateChip.style.cssText='background:#fff5e8;color:#443043;border-radius:12px;padding:9px 13px;font:bold 13px Tahoma';stateChip.textContent='آشپزخونه بازه!';hud.appendChild(stateChip);
const progress=document.createElement('div');progress.style.cssText='position:absolute;left:14px;bottom:14px;width:min(230px,65%);height:13px;border-radius:20px;background:#30243caa;overflow:hidden;display:none';host.appendChild(progress);
const progressFill=document.createElement('div');progressFill.style.cssText='height:100%;width:0;background:linear-gradient(90deg,#ffb449,#f36c46);transition:width .08s';progress.appendChild(progressFill);
const toastEl=document.querySelector('#toast');
function toast(t){toastEl.textContent=t;toastEl.classList.add('show');setTimeout(()=>toastEl.classList.remove('show'),1900)}
let score=0,coins=0,selected=0,started=false,prepared=false,cooked=false,cookStarted=0,shiftStarted=0,shiftEnded=false,served=0;
const recipes=[['🍔 برگر','نان · گوشت · پنیر'],['🍕 پیتزا','خمیر · پنیر · گوجه'],['🥗 سالاد','کاهو · گوجه · خیار']];
const orders=document.querySelector('#orders');
orders.innerHTML=recipes.map((r,i)=>'<button class="order '+(!i?'active':'')+'" data-i="'+i+'">'+r[0]+'<small>'+r[1]+'</small></button>').join('');
orders.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;selected=Number(b.dataset.i);document.querySelectorAll('.order').forEach(x=>x.classList.toggle('active',x===b));prepared=false;cooked=false;food.visible=false;pizza.visible=false;stateChip.textContent='سفارش جدید انتخاب شد';toast('سفارش '+recipes[selected][0]+' انتخاب شد!')});
document.querySelector('#start').onclick=()=>{started=true;shiftStarted=performance.now();shiftEnded=false;timerChip.textContent='⏱️ ۹۰';stateChip.textContent='شیفت شروع شد!';toast('شیفت شروع شد! بزن بریم سرآشپز!')};
document.querySelector('#prep').onclick=()=>{if(!started)return toast('اول شیفت رو شروع کن!');if(shiftEnded)return toast('شیفت تموم شده؛ دوباره شروع کن!');prepared=true;stateChip.textContent='مواد اولیه آماده است';ingredientGroups.forEach((g,i)=>{g.scale.setScalar(1.18);setTimeout(()=>g.scale.setScalar(1),450+i*90)});toast('مواد اولیه تازه آماده شد 🥬')};
document.querySelector('#cook').onclick=()=>{if(!started)return toast('اول شیفت رو شروع کن!');if(shiftEnded)return toast('شیفت تموم شده؛ دوباره شروع کن!');if(!prepared)return toast('اول مواد رو آماده کن!');if(cookStarted)return toast('غذا هنوز روی اجاقه!');cooked=false;cookStarted=performance.now();progress.style.display='block';progressFill.style.width='0%';stateChip.textContent='🔥 آشپز مشغول پخت است';toast('غذا با حرارت مناسب در حال پخت است!')};
document.querySelector('#serve').onclick=()=>{if(!cooked)return toast('غذا هنوز آماده نیست!');coins+=15;served++;document.querySelector('#coins').textContent=coins.toLocaleString('fa-IR');document.querySelector('#score').textContent=score.toLocaleString('fa-IR');prepared=false;cooked=false;food.visible=false;pizza.visible=false;servingPlate.visible=false;progress.style.display='none';stateChip.textContent='مشتری راضی شد!';guests[selected].bubble.material.opacity=.35;setTimeout(()=>guests[selected].bubble.material.opacity=1,800);toast('سفارش تحویل شد! +۱۵ سکه 🪙')};

const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);
 const t=clock.getElapsedTime(),now=performance.now();
 controls.update();
 chef.position.y=1.68+Math.sin(t*3)*.035;
 chef.rotation.y=Math.sin(t*1.3)*.06;
 arms.forEach((a,i)=>{a.rotation.x=cookStarted?Math.sin(t*13+i)*.42:Math.sin(t*2+i)*.045;a.rotation.z=(i?-.08:.08)+(cookStarted?Math.sin(t*13+i)*.15:0)});
 guests.forEach((g,i)=>{g.g.position.y=Math.sin(t*2+g.phase)*.025;g.g.rotation.y=Math.sin(t*.7+g.phase)*.025;g.arm2.rotation.x=Math.sin(t*2.1+g.phase)*.13});
 flames.forEach((f,i)=>{f.scale.y=.7+Math.sin(t*15+i)*.35;f.rotation.z=Math.sin(t*9+i)*.12});
 ingredientGroups.forEach((g,i)=>{g.rotation.y=Math.sin(t*.8+i)*.05});
 if(cookStarted&&!cooked){
  const p=Math.min(1,(now-cookStarted)/4200);progressFill.style.width=(p*100)+'%';
  if(p>=1){cookStarted=0;cooked=true;score+=25;document.querySelector('#score').textContent=score.toLocaleString('fa-IR');progress.style.display='none';servingPlate.visible=true;food.visible=selected===0;pizza.visible=selected===1;stateChip.textContent='✅ غذا آماده تحویل است';toast('غذا آماده شد! چه عطری 😍')}
 }
 if(started&&!shiftEnded){
  const left=Math.max(0,90-(now-shiftStarted)/1000);
  timerChip.textContent='⏱️ '+Math.ceil(left).toLocaleString('fa-IR');
  if(left<=0){shiftEnded=true;stateChip.textContent='پایان شیفت';toast('شیفت تموم شد! امتیاز: '+score)}
 }
 renderer.render(scene,camera);
}
animate();
