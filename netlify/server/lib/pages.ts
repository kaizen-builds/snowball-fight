import { esc } from "./util.ts";

export const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0A1A33"/><circle cx="32" cy="34" r="20" fill="#F4FAFF"/><circle cx="25" cy="28" r="5" fill="#fff"/><path d="M18 40c6 5 22 5 28 0" stroke="#BFD8F0" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

const CSS = `
:root{--night:#0A1A33;--deep:#122A52;--ice:#BFEAFF;--snow:#F4FAFF;--red:#FF4B3E;--red-d:#C92A20;--gold:#FFC94A;--mint:#3BE0A6;--muted:#9DB4D6;--round:ui-rounded,"SF Pro Rounded","Nunito","Varela Round","Segoe UI",system-ui,sans-serif}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{-webkit-text-size-adjust:100%;background:#0A1A33}
body{margin:0;min-height:100svh;background:radial-gradient(120% 80% at 50% -10%,#21457F 0%,var(--deep) 38%,var(--night) 78%);background-attachment:fixed;color:var(--snow);font:17px/1.5 var(--round)}
a{color:var(--ice)}
:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
[hidden]{display:none!important}
h1,h2,h3{margin:0;font-family:var(--round);font-weight:900;letter-spacing:-.02em;line-height:1.02}
.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;max-width:1100px;margin:0 auto;position:relative;z-index:5}
.logo{display:inline-flex;align-items:center;gap:8px;font:900 20px/1 var(--round);color:var(--snow);text-decoration:none;letter-spacing:-.02em}
.logo i{width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 30%,#DDEFFF 60%,#A9CBEA);box-shadow:inset -3px -4px 0 rgba(90,130,180,.35)}
.btn{appearance:none;border:0;cursor:pointer;display:inline-flex;justify-content:center;align-items:center;gap:8px;font:900 18px/1 var(--round);padding:18px 26px;border-radius:20px;background:var(--red);color:#fff;box-shadow:0 6px 0 var(--red-d);text-decoration:none;transition:transform .07s,box-shadow .07s;touch-action:manipulation}
.btn:active{transform:translateY(4px);box-shadow:0 2px 0 var(--red-d)}
.btn[disabled]{opacity:.5;cursor:default}
.btn.ice{background:var(--snow);color:var(--night);box-shadow:0 6px 0 #8FB3DA}
.btn.ice:active{box-shadow:0 2px 0 #8FB3DA}
.btn.ghost{background:rgba(255,255,255,.1);color:var(--snow);box-shadow:inset 0 0 0 2px rgba(255,255,255,.22)}
.btn.small{padding:12px 16px;font-size:15px;border-radius:14px}
.btn.wide{width:100%}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:28px;padding:22px;display:grid;gap:14px;backdrop-filter:blur(6px)}
.inp{width:100%;font:800 22px/1.2 var(--round);padding:16px 18px;border-radius:18px;border:3px solid rgba(255,255,255,.18);background:rgba(4,12,28,.45);color:#fff}
.inp::placeholder{color:#6E86AA}
.inp:focus{outline:0;border-color:var(--ice)}
.codeinp{text-transform:uppercase;letter-spacing:.3em;text-align:center;font-size:34px}
.lbl{font:800 15px/1.2 var(--round);color:var(--muted)}
.err{color:#FF8A80;margin:0;min-height:1.3em;font-weight:700;font-size:15px}
.muted{color:var(--muted)}
.toast{position:fixed;left:50%;top:16px;transform:translate(-50%,-140%);background:#fff;color:var(--night);padding:12px 18px;border-radius:16px;font:900 16px/1.2 var(--round);z-index:90;transition:transform .25s cubic-bezier(.2,1.4,.4,1);box-shadow:0 10px 30px -10px rgba(0,0,0,.6);max-width:92vw;text-align:center}
.toast.show{transform:translate(-50%,0)}
canvas.snowfx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
body:before{content:"";position:fixed;left:-10%;right:-10%;top:-25%;height:70vh;pointer-events:none;z-index:0;background:radial-gradient(38% 50% at 28% 45%,rgba(59,224,166,.16),transparent 70%),radial-gradient(34% 46% at 72% 30%,rgba(140,120,255,.18),transparent 70%),radial-gradient(30% 40% at 50% 60%,rgba(120,200,255,.12),transparent 70%);filter:blur(28px);animation:aur 22s ease-in-out infinite alternate}
@keyframes aur{to{transform:translate(5%,4%) scale(1.12)}}
.av{width:var(--z,56px);height:var(--z,56px);position:relative;flex:none;--d:0s}
.av svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 6px 6px rgba(0,0,0,.28))}
.av .bod{animation:avbob 2.8s ease-in-out infinite;animation-delay:var(--d)}
.av .eyes{transform-box:fill-box;transform-origin:center;animation:blink 5.2s infinite;animation-delay:var(--d)}
@keyframes avbob{50%{transform:translateY(-3px)}}
@keyframes blink{0%,95%,100%{transform:scaleY(1)}97%{transform:scaleY(.12)}}
.av.frozen .bod,.av.frozen .eyes{animation:none}
.av.frozen svg{filter:drop-shadow(0 0 10px rgba(191,234,255,.9))}
.icw{display:inline-flex;width:1.15em;height:1.15em;vertical-align:-.18em}
.icw svg{width:100%;height:100%}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

const HELPERS = `
function $(s,r){return (r||document).querySelector(s);}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;}
function toast(m,ms){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove("show");},ms||1600);}
function post(u,b,h){return fetch(u,{method:"POST",headers:Object.assign({"content-type":"application/json"},h||{}),body:JSON.stringify(b||{})}).then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error(j.error||"That didn't work.");e.status=r.status;throw e;}return j;});});}
function stream(url,onEvent,onState){var stop=false;function go(){fetch(url).then(function(res){if(!res.ok||!res.body){if(res.status===404){onEvent("gone",{});stop=true;}throw 0;}onState&&onState(true);var rd=res.body.getReader(),dec=new TextDecoder(),buf="";function pump(){return rd.read().then(function(x){if(x.done)throw 0;buf+=dec.decode(x.value,{stream:true});var parts=buf.split("\\n\\n");buf=parts.pop();parts.forEach(function(p){var ev="message",d="";p.split("\\n").forEach(function(l){if(l.indexOf("event: ")===0)ev=l.slice(7);else if(l.indexOf("data: ")===0)d+=l.slice(6);});if(d){try{onEvent(ev,JSON.parse(d));}catch(e){console.log(e);}}});return pump();});}return pump();}).catch(function(){onState&&onState(false);if(!stop)setTimeout(go,1500);});}go();}
function buzz(p){try{navigator.vibrate&&navigator.vibrate(p);}catch(e){}}
var AC=null;function audio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();}catch(e){}return AC;}
function noise(dur,f0,f1,vol,type){var a=audio();if(!a)return;var n=a.sampleRate*dur,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.5);var s=a.createBufferSource();s.buffer=b;var f=a.createBiquadFilter();f.type=type||"bandpass";f.frequency.setValueAtTime(f0,a.currentTime);f.frequency.exponentialRampToValueAtTime(f1,a.currentTime+dur);var g=a.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(a.destination);s.start();}
function tone(fr,dur,vol,when){var a=audio();if(!a)return;var o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(when||0);o.type="triangle";o.frequency.setValueAtTime(fr,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.15,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.05);}
var SFX={whoosh:function(){noise(.35,400,2400,.5);},splat:function(){noise(.28,900,120,.9,"lowpass");tone(90,.18,.25);},dodge:function(){noise(.3,2600,600,.35);tone(880,.12,.1);tone(1320,.14,.1,.07);},tick:function(){tone(660,.12,.15);},go:function(){tone(988,.3,.18);},win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,.4,.14,i*.11);});},pop:function(){tone(740,.08,.12);}};
function snowfx(cv,dense){var x=cv.getContext("2d"),F=[];function rs(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);}rs();addEventListener("resize",rs);
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var N=dense||70;for(var i=0;i<N;i++)F.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.8+Math.random()*2.6,s:.3+Math.random()*1.1,w:Math.random()*6});
 (function f(t){x.clearRect(0,0,innerWidth,innerHeight);x.fillStyle="rgba(255,255,255,.85)";F.forEach(function(p){p.y+=p.s;p.x+=Math.sin(t/1400+p.w)*.35;if(p.y>innerHeight+5){p.y=-5;p.x=Math.random()*innerWidth;}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();});requestAnimationFrame(f);})(0);}
