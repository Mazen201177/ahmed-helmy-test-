/* GitHub — Letter Storm → Horizontal Tunnel.
   Live data from GitHub's public API (never placeholder data). The title is rebuilt per language: letters in English,
   whole words in Arabic. Skipped (static list) for prefers-reduced-motion. */
(function(){
  var sec=document.getElementById("github"); if(!sec) return;
  var title=document.getElementById("gx-title"),trackEl=document.getElementById("gx-track"),bar=document.getElementById("gx-bar"),tag=sec.querySelector(".gx-tag"),nEl=document.getElementById("gx-n"),totEl=document.getElementById("gx-tot");
  var i18n=window.siteI18n,t=function(k){return i18n?i18n.t(k):k},lang=function(){return i18n?i18n.getLanguage():"en"};
  var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clamp=function(v,a,b){return Math.min(b==null?1:b,Math.max(a==null?0:a,v))},lerp=function(a,b,x){return a+(b-a)*x},ease=function(x){return x*x*(3-2*x)},eo=function(x){return 1-Math.pow(1-x,3)};
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
  function ago(iso){
    if(!iso) return ""; var d=Math.max(0,(Date.now()-new Date(iso))/864e5),ar=lang()==="ar",n;
    if(d<1) return ar?"اليوم":"today";
    if(d<30){n=Math.round(d);return ar?"منذ "+n+" يوم":n+"d ago"}
    if(d<365){n=Math.round(d/30);return ar?"منذ "+n+" شهر":n+"mo ago"}
    n=Math.round(d/365);return ar?"منذ "+n+" سنة":n+"y ago";
  }

  var data=null,failed=false,letters=[],panels=[],bigs=[],W=0,travel=0,scrollA=0,sp=0,act=-1,live=false;

  function buildTitle(){
    var text=t("Code speaks louder."),words=text.split(" "),ar=lang()==="ar",rnd=rng(7),lines;
    if(ar){lines=[words.slice(0,-1).join(" "),words[words.length-1]]}
    else lines=["Code speaks","louder."];
    title.setAttribute("aria-label",text);
    title.innerHTML=lines.map(function(line,li){
      var units=ar?line.split(" "):line.split("");
      return '<span class="w w'+(li+1)+'" aria-hidden="true">'+units.map(function(u){return (u===" ")?'<span class="sp"></span>':'<span class="l">'+esc(u)+'</span>'+(ar?'<span class="sp"></span>':"")}).join("")+'</span>';
    }).join("");
    var els=[].slice.call(title.querySelectorAll(".l"));
    letters=els.map(function(el,i){return {el:el,x:(rnd()-.5)*160,y:(rnd()-.5)*130,z:-200-rnd()*900,r:(rnd()-.5)*(ar?120:260),b:6+rnd()*10,o:i/els.length}});
  }

  function buildTrack(){
    var h="",ar=lang()==="ar";
    if(failed||!data){
      h+='<div class="gx-panel intro"><div class="gx-big" aria-hidden="true">gh</div><div class="gx-mono">gh</div><div class="gx-meta"><span>'+esc(t("PUBLIC PROFILE"))+'</span></div><h3 class="gx-name">AhmedEletr</h3><p class="gx-desc">'+esc(t("Live data unavailable · profile link verified"))+'</p><div class="gx-foot"><a class="btn p" href="https://github.com/AhmedEletr" target="_blank" rel="noopener noreferrer">'+esc(t("Browse public repositories"))+' ↗</a></div></div>';
    }else{
      var p=data.profile,repos=data.repos;
      h+='<div class="gx-panel intro"><div class="gx-big" aria-hidden="true">gh</div><div class="gx-mono">gh</div><div class="gx-meta"><span>'+esc(t("PUBLIC PROFILE"))+'</span></div><h3 class="gx-name">'+esc(p.login||"AhmedEletr")+'</h3><p class="gx-desc">'+esc(ar?t("A public profile and repositories from GitHub."):(p.bio||t("A public profile and repositories from GitHub.")))+'</p><div class="gx-stats"><span>'+esc(t("Public repositories"))+' · '+esc(p.public_repos||0)+'</span>'+(p.followers!=null?'<span>'+esc(t("followers"))+' · '+esc(p.followers)+'</span>':'')+'</div><div class="gx-foot"><span class="gx-go">'+esc(t("keep scrolling →"))+'</span></div></div>';
      h+=repos.map(function(r,i){var k=("0"+(i+1)).slice(-2),desc=ar?t("Open this repository on GitHub"):(r.description||t("Public repository · open on GitHub"));
        return '<a class="gx-panel" href="'+esc(r.html_url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc((ar?"افتح مستودع ":"Open repository ")+r.name)+'"><div class="gx-big" aria-hidden="true">'+k+'</div><div class="gx-meta"><span>REPO / '+k+'</span><span>'+esc(ago(r.pushed_at))+'</span></div><h3 class="gx-name">'+esc(r.name)+'</h3><p class="gx-desc">'+esc(desc)+'</p><div class="gx-foot"><span class="gx-lang">'+esc(r.language||t("Language not specified"))+'</span><span class="gx-go">'+esc(t("open ↗"))+'</span></div></a>';
      }).join("");
    }
    h+='<div class="gx-panel end"><div class="gx-big" aria-hidden="true">↗</div><div class="gx-meta"><span>'+esc(t("END OF QUEUE"))+'</span></div><h3 class="gx-name">'+esc(t("See it all."))+'</h3><p class="gx-desc">'+esc(t("Every public repository, straight from the source."))+'</p><div class="gx-foot"><a class="btn p" href="https://github.com/AhmedEletr" target="_blank" rel="noopener noreferrer">'+esc(t("Open GitHub ↗"))+'</a></div></div>';
    trackEl.innerHTML=h;
    panels=[].slice.call(trackEl.children);bigs=panels.map(function(el){return el.querySelector(".gx-big")});
    totEl.textContent=("0"+(panels.length-1)).slice(-2);
    act=-1;
  }

  function measure(){
    var vh=innerHeight,vw=innerWidth;
    W=trackEl.scrollWidth;travel=Math.max(0,W-vw);scrollA=vh*1.15;
    sec.style.height=(vh+scrollA+travel)+"px";
  }
  function render(){buildTitle();buildTrack();if(reduced){sec.classList.add("static");sec.style.height="";return}measure();if(!live){live=true;requestAnimationFrame(frame)}}

  function frame(){
    var rect=sec.getBoundingClientRect(),vh=innerHeight,vw=innerWidth,s=clamp(-rect.top,0,Math.max(0,rect.height-vh));
    sp=lerp(sp,s,.12);
    if(rect.bottom<0||rect.top>vh){requestAnimationFrame(frame);return}

    var a=clamp(sp/(vh*.7));
    letters.forEach(function(l){
      var e=eo(clamp(a*1.45-l.o*.45)),k=1-e;
      l.el.style.transform="translate3d("+(l.x*k).toFixed(1)+"vw,"+(l.y*k).toFixed(1)+"vh,"+(l.z*k).toFixed(0)+"px) rotate("+(l.r*k).toFixed(1)+"deg)";
      l.el.style.opacity=e.toFixed(3);l.el.style.filter=k>.02?"blur("+(l.b*k).toFixed(1)+"px)":"none";
    });

    var small=vw<820,sh=ease(clamp((sp-vh*.75)/(vh*.4))),scale=lerp(1,small?.42:.26,sh),ty=((small?188:178)-vh*.5)*sh;
    title.style.transform="translate3d(0,"+(ty-title.offsetHeight*.5).toFixed(1)+"px,0) scale("+scale.toFixed(3)+")";
    tag.style.opacity=sh>.6?1:0;
    var tin=ease(clamp((sp-vh*.8)/(vh*.45))),bp=clamp((sp-scrollA)/Math.max(1,travel));
    trackEl.style.transform="translate3d("+((1-tin)*vw*1.05-bp*travel).toFixed(1)+"px,0,0)";
    bar.style.transform="scaleX("+(tin*.04+bp*.96).toFixed(4)+")";

    var best=0,bd=1e9;
    panels.forEach(function(el,i){
      var r=el.getBoundingClientRect(),c=r.left+r.width/2-vw/2,f=1-clamp(Math.abs(c)/(vw*.62));
      el.style.opacity=(.3+.7*f).toFixed(3);
      el.style.transform="rotateY("+(-c/vw*16).toFixed(2)+"deg) scale("+(.86+.14*f).toFixed(3)+")";
      bigs[i].style.transform="translate3d("+(-c*.28).toFixed(1)+"px,0,0)";
      if(Math.abs(c)<bd){bd=Math.abs(c);best=i}
    });
    if(best!==act){act=best;panels.forEach(function(el,i){el.classList.toggle("on",i===best)});nEl.textContent=("0"+best).slice(-2)}
    requestAnimationFrame(frame);
  }

  addEventListener("resize",function(){if(!reduced&&panels.length)measure()});
  if(i18n) i18n.subscribe(render);
  render();   // draws the profile panel straight away; repos arrive below
  Promise.all([fetch("https://api.github.com/users/AhmedEletr",{headers:{Accept:"application/vnd.github+json"}}),fetch("https://api.github.com/users/AhmedEletr/repos?sort=updated&per_page=12",{headers:{Accept:"application/vnd.github+json"}})])
    .then(function(r){if(!r[0].ok||!r[1].ok)throw 0;return Promise.all([r[0].json(),r[1].json()])})
    .then(function(a){if(!Array.isArray(a[1]))throw 0;var repos=a[1].filter(function(x){return !x.fork&&x.html_url});if(!repos.length)throw 0;data={profile:a[0],repos:repos};render()})
    .catch(function(){failed=true;render()});
})();
