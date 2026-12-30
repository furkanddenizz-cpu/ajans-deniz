const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,genis=matchMedia('(min-width:900px)');
const sinir=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));

/* baslik ve menu */
const ust=$('.ust'),menu=$('#menu');
const mdg=$('.mdg'),acikMi=()=>document.documentElement.classList.contains('menulu');
// menu acilinca gecmise bir adim eklenir: telefonun geri tusu sayfadan cikmaz, menuyu kapatir
const menuYap=a=>{document.documentElement.classList.toggle('menulu',a);menu.inert=!a;[$('main'),$('.wf')].forEach(x=>x.inert=a);mdg.setAttribute('aria-expanded',a);mdg.setAttribute('aria-label',a?'Menüyü kapatın':'Menüyü açın')};
const menuKapat=()=>{if(!acikMi())return;menuYap(false);if(history.state?.menu)history.back()};
if(history.state?.menu)history.replaceState(null,'');
mdg.onclick=()=>{if(acikMi())return menuKapat();history.pushState({menu:1},'');menuYap(true)};
addEventListener('popstate',()=>{if(acikMi())menuYap(false)});
addEventListener('pageshow',e=>{if(e.persisted)menuYap(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menuKapat()});
matchMedia('(min-width:1180px)').addEventListener('change',menuKapat);
// arkadaki sayfa kaymasin (iPhone'da overflow yetmiyor)
[menu,ust].forEach(x=>x.addEventListener('touchmove',e=>{if(acikMi()&&menu.scrollHeight<=menu.clientHeight+1)e.preventDefault()},{passive:false}));
// sayfaya giderken menunun gecmis adimi yerine yeni sayfa yazilir, geri tusu bir kez basinca doner
const yolu=x=>x.pathname.replace(/(index)?\.html$/,'');
const git=u=>history.state?.menu?location.replace(u):location.href=u;
$$('nav a',menu).concat($('.marka')).forEach(a=>a.addEventListener('click',e=>{if(!acikMi())return;if(yolu(a)===yolu(location)){e.preventDefault();menuKapat()}else if(sakin){e.preventDefault();git(a.href)}}));

/* WhatsApp dugmesi: altinda yazi, dugme ya da form varsa cekilir */
const wf=$('.wf');
if(wf){let z=0;
 const dolu=()=>{const R={l:innerWidth-78,t:innerHeight-78,r:innerWidth-10,b:innerHeight-10},kes=r=>r.width&&r.left<R.r&&r.right>R.l&&r.top<R.b&&r.bottom>R.t,G=new Set();
  for(const x of[R.l,(R.l+R.r)/2,R.r])for(const y of[R.t,(R.t+R.b)/2,R.b])document.elementsFromPoint(x,y).forEach(e=>{if(!wf.contains(e))G.add(e)});
  for(const e of G){if(e.closest('.uzak,.duraklar,#menu'))continue;if(e.matches('button,input,summary .w>*,output,.dg,.parca a,.kn,.kumanda *'))return true;
   for(const n of e.childNodes)if(n.nodeType===3&&n.data.trim()){const g=document.createRange();g.selectNodeContents(n);if([...g.getClientRects()].some(kes))return true}}
  return false};
 const bak=()=>{z=0;if(!genis.matches)wf.classList.toggle('cekil',dolu())},sor=(t=90)=>{if(!z)z=setTimeout(bak,t)};
 addEventListener('scroll',()=>sor(),{passive:true});addEventListener('resize',()=>sor());document.fonts.ready.then(bak);addEventListener('load',bak);
 ['click','toggle','focusout'].forEach(o=>document.addEventListener(o,()=>{setTimeout(bak,350);setTimeout(bak,950)},true))}

/* gorunen videolar oynar, gorunmeyen durur */
// telefonda ayni goruntunun kucuk dosyasi (video/*_tel.mp4) iner, internet paketini yormaz
const kucuk=!genis.matches,oynat=v=>{if(v.dataset.src&&!v.src)v.src=kucuk?v.dataset.src.replace('.mp4','_tel.mp4'):v.dataset.src;if(!sakin&&!(kucuk&&navigator.connection?.saveData))v.play().catch(()=>{})};
const vg=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?oynat(e.target):e.target.pause()),{rootMargin:'10% 10%'});
$$('video[data-src]').forEach(v=>vg.observe(v));

/* ana sayfa vitrini: ustune gelinen is sahneye cikar */
const vit=$$('.vit .is');vit.forEach(a=>['pointerenter','focus'].forEach(o=>a.addEventListener(o,()=>vit.forEach(x=>x.classList.toggle('acik',x===a)))));

