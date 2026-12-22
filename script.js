(()=>{"use strict";
const config=window.WHY_NOT_BAR_CONFIG||{};
const menuButton=document.querySelector(".menu");
const navigation=document.querySelector("header nav");
const slides=[...document.querySelectorAll(".hero-slide")];
const year=document.getElementById("year");
const setMenu=open=>{
 if(!menuButton||!navigation)return;
 navigation.classList.toggle("open",open);
 menuButton.setAttribute("aria-expanded",String(open));
 menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");
};
if(menuButton&&navigation){
 menuButton.addEventListener("click",()=>setMenu(!navigation.classList.contains("open")));
 navigation.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",()=>setMenu(false)));
 document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
 document.addEventListener("click",e=>{if(!navigation.contains(e.target)&&!menuButton.contains(e.target))setMenu(false)});
}
const phone=String(config.whatsappNumber||"").replace(/\D/g,"");
const wa=phone?"https://wa.me/"+phone+"?text="+encodeURIComponent(config.whatsappMessage||"Hi Why Not Bar!"):"";
document.querySelectorAll("[data-whatsapp]").forEach(a=>{
 if(wa){a.href=wa;a.target="_blank";a.rel="noopener noreferrer"}
 else{a.removeAttribute("href");a.setAttribute("aria-disabled","true");a.title="WhatsApp contact will be added soon"}
});
if(config.instagramUrl)document.querySelectorAll('a[aria-label="Instagram"]').forEach(a=>a.href=config.instagramUrl);
if(config.facebookUrl)document.querySelectorAll('a[aria-label="Facebook"]').forEach(a=>a.href=config.facebookUrl);
if(year)year.textContent=String(new Date().getFullYear());
if(slides.length){
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const mobile=window.matchMedia("(max-width:700px)");
 let active=0,timer=0;
 const load=i=>new Promise(resolve=>{
  const el=slides[i];if(el.dataset.loaded==="yes"){resolve();return}
  const raw=(el.dataset.image||"").replaceAll("&amp;","&");
  const url=raw.replace(/([?&])w=\d+/,"$1w="+(mobile.matches?900:1500)).replace(/([?&])q=\d+/,"$1q=65");
  const img=new Image();img.decoding="async";
  img.onload=()=>{el.style.backgroundImage=(mobile.matches?"linear-gradient(0deg,#062945e8 0%,#06294568 55%,#06294520 100%),":"linear-gradient(90deg,#fff1dfb8 0%,#fff1df70 42%,transparent 75%),")+"url('"+url+"')";el.dataset.loaded="yes";resolve()};
  img.onerror=()=>{el.style.backgroundImage="linear-gradient(135deg,#6d8990,#d4bda0)";el.dataset.loaded="error";resolve()};
  img.src=url;
 });
 const show=async i=>{await load(i);slides[active].classList.remove("is-active");active=i;slides[active].classList.add("is-active");load((active+1)%slides.length)};
 const start=async()=>{await load(0);slides[0].classList.add("is-active");load(1%slides.length);if(reduce||slides.length<2)return;timer=window.setInterval(()=>{if(!document.hidden)show((active+1)%slides.length)},4800)};
 start();
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&timer){clearInterval(timer);timer=0}else if(!document.hidden&&!reduce&&slides.length>1&&!timer)timer=setInterval(()=>show((active+1)%slides.length),4800)});
}
document.querySelectorAll(".gallery-card img,.menu-card img,.polaroid img").forEach(img=>{
 img.addEventListener("error",()=>{img.closest("figure,article,.polaroid")?.classList.add("image-unavailable")},{once:true});
});
})();