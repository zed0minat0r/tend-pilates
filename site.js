/* Equipment explorer content.
   PHOTO SLOTS: reformer.jpg and cadillac.jpg are HERS (from tendpilates.com). spine.jpg and mat.jpg are real
   STOCK photos (Pexels, not her studio): save her photo over the same file name in img/ and it appears. "pos" picks which part of a
   photo shows in the square frame (left-right%, top-bottom%); delete it for a new photo that is already square. */
const EQUIP = [
  {k:"Reformer", img:"img/reformer-use.jpg", pos:"50% 50%", alt:"A reformer session with the feet in the straps", kicker:"The heart of the studio",
   p:"A sliding carriage on springs. The resistance can be made lighter or heavier for every exercise, so it supports a beginner and challenges an athlete on the same machine.",
   good:["Full-body strength","Core control","Alignment","Low impact"]},
  {k:"Cadillac", img:"img/cadillac.jpg", pos:"50% 33%", alt:"The Cadillac at Tend Pilates, with its trapeze and push-through bar", kicker:"Support and stretch",
   p:"A raised table inside a frame of bars and springs. It can assist a movement you are not ready to do alone, or add resistance when you are, which makes it a favourite for rehab and deep stretching.",
   good:["Mobility","Spinal articulation","Rehab friendly","Flexibility"]},
  {k:"Chair", img:"img/chair.jpg", pos:"50% 38%", alt:"The Pilates chair at Tend Pilates", kicker:"Small but mighty",
   p:"A compact seat with a pedal on springs that you press with your hands or feet. Working seated or standing, you build strength and balance in positions close to everyday life.",
   good:["Leg strength","Balance","Core control","Stability"]},
  {k:"Spine corrector", img:"img/spine.jpg?v=2", pos:"16% 50%", alt:"A side bend over a Pilates spine corrector", kicker:"Shape for the spine",
   p:"A curved, padded arc that supports the back through extension and side bending. It opens the chest, frees the spine and strengthens the muscles that hold good posture.",
   good:["Posture","Back extension","Chest opening","Core"]},
  {k:"Mat", img:"img/mat.jpg?v=2", pos:"45% 50%", alt:"A Pilates teaser on the mat", kicker:"Where it all began",
   p:"The original Pilates work, using only your body and a few small props. Mat sessions build the control and awareness everything else is built on, and give you exercises to take home.",
   good:["Foundations","Body awareness","Home practice","Breath"]},
];

