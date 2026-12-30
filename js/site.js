const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const ksh=n=>"KSh "+n.toLocaleString("en-KE");
const ITEMS=Object.fromEntries(MENU.flatMap(c=>c.items).map(i=>[i.id,i]));
const label=i=>i.cat==="sizzlers"?i.name+" Sizzler":i.cat==="milkshakes"?i.name+" Milkshake":i.name;
const NAV=[["index.html","Home"],["story.html","Our Story"],["menu.html","Menu"],["gallery.html","Gallery"],["contact.html","Contact"]];
const page=location.pathname.split("/").pop()||"index.html";
const here=h=>h.replace(".html","")===page.replace(".html","")||(h==="index.html"&&page==="")?' aria-current="page"':"";
const links=()=>NAV.map(([h,t])=>`<a href="${h}"${here(h)}>${t}</a>`).join("");
const wa=t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;

$("#header").innerHTML=`<div class="strip">Open daily 8 AM – 10 PM &nbsp;·&nbsp; Order on WhatsApp <a href="tel:+${WHATSAPP}">0713 060 300</a></div>
<header class="nav"><a class="logo" href="index.html">Lalu’s<small>Fast Foods · Kisumu</small></a>
<nav>${links()}</nav><div class="nav-actions"><button class="btn small" data-open-cart>Order Online <b data-count>0</b></button>
<button class="burger" aria-label="Open menu" id="burger"><i></i><i></i></button></div></header>
<dialog class="drawer left" id="mnav"><button class="x" data-close aria-label="Close">×</button><p class="logo">Lalu’s</p><nav>${links()}</nav></dialog>`;

$("#footer").innerHTML=`<footer><div class="wrap fgrid">
<div><p class="logo">Lalu’s<small>Fast Foods · Kisumu</small></p><p>Indian vegetarian cooking in Kisumu, open daily from 8 AM to 10 PM.</p></div>
<div><h4>Explore</h4>${links()}</div>
<div class="cats"><h4>Menu</h4>${MENU.map(c=>`<a href="menu.html#${c.id}">${c.name}</a>`).join("")}</div>
<div><h4>Contact</h4><a href="tel:+${WHATSAPP}">0713 060 300</a><a href="${wa("Hello Lalu's, I have an enquiry.")}" target="_blank" rel="noopener">WhatsApp us</a><a href="contact.html">Kisumu, Kenya</a></div></div>
<div class="wrap legal"><span>© ${new Date().getFullYear()} Lalu’s Fast Foods</span><span><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a><a href="cookies.html">Cookies Policy</a></span></div></footer>`;

/* ---------- cart ---------- */
let cart={};
try{const s=JSON.parse(localStorage.getItem("lalus-cart"))||{};for(const k in s)if(ITEMS[k]&&s[k]>0)cart[k]=Math.min(50,Math.floor(s[k]))}catch(e){}

document.body.insertAdjacentHTML("beforeend",`<dialog class="drawer right" id="cart" aria-label="Your order"><button class="x" data-close aria-label="Close">×</button>
<h3>Your order</h3><div id="lines"></div>
<form id="checkout" novalidate>
<div class="total"><span>Subtotal</span><strong id="subtotal"></strong></div>
<p class="note" id="rules"></p>
<label>Your name<input name="name" autocomplete="name"></label>
<label>Phone number<input name="phone" type="tel" autocomplete="tel" placeholder="07XX XXX XXX"></label>
<fieldset><label class="radio"><input type="radio" name="mode" value="Collection" checked> Collection</label><label class="radio"><input type="radio" name="mode" value="Delivery"> Delivery</label></fieldset>
<label id="addr" hidden>Delivery address<textarea name="address" rows="2"></textarea></label>
<label>When do you need it?<input name="when" type="datetime-local"></label>
<label>Special instructions (optional)<textarea name="notes" rows="2"></textarea></label>
<p class="error" role="alert" id="err"></p>
<button class="btn full">Place Order via WhatsApp</button>
<p class="note">Delivery charges and availability are confirmed by the restaurant on WhatsApp.</p></form></dialog>
<div class="toast" role="status" id="toast"></div>`);

