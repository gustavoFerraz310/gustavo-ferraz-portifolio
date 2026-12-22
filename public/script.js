var c=document.getElementById("clk");function t(){c.textContent=new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})}t();setInterval(t,30000);
var o=document.getElementById("ov");document.getElementById("mo").onclick=function(){o.classList.add("on")};
function cl(){o.classList.remove("on")}document.getElementById("mc").onclick=cl;o.querySelectorAll("a").forEach(function(a){a.onclick=cl});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
document.getElementById("f").onsubmit=function(e){e.preventDefault();var P_=PN[LANG],s=P_.wa+(document.body.dataset.mode==="df"?P_.dn:P_.an)+P_.w2+n.value+P_.w3+(document.getElementById("s").value||P_.w4)+". "+m.value;window.open("https://wa.me/5561998830785?text="+encodeURIComponent(s),"_blank")};

/* Vídeos hospedados no Vimeo: use o link "https://vimeo.com/ID" no campo v. */
function vid(u){var m=/^https:\/\/vimeo\.com\/(\d+)/.exec(u||"");return m?m[1]:""}
function vfr(id,q,t){var f=document.createElement("iframe");f.src="https://player.vimeo.com/video/"+id+"?dnt=1&playsinline=1&"+q;f.allow="autoplay; fullscreen; picture-in-picture; encrypted-media";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";f.title=t||"Vídeo";return f}
var vsdk;function vapi(){return vsdk||(vsdk=new Promise(function(ok,no){var s=document.createElement("script");s.src="https://player.vimeo.com/api/player.js";s.onload=function(){ok(window.Vimeo.Player)};s.onerror=function(){vsdk=null;no()};document.head.appendChild(s)}))}
/* Vídeo de fundo, mudo e em loop. Só aparece quando começa a tocar; até lá fica a imagem. */
function vbg(host,id){var f=vfr(id,"background=1&autoplay=1&muted=1&loop=1&controls=0");f.tabIndex=-1;f.setAttribute("aria-hidden","true");f.className="vbg";host.appendChild(f);
var o={f:f,pl:null,want:true};vapi().then(function(Pl){if(!f.isConnected)return;o.pl=new Pl(f);o.pl.on("timeupdate",function(){f.classList.add("on")});if(!o.want)o.pl.pause().catch(function(){})}).catch(function(){});return o}

function V(n){return {n:n,v:"",m:"",o:"Escreva aqui o objetivo deste vídeo: o que o cliente precisava e a história que decidimos contar.",k:"Conte aqui os bastidores deste vídeo: captação, equipe, desafios e soluções no set.",s:[["+0","Visualizações"],["+0","Conteúdos entregues"],["+0","Horas de captação"]]}}
var P=[["Projeto 01","Evento",["Vídeo principal","Aftermovie"]],["Projeto 02","Institucional",["Vídeo principal"]],["Projeto 03","Publicitário",["Vídeo principal"]],["Projeto 04","Evento",["Vídeo principal"]],["Projeto 05","Cobertura",["Vídeo principal"]],["Projeto 06","Institucional",["Vídeo principal"]]].map(function(a){var d=a[2].map(V);return {t:a[0],c:a[1],y:"2026",v:d[0].v,d:d,cl:"Nome do cliente",sv:"Captação + edição",en:"Vídeo principal, reels e fotos"}});
function Q(n,f,u,dt,soon){return {n:n,f:f,v:"",m:"",u:u||"",dt:dt||"",soon:soon||0}}
Object.assign(P[0],{t:"DVD Deise Kelly",c:"DVD",y:"2026",lite:1,cl:"Deise Kelly",sv:"Câmera móvel com gimbal · Conteúdo para redes sociais",en:"8 faixas do DVD, 2 reels, depoimento e fotos de bastidores",
o:"Atuei como câmera móvel com gimbal no DVD da Deise Kelly e produzi conteúdos de redes sociais durante o projeto.",
k:"Escreva aqui como foi o projeto: sua função no set, a movimentação com o gimbal, a equipe e os desafios.",
s:[["8","Faixas do DVD"],["6","Já no YouTube"],["2","Reels"]],ph:6,
d:[Q("Depoimento — Deise Kelly","h"),Q("Reel 01","v"),Q("Reel 02","v"),Q("Eu amo ser desbravador (com Coral IABC)","h","https://www.youtube.com/watch?v=JneaD1_dLt8","17 set 2026"),Q("Eu sou desbravador (com Coral IABC)","h","https://www.youtube.com/watch?v=0aPL459ah3A","14 out 2026"),Q("Pés na terra / Lado a lado (com Coral IABC)","h","https://www.youtube.com/watch?v=YyfTFPUTpDY","24 out 2026"),Q("Faixa 04 (título a confirmar)","h","https://www.youtube.com/watch?v=_0ZciU_1xzo"),Q("Faixa 05 (título a confirmar)","h","https://www.youtube.com/watch?v=bmRfqNRf67g"),Q("Faixa 06 (título a confirmar)","h","https://www.youtube.com/watch?v=vX5y4lbNxvc"),Q("Faixa 07","h","","",1),Q("Faixa 08","h","","",1)]});
var _g=P[1],_dvd=P[0];_g.t="Projeto 01";P[0]=_g;P[1]=_dvd;
function RP(i,t,c,v,th){var d=Object.assign(V("Vídeo principal"),{v:v,th:th});Object.assign(P[i],{t:t,c:c,v:v,th:th,d:[d],cl:"IABC"})}
RP(0,"Obcecado pela atlética","Documentário","https://vimeo.com/1257384794","/midia/capas/obcecado-pela-atletica.jpg");
RP(2,"Reels Apinajé e Xerente","Missão","https://vimeo.com/1257385291","/midia/capas/apinaje-xerente.jpg");
RP(3,"NBI Atlética Fox","Esporte","https://vimeo.com/1257385370","/midia/capas/nbi-atletica-fox.jpg");
RP(4,"Porque eu escolhi viver no internato","Institucional","https://vimeo.com/1257385491","/midia/capas/internato.jpg");
var _o=[P[4],P[0],P[2],P[3],P[5],P[1]];_o[4].t="Projeto 05";P.length=0;_o.forEach(function(x){P.push(x)});
Object.assign(P[5].d[0],{v:"https://vimeo.com/1257385328",th:"/midia/capas/deise-kelly-depoimento.jpg"});P[5].v="https://vimeo.com/1257385328";P[5].th="/midia/capas/deise-kelly-depoimento.jpg";
P.splice(5,0,{t:"Reportagem ENEM — Erick Batista",c:"Reportagem",y:"2026",v:"https://vimeo.com/1257403196",th:"/midia/capas/reportagem-enem.jpg",cl:"Nome do cliente",sv:"Captação + edição",en:"Reportagem",d:[Object.assign(V("Vídeo principal"),{v:"https://vimeo.com/1257403196",th:"/midia/capas/reportagem-enem.jpg"})]});
Object.assign(P[4],{t:"Missão Amazônia",c:"Missão",y:"2026",series:1,v:"https://vimeo.com/1257384791",th:"/midia/capas/missao-amazonia-vlog-1.jpg",cl:"Nome do cliente",en:"Série de vlogs",d:[Object.assign(V("Vlog 1"),{v:"https://vimeo.com/1257384791",th:"/midia/capas/missao-amazonia-vlog-1.jpg"}),Object.assign(V("Vlog 2"),{v:"https://vimeo.com/1257384792",th:"/midia/capas/missao-amazonia-vlog-2.jpg"}),Object.assign(V("Vlog 3"),{v:"https://vimeo.com/1257384793",th:"/midia/capas/missao-amazonia-vlog-3.jpg"})]});

var gr=document.getElementById("gr"),dt=document.getElementById("dt"),cur=document.getElementById("cur"),cv=document.getElementById("tr"),cx=cv.getContext("2d"),pts=[],on=false,hov=matchMedia("(hover:hover)").matches;
gr.innerHTML=P.map(function(p,i){return '<a class="c rv" href="#trabalhos" data-i="'+i+'"><div class="v" style="background-position:'+(i*23%100)+'% 30%'+(p.th?';background-image:url('+p.th+'),var(--cv);background-position:50% 50%':'')+'"><video muted loop playsinline preload="none"></video></div><div><span class="nm">→ '+p.t+'</span><span>'+p.c+'</span></div></a>'}).join("");
gr.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();addEventListener("resize",rs);
function dr(){var n=performance.now();cx.clearRect(0,0,cv.width,cv.height);pts=pts.filter(function(p){return n-p.t<650});for(var i=1;i<pts.length;i++){var a=pts[i-1],b=pts[i],al=1-(n-b.t)/650;cx.strokeStyle="rgba(77,139,255,"+al.toFixed(2)+")";cx.lineWidth=.5+1.6*al;cx.lineCap="round";cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}requestAnimationFrame(dr)}
if(hov){dr();var ing=false;gr.addEventListener("mouseenter",function(){ing=true;cur.classList.add("on")});gr.addEventListener("mouseleave",function(){ing=false;cur.classList.remove("on")});document.addEventListener("mousemove",function(e){if(ing)pts.push({x:e.clientX,y:e.clientY,t:performance.now()});cur.style.transform="translate("+(e.clientX+16)+"px,"+(e.clientY+16)+"px)"});
gr.querySelectorAll(".c").forEach(function(c){var vd=c.querySelector("video"),p=P[+c.dataset.i];
c.onmouseenter=function(){on=true;if(vid(p.v)){if(!c.bg)c.bg=vbg(c.querySelector(".v"),vid(p.v))}else if(p.v){if(!vd.src)vd.src=p.v;vd.classList.add("on");vd.play().catch(function(){})}};
c.onmouseleave=function(){on=false;if(c.bg){c.bg.f.remove();c.bg=null}vd.classList.remove("on");if(p.v)vd.pause()}})}
function playParts(b,a){
var IC={p:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',s:'<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',v:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',m:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zm13 .6L14.6 11l-1.4-1.4-1.4 1.4L13.2 12l-1.4 1.4 1.4 1.4 1.4-1.4 1.4 1.4 1.4-1.4L16 12z"/></svg>',f:'<svg viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7zm-2-4h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z"/></svg>'};
b.innerHTML='<div class="vp"><video class="va" playsinline></video><video class="vb" playsinline preload="auto"></video><div class="cb"><button class="pp" aria-label="Play/Pause"></button><span class="tt">0:00</span><input class="sk" type="range" min="0" max="1000" value="0" disabled><button class="mu" aria-label="Som"></button><button class="fs" aria-label="Tela cheia"></button></div></div>';
var sp=b.querySelector(".vp"),V=[sp.querySelector(".va"),sp.querySelector(".vb")],c=0,i=0,durs=[],known=0,tot=0,seeking=false,tm,
pp=sp.querySelector(".pp"),tt=sp.querySelector(".tt"),sk=sp.querySelector(".sk"),mu=sp.querySelector(".mu"),fs=sp.querySelector(".fs");
V[1].style.display="none";
function fmt(x){x=Math.max(0,Math.floor(x));var m=Math.floor(x/60),s=x%60;return m+":"+(s<10?"0":"")+s}
function off(n){var o=0;for(var k=0;k<n;k++)o+=durs[k]||0;return o}
function ready(){return known===a.length}
function upd(){var g=off(i)+V[c].currentTime;tt.textContent=ready()?fmt(g)+" / "+fmt(tot):fmt(g);if(ready()&&!seeking)sk.value=Math.round(g/tot*1000)}
function icons(){pp.innerHTML=V[c].paused?IC.p:IC.s;mu.innerHTML=V[c].muted?IC.m:IC.v;fs.innerHTML=IC.f}
function idle(){clearTimeout(tm);sp.classList.remove("idle");if(!V[c].paused)tm=setTimeout(function(){sp.classList.add("idle")},2500)}
function prep(){var n=V[1-c];if(a[i+1]){if(n.getAttribute("data-s")!==a[i+1]){n.setAttribute("data-s",a[i+1]);n.src=a[i+1];n.load()}}else{n.removeAttribute("data-s");n.removeAttribute("src")}}
function swap(){if(i>=a.length-1)return;var o=V[c],n=V[1-c];n.muted=o.muted;n.style.display="";o.style.display="none";o.pause();i++;c=1-c;n.currentTime=0;n.play().catch(function(){});o.removeAttribute("data-s");prep();icons();idle()}
function tog(){var v=V[c];if(v.paused)v.play().catch(function(){});else v.pause()}
function seek(g){var n=0,o=0;while(n<a.length-1&&g>=o+durs[n]){o+=durs[n];n++}var l=Math.min(Math.max(g-o,0),(durs[n]||1e9)-.05),w=!V[c].paused;
if(n===i){V[c].currentTime=l}else{var cu=V[c];cu.pause();i=n;cu.setAttribute("data-s",a[n]);cu.src=a[n];cu.load();cu.addEventListener("loadedmetadata",function f(){cu.removeEventListener("loadedmetadata",f);cu.currentTime=l;if(w)cu.play().catch(function(){})});prep()}}
V.forEach(function(v){v.onended=function(){if(v===V[c])swap()};v.ontimeupdate=function(){if(v===V[c])upd()};v.onplay=v.onpause=function(){if(v===V[c]){icons();idle()}};v.onclick=tog;v.onerror=function(){if(v===V[c]&&v.getAttribute("src"))soonV(b)}});
pp.onclick=tog;mu.onclick=function(){var m=!V[c].muted;V.forEach(function(v){v.muted=m});icons()};
fs.onclick=function(){var d=document;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else if(sp.requestFullscreen){sp.requestFullscreen()}else if(sp.webkitRequestFullscreen){sp.webkitRequestFullscreen()}else if(V[c].webkitEnterFullscreen){V[c].webkitEnterFullscreen()}};
sk.oninput=function(){seeking=true;tt.textContent=fmt(sk.value/1000*tot)+" / "+fmt(tot)};sk.onchange=function(){seek(sk.value/1000*tot);seeking=false};
sp.onmousemove=sp.ontouchstart=idle;
a.forEach(function(u,k){var m=document.createElement("video");m.preload="metadata";m.onloadedmetadata=function(){if(!durs[k]){durs[k]=m.duration;known++}if(ready()){tot=off(a.length);sk.disabled=false;upd()}};m.src=u});
V[0].setAttribute("data-s",a[0]);V[0].src=a[0];V[0].play().catch(function(){});prep();icons();idle()}
function soonV(b){b.innerHTML='<small>Vídeo em breve</small>';applyLang(b)}
function playOne(b){var id=vid(b.dataset.src);if(id){b.innerHTML="";b.appendChild(vfr(id,"autoplay=1"));return}b.innerHTML='<video src="'+b.dataset.src+'" controls autoplay playsinline></video>';b.firstChild.onerror=function(){soonV(b)}}
function mb(src,cls,lab,u,th,pa){return '<div class="'+cls+'"'+(th?' style="background-image:url('+th+'),var(--cv)"':'')+' data-src="'+src+'"'+(pa?' data-parts="'+pa.join("|")+'"':'')+' data-u="'+(u||"")+'"><button class="pb" aria-label="Reproduzir">▶</button>'+(src||u?'':'<small>'+lab+' em breve</small>')+'</div>'}
function sr(p){var d=p.d,h=mb(d[0].v,"dm",d[0].n,"",d[0].th)+cap(d[0]);
if(d.length>1)h+='<p class="lbl">Vlogs</p><div class="vg2">'+d.slice(1).map(function(x){return '<div>'+mb(x.v,"dm",x.n,"",x.th)+cap(x)+'</div>'}).join("")+'</div>';
return h}
function blk(d,i,n){return (n>1?'<p class="lbl vt">Vídeo '+(i+1)+' — '+d.n+'</p>':'')+mb(d.v,"dm","Vídeo","",d.th,d.parts)}

function cap(x){return '<p class="cp">'+x.n+(x.dt?' · '+x.dt:'')+(x.soon?' · Em breve':'')+'</p>'}
function lt(p){var d=p.d,h='';
h+=mb(d[0].v,"dm",d[0].n,"",d[0].th,d[0].parts)+cap(d[0]);
h+='<p class="lbl">Reels</p><div class="rl">'+d.filter(function(x){return x.f==="v"}).map(function(x){return '<div>'+mb(x.v,"dm pv",x.n)+cap(x)+'</div>'}).join("")+'</div>';
h+='<p class="lbl">Faixas do DVD</p><div class="vg2">'+d.slice(3).map(function(x){return '<div>'+mb(x.v,"dm",x.soon?"Lançamento":x.n,x.u)+cap(x)+'</div>'}).join("")+'</div>';
h+='<p class="lbl">Bastidores</p><div class="ph">';
for(var i=0;i<p.ph;i++)h+='<div style="background-position:'+(i*19%100)+'% 40%"></div>';
return h+'</div>'}
function op(i){var p=P[i];dt.innerHTML='<button class="x" id="dx">→ Fechar</button><div class="di"><div class="dh"><span>'+p.t+'</span><span>'+p.c+'</span><span>'+p.y+'</span></div>'+(p.lite?lt(p):p.series?sr(p):p.d.map(function(d,k){return blk(d,k,p.d.length)}).join('<hr class="sp">'))+
'<p class="lbl">Ficha técnica</p><div class="fc"><div><span>Cliente</span>'+p.cl+'</div><div><span>Serviço</span>'+p.sv+'</div><div><span>Entregas</span>'+p.en+'</div><div><span>Ano</span>'+p.y+'</div></div>'+
'<button class="nx" id="nx">Próximo projeto →</button></div>';
dt.classList.add("on");document.body.style.overflow="hidden";dt.scrollTop=0;requestAnimationFrame(function(){dt.classList.add("vis")});
document.getElementById("dx").onclick=cl2;document.getElementById("nx").onclick=function(){op((i+1)%P.length)};
dt.querySelectorAll("[data-src]").forEach(function(b){b.querySelector(".pb").onclick=function(){if(b.dataset.parts)playParts(b,b.dataset.parts.split("|"));else if(b.dataset.src)playOne(b);else if(b.dataset.u)window.open(b.dataset.u,"_blank","noopener")}})}
function cl2(){dt.classList.remove("vis");document.body.style.overflow="";setTimeout(function(){dt.classList.remove("on");dt.innerHTML=""},350)}
gr.querySelectorAll(".c").forEach(function(c){c.onclick=function(e){e.preventDefault();on=false;cur.classList.remove("on");op(+c.dataset.i)}});
addEventListener("keydown",function(e){if(e.key==="Escape"&&dt.classList.contains("on"))cl2()});

var hvEl=document.getElementById("hv"),hv=hvEl&&{o:null,play:function(){if(!this.o)this.o=vbg(hvEl,vid(hvEl.dataset.v));this.o.want=true;if(this.o.pl)this.o.pl.play().catch(function(){});return Promise.resolve()},pause:function(){if(!this.o)return;this.o.want=false;if(this.o.pl)this.o.pl.pause().catch(function(){})}};
if(hv&&!matchMedia("(prefers-reduced-motion:reduce)").matches)setTimeout(function(){if(document.body.dataset.mode==="av")hv.play()},0);

var pl=document.getElementById("pl"),sl=document.getElementById("sl");

var D={};[["FECHAR ×", "CLOSE ×", "CERRAR ×"], ["Trabalhos", "Work", "Trabajos"], ["Pacotes", "Packages", "Paquetes"], ["Galeria", "Gallery", "Galería"], ["Contato", "Contact", "Contacto"], ["Escolha o portfólio", "Choose the portfolio", "Elige el portafolio"], ["Vídeos, reels e produção", "Videos, reels and production", "Videos, reels y producción"], ["Design & Foto", "Design & Photo", "Diseño y Foto"], ["Artes e fotografia", "Art and photography", "Arte y fotografía"], ["Prazer, sou o Gustavo, seu", "Nice to meet you, I’m Gustavo, your", "Mucho gusto, soy Gustavo, tu"], ["Filmmaker e", "Filmmaker &", "Filmmaker y"], ["criador de conteúdo", "content creator", "creador de contenido"], ["Fale comigo", "Talk to me", "Habla conmigo"], ["Momentos que se eternizam.", "Moments that last forever.", "Momentos que perduran."], ["Sou filmmaker e amo audiovisual. Transformo momentos em algo que eterniza.", "I’m a filmmaker and I love audiovisual. I turn moments into something that lasts.", "Soy filmmaker y amo lo audiovisual. Transformo momentos en algo que perdura."], ["Designer e", "Designer &", "Diseñador y"], ["fotógrafo", "photographer", "fotógrafo"], ["Cada detalhe conta.", "Every detail counts.", "Cada detalle cuenta."], ["Fotografia e design pensados para comunicar bem e ficar na memória.", "Photography and design made to communicate well and stay in memory.", "Fotografía y diseño pensados para comunicar bien y quedar en la memoria."], ["Vamos", "Let’s", "¿Vamos"], ["filmar?", "shoot?", "a filmar?"], ["Conte o que você precisa e eu respondo em até 24 horas.", "Tell me what you need and I’ll reply within 24 hours.", "Cuéntame qué necesitas y respondo en hasta 24 horas."], ["→ Enviar pelo WhatsApp", "→ Send via WhatsApp", "→ Enviar por WhatsApp"], ["NOME", "NAME", "NOMBRE"], ["PACOTE (ex.: Captação + edição)", "PACKAGE (e.g. Shooting + editing)", "PAQUETE (ej.: Captación + edición)"], ["MENSAGEM", "MESSAGE", "MENSAJE"], ["Captação", "Shooting", "Captación"], ["Até 8 horas de gravação, com arquivos brutos e sem edição.", "Up to 8 hours of recording, with raw files and no editing.", "Hasta 8 horas de grabación, con archivos en bruto y sin edición."], ["Edição", "Editing", "Edición"], ["Edição dinâmica de vídeo de até 60 segundos, com material do cliente.", "Dynamic editing of a video up to 60 seconds, using the client’s footage.", "Edición dinámica de un video de hasta 60 segundos, con material del cliente."], ["Captação + edição", "Shooting + editing", "Captación + edición"], ["Até 8 horas de captação e um vídeo finalizado de até 60 segundos.", "Up to 8 hours of shooting and one finished video up to 60 seconds.", "Hasta 8 horas de captación y un video terminado de hasta 60 segundos."], ["Produção completa", "Full production", "Producción completa"], ["Roteiro, planejamento, captação e edição: institucional, promocional e publicitário.", "Script, planning, shooting and editing: corporate, promotional and advertising.", "Guion, planificación, captación y edición: institucional, promocional y publicitario."], ["Cobertura de evento", "Event coverage", "Cobertura de eventos"], ["Até 5 horas, captação vertical e entrega em até 24h. Opção com Reel de 60s.", "Up to 5 hours, vertical shooting and delivery within 24h. Option with a 60s Reel.", "Hasta 5 horas, captación vertical y entrega en hasta 24 h. Opción con Reel de 60 s."], ["Personalizado", "Custom", "Personalizado"], ["Você descreve o que precisa, eu monto sob medida.", "You describe what you need, I build it to fit.", "Tú describes lo que necesitas, yo lo armo a medida."], ["SOLICITAR →", "REQUEST →", "SOLICITAR →"], ["Fotografia de evento", "Event photography", "Fotografía de eventos"], ["Cobertura com fotos tratadas e entregues em alta resolução.", "Coverage with edited photos delivered in high resolution.", "Cobertura con fotos retocadas y entregadas en alta resolución."], ["Ensaio fotográfico", "Photo shoot", "Sesión de fotos"], ["Retratos e ensaios com direção e olhar atento aos detalhes.", "Portraits and shoots with direction and an eye for detail.", "Retratos y sesiones con dirección y atención a los detalles."], ["Design para redes sociais", "Social media design", "Diseño para redes sociales"], ["Artes e identidade visual para o seu perfil se destacar.", "Art and visual identity to make your profile stand out.", "Arte e identidad visual para que tu perfil se destaque."], ["Voltar ao topo ↑", "Back to top ↑", "Volver arriba ↑"], ["Evento", "Event", "Evento"], ["Institucional", "Corporate", "Institucional"], ["Publicitário", "Advertising", "Publicitario"], ["Cobertura", "Coverage", "Cobertura"], ["Fotografia", "Photography", "Fotografía"], ["Redes sociais", "Social media", "Redes sociales"], ["Adesivos", "Stickers", "Pegatinas"], ["Retrato", "Portrait", "Retrato"], ["Fechar", "Close", "Cerrar"], ["Objetivo", "Objective", "Objetivo"], ["Ficha técnica", "Credits", "Ficha técnica"], ["Próximo projeto →", "Next project →", "Siguiente proyecto →"], ["Cliente", "Client", "Cliente"], ["Serviço", "Service", "Servicio"], ["Entregas", "Deliverables", "Entregables"], ["Ano", "Year", "Año"], ["Visualizações", "Views", "Visualizaciones"], ["Conteúdos entregues", "Content delivered", "Contenidos entregados"], ["Horas de captação", "Hours of shooting", "Horas de captación"], ["Faixas do DVD", "DVD tracks", "Pistas del DVD"], ["Já no YouTube", "Already on YouTube", "Ya en YouTube"], ["Depoimento — Deise Kelly", "Testimonial — Deise Kelly", "Testimonio — Deise Kelly"], ["Vídeo", "Video", "Video"], ["Vídeo principal", "Main video", "Video principal"], ["Lançamento", "Release", "Estreno"], ["Escreva aqui o objetivo deste vídeo: o que o cliente precisava e a história que decidimos contar.", "Write here the goal of this video: what the client needed and the story we chose to tell.", "Escribe aquí el objetivo de este video: lo que el cliente necesitaba y la historia que decidimos contar."], ["Conte aqui os bastidores deste vídeo: captação, equipe, desafios e soluções no set.", "Tell the behind the scenes of this video: shooting, crew, challenges and on-set solutions.", "Cuenta aquí los bastidores de este video: captación, equipo, desafíos y soluciones en el set."], ["Nome do cliente", "Client name", "Nombre del cliente"], ["Vídeo principal, reels e fotos", "Main video, reels and photos", "Video principal, reels y fotos"], ["Atuei como câmera móvel com gimbal no DVD da Deise Kelly e produzi conteúdos de redes sociais durante o projeto.", "I worked as a gimbal camera operator on Deise Kelly’s DVD and produced social media content during the project.", "Trabajé como operador de cámara móvil con gimbal en el DVD de Deise Kelly y produje contenidos para redes sociales durante el proyecto."], ["Escreva aqui como foi o projeto: sua função no set, a movimentação com o gimbal, a equipe e os desafios.", "Write here how the project went: your role on set, moving with the gimbal, the crew and the challenges.", "Escribe aquí cómo fue el proyecto: tu función en el set, el movimiento con el gimbal, el equipo y los desafíos."], ["Câmera móvel com gimbal · Conteúdo para redes sociais", "Gimbal camera operator · Social media content", "Cámara móvil con gimbal · Contenido para redes sociales"], ["8 faixas do DVD, 2 reels, depoimento e fotos de bastidores", "8 DVD tracks, 2 reels, testimonial and behind-the-scenes photos", "8 pistas del DVD, 2 reels, testimonio y fotos de bastidores"]].forEach(function(r){D[r[0]]={en:r[1],es:r[2]}});
[["Documentário","Documentary","Documental"],["Missão","Mission","Misión"],["Esporte","Sports","Deporte"],["Obcecado pela atlética","Obsessed with athletics","Obsesionado con la atlética"],["Porque eu escolhi viver no internato","Why I chose to live at boarding school","Por qué elegí vivir en el internado"]].forEach(function(r){D[r[0]]={en:r[1],es:r[2]}});
[["Missão Amazônia","Amazon Mission","Misión Amazonía"],["Série de vlogs","Vlog series","Serie de vlogs"]].forEach(function(r){D[r[0]]={en:r[1],es:r[2]}});
D["Bastidores"]={en:"Behind the scenes",es:"Bastidores"};
[["Criação de conteúdo","Content creation","Creación de contenido"],["Reportagem","Report","Reportaje"],["Reportagem ENEM — Erick Batista","ENEM Report — Erick Batista","Reportaje ENEM — Erick Batista"],["Testemunho","Testimony","Testimonio"],["Testemunho Wuka","Wuka testimony","Testimonio Wuka"],["Programa","Program","Programa"],["Programa High school","High School program","Programa High School"],["Dicas de inglês","English tips","Consejos de inglés"],["Dicas de frases em inglês","English phrase tips","Consejos de frases en inglés"],["Próximo reel →","Next reel →","Siguiente reel →"]].forEach(function(r){D[r[0]]={en:r[1],es:r[2]}});
D["Filmmaker"]={en:"Filmmaker",es:"Filmmaker"};D["Minuto IABC"]={en:"IABC Minute",es:"Minuto IABC"};
[["Artes e design","Art & design","Arte y diseño"],["Identidade visual","Visual identity","Identidad visual"],["Ensaio","Photo shoot","Sesión"]].forEach(function(r){D[r[0]]={en:r[1],es:r[2]}});
[["← Ver outras artes","← See other art","← Ver otras artes"],["Arraste para o lado →","Drag sideways →","Arrastra hacia el lado →"]].forEach(function(r){D[r[0]]={en:r[1],es:r[2]}});
D["IABC na Central de Brasília"]={en:"IABC at Central Brasília",es:"IABC en la Central de Brasilia"};
D["Projeto Awire"]={en:"Awire Project",es:"Proyecto Awire"};
D["Natal do Cerrado"]={en:"Cerrado Christmas",es:"Navidad del Cerrado"};
D["← Ver outros eventos"]={en:"← See other events",es:"← Ver otros eventos"};
D["Cobertura fotográfica"]={en:"Photo coverage",es:"Cobertura fotográfica"};D["Fechar ×"]={en:"Close ×",es:"Cerrar ×"};
var LANG="pt",ORIG=new WeakMap();
var PN={pt:{av:"AUDIOVISUAL",df:"DESIGN + FOTO",ta:"Filmmaker",td:"Design e Foto",yt:"Assistir no YouTube ↗",wa:"Olá, Gustavo! (",an:"Audiovisual",dn:"Design e Foto",w2:") Sou ",w3:". Pacote: ",w4:"a definir"},
en:{av:"AUDIOVISUAL",df:"DESIGN + PHOTO",ta:"Filmmaker",td:"Design & Photo",yt:"Watch on YouTube ↗",wa:"Hi, Gustavo! (",an:"Audiovisual",dn:"Design & Photo",w2:") I’m ",w3:". Package: ",w4:"to be defined"},
es:{av:"AUDIOVISUAL",df:"DISEÑO + FOTO",ta:"Filmmaker",td:"Diseño y Foto",yt:"Ver en YouTube ↗",wa:"¡Hola, Gustavo! (",an:"Audiovisual",dn:"Diseño y Foto",w2:") Soy ",w3:". Paquete: ",w4:"por definir"}};
function T(s,l){if(l==="pt")return s;var d=D[s];if(d)return d[l];var m,e=l==="en";
if(m=s.match(/^→ (.+)$/))return "→ "+T(m[1],l);
if(m=s.match(/^(.+) · (\d+) (set|out) (\d{4})$/))return T(m[1],l)+" · "+m[2]+" "+(m[3]==="set"?(e?"Sep":"sep"):(e?"Oct":"oct"))+" "+m[4];
if(m=s.match(/^(.+) · Em breve$/))return T(m[1],l)+" · "+(e?"Coming soon":"Próximamente");
if(m=s.match(/^(.+) em breve$/))return T(m[1],l)+" "+(e?"coming soon":"próximamente");
if(m=s.match(/^Projeto (\d+)$/))return (e?"Project ":"Proyecto ")+m[1];
if(m=s.match(/^Foto (\d+)$/))return (e?"Photo ":"Foto ")+m[1];
if(m=s.match(/^Arte (\d+)$/))return (e?"Art ":"Arte ")+m[1];
if(m=s.match(/^Carrossel (\d+)$/))return (e?"Carousel ":"Carrusel ")+m[1];
if(m=s.match(/^Álbum (\d+)$/))return (e?"Album ":"Álbum ")+m[1];
if(m=s.match(/^Faixa (\d+)(.*)$/))return (e?"Track ":"Pista ")+m[1]+m[2].replace("(título a confirmar)",e?"(title to be confirmed)":"(título por confirmar)");
if(m=s.match(/^Vídeo (\d+) — (.+)$/))return "Video "+m[1]+" — "+T(m[2],l);
if(s.indexOf("(com Coral IABC)")>-1)return s.replace("(com Coral IABC)",e?"(with Coral IABC)":"(con Coral IABC)");
return s}
function applyLang(root){var w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,null),a=[],x;while(x=w.nextNode())a.push(x);
a.forEach(function(x){var p=x.parentNode;if(!p||/^(SCRIPT|STYLE)$/.test(p.nodeName)||(p.closest&&p.closest("[data-nt]")))return;var o=ORIG.get(x);if(o===undefined){o=x.nodeValue;ORIG.set(x,o)}var c=o.trim();if(!c)return;var t=T(c,LANG);x.nodeValue=LANG==="pt"?o:o.replace(c,function(){return t})})}
function FL(l){if(l==="pt")return '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#009b3a"/><path d="M12 4l9 8-9 8-9-8z" fill="#fedf00"/><circle cx="12" cy="12" r="4" fill="#002776"/></svg>';
if(l==="en")return '<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#012169"/><path d="M0 0L60 60M60 0L0 60" stroke="#fff" stroke-width="12"/><path d="M0 0L60 60M60 0L0 60" stroke="#c8102e" stroke-width="4"/><path d="M30 0v60M0 30h60" stroke="#fff" stroke-width="20"/><path d="M30 0v60M0 30h60" stroke="#c8102e" stroke-width="12"/></svg>';
return '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#c60b1e"/><rect y="6" width="24" height="12" fill="#ffc400"/></svg>'}
var LN={pt:"Português",en:"English",es:"Español"},lg=document.getElementById("lg"),lm=document.getElementById("lm");
lm.innerHTML=["pt","en","es"].map(function(l){return '<button class="lo" data-l="'+l+'">'+FL(l)+'<span>'+LN[l]+'</span></button>'}).join("");
function setLang(l,keep){LANG=l;document.documentElement.lang={pt:"pt-BR",en:"en",es:"es"}[l];applyLang(document.body);
document.querySelectorAll("[placeholder]").forEach(function(e){if(!e.dataset.ph)e.dataset.ph=e.getAttribute("placeholder");e.setAttribute("placeholder",T(e.dataset.ph,l))});
document.body.style.setProperty("--yt",'"'+PN[l].yt+'"');lg.innerHTML=FL(l)+'<span>'+l.toUpperCase()+'</span>';
lm.querySelectorAll(".lo").forEach(function(o){o.classList.toggle("on",o.dataset.l===l)});setM(document.body.dataset.mode,1);
if(!keep){try{localStorage.setItem("gf-lang",l)}catch(e){}}}
lg.onclick=function(e){e.stopPropagation();sl.classList.remove("on");lm.classList.toggle("on")};
lm.onclick=function(e){e.stopPropagation()};
lm.querySelectorAll(".lo").forEach(function(o){o.onclick=function(){setLang(o.dataset.l);lm.classList.remove("on")}});

function setM(m,keep){document.body.dataset.mode=m;pl.textContent=PN[LANG][m]+" ▾";sl.querySelectorAll(".opt").forEach(function(o){o.classList.toggle("on",o.dataset.m===m)});document.title="Gustavo Ferraz — "+PN[LANG][m==="df"?"td":"ta"];if(hv){if(m==="df")hv.pause();else if(!matchMedia("(prefers-reduced-motion:reduce)").matches)hv.play().catch(function(){})}if(!keep){try{localStorage.setItem("gf-mode",m)}catch(e){}}}
pl.onclick=function(e){e.stopPropagation();lm.classList.remove("on");sl.classList.toggle("on")};
sl.onclick=function(e){e.stopPropagation()};
sl.querySelectorAll(".opt").forEach(function(o){o.onclick=function(){setM(o.dataset.m);sl.classList.remove("on");scrollTo({top:0})}});
document.addEventListener("click",function(){sl.classList.remove("on");lm.classList.remove("on")});
addEventListener("keydown",function(e){if(e.key==="Escape"){sl.classList.remove("on");lm.classList.remove("on")}});
var GD=[["Arte 01","Redes sociais"],["Arte 02","Adesivos"],["Arte 03","Identidade visual"],["Arte 04","Redes sociais"],["Arte 05","Adesivos"],["Arte 06","Identidade visual"]],GF=[["Foto 01","Evento"],["Foto 02","Retrato"],["Foto 03","Evento"],["Foto 04","Ensaio"],["Foto 05","Retrato"],["Foto 06","Evento"]];
function gtile(g,i,ph){return '<a class="c rv" href="#contato"><div class="v'+(ph?' dz':'')+'" style="background-position:'+(i*37%100)+'% '+(15+i*9%40)+'%"></div><div><span class="nm">→ '+g[0]+'</span><span>'+g[1]+'</span></div></a>'}

var ART=[{t:"IABC na Central de Brasília",s:"Redes sociais",h:215,n:7,slides:["/midia/artes/iabc-central-brasilia-01.jpg","/midia/artes/iabc-central-brasilia-02.jpg","/midia/artes/iabc-central-brasilia-03.jpg","/midia/artes/iabc-central-brasilia-04.jpg","/midia/artes/iabc-central-brasilia-05.jpg","/midia/artes/iabc-central-brasilia-06.jpg","/midia/artes/iabc-central-brasilia-07.jpg"]},{t:"Cross Atlantic Epic",s:"Redes sociais",h:265,n:7,slides:["/midia/artes/cross-atlantic-epic-01.jpg","/midia/artes/cross-atlantic-epic-02.jpg","/midia/artes/cross-atlantic-epic-03.jpg","/midia/artes/cross-atlantic-epic-04.jpg","/midia/artes/cross-atlantic-epic-05.jpg","/midia/artes/cross-atlantic-epic-06.jpg","/midia/artes/cross-atlantic-epic-07.jpg"]},{t:"Natal do Cerrado",s:"Redes sociais",h:190,n:7,slides:["/midia/artes/natal-do-cerrado-01.jpg","/midia/artes/natal-do-cerrado-02.jpg","/midia/artes/natal-do-cerrado-03.jpg","/midia/artes/natal-do-cerrado-04.jpg","/midia/artes/natal-do-cerrado-05.jpg","/midia/artes/natal-do-cerrado-06.jpg","/midia/artes/natal-do-cerrado-07.jpg"]},{t:"Projeto Awire",s:"Redes sociais",h:160,n:17,slides:["/midia/artes/projeto-awire-01.jpg","/midia/artes/projeto-awire-02.jpg","/midia/artes/projeto-awire-03.jpg","/midia/artes/projeto-awire-04.jpg","/midia/artes/projeto-awire-05.jpg","/midia/artes/projeto-awire-06.jpg","/midia/artes/projeto-awire-07.jpg","/midia/artes/projeto-awire-08.jpg","/midia/artes/projeto-awire-09.jpg","/midia/artes/projeto-awire-10.jpg","/midia/artes/projeto-awire-11.jpg","/midia/artes/projeto-awire-12.jpg","/midia/artes/projeto-awire-13.jpg","/midia/artes/projeto-awire-14.jpg","/midia/artes/projeto-awire-15.jpg","/midia/artes/projeto-awire-16.jpg","/midia/artes/projeto-awire-17.jpg"]}];
function mkCV(host,list,L){var cur=0,n=list.length,mv=false,dn=false,sx=0;
function ph(a,k){return "background:linear-gradient(145deg,hsl("+(a.h+k*12)+",55%,16%),hsl("+(a.h+30+k*12)+",65%,36%))"}
function slides(a){return a.slides?a.slides.map(function(u,k){return "background-image:url("+u+"),linear-gradient(145deg,hsl("+(a.h+k*12)+",55%,16%),hsl("+(a.h+30+k*12)+",65%,36%));background-size:cover;background-position:center"}):Array.from({length:a.n},function(_,k){return ph(a,k)})}
host.innerHTML='<div class="cvv"><div class="cvs" tabindex="0"></div><div class="cvk"><button class="cvp cvprev" aria-label="Anterior">←</button><span class="cvcount"></span><button class="cvp cvnext" aria-label="Próximo">→</button></div></div><div class="cst" hidden><div class="cst-h"><button class="cvb cvback">'+L.back+'</button><span class="cst-t"><b class="csn"></b><small class="csg"></small></span></div><div class="cst-s'+(L.ph?' ph':'')+'"></div><p class="cst-hint">Arraste para o lado →</p></div>';
var q=function(x){return host.querySelector(x)},stage=q(".cvs"),ct=q(".cvcount"),cst=q(".cst"),cvv=q(".cvv"),ss=q(".cst-s");
stage.innerHTML=list.map(function(a,i){return '<div class="cvc" style="'+slides(a)[0]+'"><span class="cvn">'+(i+1)+' / '+n+'</span><div class="cvtx"><b>'+a.t+'</b><small>'+a.s+'</small></div></div>'}).join("");
var cards=[].slice.call(stage.querySelectorAll(".cvc"));
function layout(){cards.forEach(function(c,i){var d=i-cur;if(d>n/2)d-=n;if(d<-n/2)d+=n;var ad=Math.abs(d),sg=d<0?-1:1,x=ad===0?0:ad===1?95:160,sc=ad===0?1:ad===1?.82:.66;c.style.transform="translate(-50%,-50%) translateX("+(sg*x)+"%) scale("+sc+")";c.style.zIndex=10-ad;c.style.opacity=ad>2?0:(ad===2?.75:1);c.style.pointerEvents=ad>2?"none":"auto";c.classList.toggle("act",ad===0)});ct.textContent=(cur+1)+" / "+n}
function go(k){cur=(cur+k+n)%n;layout()}
function openStrip(i){var a=list[i];ss.innerHTML=slides(a).map(function(st,k){var r=a.ar?a.ar[k]:0;return '<div class="cstc" style="'+st+(r?';aspect-ratio:'+r:'')+'"><span>'+(k<9?"0":"")+(k+1)+'</span></div>'}).join("");q(".csn").textContent=a.t;q(".csg").textContent=a.s;cvv.hidden=true;cst.hidden=false;ss.scrollLeft=0;applyLang(cst);cst.scrollIntoView({block:"nearest"})}
function back(){cst.hidden=true;cvv.hidden=false;layout()}
stage.onpointerdown=function(e){dn=true;mv=false;sx=e.clientX};
stage.onpointermove=function(e){if(dn&&Math.abs(e.clientX-sx)>10)mv=true};
stage.onpointerup=stage.onpointercancel=function(e){if(!dn)return;dn=false;var dx=e.clientX-sx;if(Math.abs(dx)>45){go(dx<0?1:-1)}};
stage.onkeydown=function(e){if(e.key==="ArrowLeft")go(-1);if(e.key==="ArrowRight")go(1)};
cards.forEach(function(c,i){c.onclick=function(){if(mv){mv=false;return}if(i===cur)openStrip(i);else{cur=i;layout()}}});
q(".cvprev").onclick=function(){go(-1)};q(".cvnext").onclick=function(){go(1)};q(".cvback").onclick=back;
var ds=false,sx2=0,sl0=0;
ss.onpointerdown=function(e){if(e.pointerType!=="mouse")return;ds=true;sx2=e.clientX;sl0=ss.scrollLeft;ss.classList.add("dg");ss.setPointerCapture(e.pointerId)};
ss.onpointermove=function(e){if(ds)ss.scrollLeft=sl0-(e.clientX-sx2)};
ss.onpointerup=ss.onpointercancel=function(){ds=false;ss.classList.remove("dg")};
layout()}
function mkPR(host,evs){var ei=0,cur=0,mv=false,dn=false,sx=0,lbi=0,ev=evs[0],n=ev.slides.length,ph=[];
host.innerHTML='<div class="fgw"><div class="fgb"></div><div class="fgh"><div><span class="fgk">Cobertura fotográfica</span><h3 class="fgt"></h3><small class="fgs"></small></div><div class="fgpills"></div></div><div class="fgst" tabindex="0"></div><div class="cvk"><button class="cvp fgprev" aria-label="Anterior">←</button><span class="fgct"></span><button class="cvp fgnext" aria-label="Próximo">→</button></div></div><div class="lbx" hidden><button class="lbc">Fechar ×</button><button class="lbn lbp" aria-label="Anterior">←</button><img alt=""><button class="lbn lbq" aria-label="Próximo">→</button><span class="lbi"></span></div>';
var q=function(x){return host.querySelector(x)},st=q(".fgst"),lb=q(".lbx"),img=lb.querySelector("img");
function bg(){q(".fgb").innerHTML=[[6,16,34],[20,74,26],[38,6,30],[56,80,24],[72,12,36],[86,68,28],[95,22,22]].map(function(p,k){return '<i style="left:'+p[0]+'%;top:'+p[1]+'%;width:'+p[2]+'px;height:'+p[2]+'px;background-image:url('+ev.slides[(k*3)%n]+'),linear-gradient(135deg,#0c1426,#1d3a78)"></i>'}).join("")}
function layout(){var SH=st.clientHeight,SW=st.clientWidth;if(!SH||!ph.length)return;var H=SH*.84,gap=Math.max(10,SW*.012),S=[1,.78,.6,.46],OP=[1,.95,.85,.5];
var dims=ph.map(function(_,i){var ar=ev.ar[i]||1.5,w=H*ar,h=H,mx=SW*.74;if(w>mx){w=mx;h=w/ar}return [w,h]});
function dd(i){var d=i-cur;if(d>n/2)d-=n;if(d<-n/2)d+=n;return d}
var pos={};pos[cur]=0;
for(var sg=-1;sg<=1;sg+=2){var x=0,pv=cur;for(var k=1;k<=3;k++){var ix=((cur+sg*k)%n+n)%n;x+=sg*((dims[pv][0]*S[k-1]+dims[ix][0]*S[k])/2+gap);pos[ix]=x;pv=ix}}
ph.forEach(function(p,i){var d=Math.abs(dd(i)),vis=d<=3&&pos[i]!==undefined;p.style.width=dims[i][0]+"px";p.style.height=dims[i][1]+"px";p.style.transform="translate(-50%,-50%) translateX("+(vis?pos[i]:0)+"px) scale("+S[Math.min(d,3)]+")";p.style.zIndex=10-d;p.style.opacity=vis?OP[d]:0;p.style.pointerEvents=vis?"auto":"none"});
q(".fgct").textContent=(cur+1)+" / "+n}
function go(k){cur=(cur+k+n)%n;layout()}
function build(){ev=evs[ei];n=ev.slides.length;cur=0;q(".fgt").textContent=ev.t;q(".fgs").textContent=ev.s;
st.innerHTML=ev.slides.map(function(u){return '<div class="fgp" style="background-image:url('+u+'),linear-gradient(135deg,#0c1426,#1d3a78)"></div>'}).join("");
ph=[].slice.call(st.querySelectorAll(".fgp"));
ph.forEach(function(p,i){p.onclick=function(){if(mv){mv=false;return}if(i===cur)openLb(i);else{cur=i;layout()}}});
var pl=q(".fgpills");pl.innerHTML=evs.length>1?evs.map(function(e,k){return '<button class="fgpill'+(k===ei?' on':'')+'" data-k="'+k+'">'+e.t+'</button>'}).join(""):"";
pl.querySelectorAll(".fgpill").forEach(function(b){b.onclick=function(){ei=+b.dataset.k;build()}});
bg();layout();applyLang(host)}
function show(){img.alt=ev.t+" — "+T("Foto",LANG)+" "+(lbi+1);img.src=ev.slides[lbi];lb.querySelector(".lbi").textContent=(lbi+1)+" / "+n}
function openLb(i){lbi=i;lb.hidden=false;show();document.body.style.overflow="hidden"}
function closeLb(){lb.hidden=true;document.body.style.overflow=""}
function lbgo(k){lbi=(lbi+k+n)%n;show()}
stage_ev();
function stage_ev(){st.onpointerdown=function(e){dn=true;mv=false;sx=e.clientX};
st.onpointermove=function(e){if(dn&&Math.abs(e.clientX-sx)>10)mv=true};
st.onpointerup=st.onpointercancel=function(e){if(!dn)return;dn=false;var dx=e.clientX-sx;if(Math.abs(dx)>45)go(dx<0?1:-1)};
st.onkeydown=function(e){if(e.key==="ArrowLeft")go(-1);if(e.key==="ArrowRight")go(1)};
q(".fgprev").onclick=function(){go(-1)};q(".fgnext").onclick=function(){go(1)};
lb.querySelector(".lbc").onclick=closeLb;lb.querySelector(".lbp").onclick=function(){lbgo(-1)};lb.querySelector(".lbq").onclick=function(){lbgo(1)};
lb.onclick=function(e){if(e.target===lb)closeLb()};
var lx=0;lb.onpointerdown=function(e){lx=e.clientX};lb.onpointerup=function(e){var dx=e.clientX-lx;if(Math.abs(dx)>60)lbgo(dx<0?1:-1)};
document.addEventListener("keydown",function(e){if(lb.hidden)return;if(e.key==="Escape")closeLb();if(e.key==="ArrowLeft")lbgo(-1);if(e.key==="ArrowRight")lbgo(1)})}
if(window.ResizeObserver)new ResizeObserver(layout).observe(st);else addEventListener("resize",layout);
build()}
var PHO=[{t:"Natal do Cerrado",s:"Evento",h:20,n:10,slides:["/midia/fotos/natal-do-cerrado-01.jpg","/midia/fotos/natal-do-cerrado-02.jpg","/midia/fotos/natal-do-cerrado-03.jpg","/midia/fotos/natal-do-cerrado-04.jpg","/midia/fotos/natal-do-cerrado-05.jpg","/midia/fotos/natal-do-cerrado-06.jpg","/midia/fotos/natal-do-cerrado-07.jpg","/midia/fotos/natal-do-cerrado-08.jpg","/midia/fotos/natal-do-cerrado-09.jpg","/midia/fotos/natal-do-cerrado-10.jpg"],ar:[0.66654,0.66654,1.50029,0.66654,0.66654,0.66654,1.50029,1.50029,0.66654,0.66654]},{t:"Álbum 02",s:"Retrato",h:345,n:6},{t:"Álbum 03",s:"Ensaio",h:35,n:6},{t:"Álbum 04",s:"Evento",h:160,n:6},{t:"Álbum 05",s:"Retrato",h:285,n:6},{t:"Álbum 06",s:"Evento",h:15,n:6}];
mkCV(document.getElementById("gl-d"),ART,{back:"← Ver outras artes"});
mkPR(document.getElementById("gl-f"),[{t:PHO[0].t,s:PHO[0].s,slides:PHO[0].slides,ar:PHO[0].ar}]);
document.querySelectorAll("#galeria .rv").forEach(function(e){io.observe(e)});
try{if(localStorage.getItem("gf-mode")==="df")setM("df",1)}catch(e){}

var R=[{t:"Testemunho Wuka",c:"Testemunho",v:"https://vimeo.com/1257385988",th:"/midia/capas/testemunho-wuka.jpg"},{t:"Programa High school",c:"Programa",v:"https://vimeo.com/1257385982",th:"/midia/capas/programa-high-school.jpg"},{t:"Dicas de frases em inglês",c:"Dicas de inglês",v:"https://vimeo.com/1257385939",th:"/midia/capas/dicas-de-ingles.jpg"},{t:"Minuto IABC",c:"Institucional",v:"https://vimeo.com/1257385944",th:"/midia/capas/minuto-iabc.jpg"}];
var rg=document.getElementById("rg");
rg.innerHTML=R.map(function(r,i){return '<a class="rc rv" href="#trabalhos" data-i="'+i+'"><div class="v" style="background-image:url('+r.th+'),var(--cv)"><video muted loop playsinline preload="none"></video></div><div><span class="nm">→ '+r.t+'</span><span>'+r.c+'</span></div></a>'}).join("");
rg.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
function orv(i){var r=R[i];dt.innerHTML='<button class="x" id="dx">→ Fechar</button><div class="di"><div class="dh"><span>'+r.t+'</span><span>'+r.c+'</span><span></span></div>'+mb(r.v,"dm pv",r.t,"",r.th,r.parts)+'<button class="nx" id="nx">Próximo reel →</button></div>';
dt.classList.add("on");document.body.style.overflow="hidden";dt.scrollTop=0;requestAnimationFrame(function(){dt.classList.add("vis")});
document.getElementById("dx").onclick=cl2;document.getElementById("nx").onclick=function(){orv((i+1)%R.length)};
var b=dt.querySelector("[data-src]"),pb=b.querySelector(".pb");pb.onclick=function(){if(b.dataset.parts)playParts(b,b.dataset.parts.split("|"));else if(b.dataset.src)playOne(b)};
applyLang(dt);pb.click()}
rg.querySelectorAll(".rc").forEach(function(c){var r=R[+c.dataset.i],vd=c.querySelector("video");
c.onmouseenter=function(){if(vid(r.v)){if(!c.bg)c.bg=vbg(c.querySelector(".v"),vid(r.v));return}if(!vd.src)vd.src=r.v;vd.classList.add("on");vd.play().catch(function(){})};
c.onmouseleave=function(){if(c.bg){c.bg.f.remove();c.bg=null}vd.classList.remove("on");vd.pause()};
c.onclick=function(e){e.preventDefault();orv(+c.dataset.i)}});
document.querySelectorAll(".tb[data-d]").forEach(function(t){t.onclick=function(){document.querySelectorAll(".tb[data-d]").forEach(function(x){x.classList.toggle("on",x===t)});var d=t.dataset.d==="d";document.getElementById("gl-d").hidden=!d;document.getElementById("gl-f").hidden=d}});
document.querySelectorAll(".tb[data-t]").forEach(function(t){t.onclick=function(){document.querySelectorAll(".tb[data-t]").forEach(function(x){x.classList.toggle("on",x===t)});var f=t.dataset.t==="f";document.getElementById("gr").hidden=!f;rg.hidden=f}});
var _op=op;op=function(i){_op(i);applyLang(dt)};
(function(){var l=null;try{l=localStorage.getItem("gf-lang")}catch(e){}if(!l){var nl=(navigator.language||"pt").slice(0,2);l=nl==="en"||nl==="es"?nl:"pt"}if(l!=="pt")setLang(l,1);else lm.querySelector('[data-l="pt"]').classList.add("on");lg.innerHTML=FL(LANG)+'<span>'+LANG.toUpperCase()+'</span>'})();

addEventListener("scroll",function(){document.querySelector("header").classList.toggle("sc",scrollY>40)},{passive:true});