(()=>{
  const splash=document.getElementById("splash"), hero=document.getElementById("hero");
  if(splash && hero){ const enter=()=>{ splash.classList.add("out"); document.body.classList.remove("locked"); setTimeout(()=>hero.classList.add("go"),700); setTimeout(()=>splash.remove(),2600); };
  if(document.body.classList.contains("locked")) document.getElementById("enter").addEventListener("click",enter);
  else { splash.remove(); requestAnimationFrame(()=>hero.classList.add("go")); } }   // came from another page: no intro again
  document.getElementById("yr").textContent=new Date().getFullYear();

  // reveal on scroll
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
  document.querySelectorAll(".rv,.portrait,.card,.postcard").forEach(el=>io.observe(el));

  // quote band parallax, gentle
  const band=document.querySelector(".band"); if(band){ const bimg=band.querySelector(".bandimg");
  const par=()=>{ const r=band.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return;
    const k=(r.top+r.height/2-innerHeight/2)/innerHeight; bimg.style.transform=`translateY(${k*-60}px)`; };
  addEventListener("scroll",()=>requestAnimationFrame(par),{passive:true}); par(); }

  // count-up stats
  const co=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting) return; co.unobserve(e.target);
    const el=e.target, to=+el.dataset.count, plus=el.dataset.plus?"+":"", end=to+plus; let t0=0;
    const step=t=>{ if(!t0) t0=t; const k=Math.min(1,(t-t0)/1400), v=Math.round(to*(1-Math.pow(1-k,3))); el.textContent=k===1?end:v; if(k<1) requestAnimationFrame(step); };
    requestAnimationFrame(step); setTimeout(()=>{ el.textContent=end; },2200);   // whatever happens, it lands on the real number
  }),{threshold:.2});
  document.querySelectorAll("[data-count]").forEach(el=>co.observe(el));

  // breathing word follows the circle (8s cycle)
  const bw=document.getElementById("bw"); let inh=true; if(bw){
  setInterval(()=>{ inh=!inh; bw.style.opacity=0; setTimeout(()=>{ bw.textContent=inh?"breathe in":"breathe out"; bw.style.opacity=1; },300); },4000);
  bw.style.transition="opacity .3s"; }

  // equipment explorer
  if(document.getElementById("tabs")){ const tabs=document.getElementById("tabs"), pics=document.getElementById("pics"), txt=document.getElementById("txt"), num=document.getElementById("num");
  EQUIP.forEach((e,i)=>{
    const im=new Image(); im.src=e.img; im.alt=e.alt; im.loading="lazy"; if(e.pos) im.style.objectPosition=e.pos; pics.appendChild(im);
    tabs.children[i].addEventListener("click",()=>{show(i);hold=Date.now()});   // the tabs themselves are in equipment.html, same order as EQUIP
  });
  let cur=-1, hold=0;
  const words=e=>`<span class="kicker">${e.kicker}</span><h3>${e.k}</h3><p>${e.p}</p><div class="chips">${e.good.map(g=>`<span>${g}</span>`).join("")}</div>`;
  // the text area keeps the height of its longest entry, so switching equipment never moves the page below
  const hold1=()=>{ const t=txt.cloneNode(false); t.removeAttribute("id"); t.style.cssText="position:absolute;visibility:hidden;left:0;top:0;min-height:0;width:"+txt.offsetWidth+"px"; txt.parentNode.appendChild(t);
    let h=0; EQUIP.forEach(e=>{ t.innerHTML=words(e); h=Math.max(h,t.offsetHeight); }); t.remove(); txt.style.minHeight=h+"px"; };
  const show=i=>{
    if(i===cur) return; cur=i; const e=EQUIP[i];
    [...tabs.children].forEach((b,k)=>b.setAttribute("aria-selected",k===i));
    [...pics.querySelectorAll("img")].forEach((im,k)=>im.classList.toggle("on",k===i));
    num.textContent=String(i+1).padStart(2,"0");
    txt.classList.add("swap");
    setTimeout(()=>{ txt.innerHTML=words(e); txt.classList.remove("swap"); }, cur===i&&txt.innerHTML?260:0);
  };
  show(0);
  let tw=0; const refit=()=>{ if(innerWidth!==tw){ tw=innerWidth; hold1(); } }; refit(); addEventListener("resize",refit); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(hold1);
  let vis=false; new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.4}).observe(pics);
  setInterval(()=>{ if(vis && !document.hidden && Date.now()-hold>9000) show((cur+1)%EQUIP.length); },7000); }

  // first-session line draws with scroll; dots light as it passes
  const steps=document.getElementById("steps"); if(steps){ const fill=document.getElementById("fill"), items=[...steps.querySelectorAll(".step")];
  const draw=()=>{
    const r=steps.getBoundingClientRect(), mid=innerHeight*.62;
    const h=Math.max(0,Math.min(r.height-16, mid-r.top)); fill.style.height=h+"px";
    items.forEach(s=>{ const d=s.querySelector(".dot").getBoundingClientRect(); s.classList.toggle("lit", d.top+28 < mid); });
  };
  addEventListener("scroll",()=>requestAnimationFrame(draw),{passive:true}); addEventListener("resize",draw); draw(); }

  // FAQ: animate open AND close (same as noymi-cleaning)
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("details.faq").forEach(d=>{
    const sum=d.querySelector("summary"), ans=d.querySelector(".ans"), inner=d.querySelector(".ans-in"); let anim=null;
    sum.addEventListener("click",e=>{
      e.preventDefault(); if(anim) anim.cancel();
      const opening=!d.open; if(opening) d.open=true;
      const h=ans.scrollHeight;
      if(reduce){ if(!opening) d.open=false; return; }
      anim=ans.animate([{height:(opening?0:h)+"px",opacity:opening?0:1},{height:(opening?h:0)+"px",opacity:opening?1:0}],{duration:opening?420:320,easing:"cubic-bezier(.2,.8,.2,1)"});
      inner.animate([{transform:opening?"translateY(-8px)":"none"},{transform:opening?"none":"translateY(-6px)"}],{duration:opening?420:320,easing:"cubic-bezier(.2,.8,.2,1)"});
      anim.onfinish=()=>{ if(!opening) d.open=false; anim=null; };
    });
  });
})();