const form=$("#checkout");
function setQty(id,q){
  if(q<=0)delete cart[id]; else cart[id]=Math.min(50,q);
  try{localStorage.setItem("lalus-cart",JSON.stringify(cart))}catch(e){}
  renderCart();
}
const has=cat=>Object.keys(cart).some(id=>ITEMS[id].cat===cat);
const subtotal=()=>Object.entries(cart).reduce((t,[id,q])=>t+ITEMS[id].price*q,0);
function renderCart(){
  const e=Object.entries(cart);
  $$("[data-count]").forEach(b=>b.textContent=e.reduce((t,[,q])=>t+q,0));
  $("#lines").innerHTML=e.length?e.map(([id,q])=>{const i=ITEMS[id];return `<div class="line"><div><b>${label(i)}</b><small>${ksh(i.price)} each${i.cat==="weekend"?" · Weekends only":i.cat==="preorder"?" · Pre-order":""}</small></div>
  <div class="qty"><button type="button" data-q="${id}" data-d="-1" aria-label="Decrease ${label(i)}">−</button><span>${q}</span><button type="button" data-q="${id}" data-d="1" aria-label="Increase ${label(i)}">+</button></div>
  <strong>${ksh(i.price*q)}</strong><button type="button" class="remove" data-q="${id}" data-d="0">Remove</button></div>`}).join(""):`<p class="empty">Your order is empty. <a href="menu.html">Browse the menu</a>.</p>`;
  form.hidden=!e.length;
  $("#subtotal").textContent=ksh(subtotal());
  $("#rules").textContent=[has("weekend")&&"Your order has weekend-only dishes: choose a Saturday or Sunday.",has("preorder")&&"Your order has pre-order dishes: choose a time at least 2 hours from now."].filter(Boolean).join(" ");
}
/* Times are read as Kisumu time (UTC+3), whatever the visitor's device is set to */
function checkWhen(v,minHours){
  if(!v)return "Choose the date and time.";
  const t=Date.parse(v+":00+03:00"), hm=v.slice(11,16);
  if(t<Date.now()+minHours*36e5-6e4)return minHours?"Pre-order dishes need at least 2 hours' notice.":"Choose a time in the future.";
  if(hm<"08:00"||hm>"22:00")return "We are open 8 AM to 10 PM.";
  return "";
}
const validPhone=p=>/^(\+?254|0)[17]\d{8}$/.test(p.replace(/[\s-]/g,""));
function orderMessage(d){
  return ["*New order: Lalu's Fast Foods*","",`Name: ${d.name}`,`Phone: ${d.phone}`,"",
  ...Object.entries(cart).map(([id,q])=>{const i=ITEMS[id];return `• ${q} × ${label(i)} @ ${ksh(i.price)} = ${ksh(i.price*q)}`}),
  "",`*Subtotal: ${ksh(subtotal())}*`,`Preference: ${d.mode}`,d.mode==="Delivery"&&`Address: ${d.address}`,
  `Needed: ${d.when.replace("T"," ")}`,d.notes&&`Instructions: ${d.notes}`].filter(x=>x!==false&&x!=="").join("\n").replace(/\n(Name|•|\*Sub)/,"\n\n$1");
}
form.addEventListener("change",()=>$("#addr").hidden=form.elements.mode.value!=="Delivery");
form.addEventListener("submit",ev=>{
  ev.preventDefault();
  const d=Object.fromEntries(new FormData(form));for(const k in d)d[k]=d[k].trim();
  let err=!d.name?"Enter your name.":!validPhone(d.phone)?"Enter a valid Kenyan phone number.":d.mode==="Delivery"&&!d.address?"Enter the delivery address.":checkWhen(d.when,has("preorder")?2:0);
  if(!err&&has("weekend")&&![0,6].includes(new Date(d.when.slice(0,10)+"T12:00Z").getUTCDay()))err="Weekend specials are only available on Saturday or Sunday.";
  $("#err").textContent=err;
  if(!err)location.href=wa(orderMessage(d));
});

