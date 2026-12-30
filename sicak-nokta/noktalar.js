// Bilgi buradan değişir. Kaynağı ve tarihi olmayan nokta EKLENMEZ (bkz. ../NOKTALAR.md).
// tur: corba (herkese ücretsiz) | lokanta (ucuz) | kayitli (belediyeye kayıtlı kişiye)
// bas: başlangıç saati, son: resmî bitiş saati (yoksa null), tahmin: bu saatten sonra "bitmiş olabilir" deriz
// yak: haritadaki yer yaklaşık (yol tarifi yine adrese gider)
const K={
 yb:'Yeni Bakış gazetesi, 28 Kasım 2026',yb5:'Yeni Bakış gazetesi, 5 ve 28 Kasım 2026',
 kl:'İzmir Büyükşehir Belediyesi, 20 Haziran 2026',dn:'izmir.bel.tr yemek desteği sayfası (tarihi yazmıyor), 30 Aralık 2026’da bakıldı'};
const corba=(id,ad,lat,lon,kaynak)=>({id,ad:ad+' Metro çıkışı',kisa:ad,tur:'corba',lat,lon,ilce:'Bornova',adres:ad+' Metro İstasyonu, Bornova, İzmir',bas:'07:00',son:null,tahmin:'09:00',ne:'Sıcak çorba, ekmek, su',kaynak,dagitan:'Bornova Belediyesi'});
const lokanta=(id,ad,ilce,lat,lon,adres,fiyat,yak)=>({id,ad:ad+' Kent Lokantası',kisa:ad,tur:'lokanta',lat,lon,ilce,adres,fiyat,yak,bas:'11:30',son:null,tahmin:'14:00',ne:'Dört çeşit yemek',kaynak:K.kl,dagitan:'İzmir Büyükşehir Belediyesi'});
const kayitli=(id,ad,ilce,lat,lon,adres,bas,son,yak)=>({id,ad:ad+' Dayanışma Noktası',kisa:ad,tur:'kayitli',lat,lon,ilce,adres,bas,son,yak,ne:'Sıcak yemek',kaynak:K.dn,dagitan:'İzmir Büyükşehir Belediyesi'});
window.NOKTALAR=[
 corba('bornova','Bornova',38.45841,27.21467,K.yb5),corba('evka3','Evka-3',38.46584,27.22848,K.yb5),corba('sanayi','Sanayi',38.4483,27.19046,K.yb),
 lokanta('kemeralti','Kemeraltı','Konak',38.41944,27.13352,'Konak Mah. 874 Sok. No:1 İç Kapı 11, Balıkçılar Çarşısı, Konak',50),
 lokanta('karabaglar','Karabağlar','Karabağlar',38.39905,27.12712,'Bahar Mah. 2904 Sok. Yelyaran No:3, Karabağlar',50),
 lokanta('cigli','Çiğli','Çiğli',38.48801,27.07561,'Maltepe Mah. Cemil Meriç Cad. No:9A, Çiğli',50),
 lokanta('menemen','Menemen','Menemen',38.61006,27.068,'Mermerli Mah. Mithatpaşa Cad. No:30A, Menemen',50),
 lokanta('aliaga','Aliağa','Aliağa',38.80255,26.97234,'Kültür Mah. Hükümet Cad. No:54C, Aliağa',50),
 lokanta('yamanlar','Yamanlar','Bayraklı',38.48139,27.13231,'Yamanlar Mah. 7334 Sok. No:6E, Bayraklı',25),
 lokanta('toros','Toros','Konak',38.41624,27.16592,'Levent Mah. Barbaros Hayrettin Paşa Cad. No:66/A, Konak',25,true),
 kayitli('nafizgurman','Nafiz Gürman','Bayraklı',38.47487,27.13448,'Kubilay Cad. No:61, Bayraklı','13:30','15:00'),
 kayitli('kadriye','1. Kadriye','Konak',38.40752,27.13624,'1. Kadriye Mah. 628 Sok. No:27, Konak','13:30','15:00'),
 kayitli('ulubatli','Ulubatlı','Konak',38.41007,27.17586,'Mehmet Akif Mah. 2739 Sok. No:36/A, Konak','10:30','12:00',true)];
window.ILCELER={Aliağa:[38.8026,26.9723],Balçova:[38.3851,27.0581],Bayraklı:[38.4648,27.1627],Bornova:[38.4637,27.2171],Buca:[38.3877,27.1617],Çiğli:[38.4915,27.0649],Gaziemir:[38.323,27.1295],Karabağlar:[38.3885,27.1337],Karşıyaka:[38.4596,27.1141],Konak:[38.4192,27.1284],Menemen:[38.6087,27.0642],Narlıdere:[38.3957,26.9961]};
window.SON_KONTROL='30 Aralık 2026';