function livesEl(p){var l=el("span","lives");for(var i=0;i<3;i++)l.appendChild(el("i",i<(p.lives==null?3:p.lives)?"":"gone"));return l;}
function pts(n){return n+(n===1?" pt":" pts");}
function initials(n){return [...n.trim()][0].toUpperCase();}
var ICON={crown:'<svg viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#FFC94A"/></svg>',
target:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
wind:'<svg viewBox="0 0 24 24"><path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3M3 12h7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
snowman:'<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="16.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
flake:'<svg viewBox="0 0 24 24"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'};
function ic(n){var s=document.createElement("span");s.className="icw";s.innerHTML=ICON[n];return s;}
function hx(s){return String(s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";";});}
function dark(h){var n=parseInt(h.slice(1),16),r=(n>>16)*.72|0,g=((n>>8)&255)*.72|0,b=(n&255)*.72|0;return "rgb("+r+","+g+","+b+")";}
function avatar(p,z){var a=document.createElement("div");a.className="av"+(p.bot?" bot":"")+(p.frozen?" frozen":"");if(z)a.style.setProperty("--z",z+"px");a.style.setProperty("--d",(-Math.random()*4).toFixed(2)+"s");
 var c=/^#[0-9a-fA-F]{6}$/.test(p.color)?p.color:"#5B8CFF";
 a.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><g class="bod"><circle cx="50" cy="58" r="34" fill="#F6FBFF"/><path d="M19 66a34 34 0 0 0 62 0a42 42 0 0 1-62 0z" fill="#D7E7F6"/>'
 +'<g class="eyes"><ellipse cx="39" cy="57" rx="3.8" ry="4.8" fill="#1B2540"/><ellipse cx="61" cy="57" rx="3.8" ry="4.8" fill="#1B2540"/></g>'
 +'<circle cx="30" cy="67" r="5.5" fill="#FF8FA3" opacity=".4"/><circle cx="70" cy="67" r="5.5" fill="#FF8FA3" opacity=".4"/>'
 +(p.bot?'<path d="M50 62.5l17 3.5-17 3.5z" fill="#FF8A3D"/><circle cx="50" cy="80" r="2.2" fill="#1B2540"/><circle cx="50" cy="88" r="2.2" fill="#1B2540"/>':'<path d="M43 69q7 6 14 0" fill="none" stroke="#1B2540" stroke-width="2.8" stroke-linecap="round"/>')
 +(p.bot?'<rect x="27" y="10" width="46" height="26" rx="4" fill="#1B2540"/><rect x="17" y="33" width="66" height="9" rx="4.5" fill="#1B2540"/><rect x="27" y="27" width="46" height="6" fill="'+c+'"/>'
 :'<path d="M15 45Q15 12 50 12T85 45z" fill="'+c+'"/><rect x="12" y="38" width="76" height="14" rx="7" fill="'+dark(c)+'"/><text x="50" y="49.5" text-anchor="middle" font-size="12" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">'+hx(initials(p.name))+'</text><circle cx="50" cy="11" r="8.5" fill="#fff"/>')
 +'</g>'+(p.frozen?'<rect x="8" y="4" width="84" height="90" rx="20" fill="#CFEFFF" opacity=".72" stroke="#fff" stroke-width="2.5"/><path d="M20 22l12-7M24 33l7-4M72 84l10-10" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>':'')+'</svg>';
 return a;}
`;

function shell(o: { title: string; body: string; script?: string; nonce: string; css?: string }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no"><meta name="theme-color" content="#0A1A33"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><title>${esc(o.title)}</title><meta name="description" content="A live snowball fight across everyone's phones. Flick to throw, swipe to dodge."><style>${CSS}${o.css || ""}</style></head><body>${o.body}<div class="toast" id="toast" role="status" aria-live="polite"></div>${o.script ? `<script nonce="${o.nonce}">${HELPERS}${o.script}</script>` : ""}</body></html>`;
}

export function messagePage(nonce: string, title: string, text: string) {
  return shell({ title, nonce, body: `<header class="top"><a class="logo" href="/"><i></i>Snowball Fight</a></header><main style="max-width:520px;margin:10vh auto;padding:0 20px"><div class="card"><h1 style="font-size:34px">${esc(title)}</h1><p class="muted" style="margin:0">${esc(text)}</p><a class="btn" href="/">Go to the start</a></div></main>` });
}