/* baslik zemini ve nerede oldugumuz */
const acilis=$('#acilis');
function ciz(){
 const y=scrollY;ust.classList.toggle('dolu',y>(acilis?acilis.offsetHeight-90:40));
}
let bek=0;addEventListener('scroll',()=>{if(!bek){bek=1;requestAnimationFrame(()=>{bek=0;ciz()})}},{passive:true});addEventListener('resize',ciz);ciz();

/* acilis: durbun. Genis ekranda imleci izler; telefonda parmakla tutulup her yone gezdirilir, birakilan yerde kalir, kenarda carsi da kayar. Uzun sure dokunulmazsa dukkanlari kendi gezer. */
if(acilis){
 const uz=$('.uzak',acilis),db=$('.durbun',acilis),nt=$('.net',db),ad=$('.kimlik b',db),tb=$('.tabela',db),D=$$('.duraklar a',acilis).map(a=>({a,x:+a.dataset.x})),YER=556;
 const isim=(new URLSearchParams(location.search).get('ad')||'').replace(/\s+/g,' ').trim().slice(0,24);if(isim){tb.textContent=isim;tb.style.fontSize=Math.min(29,430/tb.textContent.length)+'px'}
 let W,H,s,m,d,ust0,cy,dar,X=D[0].x,Y=YER,hx=X,hy=Y,sira=0,sonra=0,elde=0,r=0,o=0,simdi=null;
 // telefon: px,py durbunun ekrandaki yeri; kx carsinin kaymasi; tur = kendi gezintisi
 let px=null,py,kx=0,ky=0,tur=1,tut=null,kal=0,ip=0,mx,ny,xy;const yarim=()=>Math.max(d*.87+3,106) /* altindaki isim de ekranda kalsin */;
 const olc=()=>{W=acilis.clientWidth;H=acilis.clientHeight;const alt=H-$('.sozler').offsetHeight,bos=alt-76-40;dar=W<900;d=dar?Math.min(W*.25,bos):Math.max(150,Math.min(Math.min(310,W*.2),bos,H*.46));cy=76+Math.max(d/2+6,bos/2);s=Math.max(W/1920,cy/YER,dar?.5:0);ust0=cy-YER*s;m=d/(dar?226:262);if(dar){mx=yarim();ny=78+d/2;xy=Math.max(ny,alt-d/2-44);px=sinir(px??W/2,mx,W-mx);kx=sinir(px-X*s,W-1920*s,0);px=sinir(X*s+kx,mx,W-mx);py=sinir(ust0-ky+Y*s,ny,xy)}db.style.setProperty('--d',d+'px');uz.style.width=1920*s+'px';uz.style.height=1080*s+'px'};
 // carsi noktasi -> ekran: genis ekranda sahne sabit, telefonda durbun ortada
 const kay=()=>dar?kx:(W-1920*s)*X/1920;
 const yaz=()=>{const k=kay(),x=X*s+k,u0=dar?ust0-ky:ust0,y=u0+Y*s;uz.style.transform=`translate3d(${k.toFixed(1)}px,${u0.toFixed(1)}px,0)`;db.style.transform=`translate3d(${(x-d*.81).toFixed(1)}px,${(y-d/2).toFixed(1)}px,0)`;nt.style.transform=`translate3d(${(d*.81-X*m).toFixed(1)}px,${(d/2-Y*m).toFixed(1)}px,0) scale(${m.toFixed(4)})`;
  const b=D.find(q=>Math.abs(q.x-X)<175&&Math.abs(Y-YER)<190)||null;if(b!==simdi){simdi=b;if(b){db.href=b.a.href;ad.textContent=b.a.textContent}else db.removeAttribute('href');db.classList.toggle('yandi',b===D.at(-1))}};
 const git=(q,z=performance.now())=>{tur=1;hx=q.x;hy=YER;sira=D.indexOf(q);sonra=z+4200};
 const tel=(z,dt)=>{
  if(tut){if(tut.oynadi){const g=1-Math.exp(-dt*14);kal+=(tut.kal-kal)*g;/* durbun yukselince carsi da yukselir, bakilan dukkan degismez */ky+=(Math.max(tut.ky,Math.min(tut.kal,d*.6))-ky)*g;const x=tut.x+tut.dx;px=sinir(x,mx,W-mx);py=sinir(tut.y+tut.dy-kal,ny,xy);
    // kenara yaslaninca carsi yavasca kayar
    const v=sinir((mx+16-x)/60)-sinir((x-(W-mx-16))/60);kx=sinir(kx+v*300*dt,W-1920*s,0)}}
  else if(ip){const t=(z-ip.z)/1900;if(t>=1){px=ip.x;py=ip.y;ip=0}else{px=ip.x+Math.sin(t*Math.PI*2)*30;py=ip.y-Math.sin(t*Math.PI)*22}}
  else if(tur){const f=sakin?1:1-Math.exp(-dt*2.3),k=sinir(W/2-hx*s,W-1920*s,0);kx+=(k-kx)*f;px+=(hx*s+k-px)*f;ky-=ky*f;py+=(sinir(ust0+YER*s,ny,xy)-py)*f}
  X=(px-kx)/s;Y=(py-ust0+ky)/s;yaz()};
 const don=z=>{const dt=Math.min(.05,(z-o)/1000);o=z;if(!elde&&!sakin&&z>sonra)git(D[(sira+1)%D.length],z);
  if(dar){tel(z,dt);r=requestAnimationFrame(don);return}
  const f=sakin?1:1-Math.exp(-dt*(elde?13:3.1));X+=(hx-X)*f;Y+=(hy-Y)*f;yaz();r=requestAnimationFrame(don)};
 olc();yaz();acilis.classList.add('hazir');setTimeout(()=>acilis.classList.add('bitti'),2600);sonra=performance.now()+3600;addEventListener('resize',()=>{olc();yaz()});document.fonts.ready.then(()=>{olc();yaz()});
 new IntersectionObserver(l=>{const v=l.at(-1).isIntersecting;if(v&&!r){o=performance.now();sonra=Math.max(sonra,o+1500);r=requestAnimationFrame(don)}else if(!v&&r){cancelAnimationFrame(r);r=0}}).observe(acilis);
 const birak=(t=1600)=>{elde=0;sonra=performance.now()+t;let e=1e9;D.forEach((q,i)=>{const u=Math.abs(q.x-X);if(u<e){e=u;sira=i}})};
 let bx=0,bX=0,cekti=0;
 acilis.addEventListener('pointermove',e=>{if(dar)return;if(e.pointerType==='mouse'){elde=1;const k=acilis.getBoundingClientRect();hx=sinir((e.clientX-k.left)*1920/W,120,1800);hy=sinir((e.clientY-k.top-ust0)/s,Math.min(YER,Math.max(YER-230,(80+d*.56-ust0)/s)),YER+40) /* durbun menunun ustune cikmaz */}
  else if(elde){const f=e.clientX-bx;if(Math.abs(f)>8)cekti=1;hx=sinir(bX-f/m,D[0].x-90,D.at(-1).x+90)}});
 acilis.addEventListener('pointerdown',e=>{cekti=0;if(e.pointerType==='mouse'||dar)return;if(e.target.closest('.cift'))return;elde=1;bx=e.clientX;bX=X;hy=YER});
 ['pointerup','pointercancel'].forEach(t=>acilis.addEventListener(t,e=>{if(elde&&!dar&&e.pointerType!=='mouse')birak(5200)}));
 acilis.addEventListener('pointerleave',e=>{if(elde&&!dar)birak()});
 acilis.addEventListener('click',e=>{if(cekti){e.preventDefault();e.stopPropagation();cekti=0}else if(dar&&!db.href&&e.target.closest('.durbun')){birak(9000);git(D[sira]);sonra=performance.now()+9000} /* bos yere dokununca en yakin dukkana bakar */},true);
 // telefon: durbunu tutup gezdirme. Durbunun disi tarayiciya kalir, sayfa normal kayar (site.css touch-action)
 db.addEventListener('pointerdown',e=>{if(!dar||!e.isPrimary||e.button)return;ip=0;nokta.classList.remove('on');elde=1;tur=0;kal=0;const y=e.clientY-acilis.getBoundingClientRect().top;
  // parmak goruntuyu kapatmasin: durbun parmagin ustune yukselir
  tut={ky,x:e.clientX,y,x0:e.clientX,y0:y,dx:px-e.clientX,dy:py-y,kal:Math.max(0,d/2+20-(y-py)),z:performance.now(),oynadi:0};db.setPointerCapture(e.pointerId)});
 db.addEventListener('pointermove',e=>{if(!tut||!e.isPrimary)return;tut.x=e.clientX;tut.y=e.clientY-acilis.getBoundingClientRect().top;if(!tut.oynadi&&Math.hypot(tut.x-tut.x0,tut.y-tut.y0)>7)tut.oynadi=cekti=1});
 ['pointerup','pointercancel'].forEach(t=>db.addEventListener(t,e=>{if(!tut||!e.isPrimary)return;if(performance.now()-tut.z>600)cekti=1;tut=null;birak(9000)}));
 db.addEventListener('contextmenu',e=>{if(dar)e.preventDefault()});db.addEventListener('dragstart',e=>e.preventDefault());
 // ilk giriste bir kez: kucuk hareket ve parmak izi, suruklenebildigini gosterir
 const nokta=document.createElement('i');nokta.className='ipucu';db.append(nokta);
 let gordu=sakin;try{gordu=gordu||localStorage.durbun}catch{}
 if(dar&&!gordu){sonra+=2600;setTimeout(()=>{if(elde||!dar||scrollY>200)return;ip={z:performance.now(),x:px,y:py};nokta.classList.add('on');setTimeout(()=>nokta.classList.remove('on'),1750);try{localStorage.durbun=1}catch{}},2300)}
 D.forEach(q=>{q.a.addEventListener('focus',()=>{elde=0;git(q);sonra=Infinity});q.a.addEventListener('blur',()=>{sonra=performance.now()+1500})});
}

