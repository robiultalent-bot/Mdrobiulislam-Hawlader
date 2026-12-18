(function(){
"use strict";
if(window.__LOM_X)return;window.__LOM_X=1;

const CFG={FB:"https://sonicmind-72928-default-rtdb.firebaseio.com",FREE:5,PER_AD:10,COST:1,CLOUD_SAVE:false,VER:"x2",AD_TEST:false,AD_UNIT:"ca-app-pub-5481902015314492/1747625034",AD_TEST_UNIT:"ca-app-pub-3940256099942544/5224354917"};
const TITLE="🧭 এক্সপ্লোর মোড (স্মার্ট গাইড)";
const QUOTE="অন্ধকার থেকে আলোতে, আমরা আছি আপনার সাথে, পথ দেখাবো আপনার হয়ে।";
const UPD="প্রিয় ব্যবহারকারী, আপনাদের জন্য নিয়ে এসেছি একদম নতুন এবং আরও স্মার্ট 'এক্সপ্লোর মোড'! শীঘ্রই আসছে: অটো গাইডেন্স, ব্লুটুথ স্কেল ও বাজার দর আপডেট!";
const DISC="প্রিয় ব্যবহারকারী, এই ডিজিটাল গাইড অ্যাপ্লিকেশনটি আপনার দৈনন্দিন চলাফেরা ও পরিবেশ অনুধাবনে সহায়তার উদ্দেশ্যে অত্যন্ত যত্নের সাথে তৈরি করা হয়েছে। তবে অনুগ্রহ করে মনে রাখবেন, এটি কোনোভাবেই মানবীয় সচেতনতা, দৃষ্টিশক্তি কিংবা অভিজ্ঞ গাইডের বিকল্প নয়। এটি কেবল আপনার যাত্রাকে কিছুটা সহজ করার একটি আধুনিক প্রযুক্তিগত মাধ্যম মাত্র। আপনার ব্যক্তিগত নিরাপত্তা ও সার্বিক সুরক্ষার স্বার্থে যাতায়াতের সময় সর্বদা সাদা ছড়ি ব্যবহারের জন্য বিশেষভাবে অনুরোধ করা হচ্ছে।";
const DEN={2:"দুই",5:"পাঁচ",10:"দশ",20:"বিশ",50:"পঞ্চাশ",100:"একশো",200:"দুইশো",500:"পাঁচশো",1000:"এক হাজার"};

const $=function(i){return document.getElementById(i)};
const sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
const B=function(n){try{return typeof bn==="function"?bn(n):String(n)}catch(e){return String(n)}};
const native=function(){return !!(window.flutter_inappwebview&&window.AndroidTTS)};
const nat=function(n){
  const a=Array.prototype.slice.call(arguments,1);
  try{return Promise.resolve(window.flutter_inappwebview.callHandler.apply(null,[n].concat(a)))}catch(e){return Promise.reject(e)}
};
const ls=function(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsS=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const isDev=function(){try{return typeof DEV!=="undefined"&&DEV===true}catch(e){return false}};
const nm=function(){const e=$("lzName");return(e&&e.textContent.trim())||"বন্ধু"};

/* ---------- কণ্ঠ ---------- */
function stopSay(){try{cancelVoice()}catch(e){}try{if("speechSynthesis" in window)speechSynthesis.cancel()}catch(e){}}
function say(t){
  stopSay();
  try{if(typeof ntSpeak==="function")return ntSpeak(t,0)}catch(e){}
  try{const u=new SpeechSynthesisUtterance(t);u.lang="bn-BD";speechSynthesis.speak(u)}catch(e){}
  return Promise.resolve();
}
function sayEn(t){
  stopSay();
  try{if(typeof ntSpeak==="function")return ntSpeak(t,true)}catch(e){}
  try{const u=new SpeechSynthesisUtterance(t);u.lang="en-US";speechSynthesis.speak(u)}catch(e){}
  return Promise.resolve();
}
const sayW=function(t){return Promise.race([say(t),sleep(8000)])};
const sayEnW=function(t){return Promise.race([sayEn(t),sleep(15000)])};
const setSt=function(id,t){const e=$(id);if(e)e.textContent=t};

/* ---------- ক্যামেরা ---------- */
let stream=null,vid=null;
async function camOn(){
  camOff();
  if(native()){
    let ok=false;
    try{ok=(await nat("camPerm",true))===true}catch(e){}
    for(let i=0;i<24&&!ok;i++){await sleep(500);try{ok=(await nat("camPerm",false))===true}catch(e){}}
    if(!ok)throw new Error("perm");
  }
  stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:false});
  vid=document.createElement("video");
  vid.setAttribute("playsinline","");vid.muted=true;vid.srcObject=stream;
  vid.style.cssText="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none";
  document.body.appendChild(vid);
  await vid.play();await sleep(800);
}
function camOff(){
  try{if(stream)stream.getTracks().forEach(function(t){t.stop()})}catch(e){}
  stream=null;if(vid){try{vid.remove()}catch(e){}vid=null}
}
function grab(w0){
  if(!vid||!vid.videoWidth)return null;
  const w=Math.min(w0,vid.videoWidth),h=Math.round(vid.videoHeight*w/vid.videoWidth);
  const c=document.createElement("canvas");c.width=w;c.height=h;
  const cx=c.getContext("2d");cx.drawImage(vid,0,0,w,h);
  try{
    const d=cx.getImageData(0,0,w,h).data;let sum=0,cnt=0;
    for(let i=0;i<d.length;i+=64){sum+=d[i]*0.299+d[i+1]*0.587+d[i+2]*0.114;cnt++}
    window.__LUMA=cnt?sum/cnt:-1;
  }catch(e){window.__LUMA=-1}
  return c.toDataURL("image/jpeg",0.7).split(",")[1];
}

/* ---------- টর্চ ও আলো ---------- */
let torchOn=false,torchAuto=false,torchT=0;
async function setTorch(on){
  let ok=false;
  /* ১) চালু ক্যামেরার ট্র্যাকে টর্চ (ক্যামেরা ব্যস্ত থাকলে এটাই কাজ করে) */
  if(stream){
    try{
      const tr=stream.getVideoTracks()[0];
      const cp=tr.getCapabilities?tr.getCapabilities():{};
      if(!cp||cp.torch!==false){await tr.applyConstraints({advanced:[{torch:on}]});ok=true}
    }catch(e){}
  }
  /* ২) না হলে নেটিভ */
  if(!ok&&native()){try{ok=(await nat("torch",on))===true}catch(e){}}
  if(ok){torchOn=on;torchT=Date.now()}
  return ok;
}
async function getLux(){
  if(!native())return -1;
  try{const v=Number(await nat("lux"));return isNaN(v)?-1:v}catch(e){return -1}
}
/* আলোর মাত্রা: সেন্সর পেলে লাক্স, না পেলে ছবির উজ্জ্বলতা */
function darkLevel(lux){
  if(lux>=0)return lux<12?1:(lux>120?-1:0);
  const l=window.__LUMA;
  if(typeof l!=="number"||l<0)return 0;
  return l<40?1:(l>95?-1:0);
}
async function lightTick(S){
  if(!S.active)return;
  const v=await getLux();
  const dl=darkLevel(v);
  if(dl>0&&!torchOn){
    S.dark=true;
    if(S.torchTries===undefined)S.torchTries=0;
    if(S.torchTries<3){
      S.torchTries++;
      if(await setTorch(true)){torchAuto=true;S.pend.push("আলো অনেক কম। টর্চ চালু করেছি।")}
      else if(S.torchTries===3&&!S.darkWarned){S.darkWarned=true;S.pend.push("আলো অনেক কম, কিন্তু টর্চ চালু হচ্ছে না। কোনো আলোর কাছে যান।")}
    }
  }else if(dl<0&&torchOn&&torchAuto&&Date.now()-torchT>20000){
    await setTorch(false);torchAuto=false;S.torchTries=0;S.pend.push("আলো এখন ঠিক আছে। টর্চ বন্ধ করেছি।");
  }else if(dl<=0){S.dark=false}
}

/* ---------- বাঁশির সুর: মানুষ যত কাছে, সুর তত উঁচু ও দ্রুত ---------- */
const beeper=(function(){
  let ac=null,near=0,on=false;
  function ensure(){
    try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume()}catch(e){}
  }
  function ping(f){
    try{
      const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
      o.type="sine";o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.09,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+0.22);
      o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+0.25);
    }catch(e){}
  }
  async function run(){
    if(on)return;on=true;
    while(near>0){
      const k=Math.max(0,Math.min(1,(3-near)/3));
      ping(500+k*900);
      await sleep(900-k*740);
    }
    on=false;
  }
  return {ensure:ensure,set:function(d){near=d;if(d>0)run()}};
})();

