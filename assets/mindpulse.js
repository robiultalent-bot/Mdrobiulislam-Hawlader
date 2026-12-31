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

const bn=function(n){return num(n)};
const esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]})};
const g=function(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const s_=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* ---------- ভাষা (ফোনের ভাষা অনুযায়ী শুরু, সেটিংসে বদলানো যায়) ---------- */
const HI="०१२३४५६७८९";
function detectLang(){const l=String((navigator.languages&&navigator.languages[0])||navigator.language||"en").toLowerCase();return l.indexOf("bn")===0?"bn":l.indexOf("hi")===0?"hi":"en"}
let LANG=(function(){try{const u=localStorage.getItem("lom_uilang");if(u==="bn"||u==="en"||u==="hi")return u}catch(e){}return g("mp_lang",null)||detectLang()})();
const num=function(n){return String(n).replace(/\d/g,function(d){return LANG==="bn"?BN[d]:LANG==="hi"?HI[d]:d})};
const D={
"মাইন্ডপালস নিউজ":["MindPulse News","माइंडपल्स न्यूज़"],
"ব্যাক, আগের পেজে ফিরে যাও":["Back to the previous page","वापस, पिछले पेज पर जाएँ"],
"← ব্যাক (Back)":["← Back","← वापस"],
"বুলেটিন লোড হচ্ছে…":["Loading bulletin…","बुलेटिन लोड हो रहा है…"],
"🔄 নতুন খবর দেখো":["🔄 Check for new news","🔄 नई खबरें देखें"],
"নতুন বুলেটিন আছে কি না দেখো":["Check whether a new bulletin is available","देखें कि नया बुलेटिन है या नहीं"],
"অডিও প্লেয়ার":["Audio player","ऑडियो प्लेयर"],
"কিছু চলছে না":["Nothing is playing","कुछ नहीं चल रहा"],
"▶ প্লে":["▶ Play","▶ चलाएँ"],
"প্লে":["Play","चलाएँ"],
"প্লে, বুলেটিন শুরু করো":["Play, start the bulletin","चलाएँ, बुलेटिन शुरू करें"],
"⏸ পজ":["⏸ Pause","⏸ रोकें"],
"পজ":["Pause","रोकें"],
"⏪ ১০ সে.":["⏪ 10 s","⏪ 10 सेकंड"],
"১০ সে. ⏩":["10 s ⏩","10 सेकंड ⏩"],
"১০ সেকেন্ড পিছনে যাও":["Go back 10 seconds","10 सेकंड पीछे जाएँ"],
"১০ সেকেন্ড এগিয়ে যাও":["Go forward 10 seconds","10 सेकंड आगे जाएँ"],
"অডিওর অবস্থান":["Audio position","ऑडियो की स्थिति"],
"শুরুতে":["At the start","शुरुआत में"],
"🔖 বুকমার্ক":["🔖 Bookmark","🔖 बुकमार्क"],
"🔖 বুকমার্ক করা":["🔖 Bookmarked","🔖 बुकमार्क किया"],
"এই পর্ব বুকমার্ক করো":["Bookmark this segment","इस हिस्से को बुकमार्क करें"],
"বুকমার্ক সরাও":["Remove bookmark","बुकमार्क हटाएँ"],
"🎵 মিউজিক: চালু":["🎵 Music: on","🎵 संगीत: चालू"],
"🎵 মিউজিক: বন্ধ":["🎵 Music: off","🎵 संगीत: बंद"],
"ব্যাকগ্রাউন্ড নিউজ মিউজিক চালু আছে, বন্ধ করতে ট্যাপ করো":["Background news music is on, tap to turn off","बैकग्राउंड म्यूज़िक चालू है, बंद करने के लिए टैप करें"],
"ব্যাকগ্রাউন্ড নিউজ মিউজিক বন্ধ আছে, চালু করতে ট্যাপ করো":["Background news music is off, tap to turn on","बैकग्राउंड म्यूज़िक बंद है, चालू करने के लिए टैप करें"],
"পরে শুনুন":["Listen later","बाद में सुनें"],
"পরে শুনুন, এই পর্ব এখন বাদ রাখো":["Listen later, skip this segment for now","बाद में सुनें, इस हिस्से को अभी छोड़ें"],
"পরের পর্ব":["Next segment","अगला हिस्सा"],
"পড়ার অংশ":["Reading panel","पढ़ने का हिस्सा"],
"✖ পড়া বন্ধ":["✖ Close","✖ बंद करें"],
"পড়া বন্ধ করো":["Close the reading panel","पढ़ना बंद करें"],
"ক্যাটাগরি ফিল্টার":["Category filter","श्रेणी फ़िल्टर"],
"বিজ্ঞাপন":["Advertisement","विज्ञापन"],
"ভাষা":["Language","भाषा"],
"বুলেটিনের ভাষা বাংলা":["Bulletins are in Bengali","बुलेटिन बांग्ला भाषा में हैं"],
"বুলেটিন পাওয়া যায়নি":["Bulletin not found","बुलेटिन नहीं मिला"],
"নতুন বুলেটিন খোঁজা হচ্ছে…":["Looking for a new bulletin…","नया बुलेटिन खोजा जा रहा है…"],
"এখনো কোনো বুলেটিন তৈরি হয়নি।":["No bulletin has been made yet.","अभी कोई बुलेटिन नहीं बना है।"],
"ইন্টারনেট বা সার্ভারে সমস্যা।":["Internet or server problem.","इंटरनेट या सर्वर में समस्या।"],
"{0} একটু পরে আবার চেষ্টা করো।":["{0} Please try again in a moment.","{0} थोड़ी देर बाद फिर कोशिश करें।"],
"নতুন বুলেটিন এসেছে। বর্তমান অংশ শেষ হলে বা থামালে নতুনটা দেখতে নতুন খবর দেখো বোতামে আবার ট্যাপ করো।":["A new bulletin is available. When this part ends or you pause, tap the new news button again to open it.","नया बुलेटिन आ गया है। यह हिस्सा खत्म होने या रोकने के बाद देखने के लिए नई खबरें बटन फिर दबाएँ।"],
"অফলাইনে সংরক্ষিত বুলেটিন। ":["Saved offline bulletin. ","ऑफ़लाइन सहेजा गया बुलेटिन। "],
"আরজে":["RJ","आरजे"],
"ইন্টারনেট নেই, আগের বুলেটিন দেখানো হচ্ছে।":["No internet, showing the previous bulletin.","इंटरनेट नहीं है, पिछला बुलेटिन दिखाया जा रहा है।"],
"নতুন বুলেটিন এসেছে।":["A new bulletin is here.","नया बुलेटिन आ गया है।"],
"তুমি সর্বশেষ বুলেটিনেই আছো।":["You are on the latest bulletin.","आप नवीनतम बुलेटिन पर हैं।"],
"এখনো কোনো বুকমার্ক নেই। প্লেয়ারের বুকমার্ক বোতাম দিয়ে রাখো।":["No bookmarks yet. Use the bookmark button in the player.","अभी कोई बुकमार्क नहीं है। प्लेयर के बुकमार्क बटन से रखें।"],
"সূত্র: {0}":["Source: {0}","स्रोत: {0}"],
"🗑 বুকমার্ক সরাও":["🗑 Remove bookmark","🗑 बुकमार्क हटाएँ"],
"বুকমার্ক সরাও: {0}":["Remove bookmark: {0}","बुकमार्क हटाएँ: {0}"],
"বুকমার্ক করো: {0}":["Bookmark: {0}","बुकमार्क करें: {0}"],
"খোলা":["Open","खुला"],
"🔒 বন্ধ":["🔒 Locked","🔒 बंद"],
"পরে শুনবো":["Listen later","बाद में सुनेंगे"],
"▶ শুনুন":["▶ Listen","▶ सुनें"],
"শুনুন: {0}":["Listen: {0}","सुनें: {0}"],
"এই পর্বের অডিও এখন নেই।":["No audio for this segment right now.","इस हिस्से का ऑडियो अभी नहीं है।"],
"📖 পড়ুন":["📖 Read","📖 पढ़ें"],
"📖 পড়ুন 🔒":["📖 Read 🔒","📖 पढ़ें 🔒"],
"পড়ুন: {0}":["Read: {0}","पढ़ें: {0}"],
"পড়ুন: {0}, বিজ্ঞাপন দেখে খুলবে":["Read: {0}, opens after an ad","पढ़ें: {0}, विज्ञापन देखने पर खुलेगा"],
"🔖 {0}":["🔖 {0}","🔖 {0}"],
"{0} অংশ খুলতে বিজ্ঞাপন দেখুন":["Watch an ad to open {0}","{0} खोलने के लिए विज्ञापन देखें"],
"🔗 পত্রিকায় দেখুন ({0})":["🔗 See in the newspaper ({0})","🔗 अखबार में देखें ({0})"],
"পত্রিকায় দেখুন, {0}টি, {1}":["See in the newspaper, {0} items, {1}","अखबार में देखें, {0} खबरें, {1}"],
"এই নিউজটি পত্রিকায় দেখুন":["See this news in the newspaper","यह खबर अखबार में देखें"],
"এই নিউজটি পত্রিকায় দেখুন: {0}":["See this news in the newspaper: {0}","यह खबर अखबार में देखें: {0}"],
"পত্রিকায় দেখুন, {0}: {1}":["See in the newspaper, {0}: {1}","अखबार में देखें, {0}: {1}"],
"‘পরে শুনুন’ তালিকা খালি।":["The ‘Listen later’ list is empty.","‘बाद में सुनें’ सूची खाली है।"],
"এই ক্যাটাগরিতে কিছু নেই।":["Nothing in this category.","इस श्रेणी में कुछ नहीं है।"],
"পড়ার অংশ: {0}":["Reading: {0}","पढ़ना: {0}"],
"পরের পর্ব: {0}":["Next segment: {0}","अगला हिस्सा: {0}"],
"এই অংশ পড়তে নিচের বোতামে ট্যাপ করে একটি বিজ্ঞাপন দেখো। বিজ্ঞাপন দেখা সম্পূর্ণ তোমার ইচ্ছায়। চাইলে পরে শুনতেও পারো।":["To read this part, tap the button below and watch one ad. Watching is entirely your choice. You can also listen later.","इस हिस्से को पढ़ने के लिए नीचे के बटन पर टैप करके एक विज्ञापन देखें। विज्ञापन देखना पूरी तरह आपकी इच्छा पर है। चाहें तो बाद में सुनें।"],
"এই অংশ শুনতে নিচের বোতামে ট্যাপ করে একটি বিজ্ঞাপন দেখো। বিজ্ঞাপন দেখা সম্পূর্ণ তোমার ইচ্ছায়। চাইলে পরে শুনতেও পারো।":["To listen to this part, tap the button below and watch one ad. Watching is entirely your choice. You can also listen later.","इस हिस्से को सुनने के लिए नीचे के बटन पर टैप करके एक विज्ञापन देखें। विज्ञापन देखना पूरी तरह आपकी इच्छा पर है। चाहें तो बाद में सुनें।"],
"পরের পর্ব {0}। দুটো বোতাম আছে: {1}, আর পরে শুনুন।":["Next segment {0}. Two buttons: {1}, and listen later.","अगला हिस्सा {0}। दो बटन हैं: {1}, और बाद में सुनें।"],
"ফোনের কণ্ঠে পড়ে শোনানো হচ্ছে: {0}":["Reading aloud in the phone voice: {0}","फ़ोन की आवाज़ में पढ़कर सुनाया जा रहा है: {0}"],
"ফোনের কণ্ঠেও পড়া যায়নি। অংশটা লেখা আকারে পড়ে নাও।":["Could not read it with the phone voice either. Please read the text.","फ़ोन की आवाज़ से भी नहीं पढ़ा जा सका। कृपया लिखा हुआ पढ़ लें।"],
"এই পর্বের অডিও এখন নেই। লেখাটা পড়ে নাও।":["No audio for this segment right now. Please read the text.","इस हिस्से का ऑडियो अभी नहीं है। कृपया लिखा हुआ पढ़ लें।"],
"{0} লোড হচ্ছে, একটু অপেক্ষা করো…":["{0} is loading, please wait…","{0} लोड हो रहा है, कृपया प्रतीक्षा करें…"],
"{0} চলছে।":["{0} is playing.","{0} चल रहा है।"],
"অডিও চালানো যায়নি। আবার প্লে চাপো।":["Could not play the audio. Press play again.","ऑडियो नहीं चल सका। फिर से चलाएँ दबाएँ।"],
"আজকের বুলেটিন শেষ। শুনে ভালো লাগলে বুকমার্ক করে রাখতে পারো।":["Today's bulletin is over. Bookmark what you liked.","आज का बुलेटिन खत्म। पसंद आए तो बुकमार्क कर लें।"],
"{0} সেকেন্ড, মোট {1} সেকেন্ডের মধ্যে":["{0} seconds of {1} seconds","{1} सेकंड में से {0} सेकंड"],
"অন্য লিংকে চেষ্টা করা হচ্ছে।":["Trying another link.","दूसरे लिंक से कोशिश की जा रही है।"],
"অডিও লোড হয়নি (কোড {0})। ইন্টারনেট ঠিক আছে কি না দেখো, তারপর আবার প্লে চাপো। না হলে এই অংশ পড়ে নাও।":["The audio did not load (code {0}). Check your internet and press play again, or read this part.","ऑडियो लोड नहीं हुआ (कोड {0})। इंटरनेट जाँचें और फिर चलाएँ दबाएँ, या यह हिस्सा पढ़ लें।"],
"{0} পড়ার জন্য খোলা হয়েছে।":["{0} is open for reading.","{0} पढ़ने के लिए खुल गया है।"],
"বিজ্ঞাপন এখন নেই, তাই {0} বিনা বিজ্ঞাপনে খুলে দেওয়া হলো।":["No ad available now, so {0} was opened without an ad.","अभी विज्ञापन नहीं है, इसलिए {0} बिना विज्ञापन खोल दिया गया।"],
"বিজ্ঞাপন এখন পাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করো।":["No ad available right now. Please try again shortly.","अभी विज्ञापन उपलब्ध नहीं है। थोड़ी देर बाद फिर कोशिश करें।"],
"বিজ্ঞাপন আসছে। একটু অপেক্ষা করো।":["The ad is coming. Please wait.","विज्ञापन आ रहा है। कृपया प्रतीक्षा करें।"],
"এখন বিজ্ঞাপন পাওয়া যাচ্ছে না, তাই {0} বিনা বিজ্ঞাপনেই খুলে দেওয়া হলো।":["No ad available now, so {0} was opened without an ad.","अभी विज्ञापन नहीं मिल रहा, इसलिए {0} बिना विज्ञापन खोल दिया गया।"],
"ধন্যবাদ। {0} খুলে গেছে। শোনা ও পড়া দুটোই এই বুলেটিনে আর বিজ্ঞাপন দেখাবে না।":["Thank you. {0} is open. Listening and reading will not show another ad in this bulletin.","धन्यवाद। {0} खुल गया है। इस बुलेटिन में सुनने और पढ़ने के लिए फिर विज्ञापन नहीं दिखेगा।"],
"বিজ্ঞাপন সম্পূর্ণ দেখা যায়নি বা এখন পাওয়া যাচ্ছে না, তাই অংশটা খোলেনি। আবার চেষ্টা করো বা পরে শুনুন চাপো।":["The ad was not completed or is unavailable, so the part did not open. Try again or choose listen later.","विज्ञापन पूरा नहीं देखा गया या उपलब्ध नहीं है, इसलिए हिस्सा नहीं खुला। फिर कोशिश करें या बाद में सुनें चुनें।"],
"ঠিক আছে। {0} ‘পরে শুনুন’ তালিকায় রাখা হলো। ক্যাটাগরি ফিল্টারের ‘পরে শুনুন’ বোতামে পাবে।":["Okay. {0} was added to ‘Listen later’. Find it under the ‘Listen later’ filter.","ठीक है। {0} ‘बाद में सुनें’ सूची में रखा गया। फ़िल्टर में ‘बाद में सुनें’ बटन पर मिलेगा।"],
"বুকমার্ক সরানো হয়েছে।":["Bookmark removed.","बुकमार्क हटा दिया गया।"],
"বুকমার্ক করা হয়েছে।":["Bookmarked.","बुकमार्क कर दिया गया।"],
"এখনো বুলেটিন নেই।":["No bulletin yet.","अभी कोई बुलेटिन नहीं है।"],
"পজ করা হয়েছে।":["Paused.","रोक दिया गया।"],
"অডিও এখন নেই।":["No audio right now.","अभी ऑडियो नहीं है।"],
"১০ সেকেন্ড পিছনে গেছে।":["Went back 10 seconds.","10 सेकंड पीछे गया।"],
"১০ সেকেন্ড এগিয়ে গেছে।":["Went forward 10 seconds.","10 सेकंड आगे गया।"],
"আগে কোনো পর্ব চালাও।":["Play a segment first.","पहले कोई हिस्सा चलाएँ।"],
"ব্যাকগ্রাউন্ড মিউজিক চালু।":["Background music on.","बैकग्राउंड म्यूज़िक चालू।"],
"ব্যাকগ্রাউন্ড মিউজিক বন্ধ।":["Background music off.","बैकग्राउंड म्यूज़िक बंद।"],
"পড়া বন্ধ করা হয়েছে।":["Closed.","बंद किया गया।"],
"নতুন বুলেটিন খোলা হয়েছে।":["The new bulletin is open.","नया बुलेटिन खुल गया है।"],
"ভাষা বদলানো হয়েছে: বাংলা।":["Language changed: English.","भाषा बदली गई: हिन्दी।"],
"মূল পত্রিকার পাতা অ্যাপের ভেতরেই খুলবে।":["The newspaper page opens inside the app.","अखबार का पेज ऐप के अंदर ही खुलेगा।"],
"সব":["All","सभी"],"শিরোনাম":["Headlines","सुर्खियाँ"],"জাতীয়":["National","राष्ट्रीय"],"আন্তর্জাতিক":["International","अंतरराष्ट्रीय"],"ব্যবসা":["Business","व्यापार"],"খেলা":["Sports","खेल"],"আবহাওয়া":["Weather","मौसम"],"প্রযুক্তি":["Technology","प्रौद्योगिकी"],"বিজ্ঞান":["Science","विज्ञान"],"স্বাস্থ্য ও চিকিৎসা":["Health","स्वास्थ्य"],"বুকমার্ক":["Bookmarks","बुकमार्क"]
};
function t(k){
  let r=k;
  if(LANG!=="bn"){const e=D[k];if(e)r=e[LANG==="en"?0:1]}
  for(let i=1;i<arguments.length;i++)r=r.split("{"+(i-1)+"}").join(arguments[i]==null?"":arguments[i]);
  return r;
}
const CATN={headlines:"শিরোনাম",national:"জাতীয়",international:"আন্তর্জাতিক",business:"ব্যবসা",sports:"খেলা",weather:"আবহাওয়া",tech:"প্রযুক্তি",science:"বিজ্ঞান",health:"স্বাস্থ্য ও চিকিৎসা"};
const catName=function(sg){return CATN[sg.key]?t(CATN[sg.key]):sg.cat};


/* ---------- পেজের কাঠামো ---------- */
const FILTERS=[["all","সব"],["headlines","শিরোনাম"],["national","জাতীয়"],["international","আন্তর্জাতিক"],["business","ব্যবসা"],["sports","খেলা"],["weather","আবহাওয়া"],["tech","প্রযুক্তি"],["science","বিজ্ঞান"],["health","স্বাস্থ্য ও চিকিৎসা"],["bm","বুকমার্ক"],["later","পরে শুনুন"]];
const css=document.createElement("style");
css.textContent=
"#pg_news{--mpA:#f2b84b;--mpBg:#141b38;--mpBg2:#1b2447}"+
"#pg_news .mpBtn{font:inherit;font-size:15px;font-weight:700;border:2px solid #f2b84b;border-radius:14px;padding:12px 16px;background:linear-gradient(180deg,#ffd778,#f2b84b);color:#241a04;min-height:48px;box-shadow:0 2px 6px rgba(0,0,0,.35)}"+
"#pg_news .mpSrcBox{display:flex;flex-direction:column;gap:6px;margin:6px 0}"+
"#pg_news .mpLnk{text-align:start;font-size:14px;font-weight:500}"+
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
"#pg_news #mpReadB p{font-size:16px;line-height:1.9}"+
"#pg_news .lzBar h2{font-size:20px;letter-spacing:.2px}"+
"#pg_news .mpLang{padding:10px 14px}"+
"#pg_news .mpLang .lzRow{gap:8px}"+
"#pg_news .mpPill{border-radius:999px;padding:8px 16px;min-height:44px}"+
"#pg_news .mpPill[aria-pressed=true]{background:linear-gradient(180deg,#ffd778,#f2b84b);color:#241a04;border-color:#fff;box-shadow:0 0 0 3px #ffffff55}"+
"#pg_news .mpHero{background:radial-gradient(120% 140% at 0% 0%,#3b4b97 0%,#1a2350 55%,#101633 100%);border:1px solid #f2b84b;box-shadow:0 8px 24px rgba(0,0,0,.45)}"+
"#pg_news #mpPlayer{position:sticky;top:0;z-index:5;background:linear-gradient(180deg,#1d2757,#141b38);border-color:#6ea8ff}"+
"#pg_news .mpPlayBtn{min-width:120px;font-size:17px;border-radius:999px}"+
"#pg_news article.lzCard{transition:transform .15s,box-shadow .15s}"+
"#pg_news article.lzCard h3{display:flex;align-items:center;gap:6px;font-size:18px}"+
"#pg_news article.lzCard.mpNow{background:linear-gradient(180deg,#1f2a5c,#141b38)}"+
"#pg_news .mpSrcBox{background:#0f1530;border-radius:12px;padding:8px;border:1px dashed #3a4780}"+
"#pg_news .mpLnk{border-color:#3a4780;color:#dfe6ff;border-radius:12px}"+
"#pg_news .lzSm{color:#c9d2f0;font-size:13px}"+
"@media (prefers-reduced-motion:reduce){#pg_news *{transition:none!important}}";
document.head.appendChild(css);

app.insertAdjacentHTML("beforeend",
'<section class="lzPg" id="pg_news" hidden data-a="মাইন্ডপালস নিউজ" aria-label="মাইন্ডপালস নিউজ">'+
 '<div class="lzBar"><button class="lzBtn s lzBack" data-a="ব্যাক, আগের পেজে ফিরে যাও" data-t="← ব্যাক (Back)" aria-label="ব্যাক, আগের পেজে ফিরে যাও">← ব্যাক (Back)</button><h2 data-t="মাইন্ডপালস নিউজ" data-pre="📰 ">📰 মাইন্ডপালস নিউজ</h2></div>'+
 '<div class="lzCard mpLang" id="mpLang" role="group" data-a="ভাষা" aria-label="ভাষা"><span class="lzSm" data-t="ভাষা" data-pre="🌐 ">🌐 ভাষা</span><div class="lzRow"><button class="mpBtn s mpPill" data-lang="bn" lang="bn">বাংলা</button><button class="mpBtn s mpPill" data-lang="en" lang="en">English</button><button class="mpBtn s mpPill" data-lang="hi" lang="hi">हिन्दी</button></div><p class="lzSm" id="mpLangNote" data-t="বুলেটিনের ভাষা বাংলা"></p></div>'+
 '<div class="lzCard mpHero" id="mpHead"><h3 id="mpEd" data-t="বুলেটিন লোড হচ্ছে…">বুলেটিন লোড হচ্ছে…</h3><p id="mpMeta"></p>'+
  '<div class="lzRow"><button class="mpBtn s" id="mpRefresh" data-t="🔄 নতুন খবর দেখো" data-a="নতুন বুলেটিন আছে কি না দেখো" aria-label="নতুন বুলেটিন আছে কি না দেখো">🔄 নতুন খবর দেখো</button></div></div>'+
 '<div class="lzCard mpNow" id="mpPlayer" role="group" data-a="অডিও প্লেয়ার" aria-label="অডিও প্লেয়ার">'+
  '<h3 id="mpNowT" data-t="কিছু চলছে না">কিছু চলছে না</h3>'+
  '<div class="lzRow">'+
   '<button class="mpBtn mpPlayBtn" id="mpPlay" aria-label="প্লে">▶ প্লে</button>'+
   '<button class="mpBtn s" id="mpBack" data-t="⏪ ১০ সে." data-a="১০ সেকেন্ড পিছনে যাও" aria-label="১০ সেকেন্ড পিছনে যাও">⏪ ১০ সে.</button>'+
   '<button class="mpBtn s" id="mpFwd" data-t="১০ সে. ⏩" data-a="১০ সেকেন্ড এগিয়ে যাও" aria-label="১০ সেকেন্ড এগিয়ে যাও">১০ সে. ⏩</button>'+
  '</div>'+
  '<label class="lzSm" for="mpSeek" data-t="অডিওর অবস্থান">অডিওর অবস্থান</label><input type="range" id="mpSeek" min="0" max="100" value="0" step="1" data-a="অডিওর অবস্থান" aria-label="অডিওর অবস্থান" aria-valuetext="শুরুতে">'+
  '<div class="lzRow">'+
   '<button class="mpBtn s" id="mpBm" aria-pressed="false" aria-label="এই পর্ব বুকমার্ক করো">🔖 বুকমার্ক</button>'+
   '<button class="mpBtn s" id="mpMusic" aria-pressed="true" aria-label="ব্যাকগ্রাউন্ড নিউজ মিউজিক চালু আছে">🎵 মিউজিক: চালু</button>'+
  '</div>'+
  '<p class="lzSm" id="mpStatus" role="status" aria-live="polite"></p>'+
 '</div>'+
 '<div class="lzCard mpGate" id="mpGate" hidden role="region" data-a="পরের পর্ব" aria-label="পরের পর্ব"><h3 id="mpGateT" tabindex="-1"></h3><p id="mpGateP"></p>'+
  '<div class="lzRow"><button class="mpBtn" id="mpUnlock"></button><button class="mpBtn s" id="mpLater" data-t="পরে শুনুন" data-a="পরে শুনুন, এই পর্ব এখন বাদ রাখো" aria-label="পরে শুনুন, এই পর্ব এখন বাদ রাখো">পরে শুনুন</button></div></div>'+
 '<div class="lzCard mpNow" id="mpRead" hidden role="region" data-a="পড়ার অংশ" aria-label="পড়ার অংশ"><h3 id="mpReadT" tabindex="-1"></h3><div id="mpReadB"></div><div class="lzRow"><button class="mpBtn s" id="mpReadX" data-t="✖ পড়া বন্ধ" data-a="পড়া বন্ধ করো" aria-label="পড়া বন্ধ করো">✖ পড়া বন্ধ</button></div></div>'+
 '<div class="lzRow" id="mpFilters" role="group" data-a="ক্যাটাগরি ফিল্টার" aria-label="ক্যাটাগরি ফিল্টার"></div>'+
 '<div id="mpList" style="margin-top:12px"></div>'+
 /* এখানে চাইলে পরে নন-ইন্ট্রুসিভ ব্যানার বিজ্ঞাপন বসানো যাবে */
 '<div id="mpBanner" role="region" data-a="বিজ্ঞাপন" aria-label="বিজ্ঞাপন" hidden></div>'+
'</section>');

/* হোমে বোতাম */
const exploreBtn=home.querySelector('[data-go="explore"]');
const hb=document.createElement("button");
hb.className="lzBig";hb.id="mpHome";hb.setAttribute("data-go","news");
hb.innerHTML="📰 মাইন্ডপালস নিউজ";
hb.setAttribute("aria-label","মাইন্ডপালস নিউজ");
if(exploreBtn)exploreBtn.insertAdjacentElement("afterend",hb);else home.appendChild(hb);

/* ---------- অবস্থা ---------- */
let DATA=null,cur=-1,filter="all",playing=false,pendingNew=null,loadedAt=0,seekDrag=false;
function applyStatic(){
  document.documentElement.setAttribute("data-mplang",LANG);
  const root=$("pg_news");if(!root)return;
  root.querySelectorAll("[data-t]").forEach(function(e){e.textContent=(e.dataset.pre||"")+t(e.dataset.t)});
  root.querySelectorAll("[data-a]").forEach(function(e){e.setAttribute("aria-label",t(e.dataset.a))});
  root.querySelectorAll("[data-lang]").forEach(function(e){e.setAttribute("aria-pressed",e.dataset.lang===LANG)});
  const ln=$("mpLangNote");if(ln)ln.hidden=(LANG==="bn");
  const h=$("mpHome");if(h){h.textContent="📰 "+t("মাইন্ডপালস নিউজ");h.setAttribute("aria-label",t("মাইন্ডপালস নিউজ"))}
  const r=$("pg_news").querySelector("h2");if(r)r.textContent="📰 "+t("মাইন্ডপালস নিউজ");
}
function applyStaticLite(){}
function setLang(l){
  LANG=l;s_("mp_lang",l);applyStatic();paintMusic();
  if(DATA){paintAll();$("mpMeta").textContent=metaText(false)}else{$("mpEd").textContent=t("বুলেটিন লোড হচ্ছে…")}
  status(LANG==="bn"?"ভাষা বদলানো হয়েছে: বাংলা।":LANG==="hi"?"भाषा बदल गई: हिन्दी।":"Language changed: English.");
  try{window.__UIL&&window.__UIL.get()!==l&&window.__UIL.set(l)}catch(e){}
}
window.__MP_SET=function(l){if(l!==LANG)setLang(l)};
const A=new Audio();A.preload="auto";
const status=function(m){const e=$("mpStatus");if(e)e.textContent=m};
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
  b.textContent=t(M.on?"🎵 মিউজিক: চালু":"🎵 মিউজিক: বন্ধ");
  b.setAttribute("aria-label",t(M.on?"ব্যাকগ্রাউন্ড নিউজ মিউজিক চালু আছে, বন্ধ করতে ট্যাপ করো":"ব্যাকগ্রাউন্ড নিউজ মিউজিক বন্ধ আছে, চালু করতে ট্যাপ করো"));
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
let offlineMeta=false;
function metaText(){return DATA?((offlineMeta?t("অফলাইনে সংরক্ষিত বুলেটিন। "):"")+DATA.date+(DATA.rj&&DATA.rj.name?" · "+t("আরজে")+" "+DATA.rj.name:"")):""}
async function load(manual){
  adPreload();
  const btn=$("mpRefresh");btn.disabled=true;
  if(manual)status(t("নতুন বুলেটিন খোঁজা হচ্ছে…"));
  let d=null,fromCache=false,why="";
  try{
    const x=fixData(await getJson(FB_URL+"?t="+Date.now(),30000));
    if(valid(x)){d=x;s_("mp_cache",x)}else why=t("এখনো কোনো বুলেটিন তৈরি হয়নি।");
  }catch(e){why=t("ইন্টারনেট বা সার্ভারে সমস্যা।")}
  if(!d){const c=g("mp_cache",null);if(valid(fixData(c))){d=c;fromCache=true}}
  btn.disabled=false;loadedAt=Date.now();
  if(!d){DATA=null;paintAll();$("mpEd").textContent=t("বুলেটিন পাওয়া যায়নি");$("mpMeta").textContent=t("{0} একটু পরে আবার চেষ্টা করো।",why);status(why);return}
  if(DATA&&DATA.id!==d.id&&playing){pendingNew=d;status(t("নতুন বুলেটিন এসেছে। বর্তমান অংশ শেষ হলে বা থামালে নতুনটা দেখতে নতুন খবর দেখো বোতামে আবার ট্যাপ করো।"));return}
  pendingNew=null;
  const changed=!DATA||DATA.id!==d.id;
  DATA=d;if(changed)cur=-1;
  paintAll();
  offlineMeta=fromCache;$("mpMeta").textContent=metaText();
  if(manual)status(t(fromCache?"ইন্টারনেট নেই, আগের বুলেটিন দেখানো হচ্ছে।":(changed?"নতুন বুলেটিন এসেছে।":"তুমি সর্বশেষ বুলেটিনেই আছো।")));
}

/* ---------- আঁকা ---------- */
function unlockLabel(sg){return t("{0} অংশ খুলতে বিজ্ঞাপন দেখুন",catName(sg))}
function paintFilters(){
  $("mpFilters").innerHTML=FILTERS.map(function(f){
    return '<button class="mpBtn s mpPill" data-f="'+f[0]+'" aria-pressed="'+(filter===f[0])+'">'+(ICO[f[0]]?ICO[f[0]][0]+' ':'')+esc(t(f[1]))+'</button>';
  }).join("");
}
function paintList(){
  const box=$("mpList");
  if(!DATA){box.innerHTML="";return}
  let h="";
  if(filter==="bm"){
    const l=bms();
    if(!l.length)h='<div class="lzCard"><p>'+t("এখনো কোনো বুকমার্ক নেই। প্লেয়ারের বুকমার্ক বোতাম দিয়ে রাখো।")+'</p></div>';
    l.forEach(function(b,i){
      h+='<article class="lzCard"><h3>'+esc(b.title)+'</h3><p><span class="mpTag">'+esc(b.cat)+'</span><span class="mpTag">'+esc(b.date||"")+'</span></p><p>'+esc(b.summary)+'</p>'+(b.sources?'<p class="lzSm">'+esc(t("সূত্র: {0}",b.sources))+'</p>':"")+
        '<div class="lzRow"><button class="mpBtn s" data-rmbm="'+i+'" aria-label="'+esc(t("বুকমার্ক সরাও: {0}",b.title))+'">'+t("🗑 বুকমার্ক সরাও")+'</button></div></article>';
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
      '<p><span class="mpTag">'+esc(catName(sg))+'</span>'+(open?'<span class="mpTag">'+t("খোলা")+'</span>':'<span class="mpTag">'+t("🔒 বন্ধ")+'</span>')+(lt.indexOf(sg.key)>=0?'<span class="mpTag">'+t("পরে শুনবো")+'</span>':"")+'</p>'+
      (sg.summary?'<p>'+esc(sg.summary)+'</p>':"")+
      (sg.sources?'<p class="lzSm">'+esc(t("সূত্র: {0}",sg.sources))+'</p>':"")+
      (sg.links&&sg.links.length?'<div class="lzRow"><button class="mpBtn s" data-src="'+i+'" aria-expanded="false" aria-label="'+esc(t("পত্রিকায় দেখুন, {0}টি, {1}",num(sg.links.length),sg.title))+'">'+esc(t("🔗 পত্রিকায় দেখুন ({0})",num(sg.links.length)))+'</button></div><div class="mpSrcBox" id="mpSrc'+i+'" hidden></div>':"")+
      '<div class="lzRow">'+
       (sg.audio?(open?'<button class="mpBtn" data-play="'+i+'" aria-label="'+esc(t("শুনুন: {0}",sg.title))+'">'+t("▶ শুনুন")+'</button>':'<button class="mpBtn" data-unlock="'+i+'" aria-label="'+esc(unlockLabel(sg))+'">🔒 '+esc(unlockLabel(sg))+'</button>'):'<span class="lzSm">'+t("এই পর্বের অডিও এখন নেই।")+'</span>')+
       (sg.script?'<button class="mpBtn s" data-read="'+i+'" aria-label="'+esc(t(open?"পড়ুন: {0}":"পড়ুন: {0}, বিজ্ঞাপন দেখে খুলবে",sg.title))+'">'+t(open?"📖 পড়ুন":"📖 পড়ুন 🔒")+'</button>':'')+
       '<button class="mpBtn s" data-bm="'+i+'" aria-pressed="'+isBm+'" aria-label="'+esc(t(isBm?"বুকমার্ক সরাও: {0}":"বুকমার্ক করো: {0}",sg.title))+'">'+t(isBm?"🔖 বুকমার্ক করা":"🔖 বুকমার্ক")+'</button>'+
      '</div></article>';
  });
  if(!h)h='<div class="lzCard"><p>'+t(filter==="later"?"‘পরে শুনুন’ তালিকা খালি।":"এই ক্যাটাগরিতে কিছু নেই।")+'</p></div>';
  box.innerHTML=h;
}
function paintPlayer(){
  const sg=DATA&&cur>=0?DATA.segments[cur]:null;
  $("mpNowT").textContent=sg?sg.title:t("কিছু চলছে না");
  const p=$("mpPlay");p.textContent=t(playing?"⏸ পজ":"▶ প্লে");p.setAttribute("aria-label",t(playing?"পজ":(sg?"প্লে":"প্লে, বুলেটিন শুরু করো")));
  const b=$("mpBm"),on=!!(sg&&DATA&&bms().some(function(x){return x.id===DATA.id&&x.key===sg.key}));
  b.setAttribute("aria-pressed",on);b.textContent=t(on?"🔖 বুকমার্ক করা":"🔖 বুকমার্ক");
  b.setAttribute("aria-label",t(on?"বুকমার্ক সরাও":"এই পর্ব বুকমার্ক করো"));
}
function paintAll(){
  if(DATA)$("mpEd").textContent="📻 "+DATA.label;applyStaticLite();
  paintFilters();paintList();paintPlayer();
}

/* ---------- প্লেব্যাক ---------- */
function hideGate(){$("mpGate").hidden=true}
let gateMode="play";
function adPreload(){try{window.__LOM_ADS&&window.__LOM_ADS.preload&&window.__LOM_ADS.preload()}catch(e){}}
function showGate(i,announce,mode){
  gateMode=mode==="read"?"read":"play";
  adPreload();
  const sg=DATA.segments[i];if(!sg)return;
  A.pause();playing=false;musicFade(false);paintPlayer();
  $("mpGateT").textContent=t(gateMode==="read"?"পড়ার অংশ: {0}":"পরের পর্ব: {0}",sg.title);
  $("mpGateP").textContent=t(gateMode==="read"?"এই অংশ পড়তে নিচের বোতামে ট্যাপ করে একটি বিজ্ঞাপন দেখো। বিজ্ঞাপন দেখা সম্পূর্ণ তোমার ইচ্ছায়। চাইলে পরে শুনতেও পারো।":"এই অংশ শুনতে নিচের বোতামে ট্যাপ করে একটি বিজ্ঞাপন দেখো। বিজ্ঞাপন দেখা সম্পূর্ণ তোমার ইচ্ছায়। চাইলে পরে শুনতেও পারো।");
  const u=$("mpUnlock");u.textContent="🔒 "+unlockLabel(sg);u.setAttribute("aria-label",unlockLabel(sg));u.dataset.i=i;
  $("mpLater").dataset.i=i;
  $("mpGate").hidden=false;
  status(announce||t("পরের পর্ব {0}। দুটো বোতাম আছে: {1}, আর পরে শুনুন।",sg.title,unlockLabel(sg)));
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
  status(t("ফোনের কণ্ঠে পড়ে শোনানো হচ্ছে: {0}",sg.title));
  const cs=chunks(sg.script);
  try{
    for(let k=0;k<cs.length;k++){
      if(tok!==spk)return true;
      await window.flutter_inappwebview.callHandler("ttsSpeak",{text:cs[k],lang:"bn-BD",rate:0.5,pitch:1.0,volume:1.0});
    }
  }catch(e){if(tok===spk){ttsMode=false;playing=false;paintPlayer();musicFade(false);status(t("ফোনের কণ্ঠেও পড়া যায়নি। অংশটা লেখা আকারে পড়ে নাও।"))}return false}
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
  if(!sg.audio){status(t("এই পর্বের অডিও এখন নেই। লেখাটা পড়ে নাও।"));return}
  if(!isOpen(i)){showGate(i);return}
  hideGate();
  const tok=++loadTok;
  if(cur!==i||!resume||A.error||!A.src){
    cur=i;triedAlt=false;playing=true;paintAll();musicStart(i===0,kindOf(i));
    status(t("{0} লোড হচ্ছে, একটু অপেক্ষা করো…",sg.title));
    const u=await srcFor(sg);
    if(tok!==loadTok)return;
    lastSrc=u||driveAlt(sg.audio);
    try{A.pause()}catch(e){}
    A.src=lastSrc;try{A.load()}catch(e){}
  }
  const pr=A.play();
  playing=true;paintAll();
  status(t("{0} চলছে।",sg.title));
  musicStart(i===0&&A.currentTime<1,kindOf(i));
  const myTok=spk;clearTimeout(window.__mpWd);
  window.__mpWd=setTimeout(function(){if(playing&&!ttsMode&&spk===myTok&&A.paused&&A.readyState<2&&hasNativeTts()&&sg.script){dlog("watchdog",false,"no start 12s");speakSeg(i)}},12000);
  if(pr&&pr.catch)pr.catch(function(e){dlog("play-reject",false,e);if(hasNativeTts()&&sg.script&&!ttsMode){speakSeg(i);return}playing=false;paintPlayer();musicFade(false);status(t("অডিও চালানো যায়নি। আবার প্লে চাপো।"))});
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
  if(n<0){playing=false;musicFade(true);paintPlayer();status(t("আজকের বুলেটিন শেষ। শুনে ভালো লাগলে বুকমার্ক করে রাখতে পারো।"));return}
  if(isOpen(n)){playSeg(n);return}
  /* কখনো পর্ব চলার মাঝখানে অ্যাড নয়। শুধু পর্ব শেষ হলে বোতাম দেখানো হয় */
  cur=cur;playing=false;paintAll();showGate(n,null,"play");
}
A.addEventListener("ended",segEnded);
A.addEventListener("playing",function(){dlog("playing",true,"")});
A.addEventListener("timeupdate",function(){
  if(seekDrag||!A.duration||!isFinite(A.duration))return;
  const p=Math.round(A.currentTime/A.duration*100);
  const k=$("mpSeek");k.value=p;k.setAttribute("aria-valuetext",t("{0} সেকেন্ড, মোট {1} সেকেন্ডের মধ্যে",num(Math.floor(A.currentTime)),num(Math.floor(A.duration))));
});
A.addEventListener("error",function(){
  if(!A.src)return;
  const sg=DATA&&DATA.segments[cur];
  dlog("audio-error",false,"code "+(A.error?A.error.code:0)+" "+String(A.src).slice(0,40));
  if(sg&&!triedAlt&&sg.audio&&A.src!==sg.audio){triedAlt=true;A.src=sg.audio;try{A.load();A.play()}catch(e){}status(t("অন্য লিংকে চেষ্টা করা হচ্ছে।"));return}
  if(hasNativeTts()&&sg&&sg.script){speakSeg(cur);return}
  playing=false;paintPlayer();musicFade(false);
  const c=A.error?A.error.code:0;
  status(t("অডিও লোড হয়নি (কোড {0})। ইন্টারনেট ঠিক আছে কি না দেখো, তারপর আবার প্লে চাপো। না হলে এই অংশ পড়ে নাও।",num(c)));
});
$("mpSeek").addEventListener("input",function(e){seekDrag=true;if(A.duration&&isFinite(A.duration))A.currentTime=A.duration*Number(e.target.value)/100});
$("mpSeek").addEventListener("change",function(){seekDrag=false});

/* ---------- আনলক (Rewarded Ad: শুধু ব্যবহারকারী বোতাম চাপলে) ---------- */
function showRead(i){
  const sg=DATA&&DATA.segments[i];if(!sg||!sg.script)return;
  $("mpReadT").textContent=sg.title;
  $("mpReadB").innerHTML=String(sg.script).split(/\n+/).filter(function(x){return x.trim()}).map(function(x){return "<p>"+esc(x)+"</p>"}).join("");
  if(sg.links&&sg.links.length){$("mpReadB").innerHTML+='<p class="lzSm">'+esc(t("এই নিউজটি পত্রিকায় দেখুন: {0}",sg.sources||""))+'</p>'}
  $("mpRead").hidden=false;status(t("{0} পড়ার জন্য খোলা হয়েছে।",sg.title));
  try{$("mpReadT").focus()}catch(e){}
}
function toggleSrc(i,btn){
  const sg=DATA&&DATA.segments[i],box=$("mpSrc"+i);if(!sg||!box)return;
  if(!box.hidden){box.hidden=true;btn.setAttribute("aria-expanded","false");return}
  box.innerHTML='<p class="lzSm">'+esc(t("এই নিউজটি পত্রিকায় দেখুন"))+'</p>'+sg.links.map(function(x,k){return '<button class="mpBtn s mpLnk" data-lnk="'+i+'_'+k+'" aria-label="'+esc(t("পত্রিকায় দেখুন, {0}: {1}",x.s||"",x.t))+'">👉 '+esc(x.s||"")+' — '+esc(x.t)+'</button>'}).join("");
  box.hidden=false;btn.setAttribute("aria-expanded","true");
}
async function openSrc(i,k){
  const sg=DATA&&DATA.segments[i],x=sg&&sg.links&&sg.links[k];if(!x)return;
  dlog("open-source",true,String(x.s||"")+" "+String(x.l).slice(0,60));
  let ok=false;
  try{ok=await window.flutter_inappwebview.callHandler("openSource",x.l,(x.s?x.s+": ":"")+x.t)}catch(e){}
  if(!ok){try{window.open(x.l,"_blank")}catch(e){}}
}
function hideRead(){$("mpRead").hidden=true}
function adUnavailable(){try{const st=JSON.parse(localStorage.getItem("lom_adstat")||"{}");return !!st.lastErr}catch(e){return false}}
async function unlockAndPlay(i){
  const sg=DATA&&DATA.segments[i];if(!sg)return;
  const ads=window.__LOM_ADS;
  if(!ads||typeof ads.watch!=="function"){
    if(ALLOW_WITHOUT_AD){const l=unlocked();if(l.indexOf(sg.key)<0){l.push(sg.key);s_(unlockKey(),l)}hideGate();status(t("বিজ্ঞাপন এখন নেই, তাই {0} বিনা বিজ্ঞাপনে খুলে দেওয়া হলো।",sg.title));if(gateMode==="read"){paintList();showRead(i)}else{cur=i;playSeg(i)}}
    else status(t("বিজ্ঞাপন এখন পাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করো।"));
    return}
  A.pause();musicFade(false);
  status(t("বিজ্ঞাপন আসছে। একটু অপেক্ষা করো।"));
  let ok=false,why="";
  try{
    const r=await Promise.race([ads.watch(),new Promise(function(res){setTimeout(function(){res("timeout")},75000)})]);
    ok=(r===true);if(r==="timeout")why="timeout";
  }catch(e){ok=false;why="err"}
  try{const st=JSON.parse(localStorage.getItem("lom_adstat")||"{}");dlog("ad-"+(ok?"ok":"fail"),ok,"why="+why+" err="+(st.lastErr||"")+" load="+(st.load||0)+" show="+(st.show||0))}catch(e){}
  if(!ok&&ALLOW_WITHOUT_AD&&(why==="timeout"||why==="err"||adUnavailable())){ok=true;status(t("এখন বিজ্ঞাপন পাওয়া যাচ্ছে না, তাই {0} বিনা বিজ্ঞাপনেই খুলে দেওয়া হলো।",sg.title))}
  if(ok){
    const l=unlocked();if(l.indexOf(sg.key)<0){l.push(sg.key);s_(unlockKey(),l)}
    hideGate();
    status(t("ধন্যবাদ। {0} খুলে গেছে। শোনা ও পড়া দুটোই এই বুলেটিনে আর বিজ্ঞাপন দেখাবে না।",sg.title));
    if(gateMode==="read"){paintList();showRead(i)}else{cur=i;playSeg(i)}
  }else{
    status(t("বিজ্ঞাপন সম্পূর্ণ দেখা যায়নি বা এখন পাওয়া যাচ্ছে না, তাই অংশটা খোলেনি। আবার চেষ্টা করো বা পরে শুনুন চাপো।"));
  }
}
function markLater(i){
  const sg=DATA&&DATA.segments[i];if(!sg)return;
  const l=later();if(l.indexOf(sg.key)<0){l.push(sg.key);s_("mp_later_"+DATA.id,l)}
  hideGate();paintAll();
  status(t("ঠিক আছে। {0} ‘পরে শুনুন’ তালিকায় রাখা হলো। ক্যাটাগরি ফিল্টারের ‘পরে শুনুন’ বোতামে পাবে।",sg.title));
}
function toggleBm(i){
  const sg=DATA&&DATA.segments[i];if(!sg)return;
  let l=bms();const ix=l.findIndex(function(b){return b.id===DATA.id&&b.key===sg.key});
  if(ix>=0){l.splice(ix,1);status(t("বুকমার্ক সরানো হয়েছে।"))}
  else{l.unshift({id:DATA.id,key:sg.key,title:sg.title,cat:sg.cat,summary:sg.summary,sources:sg.sources,date:DATA.date+" · "+DATA.label});l=l.slice(0,60);status(t("বুকমার্ক করা হয়েছে।"))}
  s_("mp_bm",l);paintList();paintPlayer();
}

/* ---------- ইভেন্ট ---------- */
$("pg_news").addEventListener("click",function(e){
  const t=e.target.closest("button");if(!t)return;
  if(t.dataset.f!==undefined){filter=t.dataset.f;paintFilters();paintList();return}
  if(t.dataset.play!==undefined){playSeg(Number(t.dataset.play));return}
  if(t.dataset.unlock!==undefined){showGate(Number(t.dataset.unlock));return}
  if(t.dataset.lang!==undefined){setLang(t.dataset.lang);return}
  if(t.dataset.src!==undefined){toggleSrc(Number(t.dataset.src),t);return}
  if(t.dataset.lnk!==undefined){const a=t.dataset.lnk.split("_");openSrc(Number(a[0]),Number(a[1]));return}
  if(t.dataset.read!==undefined){const k=Number(t.dataset.read);if(isOpen(k))showRead(k);else showGate(k,null,"read");return}
  if(t.dataset.bm!==undefined){toggleBm(Number(t.dataset.bm));return}
  if(t.dataset.rmbm!==undefined){const l=bms();l.splice(Number(t.dataset.rmbm),1);s_("mp_bm",l);paintList();status(t("বুকমার্ক সরানো হয়েছে।"));return}
});
$("mpPlay").onclick=function(){
  if(!DATA){status(t("এখনো বুলেটিন নেই।"));return}
  if(playing){pauseAll(t("পজ করা হয়েছে।"));return}
  if(cur<0){const f=DATA.segments.findIndex(function(sg,i){return hasAudio(i)});if(f<0){status(t("অডিও এখন নেই।"));return}playSeg(f);return}
  if(!A.src&&cur>=0&&DATA.segments[cur]&&DATA.segments[cur].script){playSeg(cur);return}
  playSeg(cur,true);
};
$("mpBack").onclick=function(){if(A.src){A.currentTime=Math.max(0,A.currentTime-10);status(t("১০ সেকেন্ড পিছনে গেছে।"))}};
$("mpFwd").onclick=function(){if(A.src&&A.duration){A.currentTime=Math.min(A.duration-.5,A.currentTime+10);status(t("১০ সেকেন্ড এগিয়ে গেছে।"))}};
$("mpBm").onclick=function(){if(cur>=0)toggleBm(cur);else status(t("আগে কোনো পর্ব চালাও।"))};
$("mpMusic").onclick=function(){
  M.on=!M.on;s_("mp_music",M.on);paintMusic();
  if(M.on){if(playing)musicStart(false,kindOf(cur));status(t("ব্যাকগ্রাউন্ড মিউজিক চালু।"))}
  else{musicFade(true);status(t("ব্যাকগ্রাউন্ড মিউজিক বন্ধ।"))}
};
$("mpReadX").onclick=function(){hideRead();status(t("পড়া বন্ধ করা হয়েছে।"))};
$("mpUnlock").onclick=function(e){unlockAndPlay(Number(e.currentTarget.dataset.i))};
$("mpLater").onclick=function(e){markLater(Number(e.currentTarget.dataset.i))};
$("mpRefresh").onclick=function(){
  if(pendingNew){pauseAll();DATA=pendingNew;pendingNew=null;cur=-1;hideGate();paintAll();offlineMeta=false;$("mpMeta").textContent=metaText();status(t("নতুন বুলেটিন খোলা হয়েছে।"));return}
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
applyStatic();paintMusic();
window.__MP={get data(){return DATA},get cur(){return cur},playSeg:playSeg,showRead:showRead,showGate:showGate,unlockAndPlay:unlockAndPlay,load:load,audio:A};
}catch(err){try{console.error("MindPulse:",err)}catch(e){}}
})();
