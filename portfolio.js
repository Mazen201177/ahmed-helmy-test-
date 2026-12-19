document.body.classList.add("js-motion");
const sections = document.querySelectorAll(".sec:not(#home)");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}});},{threshold:.08});
  sections.forEach(function(section){revealObserver.observe(section);});
} else { sections.forEach(function(section){section.classList.add("is-visible");}); }
const i18n = window.siteI18n;
const projects = [
  {name:"PharmaGo",summary:"Digital pharmaceutical and logistics smart delivery platform.",tech:["React","Node.js","Database"],problem:"Healthcare product access and delivery require a clear digital flow connecting ordering and logistics.",solution:"A digital pharmaceutical and smart-delivery platform, as described in the portfolio brief.",contribution:"The supplied portfolio associates this project with React, Node.js, and database work. A repository-level contribution breakdown has not been provided."},
  {name:"MindVerse AI",summary:"Multimodal intelligent automation and AI ecosystem.",tech:["Python","AI","Next.js"],problem:"People need useful ways to bring AI capabilities and automation together in one experience.",solution:"A multimodal AI and automation ecosystem, based on the supplied project summary.",contribution:"The supplied portfolio associates this project with Python, AI, and Next.js. Specific model integrations and implementation details were not supplied."},
  {name:"MindChat APP",summary:"Real-time AI chat client with dynamic context memory.",tech:["React","AI APIs","Node.js"],problem:"A chat experience needs to keep relevant context available as a conversation develops.",solution:"A real-time AI chat client with dynamic context memory, as described in the portfolio brief.",contribution:"The supplied portfolio associates this project with React, AI APIs, and Node.js. No repository or verified feature breakdown was supplied."},
  {name:"MindGrid",summary:"AI-powered EdTech platform focused on personalized learning.",tech:["Full-Stack","Machine Learning"],problem:"Learning experiences can benefit from adapting content to individual needs.",solution:"An AI-powered EdTech platform focused on personalized learning, based on the supplied project summary.",contribution:"The supplied portfolio describes full-stack and machine-learning work. A more specific implementation breakdown was not provided."},
  {name:"MindCraft",summary:"Creative productivity suite powered by Generative AI.",tech:["Python","Web UI"],problem:"Creative work can involve repetitive steps that benefit from intelligent assistance.",solution:"A creative productivity suite powered by generative AI, as described in the portfolio brief.",contribution:"The supplied portfolio associates this project with Python and a web UI. No repository or verified feature breakdown was supplied."}
];
const projectGrid=document.getElementById("pg");
const dialog=document.createElement("dialog");dialog.className="project-dialog";dialog.setAttribute("aria-labelledby","project-dialog-title");
dialog.innerHTML='<div class="dialog-head"><code>project_brief.md</code><button class="dialog-language" type="button" aria-pressed="false"></button><button class="dialog-close" type="button">×</button></div><div class="dialog-content"></div>';
document.body.appendChild(dialog);
const dialogContent=dialog.querySelector(".dialog-content");let selectedProject=-1;
function escapeHTML(value){return String(value).replace(/[&<>"']/g,function(ch){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]})}
function renderProjects(){
  projectGrid.innerHTML=projects.map(function(project,index){return '<article class="card pj"><button class="pj-open" type="button" data-project="'+index+'" aria-haspopup="dialog" aria-label="'+escapeHTML(i18n.t("Open project brief for")+" "+project.name)+'"><div class="num">0'+(index+1)+'</div><h3>'+escapeHTML(project.name)+'</h3><p>'+escapeHTML(i18n.t(project.summary))+'</p><small>'+project.tech.map(escapeHTML).join(' · ')+'</small><span class="pj-action"><span>'+escapeHTML(i18n.t("OPEN PROJECT BRIEF"))+'</span><span aria-hidden="true">↗</span></span></button></article>'}).join("");
}
function renderDialog(){
  if(selectedProject<0)return;const project=projects[selectedProject];dialog.dir=i18n.getLanguage()==="ar"?"rtl":"ltr";
  dialog.querySelector(".dialog-close").setAttribute("aria-label",i18n.t("Close project details"));
  dialogContent.innerHTML='<span class="section-index">'+escapeHTML(i18n.t("PROJECT /"))+" "+escapeHTML(project.tech[0])+'</span><h2 id="project-dialog-title">'+escapeHTML(project.name)+'</h2><p class="dialog-overview">'+escapeHTML(i18n.t(project.summary))+'</p><div class="dialog-fields"><section class="dialog-field"><h3>'+escapeHTML(i18n.t("Problem space"))+'</h3><p>'+escapeHTML(i18n.t(project.problem))+'</p></section><section class="dialog-field"><h3>'+escapeHTML(i18n.t("Proposed solution"))+'</h3><p>'+escapeHTML(i18n.t(project.solution))+'</p></section><section class="dialog-field"><h3>'+escapeHTML(i18n.t("Technical contribution"))+'</h3><p>'+escapeHTML(i18n.t(project.contribution))+'</p></section><section class="dialog-field"><h3>'+escapeHTML(i18n.t("Preview & repository"))+'</h3><p>'+escapeHTML(i18n.t("No verified project screenshot, live demo, or repository URL has been supplied."))+'</p></section></div><p class="dialog-tech">'+escapeHTML(i18n.t("STACK //"))+" "+project.tech.map(escapeHTML).join(' · ')+'</p><div class="dialog-foot"><span>'+escapeHTML(i18n.t("Details based on supplied portfolio information."))+'</span><span>'+escapeHTML(i18n.t("No unverified links"))+'</span></div>';
}
function showProject(index){selectedProject=index;renderDialog();if(!dialog.open)dialog.showModal();}
renderProjects();
projectGrid.addEventListener("click",function(event){const button=event.target.closest("[data-project]");if(button)showProject(Number(button.dataset.project));});
dialog.querySelector(".dialog-close").addEventListener("click",function(){dialog.close();});
const dialogLanguageButton=dialog.querySelector(".dialog-language");
function syncDialogLanguage(){const language=i18n.getLanguage();dialogLanguageButton.textContent=language==="en"?"AR":"EN";dialogLanguageButton.setAttribute("aria-label",i18n.t(language==="en"?"Switch to Arabic":"Switch to English"));dialogLanguageButton.setAttribute("aria-pressed",language==="ar"?"true":"false");}
dialogLanguageButton.addEventListener("click",function(){i18n.setLanguage(i18n.getLanguage()==="en"?"ar":"en");});syncDialogLanguage();
dialog.addEventListener("click",function(event){if(event.target===dialog)dialog.close();});
dialog.addEventListener("close",function(){selectedProject=-1;});

i18n.subscribe(function(){renderProjects();syncDialogLanguage();if(dialog.open)renderDialog();});
/* Projects: vertical scroll drives a horizontal gallery */
(function(){
  const pin=document.getElementById("work-pin"),track=document.getElementById("pg"),cnt=document.getElementById("work-cnt"),fill=document.getElementById("work-fill");
  if(!pin||!track)return;
  const stage=track.parentElement,reduce=matchMedia("(prefers-reduced-motion: reduce)");let queued=false;
  function update(){
    queued=false;stage.scrollLeft=0;
    if(reduce.matches){track.style.transform="";return;}
    const rect=pin.getBoundingClientRect(),vh=innerHeight,total=rect.height-vh;
    const p=total>0?Math.min(1,Math.max(0,-rect.top/total)):0;
    const max=Math.max(0,track.scrollWidth-stage.clientWidth);
    track.style.transform="translate3d("+(-p*max).toFixed(1)+"px,0,0)";
    fill.style.transform="scaleX("+p.toFixed(4)+")";
    const cards=track.querySelectorAll(".pj"),best=Math.round(p*Math.max(0,cards.length-1));
    cards.forEach(function(card,i){
      const b=card.getBoundingClientRect(),o=(b.left+b.width/2-innerWidth/2)/innerWidth,d=Math.abs(o);
      card.style.opacity=(1-Math.min(.5,d*.6)).toFixed(2);
      const n=card.querySelector(".num");if(n)n.style.transform="translate3d("+(o*-34).toFixed(1)+"px,0,0)";
    });
    cards.forEach(function(card,i){card.classList.toggle("is-active",i===best);});
    cnt.textContent="0"+(best+1);
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(update);}}
  addEventListener("scroll",queue,{passive:true});addEventListener("resize",queue);
  reduce.addEventListener("change",queue);
  window.siteI18n.subscribe(function(){requestAnimationFrame(update);});
  track.addEventListener("pointermove",function(e){const c=e.target.closest(".pj");if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");c.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");});
  /* keyboard focus on an off-screen card: scroll the page so that card slides into view */
  track.addEventListener("focusin",function(e){
    if(reduce.matches)return;const c=e.target.closest(".pj");if(!c)return;
    const cards=[].slice.call(track.querySelectorAll(".pj")),i=cards.indexOf(c),total=pin.offsetHeight-innerHeight;
    const target=pin.getBoundingClientRect().top+scrollY+(cards.length>1?i/(cards.length-1):0)*total;
    scrollTo({top:target,behavior:"auto"});
  });
  update();
})();

/* Experiments: vertical scroll spins a 3D wheel of cards */
(function(){
  const pin=document.getElementById("exp-pin"),wheel=document.getElementById("exp-wheel"),cn=document.getElementById("exp-cn"),cg=document.getElementById("exp-cg"),fl=document.getElementById("exp-fl");
  if(!pin||!wheel)return;
  const rows=[].slice.call(wheel.querySelectorAll(".experiment-row")),reduce=matchMedia("(prefers-reduced-motion: reduce)");let queued=false;
  function update(){
    queued=false;
    if(reduce.matches){rows.forEach(function(r){r.style.transform="";r.style.opacity="";r.style.visibility="";});wheel.style.transform="";return;}
    const rect=pin.getBoundingClientRect(),total=rect.height-innerHeight;
    const p=total>0?Math.min(1,Math.max(0,-rect.top/total)):0,t=p*(rows.length-1),step=rows[0].offsetHeight*.85;
    rows.forEach(function(row,i){
      const d=i-t,a=Math.abs(d);
      row.style.opacity=Math.max(0,1-a*.36).toFixed(2);
      row.style.visibility=a>3?"hidden":"visible";
      row.style.transform="translate3d(0,"+(d*step).toFixed(1)+"px,"+(-a*150).toFixed(1)+"px) rotateX("+(-d*24).toFixed(1)+"deg) scale("+(1-a*.03).toFixed(3)+")";
      row.classList.toggle("is-on",a<.5);
    });
    const k=Math.round(t),h3=rows[k].closest(".experiment-group").querySelector("h3");
    cn.textContent="0"+(k+1);cg.textContent=h3?h3.textContent:"";fl.style.transform="scaleX("+p.toFixed(4)+")";
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(update);}}
  addEventListener("scroll",queue,{passive:true});addEventListener("resize",queue);reduce.addEventListener("change",queue);
  window.siteI18n.subscribe(function(){requestAnimationFrame(update);});
  pin.addEventListener("pointermove",function(e){if(reduce.matches)return;wheel.style.transform="rotateY("+((e.clientX/innerWidth-.5)*14).toFixed(2)+"deg) rotateX("+((e.clientY/innerHeight-.5)*-8).toFixed(2)+"deg)";});
  pin.addEventListener("pointerleave",function(){wheel.style.transform="";});
  update();
})();