/* ---------- মডিউল রেজিস্ট্রি: নতুন ফিচার এখানে register করলেই যুক্ত হয় ---------- */
const X={mods:[],register:function(m){X.mods.push(m)}};
window.LOM_X=X;

function jac(a,b){
  const A=new Set(a.toLowerCase().split(/\W+/).filter(Boolean)),Bw=new Set(b.toLowerCase().split(/\W+/).filter(Boolean));
  if(!A.size||!Bw.size)return 0;
  let i=0;A.forEach(function(w){if(Bw.has(w))i++});
  return i/(A.size+Bw.size-i);
}

/* টাকা চেনা */
const money=(function(){
  let votes=[],present=false,cur=0,miss=0;
  function pick(items){
    let bv=0,bh=0;
    for(const it of items){
      const t=String(it.t).replace(/[^0-9]/g,""),v=+t;
      if(DEN[v]&&String(v)===t&&it.h>bh){bv=v;bh=it.h}
    }
    return bv;
  }
  return {id:"money",mask:1,
    get present(){return present},
    reset:function(){votes=[];present=false;cur=0;miss=0},
    tick:function(r){
      const b=pick(r.items||[]);
      votes.push(b);if(votes.length>5)votes.shift();
      const cnt={};votes.forEach(function(v){if(v)cnt[v]=(cnt[v]||0)+1});
      let best=0;Object.keys(cnt).forEach(function(k){if(cnt[k]>=2&&(!best||cnt[k]>cnt[best]))best=+k});
      if(!best){if(++miss>=3){present=false;cur=0}return null}
      miss=0;
      if(present&&cur===best)return null;
      return {p:10,t:DEN[best]+" টাকা",commit:function(){present=true;cur=best}};
    }};
})();

