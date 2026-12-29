// Topic texts. Markup: ~code~, **bold**, "- " lists and "::block" ... "::" (see render() in app.js).
(function () {
  const R = String.raw;
  window.KONULAR = [
  { id: "surec", ad: "Süreç, thread ve Win32", kisa: "Süreç ve thread",
    sorular: [1, 2, 3, 4, 5],
    ozet: "Süreç, çalışan programdır. Thread, o programın içinde iş yapan işçidir.",
    bolumler: [
    { id: "nedir", baslik: "Süreç ile thread arasındaki fark", metin: R`
::benzet
Süreci bir **ev**, thread'leri evde yaşayan **kardeşler** gibi düşün. Mutfak, salon ve buzdolabı ortaktır. Ama herkesin kendi defteri vardır ve o deftere hangi işin neresinde kaldığını yazar.
::

Program diskte duran dosyadır. Çift tıkladığında işletim sistemi onu belleğe alır ve çalıştırır; artık adı **süreç** (process) olur. Her sürecin kendi numarası (PID) ve kendine ait bir bellek alanı vardır.

Süreç en az bir thread ile başlar. İçine yeni thread eklersen hepsi **aynı evde** çalışır.

::tablo
Ne | Thread'ler arasında
Kod, global değişkenler, heap | **Ortak**
Adres alanı, süreç kimliği (PID) | **Ortak**
Çağrı yığını (stack) | Her thread'in **kendi**
Program sayacı ve yazmaçlar | Her thread'in **kendi**
::

::tuzak
Soru bu tabloyu ters çevirip sorar. Aklında şu kalsın: **bellek ortak, stack ve yazmaçlar ayrı.**
::
` },
    { id: "baglam", baslik: "Context switch: işi bırakıp geri dönmek", metin: R`
Bir çekirdek aynı anda tek bir thread'i çalıştırır. İşletim sistemi sırayı başkasına verirken önce "nerede kalmıştık" bilgisini saklar. Buna **context switch** (bağlam değiştirme) denir.

::benzet
Kitap okurken telefon çaldı. Ayraç koydun, konuştun, sonra ayracı açıp aynı satırdan devam ettin. Ayraç burada **program sayacı** ve **yazmaçlardır**.
::

- **Program sayacı:** sıradaki komutun adresi.
- **Yazmaçlar (register):** işlemcinin elindeki ara değerler.

Sıra gidince bunlar kaydedilir, sıra gelince geri yüklenir. Program baştan başlamaz, numarası değişmez.
` },
    { id: "eszamanli", baslik: "Eşzamanlılık ile paralellik aynı şey değil", metin: R`
::tablo
Kavram | Ne oluyor | Kaç çekirdek gerekir
Eşzamanlılık (concurrency) | İşler **sırayla azar azar** ilerler, aynı anda sürüyormuş gibi görünür | Bir tane yeter
Paralellik (parallelism) | İşler **gerçekten aynı anda** yürür | En az iki
::

::serit
Tek çekirdek: sırayla ilerleyen iki iş
Çekirdek | t0:2:A işi | t1:2:B işi | t0:2:A işi | t1:2:B işi
::

::serit
İki çekirdek: gerçekten aynı anda
Çekirdek 1 | t0:4:A işi | bos:4:
Çekirdek 2 | t1:4:B işi | bos:4:
::

::benzet
Tek aşçı çorbayı karıştırıp sonra salatayı doğruyorsa bu eşzamanlılıktır. İki aşçı varsa paralelliktir.
::
` },
    { id: "win32", baslik: "Win32 fonksiyonları", metin: R`
**Süreçleri listelemek.** Önce o anki süreçlerin bir "fotoğrafı" çekilir, sonra liste satır satır gezilir.

::kod
HANDLE h = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
Process32FirstW(h, &pe);        // ilk kayıt
do {
    wprintf(L"%ls\n", pe.szExeFile);
} while (Process32NextW(h, &pe)); // sıradaki kayıt
CloseHandle(h);                 // işin bitti, tanıtıcıyı kapat
::

Adları görevini söylüyor: **First** ilk kaydı, **Next** sonrakini getirir.

**Thread'leri beklemek.** ~WaitForMultipleObjects(adet, dizi, hepsi_mi, süre)~

::tablo
Üçüncü değer | Ne zaman döner
~TRUE~ | **Hepsi** bitince
~FALSE~ | **Herhangi biri** bitince
::

~INFINITE~ "ne kadar sürerse sürsün bekle" demektir. Beklemek tanıtıcıyı kapatmaz; onu ayrıca ~CloseHandle~ yapar.
` } ],
    kart: ["Ortak: kod, global, heap, adres alanı. Ayrı: stack, program sayacı, yazmaçlar.", "Context switch: program sayacı ve yazmaçlar kaydedilir, geri yüklenir.", "Tek çekirdekte sırayla ilerleme = concurrency. Aynı anda = parallelism.", "`Process32First` ilk, `Process32Next` sonraki kayıt.", "`WaitForMultipleObjects(..., TRUE, INFINITE)`: hepsi bitene kadar bekle."] },

  { id: "ilp", ad: "Paralellik türleri ve ILP", kisa: "Paralellik ve ILP",
    sorular: [7, 8, 9, 10, 11],
    ozet: "İşi hızlandırmanın birden çok yolu var: veriyi bölmek, işi bölmek ya da tek çekirdeğin içinde komutları üst üste bindirmek.",
    bolumler: [
    { id: "verigorev", baslik: "Veri paralelliği ve görev paralelliği", metin: R`
Hocanın örneği: 300 sınav kâğıdı, her birinde 15 soru, 3 asistan var.

::tablo
Tür | Nasıl bölünür | Asistan örneği | OpenMP
**Veri** paralelliği | Herkes **aynı işi**, farklı veride yapar | Her biri 100 kâğıdın tamamını okur | ~parallel for~
**Görev** paralelliği | Herkes **farklı işi** yapar | Biri 1–5'i, biri 6–10'u, biri 11–15'i okur | ~sections~, ~task~
::

Kendine şunu sor: "Herkes aynı şeyi mi yapıyor?" Evetse veri, hayırsa görev paralelliğidir.
` },
    { id: "simd", baslik: "SIMD: tek komut, çok veri", metin: R`
SIMD'de **yeni thread açılmaz**. Tek bir thread, tek bir komutla yan yana duran birkaç sayıyı birden işler.

::benzet
Tek tek damga basmak yerine dört damgayı yan yana yapıştırıp bir kerede basmak gibi. Basan el hâlâ bir tane.
::

::kod
normal:  a0+b0   a1+b1   a2+b2   a3+b3     (4 ayrı komut)
SIMD:   [a0 a1 a2 a3] + [b0 b1 b2 b3]      (1 komut)
::

~#pragma omp simd~ derleyiciye "bu döngüyü böyle vektörleştirebilirsin" der. ~parallel for~ ise işi **thread'lere** böler. İkisi farklı katmandır.
` },
    { id: "pipeline", baslik: "Pipeline ve superscalar", metin: R`
Bir komut üç aşamadan geçer: **getir** (bellekten al), **çöz** (ne olduğunu anla), **yürüt** (yap).

::benzet
Çamaşır: yıka, kurut, katla. Birinci posta kuruturken ikinci postayı makineye atarsın. Kimse ilk postanın katlanmasını beklemez. **Pipeline** budur.
::

- **Pipeline:** farklı komutlar aynı anda **farklı aşamalardadır**.
- **Superscalar:** aynı anda **birden çok komut** başlar. İki çamaşır makinesi gibi.
- **Superpipeline:** aşamalar daha kısa parçalara bölünür. Defterde "pipeline + superscalar" diye geçiyor.

::sim pipeline
::
` },
    { id: "bagimli", baslik: "Komutlar ne zaman birlikte başlayabilir?", metin: R`
Kural tek: bir komut, **başkasının sonucunu kullanıyorsa** onu beklemek zorundadır.

::kod
R5 = R3 * R4;
R6 = R2 + R5;   // R5 hazır olmadan başlayamaz
::

Çözme yöntemi: her satırın sağ tarafına bak. Orada üstteki bir satırın ürettiği değişken varsa bağımlıdır. Yoksa serbesttir.

**ILP** (instruction level parallelism, komut düzeyinde paralellik) tam olarak bundan yararlanır. Tek çekirdek içinde bağımsız komutların yürütülmesi **zaman içinde örtüştürülür**. Yeni süreç, yeni thread ya da başka bilgisayar yoktur.

::tuzak
Defterdeki örnek: ~a=1; b=1; a++;~ üç işlemdir ama iki adımda biter. İlk ikisi birlikte, ~a++~ ise ~a=1~'den sonra yapılır.
::
` },
    { id: "engel", baslik: "Pipeline'ı ne yavaşlatır?", metin: R`
Defterdeki liste: döngüde ~if~, fonksiyon çağrısı, rastgele bellek erişimi, karmaşık döngü gövdesi, döngüden erken çıkış, G/Ç (ekrana yazma gibi).

İşlem maliyeti sırası: toplama, çıkarma, çarpma hızlı; bölme, mod, karekök orta; ~sin~ ve ~exp~ yavaş; G/Ç çok yavaş.
` } ],
    kart: ["Aynı iş, farklı veri = veri paralelliği. Farklı işler = görev paralelliği.", "SIMD: bir thread, bir komut, çok veri. Thread açmaz.", "Pipeline: getir, çöz, yürüt aşamaları üst üste biner.", "Superscalar: aynı çevrimde birden çok komut başlar.", "ILP'nin amacı bağımsız komutları zaman içinde örtüştürmek."] },

  { id: "temel", ad: "OpenMP'ye giriş: parallel ve for", kisa: "parallel ve for",
    sorular: [6, 12, 13, 16, 17, 39],
    ozet: "parallel işçileri toplar, for işi onlara bölüştürür. Biri eksikse ya işçi yoktur ya da herkes aynı işi yapar.",
    bolumler: [
    { id: "derle", baslik: "OpenMP nasıl açılır?", metin: R`
OpenMP, C koduna eklenen ~#pragma omp ...~ satırlarıdır. Derleyiciye "burayı paralel yap" dersin.

::kod
gcc -O2 -fopenmp toplam.c -o toplam
::

**~-fopenmp~** yazılmazsa GCC pragma satırlarını yok sayar, program tek thread ile çalışır. Visual Studio'da proje ayarlarından açılır: C/C++ → Dil → OpenMP desteği.
` },
    { id: "parallel", baslik: "parallel: takımı kur", metin: R`
Program **tek thread** ile başlar. ~parallel~ görünce bir takım kurulur ve bloktaki kodu **herkes baştan sona** çalıştırır. Blok bitince yeniden tek thread kalır. Buna **fork-join** denir.

::serit
#pragma omp parallel num_threads(3)
T0 | t0:2:main | t0:3:blok | t0:2:main
T1 | bos:2: | t1:3:blok | bos:2:
T2 | bos:2: | t2:3:blok | bos:2:
::

::tablo
Fonksiyon | Ne verir
~omp_get_thread_num()~ | **Benim numaram** (0'dan başlar)
~omp_get_num_threads()~ | Şu anki takımda **kaç kişiyiz**
::

::tuzak
~omp_get_num_threads()~ paralel bölgenin **dışında** her zaman 1 döner. Çünkü orada takım yoktur, tek thread vardır.
::
` },
    { id: "for", baslik: "for: işi bölüştür", metin: R`
~omp for~ yeni thread açmaz. **Var olan takıma** döngünün turlarını dağıtır. Her tur tam bir kez yapılır.

::benzet
Üç arkadaş 10 bulaşık yıkayacak. ~for~ varsa bulaşıklar paylaşılır, toplam 10 yıkama olur. ~for~ yoksa herkes 10 bulaşığın hepsini yıkar, toplam 30 olur.
::

::tablo
Yazılan | Sonuç (4 thread, 8 tur)
~parallel~ + ~for~ | Turlar bölünür: toplam **8**
Yalnız ~parallel~ | Herkes hepsini yapar: 4 × 8 = **32**
~parallel for~ | İkisinin birleşik yazımı: toplam **8**
::

**Sayma sorularında** her satır için sor: "Bu satır ~for~ içinde mi?" İçindeyse tur sayısı kadar, değilse thread sayısı kadar çalışır.
` },
    { id: "guvenli", baslik: "Bir döngü ne zaman güvenle bölünür?", metin: R`
Turlar **birbirinden bağımsız** olmalı. İki koşul yeter:

- Her tur **kendi hücresine** yazar (~dizi[i]~ gibi).
- Hiçbir tur **başka turun sonucunu** okumaz.

::kod
sinTable[n] = sin(...);      // güvenli: herkes kendi hücresine
a[i] = a[i-1] + 1;           // güvensiz: önceki turu bekler
::

Bunlar sağlanınca hangi turun önce bittiği önemli değildir. Sıra garanti edilmez, atamalar da kendiliğinden korunmaz; sadece korumaya gerek kalmaz.
` } ],
    kart: ["GCC'de OpenMP: `-fopenmp`.", "`parallel` takım kurar, blok herkes tarafından çalıştırılır.", "`for` turları mevcut takıma böler, thread açmaz.", "Paralel bölge dışında `omp_get_num_threads()` = 1.", "for içindeki satır tur sayısı kadar, dışındaki thread sayısı kadar çalışır."] },

  { id: "kapsam", ad: "Veri kapsamı: private ailesi", kisa: "private ailesi",
    sorular: [14, 15, 38],
    ozet: "Her değişken için tek soru var: bu herkesin mi, yoksa herkesin kendi kopyası mı?",
    bolumler: [
    { id: "ortak", baslik: "Varsayılan: ortak (shared)", metin: R`
Paralel bölgenin **dışında** tanımlanan değişken herkes için ortaktır. Bir tane kutu vardır, herkes aynı kutuya bakar.

::kod
int tid;                          // dışarıda: tek kutu
#pragma omp parallel num_threads(4)
{
    tid = omp_get_thread_num();   // dördü de aynı kutuya yazar
    printf("%d ", tid);           // başkasının numarası çıkabilir
}
::

T1 kutuya 1 yazar, tam yazdıracakken T3 kutuya 3 yazar. T1 ekrana 3 basar. Buna **veri yarışı** denir.

İki çözüm var: ~private(tid)~ yazmak ya da değişkeni **bloğun içinde** tanımlamak (~int tid = ...~). İçeride tanımlanan değişken zaten kişiye özeldir.
` },
    { id: "aile", baslik: "private, firstprivate, lastprivate", metin: R`
::benzet
Öğretmenin tahtasında 7 yazıyor. **private:** herkese boş kâğıt verilir. **firstprivate:** herkese üzerinde 7 yazan kâğıt verilir. **lastprivate:** ders sonunda son sorunun cevabı tahtaya geçirilir.
::

::tablo
Yazılan | Kopya neyle başlar? | Dışarı ne döner?
~private(x)~ | **Belirsiz** (çöp değer) | Hiçbir şey
~firstprivate(x)~ | **Dışarıdaki değerle** | Hiçbir şey
~lastprivate(x)~ | Belirsiz | **Son turun** değeri
~shared(x)~ | Kopya yok, tek kutu | Ne yazıldıysa o
~reduction(+:x)~ | 0 | Bütün kopyaların toplamı
::

İsmin başına bak: **first** girişte değer alır, **last** çıkışta değer verir.

::sim kapsam
::
` },
    { id: "last", baslik: "lastprivate: hangi tur son sayılır?", metin: R`
"Son", **döngü sırasındaki en büyük tur** demektir. En geç biten thread değildir.

~for (i = 0; i < 6; ++i)~ döngüsünde son tur her zaman ~i = 5~'tir. Turların hangi sırayla bittiği ya da ~schedule~ sonucu değiştirmez.

::tuzak
~i < 6~ görünce son değeri 6 sanma. ~i~ en fazla 5 olur.
::
` } ],
    kart: ["Dışarıda tanımlı = shared. Blok içinde tanımlı = kişiye özel.", "`private`: kopya, başlangıcı belirsiz.", "`firstprivate`: kopya, dışarıdaki değerle başlar.", "`lastprivate`: sıradaki son turun (en büyük i) değeri dışarı çıkar.", "Ortak `tid` yarış üretir; çözüm `private(tid)`."] },

  { id: "bolum", ad: "sections, single ve master", kisa: "sections, single",
    sorular: [18, 19, 20, 21],
    ozet: "Bazen iş bir döngü değildir. Ayrı ayrı işler için sections, bir kişinin yapacağı iş için single ya da master kullanılır.",
    bolumler: [
    { id: "sections", baslik: "sections: farklı işler, farklı kişiler", metin: R`
Her ~section~ bir iş paketidir ve **bir kez**, tek bir thread tarafından yapılır. Paketler aynı anda yürüyebilir.

::serit
Üç section, üç thread
T0 | t0:3:Work1 | bekle:3:bekler
T1 | t1:3:Work2 | t1:3:Work3
T2 | t2:2:Work4 | bekle:4:bekler
::

- **Aynı section içindeki** satırlar yukarıdan aşağıya sırayla çalışır.
- **Farklı section'lar** arasında hiçbir sıra garantisi yoktur.
- Sonda herkes birbirini bekler (~nowait~ yazılmadıysa).

::tuzak
"Hangi sıra garanti?" sorusunda **aynı süslü parantezin içinde** art arda duran iki işi ara.
::

~sections~ tek başına thread açmaz. Ya ~parallel~ içinde durur ya da ~parallel sections~ diye yazılır. Yalnız ~parallel~ içine iki çağrı yazarsan **her thread ikisini de** çalıştırır.
` },
    { id: "single", baslik: "single ve master", metin: R`
İkisi de "bunu bir kişi yapsın" der. Farkları iki tane:

::tablo
 | ~single~ | ~master~
Kim yapar? | **Herhangi biri** (ilk uygun olan) | Her zaman **thread 0**
Sonda beklenir mi? | **Evet** (gizli barrier) | **Hayır**
::

::serit
single: diğerleri blok sonunda bekler
T0 | bekle:3:bekler | t0:3:devam
T1 | t1:3:single | t1:3:devam
T2 | bekle:3:bekler | t2:3:devam
::

~single nowait~ yazarsan bekleme kalkar. Yeni OpenMP sürümlerinde ~master~ yerine ~masked~ önerilir; hocanın ~sum_thread1.c~ kodunda da bu ayrım var.

**Sayarken:** ~single~ içi 1 kez, ~master~ içi 1 kez, geri kalan her satır thread sayısı kadar.
` } ],
    kart: ["Her `section` bir kez, tek thread ile.", "Sıra yalnız aynı section'ın içinde garanti.", "`single`: herhangi biri + sonda bekleme var.", "`master`: thread 0 + bekleme yok.", "`single nowait`: bekleme kalkar."] },

  { id: "senkron", ad: "Senkronizasyon ve bellek modeli", kisa: "Senkronizasyon",
    sorular: [22, 23, 24, 28, 34, 41],
    ozet: "Ortak veriye aynı anda dokunulursa sonuç bozulur. Bu araçlar kimin ne zaman bekleyeceğini söyler.",
    bolumler: [
    { id: "yaris", baslik: "Sorun: race condition", metin: R`
~sayac++~ tek adım gibi görünür ama üç adımdır: **oku, bir artır, yaz**. İki thread araya girerse bir artış kaybolur.

Aşağıda adımları sen ilerlet. Önce T0'a, sonra T1'e okut ve sonucun 1 kaldığını gör.

::sim yaris
::
` },
    { id: "critical", baslik: "critical ve atomic: teker teker", metin: R`
::benzet
~critical~ tek kişilik tuvalettir: **herkes girer**, ama sırayla. ~single~ ise "içinizden biri gitsin" demektir. Bu ikisi karıştırılmasın.
::

::tablo
 | ~critical~ | ~atomic~
Neyi korur? | Koca bir blok | Tek bir basit güncelleme (~x++~, ~x += 5~)
Hız | Daha ağır | Daha hafif
Kaç thread çalıştırır? | Hepsi, sırayla | Hepsi, bölünmeden
::

4 thread ~critical { sayac++; }~ çalıştırırsa her biri bir kez girer, sonuç **4** olur.
` },
    { id: "barrier", baslik: "barrier: herkes gelmeden kimse geçmez", metin: R`
Kural: **bir thread başkasının ürettiği değeri okuyacaksa araya barrier gerekir.**

::serit
a'yı doldur, bekle, komşunun a'sını oku
T0 | t0:2:a[0] | bekle:2:barrier | t0:2:a[1] oku
T1 | t1:3:a[1] | bekle:1: | t1:2:a[2] oku
T2 | t2:4:a[2] | t2:2:a[3] oku
T3 | t3:1:a[3] | bekle:3:barrier | t3:2:a[0] oku
::

Barrier **yazma ile okuma arasına** konur. Okumadan sonra konursa iş işten geçmiştir.

Gizli barrier olan yerler: ~for~, ~sections~, ~single~ ve ~parallel~ bloklarının sonu. **~master~ sonunda yoktur**, o yüzden elle eklemek gerekir.
` },
    { id: "nowait", baslik: "nowait: beklemeden geç", metin: R`
~for nowait~, döngünün sonundaki gizli barrier'ı kaldırır. İşi biten thread hemen sonraki satıra geçer.

::serit
for nowait: erken bitiren baskaIs()'e geçer
T0 | t0:2:döngü | t0:2:baskaIs | bekle:2:bölge sonu
T1 | t1:4:döngü | t1:2:baskaIs
::

::tuzak
~nowait~ yalnız o döngünün sonunu etkiler. **Paralel bölgenin sonundaki** bekleme hiçbir zaman kalkmaz.
::
` },
    { id: "ordered", baslik: "ordered: sırayla teslim", metin: R`
Döngünün çoğu paralel çalışır ama içindeki küçük bir bölüm **tur sırasıyla** (0, 1, 2, ...) yapılır.

::benzet
Üç kişi paketleri aynı anda hazırlıyor, ama kargoya 1, 2, 3 sırasıyla veriyorlar.
::

İki yerde yazılır: döngünün pragmasında ~ordered~, sıralı olacak satırın üstünde ~#pragma omp ordered~. ~critical~ da teker teker sokar ama **kimin önce gireceğini** garanti etmez.
` },
    { id: "bellek", baslik: "Bellek modeli ve flush", metin: R`
::kitap
12. sunum (Memory Model) sende yok. Bu bölüm ders kitabının 2.3.3 ve 4.9.2 kısımlarından.
::

Her thread ortak bir değişkenin **geçici bir kopyasını** önbellekte tutabilir. Yani T0'ın yazdığı yeni değeri T1 hemen görmeyebilir. Buna **gevşek tutarlılık** (relaxed consistency) denir.

~#pragma omp flush(x)~, o thread'in gördüğü değeri ana bellekle eşitler.

::tuzak
~flush~ **kimseyi bekletmez**. Yalnızca "elimdeki değeri güncelle" der. Başka bir thread'in işini bitirmesini istiyorsan barrier gerekir.
::

Barrier'da, ~critical~ girişinde ve çıkışında flush kendiliğinden yapılır. Bu yüzden çoğu zaman elle yazmazsın.
` } ],
    kart: ["`sayac++` = oku, artır, yaz. Korumasızsa yarış.", "`critical`: herkes girer, teker teker. `atomic`: tek güncelleme.", "`barrier`: yazma ile okuma arasına konur.", "Gizli barrier: for, sections, single, parallel sonu. master'da yok.", "`nowait` yalnız o yapının beklemesini kaldırır.", "`ordered`: tur sırasıyla. `flush`: günceller ama bekletmez."] },

  { id: "task", ad: "Görevler: task, taskwait, depend", kisa: "task",
    sorular: [25, 26, 27],
    ozet: "Bir thread iş fişlerini yazar, boşta olan thread'ler fişleri alıp yapar.",
    bolumler: [
    { id: "nedir", baslik: "task nedir?", metin: R`
::benzet
Restoranda garson siparişleri fişe yazıp mutfağa asar. Hangi aşçı boşsa bir fiş alır. Garson ~single~, fişler ~task~, aşçılar thread'lerdir.
::

::kod
#pragma omp parallel          // aşçılar gelsin
#pragma omp single            // fişleri bir kişi yazsın
for (int i = 0; i <= N; ++i)
    #pragma omp task firstprivate(i)
    { values[i] = fib(i); }
::

~single~ olmazsa **her thread** bütün fişleri yazar ve iş birkaç kez yapılır.

::tablo
 | ~sections~ | ~task~
İş sayısı | Kodda **sabit** | Çalışırken **üretilir**
Uygun yer | Birkaç bağımsız fonksiyon | Özyineleme, ağaç, bağlı liste
Yük dengesi | Zayıf, erken biten bekler | İyi, erken biten yeni iş alır
::
` },
    { id: "first", baslik: "Neden firstprivate(i)?", metin: R`
Görev **yazıldığı anda çalışmayabilir**. O sırada döngü ilerler ve ~i~ değişir. ~firstprivate(i)~, fişin üstüne **o anki** ~i~ değerini yazar.

::benzet
Fişe "masadaki yemek" yazarsan aşçı baktığında masa değişmiş olabilir. "3 numaralı masa" yazarsan karışmaz.
::

Bu, görevlerin hangi sırayla biteceğini belirlemez. Yalnızca her görevin **doğru sayıyla** çalışmasını sağlar.
` },
    { id: "wait", baslik: "taskwait: çocuklarını bekle", metin: R`
Fibonacci'de iki alt sonuç toplanacak. Toplamadan önce ikisinin de bitmesi gerekir.

::serit
taskwait olmadan toplama erken yapılır
Üst iş | t0:1:fiş | t0:1:fiş | bekle:3:taskwait | t0:2:left+right
Alt 1 | bos:1: | t1:3:left = fib(n-1) | bos:3:
Alt 2 | bos:2: | t2:3:right = fib(n-2) | bos:2:
::

~taskwait~, bu işin **o ana kadar oluşturduğu alt görevler** bitene kadar bekler. ~shared(left)~ de gereklidir; yoksa sonuç görevin kendi kopyasında kalır.
` },
    { id: "depend", baslik: "depend: önce o, sonra bu", metin: R`
Görevlerin sırası normalde belli değildir. ~depend~ ile söylersin:

::tablo
Yazılan | Anlamı
~depend(out: a)~ | Ben ~a~'yı **üretiyorum**
~depend(in: a)~ | Bana ~a~ **lazım**, üreteni beklerim
~depend(inout: a)~ | Hem okur hem değiştiririm
::

::kod
#pragma omp task depend(out:x)            // x = 1
#pragma omp task depend(out:y)            // y = 2
#pragma omp task depend(in:x,y)           // z = x + y
::

İlk ikisi aynı anda yürüyebilir, üçüncü ikisini de bekler.

Kural: görev kodunun **sağ tarafında** ne okunuyorsa ~in~, **sol tarafında** ne yazılıyorsa ~out~.

::tuzak
Üreten görev kodda **önce** oluşturulmuş olmalı. ~depend~ geriye dönük çalışmaz. Çıkmış finalin 3. sorusu buna dayanıyor.
::
` } ],
    kart: ["`parallel` + `single` + `task`: biri üretir, herkes yapar.", "`firstprivate(i)`: görev, oluşturulduğu andaki i'yi saklar.", "`taskwait`: alt görevler bitene kadar bekle.", "`depend(out:a)` üretir, `depend(in:a)` bekler.", "sections sabit sayıda iş, task çalışırken üretilen iş."] },

  { id: "schedule", ad: "schedule: turları kim alır?", kisa: "schedule",
    sorular: [29, 30, 31, 32, 33, 35],
    ozet: "schedule, döngü turlarının thread'lere hangi parçalar hâlinde verileceğini belirler.",
    bolumler: [
    { id: "dene", baslik: "Önce dene", metin: R`
Aşağıda her kutu bir tur, her renk bir thread. Ayarları değiştir ve dağılımın nasıl değiştiğine bak.

::sim schedule
::
` },
    { id: "static", baslik: "static: baştan dağıt", metin: R`
::benzet
Kâğıt dağıtır gibi: ikişer ikişer sırayla verilir. T0'a iki, T1'e iki, T2'ye iki, sonra başa dön.
::

~schedule(static,2)~, 3 thread, 12 tur:

::tablo
Thread | Aldığı turlar
T0 | 0, 1 ve 6, 7
T1 | 2, 3 ve 8, 9
T2 | 4, 5 ve 10, 11
::

Kâğıtta çözerken: turları yan yana yaz, **parça boyutu kadar** grupla, grupların altına sırayla 0, 1, 2, 0, 1, 2 yaz.

Parça boyutu verilmezse turlar yaklaşık eşit birer büyük parçaya bölünür. Her şey baştan belli olduğu için çalışırken "yeni iş ver" masrafı yoktur. **Turlar eşit sürüyorsa** en iyisi budur.
` },
    { id: "dynamic", baslik: "dynamic: bitiren yenisini alır", metin: R`
~schedule(dynamic,k)~: thread ~k~ turluk bir parça alır, bitirince **sıradaki parçayı ister**. Kalan iş varsa verilir. Boyut yazılmazsa 1'dir.

**Turların süresi farklıysa** iyidir, çünkü kimse boş beklemez. Asal sayı taraması ve ~fib(i)~ buna örnektir. Bedeli, her seferinde iş isteme masrafıdır.

~dynamic,1~: her seferinde tam bir tur.
` },
    { id: "guided", baslik: "guided: büyükten küçüğe", metin: R`
~dynamic~ gibidir ama parçalar **kalan işe göre küçülür**. Önce büyük, sonra gitgide daha küçük.

~schedule(guided,4)~ içindeki 4 **alt sınırdır**: parçalar 4'ün altına inmez. Tek istisna **en son parçadır**; geriye 2 tur kaldıysa 2 olur.
` },
    { id: "ozet", baslik: "Hangisi, ne zaman?", metin: R`
::tablo
Sorudaki ipucu | Cevap
"Turlar eşit sürüyor", "masraf düşük olsun" | ~static~
"Süreler değişiyor", "boşa çıkan yeni iş alsın" | ~dynamic~
"Her seferinde tam bir tane" | ~dynamic,1~
"Parçalar gitgide küçülsün" | ~guided~
::

İki sayıyı karıştırma: ~num_threads(8)~ **kaç işçi**, ~schedule(static,10000)~ içindeki 10000 **bir parçada kaç tur** olduğudur.

Tur sayısı thread sayısından azsa bazı thread'ler boş kalır. Defterdeki örnek: 8 tur, ~dynamic,4~ → 2 parça → en çok 2 thread iş alır.
` } ],
    kart: ["`static,k`: k'lık parçalar T0, T1, T2, T0... diye baştan dağıtılır.", "`dynamic,k`: bitiren sıradaki k'lık parçayı alır.", "`guided,k`: parçalar küçülür, k alt sınırdır, son parça daha küçük olabilir.", "Eşit iş → static. Değişken iş → dynamic.", "`num_threads` işçi sayısı, chunk parça başına tur sayısı."] },

  { id: "reduction", ad: "reduction, bağımlılık, collapse ve simd", kisa: "reduction",
    sorular: [36, 37, 40, 42, 43, 44],
    ozet: "Toplama yapan döngüde herkes kendi ara toplamını tutar, sonunda ara toplamlar birleştirilir.",
    bolumler: [
    { id: "nasil", baslik: "reduction nasıl çalışır?", metin: R`
::benzet
Dört kişi bozuk para sayıyor. Tek kumbaraya aynı anda atmak yerine herkes kendi yığınını sayar. En sonda dört sayı toplanır.
::

::serit
1'den 10'a toplam, 4 thread
T0 | t0:3:1+2+3 = 6 | bekle:2:birleştir
T1 | t1:3:4+5+6 = 15 | bekle:2:birleştir
T2 | t2:3:7+8 = 15 | bekle:2:birleştir
T3 | t3:3:9+10 = 19 | bekle:2:birleştir
::

6 + 15 + 15 + 19 = **55**. ~printf~ döngünün dışında olduğu için paralel değildir, bir kez yazar.
` },
    { id: "isaret", baslik: "İşaret ve tür seçimi", metin: R`
Parantezin içindeki işaret, döngüde yapılan işlemle **aynı** olmalı.

::tablo
Döngüde | Yazılacak | Kopyaların başlangıcı
~sum += x~ | ~reduction(+:sum)~ | 0
~fac *= i~ | ~reduction(*:fac)~ | 1
::

**Taşma ayrı bir sorundur.** 1'den 100 milyona kadar toplam yaklaşık 5 × 10¹⁵ eder. ~int~ en fazla yaklaşık 2,1 milyar tutar, bu yüzden ~long long~ gerekir. ~reduction~ yarışı çözer, taşmayı çözmez.

::tuzak
~shared~ yarış bırakır. ~private~ sonucu dışarı çıkarmaz. ~lastprivate~ yalnız son turu alan thread'in ara toplamını verir. Toplam için doğru araç ~reduction~'dır.
::
` },
    { id: "bagimlilik", baslik: "Bu döngü bölünebilir mi?", metin: R`
Her tur için iki şey yaz: **nereye yazıyor, nereden okuyor?** Başka bir tur aynı yere dokunuyorsa tehlike vardır.

::tablo
Döngü | Durum | Neden
~A[i] = B[i-1] + B[i]~ | Güvenli | B yalnız okunuyor, herkes kendi A hücresine yazıyor
~A[i] = A[i-1] + 1~ | Bağımlı | Önceki turun yazdığını okuyor
~A[0] += B[i]~ | Yarış | Herkes aynı hücreye yazıyor
~A[i % 2] += i~ | Yarış | Yalnız iki hücre var, çakışırlar
~B[i-1] = B[i] + 2~ | Bağımlı | Okuduğu hücreyi sonraki tur değiştiriyor
::

**Okumak serbesttir.** Bir diziye kimse yazmıyorsa herkes istediği yerini okuyabilir.
` },
    { id: "collapse", baslik: "collapse: iç içe döngüleri birleştir", metin: R`
~collapse(2)~ üst üste iki döngüyü tek uzun döngü gibi sayar ve onu dağıtır. Tur sayısı **çarpılır**.

3 × 5 = 15 çift. Yalnız dış döngü dağıtılsaydı 3 iş olurdu ve 8 thread'in 5'i boş kalırdı.
` },
    { id: "simdfor", baslik: "parallel for simd: iki katman birden", metin: R`
Her kelimenin ayrı işi var:

::tablo
Kelime | Görevi
~parallel~ | Takımı kurar
~for~ | Turları thread'lere böler
~simd~ | Her thread'in payını **vektör komutlarıyla** işler
~reduction~ | Ara toplamları birleştirir
::

~simd~ GPU'ya göndermez, sıra garantisi vermez, thread sayısını değiştirmez.
` } ],
    kart: ["`reduction`: herkes kendi kopyasında çalışır, sonda birleşir.", "`+` kopyası 0, `*` kopyası 1 ile başlar.", "Taşma için `long long`, yarış için `reduction`.", "Güvenli döngü: herkes kendi hücresine yazar, başkasının yazdığını okumaz.", "`collapse(2)`: 3 × 5 = 15 tur.", "`simd`: thread'in payını vektörleştirir."] },

  { id: "gpu", ad: "GPU'ya iş göndermek: target ve teams", kisa: "target ve teams",
    sorular: [45, 46, 47, 53, 54, 60],
    ozet: "target işi GPU'ya gönderir ama kendisi bölmez. Bölmek için teams, distribute ve parallel for eklenir.",
    bolumler: [
    { id: "target", baslik: "host, device ve target", metin: R`
- **Host:** programın başladığı yer, yani CPU.
- **Device:** hızlandırıcı, çoğunlukla GPU. **Kendi belleği vardır.**
- **Offloading:** işi host'tan device'a göndermek.

::benzet
Ofistesin (host) ve işi başka şehirdeki fabrikaya (device) yolluyorsun. Malzemeyi kamyonla gönderir, ürünü kamyonla geri alırsın.
::

Slayttaki akış: program host'ta başlar, ~target~ satırına gelir, veri ve kod device'a gider, orada **yeni bir başlangıç thread'i** çalışır, bitince host devam eder.

::tuzak
Yalnız ~target~ yazarsan döngüyü device'ta **tek bir thread** baştan sona yapar. Slayttaki not: "Sequential execution of the loop on the device: not very useful!"
::
` },
    { id: "merdiven", baslik: "target → teams → distribute → parallel for", metin: R`
Her kelime bir basamak ekler. Düğmelere sırayla bas:

::sim teams
::

::tablo
Yazılan | Ne olur?
~target~ | Tek thread hepsini yapar
~target teams~ | Takımlar kurulur ama iş **bölünmez**, her takımın başı hepsini yapar
~target teams distribute~ | Turlar **takımlara** bölünür, her takımda tek thread çalışır
~target teams distribute parallel for~ | Takımın payı bir de **takım içindeki thread'lere** bölünür
::

Kısaca: **distribute takımlara, for thread'lere böler.** Bu tablo hocanın slaytıyla aynı. Slayttaki kod ~i < 8~, kutular ise "0 to 8" diyor; ~i < 8~ için doğrusu 0–7'dir.
` },
    { id: "kontrol", baslik: "Gerçekten GPU'da mı çalıştı?", metin: R`
::tablo
Fonksiyon | Ne söyler
~omp_get_num_devices()~ | OpenMP'nin **kullanabildiği** cihaz sayısı
~omp_is_initial_device()~ | Host'taysa **1**, device'taysa **0**
::

Kullanılabilir cihaz yoksa ~target~ bölgesi hata vermeden **host'ta** çalışabilir. Buna host fallback denir.

0 dönmesi "bilgisayarda ekran kartı yok" demek değildir. Kart vardır ama derleyici ya da sürücü desteklemiyordur.

::duzelt
Slayttaki ~omp_is_initial_device() ? "device" : "host"~ satırı ters yazılmış. Fonksiyon host'ta 1 döndürür, doğrusu ~? "host" : "device"~.
::
` },
    { id: "yavas", baslik: "GPU neden bazen daha yavaş?", metin: R`
Kamyon yolu sabit bir masraftır: veriyi götür, bölgeyi başlat, sonucu getir. Az iş için bu yol, kazançtan **uzun sürer**.

::benzet
Bir tane kalem almak için başka şehirdeki toptancıya gitmezsin. On bin kalem için gidersin.
::

GPU çok veri ve her veri için çok hesap olduğunda kazandırır.
` } ],
    kart: ["Yalnız `target`: device'ta tek thread, bölme yok.", "`teams`: her takım işin tamamını tekrarlar.", "`distribute`: takımlara böler. `parallel for`: takım içindeki thread'lere böler.", "`omp_is_initial_device()` = 1 → host.", "Cihaz sayısı 0 → `target` host'ta çalışabilir; GPU olmadığını kanıtlamaz.", "Küçük işte aktarma ve başlatma masrafı kazancı yer."] },

  { id: "map", ad: "map: veriyi taşımak", kisa: "map",
    sorular: [48, 49, 50, 51, 52, 58],
    ozet: "Device'ın belleği ayrı olduğu için hangi verinin gideceğini ve hangisinin döneceğini sen söylersin.",
    bolumler: [
    { id: "turler", baslik: "Dört map türü", metin: R`
Yön **device'a göre** okunur: ~to~ device'a gider, ~from~ device'tan gelir.

::tablo
Tür | Girişte kopyala | Çıkışta geri al | Ne zaman?
~to~ | Evet | Hayır | Yalnız okunacak girdi
~from~ | Hayır | Evet | Baştan yazılacak sonuç
~tofrom~ | Evet | Evet | Eski değeri kullanılıp güncellenecek veri
~alloc~ | Hayır | Hayır | Yalnız device'ta kullanılan geçici alan
::

::sim map
::
` },
    { id: "sec", baslik: "İki soruyla doğru türü bul", metin: R`
Her değişken için sor:

- **1. Device onun eski değerini okuyor mu?** Evetse ~to~ gerekir.
- **2. Host sonucu kullanacak mı?** Evetse ~from~ gerekir.

::tablo
Kod | Eski değer? | Sonuç lazım? | Tür
~C[i] = A[i] * B[i]~ içinde A ve B | Evet | Hayır | ~to~
Aynı satırda C | Hayır | Evet | ~from~
~y[i] += a * y[i]~ içinde y | Evet | Evet | ~tofrom~
~C[i][j] += ...~ içinde C | Evet | Evet | ~tofrom~
Geçici dizi | Hayır | Hayır | ~alloc~
::

::tuzak
**~=~ mi, ~+=~ mi?** ~+=~ önce eski değeri okur, bu yüzden başlangıç değeri de gitmelidir. ~C~ sıfırlanmış olsa bile o sıfırların device'a gitmesi gerekir.
::
` },
    { id: "aralik", baslik: "A[başlangıç : uzunluk]", metin: R`
İkinci sayı **bitiş değil, adettir**.

::kod
A[2:4]     → 2'den başla, 4 tane al → A[2] A[3] A[4] A[5]
A[0:N]     → dizinin tamamı
A[100:5]   → A[100] ... A[104]
::

~malloc~ ya da ~new~ ile ayrılan dizide derleyici uzunluğu bilmez; ~A[0:N]~ yazmak zorundasın. ~double sinTable[256]~ için tamamı ~[0:256]~'dır, ~[0:255]~ son elemanı dışarıda bırakır.

::duzelt
Slayttaki ~new int(N * sizeof(int))~ tek bir ~int~ ayırır. Dizi için doğrusu ~new int[N]~.
::
` },
    { id: "varsayilan", baslik: "map yazmazsan ne olur?", metin: R`
Slaytta OpenMP 4.5 için verilen kural:

- **Tek değişkenler** (~int~, ~double~) ~firstprivate~ sayılır: değeri gider, **geri dönmez**.
- **Sabit boyutlu diziler** ~tofrom~ gibi hem gider hem gelir.

Bu yüzden toplam gibi bir skaler sonucu geri almak için açıkça ~map(tofrom: toplam)~ yazılır. Bölge bitene kadar host bu veriye dokunmamalıdır.
` } ],
    kart: ["`to` gider, `from` döner, `tofrom` ikisi, `alloc` hiçbiri.", "Eski değer okunuyor mu → to. Host sonucu istiyor mu → from.", "`+=` varsa `tofrom`.", "`A[2:4]` = 2'den başla 4 eleman: 2, 3, 4, 5.", "map yazılmazsa skaler firstprivate olur, sonucu dönmez."] },

  { id: "uygulama", ad: "GPU uygulamaları", kisa: "GPU uygulamaları",
    sorular: [55, 56, 57, 59],
    ozet: "Skaler çarpım, dizi çarpımı, matris çarpımı ve π. Hepsinde aynı soru var: sonuç tek sayı mı, dizi mi?",
    bolumler: [
    { id: "dot", baslik: "Dizi çarpımı ile skaler çarpım", metin: R`
v1 = {1, 2, 3}, v2 = {4, 5, 6} olsun.

::tablo
 | Eleman eleman çarpım | Skaler çarpım (dot product)
Kod | ~vr[i] = v1[i] * v2[i]~ | ~result += v1[i] * v2[i]~
Sonuç | {4, 10, 18} (dizi) | 4 + 10 + 18 = **32** (tek sayı)
reduction | Gerekmez, herkes kendi hücresine yazar | **Gerekir**, herkes aynı sayıya ekler
map | ~from: vr~ | ~tofrom: result~
::

Hocanın ders 14 dosyalarındaki ~vector_multiply~ ve ~dot_product~ örnekleri bunlardır.
` },
    { id: "mapred", baslik: "map ile reduction aynı şey değil", metin: R`
::tablo
 | Görevi
~map(tofrom: sum)~ | Kamyon: sayıyı host ile device arasında **taşır**
~reduction(+: sum)~ | Kasiyer: thread'lerin ara toplamlarını **birleştirir**
::

Kamyon olması kasada kavga çıkmasını önlemez. İkisi de gerekir.

π programı da böyle bir toplamadır: her tur ince bir dikdörtgenin alanını hesaplar, hepsi ~sum~'da birleşir. ~x~ döngünün içinde tanımlandığı için zaten her thread'e özeldir.
` },
    { id: "matris", baslik: "Matris çarpımı ve collapse", metin: R`
::kod
for i
  for j
    for k
      C[i][j] += A[i][k] * B[k][j];
::

Yazılan hücre ~C[i][j]~. İçinde **k yok**. Yani bütün ~k~ turları **aynı hücreye** ekleme yapar.

::tablo
Yazılan | Ne dağıtılır? | Sonuç
~collapse(2)~ | (i, j) çiftleri | Güvenli: her hücre tek bir thread'in
~collapse(3)~ | (i, j, k) üçlüleri | **Yarış:** farklı k'lar aynı hücreye yazar
::

Kural: dağıttığın her döngü değişkeni, **yazdığın hücrenin adresinde** geçmeli. Geçmiyorsa ~reduction~ ya da ~atomic~ gerekir.

::kitap
Hocanın ~matrix_multiply.cpp~ dosyasında döngü sırası i, k, j ve ~collapse(2)~ ile (i, k) dağıtılıyor. Orada farklı k'lar aynı C satırına yazabildiği için o dosya yarış içerir. Sınavdaki i, j, k sırası doğru olandır.
::
` } ],
    kart: ["{1,2,3} · {4,5,6}: eleman eleman {4,10,18}, skaler çarpım 32.", "Sonuç tek sayıysa `reduction` şart, diziyse gerekmez.", "`map` taşır, `reduction` birleştirir.", "Matriste `collapse(3)` yarış yaratır: C[i][j] içinde k yok."] }
  ];
})();
