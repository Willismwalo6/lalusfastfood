const shots=$$(".shot"),box=$("#lightbox");let cur=0;
const visible=()=>shots.filter(s=>!s.hidden);
function show(i){const v=visible();cur=(i+v.length)%v.length;const s=v[cur],im=$("img",box);im.src=s.dataset.full;im.alt=$("p",box).textContent=$("img",s).alt}
shots.forEach(s=>s.onclick=()=>{show(visible().indexOf(s));box.showModal()});
$$("[data-step]",box).forEach(b=>b.onclick=()=>show(cur+ +b.dataset.step));
box.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(cur+1);if(e.key==="ArrowLeft")show(cur-1)});
const filter=f=>{shots.forEach(s=>s.hidden=f!=="all"&&s.dataset.g!==f);$$("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f))};
$$("[data-f]").forEach(b=>b.onclick=()=>filter(b.dataset.f));filter("all");
