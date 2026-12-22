(()=>{"use strict";
const config=window.WHY_NOT_BAR_CONFIG||{};
const menuButton=document.querySelector(".menu");
const navigation=document.querySelector("header nav");
const heroSlides=Array.from(document.querySelectorAll(".hero-slide"));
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
  document.addEventListener("keydown",event=>{if(event.key==="Escape"){navigation.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open menu");}});
  document.addEventListener("click",event=>{
    if(!navigation.contains(event.target)&&!menuButton.contains(event.target)){
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-label","Open menu");
    }
  });
}

if(heroSlides.length){
  const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile=window.matchMedia("(max-width: 700px)").matches;
  const width=mobile?900:1600;
  const duration=6500;
  let activeIndex=0;
  let timer=null;
  const loadSlide=index=>{
    const slide=heroSlides[index];
    if(slide.dataset.loaded==="true")return Promise.resolve();
    const source=slide.dataset.image.replace("w=1100","w="+width).replace("q=68","q=68").replaceAll("&amp;","&");
    return new Promise(resolve=>{
      const img=new Image();
      img.decoding="async";
      img.onload=()=>{
        slide.style.backgroundImage=(mobile
          ?"linear-gradient(0deg,#062945e8 0%,#06294575 48%,#fff4e622 100%),"
          :"linear-gradient(90deg,#fff1dfb8 0%,#fff1df70 42%,transparent 72%),")+ "url('"+source+"')";
        slide.dataset.loaded="true";
        resolve();
      };
      img.onerror=()=>{slide.style.backgroundImage=mobile?"linear-gradient(0deg,#062945e8,#06294555),linear-gradient(135deg,#7b9ca3,#e8c7a4)":"linear-gradient(90deg,#fff1dfb8,#fff1df35),linear-gradient(135deg,#7b9ca3,#e8c7a4)";slide.dataset.loaded="true";resolve();};
      img.src=source;
    });
  };
  const start=async()=>{
    await loadSlide(0);
    heroSlides[0].classList.add("is-active");
    if(reduceMotion||heroSlides.length<2)return;
    timer=window.setInterval(async()=>{
      if(document.hidden)return;
      const next=(activeIndex+1)%heroSlides.length;
      await loadSlide(next);
      if(heroSlides[next].dataset.loaded==="error")return;
      heroSlides[activeIndex].classList.remove("is-active");
      activeIndex=next;
      heroSlides[activeIndex].classList.add("is-active");
      loadSlide((activeIndex+1)%heroSlides.length);
    },duration);
  };
  start();
}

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