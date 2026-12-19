try{document.documentElement.dataset.theme=localStorage.getItem("th")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){document.documentElement.dataset.theme="dark"}
(function(){
var d=document,R=d.documentElement,bot=d.getElementById("bot"),tr=d.getElementById("tr"),bar=d.getElementById("bar");
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches,N=7,FOLLOW=.3,SPIN=.32,H=[],c=null,px=0,py=0;
var P=[["PharmaGo","Digital pharmaceutical & logistics smart delivery platform","React · Node.js · DB"],["MindVerse AI","Multi-modal intelligent automation & AI ecosystem","Python · AI · Next.js"],["MindChat APP","Real-time AI chat client with dynamic context memory","React · AI APIs · Node"],["MindGrid","AI-powered EdTech platform revolutionizing personalized learning","Full-Stack · Machine Learning"],["MindCraft","Creative productivity suite powered by Generative AI","Python · Web UI"]];
d.getElementById("pg").innerHTML=P.map(function(p,i){return '<article class="card pj"><div class="num">0'+(i+1)+'</div><h3>'+p[0]+'</h3><p>'+p[1].replace("&","&amp;")+'</p><small>'+p[2]+'</small></article>'}).join("");

var ty=d.getElementById("ty"),li=0,ci=0,out="",typingTimer=null;
function terminalLines(){return [window.siteI18n.t("$ whoami"),window.siteI18n.t("> Ahmed Helmy, AI Engineer"),window.siteI18n.t("$ cat stack.txt"),window.siteI18n.t("> Python, JavaScript, React, Next.js, Node.js"),window.siteI18n.t("$ git log -1 --oneline"),window.siteI18n.t("> thoughtful engineering, useful products")];}
var L=terminalLines();
function typeNext(){if(rm){ty.textContent=L.join("\n");return;}if(li>=L.length){ty.textContent=out+"\u258d";return;}ty.textContent=out+L[li].slice(0,ci)+"\u258d";if(++ci>L[li].length){out+=L[li]+"\n";li++;ci=0;typingTimer=setTimeout(typeNext,li%2?250:500);return;}typingTimer=setTimeout(typeNext,24);}
function restartTerminal(){clearTimeout(typingTimer);L=terminalLines();li=0;ci=0;out="";ty.textContent="";typeNext();}
restartTerminal();window.siteI18n.subscribe(restartTerminal);

function sm(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
var secs=[].slice.call(d.querySelectorAll(".sec")),links=[].slice.call(d.querySelectorAll(".ahnav-link"));
/* Robot: hugs the page edge (clear of the text), fast time-based follow,
   hides top-corner when scrolling stops, resumes from where it stopped. */
var POS_RATE=75,SPIN_RATE=22,FADE_IN=14,FADE_OUT=5,IDLE_MS=1000;
var vis=0,lastScroll=performance.now()+1300,lastY=-1,running=false,prevT=0,rest=null,wasHidden=true,lastAct=-1;
function isRtl(){return d.documentElement.dir==="rtl"}
function scale(W){return 1}
function updateActive(Hh){
  var act=0;secs.forEach(function(e,i){if(e.getBoundingClientRect().top<=Hh*.45)act=i});
  if(act===lastAct)return;lastAct=act;
  links.forEach(function(l){l.classList.toggle("on",l.getAttribute("href")==="#"+secs[act].id)});
}
function kick(){if(!running){running=true;prevT=0;requestAnimationFrame(frame)}}
function frame(now){
  var dt=prevT?Math.min(.05,(now-prevT)/1000):.016;prevT=now;
  var W=innerWidth,Hh=innerHeight,max=Math.max(1,R.scrollHeight-Hh),sy=scrollY,p=Math.min(1,Math.max(0,sy/max));
  if(sy!==lastY){lastY=sy;lastScroll=now;bar.style.transform="scaleX("+p+")";updateActive(Hh)}
  var active=now-lastScroll<IDLE_MS,u=p*N,seg=Math.min(N-1,Math.floor(u)),s=u-seg;
  var B=scale(W),bw=(W<760?130:200)*B,rtl=isRtl();
  var a=W<700?.2:.14,right=seg%2===0,from=W*(right?1-a:a),to=W*(right?a:1-a);
  var tx=from+(to-from)*sm(s),ty2=(.17+.62*p)*Hh+Math.sin(u*6.283)*Hh*.025;
  var cornerX=rtl?bw*.42:W-bw*.42,cornerY=78+bw*.3;
  var tf=rm?0:360*(seg+sm((s-.8)/.2)),tro=rm?0:360*(seg+sm((s-.35)/.3));
  if(!c){c={x:cornerX,y:cornerY,f:tf,r:tro};rest={x:tx,y:ty2}}
  /* resume: if fully hidden, reappear exactly where it was parked */
  if(active&&wasHidden&&vis<.04){c.x=rest.x;c.y=rest.y;c.f=tf;c.r=tro;H.length=0}
  if(active)wasHidden=false;
  if(!active&&vis>.9&&!wasHidden)rest={x:c.x,y:c.y};
  var gx=active?tx:cornerX,gy=active?ty2:cornerY;
  var k=rm?1:1-Math.exp(-POS_RATE*dt),ks=1-Math.exp(-SPIN_RATE*dt);
  px=c.x;py=c.y;c.x+=(gx-c.x)*k;c.y+=(gy-c.y)*k;c.f+=(tf-c.f)*ks;c.r+=(tro-c.r)*ks;
  var kv=1-Math.exp(-(active?FADE_IN:FADE_OUT)*dt);vis+=((active?1:0)-vis)*kv;if(!active&&vis<.004)vis=0;
  var vx=(c.x-px)/(dt*60),vy=(c.y-py)/(dt*60),bank=Math.max(-22,Math.min(22,vx*.8));
  bot.style.setProperty("--fs",(1+Math.min(1.8,Math.hypot(vx,vy)*.1)).toFixed(2));
  var sc=B*(.55+.45*vis);
  bot.style.opacity=vis.toFixed(3);bot.style.visibility=vis>0?"visible":"hidden";
  bot.style.transform="translate3d("+c.x.toFixed(1)+"px,"+c.y.toFixed(1)+"px,0) scale("+sc.toFixed(3)+") perspective(700px) rotateZ("+(bank+c.r).toFixed(1)+"deg) rotateY("+c.f.toFixed(1)+"deg)";
  if(vis>0){H.push(c.x.toFixed(0)+","+(c.y+46*sc).toFixed(0));if(H.length>14)H.shift();tr.setAttribute("points",H.join(" "));tr.style.opacity=(vis*vis).toFixed(3)}
  if(!active&&vis===0){wasHidden=true;tr.setAttribute("points","");H.length=0;running=false;return}
  requestAnimationFrame(frame)
}
addEventListener("scroll",kick,{passive:true});addEventListener("resize",function(){lastScroll=performance.now();kick()});
bot.style.opacity="0";bot.style.visibility="hidden";kick();
d.getElementById("th").addEventListener("click",function(){var n=R.dataset.theme==="dark"?"light":"dark";R.dataset.theme=n;try{localStorage.setItem("th",n)}catch(e){}});
var pin=d.getElementById("pin"),me=d.getElementById("me");
d.getElementById("ph").addEventListener("click",function(){pin.click()});
pin.addEventListener("change",function(){var f=pin.files[0];if(!f||!/^image\//.test(f.type))return;var r=new FileReader();r.onload=function(e){me.src=e.target.result};r.readAsDataURL(f)});
var pb=d.getElementById("pbot"),wt=d.getElementById("wt"),WS=["Ahmed Helmy",window.siteI18n.t("AI Engineer")],robotVersion=0;
function sl(ms){return new Promise(function(r){setTimeout(r,ms)})}
async function wr(t,version){pb.classList.add("writing");for(var i=1;i<=t.length;i++){if(version!==robotVersion)return;wt.textContent=t.slice(0,i);await sl(95)}pb.classList.remove("writing")}
async function er(version){pb.classList.add("erasing");while(wt.textContent.length){if(version!==robotVersion)return;wt.textContent=wt.textContent.slice(0,-1);await sl(45)}pb.classList.remove("erasing")}
function updateRobotLanguage(){robotVersion++;WS=["Ahmed Helmy",window.siteI18n.t("AI Engineer")];wt.textContent=WS[0];pb.classList.remove("writing","erasing","down");}
window.siteI18n.subscribe(updateRobotLanguage);
async function loop(){if(rm){var k=0;(function s(){wt.textContent=WS[k++%WS.length];setTimeout(s,3000)})();return;}var i=0;await sl(1200);while(true){var version=robotVersion;pb.classList.add("down");await sl(1200);if(version!==robotVersion)continue;await er(version);if(version!==robotVersion)continue;await wr(WS[i++%WS.length],version);if(version!==robotVersion)continue;await sl(350);if(version!==robotVersion)continue;pb.classList.remove("down");await sl(4100);}}
loop();;
})();
