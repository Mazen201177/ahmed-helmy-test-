(function(){
  "use strict";
  var section=document.getElementById("contact");
  if(!section)return;
  var words={
    en:{tag:"<Contact />",all:"<All contacts />",title:"Let’s build something.",lead:"Have an interesting idea, a challenging problem, or an opportunity to collaborate? Scroll and pick how you want to reach me.",scroll:"Scroll",again:"Scroll again · all contacts ↓",pick:"Pick any way to reach me.",allCopy:"Every channel in one place. Tap Contact now to open the app directly.",back:"↑ Back to the animation",now:"Contact now"},
    ar:{tag:"<تواصل />",all:"<كل وسائل التواصل />",title:"لنصنع شيئًا مميزًا.",lead:"هل لديك فكرة مميزة أو مشكلة صعبة أو فرصة للتعاون؟ مرّر واختر الطريقة التي تفضّلها للتواصل معي.",scroll:"مرّر",again:"مرّر مرة أخرى · كل وسائل التواصل ↓",pick:"اختر الطريقة المناسبة للتواصل معي.",allCopy:"كل وسائل التواصل في مكان واحد. اضغط «تواصل الآن» لفتح التطبيق مباشرةً.",back:"↑ العودة إلى الحركة",now:"تواصل الآن"}
  };
  var items=[
    {name:"WhatsApp",text:"wa.me/ahelmyeletr",href:"https://wa.me/ahelmyeletr?s=t",app:"whatsapp://send?phone=201095087290",color:"#25d366",icon:"whatsapp"},
    {name:"Phone",text:"+20 109 508 7290",href:"tel:+201095087290",color:"#38bdf8",icon:"phone"},
    {name:"Email",text:"a.helmyeletr@gmail.com",href:"mailto:a.helmyeletr@gmail.com",color:"#f87171",icon:"email"},
    {name:"Instagram",text:"instagram.com/ahelmyeletr",href:"https://instagram.com/ahelmyeletr",app:"instagram://user?username=ahelmyeletr",color:"#f472b6",icon:"instagram"},
    {name:"Facebook",text:"facebook.com/share/1QkjssUaw2",href:"https://www.facebook.com/share/1QkjssUaw2/",app:"fb://facewebmodal/f?href=https://www.facebook.com/share/1QkjssUaw2/",color:"#4a8cff",icon:"facebook"},
    {name:"GitHub",text:"github.com/AhmedEletr",href:"https://github.com/AhmedEletr",color:"var(--ink)",on:"var(--bg)",icon:"github"},
    {name:"X",text:"x.com/ahelmyeletr",href:"https://x.com/ahelmyeletr",app:"twitter://user?screen_name=ahelmyeletr",color:"var(--ink)",on:"var(--bg)",icon:"x"},
    {name:"YouTube",text:"youtube.com/@ahelmyeletr",href:"https://youtube.com/@ahelmyeletr",color:"#ff4d4d",icon:"youtube"},
    {name:"Reddit",text:"reddit.com/user/ahelmyeletr",href:"https://www.reddit.com/user/ahelmyeletr/",app:"reddit://reddit.com/user/ahelmyeletr",color:"#ff6a33",icon:"reddit"},
    {name:"Devzix Team",text:"devzix.com",href:"https://devzix.com",color:"#c4b5fd",logo:true}
  ];
  var icons={
    whatsapp:'<path d="M12 2.2a9.7 9.7 0 0 0-8.3 14.7L2.4 22l5.3-1.4A9.8 9.8 0 1 0 12 2.2Zm0 17.5a7.8 7.8 0 0 1-4-.9l-.5-.3-3.1.8.8-3-.3-.5A7.8 7.8 0 1 1 12 19.7Z"/><path d="M9 7.7c-.2-.5-.5-.5-.8-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.1 1.1-1.1 2.7s1.1 3.1 1.3 3.3c.2.2 2.1 3.4 5.2 4.6 2.6 1 3.1.8 3.7.7.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.2-.3-.3-.7-.5l-2.1-1c-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2.1-1.9-2.4-.2-.3 0-.5.1-.7l.5-.6c.2-.2.3-.4.4-.6.1-.2 0-.4 0-.6L9 7.7Z"/>',
    phone:'<path d="M6.6 2.8 9.4 2c.7-.2 1.4.2 1.6.9l1 3.4c.2.6 0 1.2-.5 1.5L9.7 9.2a14 14 0 0 0 5.1 5.1l1.4-1.8c.4-.5 1-.7 1.6-.5l3.3 1c.7.2 1.1.9.9 1.6l-.8 2.8c-.2.6-.7 1-1.3 1C10 18 6 14 5.6 5.1c0-.6.4-1.1 1-1.3Z"/>',
    email:'<rect x="2.5" y="4.5" width="19" height="15" rx="2" class="ct-icon-cut"/><path d="m3 6 9 7 9-7" class="ct-icon-cut"/>',
    instagram:'<rect x="3" y="3" width="18" height="18" rx="5" class="ct-icon-cut"/><circle cx="12" cy="12" r="4" class="ct-icon-cut"/><circle cx="17.5" cy="6.5" r="1.1"/>',
    facebook:'<path d="M13.5 22v-8.2h2.8l.4-3.3h-3.2V8.4c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.200 1.500-4.200 4.300v2.500H7.300v3.300h2.800V22z" stroke-width="0"/>',
    github:'<path d="M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 .1 1.8.8 2.3 1a2.6 2.6 0 0 1 .8-1.6c-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1 .8 2v3.1c0 .3.2.6.8.5A11.2 11.2 0 0 0 12 .8Z"/>',
    x:'<path d="M18.9 2h3.4l-7.5 8.6L23.6 22h-6.8l-5.3-7-6.1 7H2l8-9.2L1.4 2h7l4.8 6.4Zm-1.2 18h1.9L7.4 3.9H5.4Z"/>',
    youtube:'<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6Z"/>',
    reddit:'<path d="M12 3a1 1 0 0 0-1 1l-.8 3.2a9.8 9.8 0 0 0-5.8 2.5 1.8 1.8 0 1 0-1 3.3c0 .3-.1.6-.1 1 0 3.5 3.9 6.3 8.7 6.3s8.7-2.8 8.7-6.3c0-.4 0-.7-.1-1a1.8 1.8 0 1 0-1-3.3 9.8 9.8 0 0 0-5.8-2.5l.6-2.5 2.8.6a1.5 1.5 0 1 0 .3-1l-3.7-.8a.5.5 0 0 0-.6.4l-.8 3.2a10 10 0 0 0-2.4 0l.7-2.8A1 1 0 0 0 12 3Z"/><circle cx="9" cy="13" r="1.1"/><circle cx="15" cy="13" r="1.1"/><path d="M9.4 16c1.5 1.2 3.7 1.2 5.2 0" class="ct-icon-cut"/>'
  };
  function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[name]||'')+'</svg>';}
  function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  function addContactAttrs(a,item){a.href=item.href;a.target="_blank";a.rel="noopener";if(item.app)a.setAttribute("data-ct-app",item.app);}
  var panes=document.getElementById("ct-panes"),stack=document.getElementById("ct-stack"),dots=document.getElementById("ct-dots"),stage=document.getElementById("ct-stage"),wrap=document.getElementById("ct-scroll-wrap"),grid=document.getElementById("ct-contact-grid");
  var count=items.length,active=-1,mode="cinematic",raf=0,scrollFrame=0,locked=false,edgeAt=Date.now(),topAt=Date.now(),atEnd=false,atTop=false;
  wrap.style.height=(count*80+100)+"vh";
  items.forEach(function(item,index){
    var pane=el("div","ct-pane");pane.setAttribute("aria-hidden","true");
    var countLine=el("div","ct-count ct-fx ct-f1",String(index+1).padStart(2,"0")+" / "+String(count).padStart(2,"0"));
    var title=el("div","ct-name");title.setAttribute("aria-label",item.name);Array.from(item.name).forEach(function(ch,i){var letter=el("span","",ch===" "?" ":ch);letter.style.setProperty("--ct-i",i);title.appendChild(letter);});
    var link=el("a","ct-link ct-fx ct-f2",item.text);addContactAttrs(link,item);
    var actionWrap=el("div","ct-fx ct-f3"),cta=el("a","ct-cta"),ctaText=el("span","ct-cta-label");addContactAttrs(cta,item);cta.appendChild(ctaText);cta.appendChild(el("span","", "↗"));actionWrap.appendChild(cta);
    pane.appendChild(countLine);pane.appendChild(title);pane.appendChild(link);pane.appendChild(actionWrap);pane.style.setProperty("--ct-pane-color",item.color);pane.style.setProperty("--ct-on",item.on||"#04061a");panes.appendChild(pane);
    var tile=el("div","ct-tile");tile.style.setProperty("--ct-tile-color",item.color);var ico=el("div","ct-icon-float");if(item.logo){var img=el("img");img.src="assets/devzix-logo.png";img.alt="Devzix Team logo";ico.appendChild(img);}else{ico.innerHTML=icon(item.icon);}tile.appendChild(ico);tile.appendChild(el("small","",item.name));stack.appendChild(tile);
    var dot=el("button","ct-dot");dot.type="button";dot.setAttribute("aria-label",item.name);dot.addEventListener("click",function(){var r=wrap.getBoundingClientRect(),top=window.scrollY+r.top,span=wrap.offsetHeight-window.innerHeight;window.scrollTo({top:top+span*(index/(count-1))+2,behavior:reducedMotion()?"instant":"smooth"});});dots.appendChild(dot);
    var card=el("div","ct-card");card.style.setProperty("--ct-color",item.color);card.style.setProperty("--ct-on",item.on||"#04061a");card.style.setProperty("--ct-enter",index%2?"80px":"-80px");
    var bic=el("span","ct-bic");if(item.logo){var bimg=el("img");bimg.src="assets/devzix-logo.png";bimg.alt="Devzix Team logo";bic.appendChild(bimg);}else{bic.innerHTML=icon(item.icon);}
    var meta=el("span","ct-bmeta"),name=el("b","",item.name),url=el("a","",item.text);addContactAttrs(url,item);meta.appendChild(name);meta.appendChild(url);
    var btn=el("a","ct-bbtn"),btnText=el("span","ct-cta-label");addContactAttrs(btn,item);btn.appendChild(btnText);btn.appendChild(document.createTextNode(" ↗"));card.appendChild(bic);card.appendChild(meta);card.appendChild(btn);grid.appendChild(card);
    if("IntersectionObserver" in window){var io=new IntersectionObserver(function(entries){entries.forEach(function(entry){card.classList.toggle("ct-show",entry.isIntersecting);card.setAttribute("aria-hidden",entry.isIntersecting?"false":"true");});},{threshold:.15});io.observe(card);}else{card.classList.add("ct-show");}
    card.addEventListener("pointermove",function(e){attract(btn,e,90,.25,.35);});
    card.addEventListener("pointerleave",function(){btn.style.transform="";});
  });
  var paneList=Array.from(panes.children),tileList=Array.from(stack.children),dotList=Array.from(dots.children);
  function reducedMotion(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;}
  function tr(){var l=window.siteI18n&&window.siteI18n.getLanguage?window.siteI18n.getLanguage():document.documentElement.lang;return words[l==="ar"?"ar":"en"];}
  function localize(){var x=tr();section.querySelector(".ct-tag").textContent=x.tag;section.querySelector(".ct-hero-title").textContent=x.title;section.querySelector(".ct-hero-copy").textContent=x.lead;section.querySelector(".ct-timeline .ct-tag").textContent=x.all;section.querySelector(".ct-timeline-title").textContent=x.pick;section.querySelector(".ct-timeline-copy").textContent=x.allCopy;document.getElementById("ct-back").textContent=x.back;section.querySelectorAll(".ct-cta-label").forEach(function(n){n.textContent=x.now;});updateHint();}
  function updateHint(){if(active<0)return;var t=tr();document.getElementById("ct-hint").textContent=active===count-1?t.again:t.scroll;}
  function setIndex(i){i=Math.max(0,Math.min(count-1,i));if(i===active)return;active=i;stage.style.setProperty("--ct-color",items[i].color);paneList.forEach(function(p,j){var on=j===i;p.classList.toggle("ct-active",on);p.setAttribute("aria-hidden",on?"false":"true");p.querySelectorAll("a").forEach(function(a){a.tabIndex=on?0:-1;});});dotList.forEach(function(d,j){d.classList.toggle("ct-active",j===i);d.setAttribute("aria-current",j===i?"step":"false");});tileList.forEach(function(t,j){var offset=j-i,abs=Math.abs(offset),scale=window.innerWidth<820?.62:1;t.classList.toggle("ct-current",abs===0);t.style.transform="translate3d("+(offset*74*scale)+"px,"+(offset*-18*scale)+"px,"+(-abs*150)+"px) rotateY("+(-offset*15)+"deg) rotateZ("+(offset*3)+"deg)";t.style.opacity=String(Math.max(0,1-abs*.28));t.style.filter="blur("+(abs*1.6)+"px)";t.style.zIndex=String(20-abs);t.style.pointerEvents=abs?"none":"auto";});updateHint();}
  function updateStage(){raf=0;if(mode!=="cinematic")return;var span=Math.max(1,wrap.offsetHeight-window.innerHeight),r=wrap.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/span)),i=Math.round(p*(count-1));setIndex(i);}
  function queueStage(){if(!raf)raf=requestAnimationFrame(updateStage);}
  function updateTimelineProgress(){var r=grid.getBoundingClientRect(),p=(window.innerHeight*.6-r.top)/Math.max(1,r.height);grid.style.setProperty("--ct-progress",Math.max(0,Math.min(1,p))*100+"%");}
  function updateEdges(){if(mode==="cinematic"){var end=wrap.getBoundingClientRect().bottom<=window.innerHeight+4;if(end&&!atEnd)edgeAt=Date.now();atEnd=end;}else{var top=window.scrollY<=section.offsetTop+2;if(top&&!atTop)topAt=Date.now();atTop=top;}}
  function onScroll(){if(mode==="cinematic")queueStage();updateTimelineProgress();updateEdges();}
  function attract(button,e,range,xscale,yscale){var r=button.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);button.style.transform=Math.hypot(dx,dy)<range?"translate("+(dx*xscale)+"px,"+(dy*yscale)+"px) scale(1.04)":"";}
  stage.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var x=e.clientX/window.innerWidth-.5,y=e.clientY/window.innerHeight-.5;stack.style.setProperty("--ct-tx",x*2);stack.style.setProperty("--ct-ty",y*2);var button=paneList[active].querySelector(".ct-cta");attract(button,e,110,.3,.4);});
  stage.addEventListener("pointerleave",function(){stack.style.setProperty("--ct-tx",0);stack.style.setProperty("--ct-ty",0);var button=paneList[active].querySelector(".ct-cta");if(button)button.style.transform="";});
  function swap(to){if(locked||mode===to)return;locked=true;document.body.classList.add("ct-fade");setTimeout(function(){var sectionTop=window.scrollY+section.getBoundingClientRect().top;mode=to;document.body.classList.toggle("ct-mode-timeline",to==="timeline");if(to==="timeline"){window.scrollTo({top:sectionTop,behavior:"instant"});atTop=false;topAt=Date.now();}else{active=-1;var r=wrap.getBoundingClientRect();window.scrollTo({top:window.scrollY+r.top+wrap.offsetHeight-window.innerHeight,behavior:"instant"});edgeAt=Date.now();atEnd=false;queueStage();}updateTimelineProgress();requestAnimationFrame(function(){document.body.classList.remove("ct-fade");});setTimeout(function(){locked=false;},800);},350);}
  function intent(dir){if(locked)return;if(mode==="cinematic"){if(dir>0&&wrap.getBoundingClientRect().bottom<=window.innerHeight+4&&Date.now()-edgeAt>600)swap("timeline");}else if(dir<0&&window.scrollY<=section.offsetTop+2&&Date.now()-topAt>600)swap("cinematic");}
  function setTop(){var n=document.querySelector(".ahnav"),b=n?n.getBoundingClientRect().bottom:0;section.style.setProperty("--ct-top",Math.max(0,Math.round(b+8))+"px");}
  setTop();
  window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",function(){setTop();active=-1;queueStage();updateTimelineProgress();});
  window.addEventListener("wheel",function(e){intent(e.deltaY>0?1:-1);},{passive:true});
  var touchY=0;window.addEventListener("touchstart",function(e){if(e.touches.length)touchY=e.touches[0].clientY;},{passive:true});window.addEventListener("touchmove",function(e){if(!e.touches.length)return;var d=touchY-e.touches[0].clientY;if(Math.abs(d)>14)intent(d>0?1:-1);},{passive:true});
  window.addEventListener("keydown",function(e){if(["ArrowDown","PageDown"," ","End"].indexOf(e.key)>=0)intent(1);if(["ArrowUp","PageUp","Home"].indexOf(e.key)>=0)intent(-1);});
  document.getElementById("ct-back").addEventListener("click",function(){swap("cinematic");});
  function handleAppLinks(){var mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);section.querySelectorAll("a[data-ct-app]").forEach(function(a){a.addEventListener("click",function(e){if(!mobile)return;e.preventDefault();var normal=a.href,scheme=a.getAttribute("data-ct-app"),fallback=null;try{fallback=window.open("about:blank","_blank");if(fallback)fallback.opener=null;}catch(err){}try{window.location.href=scheme;}catch(err){}window.setTimeout(function(){if(document.visibilityState==="visible"){if(fallback&&!fallback.closed)fallback.location.href=normal;else window.open(normal,"_blank","noopener");}else if(fallback&&!fallback.closed){fallback.close();}},1200);});});}
  window.addEventListener("site-language-change",localize);
  handleAppLinks();localize();section.classList.add("ct-ready");setIndex(0);onScroll();
})();
