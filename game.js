const RECIPES=[
 {id:"burger",name:"همبرگر مخصوص",emoji:"🍔",items:["نان","گوشت","پنیر","کاهو"],reward:32,customer:"🧔"},
 {id:"pizza",name:"پیتزای پپرونی",emoji:"🍕",items:["خمیر","پنیر","گوجه","قارچ"],reward:42,customer:"👩"},
 {id:"sandwich",name:"ساندویچ مرغ",emoji:"🥪",items:["نان","مرغ","کاهو","گوجه"],reward:28,customer:"👨"},
 {id:"salad",name:"سالاد تازه",emoji:"🥗",items:["کاهو","گوجه","خیار","پنیر"],reward:25,customer:"👩‍🦱"},
 {id:"donut",name:"دونات شکلاتی",emoji:"🍩",items:["خمیر","شکلات","شیر","تخم‌مرغ"],reward:35,customer:"🧑‍🦰"}
];
const ICONS={"نان":"🍞","گوشت":"🥩","پنیر":"🧀","کاهو":"🥬","خمیر":"🥣","گوجه":"🍅","قارچ":"🍄","مرغ":"🍗","خیار":"🥒","شکلات":"🍫","شیر":"🥛","تخم‌مرغ":"🥚"};
const $=id=>document.getElementById(id);
const fa=n=>Number(n).toLocaleString("fa-IR");
let coins=0,score=0,time=90,selected=null,chosen=new Set(),orders=[],served=0,timer=null,cookTimer=null,cooking=false,ready=false,level=0,toastTimer=null,shiftOver=true;
function say(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),1900)}
function recipe(id){return RECIPES.find(r=>r.id===id)}
function makeOrders(){const pool=[...RECIPES].sort(()=>Math.random()-.5);orders=pool.slice(0,3).map((r,i)=>({...r,uid:Date.now()+i,done:false,patience:100}))}
function renderOrders(){
 $("orders").innerHTML=orders.map(o=>`<button class="order ${selected===o.uid?"selected":""}" data-id="${o.uid}" ${o.done?"disabled":""}><span class="customer">${o.done?"✅":o.customer}</span><span class="order-info"><b>${o.name}</b><small>${o.done?"با موفقیت تحویل شد":o.items.join(" · ")}</small></span><span class="order-reward">🪙 ${fa(o.reward)}</span></button>`).join("");
 document.querySelectorAll(".order").forEach(b=>b.addEventListener("click",()=>selectOrder(Number(b.dataset.id))));
 $("orderCount").textContent=fa(orders.filter(o=>!o.done).length);
}
function selectOrder(id){if(cooking||ready)return;selected=id;chosen.clear();renderOrders();renderKitchen();$("hint").textContent="مواد اولیه‌ی این غذا رو انتخاب کن.";updateButtons()}
function current(){return orders.find(o=>o.uid===selected&&!o.done)}
function renderKitchen(){
 const r=current();$("dishName").textContent=r?r.name:"اول یه مشتری انتخاب کن";$("dishEmoji").textContent=r?r.emoji:"🍳";
 $("ingredients").innerHTML=r?r.items.map(item=>`<button class="ingredient ${chosen.has(item)?"active":""}" data-item="${item}" ${cooking||ready?"disabled":""}>${ICONS[item]||"🥄"} ${item}</button>`).join(""):'<span class="tiny-note">سفارشی انتخاب نشده است.</span>';
 document.querySelectorAll(".ingredient").forEach(b=>b.addEventListener("click",()=>{const item=b.dataset.item;chosen.has(item)?chosen.delete(item):chosen.add(item);renderKitchen();updateButtons()}));
}
function updateButtons(){const r=current();$("cookBtn").disabled=!r||cooking||ready||r.items.some(x=>!chosen.has(x));$("serveBtn").disabled=!r||!ready}
function startCooking(){
 const r=current();if(!r||r.items.some(x=>!chosen.has(x)))return;
 cooking=true;updateButtons();$("cookProgress").classList.remove("hidden");$("cookLabel").textContent="سرآشپز داره جادو می‌کنه...";let elapsed=0;const duration=Math.max(1100,3000-level*350);
 $("cookBtn").textContent="🔥 در حال پخت";
 cookTimer=setInterval(()=>{elapsed+=100;const pct=Math.min(100,elapsed/duration*100);$("cookBar").style.width=pct+"%";$("cookPercent").textContent=fa(Math.round(pct))+"٪";if(elapsed>=duration){clearInterval(cookTimer);cooking=false;ready=true;$("cookProgress").classList.add("hidden");$("cookBtn").textContent="🔥 شروع پخت";$("hint").textContent="🤩 عطرش کل رستوران رو برداشته! حالا سریع تحویل بده.";$("serveBtn").disabled=false;say("غذا آماده‌ست! وقت سرو کردنه 🍽️")}},100)
}
function serve(){
 const o=current();if(!o||!ready)return;o.done=true;ready=false;const bonus=Math.max(0,Math.ceil(time/12));const earned=o.reward+bonus;coins+=earned;score+=100+bonus*5;served++;$("coins").textContent=fa(coins);$("score").textContent=fa(score);$("hint").textContent="🎉 سفارش عالی بود! مشتری راضی رفت.";
 selected=null;chosen.clear();$("cookBtn").textContent="🔥 شروع پخت";$("cookProgress").classList.add("hidden");$("cookBar").style.width="0%";renderOrders();renderKitchen();updateButtons();say("آفرین! "+fa(earned)+" سکه گرفتی 🪙");
 if(orders.every(x=>x.done)){if(RECIPES.some(r=>!orders.some(o=>o.id===r.id&&!o.done))){const used=orders.map(o=>o.id);const next=RECIPES.filter(r=>!used.includes(r.id)).sort(()=>Math.random()-.5)[0]||RECIPES[Math.floor(Math.random()*RECIPES.length)];orders=[{...next,uid:Date.now()+Math.random(),done:false,customer:next.customer}];renderOrders()}else endShift(true)}
}
function upgrade(){const cost=60+level*40;if(coins<cost){say("سکه‌هات کافی نیست! چند سفارش دیگه بگیر.");return}coins-=cost;level++;$("coins").textContent=fa(coins);$("upgradeCost").textContent=fa(60+level*40);say("آشپزخونه ارتقا پیدا کرد! سرعت پخت بیشتر شد ⚡")}
function endShift(perfect=false){if(shiftOver)return;shiftOver=true;clearInterval(timer);clearInterval(cookTimer);cooking=false;const best=score>=500?"افسانه‌ی آشپزخونه!":score>=250?"سرآشپز حرفه‌ای!":"شروع خوبی بود!";$("resultIcon").textContent=score>=500?"🏆":"🍳";$("resultTitle").textContent=perfect?"همه‌ی مشتری‌ها راضی رفتن!":best;$("finalText").textContent=perfect?"رستورانت امروز ترکوند؛ همه‌ی سفارش‌ها رو تحویل دادی!":"شیفت تموم شد. دفعه‌ی بعد رکورد بهتری بزن!";$("finalScore").textContent=fa(score);$("finalCoins").textContent=fa(coins);$("finalServed").textContent=fa(served);$("overlay").classList.remove("hidden")}
function start(){clearInterval(timer);clearInterval(cookTimer);coins=0;score=0;time=90;served=0;level=0;selected=null;chosen.clear();cooking=false;ready=false;shiftOver=false;makeOrders();$("coins").textContent="۰";$("score").textContent="۰";$("timer").textContent=fa(time);$("timebar").style.width="100%";$("upgradeCost").textContent="۶۰";$("overlay").classList.add("hidden");$("welcome").classList.add("hidden");$("game").classList.remove("hidden");$("hint").textContent="روی سفارش مشتری بزن و مواد لازم رو انتخاب کن.";renderOrders();renderKitchen();updateButtons();timer=setInterval(()=>{time--; $("timer").textContent=fa(time);$("timebar").style.width=(time/90*100)+"%";if(time<=20)$("timebar").style.background="#ff805f";if(time<=0)endShift()},1000)}
$("startBtn").addEventListener("click",start);$("restartBtn").addEventListener("click",start);$("cookBtn").addEventListener("click",startCooking);$("serveBtn").addEventListener("click",serve);$("upgradeBtn").addEventListener("click",upgrade);
