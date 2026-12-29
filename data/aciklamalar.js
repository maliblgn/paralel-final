// Per-question teaching notes. e: one line per option in docx order; b: simpler step-by-step text; s: topic section id.
(function () {
  const A = window.ACIKLAMA = {};
  const q = (n, s, e, b) => { A[n] = { s, e, b }; };

  q(1, "win32", [
    "~OpenProcess~ bilinen bir PID için tanıtıcı açar. Listede ilerlemez.",
    "~CloseHandle~ işin sonunda tanıtıcıyı kapatır. Kapatırsan listeyi de kaybedersin.",
    "Next, \"sonraki\" demektir. Her çağrıda listedeki sıradaki süreci ~pe~ içine yazar.",
    "First her çağrıda ilk kayda döner, yani hep aynı süreci görürsün.",
    "~GetProcessVersion~ bir sürecin sürüm numarasını verir. Listeyle ilgisi yoktur."],
    ["Elinde bir isim listesi var ve parmağın ilk isimde.", "Parmağı bir aşağı kaydırmak istiyorsun.", "İlk isim = First, bir sonraki isim = Next."]);
  q(2, "win32", [
    "Bu, üçüncü değer ~FALSE~ olsaydı doğru olurdu.",
    "Fonksiyon başlama anıyla ilgilenmez, bitişi bekler.",
    "~TRUE~ \"hepsini bekle\", ~INFINITE~ \"süre sınırı yok\" demektir. Döndüyse ikisi de bitmiştir.",
    "Beklemek kapatmaz. Kapatmak için ~CloseHandle~ çağrılır.",
    "Askıya alma ~SuspendThread~ ile olur."],
    ["Parantezi soldan sağa oku: 2 tane thread, listesi h, hepsi mi: TRUE, ne kadar: sonsuza kadar.", "Yani \"ikisi de bitene kadar burada dur\".", "Bir sonraki satıra geçtiysen ikisi de bitmiştir."]);
  q(3, "baglam", [
    "PID süreç yaşadığı sürece değişmez.",
    "Program sayacı nerede kaldığını, yazmaçlar eldeki ara değerleri tutar. Geri yüklenince aynı noktadan sürer.",
    "Hiçbir şey baştan başlamaz. Zaten amaç kaldığı yerden devam etmektir.",
    "Her sürecin adres alanı ayrı kalır, birleştirilmez.",
    "Dosya bir kez yüklenir. Baştan yüklemek işi sıfırlardı."],
    ["Kitaba ayraç koyup bıraktın.", "Dönünce ayracın olduğu sayfayı açtın.", "Ayraç = program sayacı ve yazmaçlar."]);
  q(4, "nedir", [
    "Tam tersi: program sayacı ayrı, kod ortaktır.",
    "Tam tersi: yığın ayrı, global değişkenler ortaktır.",
    "Tam tersi: yazmaçlar ayrı, heap ortaktır.",
    "Aynı evdeler (adres alanı ortak) ama her birinin kendi defteri var (yığın ayrı).",
    "Aynı süreçteki thread'lerin süreç kimliği aynıdır. Ayrı olan thread kimliğidir."],
    ["Ortak olanlar evin eşyası: kod, global değişkenler, heap.", "Kişisel olanlar cepteki eşya: yığın, program sayacı, yazmaçlar.", "Şıklarda ikisi de doğru tarafta olan tek satırı ara."]);
  q(5, "eszamanli", [
    "Tek donanım thread'i var. İki çekirdek yok.",
    "Tek kaynak üzerinde işleri dönüşümlü ilerletmek tam olarak eşzamanlılıktır.",
    "Bu superscalar'ın tanımıdır, işletim sistemiyle ilgisi yoktur.",
    "Offloading işi GPU gibi başka bir cihaza göndermektir.",
    "SIMD tek komutla çok veri işler. Burada iki ayrı iş var."],
    ["\"Tek donanım thread'i\" = tek aşçı.", "\"Sırayla ilerletiyor\" = biraz çorba, biraz salata.", "Aynı anda değil ama ikisi de ilerliyor: concurrency."]);
  q(6, "guvenli", [
    "Eleman yazıldıktan sonra beklenmez. Bekleme yalnız döngünün sonundadır.",
    "Sıra garanti değildir. Zaten sıraya ihtiyaç da yok.",
    "Tur n yalnız ~sinTable[n]~ hücresine yazar ve başka hücre okumaz. Kimse kimseye karışmaz.",
    "Atamalar kendiliğinden atomik olmaz. Çakışma olmadığı için gerek de yok.",
    "Dizi ortaktır, kopyalanmaz. Herkes aynı dizinin farklı hücresine yazar."],
    ["256 kutu var, her kutuya bir kişi yazacak.", "Kimse başkasının kutusuna yazmıyor, bakmıyor da.", "O hâlde istedikleri sırayla çalışabilirler."]);
  q(7, "simd", [
    "Ekran kartına göndermek için ~target~ gerekir.",
    "OpenMP döngüyü süreçlere değil, istenirse thread'lere böler. ~simd~ bunu da yapmaz.",
    "~simd~ tek başına thread oluşturmaz.",
    "Görev oluşturan yönerge ~task~'tır.",
    "SIMD = Single Instruction, Multiple Data. Tek thread, tek komutla birkaç elemanı birden işler."],
    ["Kısaltmayı aç: tek komut, çok veri.", "Kişi sayısı değişmiyor, sadece bir seferde yaptığı iş artıyor.", "Şıklarda \"bir thread içinde\" diyen tek seçenek bu."]);
  q(8, "verigorev", [
    "İlk iş görev değil: bütün piksellere aynı filtre uygulanıyor.",
    "Sıra ters. Önce veri, sonra görev olmalı.",
    "İkincisi veri değil: iki iş birbirinden farklı.",
    "Komut ve bit düzeyi işlemcinin içiyle ilgilidir.",
    "Aynı filtre + farklı piksel = veri. Farklı işler + farklı thread = görev."],
    ["1. örnek: herkes aynı işi mi yapıyor? Evet, aynı filtre. Veri.", "2. örnek: herkes aynı işi mi yapıyor? Hayır, iki ayrı iş. Görev.", "\"Sırasıyla\" dediği için: veri ve görev."]);
  q(9, "pipeline", [
    "Üç komut aynı anda üç farklı aşamada: yürüt, çöz, getir. Pipeline'ın tanımı bu.",
    "Görev zamanlama yazılımdaki işlerin sırasıdır, komut aşaması değil.",
    "Multiprogramming bellekte birden çok program tutmaktır.",
    "Offloading işi başka cihaza göndermektir.",
    "Context switch süreçler arasında geçiştir. Burada komutlar üst üste biniyor."],
    ["Çamaşırları düşün: biri katlanıyor, biri kuruyor, biri yıkanıyor.", "Üç posta, üç ayrı aşama, aynı an.", "İşlemcide bunun adı pipelining."]);
  q(10, "bagimli", [
    "III'ün ~y~'ye ihtiyacı var, ~y~ II'de üretiliyor.",
    "IV'ün ~z~'ye ihtiyacı var, ~z~ III'te üretiliyor.",
    "IV doğrudan III'ün sonucunu bekler.",
    "I yalnız a ve b'yi, II yalnız c ve d'yi kullanır. Dördü de hazır.",
    "III'ün ~x~'e ihtiyacı var, ~x~ I'de üretiliyor."],
    ["Her satırın sağına bak: I → a, b. II → c, d. III → x, y. IV → z, x.", "a, b, c, d baştan hazır. x, y, z ise üretilecek.", "Yalnız hazır şeyleri kullananlar I ve II."]);
  q(11, "bagimli", [
    "Bu ~map~ ile yapılan veri aktarımıdır.",
    "ILP tek çekirdek içinde bağımsız komutları üst üste bindirir.",
    "Bu barrier'ın işidir.",
    "Bu dağıtık hesaplamadır (cluster).",
    "Komut başına süreç açmak çok pahalı olurdu, böyle bir şey yapılmaz."],
    ["ILP = Instruction Level Parallelism = komut düzeyinde paralellik.", "Seçeneklerde \"komutların yürütülmesi\"nden söz edeni ara.", "\"Örtüştürmek\" = biri bitmeden diğerine başlamak."]);
  q(12, "derle", [
    "~-pthread~ POSIX thread desteğini açar, OpenMP pragma'larını değil.",
    "f-open-mp. GCC bu seçenekle pragma satırlarını işler ve kütüphaneyi bağlar.",
    "~-O3~ yalnız hız iyileştirme düzeyidir.",
    "~-Wall~ uyarıları açar.",
    "~-std=c11~ C dilinin sürümünü seçer."],
    ["Seçeneğin adında OpenMP geçiyor mu? Yalnız birinde geçiyor.", "~-fopenmp~ içinde open ve mp var.", "Bunu yazmazsan program çalışır ama tek thread ile."]);
  q(13, "parallel", [
    "~single~ olduğu için ikinci yazdırma dört kez değil bir kez olur.",
    "İlk çağrı paralel bölgenin dışında. Orada takım yok.",
    "0 ve 3 thread **numarası** olabilirdi. Bu fonksiyon numarayı değil sayıyı verir.",
    "İkinci çağrı 4 kişilik takımın içinde.",
    "Dışarıda takım 1 kişi, içeride 4 kişi. ~single~ sayesinde 4 bir kez yazılır."],
    ["İlk printf: pragma'dan önce. Tek kişi var → 1.", "İkinci printf: 4 kişilik takımın içinde → 4.", "~single~ = bir kişi yazar. Çıktı: 1 4."]);
  q(14, "aile", [
    "~private~ ayrı kopya verir ama başlangıcı belirsizdir, 7 olmaz.",
    "~reduction(+:x)~ kopyaları 0 ile başlatır.",
    "First = ilk değeriyle. Herkese üzerinde 7 yazan bir kopya verilir.",
    "~shared~ kopya oluşturmaz, herkes aynı ~x~'i değiştirir.",
    "~reduction(*:x)~ kopyaları 1 ile başlatır."],
    ["İki şart var: ayrı kopya olacak ve 7 ile başlayacak.", "~private~ birinci şartı sağlar, ikinciyi sağlamaz.", "~firstprivate~ ikisini de sağlar. Çıktı 7, 8, 9 olur (sırası değişebilir)."]);
  q(15, "ortak", [
    "Zaten ortak, sorun da bu.",
    "İki thread de aynı kutuyu bozabilir. Sorun azalır ama bitmez.",
    "Herkes yazdıktan sonra kutuda tek bir değer kalır ve hepsi aynı sayıyı basar.",
    "Atama korumasız kalıyor. Değer, yazdırmadan önce değişmiş olabilir.",
    "Herkesin kendi ~tid~ kutusu olur. Kimse başkasınınkini ezemez."],
    ["~tid~ dışarıda tanımlı: tek kutu, dört kişi.", "Ben 1 yazdım, sen üstüne 3 yazdın, ben bakınca 3 gördüm.", "Çözüm: herkese kendi kutusu → ~private(tid)~."]);
  q(16, "for", [
    "X, ~for~ dışında: 3 thread'in her biri bir kez. Y, ~for~ içinde: 10 tur paylaşılır.",
    "30 olması için ~omp for~ satırının olmaması gerekirdi.",
    "X'i herkes yazar, bir kişi değil. Y de paylaşılır.",
    "Y tur sayısı kadar yazılır, thread sayısı kadar değil.",
    "X için ~single~ yazılmamış, bu yüzden üç kez çıkar."],
    ["Satır satır sor: ~for~ içinde mi?", "X: hayır → 3 thread × 1 = 3.", "Y: evet → toplam 10 tur = 10."]);
  q(17, "for", [
    "Bu iç içe yeni bir takım açmaya çalışır. İşi paylaştırmaz, tekrarlatır.",
    "Takım zaten var, tek eksik işi bölmek. ~for~ tam bunu yapar.",
    "~flush~ bellek görünümünü eşitler, iş dağıtmaz.",
    "~barrier~ bekletir. Zaten altına döngü almaz.",
    "~taskwait~ alt görevleri bekler, burada görev yok."],
    ["\"Mevcut takım\" ifadesi: işçiler hazır.", "Hazır işçilere işi bölüştüren kelime: ~for~.", "~parallel~ yeniden yazılmaz, o zaten yukarıda var."]);
  q(18, "sections", [
    "Ayrı section'lar arasında sıra yoktur.",
    "Work4 ilk de bitebilir, garanti yok.",
    "Hangi section'ın önce başlayacağı belli değildir.",
    "Work3 ile Work4 farklı section'larda.",
    "İkisi aynı section'da art arda yazılmış. Tek thread yukarıdan aşağıya çalıştırır."],
    ["Süslü parantezleri kutu gibi gör: [1] [2, 3] [4].", "Kutular arasında sıra yok, kutunun içinde var.", "Aynı kutuda olan tek çift: Work2 ve Work3."]);
  q(19, "sections", [
    "Aynı section'da tek thread sırayla yapar, aynı anda olmaz.",
    "Her section bir kez çalışır ve ikisi farklı thread'lere düşebilir.",
    "Her thread iki fonksiyonu da çalıştırır, tek sefer olmaz.",
    "~master~ içinde thread 0 ikisini sırayla yapar.",
    "~single~ içinde tek thread ikisini sırayla yapar."],
    ["İki şart: her biri bir kez **ve** aynı anda olabilsin.", "single, master, tek section: bir kez ama sırayla.", "Çıplak ~parallel~: aynı anda ama birden çok kez. Geriye iki section kalır."]);
  q(20, "single", [
    "X bir kez, Y dört kez, Z bir kez: 1 + 4 + 1 = 6.",
    "12 için üç satırı da dört thread'in yazması gerekirdi.",
    "3, her satırın bir kez yazıldığını varsayar. Y herkes tarafından yazılır.",
    "Yalnız Y'yi saymış, X ve Z unutulmuş.",
    "8, X ya da Z'nin herkesçe yazıldığını varsayar."],
    ["X: ~single~ → 1.", "Y: hiçbir kısıt yok → 4 thread, 4 satır.", "Z: ~master~ → 1. Topla: 6."]);
  q(21, "single", [
    "~atomic~ yalnız tek bir güncellemeyi korur ve herkes çalıştırır.",
    "~critical~ bloğunu herkes sırayla çalıştırır, yani birden çok kez olur.",
    "~nowait~ beklemeyi kaldırır, oysa bekleme isteniyor.",
    "Herhangi bir thread, bir kez, sonunda gizli barrier. Üç şart da tamam.",
    "~master~ yalnız thread 0'dır ve sonunda bekleme yoktur."],
    ["Şartlar: herhangi biri + bir kez + sonda beklensin.", "~master~ ilk ve üçüncü şartta düşer.", "~single nowait~ üçüncüde düşer. Düz ~single~ kalır."]);
  q(22, "barrier", [
    "İkinci bir ~master~ kimseyi bekletmez.",
    "Boşluktan sonra gelen ~printf~ satırını tek thread'e bağlardı. Dört thread'in hepsi yazmazdı.",
    "~flush~ eldeki değeri günceller ama T0'ın yazmasını beklemez. T0 henüz yazmadıysa yine 0 görülür.",
    "~critical~ yazdırmayı teker teker yapar. T0'dan önce gelen yine 0 yazar.",
    "~master~ sonunda bekleme yoktur. ~barrier~ herkesi, T0 10 yazana kadar durdurur."],
    ["T0 kutuya 10 yazacak, ötekiler okuyacak.", "Ötekiler T0'dan hızlıysa 0 okur.", "\"T0 bitirene kadar durun\" diyen tek satır ~barrier~."]);
  q(23, "critical", [
    "Yalnız thread 0 ~master~'da olurdu.",
    "Tek thread ~single~'da olurdu.",
    "~sayac~ dışarıda tanımlı, yani ortak. Kopya yok.",
    "Dördü de girer ama teker teker. 0'dan dört artış: 4.",
    "~critical~ tam olarak aynı anda girmeyi engeller."],
    ["Tek kişilik kapı, dört kişi sırada.", "Herkes içeri girip düğmeye bir kez basıyor.", "Dört basış = 4."]);
  q(24, "barrier", [
    "~flush~ komşunun yazmasını beklemez.",
    "Q okumadan sonra. Yanlış değer çoktan okunmuş olur.",
    "Herkes önce kendi ~a~'sını yazar, P'de buluşur, sonra komşusununkini okur.",
    "Sorun ~b~'ye yazmak değil, ~a~'yı erken okumak.",
    "~a~ özel olursa kimse komşunun değerini göremez."],
    ["Üstte: ben ~a[id]~'yi yazıyorum.", "Altta: komşumun ~a~'sını okuyorum.", "Komşum yazmadan okumayayım diye ikisinin arasına (P) barrier koyarım."]);
  q(25, "depend", [
    "~private(a)~ belirsiz bir kopya verir, 8'i göremez.",
    "~firstprivate(a)~ görev oluşturulurkenki değeri kopyalar. O an ~a~ henüz 8 olmayabilir.",
    "Görev ~b~'yi üretiyor, ~b~'ye ihtiyacı yok.",
    "Ortak olması sırayı belirlemez, görev yine erken çalışabilir.",
    "İlk görev ~out:a~ ile \"a'yı ben üretiyorum\" diyor. ~in:a~ ise \"a bana lazım, bekliyorum\"."],
    ["İkinci göreve bak: ~b = a * 3~.", "Sağda ne okunuyor? ~a~. Demek ki içeri giren ~a~.", "İçeri giren = in → ~depend(in:a)~."]);
  q(26, "wait", [
    "~cancel for~ döngü iptal eder, burada döngü yok.",
    "~flush~ görevlerin bitmesini beklemez.",
    "~atomic read~ tek bir okumayı korur ama beklemez.",
    "Oluşturulan iki alt görev bitene kadar burada durur, sonra toplar.",
    "~taskyield~ \"istersen araya başka iş al\" der, bekleme garantisi vermez."],
    ["İki çırağa iş verdin: biri left'i, biri right'ı bulacak.", "Toplamak için ikisinin de dönmesi lazım.", "Görevleri bekle = task + wait."]);
  q(27, "first", [
    "Fişin üstüne o anki numara yazılır. Döngü ilerlese de görev kendi i'siyle çalışır.",
    "Kopyalanan ~i~. ~values~ ise ~shared~, tek dizi.",
    "Sıfırlama yok, tam tersine değer saklanıyor.",
    "Görev thread değildir. Var olan thread'ler görevleri paylaşır.",
    "Görevlerin bitiş sırası belli değildir."],
    ["Görev hemen değil, sonra çalışabilir.", "O zamana kadar ~i~ değişmiş olur.", "Bu yüzden o anki ~i~ fişe kopyalanır."]);
  q(28, "critical", [
    "~master~ thread 0 dışındakilerin artışını atlar. Ayrıca ~for~ içinde kullanılamaz.",
    "Tek bir ~x++~ işlemini bölünmez yapar.",
    "~single~, ~for~ içinde kullanılamaz ve artışları atlardı.",
    "~barrier~ bekletir, artışı korumaz. ~for~ içinde de yasaktır.",
    "~taskwait~ görevleri bekler, burada görev yok."],
    ["Soru cevabı söylüyor: \"atomik hâle getirmek\".", "Atomik = atomic.", "Tek satırlık artış için en hafif koruma budur."]);
  q(29, "static", [
    "4 ve 5 T2'nin, 6 ve 7 T0'ın.",
    "Bunlar T0'ın turları.",
    "Bu ~static,1~ olsaydı T1'in turları olurdu.",
    "İkişerli gruplar: [0 1] [2 3] [4 5] [6 7] [8 9] [10 11]. Sırayla T0, T1, T2, T0, T1, T2.",
    "Bu ~static,1~ olsaydı T2'nin turları olurdu."],
    ["Yaz: 0 1 | 2 3 | 4 5 | 6 7 | 8 9 | 10 11", "Altına yaz: T0 | T1 | T2 | T0 | T1 | T2", "T1'in altındakiler: 2, 3, 8, 9."]);
  q(30, "ozet", [
    "Tek tek iş istemek en çok masrafı çıkarır.",
    "~guided~ da çalışırken iş istetir.",
    "Dağıtım baştan yapılır, çalışırken kimse iş istemez. Süreler eşit olduğu için denge de iyidir.",
    "~dynamic~ çalışırken iş istetir.",
    "~guided~ çalışırken iş istetir."],
    ["İpucu 1: turlar eşit sürüyor.", "İpucu 2: önceden dağıtılsın, istek masrafı olmasın.", "Önceden dağıtan tek tür ~static~."]);
  q(31, "dynamic", [
    "Hiçbir çekirdeğe bağlı değildir ve boş beklemez.",
    "Küçülen parça ~guided~'da olur. Burada boyut sabit.",
    "Hepsini almaz, bir parça alır.",
    "Beklemesi gerekmez. ~dynamic~'in amacı beklemeyi önlemek.",
    "Bitiren sıradan bir parça daha alır, iş kalmayana kadar."],
    ["Bankada numara sırası gibi: işi biten gişe sıradakini çağırır.", "Bir seferde 10.000 tur alır.", "İş kaldıysa yine ister."]);
  q(32, "guided", [
    "Thread birden çok parça alabilir ve parçalar 4'ten büyük başlar.",
    "Kalan iş azaldıkça parça küçülür. 4 alt sınırdır, yalnız en son parça daha küçük kalabilir.",
    "Tam tersi: büyükten küçüğe gider.",
    "4 thread sayısı değil, parça boyutunun alt sınırıdır.",
    "Sabit boyut ~dynamic,4~'te olur."],
    ["Guided: önce büyük lokma, sonra küçülen lokmalar.", "4 = \"bundan küçük lokma verme\".", "Sona 2 tur kaldıysa mecburen 2 verilir."]);
  q(33, "dynamic", [
    "~auto~ kararı derleyiciye bırakır, \"tam bir\" garantisi yok.",
    "~static~ baştan dağıtır, boşa çıkan yeni iş alamaz.",
    "~guided,8~ en az 8'lik parçalar verir.",
    "Boşa çıkan yeni iş alır (~dynamic~), her seferinde bir tane (~1~).",
    "Birer birer dağıtır ama **baştan**. Boşa çıkana yeni iş vermez."],
    ["\"Boşa çıkan yeni iş alsın\" → ~dynamic~.", "\"Tam bir aday\" → ~1~.", "Birleştir: ~dynamic,1~. ~static,1~ tuzaktır."]);
  q(34, "ordered", [
    "~atomic~ sıra belirlemez ve fonksiyon çağrısını koruyamaz.",
    "Bu bölüm tur sırasıyla yapılır: önce i=0, sonra i=1...",
    "Teker teker sokar ama kimin önce gireceği belli olmaz.",
    "Yalnız thread 0 gönderirdi, dosyaların çoğu gitmezdi. ~for~ içinde de yasaktır.",
    "~for~ içinde barrier kullanılamaz, sıra da sağlamaz."],
    ["Üst satırda ipucu var: ~parallel for ordered~.", "\"İndis sırasına göre\" = ordered.", "~critical~ tek tek demektir, sırayla demek değildir."]);
  q(35, "ozet", [
    "Thread, çekirdek demek değildir. 10000 de toplam iş değil, bir parçadır.",
    "Döngünün adımını ~++i~ belirler.",
    "8 parça sayısı değildir. Toplam tur sayısı ~N~'dir.",
    "8 işçi istenir, iş 10.000 turluk paketlerle dağıtılır.",
    "Takım sayısı ~num_teams~ ile verilir."],
    ["~num_threads(8)~: thread sayısı 8.", "~static,10000~: ikinci sayı her zaman parça boyutu.", "İşçi sayısı + paket boyutu."]);
  q(36, "nasil", [
    "~printf~ döngünün parçası değil, hiçbir tura bağlı değil.",
    "Her thread kendi payını toplar, 55'i tek başına bulmaz.",
    "Ara toplamlar birleşip 55 olur. ~printf~ döngüden sonra, tek thread varken çalışır.",
    "Böyle bir dönüşüm yok.",
    "Turlar 4 thread'e bölünür."],
    ["~parallel for~ yalnız hemen altındaki döngüyü kapsar.", "Döngü bitti, takım dağıldı, tek thread kaldı.", "O tek thread ~printf~'i bir kez çalıştırır."]);
  q(37, "isaret", [
    "~lastprivate~ yalnız son turu yapan thread'in ara değerini verir.",
    "Taşma yok ama ~s += i~ yarış içinde kalır.",
    "~long long~ büyük sayıyı taşır, ~reduction~ yarışı önler.",
    "Yarış yok ama toplam yaklaşık 5 × 10¹⁵, ~int~'e sığmaz.",
    "Hem taşar hem de sonuç dışarı çıkmaz."],
    ["İki ayrı sorun var: sayı çok büyük, herkes aynı yere yazıyor.", "Büyük sayı → ~long long~.", "Aynı yere yazma → ~reduction(+:s)~. İkisi birlikte tek şıkta."]);
  q(38, "last", [
    "Son tur i = 5. 3 × 5 = 15 dışarı aktarılır.",
    "\"Son\" zamana göre değil döngü sırasına göredir.",
    "-1 ~private~ yazılsaydı kalırdı.",
    "18 için i = 6 gerekir ama i < 6.",
    "45 bütün değerlerin toplamıdır, burada toplama yok."],
    ["i hangi değerleri alır? 0, 1, 2, 3, 4, 5.", "Sıradaki son tur: 5.", "x = 3 × 5 = 15."]);
  q(39, "for", [
    "Bölüştüren satır gitti. 4 thread'in her biri 8 tur yapar: 4 × 8 = 32.",
    "4 + 8 diye toplanmaz, çarpılır.",
    "Thread sayısı tek başına çağrı sayısı değildir.",
    "8, ~omp for~ yerinde dursaydı doğru olurdu.",
    "2, ~omp for~ varken bir thread'e düşen paydı."],
    ["~parallel~ duruyor: 4 kişi var.", "~for~ yok: iş bölünmüyor, herkes hepsini yapıyor.", "4 kişi × 8 iş = 32."]);
  q(40, "collapse", [
    "5 yalnız iç döngünün tur sayısı.",
    "İki katı alınmaz. 2, birleştirilen döngü sayısıdır.",
    "3 satır × 5 sütun = 15 çift.",
    "Toplanmaz, çarpılır.",
    "3 yalnız dış döngünün tur sayısı."],
    ["3 satır, 5 sütunluk bir tablo çiz.", "Kaç hücre var? 15.", "~collapse(2)~ bu 15 hücreyi tek listeye dizer."]);
  q(41, "nowait", [
    "~baskaIs()~ herkes tarafından çağrılır.",
    "Paralel bölgenin sonundaki bekleme kaldırılamaz.",
    "Döngünün sonundaki gizli barrier kalktı. Bitiren hemen sonraki satıra geçer.",
    "Dağıtım aynı kalır, yalnız sondaki bekleme değişir.",
    "~bitir()~ paralel bölgeden sonra. Orada herkes beklenir."],
    ["no + wait = bekleme.", "Hangi bekleme? ~for~ döngüsünün sonundaki.", "Bitiren ~baskaIs()~'e geçer, ama ~}~ işaretinde yine herkes buluşur."]);
  q(42, "bagimlilik", [
    "~A[i-1]~ önceki turun yazdığı değerdir.",
    "Bütün turlar ~A[0]~'a yazar, yarış olur.",
    "Yalnız ~A[0]~ ve ~A[1]~ var, turlar çakışır.",
    "Tur i, ~B[i]~'yi okur. Tur i+1 ise aynı ~B[i]~'ye yazar.",
    "B yalnız okunuyor. Her tur kendi ~A[i]~ hücresine yazıyor."],
    ["Her şıkta sor: başkasının yazdığı yere dokunuyor muyum?", "A, B, C, D'de evet.", "E'de B'ye kimse yazmıyor, A'da herkes kendi hücresinde. Güvenli."]);
  q(43, "isaret", [
    "~shared~ yarış bırakır.",
    "İşaret toplama. Döngü ise çarpıyor.",
    "Yalnız son turu yapanın ara değeri çıkar, 120 olmaz.",
    "Döngüde ~*=~ var, kopyalar 1 ile başlar ve sonda çarpılır: 120.",
    "Sonuç dışarı çıkmaz, ~fac~ 1 kalır."],
    ["Döngüdeki işarete bak: ~*=~.", "Aynı işareti parantezin içine yaz: ~*~.", "~reduction(*:fac)~ → 2·3·4·5 = 120."]);
  q(44, "simdfor", [
    "Thread sayısını ~num_threads~ belirler.",
    "Sıra için ~ordered~ gerekir.",
    "GPU için ~target~ gerekir.",
    "~for~ turları thread'lere böler, ~simd~ her thread'in payını vektör komutlarıyla işletir.",
    "Birleştiren ~reduction~'dır."],
    ["Satırdaki her kelimenin ayrı işi var.", "~reduction~ birleştirir, ~for~ böler, ~simd~ vektörleştirir.", "Soru yalnız ~simd~'yi soruyor."]);
  q(45, "target", [
    "~target~ yalnız yeri değiştirir. İşi bölecek ~teams~, ~distribute~ ya da ~parallel for~ yazılmamış.",
    "Bölge bir yerde çalışır: ya cihazda ya host'ta.",
    "Takım için ~teams~, dağıtmak için ~distribute~ gerekir.",
    "Hiç takım açılmıyor.",
    "Tek thread çalışır, diğer çekirdekler boş durur."],
    ["Yalnız ~target~ = işi fabrikaya gönderdin.", "Ama \"işçilere bölüştür\" demedin.", "Fabrikada tek işçi hepsini yapar."]);
  q(46, "kontrol", [
    "1 bir cihaz numarası değil, \"evet\" cevabıdır.",
    "Takım sayısı hakkında bilgi vermez.",
    "Bayt sayısıyla ilgisi yok.",
    "GPU sayısını ~omp_get_num_devices()~ söylemeye çalışır.",
    "Soru \"başlangıç cihazında mıyım?\" Cevap 1, yani evet. Başlangıç cihazı host'tur."],
    ["Fonksiyonun adını çevir: başlangıç cihazında mıyım?", "1 = evet.", "Program CPU'da başladı → bölge host'ta çalıştı."]);
  q(47, "kontrol", [
    "Kart olabilir ama derleyici ya da sürücü desteklemiyordur.",
    "Kullanılabilir cihaz yoksa bölge host'ta yürütülebilir.",
    "Sıradan döngüler bundan etkilenmez.",
    "Derleme çoktan bitmiştir, bu bir çalışma anı değeridir.",
    "CPU thread'leri çalışmaya devam eder."],
    ["0 = OpenMP'nin kullanabildiği cihaz yok.", "Fabrika kapalıysa işi ofiste yaparsın.", "\"Kanıtlanır\", \"mutlaka\", \"bütün\" gibi kesin sözlere dikkat."]);
  q(48, "aralik", [
    "Bu 5 eleman. Uzunluk 4.",
    "2'den başla, 4 tane say: 2, 3, 4, 5.",
    "Bunlar başlangıç ve bitiş ya da ikişer atlama değildir.",
    "Bu ~A[0:4]~ olurdu.",
    "4'ü bitiş indisi sanmış. 4 adettir."],
    ["~[2:4]~ = [nereden : kaç tane].", "2'den başla: 2, 3, 4, 5.", "Saydım, dört tane oldu. Dur."]);
  q(49, "sec", [
    "A ve B gider, dönmez. C gitmez, döner. Fazladan hiçbir kopya yok.",
    "C'nin sonucu host'a dönmez.",
    "A ve B'nin değerleri cihaza hiç gitmez.",
    "Doğru çalışır ama A ve B boşuna döner, C boşuna gider.",
    "Yönler ters."],
    ["A ve B: okunuyor → ~to~.", "C: baştan yazılıyor (~=~), host istiyor → ~from~.", "\"Gereksiz aktarım olmasın\" dediği için ~tofrom~ elenir."]);
  q(50, "sec", [
    "~+=~ eski y'yi okur (gitmeli), sonuç da istenir (dönmeli).",
    "~from~ eski değeri götürmez, hesap çöp değerle başlar.",
    "~to~ sonucu geri getirmez.",
    "~alloc~ hiçbir şeyi taşımaz.",
    "~release~ veri kopyalamaz, yalnız eşlemeyi bırakır."],
    ["y eski değerini kullanıyor mu? Evet → to.", "Host yeni y'yi istiyor mu? Evet → from.", "to + from = ~tofrom~."]);
  q(51, "turler", [
    "~always,to~ her seferinde veri gönderir.",
    "Yer ayırır, ne gönderir ne getirir.",
    "İki yönde de kopyalar.",
    "Başlangıç verisini gönderir.",
    "Sonucu geri getirir."],
    ["Gitmesin, gelmesin.", "Yalnız cihazda yer açılsın.", "Yer ayır = allocate = ~alloc~."]);
  q(52, "aralik", [
    "~[0:255]~ 255 eleman demektir, son eleman dışarıda kalır.",
    "Sonuç host'a dönmez.",
    "Çalışır ama başlangıç değerlerini boşuna gönderir.",
    "Tablo baştan yazılıyor (~=~), host istiyor: ~from~. 256 elemanın hepsi: ~[0:256]~.",
    "Sonuç host'a dönmez."],
    ["Yön: yalnız sonuç lazım → ~from~. A ve D kaldı.", "Adet: 256 eleman → ~[0:256]~.", "İkinci sayı son indis değil, adet. Cevap D."]);
  q(53, "merdiven", [
    "Bütün takımlar çalışır, yalnız ilki değil.",
    "Böyle bir eşleştirme yoktur.",
    "~parallel~ yok, takım içindeki öteki thread'ler boş durur.",
    "Bölen kelime ~distribute~'tu, onu kaldırdık.",
    "Takımlar var ama bölüşme yok. Her takımın başı 0'dan N'e kadar hepsini yapar."],
    ["~teams~ = takımları kur.", "~distribute~ = işi takımlara böl. Bu silindi.", "Bölünmeyen işi her takım baştan sona tekrarlar."]);
  q(54, "merdiven", [
    "Takımlara böler ama takım içinde tek thread çalışır.",
    "Hiç bölmez, her takım tekrarlar.",
    "~distribute~ takımlara, ~parallel for~ takım içindeki thread'lere böler.",
    "Tek takım vardır, takımlara bölme yoktur.",
    "Hiçbir bölme yoktur."],
    ["\"Takımlar arasında\" → ~teams distribute~.", "\"Thread'leri arasında\" → ~parallel for~.", "İkisini birden içeren tek şık."]);
  q(55, "dot", [
    "Hepsi aynı ~result~'a ekler, ~reduction(+)~ gerekir. 4 + 10 + 18 = 32.",
    "18 yalnız son çarpımdır (3 × 6).",
    "Döngü topluyor, çarpmıyor. İşaret + olmalı.",
    "~private~ sonucu dışarı vermez.",
    "~lastprivate~ ara toplamları birleştirmez."],
    ["Çarp: 1·4 = 4, 2·5 = 10, 3·6 = 18.", "Topla: 4 + 10 + 18 = 32.", "Toplama var → ~reduction(+:result)~."]);
  q(56, "dot", [
    "Bu toplama sonucudur (1+4, 2+5, 3+6).",
    "32 skaler çarpımdır, tek sayıdır.",
    "Bu biriktirerek toplamadır (4, 14, 32).",
    "Her hücre kendi çarpımı: 1·4, 2·5, 3·6.",
    "Böyle bir işlem yok."],
    ["Satırda ~=~ ve ~*~ var, ~+=~ yok.", "Her hücreyi ayrı çarp: 4, 10, 18.", "Toplama yapma."]);
  q(57, "matris", [
    "k de dağıtılırsa aynı ~C[i][j]~'ye iki thread birden ekleme yapabilir.",
    "Bütün hücreler hesaplanır, sorun değerlerinin bozulmasıdır.",
    "~map(to:A,B)~ değişmedi, geri kopyalanmazlar.",
    "İndisler kendiliğinden değişmez.",
    "Üçüncü döngü çalışır, atlanmaz."],
    ["Yazılan hücre ~C[i][j]~. İçinde k var mı? Yok.", "k = 0 ile k = 1 aynı hücreye ekler.", "k'yı farklı thread'lere dağıtırsan aynı hücrede çakışırlar."]);
  q(58, "sec", [
    "Tam tersi: cihaza ilk değer gider.",
    "Kopya oluşturan ~private~ ailesidir.",
    "~+=~ başlangıçtaki sıfırı okur (to), sonuç host'ta kullanılır (from).",
    "~map~ koruma sağlamaz.",
    "İşi dağıtan ~distribute~'tur."],
    ["~+=~ eski değeri okur. Sıfır da bir değerdir, gitmeli.", "Sonuç host'ta lazım, dönmeli.", "Gider + döner = ~tofrom~."]);
  q(59, "mapred", [
    "Host'a dönüş bir kez, bölge bitince olur. Onu da ~map~ yapar.",
    "Göndermek ~map~'in işidir.",
    "~reduction~ paralel çalışmayı mümkün kılar, seriye çevirmez.",
    "~x~ döngünün içinde tanımlı, zaten herkese özel.",
    "~map~ taşır ama birleştirmez. Ara toplamları yarışsız birleştiren ~reduction~'dır."],
    ["~map~ = kamyon, taşır.", "~reduction~ = kasiyer, birleştirir.", "~sum += ...~ satırında herkes aynı sayıya eklediği için kasiyer şart."]);
  q(60, "yavas", [
    "Götür, başlat, getir masrafı küçük işte kazançtan büyüktür.",
    "GPU binlerce thread çalıştırabilir.",
    "~map~ paralelliği engellemez.",
    "~reduction~ çarpmak için değil, birleştirmek için gerekir.",
    "Sonuç bölge bitince bir kez döner."],
    ["Bir kalem için başka şehre gitmek.", "Yol, işin kendisinden uzun.", "Büyük işte yol masrafı önemsizleşir, GPU öne geçer."]);

  // Site-made variants, one per topic. Shown after the topic's last question.
  const T = window.IKIZ = {};
  const t = (k, s, soru, kod, o, a, e) => { T[k] = { n: "i-" + k, s: [["m", soru]].concat(kod ? [["k", kod]] : []), o, a, bolum: s, e }; };
  t("surec", "win32", "Üç thread'den **herhangi biri** bitince devam etmek istiyorsun. Boşluğa ne yazılır?", "WaitForMultipleObjects(3, h, _____, INFINITE);",
    ["TRUE", "FALSE", "0 thread", "INFINITE", "h[0]"], 1,
    ["TRUE hepsini bekler.", "FALSE herhangi biri bitince döner.", "Böyle bir yazım yok.", "O dördüncü değer, süre.", "Üçüncü değer bir tanıtıcı değildir."]);
  t("ilp", "bagimli", "Tüm girişler hazır. Hangi ikili ilk anda birlikte başlayabilir?", "I.   p = a * b;\nII.  r = p + c;\nIII. s = d - e;\nIV.  u = r + s;",
    ["I ve II", "II ve III", "I ve III", "III ve IV", "I ve IV"], 2,
    ["II, p'yi bekler.", "II, p'yi bekler.", "I a, b'yi; III d, e'yi kullanır. Hepsi hazır.", "IV, s'yi bekler.", "IV, r'yi bekler."]);
  t("temel", "for", "X ve Y toplam kaç kez yazdırılır?", "#pragma omp parallel num_threads(5)\n{\n    #pragma omp for\n    for (int i = 0; i < 12; ++i)\n        printf(\"Y\");\n    printf(\"X\");\n}",
    ["12 Y, 5 X", "60 Y, 5 X", "12 Y, 1 X", "60 Y, 1 X", "5 Y, 5 X"], 0,
    ["Y for içinde: 12 tur. X dışında: 5 thread.", "for olmasaydı 60 olurdu.", "X'i herkes yazar.", "İkisi de yanlış sayılmış.", "Y tur sayısı kadardır."]);
  t("kapsam", "last", "Döngü bitince ekrana ne yazılır?", "int x = 100;\n#pragma omp parallel for lastprivate(x)\nfor (int i = 0; i < 9; ++i)\n    x = i * 2;\nprintf(\"%d\", x);",
    ["100", "18", "16", "72", "Belirsiz"], 2,
    ["private olsaydı 100 kalırdı.", "i en fazla 8 olur, 9 değil.", "Son tur i = 8, 8 × 2 = 16.", "Bu toplamdır.", "Son tur sıraya göre bellidir."]);
  t("bolum", "single", "Kod toplam kaç satır yazdırır?", "#pragma omp parallel num_threads(6)\n{\n    puts(\"A\");\n    #pragma omp master\n    { puts(\"B\"); }\n    #pragma omp single\n    { puts(\"C\"); }\n    puts(\"D\");\n}",
    ["4", "8", "13", "14", "24"], 3,
    ["Hepsi bir kez sayılmış.", "Yalnız bir satır altı kez sayılmış.", "Bir eksik.", "A 6, B 1, C 1, D 6: 14.", "Hepsi altı kez sayılmış."]);
  t("senkron", "critical", "Program bitince sayac kaç olur?", "int sayac = 0;\n#pragma omp parallel num_threads(4)\n{\n    #pragma omp critical\n    { sayac += 2; }\n    #pragma omp barrier\n    #pragma omp single\n    { sayac += 10; }\n}",
    ["12", "18", "48", "10", "42"], 1,
    ["critical'ı bir kişi çalıştırmış gibi saymış.", "critical'a dördü de girer: 4 × 2 = 8. single bir kez: + 10 = 18.", "single herkesçe çalıştırılmaz.", "critical unutulmuş.", "critical bir kez, single dört kez sayılmış. Tam tersi."]);
  t("task", "depend", "Boşluğa ne yazılmalıdır?", "#pragma omp task depend(out:x)\n{ x = 5; }\n#pragma omp task depend(out:y)\n{ y = 7; }\n#pragma omp task _____\n{ z = x + y; }",
    ["depend(out:x,y)", "depend(in:z)", "depend(in:x,y) depend(out:z)", "firstprivate(x,y)", "shared(z)"], 2,
    ["Bu görev x ve y'yi üretmiyor, okuyor.", "z okunmuyor, yazılıyor.", "x ve y okunur (in), z yazılır (out).", "Değerler hazır olmadan kopyalanabilir.", "Sıra belirlemez."]);
  t("schedule", "static", "Dört thread ile T2 hangi turları alır?", "#pragma omp parallel for num_threads(4) schedule(static,3)\nfor (int i = 0; i < 20; ++i)\n    is(i);",
    ["6, 7, 8 ve 18, 19", "6, 7, 8", "2, 6, 10, 14, 18", "3, 4, 5 ve 15, 16, 17", "10, 11, 12, 13, 14"], 0,
    ["[0-2] [3-5] [6-8] [9-11] [12-14] [15-17] [18-19] → T0 T1 T2 T3 T0 T1 T2.", "İkinci sırayı unuttu: 18 ve 19 da T2'nin.", "Bu static,1 olurdu.", "Bunlar T1'in.", "Parça boyutu verilmeseydi böyle olurdu."]);
  t("reduction", "isaret", "Döngü bitince p kaç olur?", "int p = 2;\n#pragma omp parallel for reduction(*:p)\nfor (int i = 1; i <= 4; ++i)\n    p *= i;",
    ["24", "48", "2", "10", "Belirsiz"], 1,
    ["Başlangıçtaki 2 de çarpıma girer.", "1·2·3·4 = 24, baştaki 2 ile çarpılır: 48.", "Sonuç dışarı çıkar.", "Bu toplama olurdu.", "reduction yarışı önler."]);
  t("gpu", "merdiven", "3 takım kurulduğunu varsay. islem() toplam kaç kez çağrılır?", "#pragma omp target teams num_teams(3)\nfor (int i = 0; i < 10; ++i)\n    islem(i);",
    ["3", "10", "13", "30", "90"], 3,
    ["Takım sayısı.", "distribute olsaydı 10 olurdu.", "Toplanmaz.", "distribute yok: her takım 10 turun hepsini yapar, 3 × 10.", "Takım içinde tek thread çalışır."]);
  t("map", "sec", "x yalnız okunuyor, z baştan yazılıp host'ta kullanılıyor. Gereksiz aktarımı önleyen eşleme hangisidir?", "z[i] = a * x[i] + 1;",
    ["map(tofrom:x,z)", "map(from:x) map(to:z)", "map(to:x) map(tofrom:z)", "map(to:x) map(from:z)", "map(alloc:x) map(from:z)"], 3,
    ["İki gereksiz kopya.", "Yönler ters.", "z'nin eski değeri okunmuyor, gitmesine gerek yok.", "x gider, z döner.", "x'in değerleri cihaza gitmez."]);
  t("uygulama", "dot", "v1 = {2, 0, 3} ve v2 = {5, 9, 4}. Skaler çarpım nedir?", "result += v1[i] * v2[i];",
    ["{10, 0, 12}", "23", "12", "22", "0"], 3,
    ["Bu eleman eleman çarpım, dizidir.", "Bütün sayıların toplamı.", "Yalnız son çarpım.", "10 + 0 + 12 = 22.", "Toplanıyor, çarpılmıyor."]);
})();