/* লেখা পড়া (ইংরেজি ও বাংলা) */
const text=(function(){
  let last="",lastT=0,gap=0,bnWarn=0;
  const BNRE=/[\u0980-\u09FF]/g;
  function jacB(a,b){
    const A=new Set(a.split(/\s+/).filter(Boolean)),Bw=new Set(b.split(/\s+/).filter(Boolean));
    if(!A.size||!Bw.size)return 0;
    let i=0;A.forEach(function(w){if(Bw.has(w))i++});
    return i/(A.size+Bw.size-i);
  }
  function cleanBn(t){
    return String(t||"").split(/\n+/).map(function(l){
      return l.split(/\s+/).filter(function(w){return (w.match(BNRE)||[]).length>=2}).join(" ");
    }).filter(function(l){return l.length>=3}).join(" ").replace(/\s+/g," ").trim();
  }
  return {id:"text",mask:1|64,
    reset:function(){last="";lastT=0;gap=0},
    tick:function(r){
      if(money.present)return null;
      if(r.bnErr&&!bnWarn){bnWarn=1;return {p:9,t:"বাংলা লেখা পড়ার অংশ চালু হয়নি। কারণ: "+String(r.bnErr).slice(0,60),commit:function(){}}}
      const s=(r.lines||[]).join(" ").replace(/\s+/g," ").trim();
      const letters=(s.match(/[A-Za-z]/g)||[]).length;
      const bn=(r.bnc>=45)?cleanBn(r.bn):"";
      const bl=(bn.match(BNRE)||[]).length;
      if(letters>=8&&letters>=bl){
        gap=0;
        if(last&&jac(s,last)>0.6)return null;
        if(Date.now()-lastT<6000)return null;
        return {p:5,pre:"ইংরেজি লেখা আছে",t:s.slice(0,220),en:true,commit:function(){last=s;lastT=Date.now()}};
      }
      if(bl>=8){
        gap=0;
        if(last&&jacB(bn,last)>0.5)return null;
        if(Date.now()-lastT<6000)return null;
        return {p:5,pre:"বাংলা লেখা আছে",t:bn.slice(0,220),commit:function(){last=bn;lastT=Date.now()},go:async function(){await sayW("বাংলা লেখা আছে");await sayW(bn.slice(0,220))}};
      }
      if(letters<8&&bl<8){if(++gap>3)last=""}
      return null;
    }};
})();

/* বারকোড */
const barcode=(function(){
  let last="",lastT=0;
  async function lookup(code){
    try{
      const r=await fetch("https://world.openfoodfacts.org/api/v2/product/"+encodeURIComponent(code)+".json?fields=product_name,brands");
      const d=await r.json();
      if(d&&d.status===1&&d.product&&d.product.product_name)return (d.product.brands?d.product.brands+" ":"")+d.product.product_name;
    }catch(e){}
    return "";
  }
  return {id:"barcode",mask:8,
    reset:function(){last="";lastT=0},
    tick:function(r){
      const c=(r.codes||[])[0];
      if(!c||(c===last&&Date.now()-lastT<20000))return null;
      return {p:8,t:"বারকোড",commit:function(){last=c;lastT=Date.now()},
        go:async function(){
          await sayW("বারকোড পেয়েছি");
          const n=navigator.onLine?await lookup(c):"";
          if(n){await sayW("পণ্য");await sayEnW(n)}
          else await sayW("বারকোড নম্বর "+c.split("").map(B).join(" "));
        }};
    }};
})();

/* মানুষ চেনা (উপস্থিতি, দিক, আনুমানিক দূরত্ব) */
function dist(d){
  const m={0.5:"আধা মিটার",1:"এক মিটার",1.5:"দেড় মিটার",2:"দুই মিটার",2.5:"আড়াই মিটার"};
  return m[d]||(B(Math.round(d))+" মিটার");
}
const person=(function(){
  let key="",lastT=0,miss=0;
  return {id:"person",mask:2,
    reset:function(){key="";lastT=0;miss=0;beeper.set(0)},
    tick:function(r){
      const f=(r.faces||[]).slice().sort(function(a,b){return b.w-a.w});
      if(!f.length){if(++miss>=3){key="";beeper.set(0)}return null}
      miss=0;
      const a=f[0],d=Math.max(0.3,Math.round(0.126/Math.max(a.w,0.03)*2)/2);
      beeper.set(d);
      const zone=a.x<0.35?"বাম দিকে":a.x>0.65?"ডান দিকে":"সামনে";
      const near=d<0.8?"খুব কাছে":d<1.6?"কাছে":d<3?"একটু দূরে":"দূরে";
      const k=f.length+"|"+zone+"|"+near;
      if(k===key||Date.now()-lastT<3500)return null;
      const dt=dist(d);
      const t=f.length===1?"একজন মানুষ, "+zone+", "+near+", প্রায় "+dt:B(f.length)+" জন মানুষ, সবচেয়ে কাছের জন "+zone+", প্রায় "+dt;
      return {p:6,t:t,commit:function(){key=k;lastT=Date.now()}};
    }};
})();