/* ── IN-PAGE LINKS (Book button etc.): one eased glide to the exact section top, just under the sticky nav.
   Native smooth scroll lands under the nav and on iPhone can stop short; this measures the target at click time.
   (Matt 2026-10-24) ── */
(()=>{
  const nav=document.querySelector(".nav");
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  let raf=0;
  const glide=(el)=>{
    // show the section's content now, so it is not still fading in when we arrive
    el.querySelectorAll(".rv,.card,.postcard").forEach(x=>x.classList.add("in"));
    const target=()=>Math.max(0,el.getBoundingClientRect().top+scrollY-(nav?nav.offsetHeight:0)-8);
    const from=scrollY, dist=Math.abs(target()-from), dur=Math.min(1400,Math.max(650,dist*.45)), t0=performance.now();
    cancelAnimationFrame(raf);
    const step=now=>{ const k=Math.min(1,(now-t0)/dur); scrollTo(0,from+(target()-from)*ease(k)); if(k<1) raf=requestAnimationFrame(step); };
    raf=requestAnimationFrame(step);
  };
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    const id=a.getAttribute("href"); if(id.length<2) return;
    a.addEventListener("click",e=>{ const el=document.querySelector(id); if(!el) return; e.preventDefault(); glide(el); history.replaceState(null,"",id); });
  });
  ["wheel","touchstart"].forEach(ev=>addEventListener(ev,()=>cancelAnimationFrame(raf),{passive:true}));
})();