/* ---------------- landing ---------------- */
export function landingPage(nonce: string) {
  const css = `
.hero{position:relative;z-index:2;max-width:1100px;margin:0 auto;padding:4vh 20px 30px;display:grid;gap:26px;justify-items:center;text-align:center}
.hero h1{font-size:clamp(58px,17vw,136px);line-height:.86;letter-spacing:-.045em;text-shadow:0 6px 0 rgba(0,0,0,.25)}
.hero h1 .ch{display:inline-block;animation:float 4.5s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-7px) rotate(-1.5deg)}}
.scene{position:relative;width:min(620px,94vw);height:clamp(190px,46vw,250px);margin:6px auto 0;touch-action:manipulation}
.scene .bank{position:absolute;left:-6%;right:-6%;bottom:0;width:112%;height:62%;-webkit-mask-image:linear-gradient(#000 45%,transparent),linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(#000 45%,transparent),linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-composite:intersect}
.kid{position:absolute;bottom:24%;width:clamp(86px,25vw,118px);transform:translateX(-50%);transition:left .35s cubic-bezier(.2,1.4,.4,1)}
.kid .av{--z:100%;width:100%;height:auto;aspect-ratio:1}
.kid.hit .av{animation:wob .55s}
.kid.duck .av{animation:duck .5s}
@keyframes wob{25%{transform:rotate(-14deg) scale(1.08)}75%{transform:rotate(10deg)}}
@keyframes duck{40%{transform:translateY(16px) scaleY(.82)}}
.ball{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 35%,#DCEBFA 70%,#A9C7E6);box-shadow:0 6px 8px -4px rgba(0,0,0,.5);pointer-events:none;z-index:3}
.puff{position:absolute;width:70px;height:70px;margin:-35px 0 0 -35px;pointer-events:none;z-index:4;background:radial-gradient(circle,#fff 0 26%,transparent 28%),radial-gradient(circle at 20% 30%,#fff 0 10%,transparent 11%),radial-gradient(circle at 80% 24%,#fff 0 9%,transparent 10%),radial-gradient(circle at 72% 80%,#fff 0 11%,transparent 12%),radial-gradient(circle at 24% 78%,#fff 0 8%,transparent 9%);animation:puff .7s ease-out forwards}
@keyframes puff{0%{transform:scale(.3)}30%{transform:scale(1.1)}100%{transform:scale(1.25);opacity:0}}
.tapnote{margin:-6px 0 0;font-weight:800;font-size:15px;color:var(--muted)}
.hero h1 span{display:block;color:var(--ice)}
.hero p.lede{font-size:clamp(18px,4.6vw,22px);max-width:26em;margin:0;color:#D6E6FA;font-weight:600}
.big-unused{position:relative;width:min(220px,52vw);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0 22%,#E8F4FF 48%,#B9D7F2 78%,#8DB6DE);box-shadow:inset -14px -18px 0 rgba(80,125,180,.28),0 40px 60px -30px rgba(0,0,0,.7);animation:bob 3.4s ease-in-out infinite;cursor:pointer;border:0}
.big:active{transform:scale(.94)}
@keyframes bob{50%{transform:translateY(-12px) rotate(6deg)}}
.panels{position:relative;z-index:2;display:grid;gap:16px;max-width:860px;margin:0 auto;padding:0 20px}
@media(min-width:760px){.panels{grid-template-columns:1fr 1fr}}
.how{position:relative;z-index:2;max-width:860px;margin:40px auto 0;padding:0 20px 60px;display:grid;gap:14px}
.steps{display:grid;gap:12px}
@media(min-width:760px){.steps{grid-template-columns:repeat(3,1fr)}}
.step{background:rgba(255,255,255,.06);border-radius:24px;padding:20px;display:grid;gap:6px}
.step b{font:900 22px/1.1 var(--round)}
.step .ico{width:64px;height:64px}
.ico .b1{animation:arc 1.8s cubic-bezier(.3,.6,.4,1) infinite}
@keyframes arc{0%{transform:translate(0,0)}60%{transform:translate(30px,-34px)}61%,100%{transform:translate(30px,-34px);opacity:0}}
.ico .b2{animation:swipe 1.6s ease-in-out infinite}
@keyframes swipe{0%,30%{transform:translateX(0)}55%,100%{transform:translateX(-30px);opacity:0}}
.ico .rub{animation:rub 1.4s ease-in-out infinite alternate}
@keyframes rub{to{transform:translate(22px,8px)}}
.splat{position:fixed;width:120px;height:120px;margin:-60px 0 0 -60px;pointer-events:none;z-index:50;background:radial-gradient(circle,#fff 0 30%,rgba(255,255,255,.9) 34%,transparent 36%),radial-gradient(circle at 20% 30%,#fff 0 9%,transparent 10%),radial-gradient(circle at 78% 24%,#fff 0 8%,transparent 9%),radial-gradient(circle at 70% 80%,#fff 0 10%,transparent 11%),radial-gradient(circle at 24% 76%,#fff 0 7%,transparent 8%);animation:splat 1.6s ease-out forwards}
@keyframes splat{0%{transform:scale(.2);opacity:1}12%{transform:scale(1.1)}70%{opacity:1}100%{transform:scale(1.15) translateY(30px);opacity:0}}
.foot{position:relative;z-index:2;text-align:center;color:var(--muted);font-size:14px;padding:0 20px 40px}
`;
  const body = `<canvas class="snowfx" id="fx" aria-hidden="true"></canvas>
<header class="top"><a class="logo" href="/"><i></i>Snowball Fight</a><a class="btn small ghost" href="#join">Join a game</a></header>
<section class="hero">
 <h1 aria-label="Snowball Fight"><span aria-hidden="true" style="display:contents">Snowball</span><span aria-hidden="true">Fight</span></h1>
 <p class="lede">A live snowball fight across everyone's phones. Flick to throw. Swipe to dodge. Get hit and your screen freezes over.</p>
 <div class="scene" id="scene" aria-hidden="true"><svg class="bank" viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 46Q50 18 110 34T230 30T400 38V100H0Z" fill="#DCEBFB"/><path d="M0 62Q90 40 190 56T400 54V100H0Z" fill="#F4FAFF"/></svg></div>
 <p class="tapnote">Tap the snow to throw one yourself</p>
</section>
<section class="panels">
 <form class="card" id="mk" novalidate>
  <h2 style="font-size:28px">Start a game</h2>
  <label class="lbl" for="name">Your name</label>
  <input class="inp" id="name" maxlength="16" autocomplete="given-name" placeholder="Your name">
  <p class="err" id="mkerr" role="alert"></p>
  <button class="btn wide" type="submit" id="mkgo">Start a game</button>
  <button class="btn ice wide" type="button" id="quick">Play now vs 3 snowmen</button>
  <p class="muted" style="margin:0;font-size:14px">Start a game to get a 4-letter code friends can join. On your own? Play the snowmen right now.</p>
 </form>
 <form class="card" id="join" action="/join" method="get">
  <h2 style="font-size:28px">Join a game</h2>
  <label class="lbl" for="code">Game code</label>
  <input class="inp codeinp" id="code" name="code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD" required>
  <button class="btn ice wide" type="submit">Join</button>
  <p class="muted" style="margin:0;font-size:14px">The code is on the host's phone or TV.</p>
 </form>
</section>
<section class="how" aria-label="How to play">
 <h2 style="font-size:30px;text-align:center">How to play</h2>
 <div class="steps">
  <div class="step"><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 52Q26 30 46 16" fill="none" stroke="#FFC94A" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><circle class="b1" cx="14" cy="50" r="8" fill="#F4FAFF"/></svg><b>Flick to throw</b><span class="muted">Drag the snowball toward someone and let go. A dotted line shows who you'll hit.</span></div>
  <div class="step"><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path d="M40 22h14M44 32h14M40 42h14" stroke="#BFEAFF" stroke-width="3" stroke-linecap="round" opacity=".6"/><circle class="b2" cx="34" cy="32" r="10" fill="#F4FAFF"/></svg><b>Swipe to dodge</b><span class="muted">Watch it fly at you from the thrower. When it gets close, swipe.</span></div>
  <div class="step"><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="10" width="48" height="44" rx="10" fill="#CFEFFF" opacity=".55"/><path d="M16 20l8-5M44 48l6-6M18 30l5-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle class="rub" cx="20" cy="34" r="7" fill="#fff" opacity=".9"/></svg><b>Rub off the ice</b><span class="muted">Too slow? It splats and your screen freezes. Rub it clear. Three hits and you're out.</span></div>
 </div>
 <p class="muted" style="text-align:center;margin:6px 0 0">Best with 3 to 10 people in one room, after dinner. Put the game on a TV or laptop so everyone can watch the snowballs fly.</p>
</section>
<p class="foot">Built on Netlify Server for Netlify Unwrapped. No accounts, no app, nothing to install.</p>`;
  const script = `snowfx($("#fx"),80);
/* the hero: three snow-folk having a snowball fight while you read */
(function(){var h=$(".hero h1");[].slice.call(h.childNodes).forEach(function(n){if(n.nodeType===3){var f=document.createDocumentFragment();[].slice.call(n.textContent).forEach(function(ch,i){var s=el("span","ch",ch);s.style.animationDelay=(-i*.35)+"s";f.appendChild(s);});h.replaceChild(f,n);}else{[].slice.call(n.textContent).forEach(function(){});var t=n.textContent;n.textContent="";[].slice.call(t).forEach(function(ch,i){var s=el("span","ch",ch);s.style.animationDelay=(-(i+8)*.35)+"s";n.appendChild(s);});}});})();
var sc=$("#scene"),K=[{name:"Mia",color:"#FF4B3E",x:16},{name:"Jo",color:"#2E8BFF",x:50},{name:"Kai",color:"#19B37B",x:84}].map(function(p){var d=el("div","kid");d.style.left=p.x+"%";d.appendChild(avatar(p));sc.appendChild(d);p.el=d;return p;});
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function centre(e){var r=e.getBoundingClientRect(),s=sc.getBoundingClientRect();return {x:r.left-s.left+r.width/2,y:r.top-s.top+r.height*.45};}
function puff(x,y){var p=el("div","puff");p.style.left=x+"px";p.style.top=y+"px";sc.appendChild(p);setTimeout(function(){p.remove();},720);}
function fly(a,b,dur,done){var ball=el("div","ball");sc.appendChild(ball);var t0=performance.now(),arc=Math.min(90,Math.abs(b.x-a.x)*.35+30);(function f(n){var k=Math.min(1,(n-t0)/dur);ball.style.left=(a.x+(b.x-a.x)*k)+"px";ball.style.top=(a.y+(b.y-a.y)*k-Math.sin(k*Math.PI)*arc)+"px";if(k<1)requestAnimationFrame(f);else{ball.remove();done();}})(t0);}
function react(k,cls){k.el.classList.remove("hit","duck");void k.el.offsetWidth;k.el.classList.add(cls);}
function volley(){if(document.hidden)return setTimeout(volley,1500);var i=Math.floor(Math.random()*3),j=(i+1+Math.floor(Math.random()*2))%3,a=K[i],b=K[j];
 fly(centre(a.el),centre(b.el),700,function(){var c=centre(b.el);if(Math.random()<.6){puff(c.x,c.y);react(b,"hit");}else{react(b,"duck");}});setTimeout(volley,1300+Math.random()*1400);}
if(!reduce)setTimeout(volley,900);
sc.addEventListener("pointerdown",function(e){audio();var s=sc.getBoundingClientRect(),to={x:e.clientX-s.left,y:e.clientY-s.top},from={x:s.width/2,y:s.height+40};SFX.whoosh();
 fly(from,to,450,function(){puff(to.x,to.y);SFX.splat();buzz(30);K.forEach(function(k){var c=centre(k.el);if(Math.hypot(c.x-to.x,c.y-to.y)<60)react(k,"hit");});});});
$("#code").addEventListener("input",function(){this.value=this.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,4);});
$("#quick").addEventListener("click",function(){var n=$("#name").value.trim()||"You",b=this;b.disabled=true;audio();
 post("/api/rooms",{name:n,bots:3}).then(function(r){try{localStorage.setItem("sb:"+r.id,JSON.stringify({pid:r.pid,token:r.token}));}catch(x){}location.href="/play/"+r.id+"#go";}).catch(function(x){$("#mkerr").textContent=x.message;b.disabled=false;});});
$("#mk").addEventListener("submit",function(e){e.preventDefault();var n=$("#name").value.trim(),err=$("#mkerr"),b=$("#mkgo");err.textContent="";if(!n){err.textContent="Add your name.";$("#name").focus();return;}
 b.disabled=true;audio();post("/api/rooms",{name:n}).then(function(r){try{localStorage.setItem("sb:"+r.id,JSON.stringify({pid:r.pid,token:r.token}));}catch(x){}location.href="/play/"+r.id;}).catch(function(x){err.textContent=x.message;b.disabled=false;});});`;
  return shell({ title: "Snowball Fight: a live snowball fight on your phones", body, script, nonce, css });
}

/* ---------------- join ---------------- */
export function joinPage(nonce: string, code: string) {
  const body = `<canvas class="snowfx" id="fx" aria-hidden="true"></canvas><header class="top"><a class="logo" href="/"><i></i>Snowball Fight</a></header>
<main style="position:relative;z-index:2;max-width:480px;margin:4vh auto;padding:0 20px;display:grid;gap:18px">
 <div style="text-align:center"><p class="muted" style="margin:0 0 6px;font-weight:800">Joining game</p><h1 style="font-size:64px;letter-spacing:.12em">${esc(code)}</h1><p class="muted" id="info" style="margin:8px 0 0;font-weight:700"></p></div>
 <form class="card" id="f" novalidate><label class="lbl" for="name">Your name</label><input class="inp" id="name" maxlength="16" autocomplete="given-name" placeholder="Your name"><p class="err" id="err" role="alert"></p><button class="btn wide" id="go" type="submit">Join the fight</button></form>
</main>`;
  const script = `snowfx($("#fx"),50);var CODE=${JSON.stringify(code)};
fetch("/api/code/"+CODE).then(function(r){return r.json().then(function(j){if(!r.ok){$("#info").textContent=j.error;$("#go").disabled=true;return;}$("#info").textContent=j.players===1?"1 player is waiting":j.players+" players are waiting"+(j.phase==="play"?". A round is on, jump right in.":"");});});
$("#name").focus();
$("#f").addEventListener("submit",function(e){e.preventDefault();var n=$("#name").value.trim(),err=$("#err"),b=$("#go");err.textContent="";if(!n){err.textContent="Add your name.";return;}b.disabled=true;audio();
 post("/api/join",{code:CODE,name:n}).then(function(r){try{localStorage.setItem("sb:"+r.id,JSON.stringify({pid:r.pid,token:r.token}));}catch(x){}location.href="/play/"+r.id;}).catch(function(x){err.textContent=x.message;b.disabled=false;});});`;
  return shell({ title: "Join " + code, body, script, nonce });
}

