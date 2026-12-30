"use strict";
// Soruda hata bildirme ve ilerleme yedeği. İkisi de sunucusuz: bilgi cihazda durur, ancak kullanıcı paylaşırsa çıkar.
// ---------- hata bildir ----------
// S.ht = [{a: soru adresi, k: konu, n: ne yanlış, s: soru, d: uygulamadaki cevap, c: öğrencinin cevabı, v: sürüm, g: gün}]
const HTN=["Cevap yanlış","Soruyu anlamadım","Yazım hatası var","Resim bozuk"];
const htDuz=t=>String(t).replace(/\{([^{}/]+)\/([^{}/]+)\}/g,"$1/$2").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/[*~<>]/g,"").replace(/\s+/g," ").trim();
const htKac=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const hataDug=(q,cev)=>{const a=ADR.get(q)||(R_.s==="konu"||R_.s==="gels"?`${R_.p}:ders`:"?"),id=a.split(":")[0],s=htDuz(q[0])+(q[3]&&q[3].v?" (resimli)":""),w=h('<div class="htk"></div>');
 const var_=()=>(S.ht||[]).some(x=>x.a===a&&x.s===s),tamam=()=>{w.innerHTML='<p class="kc" role="status">Bildirdin, teşekkürler. Gelişim sayfasında duruyor.</p>'};if(var_()){tamam();return w}
 const b=h('<button class="htb">Bu soruda hata mı var?</button>');b.onclick=()=>{SES.tik();const k=h('<div role="group" aria-label="Ne yanlış?"><p class="kc">Ne yanlış?</p><div class="hts"></div></div>');
  [...HTN,"Vazgeç"].forEach((n,i)=>{const x=h(`<button class="ci">${n}</button>`);x.onclick=()=>{SES.tik();if(i===HTN.length){k.replaceWith(b);return}if(i===3&&!(q[3]&&q[3].v))return;S.ht=[...(S.ht||[]),{a,k:D(id)?D(id).t:"",n,s,d:htDuz(secm(q)?q[1][0]:cvp(q[1])),c:cev===undefined||cev===null?"":htDuz(cev),v:SURUM,g:bugun()}].slice(-40);kaydet();tamam()};if(i!==3||q[3]&&q[3].v)$(".hts",k).append(x)});
  b.replaceWith(k);k.scrollIntoView({block:"nearest",behavior:"smooth"})};w.append(b);return w};
const htMetin=()=>`Beşgen, ${S.ht.length} hata bildirimi\n\n`+S.ht.map((x,i)=>`${i+1}. [${x.a}] ${x.k}\nNe yanlış: ${x.n}\nSoru: ${x.s}\nUygulamanın cevabı: ${x.d}${x.c?`\nÖğrencinin cevabı: ${x.c}`:""}\nSürüm: ${x.v}`).join("\n\n");
const htKart=()=>{if(!(S.ht||[]).length)return null;const c=h(`<section class="kart"><h2>Bildirdiğin hatalar</h2><p class="kc">${S.ht.length} soru. Bir büyüğünle birlikte uygulamayı sana verene gönderin. Adın yazılmaz.</p><details><summary>Listeye bak</summary>${S.ht.map(x=>`<p><b>${htKac(x.n)}:</b> ${htKac(x.s)}</p>`).join("")}</details></section>`);
 c.append(dug("Hataları gönder",async b=>{const t=htMetin();try{if(navigator.share)return await navigator.share({text:t});await navigator.clipboard.writeText(t);b.textContent="Kopyalandı"}catch(e){if(e.name!=="AbortError")prompt("Kopyala:",t)}},"tam"),emin("Listeyi temizle","Bildirdiğin hatalar listeden silinsin mi?","Evet, sil",()=>{S.ht=[];kaydet();go("ben",null,true)}));return c};
