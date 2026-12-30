"use strict";
// Soruda hata bildirme. Sunucu yok: bildirimler cihazda birikir, bir büyük "Hataları gönder" deyince e-posta olarak hazırlanır.
const HTA="cepatolyeapp@gmail.com",HTK=10;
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
const htMetin=L=>`Beşgen 5. Sınıf (sürüm ${SURUM}), ${L.length} hata bildirimi\n\n`+L.map((x,i)=>`${i+1}. [${x.a}] ${x.k}\nNe yanlış: ${x.n}\nSoru: ${x.s}\nUygulamanın cevabı: ${x.d}${x.c?`\nÖğrencinin cevabı: ${x.c}`:""}\nSürüm: ${x.v}`).join("\n\n");
// adres satırına sığsın diye en çok HTK bildirim bir seferde gider; açılan e-posta gönderilince listeden düşer (önce sorar)
const htKart=()=>{if(!(S.ht||[]).length)return null;const n=S.ht.length,L=S.ht.slice(0,HTK),c=h(`<section class="kart"><h2>Bildirdiğin hatalar</h2><p class="kc">${n} soru. Bir büyüğünle birlikte gönder. E-posta hazır açılır, adres yazılıdır, yalnız "Gönder" demek kalır. Uygulamadaki adın metne eklenmez, gönderenin e-posta adresi görünür.${n>HTK?` Bir seferde ${HTK} tanesi gider.`:""}</p><details><summary>Listeye bak</summary>${S.ht.map(x=>`<p><b>${htKac(x.n)}:</b> ${htKac(x.s)}</p>`).join("")}</details><div class="ge" aria-live="polite"></div></section>`),ge=$(".ge",c);
 const sil=()=>{S.ht=S.ht.slice(L.length);kaydet();go("ben",null,true)};
 ge.before(dug("Hataları gönder",()=>{const a=h(`<a href="mailto:${HTA}?subject=${encodeURIComponent(`Beşgen 5. Sınıf hata bildirimi (sürüm ${SURUM})`)}&body=${encodeURIComponent(htMetin(L))}" hidden></a>`);document.body.append(a);a.click();a.remove();ge.innerHTML="";const z=h('<div class="alt esit"></div>');z.append(dug("Gönderdim",sil,"tam"),dug("Metni kopyala",async b=>{try{await navigator.clipboard.writeText(htMetin(L));b.textContent="Kopyalandı"}catch(e){prompt("Kopyala:",htMetin(L))}},"bos"));ge.append(h(`<div class="ipu">E-posta açılmadıysa metni kopyalayıp <b style="overflow-wrap:anywhere">${HTA}</b> adresine gönder.</div>`),z);ge.scrollIntoView({block:"nearest",behavior:"smooth"})},"tam"),emin("Listeyi temizle","Bildirdiğin hatalar listeden silinsin mi?","Evet, sil",()=>{S.ht=[];kaydet();go("ben",null,true)}));return c};
// tarayıcı yer açmak için ilerlemeyi kendiliğinden silmesin
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}
