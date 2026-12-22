(()=>{"use strict";
const config=window.WHY_NOT_BAR_CONFIG||{};
const menuButton=document.querySelector(".menu");
const navigation=document.querySelector("header nav");
const slides=Array.from(document.querySelectorAll(".hero-slide"));
const year=document.getElementById("year");
const setMenu=open=>{if(!menuButton||!navigation)return;navigation.classList.toggle("open",open);menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close menu":"Open menu")};
if(menuButton&&navigation){
 menuButton.addEventListener("click",()=>setMenu(!navigation.classList.contains("open")));
 navigation.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener("click",()=>setMenu(false)));
 document.addEventListener("keydown",event=>{if(event.key==="Escape")setMenu(false)});
 document.addEventListener("click",event=>{if(!navigation.contains(event.target)&&!menuButton.contains(event.target))setMenu(false)});
}
const phone=String(config.whatsappNumber||"").replace(/\D/g,"");
const whatsappUrl=phone?"https://wa.me/"+phone+"?text="+encodeURIComponent(config.whatsappMessage||"Hi Why Not Bar!"):"";
document.querySelectorAll("[data-whatsapp]").forEach(link=>{
 if(whatsappUrl){link.href=whatsappUrl;link.target="_blank";link.rel="noopener noreferrer";link.removeAttribute("aria-disabled")}
 else{link.removeAttribute("href");link.setAttribute("aria-disabled","true");link.title="WhatsApp contact will be added soon"}
});
if(config.instagramUrl)document.querySelectorAll('a[aria-label="Instagram"]').forEach(link=>link.href=config.instagramUrl);
if(config.facebookUrl)document.querySelectorAll('a[aria-label="Facebook"]').forEach(link=>link.href=config.facebookUrl);
if(year)year.textContent=String(new Date().getFullYear());
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile=window.matchMedia("(max-width:700px)");
let active=0,rotation=null,sequence=0;
const loadSlide=index=>new Promise(resolve=>{
 const slide=slides[index];if(!slide||slide.dataset.loaded==="yes"||slide.dataset.loaded==="error"){resolve();return}
 const raw=(slide.dataset.image||"").replace(/&amp;/g,"&");
 const url=raw.replace(/([?&])w=\d+/,"$1w="+(mobile.matches?900:1500)).replace(/([?&])q=\d+/,"$1q=64");
 const image=new Image();image.decoding="async";
 image.onload=()=>{slide.style.backgroundImage=(mobile.matches?"linear-gradient(0deg,#062945e8 0%,#06294568 55%,#06294520 100%),":"linear-gradient(90deg,#fff1dfb8 0%,#fff1df70 42%,transparent 75%),")+"url('"+url+"')";slide.dataset.loaded="yes";resolve()};
 image.onerror=()=>{slide.style.backgroundImage="linear-gradient(135deg,#6d8990,#d4bda0)";slide.dataset.loaded="error";resolve()};
 image.src=url;
});
const displayNext=async()=>{
 if(document.hidden||slides.length<2)return;
 const next=(active+1)%slides.length,token=++sequence;
 await loadSlide(next);if(token!==sequence)return;
 slides[active].classList.remove("is-active");active=next;slides[active].classList.add("is-active");
 loadSlide((active+1)%slides.length);
};
const startRotation=()=>{if(reduced||slides.length<2||rotation||document.hidden)return;rotation=window.setInterval(displayNext,4200)};
const stopRotation=()=>{if(rotation){clearInterval(rotation);rotation=null}sequence++};
if(slides.length){
 loadSlide(0).then(()=>{slides[0].classList.add("is-active");loadSlide(1%slides.length);startRotation()});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)stopRotation();else startRotation()});
}
const gallery=document.querySelector(".gallery-grid");
const galleryItems=Array.isArray(config.galleryImages)?config.galleryImages:[];
if(gallery){
 gallery.replaceChildren();
 galleryItems.filter(item=>item&&item.src).forEach((item,index)=>{
  const figure=document.createElement("figure");
  figure.className="gallery-card"+(item.featured||index===0?" gallery-feature":"");
  const image=document.createElement("img");
  image.loading="lazy";image.decoding="async";image.src=item.src;image.alt=item.alt||"Why Not Bar gallery photo";
  image.addEventListener("error",()=>{figure.classList.add("image-unavailable");image.removeAttribute("src")},{once:true});
  const caption=document.createElement("figcaption");caption.textContent=item.caption||"Why Not Bar";
  figure.append(image,caption);gallery.append(figure);
 });
}
document.querySelectorAll(".gallery-card img,.menu-card img,.polaroid img").forEach(image=>{
 image.addEventListener("error",()=>image.closest("figure,article,.polaroid")?.classList.add("image-unavailable"),{once:true});
});
})();