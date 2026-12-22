(()=>{"use strict";
const config=window.WHY_NOT_BAR_CONFIG||{};
const menuButton=document.querySelector(".menu");
const navigation=document.querySelector("header nav");
const heroSlides=Array.from(document.querySelectorAll(".hero-slide"));
const gallery=document.querySelector(".gallery-grid");
const year=document.getElementById("year");

if(menuButton&&navigation){
  menuButton.addEventListener("click",()=>{
    const isOpen=navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(isOpen));
    menuButton.setAttribute("aria-label",isOpen?"Close menu":"Open menu");
  });
  navigation.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener("click",()=>{
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-label","Open menu");
    });
  });
  document.addEventListener("click",event=>{
    if(!navigation.contains(event.target)&&!menuButton.contains(event.target)){
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-label","Open menu");
    }
  });
}

if(heroSlides.length>1&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  let activeIndex=0;
  window.setInterval(()=>{
    if(document.hidden)return;
    heroSlides[activeIndex].classList.remove("is-active");
    activeIndex=(activeIndex+1)%heroSlides.length;
    heroSlides[activeIndex].classList.add("is-active");
  },7500);
}

const moveGallery=direction=>{
  if(!gallery)return;
  gallery.scrollBy({left:direction*gallery.clientWidth*.72,behavior:"smooth"});
};
document.querySelector(".gallery-prev")?.addEventListener("click",()=>moveGallery(-1));
document.querySelector(".gallery-next")?.addEventListener("click",()=>moveGallery(1));

const phone=String(config.whatsappNumber||"").replace(/\D/g,"");
const whatsappUrl=phone
  ?"https://wa.me/"+phone+"?text="+encodeURIComponent(config.whatsappMessage||"Hi Why Not Bar!")
  :"";
document.querySelectorAll("[data-whatsapp]").forEach(link=>{
  if(whatsappUrl){link.href=whatsappUrl;link.target="_blank";link.rel="noopener"}
  else{
    link.href="#";
    link.addEventListener("click",event=>{
      event.preventDefault();
      window.alert("WhatsApp contact is not configured yet. Please add the number in site-config.js.");
    });
  }
});
if(config.instagramUrl){
  document.querySelectorAll('a[aria-label="Instagram"]').forEach(link=>link.href=config.instagramUrl);
}
if(year)year.textContent=String(new Date().getFullYear());
})();