/* বস্তু শনাক্তকারী (TensorFlow Lite): মানুষ, যানবাহন, প্রাণী ইত্যাদি, দিকসহ */
const OB={"person":"মানুষ","bicycle":"সাইকেল","car":"গাড়ি","motorcycle":"মোটরসাইকেল","bus":"বাস","train":"ট্রেন","truck":"ট্রাক","traffic light":"ট্রাফিক বাতি","stop sign":"থামার চিহ্ন","bench":"বেঞ্চ","cat":"বিড়াল","dog":"কুকুর","horse":"ঘোড়া","sheep":"ভেড়া","cow":"গরু","chair":"চেয়ার","couch":"সোফা","potted plant":"টবের গাছ","bed":"বিছানা","dining table":"টেবিল"};
const VEH={"bicycle":1,"car":1,"motorcycle":1,"bus":1,"train":1,"truck":1};
const OBJ_DUP={"car":1,"bus":1,"truck":1,"bicycle":1,"motorcycle":1,"dog":1,"cat":1,"chair":1,"couch":1,"bed":1,"table":1};
let OBJ_ON=0;
const objs=(function(){
  let hist=[],sig="",lastT=0;
  const zone=function(x){return x<0.35?"বাম দিকে":x>0.65?"ডান দিকে":"সামনে"};
  const near=function(m){return m>0.6?"খুব কাছে":m>0.35?"কাছে":"দূরে"};
  return {id:"objs",mask:32,
    reset:function(){hist=[];sig="";lastT=0;OBJ_ON=0},
    tick:function(r){
      if(r.objErr&&!window.__OBJERR){window.__OBJERR=1;return {p:9,t:"বস্তু চেনার অংশ চালু হয়নি। কারণ: "+String(r.objErr).slice(0,70),commit:function(){}}}
      if(!r.objs)return null;
      OBJ_ON=Date.now();
      const faces=(r.faces||[]).length,fr={};
      r.objs.forEach(function(o){
        const k=String(o.n).toLowerCase();
        if(!OB[k]||o.c<0.5)return;
        if(k==="person"&&faces)return;
        const key=k+"|"+zone(o.x),m=Math.max(o.h||0,o.w||0);
        if(!fr[key]||fr[key]<m)fr[key]=m;
      });
      hist.push(fr);if(hist.length>3)hist.shift();
      const cnt={},big={};
      hist.forEach(function(h){Object.keys(h).forEach(function(k){cnt[k]=(cnt[k]||0)+1;big[k]=Math.max(big[k]||0,h[k])})});
      const st=Object.keys(cnt).filter(function(k){return cnt[k]>=2}).sort(function(a,b){return big[b]-big[a]}).slice(0,3);
      if(!st.length||money.present)return null;
      let danger=false;
      const parts=st.map(function(k){
        const a=k.split("|"),nr=near(big[k]);
        if(VEH[a[0]]&&nr!=="দূরে")danger=true;
        return a[1]+" "+OB[a[0]]+", "+nr;
      });
      const sg=parts.join("|");
      if(sg===sig||Date.now()-lastT<3000)return null;
      const t=(danger?"সাবধান! ":"")+parts.join("। ");
      return {p:danger?8:5,t:t,commit:function(){sig=sg;lastT=Date.now()}};
    }};
})();

/* আশেপাশের জিনিস (বাম, সামনে, ডান): ছবির তিন ভাগে চেনা জিনিসের নাম বলে */
const SC={"fence":"বেড়া","wall":"দেয়াল","building":"ভবন","house":"বাড়ি","door":"দরজা","window":"জানালা","tree":"গাছ","plant":"গাছপালা","car":"গাড়ি","vehicle":"যানবাহন","bicycle":"সাইকেল","motorcycle":"মোটরসাইকেল","bus":"বাস","truck":"ট্রাক","road surface":"রাস্তা","asphalt":"পিচঢালা রাস্তা","sidewalk":"ফুটপাথ","stairs":"সিঁড়ি","chair":"চেয়ার","table":"টেবিল","couch":"সোফা","bed":"বিছানা","dog":"কুকুর","cat":"বিড়াল","water":"পানি","bridge":"সেতু","roof":"ছাদ","brick":"ইটের দেয়াল","gate":"গেট","pole":"খুঁটি","furniture":"আসবাব","tower":"টাওয়ার","shop":"দোকান","market":"বাজার"};
const ROAD={"road surface":1,"asphalt":1,"sidewalk":1};
const scene=(function(){
  let hist={L:[],C:[],R:[]},sig="",lastT=0,roadT=0;
  function names(z,r){
    const out=[],seen={};
    ((r.scene||{})[z]||[]).forEach(function(it){
      const k=String(it.t).toLowerCase();
      if(OBJ_DUP[k]&&Date.now()-OBJ_ON<5000)return;
      if(SC[k]&&!seen[k]){seen[k]=1;out.push(k)}
    });
    return out;
  }
  return {id:"scene",mask:16,
    reset:function(){hist={L:[],C:[],R:[]};sig="";lastT=0;roadT=0},
    tick:function(r){
      if(!r.scene)return null;
      const cur={};
      ["L","C","R"].forEach(function(z){
        hist[z].push(names(z,r));if(hist[z].length>3)hist[z].shift();
        const cnt={};
        hist[z].forEach(function(a){a.forEach(function(k){cnt[k]=(cnt[k]||0)+1})});
        cur[z]=Object.keys(cnt).filter(function(k){return cnt[k]>=2}).slice(0,2);
      });
      const nm=function(a){return a.map(function(k){return SC[k]}).join(" ও ")};
      const parts=[];
      if(cur.C.length)parts.push("সামনে "+nm(cur.C));
      if(cur.R.length)parts.push("ডান দিকে "+nm(cur.R));
      if(cur.L.length)parts.push("বাম দিকে "+nm(cur.L));
      const k=parts.join("|");
      if(!k||k===sig||Date.now()-lastT<3500||money.present)return null;
      const road=[].concat(cur.L,cur.C,cur.R).some(function(x){return ROAD[x]});
      let t=parts.join("। ");
      if(road&&Date.now()-roadT>25000)t+="। রাস্তায় সাবধানে পা ফেলুন, ছড়ি দিয়ে দেখে চলুন";
      return {p:4,t:t,commit:function(){sig=k;lastT=Date.now();if(road&&t.indexOf("ছড়ি")>=0)roadT=Date.now()}};
    }};
})();