/* hizmetler: adresteki satir acik gelir, acilan satir basliga hizalanir */
const hz=$$('.hl details');
if(hz.length){
 // ustteki satir kapanirken yer degistigi icin hedef her karede yeniden olculur; kullanici kaydirirsa birakir
 let no=0;['wheel','touchmove','keydown'].forEach(o=>addEventListener(o,()=>no++,{passive:true}));
 const hizala=d=>{const n=++no,b=scrollY,t=performance.now(),k=z=>{if(n!==no||!d.open)return;const q=sakin?1:sinir((z-t)/720),e=1-(1-q)**3;scrollTo({top:b+(d.getBoundingClientRect().top+scrollY-ust.offsetHeight+1-b)*e,behavior:'instant'});if(z-t<900)requestAnimationFrame(k)};requestAnimationFrame(k)};
 const ac=()=>{const d=hz.find(x=>'#'+x.id===location.hash);if(d){d.open=true;hizala(d)}};ac();addEventListener('hashchange',ac);
 hz.forEach(d=>d.addEventListener('toggle',()=>{if(!d.open){$$('video',d).forEach(v=>v.pause());return}hz.forEach(x=>{if(x!==d)x.open=false});history.replaceState(null,'','#'+d.id);hizala(d)}));
}
const secili=(b,g)=>$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b)),para=n=>n.toLocaleString('tr-TR')+' ₺';
$$('.adim').forEach(g=>{const b=$$('button',g),e=$$('.mk-e',g.closest('.os'));b.forEach((x,i)=>x.onclick=()=>{secili(x,g);e.forEach((y,j)=>y.classList.toggle('on',i===j))})});
$$('button.isk-dg').forEach((d,_,h)=>d.onclick=()=>{const a=d.closest('.gosteri').classList.toggle('iskelet');h.forEach(x=>{x.setAttribute('aria-pressed',a);x.textContent=a?'Gerçek hâlini göster':'İskeleti göster'})});
$$('.orn-sec').forEach(g=>{const b=$$('button',g),k=$$('.orn',g.closest('.ic'));b.forEach((x,i)=>x.onclick=()=>{secili(x,g);k.forEach((y,j)=>y.hidden=i!==j)})});