/* ---------- global interactions ---------- */
let toastT;
document.addEventListener("click",ev=>{
  const t=ev.target;
  if(t.closest("[data-open-cart]")){ev.preventDefault();$("#cart").showModal()}
  if(t.closest("#burger"))$("#mnav").showModal();
  if(t.closest("[data-close]")||t.matches("dialog"))t.closest("dialog").close();
  const a=t.closest("[data-add]");
  if(a){const i=ITEMS[a.dataset.add];setQty(i.id,(cart[i.id]||0)+1);
    const n=$("#toast");n.textContent=label(i)+" added to your order";n.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>n.classList.remove("show"),1800)}
  const q=t.closest("[data-q]");
  if(q)setQty(q.dataset.q,+q.dataset.d?(cart[q.dataset.q]||0)+ +q.dataset.d:0);
});
/* simple WhatsApp enquiry forms (reservations / questions) */
$$("form[data-enquiry]").forEach(f=>f.addEventListener("submit",ev=>{
  ev.preventDefault();
  const d=Object.fromEntries(new FormData(f));for(const k in d)d[k]=d[k].trim();
  let err=!d.name?"Enter your name.":!validPhone(d.phone||"")?"Enter a valid Kenyan phone number.":"";
  if(!err&&"when" in d)err=checkWhen(d.when,0);
  if(!err&&"guests" in d&&!(+d.guests>0))err="Enter the number of guests.";
  if(!err&&"message" in d&&!d.message)err="Write your message.";
  $(".error",f).textContent=err;
  if(!err)location.href=wa([`*${f.dataset.enquiry}*`,...Object.entries(d).filter(([,v])=>v).map(([k,v])=>`${k[0].toUpperCase()+k.slice(1)}: ${v.replace("T"," ")}`)].join("\n"));
}));

$$("[data-list]").forEach(u=>u.innerHTML=MENU.find(c=>c.id===u.dataset.list).items.map(i=>`<li><span>${i.name}</span><span>${i.price}</span></li>`).join(""));
const CATS=Object.fromEntries(MENU.map(c=>[c.id,c.name]));
const card=i=>`<article class="card reveal">${i.img?`<div class="ph"><img src="img/${i.img}-s.webp" alt="${label(i)}" loading="lazy"></div>`:`<div class="ph type">${label(i)}</div>`}<h3>${label(i)}</h3><div class="row"><span><span class="eyebrow">${CATS[i.cat]}</span><b class="price">${ksh(i.price)}</b></span><button class="add" data-add="${i.id}">Add</button></div></article>`;
$$("[data-cards]").forEach(e=>e.innerHTML=e.dataset.cards.split(" ").map(k=>card(ITEMS[k])).join(""));
if($(".hero"))document.body.classList.add("has-hero");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
const reveal=(r=document)=>$$(".reveal",r).forEach(e=>io.observe(e));
reveal();renderCart();

/* hero slideshow */
const slides=$$(".slide");
if(slides.length){const dots=$$(".dots button");let n=0,timer;
  const go=i=>{n=i;slides.forEach((s,k)=>s.classList.toggle("on",k===n));dots.forEach((d,k)=>d.setAttribute("aria-current",k===n));slides[n].loading="eager";$(".frame").style.setProperty("--bg",`url("${slides[n].src}")`)};
  const play=()=>{clearInterval(timer);if(!matchMedia("(prefers-reduced-motion:reduce)").matches)timer=setInterval(()=>go((n+1)%slides.length),5000)};
  dots.forEach((d,k)=>d.onclick=()=>{go(k);play()});go(0);play();}