/* বাধা: সামনে/ডানে/বামে কিছু থাকলে ছোট বার্তা ও বিপ-এর গতি */
const OBST_SC={"wall":1,"fence":1,"door":1,"gate":1,"pole":1,"stairs":1,"furniture":1,"table":1,"chair":1,"couch":1,"bed":1,"brick":1,"tree":1,"building":1,"house":1};
const obst=(function(){
  let hist=[],sig="",lastT=0,clearT=0;
  const zn=function(x){return x<0.35?"বামে":x>0.65?"ডানে":"সামনে"};
  return {id:"obst",mask:32|16,
    reset:function(){hist=[];sig="";lastT=0;clearT=0;beeper.set(0)},
    tick:function(r){
      const fr={};
      (r.objs||[]).forEach(function(o){
        if(o.c<0.4)return;
        const m=Math.max(o.h||0,(o.w||0)*0.8);
        if(m<0.3)return;
        const z=zn(o.x);if(!fr[z]||fr[z]<m)fr[z]=m;
      });
      if(r.scene){
        [["L","বামে"],["C","সামনে"],["R","ডানে"]].forEach(function(p){
          ((r.scene[p[0]])||[]).forEach(function(it){
            if(OBST_SC[String(it.t).toLowerCase()]&&it.c>0.8&&!fr[p[1]])fr[p[1]]=0.3;
          });
        });
      }
      hist.push(fr);if(hist.length>3)hist.shift();
      const best={};
      ["বামে","সামনে","ডানে"].forEach(function(z){
        let c=0,mx=0;hist.forEach(function(h){if(h[z]){c++;mx=Math.max(mx,h[z])}});
        if(c>=2)best[z]=mx;
      });
      const zs=Object.keys(best);
      if(!zs.length){
        beeper.set(0);
        if(sig&&Date.now()-clearT>4000){sig="";clearT=Date.now()}
        return null;
      }
      let mxz=zs[0];zs.forEach(function(z){if(best[z]>best[mxz])mxz=z});
      const m=best[mxz],d=Math.max(0.5,Math.min(3,Math.round(0.6/Math.max(m,0.2)*2)/2));
      beeper.set(d);
      const lvl=m>0.6?"খুব কাছে":m>0.4?"কাছে":"দূরে";
      const key=zs.sort().join(",")+"|"+lvl;
      if(key===sig||Date.now()-lastT<2500||money.present)return null;
      const t=(lvl==="খুব কাছে"?"থামুন! ":"")+zs.map(function(z){return z+" বাধা"}).join(", ")+", "+lvl;
      return {p:lvl==="খুব কাছে"?9:7,t:t,commit:function(){sig=key;lastT=Date.now()}};
    }};
})();
[money,text,barcode,person,objs,scene,obst].forEach(X.register);

/* ---------- সেশন, কয়েন ও অ্যাড ---------- */
const K_USED="lom_x_used",K_COINS="lom_x_coins";
const used=function(){return +ls(K_USED,0)||0};
const coins=function(){return +ls(K_COINS,0)||0};
function paintInfo(){
  const left=Math.max(0,CFG.FREE-used());
  setSt("xInfo","বিনামূল্যের সেশন বাকি: "+B(left)+"। কয়েন: "+B(coins())+"।");
}
function canStart(){return isDev()||used()<CFG.FREE||coins()>=CFG.COST}
function consume(){
  if(isDev())return;
  if(used()>=CFG.FREE)lsS(K_COINS,coins()-CFG.COST);
  lsS(K_USED,used()+1);
}
async function watchAd(){
  const A=window.__LOM_ADS;
  const test=(A&&A.cfg&&typeof A.cfg.TEST==="boolean")?A.cfg.TEST:CFG.AD_TEST;
  const unit=test?CFG.AD_TEST_UNIT:CFG.AD_UNIT;
  if(!native()){await sleep(2500);return {ok:true,err:""}}
  let loaded=false,err="";
  for(let i=0;i<4&&!loaded;i++){
    let r=null;try{r=await nat("adLoad",unit)}catch(e){}
    if(r===true){loaded=true;break}
    err=typeof r==="string"?r:"E?";
    await sleep(2500);
  }
  if(!loaded)return {ok:false,err:err};
  let ok=false;try{ok=(await nat("adShow"))===true}catch(e){}
  try{nat("adLoad",unit).catch(function(){})}catch(e){}
  return {ok:ok,err:ok?"":"show"};
}
function adMsg(c){
  if(c==="E3")return "এখন কোনো বিজ্ঞাপন পাওয়া যাচ্ছে না। নতুন অ্যাড আইডিতে প্রথম কিছু ঘণ্টা বা দিন এমন হয়। পরে আবার চেষ্টা করুন।";
  if(c==="E2")return "ইন্টারনেট নেই বা খুব দুর্বল। ইন্টারনেট দেখে আবার চেষ্টা করুন।";
  if(c==="E1")return "অ্যাড আইডিতে সমস্যা আছে। ডেভেলপারকে জানান।";
  if(c==="E0")return "অ্যাড সার্ভারে সাময়িক সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।";
  return "অ্যাড লোড হয়নি। ত্রুটির কোড "+c.replace(/[^0-9A-Za-z?]/g,"")+"। আবার চেষ্টা করুন।";
}
async function adCoins(){
  await sayW("অ্যাড আসছে। একটু অপেক্ষা করুন।");
  const r=await watchAd();
  if(r.ok){lsS(K_COINS,coins()+CFG.PER_AD);paintInfo();say("ধন্যবাদ! আপনি "+B(CFG.PER_AD)+" কয়েন পেয়েছেন।")}
  else if(r.err==="show")say("অ্যাড সম্পূর্ণ দেখা হয়নি, তাই কয়েন যোগ হয়নি। আবার চেষ্টা করুন।");
  else{setSt("xSt","অ্যাড ত্রুটি: "+r.err);say(adMsg(r.err))}
}

