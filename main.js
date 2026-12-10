/* Butterfly Creative Marketing: vídeos, efeitos e cenas GSAP */
// VÍDEO DO GOOGLE FLOW: cole o link direto (.mp4) abaixo. Ele vira o fundo do topo; a imagem atual fica como reserva.
var BASE="";
var MORPH_VIDEO=BASE+"transformacao.mp4";
var HERO_VIDEO=BASE+"abertura-logo.mp4";
// VÍDEO DA SEÇÃO FILME (opcional, .mp4 direto)
var VIDEO_URL=HERO_VIDEO;
(function(){
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches,IN_FRAME=window.self!==window.top;
var yy=document.getElementById("y");if(yy)yy.textContent=new Date().getFullYear();
function vd(u,box,ctl){var v=document.createElement("video");v.src=u;v.muted=true;v.setAttribute("muted","");v.playsInline=true;v.setAttribute("playsinline","");v.loop=!ctl;v.controls=!!ctl;v.preload="auto";if(!ctl)v.autoplay=true;box.prepend(v);if(!ctl&&!RM)v.play().catch(function(){});return v}
if(HERO_VIDEO){var hv=vd(HERO_VIDEO,document.getElementById("hb"));hv.setAttribute("aria-hidden","true")}
if(VIDEO_URL){var b=document.getElementById("vid");b.querySelector(".ph").remove();var fv=vd(VIDEO_URL,b,true);fv.onerror=function(){b.style.display="none";if(b.previousElementSibling)b.previousElementSibling.style.display="none"};fv.muted=true;fv.loop=true;if(!RM&&"IntersectionObserver"in window)new IntersectionObserver(function(e){e[0].isIntersecting?fv.play().catch(function(){}):fv.pause()},{threshold:.4}).observe(b)}

var mb=document.getElementById("mv");
if(mb){var mvv=document.createElement("video");mvv.src=MORPH_VIDEO;mvv.poster="poster-transformacao.jpg";mvv.muted=true;mvv.loop=true;mvv.controls=true;mvv.playsInline=true;mvv.preload="metadata";mb.appendChild(mvv);mvv.onerror=function(){mb.parentNode.style.display="none"};
if(!RM&&"IntersectionObserver"in window)new IntersectionObserver(function(e){e[0].isIntersecting?mvv.play().catch(function(){}):mvv.pause()},{threshold:.5}).observe(mb)}
var ct=document.getElementById("ct");
if(ct){var cc=document.getElementById("cc"),n=ct.children.length,go=function(d){ct.scrollBy({left:d*ct.clientWidth,behavior:RM?"auto":"smooth"})};
document.getElementById("cp").onclick=function(){go(-1)};document.getElementById("cn").onclick=function(){go(1)};
ct.addEventListener("scroll",function(){cc.textContent=(Math.round(ct.scrollLeft/ct.clientWidth)+1)+"/"+n},{passive:true})}
if(!RM&&"IntersectionObserver"in window){var po=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?e.target.play().catch(function(){}):e.target.pause()})},{threshold:.5});document.querySelectorAll("video[data-auto]").forEach(function(v){po.observe(v)})}
document.querySelectorAll(".tb").forEach(function(b){b.onclick=function(){var box=b.parentNode.parentNode;box.querySelectorAll(".tb").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b?"true":"false")});box.querySelectorAll("[data-p]").forEach(function(d){d.hidden=d.getAttribute("data-p")!==b.getAttribute("data-t");var f=d.querySelector("iframe");if(d.hidden&&f)f.src=f.src})}});
document.querySelectorAll("video[data-src]").forEach(function(v){v.src=BASE+v.getAttribute("data-src")+".mp4";v.addEventListener("error",function(){var p=v.parentNode;p.style.display="none";var tb=document.querySelector('.tb[data-t="'+p.getAttribute("data-p")+'"]');if(tb)tb.style.display="none"})});
var gs=document.querySelectorAll(".chat,.dash");
if("IntersectionObserver"in window){var gio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("go");gio.unobserve(e.target)}})},{threshold:.35});gs.forEach(function(g){gio.observe(g)})}else gs.forEach(function(g){g.classList.add("go")});
/* Fitas de luz animadas (canvas) */
var cv=document.getElementById("fx"),cx=cv.getContext("2d"),W=0,H=0,D=Math.min(devicePixelRatio||1,1.5),P=[],vis=true,t=1.2;
function rs(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0)}
rs();addEventListener("resize",rs);
if("IntersectionObserver"in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
var R=[{c:"150,70,255",s:-1,ph:0},{c:"255,150,50",s:1,ph:2.4}];
function pos(r,a){var x=Math.cos(a)*W*.46,y=Math.sin(a)*H*.19,k=r.s*-.22;return[W*.5+r.s*W*.04+x*Math.cos(k)-y*Math.sin(k),H*.6+x*Math.sin(k)+y*Math.cos(k)]}
function draw(){
cx.clearRect(0,0,W,H);cx.globalCompositeOperation="lighter";cx.lineCap="round";
R.forEach(function(r){var h=t*r.s*.9+r.ph,N=70,pp=pos(r,h);
for(var k=0;k<2;k++)for(var i=1;i<N;i++){var a=h-i*.03*r.s+k*.045,p=pos(r,a),f=1-i/N;
cx.strokeStyle="rgba("+r.c+","+(f*f*.55)+")";cx.lineWidth=(1+f*(3.5-k*1.8))*(W<700?.6:1);
cx.beginPath();var q=pos(r,a+.03*r.s);cx.moveTo(q[0],q[1]);cx.lineTo(p[0],p[1]);cx.stroke()}
if(!RM&&P.length<200)for(var j=0;j<2;j++)P.push({x:pp[0],y:pp[1],vx:(Math.random()-.5)*.8,vy:(Math.random()-.9)*.7,l:1,c:r.c})});
for(var i=P.length-1;i>=0;i--){var o=P[i];o.x+=o.vx;o.y+=o.vy;o.l-=.012;if(o.l<=0){P.splice(i,1);continue}
cx.fillStyle="rgba("+o.c+","+o.l*.8+")";cx.beginPath();cx.arc(o.x,o.y,1.4*o.l+.4,0,6.3);cx.fill()}}
function loop(){requestAnimationFrame(loop);if(vis){t+=.006;draw()}}
if(HERO_VIDEO){cv.style.display="none";var hfb=function(){if(!hv||hv.paused||hv.readyState<2){cv.style.display="block";rs();if(RM)draw();else loop()}};setTimeout(hfb,2500);if(hv)hv.addEventListener("error",hfb)}else if(RM)draw();else loop();

/* Brilho que segue o cursor */
var cu=document.getElementById("cur");
if(cu&&!RM)addEventListener("pointermove",function(e){cu.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)"},{passive:true});

var ct=document.getElementById("contato");var so=function(){document.body.classList.toggle("past",scrollY>innerHeight*.6);document.body.classList.toggle("end",!!ct&&ct.getBoundingClientRect().top<innerHeight*.6)};addEventListener("scroll",so,{passive:true});so();

/* Cenas com GSAP + ScrollTrigger (sem isso, o conteúdo continua visível) */
if(!window.gsap||!window.ScrollTrigger||RM)return;
gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero .in",{y:44,opacity:0,duration:1.2,stagger:.18,ease:"power3.out",delay:.4});
gsap.from("#hb",{scale:1.2,duration:2.8,ease:"power2.out"});
gsap.to("#hb",{yPercent:10,scale:1.12,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
gsap.to(".copy",{opacity:0,y:-70,ease:"none",scrollTrigger:{trigger:".hero",start:"25% top",end:"bottom 35%",scrub:true}});
gsap.to("#pg",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:.2}});

/* Manifesto: palavras acendem com a rolagem */
var mt=document.getElementById("mt"),txt=mt.textContent;mt.setAttribute("aria-label",txt);
mt.innerHTML=txt.split(" ").map(function(w){return'<span class="w" aria-hidden="true">'+w+"</span>"}).join(" ");
gsap.fromTo(".big .w",{opacity:.14},{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:".mani",start:"top 55%",end:"center 30%",scrub:.5}});
gsap.fromTo("#bf1",{yPercent:20,rotate:-6},{yPercent:-20,rotate:4,ease:"none",scrollTrigger:{trigger:".mani",start:"top bottom",end:"bottom top",scrub:true}});
gsap.fromTo("#bf2",{scale:.8,yPercent:12},{scale:1.1,yPercent:-10,ease:"none",scrollTrigger:{trigger:".cta",start:"top bottom",end:"bottom top",scrub:true}});

/* Serviços: cena horizontal fixa no desktop; vertical no celular */
gsap.matchMedia().add(IN_FRAME?"(max-width: 0px)":"(min-width: 861px)",function(){
var tr=document.getElementById("tr");tr.classList.add("h");
var d=function(){return tr.scrollWidth-innerWidth};
var tw=gsap.to(tr,{x:function(){return -d()},ease:"none",scrollTrigger:{trigger:".svc",pin:true,scrub:.6,end:function(){return"+="+d()},invalidateOnRefresh:true}});
gsap.utils.toArray(".num").forEach(function(n){gsap.fromTo(n,{xPercent:25},{xPercent:-25,ease:"none",scrollTrigger:{trigger:n.parentNode,containerAnimation:tw,start:"left right",end:"right left",scrub:true}})});
return function(){tr.classList.remove("h")}});
gsap.matchMedia().add(IN_FRAME?"(min-width: 1px)":"(max-width: 860px)",function(){
gsap.utils.toArray(".in2").forEach(function(e){gsap.from(e,{y:50,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 85%"}})})});

gsap.utils.toArray(".rv").forEach(function(e){gsap.from(e,{y:60,opacity:0,duration:1.1,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 88%"}})});
gsap.fromTo("#vid",{scale:.88},{scale:1,ease:"none",scrollTrigger:{trigger:"#vid",start:"top bottom",end:"top 35%",scrub:true}});
addEventListener("load",function(){ScrollTrigger.refresh()});
})();