/* ---------------- phone controller ---------------- */
const PLAY_CSS = `
body.playing{overflow:hidden;overscroll-behavior:none;touch-action:none;position:fixed;inset:0}
main.ph{position:relative;z-index:2;max-width:520px;margin:0 auto;padding:0 16px 30px}
.lobby{display:grid;gap:16px}
.codebig{font:900 clamp(64px,22vw,96px)/1 var(--round);letter-spacing:.14em;text-align:center;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.25)}
.plist{display:flex;flex-wrap:wrap;gap:10px;margin:0;padding:0;list-style:none}
.plist li{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);border-radius:999px;padding:5px 14px 5px 5px;font-weight:800}
.plist li.new{animation:popin .45s cubic-bezier(.2,1.6,.4,1)}
@keyframes popin{from{transform:scale(.5);opacity:0}}
.row{display:flex;gap:10px;flex-wrap:wrap}
/* the fight */
.hud{display:flex;justify-content:space-between;align-items:center;padding:6px 2px 10px}
.pill .lives i{width:14px;height:14px}
.pill{background:rgba(255,255,255,.1);border-radius:999px;padding:8px 14px;font:900 18px/1 var(--round);font-variant-numeric:tabular-nums}
.pill.warn{background:var(--red)}
.arena{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:18px 8px;justify-items:center;align-content:start;padding:14px 0 0;min-height:38svh}
.youchip{display:inline-flex;align-items:center;gap:6px;font:900 15px/1 var(--round)}
.aimline{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:4}
.tg.target .av{transform:scale(1.14)}
.tg.target .av svg{filter:drop-shadow(0 0 14px rgba(255,201,74,.95)) drop-shadow(0 6px 6px rgba(0,0,0,.3))}
.tg .av{transition:transform .15s cubic-bezier(.2,1.5,.4,1)}
.tg{appearance:none;border:0;background:none;color:inherit;display:grid;justify-items:center;gap:6px;cursor:pointer;padding:6px;border-radius:20px;font:inherit;touch-action:none}
.tg b{font:800 16px/1.1 var(--round);max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tg small{font:800 13px/1 var(--round);color:var(--muted)}
.tg.aim{background:rgba(255,201,74,.16);box-shadow:inset 0 0 0 2px var(--gold)}
.tg.hitme .av{animation:wob .5s}
@keyframes wob{25%{transform:rotate(-12deg) scale(1.1)}75%{transform:rotate(10deg)}}
.dock{position:fixed;left:0;right:0;bottom:0;height:42svh;display:grid;place-items:center;z-index:3;touch-action:none}
.hint{position:absolute;top:8px;left:24px;right:24px;text-align:center;color:var(--muted);font-weight:800;font-size:15px;pointer-events:none}
.ball{width:118px;height:118px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0 22%,#E8F4FF 48%,#B9D7F2 78%,#8DB6DE);box-shadow:inset -10px -12px 0 rgba(80,125,180,.28),0 22px 30px -16px rgba(0,0,0,.8);touch-action:none;cursor:grab;position:relative}
.ball.reload{animation:reload .9s ease-out}
@keyframes reload{from{transform:scale(.2);opacity:.2}60%{transform:scale(1.08)}}
.ball.cold{opacity:.4}
.flyer{position:fixed;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0 25%,#E2F0FF 55%,#9CC0E4);z-index:20;pointer-events:none}
.pts{position:fixed;font:900 34px/1 var(--round);color:var(--gold);z-index:30;pointer-events:none;text-shadow:0 3px 0 rgba(0,0,0,.3);animation:pts 1s ease-out forwards}
@keyframes pts{to{transform:translateY(-70px);opacity:0}}
/* incoming */
.inc{position:fixed;inset:0;z-index:40;touch-action:none;box-shadow:inset 0 0 0 0 rgba(255,75,62,0);transition:box-shadow .3s}
.inc.near{box-shadow:inset 0 0 90px 10px rgba(255,75,62,.55)}
.inc .who{position:absolute;top:14px;left:50%;transform:translateX(-50%);white-space:nowrap;background:rgba(10,26,51,.85);border-radius:999px;padding:10px 18px;font:900 17px/1.2 var(--round);pointer-events:none;box-shadow:0 8px 20px -8px rgba(0,0,0,.6)}
body.incoming .dock{opacity:0;transition:opacity .2s}
.inc .who span{color:var(--gold)}
.inc .incball{position:fixed;left:0;top:0;width:200px;height:200px;margin:-100px 0 0 -100px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0 22%,#E8F4FF 48%,#B9D7F2 78%,#8DB6DE);box-shadow:inset -16px -18px 0 rgba(80,125,180,.3);will-change:transform;pointer-events:none}
.inc .shadow{position:fixed;left:0;top:0;width:200px;height:40px;margin:-20px 0 0 -100px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.45),rgba(0,0,0,0));pointer-events:none;will-change:transform}
.inc .swipe{position:absolute;left:0;right:0;bottom:16%;text-align:center;font:900 44px/1 var(--round);letter-spacing:.02em;text-shadow:0 4px 0 rgba(0,0,0,.35);opacity:0;transform:scale(.6);transition:opacity .15s,transform .2s cubic-bezier(.2,1.6,.4,1);pointer-events:none}
.inc.near .swipe{opacity:1;transform:none}
.inc .swipe i{display:inline-block;width:16px;height:16px;border:solid #fff;border-width:0 5px 5px 0;transform:rotate(135deg);margin:0 14px 4px;vertical-align:middle;animation:nudge .45s ease-in-out infinite alternate}
.inc .swipe i.r{transform:rotate(-45deg);animation-direction:alternate-reverse}
@keyframes nudge{to{translate:10px 0}}
.inc.gone{pointer-events:none;box-shadow:none}
.splatfx{position:fixed;width:300px;height:300px;margin:-150px 0 0 -150px;z-index:46;pointer-events:none;background:radial-gradient(circle,#fff 0 30%,rgba(255,255,255,.95) 33%,transparent 35%),radial-gradient(circle at 16% 30%,#fff 0 10%,transparent 11%),radial-gradient(circle at 84% 22%,#fff 0 9%,transparent 10%),radial-gradient(circle at 76% 84%,#fff 0 12%,transparent 13%),radial-gradient(circle at 20% 80%,#fff 0 8%,transparent 9%),radial-gradient(circle at 50% 6%,#fff 0 6%,transparent 7%);animation:splatin .35s cubic-bezier(.2,1.5,.4,1) both}
@keyframes splatin{from{transform:scale(.3)}}
.ring{position:absolute;left:50%;bottom:12%;width:92px;height:92px;margin-left:-46px;border-radius:50%;background:conic-gradient(var(--mint) calc(var(--p,0)*1turn),rgba(10,42,74,.18) 0);display:grid;place-items:center;pointer-events:none}
.ring span{width:74px;height:74px;border-radius:50%;background:rgba(255,255,255,.85);display:grid;place-items:center;color:#0A2A4A;font:900 16px/1 var(--round)}
.lives{display:flex;gap:4px;justify-content:center}
.lives i{width:10px;height:10px;border-radius:50%;background:#F4FAFF;box-shadow:inset -2px -2px 0 rgba(80,125,180,.35)}
.lives i.gone{background:rgba(255,255,255,.14);box-shadow:none}
.tg.out{opacity:.38;filter:grayscale(1);pointer-events:none}
.outcard{margin-top:24px;text-align:center;display:grid;gap:8px;justify-items:center}
.outcard h2{font-size:34px}
.frost{position:fixed;inset:0;z-index:45;touch-action:none}
.frost canvas{position:absolute;inset:0;width:100%;height:100%}
.frost .msg{position:absolute;left:0;right:0;top:28%;text-align:center;color:#0A2A4A;font:900 30px/1.15 var(--round);pointer-events:none;text-shadow:0 2px 0 rgba(255,255,255,.6);padding:0 20px}
.frost .msg small{display:block;font-size:19px;margin-top:8px}
.bigtext{position:fixed;left:0;right:0;top:34%;text-align:center;z-index:60;font:900 64px/1 var(--round);pointer-events:none;text-shadow:0 5px 0 rgba(0,0,0,.3);animation:boom .9s ease-out forwards}
@keyframes boom{0%{transform:scale(.4);opacity:0}25%{transform:scale(1.15);opacity:1}80%{opacity:1}100%{transform:scale(1);opacity:0}}
.cd{position:fixed;inset:0;z-index:70;display:grid;place-content:center;justify-items:center;background:rgba(6,14,30,.88);gap:8px}
.cd b{font:900 160px/1 var(--round);animation:tick 1s ease-out infinite}
@keyframes tick{0%{transform:scale(1.5);opacity:0}30%{opacity:1}100%{transform:scale(.9)}}
/* results */
.res{display:grid;gap:14px}
.rank{display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.07);border-radius:20px;padding:10px 14px}
.rank .n{font:900 18px/1 var(--round);width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.12);flex:none}
.rank .n.r1{background:#FFC94A;color:#3A2A00}.rank .n.r2{background:#D8E2EE;color:#24324A}.rank .n.r3{background:#E39A62;color:#3A1C05}
.rank b{flex:1;font-size:19px}
.rank .s{font:900 24px/1 var(--round);color:var(--gold)}
.rank.me{box-shadow:inset 0 0 0 2px var(--gold)}
.awards{display:grid;gap:10px}
.award{display:flex;gap:12px;align-items:center;background:rgba(255,201,74,.12);border-radius:18px;padding:12px 14px;font-weight:800}
.award .icw{width:30px;height:30px;color:var(--gold)}
`;

const GAME_JS = `
var skew=0;function now(){return Date.now()-skew;}
function fmtT(ms){var s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");}
function byId(S,id){for(var i=0;i<S.players.length;i++)if(S.players[i].id===id)return S.players[i];return null;}
function bigText(t,c){var b=el("div","bigtext",t);if(c)b.style.color=c;document.body.appendChild(b);setTimeout(function(){b.remove();},950);}
`;

