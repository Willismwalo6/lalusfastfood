const list=$("#dishes"), tabs=$("#tabs"), search=$("#search");
let active="all";
tabs.innerHTML=[{id:"all",name:"All"},...MENU].map(c=>`<button data-cat="${c.id}">${c.name}</button>`).join("");
const row=i=>`<li class="dish${i.img?" has-img":""}">${i.img?`<img src="img/${i.img}-s.webp" alt="${label(i)}${i.sim?" (serving suggestion)":""}" loading="lazy" width="96" height="96">`:""}
<div><h3>${i.name}</h3>${i.cat==="weekend"?'<span class="tag">Weekends only</span>':i.cat==="preorder"?'<span class="tag sage">Order 2–3 hrs ahead</span>':""}<p class="price">${ksh(i.price)}</p></div>
<button class="add" data-add="${i.id}" aria-label="Add ${label(i)} to order">Add</button></li>`;
function draw(){
  const q=search.value.trim().toLowerCase();
  const html=MENU.filter(c=>q||active==="all"||c.id===active).map(c=>{
    const items=c.items.filter(i=>label(i).toLowerCase().includes(q));
    return items.length?`<section class="cat" id="${c.id}"><h2>${c.name}</h2>${c.note?`<p class="notice">${c.note}</p>`:""}<ul>${items.map(row).join("")}</ul></section>`:"";
  }).join("");
  list.innerHTML=html||`<p class="empty">No dishes match “<span></span>”.</p>`;
  if(!html)$(".empty span",list).textContent=search.value;
  $$("button",tabs).forEach(b=>b.setAttribute("aria-pressed",!q&&b.dataset.cat===active));
}
function pick(id){active=MENU.some(c=>c.id===id)?id:"all";search.value="";draw();
  const b=$(`[data-cat="${active}"]`,tabs);tabs.scrollTo({left:b.offsetLeft-tabs.offsetLeft-16,behavior:"smooth"})}
tabs.addEventListener("click",e=>{const b=e.target.closest("button");if(b){history.replaceState(null,"","#"+b.dataset.cat);pick(b.dataset.cat)}});
search.addEventListener("input",draw);
addEventListener("hashchange",()=>pick(location.hash.slice(1)));
pick(location.hash.slice(1));
