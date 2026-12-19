/* Stack — Exploded Layers
   الـ stack بيتفك حرفيًا: 6 طبقات isometric بتتباعد، وبعدين كل طبقة بتطلع وتنور بالدور
   (من الأساس لفوق) وتفاصيلها بتظهر على جنب. الماوس بيلف الـ stack شوية.
   - بيحترم prefers-reduced-motion (بيفضل الـ grid الثابت زي باقي الأقسام).
   - مفيش DOM بيتغير، فترجمة i18n شغالة عادي. */
(function(){
  var sec=document.getElementById("skills"); if(!sec) return;
  var stack=sec.querySelector(".ly-stack"), slabs=[].slice.call(sec.querySelectorAll(".ly-slab")),
      panes=[].slice.call(sec.querySelectorAll(".ly-pane")), prog=sec.querySelector(".ly-prog i");
  if(!stack||!slabs.length||!prog) return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  sec.classList.add("ly-live");

  var N=slabs.length, lifts=slabs.map(function(){return 0});
  var clamp=function(v,a,b){return Math.min(b==null?1:b,Math.max(a==null?0:a,v))}, lerp=function(a,b,t){return a+(b-a)*t}, ease=function(t){return t*t*(3-2*t)};
  var sp=0,mx=0,my=0,tx=0,ty=0,act=-2,EX=.18;

  function frame(){
    var rect=sec.getBoundingClientRect(), vh=innerHeight;
    var p=clamp(-rect.top/Math.max(1,rect.height-vh));
    sp=lerp(sp,p,.09); mx=lerp(mx,tx,.06); my=lerp(my,ty,.06);
    if(rect.bottom<0||rect.top>vh){requestAnimationFrame(frame);return;}

    var small=innerWidth<820, ex=ease(clamp(sp/EX));                 // مرحلة الفك
    var gap=lerp(8,small?46:80,ex);
    var a=sp<EX?-1:clamp(Math.floor((sp-EX)/(1-EX)*N),0,N-1);        // الطبقة النشطة

    slabs.forEach(function(s,i){
      lifts[i]=lerp(lifts[i],i===a?(small?22:36):0,.14);
      s.style.setProperty("--z",(i*gap+lifts[i]).toFixed(1));
    });
    var rtl=document.documentElement.dir==="rtl"?-1:1;
    stack.style.transform="rotateX("+(62-ex*5+my*6).toFixed(2)+"deg) rotateZ("+(-38*rtl-sp*18*rtl+mx*10).toFixed(2)+"deg) translateZ("+(-(N-1)*gap/2).toFixed(1)+"px)";

    if(a!==act){
      act=a;
      slabs.forEach(function(s,i){s.classList.toggle("on",i===a)});
      stack.classList.toggle("has-active",a>=0);
      panes.forEach(function(el,i){el.classList.toggle("on",i===a+1)});   // 0 = overview
    }
    prog.style.transform="scaleX("+sp+")";
    requestAnimationFrame(frame);
  }
  addEventListener("pointermove",function(e){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5});
  requestAnimationFrame(frame);
})();
