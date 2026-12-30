"use strict";
// Ders anlatımı: açılış hikâyesi → kart kart anlatım (cümle cümle, isteyene sesli) → akılda kalsın → kapat ve hatırla → baştaki soru
const ANL={};
// bir *işaret* ya da ~İngilizce~ bölüm iki cümleye yayılıyorsa parçalar yeniden birleşir
const birles=C=>C.reduce((o,x)=>{const s=o[o.length-1],tek=c=>s!==undefined&&s.split(c).length%2===0;if(tek("*")||tek("~"))o[o.length-1]=s+" "+x;else o.push(x);return o},[]);
const cumle=t=>birles(t.split(/(?<=[.!?…][*"”]?)(?<!Hz\.)\s+(?=\S)/).map(x=>x.trim()).filter(Boolean));
const oTemiz=t=>t.replace(/Hz\. /g,"Hazreti ").replace(/ \(sav\)/g,"").replace(/\{([^{}/]+)\/([^{}/]+)\}/g," $1 bölü $2 ").replace(/[*~]/g,"").replace(/(\d) (?=\d{3}(\D|$))/g,"$1").replace(/%\s?(\d)/g,"yüzde $1").replace(/(\d) × (?=\d)/g,"$1 çarpı ").replace(/×/g," çarpı ").replace(/÷/g," bölü ").replace(/=/g," eşittir ").replace(/−/g," eksi ").replace(/ \+ /g," artı ").replace(/</g," küçüktür ").replace(/>/g," büyüktür ").replace(/cm²/g,"santimetrekare").replace(/m²/g,"metrekare").replace(/°C/g," derece").replace(/°/g," derece").replace(/\s+/g," ").trim();
// ---------- ses: Türkçe cümle, içinde ~...~ varsa o bölüm İngilizce sesle ----------
let okuNo=0;
const trSes=()=>{if(!SESLI)return false;const V=speechSynthesis.getVoices();return !V.length||V.some(v=>/^tr/i.test(v.lang))};
let okuSon=null;const sus=()=>{okuNo++;const s=okuSon;okuSon=null;if(SESLI)speechSynthesis.cancel();if(s)s()};
// karttaki başka bir ses düğmesine basılınca ders sesi susar
document.addEventListener("click",e=>{if(okuSon&&e.target.closest(".dn,[data-en]"))sus()},true);
// C cümlelerini sırayla okur; her cümle başlarken bas(i), hepsi bitince son() çağrılır
const okuSira=(C,bas,son)=>{sus();okuSon=son;const no=okuNo,V=speechSynthesis.getVoices(),ses=(d)=>V.find(v=>d==="en"?/^en[-_]GB/i.test(v.lang):/^tr/i.test(v.lang))||(d==="en"?V.find(v=>/^en/i.test(v.lang)):null);
 const P=C.flatMap((c,i)=>c.split(/(~[^~]+~)/).filter(x=>/[\p{L}\p{N}]/u.test(x)).map((x,j)=>({i,b:!j,d:x[0]==="~"?"en":"tr",t:oTemiz(x)})));
 const git=k=>{if(no!==okuNo)return;if(k>=P.length){okuSon=null;return son()}const p=P[k];if(p.b)bas(p.i);const u=new SpeechSynthesisUtterance(p.t);u.lang=p.d==="en"?"en-GB":"tr-TR";u.rate=p.d==="en"?.85:.98;const v=ses(p.d);if(v)u.voice=v;let bt=0;const d=()=>{if(!bt){bt=1;clearTimeout(z);setTimeout(()=>git(k+1),p.i!==(P[k+1]||p).i?180:0)}};const z=setTimeout(d,3500+p.t.length*130);u.onend=d;u.onerror=d;speechSynthesis.speak(u)};git(0)};
document.addEventListener("visibilitychange",()=>{if(document.hidden)sus()});
// ---------- kapat ve hatırla: kartlardaki işaretli sözcükler gizlenir ----------
const hatirla=d=>{const O=[];d.kart.forEach(k=>{const L=k[2].split("\n").flatMap(p=>birles(p.split(/(?<=[.!?])(?<!Hz\.)\s+(?=\S)/))).filter(c=>{const m=c.match(/\*([^*]+)\*/g);return !/^Karta /.test(c)&&m&&m.length<3&&c.length>16&&c.length<130&&c.replace(/\*[^*]+\*/g,"").replace(/[^\p{L}]/gu,"").length>9&&!/^\d\)$/.test(c)});if(L.length)O.push(L[0]);if(L[1]&&d.kart.length<4)O.push(L[1])});return O.slice(0,5)};
// ---------- ders ----------
// bas: başlık çubuğunu kurar, bitti: dersten sonra nereye gidileceği, geri: konuya dön
const dersAnlat=(v,d,t,bas,bitti,geri)=>{const A=ANL[d.id],H=hatirla(d),AD=[];if(A)AD.push("g");d.kart.forEach((_,i)=>AD.push(i));if(A)AD.push("a");if(H.length>1)AD.push("h");if(d.m)AD.push("s");
 const sesVar=trSes();let s=Math.min((S.adm||{})[d.id]||0,AD.length-1);const adm=n=>{S.adm=S.adm||{};if(n)S.adm[d.id]=n;else delete S.adm[d.id];kaydet()};const acik=()=>sesVar&&S.dinle!==0;
 const BS={g:"Başlamadan",a:"Akılda kalsın",h:"Kapat ve hatırla",s:"Şimdi sen söyle"};
 const ciz=()=>{sus();const x=AD[s],kart=typeof x==="number"?d.kart[x]:null;bas(BS[x]||"Anlatım");const ust_=h(`<div class="anu"><div class="nk" aria-label="${s+1}. adım, toplam ${AD.length}">${AD.map((_,j)=>`<i class="${j<=s?"on":""}"></i>`).join("")}</div></div>`);v.append(ust_);
  let C=null,metin="",okunur=true,c;
  if(x==="g"){C=cumle(A[0]);c=h(`<section class="sahne">${HGR[d.id]?`<div class="hgr" aria-hidden="true">${HGR[d.id].split(" ").map(x=>`<i>${x}</i>`).join("")}</div>`:""}<small>${t.ad}</small><h2>${d.t}</h2><div class="anm"></div></section>`)}
  else if(x==="a"){C=cumle(A[2][1]);c=h(`<section class="kart akl"><small>Akılda kalsın</small><h2>${A[2][0]}</h2><div class="anm"></div></section>`)}
  else if(kart){const a=A&&A[1][x],not=kart[2].split("\n").map(p=>`<p>${F(p)}</p>`).join("");c=h(`<section class="kart anl ders"><div class="gk tahta">${kart[0]()}</div><h2>${F(kart[1])}</h2><div class="anm"></div>${a?`<div class="dft"><b>Defterine</b>${not}</div>`:""}</section>`);C=a?cumle(a):kart[2].split("\n").flatMap(p=>birles(p.split(/(?<=[.!?])(?<!Hz\.)\s+(?=\S)/)));if(!a&&t.ders==="din")okunur=false;
   if(x===d.kart.length-1&&d.bal)c.append(h(`<aside class="${d.bal[0]==="d"?"dik":"pra"}"><b>${d.bal[0]==="d"?"Sık yapılan hata":"Pratik yol"}</b>${F(d.bal[1])}</aside>`))}
  else if(x==="h"){c=h(`<section class="kart anl"><h2>Boşluğu aklından doldur</h2><p class="kc">Önce içinden söyle, sonra kutuya dokunup bak.</p>${H.map(o=>`<p class="hat">${F(o)}</p>`).join("")}</section>`);c.querySelectorAll("mark").forEach(m=>{const b=h(`<button class="giz" aria-label="Gizli sözcük, görmek için dokun"><span>${m.innerHTML}</span></button>`);b.onclick=()=>{SES.tik();b.classList.add("ac");b.setAttribute("aria-label",b.textContent)};m.replaceWith(b)})}
  else{c=h(`<section class="kart soru"><p class="kc">Dersi dinledin. Bakalım bu artık kolay mı?</p>${gorsel(d.m)}<h2>${F(d.m[0])}</h2><div class="cv"></div><div class="ge" aria-live="polite"></div></section>`);kar(d.m[1].map((y,j)=>[y,j])).forEach(([y,j])=>{const b=h(`<button class="se">${F(y)}</button>`);if(!j)b.dataset.d=1;b.onclick=()=>{j?SES.yanlis():SES.dogru();c.querySelectorAll(".se").forEach(z=>z.disabled=true);b.classList.add(j?"no":"ok");$("[data-d]",c).classList.add("ok");$(".ge",c).append(h(`<div class="${j?"ogr":"iyi"}"><b>${j?"Birlikte bakalım.":"İşte bu!"}</b> ${F(d.m[2])}</div>`));if(!window.GEL)$(".ge",c).append(hataDug(d.m,y))};$(".cv",c).append(b)})}
  v.append(c);if(kart&&HRK[d.id]&&HRK[d.id][x])hareketli($(".gk",c),HRK[d.id][x]);
  if(C){const k=$(".anm",c);C.forEach((y,i)=>k.append(h(`<span style="--i:${i}">${F(y)} </span>`)));const E=[...k.children],dur=()=>{E.forEach(e=>e.classList.remove("simdi"));k.classList.remove("okunuyor");dg&&dg.classList.remove("on");dg&&($("b",dg).textContent="Dinle")};
   const oku=()=>{k.classList.add("okunuyor","hazir");dg.classList.add("on");$("b",dg).textContent="Durdur";okuSira(C,i=>E.forEach((e,j)=>e.classList.toggle("simdi",j===i)),dur)};let dg=null;
   if(sesVar&&okunur){dg=h('<button class="okt"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h4l5 4v-13l-5 4ZM16.5 9a4 4 0 0 1 0 6"/></svg><b>Dinle</b></button>');dg.onclick=()=>{if(dg.classList.contains("on")){sus();dur();S.dinle=0}else{S.dinle=1;oku()}kaydet()};ust_.append(dg);if(acik())oku()}}
  const z=h('<div class="alt"></div>');if(s)z.append(dug("Önceki",()=>{s--;adm(s);ciz()},"bos"));const son=s===AD.length-1;z.append(dug(son?"Kendin dene":x==="g"?"Derse başla":"Devam",()=>{if(son){sus();S.kart[d.id]=1;adm(0);bitti()}else{s++;adm(s);ciz()}},"tam"));v.append(z)};ciz()};
