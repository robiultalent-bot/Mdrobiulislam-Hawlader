/* Copyright (c) Md Robiul Islam Hawlader & H. M. Samrat — মনের আলো. সর্বস্বত্ব সংরক্ষিত।
   নতুন কী: অ্যাপ খুললেই GitHub-এর news.json থেকে নতুন খবর এনে নোটিফিকেশনে যোগ করে এবং জানায়। */
(function(){
"use strict";
if(window.__LOM_NEWS)return;window.__LOM_NEWS=1;
const URL_="https://raw.githubusercontent.com/robiultalent-bot/Mdrobiulislam-Hawlader/main/news.json";
const NK="lom2_notices",SK="lom_news_seen",BK="lom_news_build",CK="lom_news_cache";
const g=function(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const s=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const bn=function(n){return String(n).replace(/\d/g,function(d){return "০১২৩৪৫৬৭৮৯"[d]})};
function toast(t){
  let e=document.getElementById("lomNewsT");
  if(!e){e=document.createElement("div");e.id="lomNewsT";e.setAttribute("role","status");e.setAttribute("aria-live","polite");
    e.style.cssText="position:fixed;left:12px;right:12px;bottom:18px;z-index:99999;background:#1b2a55;color:#fff;border:1px solid #6ea8ff;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5;display:none";
    document.body.appendChild(e);e.addEventListener("click",function(){e.style.display="none"})}
  e.textContent=t;e.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(function(){e.style.display="none"},9000);
}
function valid(a){return Array.isArray(a)?a.filter(function(x){return x&&x.id&&x.t&&x.b}).map(function(x){return {id:String(x.id),d:String(x.d||""),t:String(x.t),b:String(x.b)}}):[]}
function merge(news){
  const cur=g(NK,[]);
  const local=cur.filter(function(n){return !n.id});
  const out=news.map(function(n){return {id:n.id,t:n.t,b:n.b,d:n.d}}).concat(local.length?local:(news.length?[]:[]));
  s(NK,out);
}
function unread(news){const seen=new Set(g(SK,[]));return news.filter(function(n){return !seen.has(n.id)})}
function paintBadge(news){
  const n=unread(news).length;
  document.querySelectorAll('[data-go="notif"]').forEach(function(b){
    if(!b.dataset.base)b.dataset.base=b.innerHTML;
    b.innerHTML=n?b.dataset.base+"<br>"+bn(n)+"টা নতুন":b.dataset.base;
    if(n)b.setAttribute("aria-label","নোটিফিকেশন ও আপডেট, "+bn(n)+"টা নতুন");else b.removeAttribute("aria-label");
  });
}
function markSeen(news){s(SK,news.map(function(n){return n.id}));paintBadge(news)}
let NEWS=valid(g(CK,[]));
document.addEventListener("click",function(e){
  const b=e.target.closest&&e.target.closest('[data-go="notif"]');
  if(b)setTimeout(function(){markSeen(NEWS)},400);
  if(e.target&&e.target.id==="nPub")setTimeout(function(){toast("এই নোটিফিকেশন শুধু এই ফোনে থাকে। সবার কাছে পৌঁছাতে খবরটা ক্লদকে বলো, সে news.json-এ যোগ করে দেবে।")},300);
},true);
async function load(){
  let list=null;
  try{const r=await fetch(URL_+"?t="+Date.now(),{cache:"no-store"});if(r.ok){list=valid(await r.json());if(list.length)s(CK,list)}}catch(e){}
  if(!list||!list.length)list=valid(g(CK,[]));
  NEWS=list;merge(NEWS);paintBadge(NEWS);
  const u=unread(NEWS);
  let note="";
  try{const b=window.__LOM_BUILD|0,last=g(BK,0);if(b&&last&&b>last)note="অ্যাপ নতুন সংস্করণ ২.০."+bn(b)+"-এ আপডেট হয়েছে। ";if(b)s(BK,b)}catch(e){}
  if(u.length)toast(note+bn(u.length)+"টা নতুন খবর আছে: "+u[0].t+"। হোমের নোটিফিকেশন ও আপডেট বোতামে দেখো।");
  else if(note)toast(note);
}
function start(){load();setInterval(load,30*60*1000)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else setTimeout(start,1500);
})();
