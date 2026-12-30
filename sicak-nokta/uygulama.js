'use strict';
const N=window.NOKTALAR,$=s=>document.querySelector(s),q=new URLSearchParams(location.search);
const GUN=['pazar','pazartesi','salı','çarşamba','perşembe','cuma','cumartesi'];
const ORNEK=q.has('ornek');// tanıtım: hep perşembe 07.24, Bornova
const oku=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},yaz=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let konum=ORNEK?{lat:38.4555,lon:27.2185,ad:'Bornova'}:oku('sn-konum'),suz='hepsi',mesaj='';
if(q.get('konum')){const[a,b]=q.get('konum').split(',').map(Number);konum={lat:a,lon:b}}
const saatDuzen=s=>s.replace(':','.');
const EK={'07:00':'de','10:30':'da','11:30':'da','12:00':'de','13:30':'da','15:00':'te'},saatte=s=>saatDuzen(s)+'’'+EK[s];
// ---- zaman: her zaman İzmir saati ----
function simdi(){const z=ORNEK?'2026-12-31T07:24':q.get('saat');
 if(z){const d=new Date(z+':00Z');return{y:d.getUTCFullYear(),a:d.getUTCMonth()+1,g:d.getUTCDate(),h:d.getUTCDay(),dk:d.getUTCHours()*60+d.getUTCMinutes()}}
 const p={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(x=>p[x.type]=+x.value);
 return{y:p.year,a:p.month,g:p.day,h:new Date(Date.UTC(p.year,p.month-1,p.day)).getUTCDay(),dk:p.hour*60+p.minute}}
function ileri(z,n){const d=new Date(Date.UTC(z.y,z.a-1,z.g+n));return{y:d.getUTCFullYear(),a:d.getUTCMonth()+1,g:d.getUTCDate(),h:d.getUTCDay(),dk:-1}}
const SABIT=['1.1','23.4','1.5','19.5','15.7','30.8','29.10'],IKRAM=['23.4','1.5','19.5','15.7','30.8','29.10','10.11'];
function dini(z){try{const p={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',timeZone:'UTC'}).formatToParts(new Date(Date.UTC(z.y,z.a-1,z.g))).forEach(x=>p[x.type]=+x.value);
 return p.month===10&&p.day<=4||p.month===12&&p.day>=9&&p.day<=14}catch(e){return false}}
const tatil=z=>SABIT.includes(z.g+'.'+z.a)||dini(z),ikram=z=>IKRAM.includes(z.g+'.'+z.a);
const dk=s=>+s.slice(0,2)*60+ +s.slice(3);
const calisir=(n,z)=>{if(z.h===0||z.h===6)return false;if(n.tur==='corba'&&z.a>3&&z.a<11)return false;if(tatil(z))return n.tur==='lokanta'&&ikram(z);return true};
function durum(n,z=simdi()){
 if(calisir(n,z)){const b=dk(n.bas),s=dk(n.son||n.tahmin);
  if(z.dk<b)return{k:'sonra',bas:n.bas,gun:0,kalan:b-z.dk};
  if(z.dk<s)return{k:'acik'};
  if(!n.son&&z.dk<s+60)return{k:'belki'}}
 for(let i=1;i<400;i++){const t=ileri(z,i);if(calisir(n,t))return{k:'sonra',bas:n.bas,gun:i,h:t.h,g:t.g,a:t.a}}
 return{k:'yok'}}
const AY=['','Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const gunAd=d=>d.gun===0?'Bugün':d.gun===1?'Yarın':d.gun<7?GUN[d.h][0].toLocaleUpperCase('tr')+GUN[d.h].slice(1):d.g+' '+AY[d.a];
const zaman=d=>gunAd(d)+' '+saatDuzen(d.bas);
const durumYazi=(n,d)=>d.k==='acik'?(n.son?'Şu an açık, '+saatte(n.son)+' biter':'Şu an açık'):d.k==='belki'?'Bitmiş olabilir':d.k==='sonra'?zaman(d)+' başlar':'Kapalı';
// ---- uzaklık ----
const uz=n=>{if(!konum)return null;const r=Math.PI/180,a=(n.lat-konum.lat)*r,b=(n.lon-konum.lon)*r,h=Math.sin(a/2)**2+Math.cos(n.lat*r)*Math.cos(konum.lat*r)*Math.sin(b/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const yurur=n=>!konum.ilce&&uz(n)<=1.6;
const uzYazi=n=>{const k=uz(n);return k===null||uzakta()?n.ilce:k<1?Math.max(10,Math.round(k*100)*10)+'\u00a0m':(k<10?k.toFixed(1).replace('.',',').replace(',0',''):Math.round(k))+'\u00a0km'};
const dakika=n=>Math.max(1,Math.round(uz(n)*1000/76));
const uzakta=()=>konum&&Math.min(...N.map(uz))>40;
const para=(n,z=simdi())=>n.tur==='corba'?'Ücretsiz':n.tur==='kayitli'?'Kayıtlıya':ikram(z)&&calisir(n,z)?'Ücretsiz':n.fiyat+' TL';
const et=n=>`<span class="et ${n.tur}">${para(n)}</span>`;
const yol=n=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(n.tur==='corba'?n.adres:n.adres+', İzmir')+(konum&&yurur(n)?'&travelmode=walking':'');
const KASE='<svg class="kase" viewBox="0 0 250 230" aria-hidden="true"><use href="#kase"/></svg>';
const SES='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',YILDIZ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>';
const dinleDug=`<button class="dinle" data-is="dinle" aria-pressed="false" aria-label="Sesli dinle">${SES}</button>`;
let benim=ORNEK?null:oku('sn-benim'),okunacak='';
const sirala=l=>l.sort((a,b)=>konum?uz(a)-uz(b):0);
// ---- ekranlar ----
function acilis(){const z=simdi(),D=N.map(n=>({n,d:durum(n,z)})),herkes=D.filter(x=>x.n.tur!=='kayitli');
 const acik=sirala(herkes.filter(x=>x.d.k==='acik').map(x=>x.n)),acikKayitli=sirala(D.filter(x=>x.n.tur==='kayitli'&&x.d.k==='acik').map(x=>x.n));
 const vakit=x=>x.d.gun*1440+dk(x.d.bas);
 const sonra=D.filter(x=>x.d.k==='sonra').sort((a,b)=>vakit(a)-vakit(b)||(konum?uz(a.n)-uz(b.n):0));
 let ust,bas,alt,hedef,dug;const ye=n=>n.tur==='corba'?'Sıcak çorba':'Sıcak yemek';
 if(acik.length){hedef=acik[0];ust='Şu an açık, '+(para(hedef)==='Ücretsiz'?'ücretsiz':hedef.fiyat+' TL');
  if(konum&&!uzakta())bas=yurur(hedef)?`${ye(hedef)}<br>${dakika(hedef)} dakika<br>uzakta`:`${ye(hedef)}<br>${uzYazi(hedef)}<br>uzakta`;
  else bas=`${ye(hedef)}<br>şu an<br>${acik.length} yerde`}
 else{const ilk=sonra.filter(x=>x.n.tur!=='kayitli')[0];hedef=ilk.n;ust=acikKayitli.length?'Herkese açık yer şu an yok':'Şu an açık yer yok';const g=gunAd(ilk.d);bas=`${ye(hedef)}<br>${g==='Bugün'?'bugün':g==='Yarın'?'yarın':ilk.d.gun<7?g.toLocaleLowerCase('tr'):g}<br>${saatte(ilk.d.bas)}`}
 if(konum&&!uzakta()){alt=hedef.ad+'. Herkes alabilir.';dug=`<a class="dugme" href="${yol(hedef)}" target="_blank" rel="noopener">Yolu göster</a>`}
 else{alt=uzakta()?'İzmir dışındasınız. İlçe seçip bakabilirsiniz.':'Size en yakınını gösterelim.';dug=uzakta()?'<button class="dugme" data-is="ilce">İlçe seç</button>':'<button class="dugme" data-is="konum">En yakınını bul</button>'}
 const listeAcik=acik.filter(n=>n.id!==benim&&(n!==hedef||!konum||uzakta())).slice(0,2).concat(acikKayitli.filter(n=>n.id!==benim).slice(0,1)),bugun=sonra.filter(x=>x.n!==hedef&&x.n.id!==benim);
 const bn=N.find(n=>n.id===benim),bnVar=bn&&bn!==hedef;okunacak=[ust,bas.replace(/<br>/g,' '),alt].join('. ');
 const satir=(n,t)=>`<a class="sat" href="#/n/${n.id}"><time>${t}</time><span><b>${n.kisa}</b><small>${n.tur==='corba'?'Metro çıkışı, çorba':n.tur==='lokanta'?'Kent Lokantası':'Dayanışma Noktası'}, ${uzYazi(n)}</small></span>${et(n)}</a>`;
 const tek=acik.length||acikKayitli.length?bugun.filter(x=>x.d.gun===0):bugun.filter(x=>x.d.gun===bugun[0].d.gun);
 let liste=bnVar?`<h2>Benim noktam</h2><a class="sat bn" href="#/n/${bn.id}"><time>${YILDIZ}</time><span><b>${bn.kisa}</b><small>${durumYazi(bn,durum(bn,z))}, ${uzYazi(bn)}</small></span>${et(bn)}</a>`:'';if(listeAcik.length)liste+='<h2>Şu an açık</h2>'+listeAcik.map(n=>satir(n,'Açık')).join('');
 const kac=(listeAcik.length?2:4)-(bnVar?1:0);if(tek.length)liste+=`<h2>${tek[0].d.gun===0?'Bugün sırada':gunAd(tek[0].d)+' sırada'}</h2>`+tek.slice(0,kac).map(x=>satir(x.n,saatDuzen(x.d.bas))).join('');
 const not=dini(z)||(tatil(z)&&!ikram(z))?'<p class="uyari">Bugün resmî tatil olabilir. Gitmeden 153’ü arayın.</p>':ikram(z)&&z.h%6?'<p class="uyari iyi">Belediye bugün Kent Lokantaları’nda yemeğin ücretsiz olduğunu duyurdu.</p>':'';
 $('#ekran').innerHTML=`<header class="marka"><h1 class="logo"><i class="pin"><span class="tut" aria-hidden="true"><i></i><i></i><i></i></span></i>Sıcak Nokta</h1><a class="bilgi" href="#/bilgi">Bilgi</a></header>
 ${ORNEK?'<p class="ornek">Örnek gösterim: Bornova, perşembe 07.24</p>':''}${not}
 <section class="kart${acik.length?'':' kapali'}"><a class="kartbag" href="#/n/${hedef.id}" aria-label="${hedef.ad}, ayrıntılar"></a>${dinleDug}<p>${ust}</p><h2>${bas}</h2><p class="yan">${alt}</p>${KASE}${dug}</section>
 <p class="nerede" role="status">${mesaj||(konum?(konum.ad?konum.ad+' merkezine göre':'Bulunduğunuz yere göre'):'Konumunuz telefonunuzda kalır')}<button data-is="ilce">İlçe seç</button></p>${liste}
 <a class="tum" href="#/harita">13 noktanın hepsi haritada</a>${kurulu||ICTE?'':'<a class="tum" href="#/bilgi">Telefonunuza yükleyin</a>'}`.replace('13 nokta',N.length+' nokta')}
function nokta(id){const n=N.find(x=>x.id===id);if(!n){location.hash='#/';return}
 const z=simdi(),d=durum(n,z),kap=d.k==='acik'?'':' kapali';
 const sat=n.son?`${saatDuzen(n.bas)} - ${saatDuzen(n.son)}`:n.tur==='corba'?'07.00’de başlar. Bitiş saati yazılmamış, erken gidin.':'11.30’da başlar, yemek bitince kapanır.';
 const kim=n.tur==='kayitli'?'Yalnız belediyeye kayıtlı ihtiyaç sahiplerine':'Herkese. Kayıt istenmez.';
 const ucret=n.tur==='lokanta'?(para(n)==='Ücretsiz'?'Bugün ücretsiz':n.fiyat+' TL. Resmî bayramlarda ve 10 Kasım’da ücretsiz.'):'Ücretsiz';
 const posta='mailto:ajansdeniz.dijital@gmail.com?subject='+encodeURIComponent('Sıcak Nokta: '+n.ad)+'&body='+encodeURIComponent('Bu noktada gördüğüm yanlış bilgi: ');
 okunacak=[n.ad,durumYazi(n,d),n.ne,kim,ucret,n.adres.replace(', İzmir','')].join('. ');
 $('#ekran').innerHTML=`<div class="kafa${kap}"><div class="kafa-sag"><button class="yildiz" data-is="benim" data-id="${n.id}" aria-pressed="${benim===n.id}">${YILDIZ}Benim noktam</button>${dinleDug}</div><a class="geri" href="#/" data-is="geri" aria-label="Geri"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></a>${KASE}<h1>${n.ad}</h1><p class="acik">${durumYazi(n,d)}${konum&&!uzakta()?', '+(yurur(n)?dakika(n)+' dakika yürüme':uzYazi(n)):''}</p></div>
 <div class="gun" role="img" aria-label="Hafta içi her gün açık, cumartesi ve pazar kapalı">${['Pt','Sa','Ça','Pe','Cu','Ct','Pz'].map((g,i)=>`<i class="${(i+1)%7===z.h?'b':''} ${i>4?'x':''}">${g}</i>`).join('')}</div>
 <dl><div><dt>Saat</dt><dd>${sat}${n.tur==='corba'?' Yalnız kış aylarında.':''}</dd></div><div><dt>Ne var</dt><dd>${n.ne}</dd></div><div><dt>Kime</dt><dd>${kim}</dd></div><div><dt>Ücret</dt><dd>${ucret}</dd></div><div><dt>Adres</dt><dd>${n.adres.replace(', İzmir','')}</dd></div></dl>
 ${n.tur==='kayitli'?'<a class="kayitol" href="tel:+902322939791">Kayıt için arayın: 0232 293 97 91</a>':''}
 <p class="kay">Dağıtan: ${n.dagitan}. Kaynak: ${n.kaynak}.${n.yak?' Haritadaki yeri yaklaşıktır, adrese göre gidin.':''} <a href="${posta}">Bilgi yanlışsa bildirin</a></p>
 <div class="eylem"><a class="dugme" href="${yol(n)}" target="_blank" rel="noopener">Yolu göster</a><button class="dugme w" data-is="gonder" data-id="${n.id}">Gönder</button></div>`}
const ICTE=self!==top,ios=/iPhone|iPad/.test(navigator.userAgent),kurulu=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,SOSYAL=/Instagram|FBAN|FBAV/.test(navigator.userAgent);
const PAYLAS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>',EKLE='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
function yukle(){if(kurulu)return'';if(ICTE)return'<h2>Telefonunuza yükleyin</h2><p>Yandaki karekodu telefonunuzun kamerasıyla okutun.</p>';
 if(SOSYAL)return`<h2>Telefonunuza yükleyin</h2><p>Şu an ${/Instagram/.test(navigator.userAgent)?'Instagram':'Facebook'} içindesiniz. Üstteki üç noktaya dokunup “${ios?'Safari’de aç':'Chrome’da aç'}” ya da “Tarayıcıda aç”ı seçin, sonra buraya dönün.</p>`;
 if(ios)return`<h2>Telefonunuza yükleyin</h2><ol class="adim"><li>${PAYLAS}<span>Safari’de <b>Paylaş</b> düğmesine dokunun</span></li><li>${EKLE}<span><b>Ana Ekrana Ekle</b>’yi seçin</span></li></ol>`;
 return'<h2>Telefonunuza yükleyin</h2><p>Mağazaya girmeden ana ekranınıza eklenir, internet yokken de listeyi gösterir.</p><button class="dugme" data-is="kur">Ana ekrana ekle</button><p id="kurnot" role="status"></p>'}
function bilgi(){
 $('#ekran').innerHTML=`<div class="ustcubuk"><a class="geri" href="#/" data-is="geri" aria-label="Geri"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></a><h1>Bilgi</h1></div><div class="metin">
 ${yukle()}
 <h2>Renkler ne demek?</h2><p class="anlam"><span class="et corba">Ücretsiz</span> Herkes alabilir</p><p class="anlam"><span class="et lokanta">25 TL</span> Herkes yiyebilir, ucuzdur</p><p class="anlam"><span class="et kayitli">Kayıtlıya</span> Önce belediyeye kaydolmak gerekir</p>
 <h2>Kayıt nasıl olunur?</h2><p>Kimliğinizle Aşevleri Şube Müdürlüğü’ne başvurun: Aydoğdu Mah. 1263 Sok. No:1/C, Buca. Belediye durumunuzu inceleyip karar verir.</p><a class="dugme w" href="tel:+902322939791">0232 293 97 91’i ara</a><a class="dugme w" href="tel:153">Belediye 153’ü ara</a>
 <h2>Bilgiler nereden?</h2><p>Belediye sayfalarından ve haberlerden, ${window.SON_KONTROL} tarihinde derlendi. Her noktada kaynağı yazar. Belediyelerin resmî uygulaması değildir, saatler değişebilir.</p>
 <h2>Konumunuz</h2><p>Yalnız telefonunuzda durur, bize gönderilmez. Harita görüntüsü OpenStreetMap’ten gelir.</p>
 <h2>Kim yaptı?</h2><p>İlk sürüm 2025’te Dokuz Eylül Üniversitesi’nde üç kişilik bir öğrenci ekibinin ders projesiydi. Bu sürümü Ajans Deniz hazırladı.</p></div>`}
// ---- harita ----
let harita,isaret=[],ben;const RENK={ucretsiz:'corba',ucuz:'lokanta',kayitli:'kayitli'};
function haritaAc(){$('#harita').hidden=false;
 if(!window.L){$('#cek').innerHTML='<h2>Harita açılamadı</h2>';return}
 if(!harita){harita=L.map('h',{zoomControl:false,scrollWheelZoom:!ICTE}).setView([38.43,27.16],11);harita.attributionControl.setPrefix('');
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap katkıcıları'}).addTo(harita);
  harita.on('zoomend',isaretle)}
 harita.invalidateSize();isaretle();cekmece();sigdir()}
const secili=()=>N.filter(n=>suz==='hepsi'||n.tur===RENK[suz]);
function isaretle(){isaret.forEach(m=>m.remove());const buyuk=harita.getZoom()>=13;
 isaret=secili().map(n=>L.marker([n.lat,n.lon],{title:n.ad,alt:n.ad,icon:L.divIcon({className:'im '+(buyuk?'yazili ':'')+n.tur,html:`<span>${buyuk?(n.tur==='corba'?'Çorba':n.tur==='lokanta'?n.fiyat+' TL':'Kayıtlı'):''}</span>`,iconSize:[44,44],iconAnchor:[22,22]})}).on('click',()=>{location.hash='#/n/'+n.id}).addTo(harita));
 if(ben)ben.remove();ben=null;if(konum&&!konum.ilce&&!uzakta())ben=L.marker([konum.lat,konum.lon],{interactive:false,keyboard:false,zIndexOffset:2000,icon:L.divIcon({className:'ben',iconSize:[20,20]})}).addTo(harita)}
function sigdir(){const l=secili().filter(n=>suz!=='hepsi'||n.lat<38.55||konum);let s=l;if(konum&&!uzakta())s=sirala([...l]).slice(0,5);const b=s.map(n=>[n.lat,n.lon]);if(konum&&!uzakta())b.push([konum.lat,konum.lon]);
 harita.fitBounds(b,{paddingTopLeft:[34,120],paddingBottomRight:[34,30],maxZoom:15,animate:false})}
function cekmece(){const S={acik:0,belki:1,sonra:2,yok:3},l=secili().map(n=>({n,d:durum(n)})).sort((a,b)=>S[a.d.k]-S[b.d.k]||(konum?uz(a.n)-uz(b.n):0)),a=l.filter(x=>x.d.k==='acik').length;
 $('#cek').innerHTML=`<h2>${a?'Şu an '+a+' yer açık':'Şu an açık yer yok'}</h2>`+l.map(({n,d})=>`<a class="yer" href="#/n/${n.id}"><span><b>${n.ad}</b><small>${durumYazi(n,d)}, ${uzYazi(n)}</small></span>${et(n)}</a>`).join('');$('#cek').scrollTop=0;
 document.querySelectorAll('.suz button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.suz===suz))}
// ---- gezinme ----
let ilk=true,derin=0;
function git(){const h=location.hash||'#/',m=h.match(/^#\/n\/(.+)/),hr=h==='#/harita';$('#harita').hidden=!hr;$('#ekran').hidden=hr;
 document.body.className=m||h==='#/bilgi'?'ic':'';if(hr)haritaAc();else if(m)nokta(m[1]);else if(h==='#/bilgi')bilgi();else acilis();
 document.querySelectorAll('.alt a').forEach(a=>a.getAttribute('href')===h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(!ilk){scrollTo(0,0);const b=$(hr?'#cek':'#ekran');b.focus({preventScroll:true})}ilk=false}
addEventListener('hashchange',()=>{sus();derin++;mesaj='';git()});
function konumAl(sessiz){if(!navigator.geolocation){mesaj='Telefonunuz konum vermiyor. İlçe seçin.';return git()}
 if(!sessiz){mesaj='Konumunuz bulunuyor…';git()}
 navigator.geolocation.getCurrentPosition(p=>{konum={lat:p.coords.latitude,lon:p.coords.longitude};yaz('sn-konum',konum);mesaj='';if(!location.hash||location.hash==='#/')git()},()=>{if(!sessiz){mesaj='Konum alınamadı. İlçe seçin.';git()}},{timeout:10000,maximumAge:120000})}
// ---- sesli okuma: yalnız telefonda Türkçe ses varsa düğme görünür ----
const SS=window.speechSynthesis;let trSes=null,soz=null;
const sesBul=()=>{trSes=SS.getVoices().find(v=>/^tr/i.test(v.lang))||null;document.documentElement.classList.toggle('sesli',!!trSes)};
if(SS){sesBul();SS.addEventListener&&SS.addEventListener('voiceschanged',sesBul)}
const okunus=t=>t.replace(/(\d\d)\.(\d\d)/g,(m,a,b)=>+a+(b==='00'?'':' '+b)).replace(/ TL/g,' lira').replace(/(\d) km/g,'$1 kilometre').replace(/(\d) m\b/g,'$1 metre').replace(/\bMah\./g,'Mahallesi').replace(/\bSok\./g,'Sokak').replace(/\bCad\./g,'Caddesi').replace(/No:/g,'numara ').replace(/\.\s*\./g,'.').replace(/\u00a0/g,' ');
const dinleHal=a=>{const b=$('.dinle');if(b){b.setAttribute('aria-pressed',a);b.setAttribute('aria-label',a?'Okumayı durdur':'Sesli dinle')}};
function sus(){if(soz){soz=null;SS.cancel()}dinleHal(false)}
function dinle(){if(soz)return sus();SS.cancel();const s=soz=new SpeechSynthesisUtterance(okunus(okunacak.replace(/\u00a0/g,' ')));s.voice=trSes;s.lang='tr-TR';s.rate=.92;s.onend=s.onerror=()=>{if(soz===s){soz=null;dinleHal(false)}};SS.speak(s);dinleHal(true)}
let kur=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();kur=e});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-is],[data-suz],[data-ilce]');if(!b)return;const i=b.dataset.is;
 if(b.dataset.suz){suz=b.dataset.suz;isaretle();cekmece();sigdir()}
 else if(b.dataset.ilce){const[a,c]=window.ILCELER[b.dataset.ilce];konum={lat:a,lon:c,ad:b.dataset.ilce,ilce:true};if(!ORNEK)yaz('sn-konum',konum);mesaj='';$('#ilceler').close();git()}
 else if(i==='konum')konumAl();else if(i==='konum2'){$('#ilceler').close();konumAl()}
 else if(i==='ilce')$('#ilceler').showModal();else if(i==='kapat')$('#ilceler').close();
 else if(i==='geri'){if(derin>0){e.preventDefault();derin-=2;history.back()}}
 else if(i==='dinle')dinle();
 else if(i==='benim'){benim=benim===b.dataset.id?null:b.dataset.id;if(!ORNEK)yaz('sn-benim',benim);b.setAttribute('aria-pressed',benim===b.dataset.id)}
 else if(i==='gonder'){const n=N.find(x=>x.id===b.dataset.id),t=`${n.ad}\n${n.ne}, ${n.tur==='lokanta'?n.fiyat+' TL':n.tur==='kayitli'?'ücretsiz, kayıt gerekir':'ücretsiz'}\nHafta içi ${n.son?saatDuzen(n.bas)+' - '+saatDuzen(n.son):saatDuzen(n.bas)+' itibarıyla'}\n${n.adres}\n${yol(n).replace('&travelmode=walking','')}`;
  if(navigator.share&&/Mobi|Android/.test(navigator.userAgent)){try{await navigator.share({title:n.ad,text:t})}catch(x){}}else open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')}
 else if(i==='kur'){if(kur){kur.prompt();kur=null}else $('#kurnot').textContent='Tarayıcınızın menüsünden “Ana ekrana ekle”yi seçin.'}});
$('#ilceler .izgara').innerHTML=Object.keys(window.ILCELER).map(i=>`<button data-ilce="${i}">${i}</button>`).join('');
git();
if(!ORNEK&&!q.get('konum')&&konum&&!konum.ilce)konumAl(true);
const tazele=()=>{if(document.hidden||soz||$('#ilceler').open)return;if(!location.hash||location.hash==='#/')acilis();else if(location.hash==='#/harita'&&harita&&$('#cek').scrollTop===0)cekmece()};
setInterval(tazele,60000);document.addEventListener('visibilitychange',tazele);
if('serviceWorker'in navigator&&!ORNEK)navigator.serviceWorker.register('sw.js').catch(()=>{});
// ---- logo açılışı: yazı o anki gerçek durumu söyler; dokununca geçilir; logo üstteki yerine oturur ----
(()=>{const kok=document.documentElement,g=$('#giris');if(!kok.classList.contains('giriste')){g.remove();return}
 const z=simdi(),D=N.map(n=>({n,d:durum(n,z)})),a=D.filter(x=>x.d.k==='acik').length,ilkS=D.filter(x=>x.d.k==='sonra'&&x.n.tur!=='kayitli').sort((x,y)=>x.d.gun-y.d.gun||dk(x.d.bas)-dk(y.d.bas))[0];
 $('#giris p').textContent=a?`Şu an ${a} yer açık`:ilkS?`${gunAd(ilkS.d)} ${saatte(ilkS.d.bas)} ${ilkS.n.tur==='corba'?'sıcak çorba':'sıcak yemek'}`:'';
 let bitti=false;const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const son=()=>{kok.classList.remove('giriste');g.remove()};
 const cik=()=>{if(bitti)return;bitti=true;$('meta[name=theme-color]').content='#dfe9f1';const l=$('#giris img'),h=$('.marka .pin');if(az||!l.animate||!h)return son();
  const r=l.getBoundingClientRect(),p=h.getBoundingClientRect(),ol=p.height/r.height;g.classList.add('cik');h.style.visibility='hidden';
  l.style.animation='none';l.style.transformOrigin='0 0';
  const an=l.animate([{transform:'none'},{transform:`translate(${p.left+(p.width-r.width*ol)/2-r.left}px,${p.top-r.top}px) scale(${ol})`}],{duration:560,easing:'cubic-bezier(.5,0,.15,1)',fill:'forwards'});
  const bit=()=>{const x=$('.marka .pin');if(x)x.style.visibility='';h.style.visibility='';son()};an.onfinish=bit;setTimeout(bit,900)};
 g.addEventListener('pointerdown',cik);const basla=performance.getEntriesByName('first-contentful-paint')[0];
 setTimeout(cik,az?900:Math.max(1300,2250-(basla?performance.now()-basla.startTime:0)))})();