export function playPage(nonce: string, id: string) {
  const body = `<canvas class="snowfx" id="fx" aria-hidden="true"></canvas>
<header class="top" id="topbar"><a class="logo" href="/"><i></i>Snowball Fight</a><span class="muted" id="conn" style="font-weight:800;font-size:14px"></span></header>
<main class="ph">
 <section class="lobby" id="lobby" hidden>
  <div class="card" style="text-align:center;gap:8px"><span class="lbl">Game code</span><div class="codebig" id="code"></div><span class="muted" style="font-weight:700">Friends go to <b id="host" style="color:#fff"></b> and type it in.</span>
   <div class="row" style="justify-content:center;margin-top:6px"><button class="btn small" id="wa" type="button">Invite on WhatsApp</button><button class="btn small ghost" id="cp" type="button">Copy link</button></div></div>
  <div class="card"><h2 style="font-size:24px" id="ph"></h2><ul class="plist" id="plist"></ul>
   <div class="row" id="hostrow" hidden><button class="btn small ghost" id="bot" type="button">Add a snowman bot</button></div></div>
  <div class="card" id="startcard" hidden><button class="btn wide" id="start" type="button" style="font-size:22px;padding:22px">Start the fight</button><p class="muted" id="startnote" style="margin:0;font-size:14px;text-align:center"></p></div>
  <p class="muted" id="waitnote" style="text-align:center;font-weight:800" hidden></p>
  <div class="card" style="gap:8px"><b style="display:flex;align-items:center;gap:8px"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8 21h8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>Got a TV or laptop?</b><span class="muted" style="font-size:15px">Open <b id="tvurl" style="color:#fff"></b> and type the code to show the whole fight on the big screen.</span></div>
 </section>

 <section id="fight" hidden>
  <div class="hud"><span class="pill" id="timer">1:30</span><span class="youchip" id="you"></span><span class="pill" id="me"></span></div>
  <div class="arena" id="arena" aria-label="Players. Tap one to throw."></div>
  <div class="outcard" id="outcard" hidden><h2>You're a snowman now</h2><p class="muted" style="margin:0;font-weight:700">Out of lives. Watch who's left standing.</p></div>
 </section>

 <section class="res" id="results" hidden>
  <h1 style="font-size:46px;text-align:center" id="restitle"></h1>
  <div id="ranks" style="display:grid;gap:8px"></div>
  <div class="awards" id="awards"></div>
  <button class="btn wide" id="again" type="button" hidden>Play again</button>
  <p class="muted" id="againnote" style="text-align:center;font-weight:800" hidden></p>
 </section>

 <section class="card" id="nojoin" hidden style="margin-top:10vh"><h2>Join from the start page</h2><p class="muted" style="margin:0">This game opens on the phone that joined it. Type the game code to join.</p><a class="btn" href="/#join">Join a game</a></section>
</main>
<svg class="aimline" id="aim" aria-hidden="true"><line id="aimL" x1="0" y1="0" x2="0" y2="0" stroke="#FFC94A" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" opacity="0"/></svg>
<div class="dock" id="dock" hidden><div class="hint" id="hint">Drag the snowball toward someone and let go. Or tap them.</div><div class="ball" id="ball" role="button" tabindex="0" aria-label="Snowball. Flick it toward a player."></div></div>
<div class="inc" id="inc" hidden><div class="shadow" id="incshadow"></div><div class="incball" id="incball"></div><div class="who"><span id="incwho"></span> threw one at you</div><div class="swipe"><i></i>SWIPE<i class="r"></i></div></div>
<div class="frost" id="frost" hidden><canvas id="frostcv"></canvas><div class="msg">Splat!<small id="frostby"></small><small>Rub the ice off</small></div><div class="ring" id="ring"><span id="ringt">0%</span></div></div>
<div class="cd" id="cd" hidden><b id="cdn">3</b><span style="font:900 22px var(--round)">Get ready to throw!</span></div>`;

  const script = `${GAME_JS}
snowfx($("#fx"),40);
var ID=${JSON.stringify(id)},PID="",TOK="",S=null,aim=null,seen={},lastThrowAt=0,incoming=null,myFrozen=false,ended=-1,cdRound=-1;
try{var c=JSON.parse(localStorage.getItem("sb:"+ID)||"null");if(c){PID=c.pid;TOK=c.token;}}catch(e){}
function H(){return {"x-pid":PID,"x-token":TOK};}
if(!PID){$("#nojoin").hidden=false;}else{
 stream("/api/rooms/"+ID+"/events",onEv,function(on){$("#conn").textContent=on?"● Live":"Reconnecting…";$("#conn").style.color=on?"var(--mint)":"var(--muted)";});
}
document.addEventListener("pointerdown",function(){audio();},{once:true});
function onEv(ev,d){
 if(ev==="gone"){$("#nojoin").hidden=false;$("#lobby").hidden=true;return;}
 if(ev==="state"){skew=Date.now()-d.now;S=d;if(!byId(S,PID)){$("#nojoin").hidden=false;$("#lobby").hidden=true;$("#fight").hidden=true;$("#dock").hidden=true;return;}paint();return;}
 if(!S)return;
 if(ev==="joined"&&d.id!==PID){SFX.pop();}
 if(ev==="throw"){skew=Date.now()-d.now;if(d.to===PID)incomingBall(d);var t=$("[data-id='"+d.to+"']");if(t&&d.from!==PID){}}
 if(ev==="dodge"){if(d.to===PID){endIncoming(true);}else if(d.from===PID){toast(byId(S,d.to).name+" dodged it!");}}
 if(ev==="hit"){if(d.to===PID){endIncoming(false);if(d.out){SFX.splat();buzz([300,80,300]);bigText("OUT!","#FF8A80");}else freeze(byId(S,d.from));}else if(d.from===PID){var t=$("[data-id='"+d.to+"']");if(t){t.classList.remove("hitme");void t.offsetWidth;t.classList.add("hitme");var r=t.getBoundingClientRect();pts(r.left+r.width/2,r.top,"+2");}SFX.splat();buzz([40,30,60]);toast(d.out?"You knocked out "+byId(S,d.to).name+"!":"Hit "+byId(S,d.to).name+"!");}}
 if(ev==="miss"&&d.to===PID){endIncoming(true,true);}
 if(ev==="thaw"&&d.id===PID){unfreeze();}
 if(ev==="kicked"&&d.id===PID){location.href="/";}
 if(ev==="out"&&d.id!==PID){var o=byId(S,d.id);if(o)toast(o.name+" is out!",1200);}
}
function pts(x,y,t){var p=el("div","pts",t);p.style.left=(x-20)+"px";p.style.top=y+"px";document.body.appendChild(p);setTimeout(function(){p.remove();},1000);}
var tmr=0;
var autoGo=location.hash==="#go";
function paint(){
 var meP=byId(S,PID),host=S.hostId===PID;
 if(autoGo&&host&&S.phase==="lobby"&&S.players.length>=2){autoGo=false;history.replaceState(null,"",location.pathname);post("/api/rooms/"+ID+"/start",{},H()).catch(function(x){toast(x.message);});}
 var inLobby=S.phase==="lobby",fighting=S.phase==="countdown"||S.phase==="play",over=S.phase==="end";
 $("#lobby").hidden=!inLobby;$("#fight").hidden=!fighting;$("#results").hidden=!over;$("#dock").hidden=S.phase!=="play";
 document.body.classList.toggle("playing",fighting);
 if(inLobby){
  $("#code").textContent=S.code;$("#host").textContent=location.host;$("#tvurl").textContent=location.host+"/tv";
  var link=location.origin+"/j/"+S.code;
  $("#wa").onclick=function(){window.open("https://wa.me/?text="+encodeURIComponent("Snowball fight! Join on your phone, code "+S.code+": "+link),"_blank","noopener");};
  $("#cp").onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(link).then(function(){toast("Link copied");});};
  $("#ph").textContent=S.players.length===1?"Just you so far":S.players.length+" players";
  var ul=$("#plist");ul.textContent="";S.players.forEach(function(p){var li=el("li",seen[p.id]?"":"new");seen[p.id]=1;li.appendChild(avatar(p,34));li.appendChild(document.createTextNode(p.name+(p.id===PID?" (you)":"")));if(p.id===S.hostId)li.appendChild(ic("crown"));ul.appendChild(li);});
  $("#hostrow").hidden=!host;$("#startcard").hidden=!host;$("#waitnote").hidden=host;
  var hp=byId(S,S.hostId);$("#waitnote").textContent="Waiting for "+(hp?hp.name:"the host")+" to start the fight…";
  var enough=S.players.length>=2;$("#start").disabled=!enough;$("#startnote").textContent=enough?"Everyone has 3 lives. Last one standing wins.":"You need at least 2 players. Invite friends or add a snowman bot.";
 }
 if(fighting){paintArena();clearInterval(tmr);tmr=setInterval(tickT,250);tickT();}
 if(S.phase==="countdown"&&cdRound!==S.round){cdRound=S.round;countdown();}
 if(over&&ended!==S.round){ended=S.round;showResults();}
 if(over||inLobby){clearInterval(tmr);hideIncoming();unfreeze();}
 if(meP&&meP.frozen&&!myFrozen&&S.phase==="play")freeze(null);
 if(meP&&!meP.frozen&&myFrozen)unfreeze();
 var mp=$("#me");mp.textContent="";if(meP)mp.appendChild(livesEl(meP));
 $("#outcard").hidden=!(meP&&meP.out&&S.phase==="play");$("#dock").hidden=S.phase!=="play"||!!(meP&&meP.out);
 var yc=$("#you");if(meP){yc.textContent="";yc.appendChild(avatar(meP,30));yc.appendChild(el("span","","You"));}
}
function tickT(){if(!S)return;var t=$("#timer");if(S.phase==="countdown"){t.textContent=fmtT(S.endsAt-S.startsAt);return;}var left=S.endsAt-now();t.textContent=fmtT(left);t.classList.toggle("warn",left<10000);}
function paintArena(){
 var a=$("#arena");a.textContent="";
 var others=S.players.filter(function(p){return p.id!==PID;});
 if(aim&&!byId(S,aim))aim=null;
 others.forEach(function(p){var b=el("button","tg"+(p.id===aim?" aim":""));b.type="button";b.dataset.id=p.id;b.setAttribute("aria-label","Throw at "+p.name);
  b.appendChild(avatar(p,others.length>6?62:others.length>3?78:96));b.appendChild(el("b","",p.name));b.appendChild(livesEl(p));if(p.out)b.classList.add("out");
  b.addEventListener("click",function(){throwAt(p.id,null);});a.appendChild(b);});
}
/* ---- throwing ---- */
var ball=$("#ball"),drag=null;
ball.addEventListener("pointerdown",function(e){e.preventDefault();audio();ball.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,t:performance.now(),lx:e.clientX,ly:e.clientY};});
function aimAt(id){document.querySelectorAll(".tg").forEach(function(t){t.classList.toggle("target",t.dataset.id===id);});var L=$("#aimL");if(!id){L.setAttribute("opacity","0");return;}var t=$(".tg[data-id='"+id+"']");if(!t)return;var r=t.getBoundingClientRect(),br=ball.getBoundingClientRect();L.setAttribute("x1",br.left+br.width/2);L.setAttribute("y1",br.top+br.height/2);L.setAttribute("x2",r.left+r.width/2);L.setAttribute("y2",r.top+r.width/2);L.setAttribute("opacity",".9");}
ball.addEventListener("pointermove",function(e){if(!drag)return;drag.lx=e.clientX;drag.ly=e.clientY;var adx=e.clientX-drag.x,ady=e.clientY-drag.y;aimAt(-ady>20?pickByAngle(adx,ady):null);ball.style.transform="translate("+(e.clientX-drag.x)*.5+"px,"+(e.clientY-drag.y)*.5+"px)";});
ball.addEventListener("pointerup",function(e){if(!drag)return;aimAt(null);var dx=e.clientX-drag.x,dy=e.clientY-drag.y,dt=Math.max(1,performance.now()-drag.t);drag=null;ball.style.transform="";
 if(-dy>40&&(-dy/dt)>.25){var id=pickByAngle(dx,dy);if(id)throwAt(id,{x:e.clientX,y:e.clientY});}else if(Math.abs(dx)<8&&Math.abs(dy)<8){toast("Flick it up toward someone");}});
ball.addEventListener("pointercancel",function(){aimAt(null);drag=null;ball.style.transform="";});
ball.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();var o=S.players.filter(function(p){return p.id!==PID&&!p.frozen;});if(o.length)throwAt((aim&&byId(S,aim)?aim:o[0].id),null);}});
function pickByAngle(dx,dy){var br=ball.getBoundingClientRect(),cx=br.left+br.width/2,cy=br.top+br.height/2,len=Math.hypot(dx,dy),best=null,bs=-2;
 document.querySelectorAll(".tg").forEach(function(t){var r=t.getBoundingClientRect(),tx=r.left+r.width/2-cx,ty=r.top+r.height/2-cy,tl=Math.hypot(tx,ty),cos=(tx*dx+ty*dy)/(tl*len);if(cos>bs){bs=cos;best=t.dataset.id;}});return best;}
function throwAt(id,from){
 if(!S||S.phase!=="play")return;if(myFrozen){toast("You're frozen! Rub the ice off.");return;}
 var p=byId(S,id);if(!p)return;if(p.frozen){toast(p.name+" is frozen. Pick someone else!");return;}
 if(now()-lastThrowAt<S.cooldown){toast("Making a snowball…",700);return;}
 aim=id;lastThrowAt=now();
 var t=$("[data-id='"+id+"']"),br=ball.getBoundingClientRect(),sx=from?from.x:br.left+br.width/2,sy=from?from.y:br.top+br.height/2;
 if(t){var r=t.getBoundingClientRect(),tx=r.left+r.width/2,ty=r.top+r.height/2;var f=el("div","flyer");document.body.appendChild(f);var t0=performance.now();
  (function fly(n){var k=Math.min(1,(n-t0)/380),e=1-Math.pow(1-k,2);f.style.left=(sx+(tx-sx)*e)+"px";f.style.top=(sy+(ty-sy)*e-Math.sin(k*Math.PI)*60)+"px";f.style.transform="scale("+(1-k*.5)+")";if(k<1)requestAnimationFrame(fly);else f.remove();})(t0);}
 SFX.whoosh();buzz(15);ball.classList.remove("reload");void ball.offsetWidth;ball.classList.add("reload");
 document.querySelectorAll(".tg").forEach(function(x){x.classList.toggle("aim",x.dataset.id===id);});
 post("/api/rooms/"+ID+"/throw",{to:id},H()).catch(function(x){toast(x.message);});
}
/* ---- incoming: you watch it fly at you from the thrower ---- */
var incRaf=0,ballPos=null;
function incomingBall(d){
 if(myFrozen||!S)return;var me=byId(S,PID);if(me&&me.out)return;incoming=d;document.querySelectorAll(".bigtext").forEach(function(x){x.remove();});
 var from=byId(S,d.from);$("#incwho").textContent=from?from.name:"Someone";
 var inc=$("#inc"),b=$("#incball"),sh=$("#incshadow");document.body.classList.add("incoming");inc.hidden=false;inc.classList.remove("gone","near");b.style.transition="none";b.style.opacity="1";
 var t=$(".tg[data-id='"+d.from+"']"),r=t?t.getBoundingClientRect():{left:innerWidth/2-30,top:80,width:60,height:60};
 var sx=r.left+r.width/2,sy=r.top+r.height*.4,ex=innerWidth/2+(Math.random()*60-30),ey=innerHeight*.58,gy=innerHeight*.86;
 SFX.whoosh();buzz(25);
 var land=d.land-skew,start=Date.now(),dur=Math.max(300,land-start);cancelAnimationFrame(incRaf);
 (function f(){var k=Math.min(1,(Date.now()-start)/dur),e=k*k,x=sx+(ex-sx)*k,y=sy+(ey-sy)*e-Math.sin(k*Math.PI)*80,sc=.12+e*1.15;
  ballPos={x:x,y:y};b.style.transform="translate("+x+"px,"+y+"px) scale("+sc+")";sh.style.transform="translate("+x+"px,"+gy+"px) scale("+(.15+e*1.1)+")";sh.style.opacity=String(.2+e*.8);
  if(k>.55&&!inc.classList.contains("near")){inc.classList.add("near");buzz([40,30,40]);}
  if(k<1)incRaf=requestAnimationFrame(f);else{var t0=Date.now();(function hold(){if(!incoming)return;var w=Math.sin((Date.now()-t0)/40)*4;b.style.transform="translate("+(x+w)+"px,"+y+"px) scale(1.3)";incRaf=requestAnimationFrame(hold);})();}})();
}
var sw=null,inc=$("#inc");
inc.addEventListener("pointerdown",function(e){e.preventDefault();sw={x:e.clientX,y:e.clientY,t:performance.now()};});
inc.addEventListener("pointermove",function(e){if(!sw||!incoming)return;var dx=e.clientX-sw.x,dy=e.clientY-sw.y;if(Math.hypot(dx,dy)>55){dodge(dx,dy);sw=null;}});
inc.addEventListener("pointerup",function(){sw=null;});
document.addEventListener("keydown",function(e){if(incoming&&/Arrow/.test(e.key))dodge(e.key==="ArrowLeft"?-1:1,0);});
function dodge(dx,dy){if(!incoming)return;var d=incoming;
 post("/api/rooms/"+ID+"/dodge",{id:d.id},H()).then(function(r){if(!r.ok&&r.why==="early")toast("Wait till it's close!",900);}).catch(function(){});}
function endIncoming(dodged,miss){if(!incoming)return;incoming=null;cancelAnimationFrame(incRaf);var i=$("#inc"),b=$("#incball"),p=ballPos||{x:innerWidth/2,y:innerHeight/2};
 i.classList.remove("near");i.classList.add("gone");
 if(dodged){b.style.transition="transform .35s ease-in,opacity .35s";b.style.transform="translate("+(p.x+(Math.random()<.5?-1:1)*innerWidth)+"px,"+(p.y-120)+"px) scale(.9)";b.style.opacity="0";if(!miss){SFX.dodge();buzz(20);bigText("DODGED!","#3BE0A6");}}
 else{b.style.opacity="0";}
 setTimeout(function(){i.hidden=true;document.body.classList.remove("incoming");},360);}
function hideIncoming(){incoming=null;cancelAnimationFrame(incRaf);$("#inc").hidden=true;document.body.classList.remove("incoming");}
/* ---- splat, then the frost spreads from where it hit; rub it off ---- */
var rubbed=0,frozeAt=0,NEED=1300;
function freeze(by){if(myFrozen)return;myFrozen=true;frozeAt=Date.now();rubbed=0;SFX.splat();buzz([200,60,120]);
 var p=ballPos||{x:innerWidth/2,y:innerHeight*.55};var sp=el("div","splatfx");sp.style.left=p.x+"px";sp.style.top=p.y+"px";document.body.appendChild(sp);
 $("#frostby").textContent=by?"from "+by.name:"";var f=$("#frost"),cv=$("#frostcv");f.hidden=false;setRing(0);
 cv.width=innerWidth;cv.height=innerHeight;var x=cv.getContext("2d"),R=Math.hypot(innerWidth,innerHeight),t0=performance.now();
 var flakes=[];for(var i=0;i<80;i++)flakes.push([Math.random()*innerWidth,Math.random()*innerHeight,8+Math.random()*26]);
 (function grow(n){var k=Math.max(0,Math.min(1,((n||performance.now())-t0)/650));x.globalCompositeOperation="source-over";x.clearRect(0,0,innerWidth,innerHeight);x.save();x.beginPath();x.arc(p.x,p.y,40+k*R,0,7);x.clip();
  var g=x.createRadialGradient(p.x,p.y,20,p.x,p.y,R);g.addColorStop(0,"rgba(255,255,255,.98)");g.addColorStop(.45,"rgba(214,240,255,.95)");g.addColorStop(1,"rgba(160,210,245,.96)");x.fillStyle=g;x.fillRect(0,0,innerWidth,innerHeight);
  x.strokeStyle="rgba(255,255,255,.9)";x.lineWidth=1.4;flakes.forEach(function(fl){for(var q=0;q<6;q++){var a=q*Math.PI/3;x.beginPath();x.moveTo(fl[0],fl[1]);x.lineTo(fl[0]+Math.cos(a)*fl[2],fl[1]+Math.sin(a)*fl[2]);x.stroke();}});x.restore();
  if(k<1&&myFrozen)requestAnimationFrame(grow);else{x.globalCompositeOperation="destination-out";sp.remove();}})(t0);}
function setRing(v){$("#ring").style.setProperty("--p",v);$("#ringt").textContent=Math.round(v*100)+"%";}
var fr=$("#frost"),last=null;
fr.addEventListener("pointerdown",function(e){e.preventDefault();last={x:e.clientX,y:e.clientY};});
fr.addEventListener("pointermove",function(e){if(!last||!myFrozen)return;var x=$("#frostcv").getContext("2d");if(x.globalCompositeOperation!=="destination-out")return;x.lineWidth=64;x.lineCap="round";x.shadowBlur=26;x.shadowColor="#000";x.beginPath();x.moveTo(last.x,last.y);x.lineTo(e.clientX,e.clientY);x.stroke();
 var dd=Math.hypot(e.clientX-last.x,e.clientY-last.y);rubbed+=dd;last={x:e.clientX,y:e.clientY};if(rubbed>0){setRing(Math.min(1,rubbed/NEED));if(Math.random()<.25)tone(1200+Math.random()*600,.05,.03);}
 if(rubbed>NEED&&Date.now()-frozeAt>1250){rubbed=-1e9;post("/api/rooms/"+ID+"/thaw",{},H()).catch(function(){rubbed=NEED-100;});}});
fr.addEventListener("pointerup",function(){last=null;});
function unfreeze(){if(!myFrozen)return;myFrozen=false;$("#frost").hidden=true;document.querySelectorAll(".splatfx").forEach(function(x){x.remove();});SFX.pop();}
/* ---- round start and end ---- */
function countdown(){var cd=$("#cd"),n=$("#cdn");cd.hidden=false;(function step(){var left=S.startsAt-now();if(left<=0||S.phase!=="countdown"&&S.phase!=="play"){cd.hidden=true;if(S.phase==="play"||left<=0){SFX.go();buzz(80);bigText("THROW!","#FFC94A");}return;}var v=Math.ceil(left/1000);if(n.textContent!==String(v)){n.textContent=String(v);n.style.animation="none";void n.offsetWidth;n.style.animation="";SFX.tick();buzz(25);}setTimeout(step,80);})();}
var AW={sharpshooter:["target","Sharpshooter","most hits"],untouchable:["wind","Untouchable","most dodges"],snowman:["flake","Human snowman","got hit the most"]};
function showResults(){
 var R=S.results;if(!R)return;var rk=$("#ranks");rk.textContent="";
 var mine=R.ranking.indexOf(PID);$("#restitle").textContent=mine===0?"Last one standing!":"Round over!";if(mine===0)SFX.win();
 R.ranking.forEach(function(id,i){var p=byId(S,id);if(!p)return;var r=el("div","rank"+(id===PID?" me":""));r.appendChild(el("span","n r"+(i+1),String(i+1)));r.appendChild(avatar(p,40));r.appendChild(el("b","",p.name+(id===PID?" (you)":"")));r.appendChild(el("span","s",String(p.score)));rk.appendChild(r);});
 var aw=$("#awards");aw.textContent="";Object.keys(AW).forEach(function(k){var a=R.awards[k];if(!a)return;var p=byId(S,a.id);if(!p)return;var d=el("div","award");d.appendChild(ic(AW[k][0]));d.appendChild(el("span","",AW[k][1]+": "+p.name+" ("+AW[k][2]+")"));aw.appendChild(d);});
 var host=S.hostId===PID;$("#again").hidden=!host;$("#againnote").hidden=host;var hp=byId(S,S.hostId);$("#againnote").textContent="Waiting for "+(hp?hp.name:"the host")+" to start another round…";
}
$("#start").addEventListener("click",function(){audio();var b=this;b.disabled=true;post("/api/rooms/"+ID+"/start",{},H()).catch(function(x){toast(x.message);}).then(function(){b.disabled=false;});});
$("#again").addEventListener("click",function(){audio();post("/api/rooms/"+ID+"/start",{},H()).catch(function(x){toast(x.message);});});
$("#bot").addEventListener("click",function(){post("/api/rooms/"+ID+"/bot",{},H()).catch(function(x){toast(x.message);});});
`;
  return shell({ title: "Snowball Fight", body, script, nonce, css: PLAY_CSS });
}

