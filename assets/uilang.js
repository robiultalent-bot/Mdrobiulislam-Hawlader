/* © Blind Talent — মনের আলো: অ্যাপের ভাষা (বাংলা / English / हिन्दी) ও হোম মেনুর ক্রম */
(function(){
"use strict";
if(window.__LOM_UIL)return;window.__LOM_UIL=1;
try{
const $=function(i){return document.getElementById(i)};
const KEY="lom_uilang";
function detect(){const l=String((navigator.languages&&navigator.languages[0])||navigator.language||"bn").toLowerCase();return l.indexOf("bn")===0?"bn":l.indexOf("hi")===0?"hi":"en"}
function load(){try{const v=localStorage.getItem(KEY);if(v==="bn"||v==="en"||v==="hi")return v;const m=localStorage.getItem("mp_lang");if(m){const x=JSON.parse(m);if(x==="bn"||x==="en"||x==="hi")return x}}catch(e){}return detect()}
let UL=load();
const D={
"নোটিফিকেশন ও আপডেট":["Notifications & Updates","सूचनाएँ और अपडेट"],
"শপ / প্রিমিয়াম":["Shop / Premium","शॉप / प्रीमियम"],
"এক্সপ্লোর (Explore)":["Explore","एक्सप्लोर"],
"এক্সপ্লোর":["Explore","एक्सप्लोर"],
"মাইন্ড এআই (স্মার্ট গাইড)":["Mind AI (Smart Guide)","माइंड एआई (स्मार्ट गाइड)"],
"মাইন্ড এআই":["Mind AI","माइंड एआई"],
"মনের আলো সহকারী":["Light of Mind Assistant","मन की रोशनी सहायक"],
"ভিডিও স্টুডিও (Video Studio)":["Video Studio","वीडियो स्टूडियो"],
"ভিডিও স্টুডিও":["Video Studio","वीडियो स्टूडियो"],
"প্লে গেম (Play Game)":["Play Game","गेम खेलें"],
"প্লে গেম":["Play Game","गेम खेलें"],
"সেটিংস (Settings)":["Settings","सेटिंग्स"],
"সেটিংস":["Settings","सेटिंग्स"],
"টিউটোরিয়াল (Tutorial)":["Tutorial","ट्यूटोरियल"],
"কন্টাক্ট আস (Contact Us)":["Contact Us","संपर्क करें"],
"কন্টাক্ট আস":["Contact Us","संपर्क करें"],
"ফিডব্যাক (Feedback)":["Feedback","फ़ीडबैक"],
"ফিডব্যাক":["Feedback","फ़ीडबैक"],
"← ব্যাক (Back)":["← Back","← वापस"],
"প্রোফাইল":["Profile","प्रोफ़ाइल"],
"প্রোফাইলের নাম":["Profile name","प्रोफ़ाइल का नाम"],
"তোমার নাম":["Your name","आपका नाम"],
"কোড ও যোগাযোগ":["Code & Contact","कोड और संपर्क"],
"প্রমো কোড":["Promo code","प्रोमो कोड"],
"ডেভেলপারের দেওয়া প্রমো কোড":["Promo code from the developer","डेवलपर का दिया प्रोमो कोड"],
"ইন-গেম অগ্রগতি কোড (Progress Code)":["In-game progress code","इन-गेम प्रगति कोड"],
"অগ্রগতি কোড":["Progress code","प्रगति कोड"],
"আমার অগ্রগতি কোড":["My progress code","मेरा प्रगति कोड"],
"অগ্রগতি":["Progress","प्रगति"],
"জিমেইল":["Gmail","जीमेल"],
"তোমার জিমেইল":["Your Gmail","आपका जीमेल"],
"ফোন নম্বর":["Phone number","फ़ोन नंबर"],
"প্রয়োগ করো":["Apply","लागू करें"],
"কণ্ঠ ও শব্দ":["Voice & Sound","आवाज़ और ध्वनि"],
"ভয়েস সেটিংস":["Voice settings","वॉइस सेटिंग्स"],
"হেডফোন":["Headphones","हेडफ़ोन"],
"ইন্টারকম":["Intercom","इंटरकॉम"],
"ভাষা":["Language","भाषा"],
"বাংলা (bn-BD)":["Bangla (bn-BD)","बांग्ला (bn-BD)"],
"ডেভেলপার":["Developer","डेवलपर"],
"লাইসেন্স ড্যাশবোর্ড":["Licence dashboard","लाइसेंस डैशबोर्ड"],
"নোটিফিকেশন প্রকাশ (ডেভেলপার)":["Publish notification (developer)","सूचना प्रकाशित करें (डेवलपर)"],
"শিরোনাম":["Title","शीर्षक"],
"বার্তা":["Message","संदेश"],
"প্রকাশ করো":["Publish","प्रकाशित करें"],
"নতুন বার্তা পড়ে শোনাও":["Read new messages aloud","नए संदेश पढ़कर सुनाएँ"],
"কোনো বার্তা নেই।":["No messages.","कोई संदेश नहीं।"],
"তোমার মতামত জানাও":["Share your feedback","अपनी राय बताएँ"],
"কোন লেভেলে ছিলে, কী হলো, কী ভালো লাগলো...":["Which level you were on, what happened, what you liked…","आप किस लेवल पर थे, क्या हुआ, क्या अच्छा लगा…"],
"মাইক্রোফোনে বলো বা লেখো":["Speak into the microphone or type","माइक्रोफ़ोन में बोलें या लिखें"],
"পাঠাও":["Send","भेजें"],
"ইমেইলে পাঠাও":["Send by email","ईमेल से भेजें"],
"হোয়াটসঅ্যাপে পাঠাও":["Send on WhatsApp","व्हाट्सऐप पर भेजें"],
"হোয়াটসঅ্যাপে জানাও":["Tell us on WhatsApp","व्हाट्सऐप पर बताएँ"],
"হোয়াটসঅ্যাপ: 01829911995":["WhatsApp: 01829911995","व्हाट्सऐप: 01829911995"],
"সেটিংসে কোড দাও":["Enter the code in Settings","सेटिंग्स में कोड डालें"],
"চ্যাট মুছো":["Clear chat","चैट मिटाएँ"],
"চ্যাট এই ডিভাইসের ব্রাউজারে সংরক্ষিত থাকে। অন্য ফোনে পাঠাতে হোয়াটসঅ্যাপ বোতাম ব্যবহার করো।":["The chat is saved in this device's browser. Use the WhatsApp button to send it to another phone.","चैट इसी डिवाइस के ब्राउज़र में सेव रहती है। दूसरे फ़ोन पर भेजने के लिए व्हाट्सऐप बटन इस्तेमाल करें।"],
"গেম ১: মনের আলো (Light of Mind)":["Game 1: Light of Mind","गेम 1: मन की रोशनी"],
"ক্লাসিক সাইকোলজিক্যাল অডিও গেম, ডক্টর মায়ার সঙ্গে মাইন্ডফুলনেস যাত্রা।":["A classic psychological audio game: a mindfulness journey with Dr. Maya.","क्लासिक साइकोलॉजिकल ऑडियो गेम: डॉ. माया के साथ माइंडफुलनेस की यात्रा।"],
"খেলো":["Play","खेलें"],
"এই পাতা শুনুন":["Listen to this page","यह पेज सुनें"],
"থামান":["Stop","रोकें"],
"এমডি রবিউল ইসলাম হাওলাদার":["Md Robiul Islam Hawlader","एमडी रबिउल इस्लाम हाओलादार"]
};
const store=new WeakMap(),outv=new WeakMap();
const LEAD=/^[^\p{L}\p{N}]*/u;
function tr(s){
  if(UL==="bn")return null;
  const m=s.match(LEAD),lead=m?m[0]:"",core=s.slice(lead.length).trim();
  if(!core)return null;
  const e=D[core];if(!e)return null;
  return lead+e[UL==="en"?0:1];
}
let busy=false;
function doText(n){
  const cur=n.nodeValue;
  if(store.has(n)&&outv.get(n)!==cur)store.delete(n);
  const orig=store.has(n)?store.get(n):cur;
  const r=UL==="bn"?orig:(tr(orig)||orig);
  if(!store.has(n)&&r!==cur)store.set(n,cur);
  if(r!==cur){n.nodeValue=r;outv.set(n,r)}
  else if(store.has(n))outv.set(n,cur);
}
const ATT=["aria-label","placeholder","title"],aStore=new WeakMap();
function doAttr(el){
  ATT.forEach(function(a){
    if(!el.hasAttribute||!el.hasAttribute(a))return;
    let rec=aStore.get(el);if(!rec){rec={};aStore.set(el,rec)}
    const cur=el.getAttribute(a);
    if(rec[a]&&rec[a].out!==cur)delete rec[a];
    const orig=rec[a]?rec[a].orig:cur;
    const r=UL==="bn"?orig:(tr(orig)||orig);
    if(r!==cur){if(!rec[a])rec[a]={orig:cur};rec[a].out=r;el.setAttribute(a,r)}
  });
}
function walk(root){
  if(!root)return;
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1)return;
  if(root.id==="pg_news"||root.closest&&root.closest("#pg_news"))return;
  const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:function(x){if(x.nodeType===1&&x.id==="pg_news")return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
  let x=tw.currentNode;doAttr(root);
  while((x=tw.nextNode())){if(x.nodeType===3)doText(x);else doAttr(x)}
}
function apply(){
  busy=true;try{walk($("lzApp"));document.documentElement.lang=UL}catch(e){}busy=false;
  const bar=$("uilCard");if(bar)bar.querySelectorAll("[data-ul]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.ul===UL)});
  const h=$("mpHome");if(h&&window.__MP_SETLANG_LABEL)window.__MP_SETLANG_LABEL();
}
let tm=0;
function later(){clearTimeout(tm);tm=setTimeout(apply,120)}
function setUL(l,fromNews){
  if(l!=="bn"&&l!=="en"&&l!=="hi")return;
  UL=l;try{localStorage.setItem(KEY,l);localStorage.setItem("mp_lang",JSON.stringify(l))}catch(e){}
  apply();
  if(!fromNews){try{window.__MP_SET&&window.__MP_SET(l)}catch(e){}}
  const msg=l==="bn"?"অ্যাপের ভাষা: বাংলা":l==="hi"?"ऐप की भाषा: हिन्दी":"App language: English";
  try{const lv=$("uilLive");if(lv)lv.textContent=msg}catch(e){}
}
window.__UIL={set:function(l){setUL(l,true)},get:function(){return UL}};

/* সেটিংসে ভাষার কার্ড */
function card(){
  const st=$("pg_settings");if(!st||$("uilCard"))return;
  const c=document.createElement("div");c.className="lzCard";c.id="uilCard";c.setAttribute("role","group");c.setAttribute("aria-label","ভাষা");
  c.innerHTML='<h3>🌐 ভাষা</h3><div class="lzRow"><button class="lzBtn s" data-ul="bn" aria-label="বাংলা">বাংলা</button><button class="lzBtn s" data-ul="en" aria-label="English">English</button><button class="lzBtn s" data-ul="hi" aria-label="हिन्दी">हिन्दी</button></div><p class="lzSm" id="uilLive" role="status" aria-live="polite"></p>';
  const bar=st.querySelector(".lzBar");if(bar)bar.insertAdjacentElement("afterend",c);else st.insertBefore(c,st.firstChild);
  c.addEventListener("click",function(e){const b=e.target.closest("[data-ul]");if(b)setUL(b.dataset.ul,false)});
  c.querySelectorAll("button").forEach(function(b){b.style.minHeight="48px"});
  apply();
}

/* হোম মেনুর ক্রম: নোটিফিকেশন/শপ, এক্সপ্লোর, মাইন্ডপালস নিউজ, মাইন্ড এআই, সহকারী, ভিডিও স্টুডিও, প্লে গেম */
function order(){
  const home=$("pg_home");if(!home)return;
  const ex=home.querySelector('[data-go="explore"]');if(!ex)return;
  let ref=ex;
  ["mpHome","lzMindBtn","lzAiBtn","lzVsBtn"].forEach(function(id){
    const el=$(id);if(!el)return;
    if(ref.nextElementSibling!==el)ref.insertAdjacentElement("afterend",el);
    ref=el;
  });
  const gm=home.querySelector('[data-go="games"]');
  if(gm&&ref.nextElementSibling!==gm)ref.insertAdjacentElement("afterend",gm);
}

/* এই পাতা শুনুন: দেখা যাচ্ছে এমন পাতার লেখা ফোনের কণ্ঠে পড়ে শোনায় */
let speaking=false;
function stopSay(){speaking=false;try{if(typeof NT!=="undefined"&&NT.on&&typeof ntCall==="function")ntCall("ttsStop",null)}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function pageText(){
  const pg=[].slice.call(document.querySelectorAll("#lzApp .lzPg")).filter(function(x){return !x.hidden&&x.offsetParent!==null})[0];
  if(!pg)return "";
  const c=pg.cloneNode(true);c.querySelectorAll("button,script,style,.lzListen,input,textarea,audio").forEach(function(n){n.remove()});
  return (c.innerText||c.textContent||"").replace(/\s+/g," ").trim().slice(0,2500);
}
function readPage(){
  const t=pageText();if(!t)return;
  const lang=UL==="en"?"en-US":UL==="hi"?"hi-IN":"bn-BD";
  try{
    if(typeof NT!=="undefined"&&NT.on&&typeof ntCall==="function"&&typeof ntPayload==="function"){
      const p=ntPayload(t,UL==="en"?1:0);if(UL!=="en")p.lang=lang;ntCall("ttsSpeak",p).catch(function(){});speaking=true;return}
  }catch(e){}
  try{const u=new SpeechSynthesisUtterance(t);u.lang=lang;u.onend=function(){speaking=false;setBtn()};speechSynthesis.cancel();speechSynthesis.speak(u);speaking=true}catch(e){}
}
function setBtn(){document.querySelectorAll(".lzListen").forEach(function(b){b.textContent="🔊 "+(speaking?(UL==="bn"?"থামান":tr("থামান")||"Stop"):(UL==="bn"?"এই পাতা শুনুন":tr("এই পাতা শুনুন")||"Listen to this page"))})}
function listenBtns(){
  document.querySelectorAll("#lzApp .lzPg").forEach(function(pg){
    if(pg.querySelector(".lzListen")||pg.id==="pg_news"||pg.id==="pg_home")return;
    const bar=pg.querySelector(".lzBar");if(!bar)return;
    const b=document.createElement("button");b.type="button";b.className="lzBtn s lzListen";b.style.minHeight="44px";b.textContent="🔊 এই পাতা শুনুন";
    b.onclick=function(){if(speaking){stopSay();setBtn()}else{readPage();setBtn()}};
    bar.insertAdjacentElement("afterend",b);
  });
}
function boot(){
  order();card();listenBtns();apply();
  const app=$("lzApp");if(!app)return;
  new MutationObserver(function(ms){
    if(busy)return;
    let o=false;
    ms=ms.filter(function(m){const t=m.target&&(m.target.nodeType===1?m.target:m.target.parentNode);return !(t&&t.closest&&t.closest("#pg_news"))});
    if(!ms.length)return;
    for(const m of ms){if(m.target&&m.target.id==="pg_home"||(m.target.parentNode&&m.target.parentNode.id==="pg_home"))o=true}
    if(o)order();
    card();listenBtns();later();
  }).observe(app,{childList:true,subtree:true,characterData:true});
  let n=0;const iv=setInterval(function(){order();card();listenBtns();if(++n>40)clearInterval(iv)},500);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else setTimeout(boot,0);
}catch(err){try{console.error("UIL:",err)}catch(e){}}
})();