/* demlik: atolyede yer ayirtma */
const af=$('#atf');
if(af){
 const gG=$('#atg'),gK=$('#atk'),gS=$('.at-sec',af),G=[],d=new Date();while(G.length<4){d.setDate(d.getDate()+1);if(d.getDay()===3||d.getDay()===6)G.push(new Date(d))}
 const uz=x=>x.toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'})+', '+(x.getDay()===3?'19.00':'11.00');
 gG.innerHTML=G.map((x,i)=>`<button type="button" aria-pressed="${!i}" aria-label="${uz(x)}">${x.toLocaleDateString('tr-TR',{day:'numeric',month:'short',weekday:'short'})}, ${x.getDay()===3?'19.00':'11.00'}</button>`).join('');
 const se=g=>$('[aria-pressed=true]',g),top=()=>$('#att').textContent=para(+se(gS).dataset.f*+se(gK).textContent);
 [gG,gK,gS].forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(b){secili(b,g);$('#ats').replaceChildren();top()}}));top();
 af.addEventListener('submit',e=>{e.preventDefault();const b=document.createElement('p'),n=document.createElement('p');b.className='balon';b.textContent=`Merhaba, ${uz(G[$$('button',gG).indexOf(se(gG))])} ${se(gS).dataset.a} atölyesinde ${se(gK).textContent} kişilik yer ayırtmak istiyorum.`;n.className='not';n.textContent='Kafeye giden mesaj böyle görünür. Bu bir deneme, kimseye gönderilmedi.';$('#ats').replaceChildren(b,n);n.scrollIntoView({block:'nearest',behavior:sakin?'instant':'smooth'})});
}