const S={id:0,active:false,pend:[],timer:0,darkWarned:false};
async function startExplore(){
  if(S.active)return;
  if(!canStart()){
    await sayW("প্রিয় ব্যবহারকারী, আপনার বিনামূল্যের সেশন শেষ হয়েছে। একটি ছোট অ্যাড দেখলে আপনি "+B(CFG.PER_AD)+" কয়েন পাবেন, তা দিয়ে আরও সেশন চালাতে পারবেন। অ্যাড দেখতে অ্যাড দেখে কয়েন নিন বাটনে ডাবল ট্যাপ করুন।");
    return;
  }
  consume();paintInfo();
  const id=++S.id;S.active=true;S.pend=[];S.darkWarned=false;S.torchTries=0;S.dark=false;S.quiet=Date.now();
  [money,text,barcode,person,objs,scene,obst].forEach(function(m){m.reset()});
  beeper.ensure();setSt("xSt","ক্যামেরা চালু হচ্ছে...");
  try{await camOn()}catch(e){
    S.active=false;setSt("xSt","ক্যামেরা চালু হয়নি");
    say("ক্যামেরা চালু করা যায়নি। ক্যামেরার অনুমতি দিয়েছেন কিনা দেখুন।");return;
  }
  if(id!==S.id){camOff();return}
  setSt("xSt","এক্সপ্লোর মোড চালু");
  await sayW("এক্সপ্লোর মোড চালু। আমি সামনের টাকা, বাংলা ও ইংরেজি লেখা, বারকোড, মানুষ, বাধা ও আশেপাশের জিনিস নিজে থেকেই জানাব। বন্ধ করতে বন্ধ বাটনে ডাবল ট্যাপ করুন।");
  S.timer=setInterval(function(){lightTick(S)},4000);lightTick(S);
  await loop(id);
}
async function loop(id){
  const mask=X.mods.reduce(function(m,x){return m|x.mask},0);
  let n=0;
  while(id===S.id){
    const pm=S.pend.shift();
    if(pm){await sayW(pm);continue}
    const f=grab(800);
    if(!f){await sleep(300);continue}
    let r=null;
    let mk=(++n%2)?mask:(mask&~16);if(n%3!==0)mk&=~64;
    try{r=await Promise.race([nat("scan",f,mk),sleep(12000).then(function(){return {err:"timeout"}})])}catch(e){
      setSt("xSt","এই সংস্করণে সুবিধাটি নেই");say("ক্যামেরা বিশ্লেষণের সুবিধা এই সংস্করণে নেই।");break;
    }
    if(r&&r.err&&!window.__SCANERR){window.__SCANERR=1;setSt("xSt","বিশ্লেষণ ত্রুটি: "+String(r.err).slice(0,60));say("ক্যামেরার ছবি বিশ্লেষণে সমস্যা হচ্ছে। কারণ: "+String(r.err).slice(0,60)+"। ডেভেলপারকে জানান।")}
    if(id!==S.id)break;
    let best=null;
    X.mods.forEach(function(m){
      let c=null;try{c=m.tick(r||{})}catch(e){}
      if(c&&(!best||c.p>best.p))best=c;
    });
    if(!best&&Date.now()-S.quiet>14000){
      S.quiet=Date.now();
      await sayW(S.dark?"অন্ধকার, তাই কিছু বোঝা যাচ্ছে না। আলো জ্বালান বা আলোর দিকে ঘুরুন।":"সামনে চেনার মতো কিছু পাচ্ছি না। ফোনটা একটু ধীরে নাড়ুন।");
    }
    if(best){
      S.quiet=Date.now();best.commit();setSt("xSt",best.t.slice(0,80));
      if(best.go)await best.go();
      else if(best.en){await sayW(best.pre||"");await sayEnW(best.t)}
      else await sayW(best.t);
    }
    await sleep(100);
  }
  if(id===S.id)stopExplore(false);
}
function stopExplore(rate){
  const was=S.active;
  S.id++;S.active=false;S.pend=[];
  if(S.timer){clearInterval(S.timer);S.timer=0}
  beeper.set(0);camOff();stopSay();
  if(torchOn&&torchAuto){setTorch(false);torchAuto=false}
  setSt("xSt","বন্ধ আছে");
  if(was&&rate)askRating();
}