// ---------- yedek ----------
const YDK=[...Object.keys(DEF),"adm","yzs","yzd"],nes=x=>x&&typeof x==="object"&&!Array.isArray(x);
const ydMetin=()=>JSON.stringify({uygulama:"besgen",bicim:1,surum:SURUM,tarih:Date.now(),s:S});
// dosya elle değiştirilmiş ya da başka uygulamanın olabilir: yalnız bilinen alanlar, doğru türde ve işaretlerden arınmış olarak alınır
const ydOku=t=>{let o;try{o=JSON.parse(t)}catch(e){return null}if(!nes(o)||o.uygulama!=="besgen"||o.bicim!==1||!nes(o.s))return null;
 const ar=(x,dr=0)=>{if(dr>8)return null;if(typeof x==="string")return x.replace(/[<>&"`]/g,"").slice(0,4000);if(Array.isArray(x))return x.slice(0,5000).map(y=>ar(y,dr+1));if(nes(x)){const y={};for(const k of Object.keys(x))if(/^[^<>&"`]{1,60}$/.test(k)&&k!=="__proto__")y[k]=ar(x[k],dr+1);return y}return typeof x==="number"&&isFinite(x)||typeof x==="boolean"||x===null?x:null};
 const s={};for(const k of YDK){if(!(k in o.s))continue;const x=o.s[k],d=DEF[k];if(d!==null&&d!==undefined&&(Array.isArray(d)!==Array.isArray(x)||typeof d!==typeof x||x===null))continue;s[k]=ar(x)}
 if(nes(o.s.yz)){s.yz={};for(const k of Object.keys(o.s.yz))if(D(k))s.yz[k]=String(o.s.yz[k]).slice(0,4000)}
 const suz=(x,f)=>nes(x)?Object.fromEntries(Object.entries(x).filter(([k,v])=>f(k,v))):{};
 s.ad=kisaAd(String(s.ad||"").trim())||S.ad;s.k=suz(s.k,(k,v)=>D(k)&&v>=0&&v<=5);s.dz=[...new Set((s.dz||[]).filter(x=>typeof x==="string"&&D(x)))];s.gun=suz(s.gun,(k,v)=>/^\d+$/.test(k)&&Array.isArray(v)&&v.length===2&&v.every(Number.isFinite));s.yn=suz(s.yn,(k,v)=>Array.isArray(v)&&v.every(Number.isFinite));s.gor=suz(s.gor,(k,v)=>D(k)&&Array.isArray(v));s.kt=suz(s.kt,(k,v)=>D(k)&&typeof v==="string");
 s.yazili=(s.yazili||[]).filter(x=>nes(x)&&Number.isFinite(x.p)&&typeof x.t==="string");s.ht=(Array.isArray(o.s.ht)?o.s.ht:[]).filter(nes).slice(-40).map(x=>({...Object.fromEntries(["a","k","n","s","d","c","v"].map(k=>[k,String(x[k]===undefined?"":x[k]).slice(0,600)])),g:+x.g||0}));
 if(s.pl&&!(nes(s.pl)&&Array.isArray(s.pl.g)&&Array.isArray(s.pl.is)&&s.pl.is.every(x=>nes(x)&&(x.k==="deneme"||D(x.k)))))s.pl=null;
 const sn=x=>nes(x)&&Array.isArray(x.Q)&&x.Q.length&&Number.isFinite(x.i)&&x.Q.every(q=>nes(q)&&typeof q.a==="string"&&D(q.a.split(":")[0]));if(!sn(s.dn)||s.dn.Q.length%6)s.dn=null;if(!sn(s.yzd)||s.yzd.Q.length!==10)s.yzd=null;
 s.dnm=(s.dnm||[]).filter(x=>nes(x)&&nes(x.d)&&DSIRA.every(i=>Array.isArray(x.d[i])));if(!nes(s.oy))s.oy={};const f=s.oy.f;if(f&&nes(f)&&[f.c,f.d,f.u].every(Array.isArray)&&f.d.every(i=>typeof i==="string"&&Dr(i)))f.q=null;else s.oy.f=null;
 return {s,t:Number.isFinite(o.tarih)?o.tarih:0}};
const ydTar=t=>t?new Date(t).toLocaleDateString("tr",{day:"numeric",month:"long",year:"numeric"}):"Tarihi belli olmayan";
const ydKart=()=>{const c=h(`<section class="kart" id="yedek"><h2>İlerlemeni yedekle</h2><p class="kc">Telefon değişirse ya da silinirse köşelerin ve desenin kaybolmaz. Dosyayı bir büyüğünün telefonuna gönder.</p><p class="kc sy">${S.yd?`Son yedek: ${ydTar(S.yd)}.`:"Henüz yedek almadın."}</p><div class="ge" aria-live="polite"></div></section>`),ge=$(".ge",c),de=t=>{ge.innerHTML="";ge.append(h(`<div class="ipu">${t}</div>`))};
 const al=dug("Yedek al",async()=>{if(window.GEL)return de("Geliştirici modunda yedek alınmaz.");const T=new Date(),ad=`besgen-yedek-${T.getFullYear()}-${String(T.getMonth()+1).padStart(2,"0")}-${String(T.getDate()).padStart(2,"0")}.txt`,f=new File([ydMetin()],ad,{type:"text/plain"}),ol=()=>{S.yd=Date.now();kaydet();$(".sy",c).textContent=`Son yedek: ${ydTar(S.yd)}.`};
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});ol();return de("Yedeğin hazır. Dosyayı silme, yeni telefonda lazım olacak.")}}catch(e){if(e.name==="AbortError")return}
  const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=ad;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);ol();de(`Yedeğin indirilenlere kaydedildi: ${ad}`)},"tam");
 const g=h('<input type="file" accept=".txt,.json,text/plain,application/json" hidden aria-label="Yedek dosyası">');g.onchange=async()=>{const f=g.files[0];g.value="";if(!f)return;if(window.GEL)return de("Geliştirici modunda yedek yüklenmez.");const y=f.size<3e6?ydOku(await f.text().catch(()=>"")):null;if(!y)return de("Bu dosya bir Beşgen yedeği değil. Adı besgen-yedek ile başlayan dosyayı seç.");
  ge.innerHTML="";const k=h(`<div class="onk" role="alert"><p>${ydTar(y.t)} yedeğinde <b>${y.s.dz.length}</b> parça var. Bu telefonda şu an <b>${S.dz.length}</b> parça var. Yedek yüklenirse buradaki ilerlemenin yerine geçer.</p><div class="alt esit"></div></div>`),t=performance.now();
  $(".alt",k).append(dug("Vazgeç",()=>{ge.innerHTML=""},"bos"),dug("Evet, yükle",()=>{if(performance.now()-t<700)return;try{localStorage.setItem(KEY,JSON.stringify(Object.assign({},DEF,y.s)))}catch(e){return de("Yüklenemedi. Telefonda yer kalmamış olabilir.")}history.replaceState(null,"");location.reload()},"sil"));ge.append(k);k.scrollIntoView({block:"nearest",behavior:"smooth"})};
 ge.before(al,dug("Yedekten geri yükle",()=>g.click(),"bos"),g);return c};
// tarayıcı yer açmak için ilerlemeyi kendiliğinden silmesin
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}