/* sesli film: oldugu yerde, oldugu boyda oynar; tam ekran dugmesi yok */
const SV={dur:'<path d="M7 5h4v14H7zM14 5h4v14h-4z"/>',oyn:'<path d="M7 4.5v15l12-7.5z"/>',ses:'<path d="M4 9v6h4l5 4.500v-15L8 9z"/><path class="c" d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>',sus:'<path d="M4 9v6h4l5 4.500v-15L8 9z"/><path class="c" d="M17 9.500l5 5M22 9.500l-5 5"/>'},svg=a=>`<svg viewBox="0 0 24 24" aria-hidden="true">${SV[a]}</svg>`;
$$('.oynatici:has(button)').forEach(o=>$('button',o).onclick=()=>{
 $$('.oynatici video').forEach(v=>v.pause());
 const v=document.createElement('video'),b=document.createElement('div');v.src=o.dataset.film;v.playsInline=true;v.setAttribute('playsinline','');v.disablePictureInPicture=true;
 b.className='kumanda';b.innerHTML=`<button type="button"></button><input type="range" min="0" max="1000" value="0" aria-label="Filmin neresi"><button type="button"></button>`;
 const [oy,ss]=$$('button',b),r=$('input',b),yz=()=>{oy.innerHTML=svg(v.paused?'oyn':'dur');oy.setAttribute('aria-label',v.paused?'Oynatın':'Durdurun');ss.innerHTML=svg(v.muted?'sus':'ses');ss.setAttribute('aria-label',v.muted?'Sesi açın':'Sesi kapatın');o.classList.toggle('durdu',v.paused)},ge=()=>v.paused?v.play().catch(()=>{}):v.pause();
 oy.onclick=v.onclick=ge;ss.onclick=()=>{v.muted=!v.muted};['play','pause','volumechange','ended'].forEach(t=>v.addEventListener(t,yz));
 v.ontimeupdate=()=>{const q=v.currentTime/(v.duration||1);r.value=q*1000;r.style.setProperty('--q',q*100+'%')};r.oninput=()=>{v.currentTime=r.value/1000*(v.duration||0);r.style.setProperty('--q',r.value/10+'%')};
 o.replaceChildren(v,b);yz();oy.focus({preventScroll:true});v.play().catch(()=>{})});

/* canli siteler: yalniz farenin oldugu genis ekranda, telefonda yeni sayfada acilir */
const cubuk=(()=>{const d=document.createElement('div');d.style.cssText='position:absolute;width:60px;height:60px;overflow:scroll;visibility:hidden';document.body.append(d);const c=d.offsetWidth-d.clientWidth;d.remove();return c})(); /* telefonun icinde kaydirma cubugu gorunmesin */
$$('[data-telefon]').forEach(e=>{
 if(!matchMedia('(min-width:900px) and (hover:hover)').matches)return;
 new IntersectionObserver((l,g)=>{if(!l[0].isIntersecting)return;g.disconnect();const f=document.createElement('iframe'),ac=()=>{f.src=e.dataset.telefon;e.append(f)}; /* canlı örnek sayfanın kendi resimlerini bekletmesin; adressiz eklenirse boş çerçeve resmi örter */f.title=e.dataset.baslik||e.dataset.ad+' sitesi, canlı';f.loading='eager';f.style.opacity=0;f.onload=()=>setTimeout(()=>f.style.opacity=1,300);
  const o=()=>{const s=e.clientWidth/390;f.style.width=390+cubuk+'px';f.style.transform=`scale(${s})`;f.style.height=e.clientHeight/s+'px'};o();addEventListener('resize',o);document.readyState==='complete'?ac():addEventListener('load',ac,{once:true})},{rootMargin:'30%'}).observe(e)});
$$('.canli').forEach(c=>$('.bsl',c).onclick=()=>{
 if(!genis.matches){open(c.dataset.canli,'_blank','noopener');return}
 const f=document.createElement('iframe');f.src=c.dataset.canli;f.title='Nalçakan Rezidans, gezilebilir 3D maket';f.allow='fullscreen; gyroscope; accelerometer';$('.bsl',c).remove();c.append(f);f.focus()});

/* kisiye ozel baglanti: ?ad=İşletme Adı&ne=web sitesi */
const prm=new URLSearchParams(location.search),prmAd=(prm.get('ad')||'').replace(/\s+/g,' ').trim().slice(0,24);

if(prmAd&&$('#kim')){$('#kim').textContent=prmAd;$$('a[href$="iletisim.html"]').forEach(a=>a.href+='?ad='+encodeURIComponent(prmAd))}

