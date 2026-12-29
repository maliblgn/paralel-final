// Practice tab. IZLE.kod is the body of main and is compiled by kontrol/derle.py (cikti null = not deterministic).
// A step is [line of each thread, what each thread does, variables, explanation]; line null = the thread does not exist yet.
(function () {
  const R = String.raw, Y = null;
  window.IZLE = [
  { id: "tek", ad: "single ve critical", cikti: "13", n: 3, kod: R`int s = 0;
#pragma omp parallel num_threads(3)
{
    #pragma omp single
    s += 10;
    #pragma omp critical
    s += 1;
}
printf("%d", s);`, adim: [
    [[0, Y, Y], ["s'yi 0 yapar", "", ""], "s = 0", "Program tek thread ile başlar. T1 ve T2 henüz yok."],
    [[1, 1, 1], ["hazır", "hazır", "hazır"], "s = 0", "parallel takımı kurdu. Bloğu üçü de çalıştıracak."],
    [[3, 4, 3], ["bekler", "s += 10", "bekler"], "s = 10", "single: ilk gelen yapar, bu kez T1 geldi. Diğerleri single'ın sonundaki gizli barrier'da bekler."],
    [[6, 5, 5], ["s += 1", "kapıda", "kapıda"], "s = 11", "critical: hepsi yapacak ama teker teker. Önce T0 girdi."],
    [[7, 5, 6], ["bitti", "kapıda", "s += 1"], "s = 12", "T0 çıktı, T2 girdi."],
    [[7, 6, 7], ["bitti", "s += 1", "bitti"], "s = 13", "Son olarak T1 girdi."],
    [[8, Y, Y], ["yazdırır", "", ""], "s = 13", "Takım dağıldı. single 1 kez, critical 3 kez çalıştı: 10 + 3 = 13. Giriş sırası değişse de sonuç aynıdır."]] },

  { id: "say", ad: "for içi, for dışı", cikti: "3 6", n: 3, kod: R`int X = 0, Y = 0;
#pragma omp parallel num_threads(3)
{
    #pragma omp atomic
    X++;
    #pragma omp for
    for (int i = 0; i < 6; i++) {
        #pragma omp atomic
        Y++;
    }
}
printf("%d %d", X, Y);`, adim: [
    [[0, Y, Y], ["sıfırlar", "", ""], "X = 0, Y = 0", "Tek thread ile başladık."],
    [[4, 4, 4], ["X++", "X++", "X++"], "X = 3, Y = 0", "Bu satır for'un dışında. Üç thread de birer kez yapar: X = 3."],
    [[6, 6, 6], ["tur 0 ve 1", "tur 2 ve 3", "tur 4 ve 5"], "X = 3, Y = 0", "for 6 turu üçe böldü. Kimse başkasının turunu yapmaz."],
    [[8, 8, 8], ["tur 0", "tur 2", "tur 4"], "X = 3, Y = 3", "Herkes ilk turunu yaptı."],
    [[8, 8, 8], ["tur 1", "tur 3", "tur 5"], "X = 3, Y = 6", "İkinci turlar da bitti. Toplam 6 tur, Y = 6."],
    [[11, Y, Y], ["yazdırır", "", ""], "X = 3, Y = 6", "Kural: for dışındaki satır thread sayısı kadar, içindeki satır tur sayısı kadar çalışır."]] },

  { id: "yaris", ad: "Yarış: kayıp artış", cikti: null, sonuc: "1 ya da 2", n: 2, kod: R`int sayac = 0;
#pragma omp parallel num_threads(2)
{
    sayac++;
}
printf("%d", sayac);`, adim: [
    [[0, Y], ["sıfırlar", ""], "sayac = 0", "Koruma yok. sayac++ aslında üç adım: oku, artır, yaz."],
    [[3, 1], ["okudu: 0", "geliyor"], "sayac = 0", "T0 kutuya baktı, 0 gördü."],
    [[3, 3], ["elinde 0 → 1", "okudu: 0"], "sayac = 0", "T0 daha yazmadan T1 de baktı. O da 0 gördü. Sorun burada başladı."],
    [[3, 3], ["yazdı: 1", "elinde 0 → 1"], "sayac = 1", "T0 sonucu yazdı."],
    [[4, 3], ["bitti", "yazdı: 1"], "sayac = 1", "T1 de elindeki 1'i yazdı. T0'ın artışı kayboldu."],
    [[5, Y], ["yazdırır", ""], "sayac = 1", "Bu sırayla 1 çıktı. Başka bir çalıştırmada 2 çıkabilir. Üstüne atomic ya da critical yazarsan hep 2 olur."]] },

  { id: "bar", ad: "barrier ile komşudan oku", cikti: "10 20 0", n: 3, kod: R`int a[3], b[3];
#pragma omp parallel num_threads(3)
{
    int id = omp_get_thread_num();
    a[id] = id * 10;
    #pragma omp barrier
    b[id] = a[(id + 1) % 3];
}
printf("%d %d %d", b[0], b[1], b[2]);`, adim: [
    [[3, 3, 3], ["id = 0", "id = 1", "id = 2"], "a = ? ? ?", "id blok içinde tanımlı, herkesin kendi id'si var."],
    [[4, 4, 4], ["a[0] = 0", "hâlâ yazıyor", "a[2] = 20"], "a = 0 ? 20", "T1 biraz yavaş kaldı."],
    [[5, 4, 5], ["bekler", "a[1] = 10", "bekler"], "a = 0 10 20", "barrier olmasaydı T0, a[1]'i boşken okuyabilirdi."],
    [[6, 6, 6], ["a[1]'i okur", "a[2]'yi okur", "a[0]'ı okur"], "b = 10 20 0", "Hepsi geldi, kapı açıldı. Herkes komşusunu güvenle okur. T2 için (2 + 1) % 3 = 0."],
    [[8, Y, Y], ["yazdırır", "", ""], "b = 10 20 0", "barrier, yazma ile okuma arasına konur."]] },

  { id: "red", ad: "reduction ile toplam", cikti: "21", n: 3, kod: R`int t = 0;
#pragma omp parallel for num_threads(3) \
    reduction(+: t) schedule(static)
for (int i = 1; i <= 6; i++)
    t += i;
printf("%d", t);`, adim: [
    [[0, Y, Y], ["t = 0", "", ""], "t = 0", "Ortak t burada."],
    [[2, 2, 2], ["kendi t'si 0", "kendi t'si 0", "kendi t'si 0"], "t = 0", "reduction herkese ayrı bir t verdi. Toplama olduğu için 0'dan başlar."],
    [[4, 4, 4], ["+1 → 1", "+3 → 3", "+5 → 5"], "t = 0", "Herkes kendi kopyasına ekliyor. Ortak t'ye dokunan yok, yarış da yok."],
    [[4, 4, 4], ["+2 → 3", "+4 → 7", "+6 → 11"], "t = 0", "Paylar bitti."],
    [[3, 3, 3], ["3 verir", "7 verir", "11 verir"], "t = 21", "Sonda kopyalar birleştirilir: 0 + 3 + 7 + 11 = 21."],
    [[5, Y, Y], ["yazdırır", "", ""], "t = 21", "Sonuç her çalıştırmada 21."]] },

  { id: "sta", ad: "schedule(static, 2)", cikti: "0 0 1 1 0 0 1 1", n: 2, kod: R`int kim[8];
#pragma omp parallel for num_threads(2) \
    schedule(static, 2)
for (int i = 0; i < 8; i++)
    kim[i] = omp_get_thread_num();
for (int i = 0; i < 8; i++)
    printf("%d ", kim[i]);`, adim: [
    [[2, 2], ["hazır", "hazır"], "kim = . . . . . . . .", "Turlar ikişerlik paketlere ayrılır: [0 1] [2 3] [4 5] [6 7]."],
    [[4, 4], ["tur 0 ve 1", "tur 2 ve 3"], "kim = 0 0 1 1 . . . .", "Paketler sırayla verilir: birinci T0'a, ikinci T1'e."],
    [[4, 4], ["tur 4 ve 5", "tur 6 ve 7"], "kim = 0 0 1 1 0 0 1 1", "Başa dönülür: üçüncü paket yine T0'a, dördüncü T1'e."],
    [[6, Y], ["yazdırır", ""], "kim = 0 0 1 1 0 0 1 1", "static'te kimin hangi turu alacağı baştan bellidir. dynamic olsaydı bu dizi her seferinde değişebilirdi."]] },

  { id: "pri", ad: "firstprivate ve lastprivate", cikti: "8", n: 2, kod: R`int x = 5, son = 0;
#pragma omp parallel for num_threads(2) \
    firstprivate(x) lastprivate(son) schedule(static)
for (int i = 0; i < 4; i++)
    son = x + i;
printf("%d", son);`, adim: [
    [[0, Y], ["tanımlar", ""], "x = 5, son = 0", "Dışarıdaki değişkenler."],
    [[2, 2], ["x = 5, son = ?", "x = 5, son = ?"], "son = 0", "firstprivate(x): kopya 5 ile gelir. lastprivate(son): kopyanın başı belirsizdir."],
    [[4, 4], ["i = 0, son = 5", "i = 2, son = 7"], "son = 0", "Herkes kendi son'una yazıyor."],
    [[4, 4], ["i = 1, son = 6", "i = 3, son = 8"], "son = 0", "Döngü sırasındaki son tur i = 3. Onu T1 yaptı."],
    [[3, 3], ["6 atılır", "8 dışarı çıkar"], "son = 8", "Dışarı, en büyük turun değeri çıkar. T0 daha geç bitse bile değişmez."],
    [[5, Y], ["yazdırır", ""], "son = 8", "last, en son biten thread değil, en son tur demektir."]] },

  { id: "dep", ad: "task ve depend", cikti: "3", n: 3, kod: R`int x = 0, y = 0, z = 0;
#pragma omp parallel num_threads(3)
#pragma omp single
{
    #pragma omp task depend(out: x)
    x = 1;
    #pragma omp task depend(out: y)
    y = 2;
    #pragma omp task depend(in: x, y)
    z = x + y;
}
printf("%d", z);`, adim: [
    [[2, 2, 2], ["single onda", "bekler", "bekler"], "x = 0, y = 0, z = 0", "Fişleri T0 yazacak. Bekleyenler boş durmaz, görev gelince alır."],
    [[4, 2, 2], ["1. fişi yazdı", "bekler", "bekler"], "x = 0, y = 0, z = 0", "out: x, \"x'i ben üretiyorum\" demek."],
    [[6, 5, 2], ["2. fişi yazdı", "x = 1 yapıyor", "bekler"], "x = 0, y = 0, z = 0", "T1 birinci fişi kaptı."],
    [[8, 5, 7], ["3. fişi yazdı", "x = 1 bitti", "y = 2 yapıyor"], "x = 1, y = 0, z = 0", "Üçüncü fiş in: x, y diyor. y hazır olmadığı için kimse onu alamaz."],
    [[10, 10, 7], ["bekler", "bekler", "y = 2 bitti"], "x = 1, y = 2, z = 0", "İkisi de hazır. Üçüncü fişin önü açıldı."],
    [[10, 9, 10], ["bekler", "z = 1 + 2", "bekler"], "x = 1, y = 2, z = 3", "Boşta olan biri aldı, bu kez T1."],
    [[11, Y, Y], ["yazdırır", "", ""], "z = 3", "Fişleri kimin yaptığı değişebilir ama z her zaman 3 olur."]] },

  { id: "gpu", ad: "GPU: 2 takım, 2'şer thread", cikti: "10", n: 5, adlar: ["Host", "Takım 0, T0", "Takım 0, T1", "Takım 1, T0", "Takım 1, T1"], kisa: ["H", "0·0", "0·1", "1·0", "1·1"], kod: R`int A[4] = {1, 2, 3, 4}, t = 0;
#pragma omp target teams distribute parallel for \
    num_teams(2) thread_limit(2) \
    map(to: A) map(tofrom: t) reduction(+: t)
for (int i = 0; i < 4; i++)
    t += A[i];
printf("%d", t);`, adim: [
    [[0, Y, Y, Y, Y], ["tanımlar", "", "", "", ""], "t = 0", "Host, yani CPU başlar."],
    [[3, Y, Y, Y, Y], ["A ve t'yi yollar", "", "", "", ""], "t = 0", "target: iş device'a gidiyor. A yalnız gider, t gidip gelecek."],
    [[1, 2, 2, 2, 2], ["bekler", "hazır", "hazır", "hazır", "hazır"], "t = 0", "teams iki takım kurdu, parallel her takımda iki thread açtı."],
    [[1, 4, 4, 4, 4], ["bekler", "tur 0", "tur 1", "tur 2", "tur 3"], "t = 0", "distribute 0–1'i Takım 0'a, 2–3'ü Takım 1'e verdi. parallel for takım içinde böldü."],
    [[1, 5, 5, 5, 5], ["bekler", "1", "2", "3", "4"], "t = 0", "Herkes kendi kopyasına ekledi."],
    [[1, 3, 3, 3, 3], ["bekler", "1 verir", "2 verir", "3 verir", "4 verir"], "device'ta t = 10", "reduction kopyaları birleştirdi: 1 + 2 + 3 + 4."],
    [[6, Y, Y, Y, Y], ["yazdırır", "", "", "", ""], "t = 10", "tofrom sayesinde t host'a döndü. distribute olmasaydı her takım 4 turu da yapar, sonuç 20 çıkardı."]] }
  ];

  // [topic, front, back]
  window.KARTLAR = [
    ["Süreç", "Thread'ler arasında ne ortak, ne ayrı?", "Ortak: kod, global değişkenler, heap. Ayrı: stack, program sayacı, yazmaçlar."],
    ["Süreç", "Context switch'te ne saklanır?", "Program sayacı, yazmaçlar ve sürecin durumu. Hepsi PCB'de durur."],
    ["Süreç", "Süreç 5 durumu say.", "New, Ready, Running, Waiting (Blocked), Exit."],
    ["Süreç", "Beklediği olay gelen süreç nereye geçer?", "Ready'ye. Doğrudan Running olmaz."],
    ["Win32", "`WaitForMultipleObjects` içindeki `TRUE` ne demek?", "Hepsi bitene kadar bekle. `FALSE` olsa herhangi biri yeterdi."],
    ["Win32", "`Process32First` ve `Process32Next` farkı?", "First ilk kaydı, Next sıradaki kaydı getirir."],
    ["Mimari", "Flynn'in dört sınıfı?", "SISD, SIMD, MISD, MIMD. İlk harf komut, üçüncü harf veri. S tek, M çok."],
    ["Mimari", "UMA ile NUMA farkı?", "UMA'da belleğe erişim süresi herkes için aynı. NUMA'da yakın bellek hızlı, uzak bellek yavaş."],
    ["Mimari", "Eşzamanlılık ile paralellik farkı?", "Eşzamanlılıkta işler sırayla azar azar ilerler, tek çekirdek yeter. Paralellikte gerçekten aynı anda yürür."],
    ["ILP", "5 aşamalı pipeline, 1000 komut: kaç adım?", "5 + 1000 − 1 = 1004."],
    ["ILP", "Superscalar ne demek?", "Aynı anda birden çok komutun başlaması."],
    ["ILP", "SIMD yeni thread açar mı?", "Hayır. Tek thread, tek komutla birden çok veriyi işler."],
    ["Hızlanma", "Amdahl formülü?", "1 / ((1 − p) + p / N). İş sabit, süre kısalır."],
    ["Hızlanma", "Gustafson formülü?", "(1 − p) + p × N. Süre sabit, iş büyür."],
    ["OpenMP", "GCC'de OpenMP nasıl açılır?", "`-fopenmp` ile. Yazmazsan pragma'lar yok sayılır."],
    ["OpenMP", "Paralel bölge dışında `omp_get_num_threads()` kaç döner?", "1. Orada takım yoktur."],
    ["Kapsam", "`private(x)` kopyası neyle başlar?", "Belirsiz bir değerle. Dışarıdaki değeri istiyorsan `firstprivate`."],
    ["Kapsam", "`lastprivate` hangi değeri dışarı verir?", "Döngü sırasındaki son turunkini. En geç bitenin değil."],
    ["Bölümler", "`single` sonunda beklenir mi? `master` sonunda?", "single'da evet, gizli barrier var. master'da hayır."],
    ["Bölümler", "Hangi yapıların sonunda gizli barrier var?", "`for`, `sections`, `single` ve `parallel`. master'da yok."],
    ["Senkron", "`critical` ile `single` farkı?", "critical'ı herkes yapar, teker teker. single'ı yalnız bir kişi yapar."],
    ["Senkron", "`nowait` neyi kaldırır?", "Yalnız o yapının sonundaki beklemeyi. Paralel bölgenin sonundaki bekleme kalır."],
    ["Senkron", "`flush` kimseyi bekletir mi?", "Hayır. Yalnız thread'in gördüğü değeri bellekle eşitler."],
    ["Senkron", "Semaphore değeri −4 ise?", "Kritik bölge dolu, 4 thread kuyrukta bekliyor."],
    ["Senkron", "Deadlock'un dört koşulu?", "Mutual exclusion, hold and wait, no preemption, circular wait."],
    ["Task", "Görev üretirken neden `single` yazılır?", "Yazılmazsa her thread aynı görevleri üretir, iş birkaç kez yapılır."],
    ["Task", "`taskwait` neyi bekler?", "O ana kadar oluşturulmuş alt görevlerin bitmesini."],
    ["Task", "`z = x + y` görevinin depend'i?", "`depend(in: x, y)`. z'yi başka görev kullanacaksa bir de `depend(out: z)`."],
    ["Schedule", "Turlar eşit sürüyor. Hangi schedule?", "`static`. Dağıtım masrafı en azdır."],
    ["Schedule", "Turların süresi farklı. Hangi schedule?", "`dynamic`. Biten yeni parça alır, kimse boş beklemez."],
    ["Schedule", "`guided, 4` içindeki 4 nedir?", "Parçaların alt sınırı. Yalnız en son parça daha küçük olabilir."],
    ["Reduction", "`reduction(*: f)` kopyaları kaçtan başlar?", "1'den. Toplamada 0'dan başlar."],
    ["Reduction", "`collapse(2)` ile 3 × 5 döngüde kaç tur dağıtılır?", "15. İki döngü tek uzun döngü sayılır."],
    ["GPU", "Yalnız `target` yazarsan ne olur?", "Döngüyü device'ta tek bir thread baştan sona yapar."],
    ["GPU", "`distribute` ile `parallel for` neyi böler?", "distribute takımlara, parallel for takımın içindeki thread'lere böler."],
    ["GPU", "`omp_is_initial_device()` 1 dönerse?", "Kod host'ta, yani CPU'da çalışıyor."],
    ["Map", "`to`, `from`, `tofrom`, `alloc`?", "to gider, from döner, tofrom ikisi, alloc yalnız yer ayırır."],
    ["Map", "`A[2:4]` hangi elemanlar?", "2'den başla, 4 tane al: A[2], A[3], A[4], A[5]."],
    ["Map", "`y[i] += a * x[i]` içinde y'nin map türü?", "`tofrom`. Eski değer okunuyor, yenisi geri lazım."],
    ["GPU", "Matris çarpımında neden `collapse(3)` olmaz?", "`C[i][j]` içinde k yok. Farklı k turları aynı hücreye yazar, yarış çıkar."]
  ];

  // [left, right, [[statement, 0 = left / 1 = right], ...], one-line reminder]
  window.IKILI = [
    ["single", "master", [["İlk gelen thread yapar", 0], ["Her zaman thread 0 yapar", 1], ["Sonunda beklenir", 0], ["Sonunda beklenmez", 1]], "single: kim gelirse, sonunda bekle. master: thread 0, bekleme yok."],
    ["critical", "atomic", [["Koca bir bloğu korur", 0], ["Yalnız tek bir basit güncellemeyi korur", 1], ["İçine printf yazılabilir", 0], ["Daha hafiftir", 1]], "Tek satır sayac++ ise atomic, birkaç satırsa critical."],
    ["private", "firstprivate", [["Belirsiz değerle başlar", 0], ["Dışarıdaki değerle başlar", 1], ["Görevin o anki i'yi saklaması için yazılır", 1], ["Her turda baştan yazılan geçici değişkene yeter", 0]], "first, girişte değer alır demek."],
    ["parallel", "for", [["Thread takımını kurar", 0], ["Turları bölüştürür", 1], ["Bloğu herkes baştan sona çalıştırır", 0], ["Kendisi yeni thread açmaz", 1]], "parallel işçi çağırır, for işi böler."],
    ["static", "dynamic", [["Kim hangi turu alacak baştan belli", 0], ["Bitiren yeni parça ister", 1], ["Turlar eşit sürüyorsa iyi", 0], ["Süreler farklıysa iyi", 1]], "Eşit iş static, değişken iş dynamic."],
    ["sections", "task", [["İş sayısı kodda sabittir", 0], ["İşler çalışırken üretilir", 1], ["Bağlı liste ve özyinelemeye uygundur", 1], ["Birkaç bağımsız fonksiyona uygundur", 0]], "Kaç iş olduğunu baştan biliyorsan sections, bilmiyorsan task."],
    ["barrier", "flush", [["Herkes gelene kadar bekletir", 0], ["Kimseyi bekletmez", 1], ["Thread'in gördüğü değeri bellekle eşitler", 1], ["for döngüsünün sonunda kendiliğinden vardır", 0]], "barrier insanları, flush değerleri buluşturur."],
    ["distribute", "parallel for", [["Turları takımlara böler", 0], ["Takımın payını thread'lere böler", 1], ["Yazılmazsa her takım bütün döngüyü yapar", 0], ["Yazılmazsa her takımda tek thread çalışır", 1]], "Önce takımlara, sonra takım içindeki thread'lere."],
    ["map", "reduction", [["Veriyi host ile device arasında taşır", 0], ["Ara toplamları birleştirir", 1], ["to, from, tofrom türleri vardır", 0], ["Yanına + ya da * gibi işlem yazılır", 1]], "map kamyon, reduction kasiyer. Toplamada ikisi de gerekir."],
    ["to", "from", [["Host'tan device'a gider", 0], ["Device'tan host'a döner", 1], ["Yalnız okunan girdiye yazılır", 0], ["Baştan yazılan sonuca yazılır", 1]], "Yönü device'a göre oku."],
    ["Amdahl", "Gustafson", [["İş sabit, süre kısalır", 0], ["Süre sabit, iş büyür", 1], ["1 / ((1 − p) + p / N)", 0], ["(1 − p) + p × N", 1]], "p = 0,9 ve N = 10: Amdahl 5,26, Gustafson 9,1."],
    ["Deadlock", "Livelock", [["Kimse kıpırdamaz", 0], ["Herkes hareket eder ama iş ilerlemez", 1], ["Koridorda aynı yöne kaçan iki kişi gibi", 1], ["Dört koşulun birlikte olması gerekir", 0]], "dead: donmuş. live: canlı ama boşa çalışıyor."]
  ];
})();