/* ---------------- the big screen ---------------- */
export function tvPage(nonce: string, id: string) {
  const css = `
body{overflow:hidden}
.tv{position:fixed;inset:0;z-index:2}
.tvtop{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;padding:2vh 3vw;z-index:5}
.tvtop .logo{font-size:clamp(18px,2.2vw,30px)}
.tvtop .logo i{width:clamp(24px,2.6vw,38px);height:clamp(24px,2.6vw,38px)}
.clock{font:900 clamp(34px,5vw,72px)/1 var(--round);font-variant-numeric:tabular-nums;background:rgba(255,255,255,.1);border-radius:24px;padding:.2em .5em}
.clock.warn{background:var(--red)}
.joinbox{font:800 clamp(16px,1.6vw,24px)/1.2 var(--round);text-align:right;color:var(--muted)}
.joinbox b{display:block;color:#fff;font-size:clamp(30px,4vw,60px);letter-spacing:.14em}
.field{position:absolute;inset:0}
.pl{position:absolute;transform:translate(-50%,-50%);display:grid;justify-items:center;gap:.6vh;transition:left .6s cubic-bezier(.2,1.3,.4,1),top .6s cubic-bezier(.2,1.3,.4,1)}
.pl .av{--z:clamp(90px,11vw,170px)}
.pl b{font:900 clamp(16px,1.7vw,28px)/1 var(--round);text-shadow:0 2px 0 rgba(0,0,0,.4)}
.pl small{font:900 clamp(15px,1.5vw,24px)/1 var(--round);color:var(--gold)}
.pl.hit .av{animation:wob .5s}
.pl.out{opacity:.35;filter:grayscale(1)}
.pl .lives i{width:16px;height:16px}
@keyframes wob{25%{transform:rotate(-14deg) scale(1.15)}75%{transform:rotate(10deg)}}
.sb{position:absolute;width:clamp(30px,3vw,52px);height:clamp(30px,3vw,52px);margin:calc(clamp(30px,3vw,52px)/-2) 0 0 calc(clamp(30px,3vw,52px)/-2);border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0 25%,#E2F0FF 55%,#9CC0E4);box-shadow:0 10px 18px -8px rgba(0,0,0,.6);z-index:4;pointer-events:none}
.burst{position:absolute;width:clamp(110px,12vw,220px);height:clamp(110px,12vw,220px);transform:translate(-50%,-50%);pointer-events:none;z-index:6;background:radial-gradient(circle,#fff 0 28%,transparent 30%),radial-gradient(circle at 18% 30%,#fff 0 9%,transparent 10%),radial-gradient(circle at 80% 22%,#fff 0 8%,transparent 9%),radial-gradient(circle at 72% 82%,#fff 0 10%,transparent 11%),radial-gradient(circle at 22% 78%,#fff 0 7%,transparent 8%);animation:burst .8s ease-out forwards}
@keyframes burst{0%{transform:translate(-50%,-50%) scale(.2)}20%{transform:translate(-50%,-50%) scale(1.1)}100%{transform:translate(-50%,-50%) scale(1.3);opacity:0}}
.tag{position:absolute;transform:translate(-50%,-50%);font:900 clamp(22px,2.6vw,44px)/1 var(--round);z-index:7;pointer-events:none;text-shadow:0 3px 0 rgba(0,0,0,.4);animation:tagup 1.1s ease-out forwards;white-space:nowrap}
@keyframes tagup{0%{transform:translate(-50%,-30%) scale(.5);opacity:0}20%{transform:translate(-50%,-60%) scale(1.1);opacity:1}100%{transform:translate(-50%,-160%);opacity:0}}
.center{position:absolute;left:50%;top:43%;transform:translate(-50%,-50%);text-align:center;z-index:3;display:grid;gap:2vh;justify-items:center}
.center h1{font-size:clamp(48px,8vw,140px)}
.center .huge{font:900 clamp(90px,16vw,260px)/1 var(--round);letter-spacing:.12em;text-shadow:0 8px 0 rgba(0,0,0,.25)}
.center p{margin:0;font:800 clamp(18px,2vw,32px)/1.3 var(--round);color:#D6E6FA}
.board{position:absolute;right:2vw;top:16vh;display:grid;gap:.6vh;z-index:5;min-width:clamp(180px,18vw,320px)}
.board div{display:flex;justify-content:space-between;gap:1vw;background:rgba(255,255,255,.08);border-radius:14px;padding:.6vh 1vw;font:800 clamp(14px,1.4vw,22px)/1.2 var(--round)}
.board span{color:var(--gold)}
.pick{position:fixed;inset:0;display:grid;place-items:center;z-index:9}
`;
  const body = `<canvas class="snowfx" id="fx" aria-hidden="true"></canvas>
<div class="tv">
 <div class="tvtop"><a class="logo" href="/"><i></i>Snowball Fight</a><span class="clock" id="clock" hidden></span><div class="joinbox" id="joinbox"><span id="jhost"></span><b id="jcode"></b></div></div>
 <div class="field" id="field"></div>
 <div class="center" id="center"></div>
 <div class="board" id="board" hidden></div>
</div>`;
  const script = `${GAME_JS}
snowfx($("#fx"),120);
var ID=${JSON.stringify(id)},S=null,pos={},cdR=-1,endR=-1;
document.addEventListener("pointerdown",function(){audio();});
stream("/api/rooms/"+ID+"/events",function(ev,d){
 if(ev==="gone"){$("#center").textContent="This game has ended.";return;}
 if(ev==="state"){skew=Date.now()-d.now;S=d;paint();return;}
 if(!S)return;
 if(ev==="throw"){skew=Date.now()-d.now;fly(d);}
 if(ev==="hit"){var p=pos[d.to];if(p){burst(p.x,p.y);tag(p.x,p.y,d.out?"OUT!":"SPLAT!",d.out?"#FF8A80":"#fff");shake(d.to);}SFX.splat();}
 if(ev==="dodge"){var p=pos[d.to];if(p)tag(p.x,p.y,"DODGED!","#3BE0A6");SFX.dodge();}
 if(ev==="joined"){SFX.pop();}
});
function layout(){var W=innerWidth,Hh=innerHeight,n=S.players.length;
 if(S.phase!=="play"){var gap=Math.min(W*.8/Math.max(n,1),180),x0=W*.44-gap*(n-1)/2;S.players.forEach(function(p,i){pos[p.id]={x:x0+i*gap,y:Hh*.86};});return;}
 var cx=W*.44,cy=Hh*.56,rx=W*.34,ry=Hh*.3;S.players.forEach(function(p,i){var a=-Math.PI/2+i*2*Math.PI/Math.max(n,1);pos[p.id]={x:cx+Math.cos(a)*rx,y:cy+Math.sin(a)*ry};});}
function paint(){
 var f=$("#field"),c=$("#center"),lobby=S.phase==="lobby";
 $("#jhost").textContent=location.host;$("#jcode").textContent=S.code;
 $("#joinbox").hidden=false;$("#clock").hidden=!(S.phase==="play"||S.phase==="countdown");
 layout();
 var keep={};S.players.forEach(function(p){keep[p.id]=1;var d=f.querySelector("[data-id='"+p.id+"']");if(!d){d=el("div","pl");d.dataset.id=p.id;f.appendChild(d);SFX.pop();}
  d.textContent="";d.appendChild(avatar(p));d.appendChild(el("b","",p.name));if(!lobby)d.appendChild(livesEl(p));d.classList.toggle("out",!!p.out);var q=pos[p.id];d.style.left=q.x+"px";d.style.top=q.y+"px";});
 f.querySelectorAll(".pl").forEach(function(d){if(!keep[d.dataset.id])d.remove();});
 c.textContent="";
 if(lobby){c.appendChild(el("p","","Grab your phone and go to"));var h=el("h1","",location.host);h.style.fontSize="clamp(28px,4vw,64px)";c.appendChild(h);c.appendChild(el("p","","then type"));c.appendChild(el("div","huge",S.code));c.appendChild(el("p","",S.players.length+(S.players.length===1?" player":" players")+" in. The host starts the fight on their phone."));}
 if(S.phase==="countdown"&&cdR!==S.round){cdR=S.round;cdown();}
 if(S.phase!=="play"){document.querySelectorAll(".sb").forEach(function(x){x.remove();});pending={};}
 if(S.phase==="end"&&endR!==S.round){endR=S.round;results();}
 if(S.phase==="end")results();
 var b=$("#board");b.hidden=S.phase!=="play";b.textContent="";[].concat(S.players).sort(function(a,b){return b.score-a.score;}).slice(0,6).forEach(function(p){var r=el("div");r.appendChild(el("b","",p.name));r.appendChild(el("span","",String(p.score)));b.appendChild(r);});
}
setInterval(function(){if(!S)return;var k=$("#clock");if(S.phase==="play"){var left=S.endsAt-now();k.textContent=fmtT(left);k.classList.toggle("warn",left<10000);}else if(S.phase==="countdown")k.textContent=fmtT(S.endsAt-S.startsAt);},250);
function cdown(){var c=$("#center");(function step(){if(S.phase!=="countdown"){c.textContent="";SFX.go();return;}var v=Math.ceil((S.startsAt-now())/1000);c.textContent="";if(v>0){var h=el("div","huge",String(v));c.appendChild(h);c.appendChild(el("p","","Get ready to throw!"));}setTimeout(step,200);})();}
function fly(d){var a=pos[d.from],b=pos[d.to];if(!a||!b)return;SFX.whoosh();var s=el("div","sb");$("#field").appendChild(s);var land=d.land-skew,start=Date.now(),dur=Math.max(200,land-start),arc=Math.min(260,Math.hypot(b.x-a.x,b.y-a.y)*.35);
 (function f(){var k=Math.min(1,(Date.now()-start)/dur);s.style.left=(a.x+(b.x-a.x)*k)+"px";s.style.top=(a.y+(b.y-a.y)*k-Math.sin(k*Math.PI)*arc)+"px";s.style.transform="scale("+(1+Math.sin(k*Math.PI)*.6)+")";if(k<1)requestAnimationFrame(f);else{s.style.transform="scale(1.3)";var t0=Date.now();(function wait(){if(!S||Date.now()-t0>S.window+300){s.remove();return;}s.style.marginLeft=(Math.random()*6-3-15)+"px";requestAnimationFrame(wait);})();pending[d.id]=s;}})();}
var pending={};
function burst(x,y){var b=el("div","burst");b.style.left=x+"px";b.style.top=y+"px";$("#field").appendChild(b);setTimeout(function(){b.remove();},850);Object.keys(pending).forEach(function(k){pending[k].remove();delete pending[k];});}
function tag(x,y,t,c){var g=el("div","tag",t);g.style.left=x+"px";g.style.top=(y-60)+"px";g.style.color=c;$("#field").appendChild(g);setTimeout(function(){g.remove();},1150);Object.keys(pending).forEach(function(k){pending[k].remove();delete pending[k];});}
function shake(id){var d=$("[data-id='"+id+"']");if(d){d.classList.remove("hit");void d.offsetWidth;d.classList.add("hit");}}
function results(){var c=$("#center");c.textContent="";var R=S.results;if(!R)return;var w=byId(S,R.ranking[0]);c.appendChild(el("p","","Round over!"));var h=el("h1","",(w?w.name:"")+" wins!");c.appendChild(h);
 var AW={sharpshooter:"Sharpshooter",untouchable:"Untouchable",snowman:"Human snowman"};Object.keys(AW).forEach(function(k){var a=R.awards[k];var p=a&&byId(S,a.id);if(p)c.appendChild(el("p","",AW[k]+": "+p.name));});
 if(endR===S.round&&!results.done){results.done=S.round;SFX.win();}}
addEventListener("resize",function(){if(S)paint();});
`;
  return shell({ title: "Snowball Fight on the big screen", body, script, nonce, css });
}

export function tvPickPage(nonce: string) {
  const body = `<canvas class="snowfx" id="fx" aria-hidden="true"></canvas><header class="top"><a class="logo" href="/"><i></i>Snowball Fight</a></header>
<main style="position:relative;z-index:2;max-width:520px;margin:8vh auto;padding:0 20px"><form class="card" id="f" novalidate><h1 style="font-size:40px">Show the fight on this screen</h1><p class="muted" style="margin:0">Type the 4-letter code from the host's phone.</p><input class="inp codeinp" id="code" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="ABCD"><p class="err" id="err" role="alert"></p><button class="btn wide" type="submit">Show it</button></form></main>`;
  const script = `snowfx($("#fx"),60);$("#code").focus();$("#code").addEventListener("input",function(){this.value=this.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,4);});
$("#f").addEventListener("submit",function(e){e.preventDefault();var c=$("#code").value;fetch("/api/code/"+c).then(function(r){return r.json().then(function(j){if(!r.ok){$("#err").textContent=j.error;return;}location.href="/tv/"+j.id;});});});`;
  return shell({ title: "Show Snowball Fight on a TV", body, script, nonce });
}