/* iletisim: mesaji yazar */
const isl=$('#isl');
if(isl){
 const iht=$$('#ihtiyac button'),wa=$('#wa'),sicra=deniz($('.deniz'),$('#yaz'));
 const yaz=()=>{const a=isl.value.replace(/\s+/g,' ').trim(),n=iht.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.m).filter(Boolean);
  const ne=n.length?(n.length>1?n.slice(0,-1).join(', ')+' ve '+n.at(-1):n[0])+' için bilgi almak istiyorum.':'bana hangi hizmetin uygun olduğunu konuşmak istiyorum.';
  const m=`Merhaba, ${a?a+' adına yazıyorum. '+ne[0].toLocaleUpperCase('tr')+ne.slice(1):ne}`;const o=$('#mesaj');if(o.textContent!==m){o.textContent=m;if(!sakin){o.classList.remove('yeni');void o.offsetWidth;o.classList.add('yeni')}}
  $('.deniz').style.setProperty('--su',Math.min(60,(a?18:0)+n.length*14)+'px');wa.href=wa.href.split('?')[0]+'?text='+encodeURIComponent(m);if(wf){wf.dataset.genel??=wf.href;wf.href=a||n.length?wa.href:wf.dataset.genel}};
 iht.forEach(b=>b.onclick=()=>{const a=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',a);if(a)iht.forEach(x=>{if(!b.dataset.m!==!x.dataset.m)x.setAttribute('aria-pressed',false)});sicra(a?9:-6);yaz()});
 isl.addEventListener('input',()=>{sicra(2.5);yaz()});isl.value=prmAd;iht.find(b=>b.dataset.m&&b.dataset.m===prm.get('ne'))?.click();yaz();
 $('#dm').addEventListener('click',()=>{const k=$('#kopya');navigator.clipboard?.writeText($('#mesaj').textContent).then(()=>k.textContent='Mesajınız kopyalandı. Instagram’da yapıştırıp gönderin.',()=>k.textContent='Kopyalanamadı. Mesajı seçip kendiniz kopyalayabilirsiniz.')});
}

/* gozler: fare oynarken imlece bakar, durunca kendi kendine etrafi izler, arada kirpar */
const gozler=$$('.mk .goz').map(g=>({g,b:$('.bebek',g)}));
if(!sakin){let son=-1e9;const bak=(q,x,y)=>q.b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`,YON=[[-27,-2],[27,-2],[-20,-18],[20,-18],[0,0],[23,13],[-23,13],[0,-24]];
 addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;son=performance.now();gozler.forEach(q=>{const r=q.g.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,u=Math.hypot(x,y)||1,k=Math.min(27,u/6);bak(q,x/u*k,y/u*k)})},{passive:true});
 gozler.forEach(q=>{let o=-1;const gez=()=>{if(performance.now()-son>1300){let n;do n=Math.floor(Math.random()*YON.length);while(n===o);o=n;bak(q,...YON[n])}setTimeout(gez,750+Math.random()*1500)},kirp=()=>{q.g.classList.add('kirp');setTimeout(()=>q.g.classList.remove('kirp'),130);setTimeout(kirp,2600+Math.random()*3600)};setTimeout(gez,500+Math.random()*700);setTimeout(kirp,1800+Math.random()*2500)})}

/* hizmetler: dalgic, ustune gelinen satirin derinligine iner */
const dalgic=$('.dalgic');
if(dalgic){const y=(d=>{const s=d&&$('summary',d);dalgic.style.setProperty('--in',s?s.getBoundingClientRect().bottom-$('.hl').getBoundingClientRect().top+'px':'');});
 hz.forEach(d=>['pointerenter','focusin'].forEach(o=>d.addEventListener(o,()=>y(d))));$('.hl').addEventListener('pointerleave',()=>y());
 const g=()=>dalgic.classList.toggle('gizle',hz.some(d=>d.open));hz.forEach(d=>d.addEventListener('toggle',g));g()}

/* imlecle dalgalanan deniz, maskot ustunde yuzer (hakkimizda ve iletisim) */
function deniz(hd,alan){const t=$('canvas',hd),c=t.getContext('2d'),yz=$('.yuzen',hd),N=96,h=new Float32Array(N),v=new Float32Array(N);let W,H,o,gor=0,ex=null,son=0;
 const boy=()=>{o=Math.min(devicePixelRatio||1,1.5);W=t.clientWidth;H=t.clientHeight;t.width=W*o;t.height=H*o};
 const taban=(x,f)=>9*Math.sin(x/170+f)+5*Math.sin(x/71-f*1.3),orta=62;
 const cizim=z=>{const f=z/1100;for(let a=0;a<2;a++)for(let i=0;i<N;i++){const s=h[Math.max(0,i-1)],g=h[Math.min(N-1,i+1)];v[i]=(v[i]+(s+g-2*h[i])*.22-h[i]*.012)*.972}for(let i=0;i<N;i++)h[i]=Math.max(-46,Math.min(46,h[i]+v[i]));
  c.setTransform(o,0,0,o,0,0);c.clearRect(0,0,W,H);
  [['#45c4ff',-13,1.6,.7],['#1437d7',0,0,1]].forEach(([r,k,ff,g])=>{c.beginPath();c.moveTo(0,H);for(let i=0;i<N;i++){const x=W*i/(N-1);c.lineTo(x,orta+k+taban(x,f*(k?-.8:1)+ff)+h[i]*g)}c.lineTo(W,H);c.closePath();c.fillStyle=r;c.fill()});
  const mx=yz.offsetLeft+yz.offsetWidth/2,i=Math.max(1,Math.min(N-2,Math.round(mx/W*(N-1)))),y=x=>taban(x,f)+h[Math.max(0,Math.min(N-1,Math.round(x/W*(N-1))))];
  yz.style.transform=`translateY(${(y(mx)+h[i]*.3).toFixed(1)}px) rotate(${((y(mx+40)-y(mx-40))*.28).toFixed(2)}deg)`};
 const don=z=>{if(!gor)return;if(z-son>14){son=z;cizim(z)}requestAnimationFrame(don)};
 const vur=(x,k)=>{const i=Math.round(x/W*(N-1));for(let j=-3;j<=3;j++)if(v[i+j]!==undefined)v[i+j]+=k*(1-Math.abs(j)/4)};
 boy();new ResizeObserver(()=>{boy();cizim(sakin?0:performance.now())}).observe(t);
 if(sakin)return()=>{};
 new IntersectionObserver(l=>{const a=gor;gor=l[0].isIntersecting;if(gor&&!a)requestAnimationFrame(don)}).observe(hd);
 alan.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect(),x=e.clientX-r.left,u=Math.abs(e.clientY-r.top-orta);if(ex&&u<190)vur(x,Math.max(-9,Math.min(9,(e.clientY-ex.y)*.35+Math.abs(x-ex.x)*.16))*(1-u/190));ex={x,y:e.clientY}},{passive:true});
 alan.addEventListener('pointerdown',e=>{const r=t.getBoundingClientRect();if(e.clientY>r.top)vur(e.clientX-r.left,14)},{passive:true});
 return k=>vur(yz.offsetLeft+yz.offsetWidth/2,k)}
if($('#hakdeniz'))deniz($('#hakdeniz'),$('.hak'));
if($('#sdeniz'))deniz($('#sdeniz'),$('.sss'));

/* hakkimizda: maskot ipi izleyerek dipten yuzeye cikar */
const yol=$('#yol');
if(yol){const L=$$('li',yol),hat=$('.hat',yol),gz=$('.gezen',yol),B=$$('button',yol);let i=0,sayac=0;
 const nokta=l=>genis.matches?[l.offsetLeft+gz.offsetWidth*.5,l.offsetTop-6]:[gz.offsetWidth*.5,l.offsetTop+gz.offsetHeight*.92];
 const koy=()=>{const P=L.map(nokta),W=hat.clientWidth,H=hat.clientHeight,s=$('.ip',yol);s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const e=genis.matches,ucu=e?[[-W*.2,P[0][1]+70],...P,[W*1.2,P[3][1]-60]]:P;
  const y='M'+ucu.map((p,j)=>j?(e?`C${(ucu[j-1][0]+p[0])/2} ${ucu[j-1][1]} ${(ucu[j-1][0]+p[0])/2} ${p[1]} ${p}`:'L'+p):p).join('');$$('path',s).forEach(q=>q.setAttribute('d',y));
  const g=$('.git',s),T=g.getTotalLength();let a=0,b=T;for(let n=0;n<22;n++){const m=(a+b)/2,q=g.getPointAtLength(m);(e?q.x<P[i][0]:q.y<P[i][1])?a=m:b=m}g.style.strokeDashoffset=1-a/T;
  gz.style.transform=`translate(${P[i][0]-gz.offsetWidth*.5}px,${P[i][1]-gz.offsetHeight*.92}px)`};
 const git=n=>{i=n;yol.dataset.adim=n+1;B.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));koy()};
 B.forEach((b,j)=>b.onclick=()=>{clearInterval(sayac);sayac=-1;git(j)});
 document.fonts.ready.then(koy);koy();new ResizeObserver(koy).observe(hat);
 if(!sakin)new IntersectionObserver((l,g)=>{if(!l[0].isIntersecting)return;g.disconnect();if(!sayac)sayac=setInterval(()=>{if(i<3)git(i+1);else clearInterval(sayac)},2600)},{threshold:.45}).observe(hat)}

/* sorular: genis ekranda cevabi maskot soyler, telefonda cevap sorunun altinda acilir */
const sl=$('.s-liste');
if(sl){const B=$$('button',sl),sg=$('.s-sag'),bl=$('.s-balon');
 const sec=b=>{const acik=b.getAttribute('aria-expanded')==='true';if(acik&&genis.matches)return;B.forEach(x=>x.setAttribute('aria-expanded',x===b&&!acik));if(acik)return;
  sg.dataset.e=b.dataset.e;const c=b.closest('.s-oge'),a=$('a',bl),k=$('.s-cvp a',c);$('h2',bl).textContent=$('span',b).textContent;$('p',bl).textContent=$('.s-cvp p',c).textContent;a.href=k.href;a.innerHTML=k.innerHTML;
  if(!sakin)bl.animate([{opacity:.2,transform:'translateY(14px) scale(.97)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})};
 B.forEach(b=>b.onclick=()=>sec(b));
 $('#kendi').addEventListener('submit',e=>{e.preventDefault();const g=$('#ksoru'),m=g.value.replace(/\s+/g,' ').trim();if(!m){g.focus();return}open(`https://wa.me/${e.target.dataset.wa}?text=${encodeURIComponent('Merhaba, bir sorum var: '+m)}`,'_blank','noopener')})}

/* sayfalar arasi gecis: deniz yukselir, gidilen sayfanin adini gosterir, yeni sayfada cekilir */
const kok=document.documentElement,RENK={'demlik-kahve':['#f6b41a','#2a1210','#ffe08a'],'erkin-bozdag-mimarlik':['#2c2520','#fff','#c98b5a'],'zihnimin-aynasi':['#23265c','#fff','#ffc72c'],'sicak-nokta':['#d63c14','#fff','#ffc233']},AD={'demlik-kahve':'Demlik Kahve','erkin-bozdag-mimarlik':'Erkin Bozdağ Mimarlık','zihnimin-aynasi':'Zihnimin Aynası','sicak-nokta':'Sıcak Nokta'};
$$('#menu nav a').forEach(a=>AD[a.pathname.split('/').pop().replace('.html','')]=a.textContent);
function dalga(ad,[z,y,on],cikis,bitti){
 $('#dalga')?.remove();const t=document.createElement('canvas');t.id='dalga';t.className=cikis?'':'kapat';t.setAttribute('aria-hidden','true');document.body.append(t);
 const o=Math.min(devicePixelRatio||1,1.5),W=t.width=innerWidth*o,H=t.height=innerHeight*o,c=t.getContext('2d'),g=Math.min(H*.05,W*.06),sure=(cikis?1020:780)*(genis.matches?1:.55),bas=performance.now();
 let p=Math.min(W*.115,150*o);const yazi=()=>c.font=`800 ${p}px "Bricolage Grotesque",sans-serif`;yazi();const en=c.measureText(ad).width;if(en>W*.86)p*=W*.86/en;
 const kenar=(k,f,ters)=>{for(let i=0;i<=40;i++){const x=W*(ters?40-i:i)/40;c.lineTo(x,k+g*Math.sin(x/W*7+f)+g*.4*Math.sin(x/W*15-f*1.4))}};
 const su=(ust,alt,f,r)=>{c.beginPath();c.moveTo(ust[1]?W:0,ust[0]);kenar(ust[0],f);kenar(alt,f+1,1);c.closePath();c.fillStyle=r;c.fill()};
 const kare=s=>{const q=sinir((s-bas)/sure),e=q<.5?4*q**3:1-(-2*q+2)**3/2,f=s/260,yer=H+2*g-(H+4*g)*e,uc=-3*g,son=H+3*g;c.clearRect(0,0,W,H);
  const on2=H+2*g-(H+4*g)*Math.min(1,e*1.14+.02*(q>0)),geri=H+2*g-(H+4*g)*Math.max(0,e*1.14-.14);
  if(cikis){su([uc],geri,f+.8,on);su([uc],yer,f,z)}else{su([on2],son,f+.8,on);su([yer],son,f,z)}
  c.save();c.clip();c.fillStyle=y;c.textAlign='center';c.textBaseline='middle';yazi();c.fillText(ad,W/2,H/2);c.restore();
  if(q<1)requestAnimationFrame(kare);else bitti(t)};
 requestAnimationFrame(kare)}
const RK=s=>RENK[s]||['#1437d7','#fff','#45c4ff'];
if(!sakin){
 let v=null;try{v=JSON.parse(sessionStorage.dalga||'null');sessionStorage.removeItem('dalga')}catch{}
 if(v&&kok.classList.contains('dalgali'))document.fonts.load('800 80px "Bricolage Grotesque"').catch(()=>{}).then(()=>{dalga(v.ad,RK(v.s),1,t=>t.remove());requestAnimationFrame(()=>requestAnimationFrame(()=>kok.classList.remove('dalgali')))});
 addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.origin!==location.origin||yolu(a)===yolu(location))return;
  const s=a.pathname.split('/').pop().replace('.html','')||'index',ad=AD[s];if(!ad)return;e.preventDefault();
  dalga(ad,RK(s),0,()=>{try{sessionStorage.dalga=JSON.stringify({s,ad,z:RK(s)[0],t:Date.now()})}catch{}git(a.href)})});
 addEventListener('pageshow',e=>{if(e.persisted){$('#dalga')?.remove();kok.classList.remove('dalgali')}});
}