/* Why private: the four points, one at a time */
(function(){
  var L = ["Jolene watches every repetition, so nothing goes unnoticed.", "You move at your own pace, never the room's.", "Old injuries are worked around, not ignored.", "Each session builds on the one before."];
  var el = document.getElementById('oneLine'), ticks = document.getElementById('oneTicks'), i = 0, hold = 0;
  if (!el) return;
  var bs = L.map(function(_, n){ var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Point ' + (n + 1)); b.onclick = function(){ hold = Date.now(); show(n); }; ticks.appendChild(b); return b; });
  function show(n){ i = n; bs.forEach(function(b, k){ b.classList.toggle('on', k === n); }); el.classList.add('swap'); setTimeout(function(){ el.textContent = L[n]; el.classList.remove('swap'); }, 420); }
  bs[0].classList.add('on');
  setInterval(function(){ if (document.hidden || Date.now() - hold < 9000) return; var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; show((i + 1) % L.length); }, 4200);
})();

/* About: photos drift at their own speed, and Jolene's first line lights up word by word */
(function(){
  var pics = [].slice.call(document.querySelectorAll('.ab-pics [data-par]')), q = document.getElementById('abq');
  if (!q) return;
  var wd = [].slice.call(q.querySelectorAll('.wd')), raf = 0;
  function upd(){ raf = 0; var vh = window.innerHeight;
    pics.forEach(function(el){ var r = el.parentNode.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return; var k = (r.top + r.height / 2 - vh / 2); el.style.transform = 'translate3d(0,' + (k * parseFloat(el.dataset.par)).toFixed(1) + 'px,0)'; });
    var qr = q.getBoundingClientRect(), p = Math.max(0, Math.min(1, (vh * .86 - qr.top) / (vh * .42))), n = Math.round(p * wd.length);
    wd.forEach(function(w, i){ w.classList.toggle('on', i < n); });
  }
  window.addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  window.addEventListener('resize', upd); upd();
})();

/* Who it is for: one panel open at a time. Every panel eases toward open or closed on the same soft spring, so a new tap
   mid-move just bends the motion instead of restarting it. On a phone the tapped panel is steered into view on that same spring. */
(function(){
  var L = document.getElementById('fyl'); if (!L) return;
  var it = [].slice.call(L.children), nav = document.querySelector('.nav');
  var want = ['new', 'age', 'golf', 'injury', 'expecting', 'practicing'].indexOf(location.hash.slice(1));   // came from one of the photos on Home
  if (want >= 0) it.forEach(function(li, j){ li.classList.toggle('on', j === want); li.querySelector('.fy-t').setAttribute('aria-expanded', j === want); });
  var o = it.map(function(li){ return li.classList.contains('on') ? 1 : 0; }), v = o.map(function(){ return 0; }), cur = o.indexOf(1);
  var K = 8.5, raf = 0, last = 0, y = null, yv = 0, yTo = 0, top0 = 0, sh = 0, g = 0, ah = 0;
  function fit(){ var h = 0; it.forEach(function(li){ var b = li.querySelector('.fy-b'); h = Math.max(h, b.offsetTop + b.offsetHeight); }); L.style.setProperty('--ah', h + 'px'); }   // tallest one sets the size
  function topOf(n, open){ var t = top0; for (var j = 0; j < n; j++) t += sh + g + open(j) * (ah - sh); return t; }
  function now(j){ return o[j]; }
  function spring(x, vel, to, dt){ var d = x - to, e = Math.exp(-K * dt), c = vel + K * d; return [to + (d + c * dt) * e, (vel - K * c * dt) * e]; }
  function paint(){ it.forEach(function(li, j){ li.style.setProperty('--o', o[j].toFixed(5)); }); if (y !== null) scrollTo(0, topOf(cur, now) - y); }
  function tick(t){
    var dt = Math.min(.034, Math.max(.001, (t - last) / 1000)), busy = false; last = t;
    o.forEach(function(x, j){ var to = j === cur ? 1 : 0, r = spring(x, v[j], to, dt); o[j] = r[0]; v[j] = r[1]; if (Math.abs(r[0] - to) > .0004 || Math.abs(r[1]) > .004) busy = true; });
    if (y !== null){ var q = spring(y, yv, yTo, dt); y = q[0]; yv = q[1]; if (Math.abs(y - yTo) > .3) busy = true; }
    if (!busy){ o = o.map(function(_, j){ v[j] = 0; return j === cur ? 1 : 0; }); if (y !== null) y = yTo; }
    paint();
    if (busy) raf = requestAnimationFrame(tick); else { raf = 0; y = null; yv = 0; }
  }
  function open(n){
    if (n === cur) return;
    cur = n; it.forEach(function(li, j){ li.classList.toggle('on', j === n); li.querySelector('.fy-t').setAttribute('aria-expanded', j === n); });
    y = null; yv = 0;
    if (innerWidth < 900){
      var cs = getComputedStyle(L); sh = parseFloat(cs.getPropertyValue('--sh')); g = parseFloat(cs.getPropertyValue('--g')); ah = parseFloat(cs.getPropertyValue('--ah'));
      top0 = L.getBoundingClientRect().top + scrollY;
      var room = nav.offsetHeight + 14; y = topOf(n, now) - scrollY;
      yTo = Math.max(room, Math.min(y, innerHeight - 14 - ah));   // whole panel in view, never under the bar
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches){ o = o.map(function(_, j){ return j === n ? 1 : 0; }); if (y !== null) y = yTo; paint(); y = null; return; }
    if (!raf){ last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  it.forEach(function(li, n){ li.querySelector('.fy-t').addEventListener('click', function(){ open(n); }); });
  ['wheel', 'touchstart'].forEach(function(e){ addEventListener(e, function(){ y = null; }, { passive: true }); });   // a finger on the page always wins
  var w = 0; function size(){ if (innerWidth !== w){ w = innerWidth; fit(); } }
  paint();   // take over from the stylesheet now, or the first tap would jump open for one frame
  size(); addEventListener('resize', size); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  if (want >= 0) scrollTo(0, (innerWidth < 900 ? it[want] : L).getBoundingClientRect().top + scrollY - nav.offsetHeight - 14);
})();

/* Phone menu, and a tap on the page you are already on glides to the top instead of reloading it */
(function(){
  var b = document.getElementById('mb'), m = document.getElementById('menu'), H = document.documentElement;
  function set(o){ m.classList.toggle('open', o); H.classList.toggle('mopen', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); }
  b.addEventListener('click', function(){ set(!m.classList.contains('open')); });
  ['touchmove', 'wheel'].forEach(function(ev){ m.addEventListener(ev, function(e){ if (m.scrollHeight <= m.clientHeight) e.preventDefault(); }, { passive: false }); });   // the page behind stays put
  addEventListener('keydown', function(e){ if (e.key === 'Escape' && m.classList.contains('open')){ set(false); b.focus(); } });
  addEventListener('resize', function(){ if (innerWidth > 980) set(false); });
  addEventListener('pageshow', function(e){ if (e.persisted) set(false); });
  [].forEach.call(document.querySelectorAll('.nav a[href^="/"],.menu a[href^="/"],footer a[href^="/"]'), function(a){
    a.addEventListener('click', function(e){ if (a.hash || a.pathname !== location.pathname || e.metaKey || e.ctrlKey) return; e.preventDefault(); set(false); scrollTo({ top: 0, behavior: 'smooth' }); });
  });
})();

/* CONTACT FORM AND EMAIL LIST. FORM_KEY is a free access key from web3forms.com. It must be created with hello@tendpilates.com, because
   messages go to whichever address made the key. With a key, both forms send straight to that inbox. Without one they open a ready-written
   email instead, so nobody is ever told a message was sent when it was not. */
var FORM_KEY = "";
(function(){
  function wire(id, note, subject, text, done){
    var f = document.getElementById(id), msg = document.getElementById(note); if (!f) return; var b = f.querySelector('button');
    f.addEventListener('submit', function(e){ e.preventDefault();
      var d = new FormData(f), g = function(k){ return (d.get(k) || '').toString().trim(); }, body = text(g);
      if (g('botcheck')) return;
      if (!FORM_KEY){
        location.href = 'mailto:hello@tendpilates.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        msg.textContent = 'Your email app should open with this ready to go. Press send there to finish.'; return; }
      var ac = new AbortController(), t = setTimeout(function(){ ac.abort(); }, 15000); b.disabled = true; msg.textContent = 'Sending...';
      fetch('https://api.web3forms.com/submit', { method: 'POST', signal: ac.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: FORM_KEY, subject: subject + ' (Tend Pilates website)', from_name: 'Tend Pilates website', name: g('name'), email: g('email'), replyto: g('email'), message: body }) })
        .then(function(r){ return r.json(); }).then(function(r){ if (!r.success) throw 0; f.reset(); msg.textContent = done; })
        .catch(function(){ msg.textContent = 'That did not go through. Please text 610-316-8242 or email hello@tendpilates.com.'; })
        .then(function(){ clearTimeout(t); b.disabled = false; });
    });
  }
  wire('cf', 'cfm', 'New message', function(g){ return g('message') + '\n\n' + g('name') + '\n' + g('email') + '\nEmail list: ' + (g('list') ? 'yes please' : 'no'); }, 'Thank you. Your message is on its way to Jolene.');
  wire('lf', 'lfm', 'Email list', function(g){ return 'Hi Jolene, please add me to your email list: ' + g('email'); }, 'Thank you. Jolene has your email.');
})();

/* The map loads quietly once the page has settled, so opening the page and the first scroll stay smooth */
(function(){ var m = document.querySelector('iframe[data-src]'); if (!m) return;
  function go(){ if (m.src) return; m.src = m.dataset.src; }
  if (document.readyState === 'complete') setTimeout(go, 700); else addEventListener('load', function(){ setTimeout(go, 700); });
})();
