/* ============================================================
 * © Blind Talent — মনের আলো (Light of Mind)
 * মাইন্ডপালস নিউজ: স্বয়ংক্রিয় বাংলা অডিও নিউজ ও পত্রিকা।
 * মালিক: Md Robiul Islam Hawlader ও H. M. Samrat
 * ============================================================ */
(function(){
"use strict";
if(window.__LOM_MP)return;window.__LOM_MP=1;
try{
const $=function(i){return document.getElementById(i)};
const app=$("lzApp");const home=$("pg_home");
if(!app||!home)return;

/* ---------- সেটিং: বুলেটিন ফায়ারবেস থেকে আসে (কোনো ডিপ্লয় লাগে না) ---------- */
const FB_URL="https://sonicmind-72928-default-rtdb.firebaseio.com/blbd/news/latest.json";
const REFRESH_MS=20*60*1000;
const MUSIC_GAIN=0.11;   /* ব্যাকগ্রাউন্ড মিউজিকের ভলিউম (১১%) */

const BN="০১২৩৪৫৬৭৮৯";
const ICO={headlines:["📰","#f2b84b"],national:["🇧🇩","#2ecc71"],international:["🌍","#4aa3ff"],business:["💼","#c58bff"],sports:["⚽","#ff8a4a"],weather:["⛅","#58d3ff"],tech:["💻","#7d8bff"],science:["🔬","#4ae0c0"],health:["🩺","#ff6b8a"]};
const ALLOW_WITHOUT_AD=true; /* বিজ্ঞাপন একেবারেই না পাওয়া গেলে অংশটা খুলে দেওয়া হবে, যেন ব্যবহারকারী আটকে না যায় */
const bn=function(n){return String(n).replace(/\d/g,function(d){return BN[d]})};
const esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]})};
const g=function(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const s_=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---------- পেজের কাঠামো ---------- */
const FILTERS=[["all","সব"],["headlines","শিরোনাম"],["national","জাতীয়"],["international","আন্তর্জাতিক"],["business","ব্যবসা"],["sports","খেলা"],["weather","আবহাওয়া"],["tech","প্রযুক্তি"],["science","বিজ্ঞান"],["health","স্বাস্থ্য ও চিকিৎসা"],["bm","বুকমার্ক"],["later","পরে শুনুন"]];
const css=document.createElement("style");
css.textContent=
"#pg_news{--mpA:#f2b84b;--mpBg:#141b38;--mpBg2:#1b2447}"+
"#pg_news .mpBtn{font:inherit;font-size:15px;font-weight:700;border:2px solid #f2b84b;border-radius:14px;padding:12px 16px;background:linear-gradient(180deg,#ffd778,#f2b84b);color:#241a04;min-height:48px;box-shadow:0 2px 6px rgba(0,0,0,.35)}"+
"#pg_news .mpBtn.s{background:transparent;color:#f2b84b;box-shadow:none}"+
"#pg_news .mpBtn[aria-pressed=true]{background:#f2b84b;color:#241a04;box-shadow:0 0 0 3px #fff}"+
"#pg_news .mpBtn[disabled]{opacity:.55}"+
"#pg_news button:focus-visible,#pg_news input:focus-visible{outline:3px solid #fff;outline-offset:2px}"+
"#pg_news .lzCard{background:var(--mpBg);border:1px solid #2c3766;border-radius:18px;padding:14px;margin:10px 0;box-shadow:0 4px 14px rgba(0,0,0,.35)}"+
"#pg_news .mpHero{background:linear-gradient(135deg,#27346b,#141b38 70%);border:1px solid #f2b84b;text-align:center}"+
"#pg_news .mpHero h3{font-size:20px;color:#ffd778}"+
"#pg_news .mpGate{border:2px solid #f2b84b;background:var(--mpBg2)}"+
"#pg_news h3{margin:0 0 6px;font-size:17px;color:#f4efe0}"+
"#pg_news p{margin:6px 0;line-height:1.7;color:#e4e9f7;font-size:14px}"+
"#pg_news .mpTag{display:inline-block;font-size:12px;padding:3px 9px;border-radius:12px;background:#2a3358;color:#ffd778;margin-inline-end:6px}"+
"#pg_news .mpIco{display:inline-block;width:34px;height:34px;line-height:34px;text-align:center;border-radius:50%;background:#2a3358;margin-inline-end:8px;font-size:18px;vertical-align:middle}"+
"#pg_news input[type=range]{width:100%;min-height:36px;accent-color:#f2b84b}"+
"#pg_news #mpFilters{overflow-x:auto;flex-wrap:nowrap;padding-bottom:6px}"+
"#pg_news #mpFilters .mpBtn{white-space:nowrap;padding:8px 14px;min-height:44px}"+
"#pg_news .mpNow{border-color:#6ea8ff;box-shadow:0 0 0 2px #6ea8ff55}"+
"#pg_news #mpReadB p{font-size:16px;line-height:1.9}";
document.head.appendChild(css);

app.insertAdjacentHTML("beforeend",
'<section class="lzPg" id="pg_news" hidden aria-label="মাইন্ডপালস নিউজ">'+
 '<div class="lzBar"><button class="lzBtn s lzBack" aria-label="ব্যাক, আগের পেজে ফিরে যাও">← ব্যাক (Back)</button><h2>📰 মাইন্ডপালস নিউজ</h2></div>'+
 '<div class="lzCard mpHero" id="mpHead"><h3 id="mpEd">বুলেটিন লোড হচ্ছে…</h3><p id="mpMeta"></p>'+
  '<div class="lzRow"><button class="mpBtn s" id="mpRefresh" aria-label="নতুন বুলেটিন আছে কি না দেখো">🔄 নতুন খবর দেখো</button></div></div>'+
 '<div class="lzCard mpNow" id="mpPlayer" role="group" aria-label="অডিও প্লেয়ার">'+
  '<h3 id="mpNowT">কিছু চলছে না</h3>'+
  '<div class="lzRow">'+
   '<button class="mpBtn" id="mpPlay" aria-label="প্লে">▶ প্লে</button>'+
   '<button class="mpBtn s" id="mpBack" aria-label="১০ সেকেন্ড পিছনে যাও">⏪ ১০ সে.</button>'+
   '<button class="mpBtn s" id="mpFwd" aria-label="১০ সেকেন্ড এগিয়ে যাও">১০ সে. ⏩</button>'+
  '</div>'+
  '<label class="lzSm" for="mpSeek">অডিওর অবস্থান</label><input type="range" id="mpSeek" min="0" max="100" value="0" step="1" aria-label="অডিওর অবস্থান" aria-valuetext="শুরুতে">'+
  '<div class="lzRow">'+
   '<button class="mpBtn s" id="mpBm" aria-pressed="false" aria-label="এই পর্ব বুকমার্ক করো">🔖 বুকমার্ক</button>'+
   '<button class="mpBtn s" id="mpMusic" aria-pressed="true" aria-label="ব্যাকগ্রাউন্ড নিউজ মিউজিক চালু আছে">🎵 মিউজিক: চালু</button>'+
  '</div>'+
  '<p class="lzSm" id="mpStatus" role="status" aria-live="polite"></p>'+
 '</div>'+
 '<div class="lzCard mpGate" id="mpGate" hidden role="region" aria-label="পরের পর্ব"><h3 id="mpGateT" tabindex="-1"></h3><p id="mpGateP"></p>'+
  '<div class="lzRow"><button class="mpBtn" id="mpUnlock"></button><button class="mpBtn s" id="mpLater" aria-label="পরে শুনুন, এই পর্ব এখন বাদ রাখো">পরে শুনুন</button></div></div>'+
 '<div class="lzCard mpNow" id="mpRead" hidden role="region" aria-label="পড়ার অংশ"><h3 id="mpReadT" tabindex="-1"></h3><div id="mpReadB"></div><div class="lzRow"><button class="mpBtn s" id="mpReadX" aria-label="পড়া বন্ধ করো">✖ পড়া বন্ধ</button></div></div>'+
 '<div class="lzRow" id="mpFilters" role="group" aria-label="ক্যাটাগরি ফিল্টার"></div>'+
 '<div id="mpList" style="margin-top:12px"></div>'+
 /* এখানে চাইলে পরে নন-ইন্ট্রুসিভ ব্যানার বিজ্ঞাপন বসানো যাবে */
 '<div id="mpBanner" role="region" aria-label="বিজ্ঞাপন" hidden></div>'+
'</section>');

/* হোমে বোতাম */
const exploreBtn=home.querySelector('[data-go="explore"]');
const hb=document.createElement("button");
hb.className="lzBig";hb.id="mpHome";hb.setAttribute("data-go","news");
hb.innerHTML="📰 মাইন্ডপালস নিউজ";
hb.setAttribute("aria-label","মাইন্ডপালস নিউজ, স্বয়ংক্রিয় বাংলা অডিও নিউজ");
if(exploreBtn)home.insertBefore(hb,exploreBtn);else home.appendChild(hb);

/* ---------- অবস্থা ---------- */
let DATA=null,cur=-1,filter="all",playing=false,pendingNew=null,loadedAt=0,seekDrag=false;
const A=new Audio();A.preload="auto";
const status=function(t){const e=$("mpStatus");if(e)e.textContent=t};
const unlockKey=function(){return "mp_unl_"+(DATA?DATA.id:"x")};
const unlocked=function(){return g(unlockKey(),[])};
const isOpen=function(i){const sg=DATA.segments[i];return !!sg&&(sg.free||unlocked().indexOf(sg.key)>=0)};
const later=function(){return g("mp_later_"+(DATA?DATA.id:"x"),[])};
const bms=function(){return g("mp_bm",[])};
const hasAudio=function(i){const sg=DATA&&DATA.segments[i];return !!(sg&&sg.audio)};

/* ---------- ব্যাকগ্রাউন্ড নিউজ মিউজিক (অ্যাপের ভেতরেই তৈরি, কোনো ফাইল লাগে না) ---------- */
const M={ctx:null,master:null,timer:null,on:g("mp_music",true),running:false,step:0};
const CH=[[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]];
function mCtx(){
  if(M.ctx)return M.ctx;
  try{
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    M.ctx=new C();M.master=M.ctx.createGain();M.master.gain.value=0;M.master.connect(M.ctx.destination);
  }catch(e){M.ctx=null}
  return M.ctx;
}
function tone(f,t0,dur,vol,type){
  const c=M.ctx,o=c.createOscillator(),gn=c.createGain(),lp=c.createBiquadFilter();
  o.type=type||"triangle";o.frequency.value=f;lp.type="lowpass";lp.frequency.value=900;
  gn.gain.setValueAtTime(0,t0);gn.gain.linearRampToValueAtTime(vol,t0+Math.min(1.2,dur/3));gn.gain.linearRampToValueAtTime(0,t0+dur);
  o.connect(lp);lp.connect(gn);gn.connect(M.master);o.start(t0);o.stop(t0+dur+.1);
}
function kindOf(i){
  const sg=DATA&&DATA.segments[i];const k=sg?sg.key:"";
  return k==="headlines"?"news":k==="sports"?"sport":k==="weather"?"air":"calm";
}
function tick(t0,vol,f){
  const c=M.ctx,n=Math.floor(c.sampleRate*.05),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
  for(let k=0;k<n;k++)d[k]=(Math.random()*2-1)*(1-k/n);
  const sr=c.createBufferSource(),gn=c.createGain(),hp=c.createBiquadFilter();hp.type="highpass";hp.frequency.value=f||6000;
  sr.buffer=b;gn.gain.value=vol;sr.connect(hp);hp.connect(gn);gn.connect(M.master);sr.start(t0);
}
function kick(t0,vol){
  const c=M.ctx,o=c.createOscillator(),gn=c.createGain();
  o.frequency.setValueAtTime(140,t0);o.frequency.exponentialRampToValueAtTime(45,t0+.18);
  gn.gain.setValueAtTime(vol,t0);gn.gain.exponentialRampToValueAtTime(.001,t0+.22);
  o.connect(gn);gn.connect(M.master);o.start(t0);o.stop(t0+.25);
}
const SCALE=[0,2,4,7,9,12];
function bar(){
  if(!M.running||!M.ctx)return;
  const c=M.ctx,t=c.currentTime+.05,ch=CH[M.step%CH.length],kd=M.kind||"calm";M.step++;
  if(kd==="news"){
    /* শিরোনাম: উজ্জ্বল, গতিময় নিউজরুম ছন্দ */
    tone(ch[0]/2,t,1.9,.30,"sine");
    for(let k=0;k<8;k++)tone(ch[k%3]*(k%2?4:2),t+k*.25,.3,.13,"triangle");
    kick(t,.5);kick(t+1,.4);tick(t+.5,.10);tick(t+1.5,.10);
  }else if(kd==="sport"){
    /* খেলা: দ্রুত তাল */
    for(let k=0;k<4;k++){kick(t+k*.5,.55);tick(t+k*.5+.25,.13,7000)}
    tone(ch[0],t,.4,.22,"square");tone(ch[2],t+1,.4,.20,"square");tone(ch[1],t+1.5,.4,.2,"square");
    if(M.step%2===0)[0,1,2].forEach(function(k){tone(ch[k]*2,t,1.8,.10,"sawtooth")});
  }else if(kd==="air"){
    /* আবহাওয়া: হালকা, হাওয়ার মতো */
    if(M.step%2===0){ch.forEach(function(f){tone(f,t,3.8,.16,"sine")});for(let k=0;k<3;k++)tone(ch[k]*4,t+k*1.2,1.4,.05,"sine")}
  }else{
    /* বিস্তারিত: একটু বাজনা, তারপর নীরবতা */
    if(M.step%2===0){ch.forEach(function(f,k){tone(f,t,4.6,.20-k*.03,"triangle")});tone(ch[0]/2,t,4.6,.2,"sine")}
  }
}
function jingle(kd){
  if(!M.ctx)return;
  const t=M.ctx.currentTime+.05;
  if(kd==="news"){[392,523.25,659.25,783.99,1046.5,1318.5].forEach(function(f,i){tone(f,t+i*.16,.9,.30,"triangle")});[261.63,329.63,392].forEach(function(f){tone(f,t+.9,2,.25,"triangle")});kick(t+.9,.6);tick(t+.9,.2)}
  else[523.25,659.25,783.99].forEach(function(f,i){tone(f,t+i*.3,1.2,.22,"sine")});
}
function musicStart(withJingle,kind){
  if(!M.on)return;const c=mCtx();if(!c)return;
  try{c.resume&&c.resume()}catch(e){}
  const kd=kind||M.kind||"calm";
  if(M.running&&M.kind===kd){M.master.gain.cancelScheduledValues(c.currentTime);M.master.gain.linearRampToValueAtTime(MUSIC_GAIN,c.currentTime+.8);return}
  clearInterval(M.timer);M.kind=kd;M.running=true;M.master.gain.cancelScheduledValues(c.currentTime);M.master.gain.setValueAtTime(0,c.currentTime);M.master.gain.linearRampToValueAtTime(MUSIC_GAIN,c.currentTime+(withJingle?.3:1.5));
  if(withJingle)jingle(kd);
  bar();M.timer=setInterval(bar,kd==="news"?2000:kd==="sport"?2000:4000);
}
function musicFade(stop){
  const c=M.ctx;if(!c||!M.master)return;
  try{M.master.gain.cancelScheduledValues(c.currentTime);M.master.gain.linearRampToValueAtTime(0,c.currentTime+.6)}catch(e){}
  if(stop){M.running=false;clearInterval(M.timer);M.timer=null}
}
function paintMusic(){
  const b=$("mpMusic");b.setAttribute("aria-pressed",M.on?"true":"false");
  b.textContent=M.on?"🎵 মিউজিক: চালু":"🎵 মিউজিক: বন্ধ";
  b.setAttribute("aria-label","ব্যাকগ্রাউন্ড নিউজ মিউজিক "+(M.on?"চালু আছে, বন্ধ করতে ট্যাপ করো":"বন্ধ আছে, চালু করতে ট্যাপ করো"));
}

/* ---------- ডেটা আনা ---------- */
async function getJson(u,ms){
  const ctl=typeof AbortController!=="undefined"?new AbortController():null;
  const tm=setTimeout(function(){try{ctl&&ctl.abort()}catch(e){}},ms||20000);
  try{const r=await fetch(u,{cache:"no-store",signal:ctl?ctl.signal:undefined});if(!r.ok)throw new Error("http "+r.status);return await r.json()}finally{clearTimeout(tm)}
}
function valid(d){return d&&d.ok&&Array.isArray(d.segments)&&d.segments.length&&d.id}
function fixData(x){
  if(!x||typeof x!=="object")return x;
  if(x.segments&&!Array.isArray(x.segments))x.segments=Object.keys(x.segments).sort(function(a,b){return a-b}).map(function(k){return x.segments[k]});
  if(!x.rj)x.rj={name:""};
  return x;
}
async function load(manual){
  const btn=$("mpRefresh");btn.disabled=true;
  if(manual)status("নতুন বুলেটিন খোঁজা হচ্ছে…");
  let d=null,fromCache=false,why="";
  try{
    const x=fixData(await getJson(FB_URL+"?t="+Date.now(),30000));
    if(valid(x)){d=x;s_("mp_cache",x)}else why="এখনো কোনো বুলেটিন তৈরি হয়নি।";
  }catch(e){why="ইন্টারনেট বা সার্ভারে সমস্যা।"}
  if(!d){const c=g("mp_cache",null);if(valid(fixData(c))){d=c;fromCache=true}}
  btn.disabled=false;loadedAt=Date.now();
  if(!d){DATA=null;paintAll();$("mpEd").textContent="বুলেটিন পাওয়া যায়নি";$("mpMeta").textContent=why+" একটু পরে আবার চেষ্টা করো।";status(why);return}
  if(DATA&&DATA.id!==d.id&&playing){pendingNew=d;status("নতুন বুলেটিন এসেছে। বর্তমান অংশ শেষ হলে বা থামালে নতুনটা দেখতে নতুন খবর দেখো বোতামে আবার ট্যাপ করো।");return}
  pendingNew=null;
  const changed=!DATA||DATA.id!==d.id;
  DATA=d;if(changed)cur=-1;
  paintAll();
  $("mpMeta").textContent=(fromCache?"অফলাইনে সংরক্ষিত বুলেটিন। ":"")+d.date+(d.rj&&d.rj.name?" · আরজে "+d.rj.name:"");
  if(manual)status(fromCache?"ইন্টারনেট নেই, আগের বুলেটিন দেখানো হচ্ছে।":(changed?"নতুন বুলেটিন এসেছে।":"তুমি সর্বশেষ বুলেটিনেই আছো।"));
}

/* ---------- আঁকা ---------- */
function paintFilters(){
  $("mpFilters").innerHTML=FILTERS.map(function(f){
    return '<button class="mpBtn s" data-f="'+f[0]+'" aria-pressed="'+(filter===f[0])+'">'+f[1]+'</button>';
  }).join("");
}
function paintList(){
  const box=$("mpList");
  if(!DATA){box.innerHTML="";return}
  let h="";
  if(filter==="bm"){
    const l=bms();
    if(!l.length)h='<div class="lzCard"><p>এখনো কোনো বুকমার্ক নেই। প্লেয়ারের বুকমার্ক বোতাম দিয়ে রাখো।</p></div>';
    l.forEach(function(b,i){
      h+='<article class="lzCard"><h3>'+esc(b.title)+'</h3><p><span class="mpTag">'+esc(b.cat)+'</span><span class="mpTag">'+esc(b.date||"")+'</span></p><p>'+esc(b.summary)+'</p>'+(b.sources?'<p class="lzSm">সূত্র: '+esc(b.sources)+'</p>':"")+
        '<div class="lzRow"><button class="mpBtn s" data-rmbm="'+i+'" aria-label="বুকমার্ক সরাও: '+esc(b.title)+'">🗑 বুকমার্ক সরাও</button></div></article>';
    });
    box.innerHTML=h;return;
  }
  const lt=later(),un=unlocked();
  DATA.segments.forEach(function(sg,i){
    if(filter==="later"){if(lt.indexOf(sg.key)<0)return}
    else if(filter!=="all"&&filter!==sg.key)return;
    const open=sg.free||un.indexOf(sg.key)>=0;
    const isBm=bms().some(function(b){return b.id===DATA.id&&b.key===sg.key});
    const ic=ICO[sg.key]||["📰","#f2b84b"];
    h+='<article class="lzCard'+(i===cur?' mpNow':'')+'" aria-label="'+esc(sg.title)+'" style="border-inline-start:6px solid '+ic[1]+'">'+
      '<h3><span class="mpIco" aria-hidden="true">'+ic[0]+'</span>'+esc(sg.title)+'</h3>'+
      '<p><span class="mpTag">'+esc(sg.cat)+'</span>'+(open?'<span class="mpTag">খোলা</span>':'<span class="mpTag">🔒 বন্ধ</span>')+(lt.indexOf(sg.key)>=0?'<span class="mpTag">পরে শুনবো</span>':"")+'</p>'+
      (sg.summary?'<p>'+esc(sg.summary)+'</p>':"")+
      (sg.sources?'<p class="lzSm">সূত্র: '+esc(sg.sources)+'</p>':"")+
      '<div class="lzRow">'+
       (sg.audio?(open?'<button class="mpBtn" data-play="'+i+'" aria-label="শুনুন: '+esc(sg.title)+'">▶ শুনুন</button>':'<button class="mpBtn" data-unlock="'+i+'" aria-label="'+esc(sg.unlockButtonLabel)+'">🔒 '+esc(sg.unlockButtonLabel)+'</button>'):'<span class="lzSm">এই পর্বের অডিও এখন নেই।</span>')+
       (sg.script?'<button class="mpBtn s" data-read="'+i+'" aria-label="পড়ুন: '+esc(sg.title)+(open?'':', বিজ্ঞাপন দেখে খুলবে')+'">📖 পড়ুন'+(open?'':' 🔒')+'</button>':'')+
       '<button class="mpBtn s" data-bm="'+i+'" aria-pressed="'+isBm+'" aria-label="'+(isBm?"বুকমার্ক সরাও: ":"বুকমার্ক করো: ")+esc(sg.title)+'">🔖 '+(isBm?"বুকমার্ক করা":"বুকমার্ক")+'</button>'+
      '</div></article>';
  });
  if(!h)h='<div class="lzCard"><p>'+(filter==="later"?"‘পরে শুনুন’ তালিকা খালি।":"এই ক্যাটাগরিতে কিছু নেই।")+'</p></div>';
  box.innerHTML=h;
}
function paintPlayer(){
  const sg=DATA&&cur>=0?DATA.segments[cur]:null;
  $("mpNowT").textContent=sg?sg.title:"কিছু চলছে না";
  const p=$("mpPlay");p.textContent=playing?"⏸ পজ":"▶ প্লে";p.setAttribute("aria-label",playing?"পজ":(sg?"প্লে":"প্লে, বুলেটিন শুরু করো"));
  const b=$("mpBm"),on=!!(sg&&DATA&&bms().some(function(x){return x.id===DATA.id&&x.key===sg.key}));
  b.setAttribute("aria-pressed",on);b.textContent=on?"🔖 বুকমার্ক করা":"🔖 বুকমার্ক";
  b.setAttribute("aria-label",on?"বুকমার্ক সরাও":"এই পর্ব বুকমার্ক করো");
}
function paintAll(){
  if(DATA)$("mpEd").textContent="📻 "+DATA.label;
  paintFilters();paintList();paintPlayer();
}

/* ---------- প্লেব্যাক ---------- */
function hideGate(){$("mpGate").hidden=true}
let gateMode="play";
function showGate(i,announce,mode){
  gateMode=mode==="read"?"read":"play";
  const sg=DATA.segments[i];if(!sg)return;
  A.pause();playing=false;musicFade(false);paintPlayer();
  $("mpGateT").textContent=(gateMode==="read"?"পড়ার অংশ: ":"পরের পর্ব: ")+sg.title;
  $("mpGateP").textContent=(gateMode==="read"?"এই অংশ পড়তে":"এই অংশ শুনতে")+" নিচের বোতামে ট্যাপ করে একটি বিজ্ঞাপন দেখো। বিজ্ঞাপন দেখা সম্পূর্ণ তোমার ইচ্ছায়। চাইলে পরে শুনতেও পারো।";
  const u=$("mpUnlock");u.textContent="🔒 "+sg.unlockButtonLabel;u.setAttribute("aria-label",sg.unlockButtonLabel);u.dataset.i=i;
  $("mpLater").dataset.i=i;
  $("mpGate").hidden=false;
  status(announce||("পরের পর্ব "+sg.title+"। দুটো বোতাম আছে: "+sg.unlockButtonLabel+", আর পরে শুনুন।"));
  try{$("mpGateT").focus()}catch(e){}
}
function driveAlt(u){
  const m=/[?&]id=([\w-]+)/.exec(String(u||""));
  return m?"https://drive.usercontent.google.com/download?id="+m[1]+"&export=download&confirm=t":u;
}
let triedAlt=false,lastSrc="",ttsMode=false,spk=0;
function hasNativeTts(){try{return !!(window.flutter_inappwebview&&window.flutter_inappwebview.callHandler)}catch(e){return false}}
function chunks(t){
  const parts=String(t||"").replace(/\s+/g," ").split(/(?<=[।.?!])\s+/),out=[];let cu="";
  parts.forEach(function(x){if((cu+" "+x).length>350&&cu){out.push(cu);cu=x}else cu=(cu?cu+" ":"")+x});
  if(cu)out.push(cu);return out;
}
async function speakSeg(i){
  const sg=DATA&&DATA.segments[i];if(!sg||!sg.script||!hasNativeTts())return false;
  const tok=++spk;ttsMode=true;cur=i;playing=true;A.pause();
  paintAll();musicStart(i===0,kindOf(i));
  status("ফোনের কণ্ঠে পড়ে শোনানো হচ্ছে: "+sg.title);
  const cs=chunks(sg.script);
  try{
    for(let k=0;k<cs.length;k++){
      if(tok!==spk)return true;
      await window.flutter_inappwebview.callHandler("ttsSpeak",{text:cs[k],lang:"bn-BD",rate:0.5,pitch:1.0,volume:1.0});
    }
  }catch(e){if(tok===spk){ttsMode=false;playing=false;paintPlayer();musicFade(false);status("ফোনের কণ্ঠেও পড়া যায়নি। অংশটা লেখা আকারে পড়ে নাও।")}return false}
  if(tok===spk){ttsMode=false;segEnded()}
  return true;
}
function stopSpeak(){spk++;if(ttsMode){ttsMode=false;try{window.flutter_inappwebview.callHandler("ttsStop")}catch(e){}}}
const BLOBS={};let loadTok=0;
const FBLOG="https://sonicmind-72928-default-rtdb.firebaseio.com/blbd/news/applog.json";
function dlog(stage,ok,info){
  try{fetch(FBLOG,{method:"POST",body:JSON.stringify({t:Date.now(),st:stage,ok:!!ok,i:String(info==null?"":info).slice(0,160),b:window.__BUILD||0,n:navigator.onLine?1:0,tts:hasNativeTts()?1:0}),keepalive:true}).catch(function(){})}catch(e){}
}
async function fetchBlob(url,ms){
  const ctl=typeof AbortController!=="undefined"?new AbortController():null;
  const tm=setTimeout(function(){try{ctl&&ctl.abort()}catch(e){}},ms);
  try{const r=await fetch(url,{signal:ctl?ctl.signal:undefined});if(!r.ok)throw new Error("http "+r.status);return await r.blob()}finally{clearTimeout(tm)}
}
async function srcFor(sg){
  const key=(DATA?DATA.id:"x")+"|"+sg.key;
  if(BLOBS[key])return BLOBS[key];
  if(hasNativeTts()){
    try{
      const f=await Promise.race([window.flutter_inappwebview.callHandler("fetchFile",driveAlt(sg.audio),key),new Promise(function(_,rj){setTimeout(function(){rj(new Error("timeout"))},90000)})]);
      if(f&&String(f).indexOf("file://")===0){BLOBS[key]=f;dlog("native-file",true,f);return f}
      dlog("native-file",false,"bad "+f);
    }catch(e){dlog("native-file",false,e)}
  }
  try{
    const b=await fetchBlob(driveAlt(sg.audio),40000);
    if(b.size>5000){const u=URL.createObjectURL(new Blob([b],{type:"audio/wav"}));BLOBS[key]=u;dlog("blob",true,b.size);return u}
    dlog("blob",false,"small "+b.size);
  }catch(e){dlog("blob",false,e)}
  return null;
}
async function playSeg(i,resume){
  if(!DATA||!DATA.segments[i])return;
  const sg=DATA.segments[i];
  stopSpeak();
  if(!sg.audio&&sg.script&&hasNativeTts()&&isOpen(i)){speakSeg(i);return}
  if(!sg.audio){status("এই পর্বের অডিও এখন নেই। লেখাটা পড়ে নাও।");return}
  if(!isOpen(i)){showGate(i);return}
  hideGate();
  const tok=++loadTok;
  if(cur!==i||!resume||A.error||!A.src){
    cur=i;triedAlt=false;playing=true;paintAll();musicStart(i===0,kindOf(i));
    status(sg.title+" লোড হচ্ছে, একটু অপেক্ষা করো…");
    const u=await srcFor(sg);
    if(tok!==loadTok)return;
    lastSrc=u||driveAlt(sg.audio);
    try{A.pause()}catch(e){}
    A.src=lastSrc;try{A.load()}catch(e){}
  }
  const pr=A.play();
  playing=true;paintAll();
  status(sg.title+" চলছে।");
  musicStart(i===0&&A.currentTime<1,kindOf(i));
  const myTok=spk;clearTimeout(window.__mpWd);
  window.__mpWd=setTimeout(function(){if(playing&&!ttsMode&&spk===myTok&&A.paused&&A.readyState<2&&hasNativeTts()&&sg.script){dlog("watchdog",false,"no start 12s");speakSeg(i)}},12000);
  if(pr&&pr.catch)pr.catch(function(e){dlog("play-reject",false,e);if(hasNativeTts()&&sg.script&&!ttsMode){speakSeg(i);return}playing=false;paintPlayer();musicFade(false);status("অডিও চালানো যায়নি। আবার প্লে চাপো।")});
}
function pauseAll(msg){
  stopSpeak();A.pause();playing=false;musicFade(false);paintPlayer();if(msg)status(msg);
}
function nextOpenAfter(i){
  for(let k=i+1;k<DATA.segments.length;k++){if(hasAudio(k))return k}
  return -1;
}
function segEnded(){
  if(!DATA)return;
  const n=nextOpenAfter(cur);
  if(n<0){playing=false;musicFade(true);paintPlayer();status("আজকের বুলেটিন শেষ। শুনে ভালো লাগলে বুকমার্ক করে রাখতে পারো।");return}
  if(isOpen(n)){playSeg(n);return}
  /* কখনো পর্ব চলার মাঝখানে অ্যাড নয়। শুধু পর্ব শেষ হলে বোতাম দেখানো হয় */
  cur=cur;playing=false;paintAll();showGate(n,null,"play");
}
A.addEventListener("ended",segEnded);
A.addEventListener("playing",function(){dlog("playing",true,"")});
A.addEventListener("timeupdate",function(){
  if(seekDrag||!A.duration||!isFinite(A.duration))return;
  const p=Math.round(A.currentTime/A.duration*100);
  const k=$("mpSeek");k.value=p;k.setAttribute("aria-valuetext",bn(Math.floor(A.currentTime))+" সেকেন্ড, মোট "+bn(Math.floor(A.duration))+" সেকেন্ডের মধ্যে");
});
A.addEventListener("error",function(){
  if(!A.src)return;
  const sg=DATA&&DATA.segments[cur];
  dlog("audio-error",false,"code "+(A.error?A.error.code:0)+" "+String(A.src).slice(0,40));
  if(sg&&!triedAlt&&sg.audio&&A.src!==sg.audio){triedAlt=true;A.src=sg.audio;try{A.load();A.play()}catch(e){}status("অন্য লিংকে চেষ্টা করা হচ্ছে।");return}
  if(hasNativeTts()&&sg&&sg.script){speakSeg(cur);return}
  playing=false;paintPlayer();musicFade(false);
  const c=A.error?A.error.code:0;
  status("অডিও লোড হয়নি (কোড "+bn(c)+")। ইন্টারনেট ঠিক আছে কি না দেখো, তারপর আবার প্লে চাপো। না হলে এই অংশ পড়ে নাও।");
});
$("mpSeek").addEventListener("input",function(e){seekDrag=true;if(A.duration&&isFinite(A.duration))A.currentTime=A.duration*Number(e.target.value)/100});
$("mpSeek").addEventListener("change",function(){seekDrag=false});

/* ---------- আনলক (Rewarded Ad: শুধু ব্যবহারকারী বোতাম চাপলে) ---------- */
function showRead(i){
  const sg=DATA&&DATA.segments[i];if(!sg||!sg.script)return;
  $("mpReadT").textContent=sg.title;
  $("mpReadB").innerHTML=String(sg.script).split(/\n+/).filter(function(x){return x.trim()}).map(function(x){return "<p>"+esc(x)+"</p>"}).join("");
  $("mpRead").hidden=false;status(sg.title+" পড়ার জন্য খোলা হয়েছে।");
  try{$("mpReadT").focus()}catch(e){}
}
function hideRead(){$("mpRead").hidden=true}
function adUnavailable(){try{const st=JSON.parse(localStorage.getItem("lom_adstat")||"{}");return !!st.lastErr}catch(e){return false}}
async function unlockAndPlay(i){
  const sg=DATA&&DATA.segments[i];if(!sg)return;
  const ads=window.__LOM_ADS;
  if(!ads||typeof ads.watch!=="function"){
    if(ALLOW_WITHOUT_AD){const l=unlocked();if(l.indexOf(sg.key)<0){l.push(sg.key);s_(unlockKey(),l)}hideGate();status("বিজ্ঞাপন এখন নেই, তাই "+sg.title+" বিনা বিজ্ঞাপনে খুলে দেওয়া হলো।");if(gateMode==="read"){paintList();showRead(i)}else{cur=i;playSeg(i)}}
    else status("বিজ্ঞাপন এখন পাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করো।");
    return}
  A.pause();musicFade(false);
  status("বিজ্ঞাপন আসছে। একটু অপেক্ষা করো।");
  let ok=false,why="";
  try{
    const r=await Promise.race([ads.watch(),new Promise(function(res){setTimeout(function(){res("timeout")},75000)})]);
    ok=(r===true);if(r==="timeout")why="timeout";
  }catch(e){ok=false;why="err"}
  if(!ok&&ALLOW_WITHOUT_AD&&(why==="timeout"||why==="err"||adUnavailable())){ok=true;status("এখন বিজ্ঞাপন পাওয়া যাচ্ছে না, তাই "+sg.title+" বিনা বিজ্ঞাপনেই খুলে দেওয়া হলো।")}
  if(ok){
    const l=unlocked();if(l.indexOf(sg.key)<0){l.push(sg.key);s_(unlockKey(),l)}
    hideGate();
    status("ধন্যবাদ। "+sg.title+" খুলে গেছে। শোনা ও পড়া দুটোই এই বুলেটিনে আর বিজ্ঞাপন দেখাবে না।");
    if(gateMode==="read"){paintList();showRead(i)}else{cur=i;playSeg(i)}
  }else{
    status("বিজ্ঞাপন সম্পূর্ণ দেখা যায়নি বা এখন পাওয়া যাচ্ছে না, তাই অংশটা খোলেনি। আবার চেষ্টা করো বা পরে শুনুন চাপো।");
  }
}
function markLater(i){
  const sg=DATA&&DATA.segments[i];if(!sg)return;
  const l=later();if(l.indexOf(sg.key)<0){l.push(sg.key);s_("mp_later_"+DATA.id,l)}
  hideGate();paintAll();
  status("ঠিক আছে। "+sg.title+" ‘পরে শুনুন’ তালিকায় রাখা হলো। ক্যাটাগরি ফিল্টারের ‘পরে শুনুন’ বোতামে পাবে।");
}
function toggleBm(i){
  const sg=DATA&&DATA.segments[i];if(!sg)return;
  let l=bms();const ix=l.findIndex(function(b){return b.id===DATA.id&&b.key===sg.key});
  if(ix>=0){l.splice(ix,1);status("বুকমার্ক সরানো হয়েছে।")}
  else{l.unshift({id:DATA.id,key:sg.key,title:sg.title,cat:sg.cat,summary:sg.summary,sources:sg.sources,date:DATA.date+" · "+DATA.label});l=l.slice(0,60);status("বুকমার্ক করা হয়েছে।")}
  s_("mp_bm",l);paintList();paintPlayer();
}

/* ---------- ইভেন্ট ---------- */
$("pg_news").addEventListener("click",function(e){
  const t=e.target.closest("button");if(!t)return;
  if(t.dataset.f!==undefined){filter=t.dataset.f;paintFilters();paintList();return}
  if(t.dataset.play!==undefined){playSeg(Number(t.dataset.play));return}
  if(t.dataset.unlock!==undefined){showGate(Number(t.dataset.unlock));return}
  if(t.dataset.read!==undefined){const k=Number(t.dataset.read);if(isOpen(k))showRead(k);else showGate(k,null,"read");return}
  if(t.dataset.bm!==undefined){toggleBm(Number(t.dataset.bm));return}
  if(t.dataset.rmbm!==undefined){const l=bms();l.splice(Number(t.dataset.rmbm),1);s_("mp_bm",l);paintList();status("বুকমার্ক সরানো হয়েছে।");return}
});
$("mpPlay").onclick=function(){
  if(!DATA){status("এখনো বুলেটিন নেই।");return}
  if(playing){pauseAll("পজ করা হয়েছে।");return}
  if(cur<0){const f=DATA.segments.findIndex(function(sg,i){return hasAudio(i)});if(f<0){status("অডিও এখন নেই।");return}playSeg(f);return}
  if(!A.src&&cur>=0&&DATA.segments[cur]&&DATA.segments[cur].script){playSeg(cur);return}
  playSeg(cur,true);
};
$("mpBack").onclick=function(){if(A.src){A.currentTime=Math.max(0,A.currentTime-10);status("১০ সেকেন্ড পিছনে গেছে।")}};
$("mpFwd").onclick=function(){if(A.src&&A.duration){A.currentTime=Math.min(A.duration-.5,A.currentTime+10);status("১০ সেকেন্ড এগিয়ে গেছে।")}};
$("mpBm").onclick=function(){if(cur>=0)toggleBm(cur);else status("আগে কোনো পর্ব চালাও।")};
$("mpMusic").onclick=function(){
  M.on=!M.on;s_("mp_music",M.on);paintMusic();
  if(M.on){if(playing)musicStart(false,kindOf(cur));status("ব্যাকগ্রাউন্ড মিউজিক চালু।")}
  else{musicFade(true);status("ব্যাকগ্রাউন্ড মিউজিক বন্ধ।")}
};
$("mpReadX").onclick=function(){hideRead();status("পড়া বন্ধ করা হয়েছে।")};
$("mpUnlock").onclick=function(e){unlockAndPlay(Number(e.currentTarget.dataset.i))};
$("mpLater").onclick=function(e){markLater(Number(e.currentTarget.dataset.i))};
$("mpRefresh").onclick=function(){
  if(pendingNew){pauseAll();DATA=pendingNew;pendingNew=null;cur=-1;hideGate();paintAll();$("mpMeta").textContent=DATA.date+(DATA.rj&&DATA.rj.name?" · আরজে "+DATA.rj.name:"");status("নতুন বুলেটিন খোলা হয়েছে।");return}
  load(true);
};

/* পেজ দেখা গেলে ডেটা আনো, লুকালে সব থামাও */
const pg=$("pg_news");
let wasHidden=true;
new MutationObserver(function(){
  const h=pg.hidden;
  if(h&&!wasHidden){pauseAll();hideGate();hideRead()}
  if(!h&&wasHidden){paintMusic();if(!DATA||Date.now()-loadedAt>REFRESH_MS)load(false);else paintAll()}
  wasHidden=h;
}).observe(pg,{attributes:true,attributeFilter:["hidden"]});
document.addEventListener("visibilitychange",function(){if(document.hidden&&playing){/* অ্যাপ ব্যাকগ্রাউন্ডে গেলেও অডিও চলতে দেওয়া হয় */}});
paintMusic();
window.__MP={get data(){return DATA},get cur(){return cur},playSeg:playSeg,showRead:showRead,showGate:showGate,unlockAndPlay:unlockAndPlay,load:load,audio:A};
}catch(err){try{console.error("MindPulse:",err)}catch(e){}}
})();