/* ---------- রেটিং ও ফায়ারবেস ---------- */
const K_RQ="lom_x_rq";
async function flushRatings(){
  const q=ls(K_RQ,[]);if(!q.length||!navigator.onLine)return;
  const rest=[];
  for(const it of q){
    try{
      const r=await fetch(CFG.FB+"/ratings.json",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({ts:{".sv":"timestamp"}},it))});
      if(!r.ok)rest.push(it);
    }catch(e){rest.push(it)}
  }
  lsS(K_RQ,rest);
}
function saveRating(stars,excellent){
  const q=ls(K_RQ,[]);
  q.push({stars:stars,excellent:!!excellent,name:nm(),when:new Date().toISOString()});
  lsS(K_RQ,q.slice(-50));
  flushRatings();
}
function askRating(){
  if($("xRate"))return;
  const d=document.createElement("div");
  d.id="xRate";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","xRateT");
  d.style.cssText="position:fixed;inset:0;z-index:120;background:rgba(5,8,18,.94);overflow-y:auto;padding:24px 16px;color:#f4efe0";
  let h='<h2 id="xRateT" tabindex="-1" style="color:#f2b84b;font-size:20px">আমি আপনাকে কিরকম সেবা দিতে পেরেছি?</h2><div class="lzRow" style="margin-top:14px">';
  for(let i=1;i<=5;i++)h+='<button class="lzBtn s" data-s="'+i+'">'+"⭐".repeat(i)+" "+B(i)+" স্টার</button>";
  h+='<button class="lzBtn" data-s="5" data-x="1">🌟 Excellent (অসাধারণ)</button><button class="lzBtn r" data-s="0">পরে বলব</button></div>';
  d.innerHTML=h;document.body.appendChild(d);
  d.addEventListener("click",function(e){
    const b=e.target.closest("button");if(!b)return;
    const s=+b.getAttribute("data-s");
    if(s>0){saveRating(s,b.getAttribute("data-x")==="1");say("ধন্যবাদ! আপনার মতামত আমাদের কাছে পৌঁছে গেছে।")}
    d.remove();
  });
  say("আমি আপনাকে কিরকম সেবা দিতে পেরেছি? এক থেকে পাঁচ স্টার বেছে নিন, অথবা Excellent বাটন চাপুন।");
  try{$("xRateT").focus()}catch(e){}
}

/* ---------- ব্যবহারকারীর ডেটা মোছা ---------- */
let delArmed=0;
function delData(){
  if(Date.now()-delArmed>8000){
    delArmed=Date.now();
    setSt("dSt","সত্যিই মুছবেন? আবার চাপুন। কয়েন, অগ্রগতি ও প্রিমিয়াম কোডও মুছে যাবে।");
    say("সত্যিই সব ডেটা মুছবেন? কয়েন, অগ্রগতি ও প্রিমিয়াম কোডও মুছে যাবে। নিশ্চিত হলে আট সেকেন্ডের মধ্যে আবার ডাবল ট্যাপ করুন।");
    return;
  }
  try{
    const ks=[];for(let i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));
    ks.forEach(function(k){if(/^lom|^all_levels/.test(k))localStorage.removeItem(k)});
  }catch(e){}
  say("আপনার সব ডেটা মুছে ফেলা হয়েছে।");
  setTimeout(function(){try{location.reload()}catch(e){}},2500);
}

/* ---------- ওয়েলকাম ব্যানার ---------- */
function welcomeBanner(){
  if(ls("lom_x_seen","")===CFG.VER||$("xWel"))return;
  const d=document.createElement("div");
  d.id="xWel";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","xWelT");
  d.style.cssText="position:fixed;inset:0;z-index:110;background:linear-gradient(160deg,#0b1020,#1b2750);overflow-y:auto;padding:28px 18px;color:#f4efe0;text-align:center";
  d.innerHTML='<svg aria-hidden="true" width="96" height="96" viewBox="0 0 96 96" style="display:block;margin:0 auto 12px"><defs><radialGradient id="xg"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e9a82f"/></radialGradient></defs><circle cx="48" cy="48" r="44" fill="url(#xg)" opacity=".25"/><circle cx="48" cy="40" r="20" fill="url(#xg)"/><rect x="30" y="62" width="36" height="22" rx="10" fill="#f2b84b"/><circle cx="41" cy="38" r="3" fill="#241a04"/><circle cx="55" cy="38" r="3" fill="#241a04"/><path d="M40 47 Q48 54 56 47" stroke="#241a04" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'
   +'<h2 id="xWelT" tabindex="-1" style="color:#f2b84b;font-size:21px;line-height:1.5">'+QUOTE+'</h2>'
   +'<p style="font-size:15px;line-height:1.8;color:#dfe6ff;margin:14px 0">'+UPD+'</p>'
   +'<div class="lzRow" style="justify-content:center"><button class="lzBtn" id="xWelGo">এক্সপ্লোর মোডে প্রবেশ করুন</button><button class="lzBtn s" id="xWelNo">পরে</button></div>';
  document.body.appendChild(d);
  const close=function(){lsS("lom_x_seen",CFG.VER);d.remove();stopSay()};
  $("xWelGo").onclick=function(){close();const b=$("lzMindBtn");if(b)b.click()};
  $("xWelNo").onclick=close;
  try{$("xWelT").focus()}catch(e){}
}
function addNotice(){
  const T="সামনে আসছে";let a=ls("lom2_notices",null);
  if(!a)a=[{t:"মনের আলো-তে স্বাগতম",b:"নতুন হোম, শপ ও এক্সপ্লোর যুক্ত হয়েছে।",d:"২০২৬"}];
  if(a.some(function(x){return x.t===T}))return;
  a.unshift({t:T,b:"এক্সপ্লোর মোডে নতুন সুবিধা যুক্ত হয়েছে। শীঘ্রই আসছে: সেলফি মোড, মানুষ চেনা, বাজার দর, ব্লুটুথ স্কেল ও আরও ভাষা।",d:new Date().toLocaleDateString("bn-BD")});
  lsS("lom2_notices",a.slice(0,30));
}

