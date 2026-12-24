const recipes=[
 {id:"burger",name:"همبرگر",emoji:"🍔",items:["نان","گوشت","پنیر","کاهو"],reward:30},
 {id:"pizza",name:"پیتزا",emoji:"🍕",items:["خمیر","پنیر","گوجه","قارچ"],reward:40},
 {id:"sandwich",name:"ساندویچ",emoji:"🥪",items:["نان","مرغ","کاهو","گوجه"],reward:25}
];
const $=id=>document.getElementById(id);
let coins=0,score=0,time=60,selected=null,chosen=new Set(),done=new Set(),timer=null;
function renderOrders(){
 $("orders").innerHTML=recipes.map(r=>`<button class="order ${selected===r.id?"selected":""}" data-id="${r.id}" ${done.has(r.id)?"disabled":""}><span class="food">${done.has(r.id)?"✅":r.emoji}</span><span><strong>${r.name}</strong><small>${done.has(r.id)?"تحویل شد":r.items.join("، ")}</small></span></button>`).join("");
 document.querySelectorAll(".order").forEach(b=>b.addEventListener("click",()=>selectOrder(b.dataset.id)));
}
function selectOrder(id){selected=id;chosen.clear();renderOrders();renderIngredients();$("hint").textContent="مواد لازم رو انتخاب کن و بعد غذا رو بپز.";updateButtons()}
function renderIngredients(){
 const r=recipes.find(x=>x.id===selected);$("ingredients").innerHTML=r?r.items.map((x,i)=>`<button class="ingredient ${chosen.has(x)?"active":""}" data-item="${x}">${["🍞","🥩","🧀","🥬","🍅","🍄","🍗","🥣"][i%8]} ${x}</button>`).join(""):"";
 document.querySelectorAll(".ingredient").forEach(b=>b.addEventListener("click",()=>{chosen.has(b.dataset.item)?chosen.delete(b.dataset.item):chosen.add(b.dataset.item);renderIngredients();updateButtons()}));
}
function updateButtons(){const r=recipes.find(x=>x.id===selected);$("cookBtn").disabled=!r||r.items.some(x=>!chosen.has(x));$("serveBtn").disabled=true}
$("cookBtn").addEventListener("click",()=>{const r=recipes.find(x=>x.id===selected);if(!r)return;$("hint").textContent="👨‍🍳 عالیه! غذا آماده شد؛ حالا تحویلش بده."; $("serveBtn").disabled=false;$("cookBtn").disabled=true});
$("serveBtn").addEventListener("click",()=>{const r=recipes.find(x=>x.id===selected);if(!r)return;done.add(r.id);coins+=r.reward;score+=100;$("coins").textContent=coins;$("score").textContent=score;$("hint").textContent="🎉 سفارش با موفقیت تحویل شد!";selected=null;chosen.clear();renderOrders();renderIngredients();updateButtons();if(done.size===recipes.length)endGame()});
function endGame(){clearInterval(timer);$("finalText").textContent=`امتیاز تو: ${score} ⭐ | سکه‌ها: ${coins} 🪙`;$("overlay").classList.remove("hidden")}
function start(){coins=0;score=0;time=60;selected=null;chosen.clear();done.clear();$("coins").textContent=0;$("score").textContent=0;$("timer").textContent=60;$("timebar").style.width="100%";$("overlay").classList.add("hidden");$("hint").textContent="اول یک سفارش رو انتخاب کن.";renderOrders();renderIngredients();updateButtons();clearInterval(timer);timer=setInterval(()=>{time--;$("timer").textContent=time;$("timebar").style.width=(time/60*100)+"%";if(time<=0)endGame()},1000)}
$("restartBtn").addEventListener("click",start);start();