/* ---------- পেজ ---------- */
const card=function(t,b){return '<div class="lzCard"><h3>'+t+'</h3>'+b+'</div>'};
const btn=function(id,t,s){return '<button class="lzBtn'+(s?' s':'')+'" id="'+id+'">'+t+'</button>'};
function build(){
  const app=$("lzApp"),home=$("pg_home");
  if(!app||!home)return false;
  const old=$("pg_mind");
  if(old&&old.getAttribute("data-v")==="3")return true;
  if(old)old.remove();
  const ob=$("lzMindBtn");if(ob)ob.remove();
  const ex=home.querySelector('[data-go="explore"]');if(!ex)return false;
  const b0=document.createElement("button");
  b0.className="lzBig";b0.id="lzMindBtn";b0.setAttribute("data-go","mind");b0.textContent="🧠 মাইন্ড এআই";
  ex.insertAdjacentElement("afterend",b0);

  const sec=document.createElement("section");
  sec.className="lzPg";sec.id="pg_mind";sec.hidden=true;sec.setAttribute("data-v","3");
  let h='<div class="lzBar"><button class="lzBtn s lzBack" aria-label="ব্যাক, আগের পেজে ফিরে যাও">← ব্যাক (Back)</button><h2>🧠 মাইন্ড এআই</h2></div>';
  h+=card("💛 স্বাগতম",'<p id="mindWel"></p><div class="lzRow">'+btn("mindSay","🔊 আবার শোনো",1)+'</div>');
  h+=card("⚠ গুরুত্বপূর্ণ বার্তা",'<p id="mindDisc"></p><div class="lzRow">'+btn("mindDiscSay","🔊 বার্তাটি শোনো",1)+'</div>');
  h+=card(TITLE,'<p class="lzSm">চালু করলে ক্যামেরা একটানা চলে। সামনে টাকা, ইংরেজি লেখা, বারকোড বা মানুষ এলে নিজে থেকেই জানাবে। আলো কম হলে টর্চ নিজে চালু হবে। মানুষ কাছে এলে বাঁশির সুর দ্রুত ও উঁচু হবে।</p><p id="xInfo" class="lzSm"></p><p id="xSt" class="lzSm">বন্ধ আছে</p><div class="lzRow">'+btn("xGo","▶ এক্সপ্লোর মোড চালু করো")+btn("xStop","⏹ বন্ধ করো",1)+btn("xAd","🎁 অ্যাড দেখে কয়েন নিন",1)+'</div>');
  h+=card("🗑 আমার ডেটা",'<p class="lzSm">এই ফোনে জমা থাকা কয়েন, অগ্রগতি ও কোড মুছে ফেলতে পারবেন।</p><p id="dSt" class="lzSm"></p><div class="lzRow">'+btn("dDel","🗑 সব ডেটা মুছে ফেলো",1)+'</div>');
  h+=card("🚧 সামনে আসছে",'<div class="lzMsg">🤳 সেলফি মোড</div><div class="lzMsg">👤 মানুষ চিনে রাখা</div><div class="lzMsg">🛒 লোকেশন অনুযায়ী বাজার দর</div><div class="lzMsg">⚖ ব্লুটুথ স্কেলে অটো ওজন ও দাম</div><div class="lzMsg">🔎 হারানো জিনিস খোঁজা</div><div class="lzMsg">🌐 আরও ভাষা</div>');
  sec.innerHTML=h;app.appendChild(sec);
  $("mindDisc").textContent=DISC;

  $("mindSay").onclick=function(){say(QUOTE+" "+nm()+", তুমি এখানে এসেছো, এটাই একটা সুন্দর শুরু।")};
  $("mindDiscSay").onclick=function(){say(DISC)};
  $("xGo").onclick=startExplore;
  $("xStop").onclick=function(){stopExplore(true)};
  $("xAd").onclick=adCoins;
  $("dDel").onclick=delData;
  paintInfo();

  let first=true;
  new MutationObserver(function(){
    if(sec.hidden){stopExplore(true);return}
    $("mindWel").textContent=QUOTE;paintInfo();
    if(first){first=false;say(QUOTE+" "+DISC)}else say("মাইন্ড এআই।");
  }).observe(sec,{attributes:true,attributeFilter:["hidden"]});
  return true;
}
document.addEventListener("visibilitychange",function(){if(document.hidden&&S.active)stopExplore(false)});
window.addEventListener("online",flushRatings);

if(!CFG.CLOUD_SAVE){try{if(localStorage.getItem("lom_cloud_v1")===CFG.FB)localStorage.removeItem("lom_cloud_v1")}catch(e){}}
let n=0;
(function wait(){
  if(n++>150)return;
  if($("pg_home")&&$("lzApp")){setTimeout(function(){build();addNotice();welcomeBanner();flushRatings()},1200);return}
  setTimeout(wait,200);
})();
})();
