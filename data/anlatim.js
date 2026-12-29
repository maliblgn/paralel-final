// Lessons read from start to end. Same markup as konular.js. "::kod c" / "::kod cpp" marks a full program that kontrol/derle.py runs;
// an argument such as c:36 is the expected output, with _ for a space.
(function () {
  const R = String.raw;
  window.ANLATIM = [
  { id: "neden", ad: "Neden paralel?", ozet: "Büyük işi parçalara böl, parçaları aynı anda yap, daha erken bitir.", konu: "ilp",
    bolumler: [
    ["Paralellik nedir?", R`
::benzet
Tek başına 100 tabak yıkamak bir saat sürüyor. Dört kişi olursanız herkes 25 tabak yıkar. İş aynı iş, ama çok daha erken biter.
::

**Paralel programlama**, bir uygulamayı **alt işlere** bölüp bu işleri **ayrı hesaplama birimlerinde** (çekirdek, işlemci ya da başka bilgisayar) aynı anda çalıştırmaktır.

Her iş bölünmez. Pasta 40 dakikada pişiyorsa dört fırın onu 10 dakikada pişirmez. Bir adım öncekinin sonucunu bekliyorsa sırayla yapılır.`],
    ["Neden tek hızlı işlemci yetmiyor?", R`
**Moore Yasası:** bir çipteki transistör sayısı yaklaşık 18 ayda bir ikiye katlanır (bazı kaynaklar 2 yıl der). Eskiden bu, daha hızlı tek çekirdek demekti. Isınma yüzünden hız artışı durunca üreticiler **daha çok çekirdek** koymaya başladı. Çekirdekleri kullanmak da programcıya kaldı.

**HPC** (high performance computing, yüksek başarımlı hesaplama) çok büyük hesapları yüzlerce, binlerce çekirdeğe yaymaktır. Hava tahmini buna örnektir.`],
    ["İşlemci hızlı, RAM yavaş", R`
::benzet
Aşçı çok hızlı ama malzeme alt kattaki depoda. Her soğan için depoya inerse hızının anlamı kalmaz. Çözüm: sık kullanılanları tezgâha koymak.
::

CPU, veriyi RAM'den beklerken boş durur. Üç çare var:

- **Cache (önbellek):** işlemcinin yanındaki küçük ve hızlı bellek. Yani tezgâh.
- **Daha geniş yol (bandwidth):** bir seferde daha çok veri taşımak.
- **Veri yerelliği (data locality):** yan yana duran veriyi sırayla kullanmak. ~a[0], a[1], a[2]~ diye giden döngü hızlıdır, çünkü komşular tezgâha birlikte gelir.`],
    ["MPI ve OpenMP", R`
::tablo
 | OpenMP | MPI
Bellek | **Ortak**: herkes aynı belleği görür | **Dağıtık**: herkesin belleği ayrı
Haberleşme | Ortak değişkenle | **Mesaj göndererek** (message passing)
Nerede | Tek bilgisayarın çekirdekleri | Ağla bağlı birçok bilgisayar
::

OpenMP aynı masada oturup aynı kâğıda bakmaktır. MPI başka şehirlerdeki insanların mektuplaşmasıdır.`]],
    sor: [["Ortak bellek için hangisi, dağıtık bellek için hangisi kullanılır?", "Ortak bellek: OpenMP. Dağıtık bellek: MPI, yani mesaj gönderme."], ["Cache neden var?", "CPU hızlı, RAM yavaş olduğu için. Sık kullanılan veri işlemcinin yanında tutulur."]] },

  { id: "surec", ad: "Süreç (process)", ozet: "Program diskteki tariftir, süreç o tarifin pişirilmesidir.", konu: "surec",
    bolumler: [
    ["Program ve süreç", R`
Diskte duran ~oyun.exe~ bir **programdır**, kendi başına hiçbir şey yapmaz. Çift tıklayınca belleğe alınır ve çalışır. Çalışan bu hâline **süreç** denir. Aynı programı iki kez açarsan iki ayrı süreç olur.

Yeni süreç şu yüzden doğar: kullanıcı oturum açar, bir program başlatılır, işletim sistemi bir hizmet açar ya da çalışan bir süreç kendine **çocuk süreç** oluşturur. Çocuk, ebeveyninin kaynaklarının tamamını, bir kısmını ya da hiçbirini paylaşabilir. Ebeveyn ya onunla birlikte çalışır ya da bitmesini bekler.`],
    ["Sürecin beş durumu", R`
::benzet
Hastane: kapıdan girdin (**New**), bekleme salonundasın (**Ready**), doktorun odasındasın (**Running**), tahlil sonucu bekliyorsun (**Waiting**), taburcu oldun (**Exit**).
::

::kod
        admit           dispatch           release
  New ---------> Ready -----------> Running ---------> Exit
                  ^  <-----------     |
                  |     timeout       | event wait
                  |                   v
                  +-------------- Waiting
                    event occurs
::

- **admit:** sisteme kabul edildi.
- **dispatch:** CPU sırası geldi.
- **timeout:** süresi doldu, sıranın sonuna döndü.
- **event wait:** disk ya da klavye gibi bir şeyi beklemeye başladı.
- **event occurs:** beklediği geldi.
- **release:** işi bitti.

::tuzak
Tahlil sonucu gelince doğrudan doktora girmezsin, önce salona dönersin. **Waiting'den Running'e ok yoktur**, önce Ready olunur. Waiting yerine Blocked da yazılır, aynı şeydir. Bu çizim geçen yılın vizesinde soruldu.
::`],
    ["Süreç neden sona erer?", R`
::tablo
Neden | Ne demek
Normal completion | İşini bitirdi
Time limit exceeded | Kendisine tanınan **toplam süreyi** aştı
Time overrun | Bir olayı izin verilenden **uzun bekledi**
Memory unavailable | İstediği bellek yok
Bounds violation | İzinli bellek alanının **dışına** çıktı
Protection error | İzni olmayan kaynağa ya da veriye dokundu
I/O failure | Okuma ya da yazma başarısız oldu
Invalid instruction | Var olmayan bir komut çalıştırmak istedi
Privileged instruction | Yalnız çekirdeğin (kernel) kullanabildiği komutu denedi
Data misuse | Veriyi yanlış türde ya da biçimde kullandı
Operator or OS intervention | Kullanıcı ya da işletim sistemi durdurdu
Parent termination / request | Ebeveyni bitti ya da bitmesini istedi
::

::defter
Defterde time overrun için "CPU kullanım süresi" yazıyor. İşletim sistemleri kitabındaki tanım, bir olayı en uzun bekleme süresini aşmaktır.
::`],
    ["PCB ve context switch", R`
İşletim sistemi her süreç için bir kimlik kartı tutar: **PCB** (process control block). İçinde sürecin numarası, durumu, **program sayacı** (sıradaki komut), **yazmaçları** ve bellek bilgileri vardır.

CPU'yu başka bir sürece verirken eskisinin bilgileri kendi PCB'sine **kaydedilir**, yenisininki **yüklenir**. Buna **context switch** denir. Bu sırada faydalı iş yapılmaz; yani gereksiz geçiş zaman kaybıdır.`]],
    sor: [["Süresi dolan süreç hangi duruma geçer?", "Ready. Hâlâ çalışabilir, yalnız sırası bitti."], ["Disk okumasını bekleyen süreç hangi durumdadır?", "Waiting (Blocked). Okuma bitince Ready olur."], ["Context switch sırasında ne saklanır?", "Program sayacı, yazmaçlar ve sürecin durumu. Hepsi PCB'de tutulur."]] },

  { id: "thread", ad: "Thread", ozet: "Süreç evdir, thread o evde iş yapan kişidir.", konu: "surec",
    bolumler: [
    ["Ne ortak, ne ayrı?", R`
Bir süreç en az bir thread ile başlar, istersen yenilerini açarsın. Hepsi aynı evde yaşar.

- **Ortak:** kod, global değişkenler, heap, açık dosyalar.
- **Ayrı:** her thread'in kendi **stack**'i, **program sayacı** ve **yazmaçları**.

Stack, o thread'in "hangi fonksiyondayım, yerel değişkenlerim ne" defteridir. Her thread'in iki tane vardır: kendi kodu çalışırken **user stack**, işletim sisteminin kodu çalışırken **kernel stack**.`],
    ["Thread kullanmanın dört yararı", R`
::tablo
Yarar | Örnek
**Yanıt verebilirlik** (responsiveness) | Dosya inerken pencere donmaz
**Kaynak paylaşımı** (resource sharing) | Aynı bellek kullanılır, veri kopyalamak gerekmez
**Ekonomi** (economy) | Thread açmak ve geçiş yapmak, süreçten **ucuzdur**
**Ölçeklenebilirlik** (scalability) | Çok çekirdekte gerçekten aynı anda çalışır
::`],
    ["Birbirine karışan dört kelime", R`
::tablo
Kelime | Tek cümleyle
**Multiprogramming** | Bellekte aynı anda **birden çok program** bulunur, CPU aralarında geçer
**Multiprocessing** | Birden çok **fiziksel işlemci** vardır
**Multithreading** | **Bir süreç içinde** birden çok thread çalışır
**Hyperthreading** | Tek fiziksel çekirdek, işletim sistemine **iki mantıksal çekirdek** gibi görünür
::

Son heceye bak: program, processor, thread. Neyden "çok" olduğunu kelime kendisi söylüyor.`],
    ["Eşzamanlı mı, paralel mi?", R`
**Eşzamanlılık** (concurrency): bir aşçı çorbayı karıştırıp arada salata doğrar. İşler sırayla azar azar ilerler, tek çekirdek yeter.

**Paralellik** (parallelism): iki aşçı vardır, iki iş gerçekten aynı anda yürür. En az iki çekirdek gerekir.`]],
    sor: [["Stack thread'ler arasında ortak mı?", "Hayır. Heap ve global değişkenler ortaktır, stack her thread'in kendisinindir."], ["Hyperthreading fiziksel çekirdek sayısını artırır mı?", "Hayır. Bir çekirdeği iki mantıksal çekirdek gibi gösterir."]] },

  { id: "win", ad: "Win32 ve C++ thread", ozet: "Windows'a soru sormak, thread açmak ve bitmelerini beklemek için hazır fonksiyonlar.", konu: "surec",
    bolumler: [
    ["Windows'tan bilgi almak", R`
::tablo
Fonksiyon | Ne verir
~GetPhysicallyInstalledSystemMemory(&m)~ | Takılı RAM miktarı, **KB** olarak (~ULONGLONG~)
~GetTickCount()~ | Bilgisayar açılalı geçen süre, **milisaniye**
~GetLastError()~ | Son hatanın kodu
~GetWindowsDirectoryA(yol, boy)~ | Windows klasörü
~GetSystemDirectoryA(yol, boy)~ | System32 klasörü
~GetTempPathA(boy, yol)~ | Geçici dosya klasörü
~GetCurrentDirectoryA(boy, yol)~ | Programın o anki klasörü
::

::tuzak
Parametre sırası aynı değil: ilk ikisinde önce **yol**, son ikisinde önce **boy** yazılır.
::

Bu fonksiyonların kalıbı hep aynı: boş bir kutu (değişken ya da dizi) hazırlarsın, **adresini** verirsin, Windows içini doldurur.

::kod c
#include <windows.h>
#include <stdio.h>

int main(void) {
    ULONGLONG kb = 0;
    char yol[MAX_PATH];

    if (GetPhysicallyInstalledSystemMemory(&kb))
        printf("RAM: %llu GB\n", kb / 1024 / 1024);
    else
        printf("Hata kodu: %lu\n", GetLastError());

    GetWindowsDirectoryA(yol, MAX_PATH);
    printf("Windows: %s\n", yol);
    printf("Acik kalma: %lu saniye\n", GetTickCount() / 1000);
    return 0;
}
::`],
    ["Thread'leri beklemek", R`
Ana program biterse thread'ler de yarım kalır. Bu yüzden beklenir:

- ~WaitForSingleObject(h, INFINITE)~: **bir** thread'i bekler.
- ~WaitForMultipleObjects(n, dizi, TRUE, INFINITE)~: **hepsini** bekler. Üçüncü değer ~FALSE~ olursa herhangi biri bitince döner.`],
    ["C++ ile thread ve mutex", R`
~thread t1(yazdir, 1);~ yeni bir thread açar ve ona ~yazdir(1)~ işini verir. ~t1.join();~ onun bitmesini bekler.

::benzet
**Mutex** tek anahtarlı tuvalettir. Anahtarı alan girer (~lock~), çıkarken bırakır (~unlock~). Anahtarı cebinde unutursan herkes kapıda kalır.
::

~lock_guard~ bu unutkanlığa karşı vardır: tanımlandığı satırda kilitler, süslü parantez bitince **kendiliğinden** açar.

::kod cpp:2000
#include <iostream>
#include <thread>
#include <mutex>
using namespace std;

mutex m;
int sayac = 0;

void artir() {
    for (int i = 0; i < 1000; i++) {
        lock_guard<mutex> kilit(m);   // burada kilitler
        sayac++;
    }                                 // burada kendisi açar
}

int main() {
    thread t1(artir), t2(artir);
    t1.join();
    t2.join();
    cout << sayac;
}
::

Kilit olmasaydı sonuç 2000'den az çıkabilirdi. Nedeni 10. derste.`]],
    sor: [["join() ne yapar?", "O thread bitene kadar çağıran thread'i bekletir."], ["lock_guard'ın m.lock() / m.unlock() yazmaktan farkı ne?", "Kilidi blok sonunda kendisi açar, unutma tehlikesi kalmaz."]] },

  { id: "mimari", ad: "Mimariler ve Flynn", ozet: "Kaç komut akışı var, kaç veri akışı var ve bellek kimin?", konu: "ilp",
    bolumler: [
    ["Flynn'in dört kutusu", R`
İki soru sor: aynı anda kaç farklı **komut** yürüyor, kaç farklı **veri** işleniyor? **S** tek, **M** çok demektir. İlk harf komutu, üçüncü harf veriyi söyler.

::tablo
Sınıf | Komut | Veri | Mutfakta
**SISD** | Tek | Tek | Bir aşçı, bir soğan
**SIMD** | Tek | Çok | "Doğra!" denince herkes kendi soğanını doğrar
**MISD** | Çok | Tek | Aynı çorbaya biri tuz atar, biri tadına bakar
**MIMD** | Çok | Çok | Herkes kendi yemeğini yapar
::

Geçen yılın finalinde 20 puanlık soruydu. Açılımlarını da yaz: Single / Multiple Instruction, Single / Multiple Data.`],
    ["Dördünün kod karşılığı", R`
**SISD:** sıradan döngü, elemanlar tek tek işlenir.

::kod
for (i = 0; i < 4; i++)
    sonuc[i] = a[i] * 2;
::

**SIMD:** aynı çarpma, birkaç elemana birden.

::kod
#pragma omp simd
for (i = 0; i < 4; i++)
    sonuc[i] = a[i] * 2;
::

**MISD:** aynı ~x~ üzerinde iki farklı işlem.

::kod
#pragma omp parallel sections num_threads(2)
{
    #pragma omp section
    kare = x * x;
    #pragma omp section
    kup = x * x * x;
}
::

**MIMD:** farklı veriler, farklı işlemler.

::kod
#pragma omp parallel sections num_threads(2)
{
    #pragma omp section
    for (int i = 0; i < 3; i++) toplam += a[i];
    #pragma omp section
    for (int i = 0; i < 3; i++) carpim *= b[i];
}
::

::kitap
MISD örneği fikri göstermek içindir. Çok çekirdekli bilgisayarın donanımı MIMD'dir; gerçek MISD makine çok nadirdir.
::`],
    ["Bellek kimin?", R`
- **Ortak bellek (shared memory):** bütün işlemciler aynı belleği görür. Haberleşmek kolaydır, ama aynı yere aynı anda yazma tehlikesi vardır. OpenMP burada çalışır.
- **Dağıtık bellek (distributed memory):** her işlemcinin kendi belleği vardır, ağ üzerinden mesajlaşırlar. MPI burada çalışır.

Ortak bellek de ikiye ayrılır:

::tablo
 | Anlamı | Belleğe ulaşma süresi
**UMA** | Uniform Memory Access | Her işlemci için **aynı**
**NUMA** | Non-Uniform Memory Access | **Yakın bellek hızlı**, uzak bellek yavaş
::

NUMA'da herkes bütün kitapları okuyabilir, ama kendi odandaki rafa uzanmak yan odaya gitmekten kısadır.`],
    ["Veriyi mi böldün, işi mi?", R`
- **Veri paralelliği:** herkes **aynı işi** farklı veride yapar. 1000 elemanlı dizinin 0–499'unu biri, 500–999'unu öteki toplar.
- **Görev paralelliği:** herkes **farklı iş** yapar. Aynı dizinin toplamını biri, çarpımını öteki bulur.`]],
    sor: [["GPU hangi sınıfa örnek verilir?", "SIMD: aynı komut çok sayıda veriye uygulanır."], ["Çok çekirdekli CPU hangi sınıftır?", "MIMD: her çekirdek kendi komutunu kendi verisiyle yürütür."], ["NUMA'da bellek ortak mıdır?", "Evet. Ortaktır ama erişim süresi eşit değildir."]] },

  { id: "ilp", ad: "ILP: tek çekirdekte paralellik", ozet: "Tek çekirdek bile komutları üst üste bindirerek zaman kazanır.", konu: "ilp",
    bolumler: [
    ["Komut türleri", R`
**ILP** (instruction level parallelism), **tek bir CPU çekirdeğinde** art arda gelen komutların nasıl paralel yürütüldüğüdür. Yeni thread yoktur.

::tablo
Tür | Örnek
Bellek | ~MOV~
Aritmetik | ~ADD~, ~SUB~, ~MUL~, ~DIV~
Mantık | ~AND~, ~OR~, ~XOR~, ~NOT~
Dallanma (branch) | ~JZ~ (sıfırsa atla), ~JNZ~, ~JE~ (eşitse atla), ~JNE~
::`],
    ["Pipeline: çamaşır günü", R`
::benzet
Yıka, kurut, katla. İlk posta kurutucuya geçince makineye ikinci postayı atarsın. Kimse birinci postanın katlanmasını beklemez.
::

Komutlar da böyle akar: biri yürütülürken sonraki çözülür, ondan sonraki getirilir.

**Hesap:** 5 aşamalı pipeline'da 1000 komut kaç adımda biter? İlk komut 5 adım sürer, sonra her adımda bir komut biter: 5 + 999 = **1004**. Pipeline olmasaydı 5000 olurdu.

::kod
adım sayısı = aşama sayısı + komut sayısı - 1
::

::sim pipeline
::`],
    ["Superscalar, superpipeline, vektör", R`
::tablo
Ad | Çamaşırhanede | Teknik karşılığı
**Superscalar** | İki makine yan yana | Aynı anda **birden çok komut** başlar
**Superpipeline** | Yıkamayı ön yıkama, yıkama, durulama diye bölmek | Aşamalar daha **küçük parçalara** bölünür
**Vektör** | Tek seferde dört gömlek ütüleyen pres | Bir komut **çok veriyi** işler (SIMD)
::

::kod
Load a into R0                 pipeline: 2 adım
Load b into R1

Load a into R0  VE  Load b into R1     superscalar: 1 adım
::

::defter
Defterde superpipeline için "pipeline + superscalar" yazıyor. İkisini birleştiren tasarımın adı superpipelined superscalar'dır; superpipeline tek başına aşamaları inceltmektir.
::`],
    ["Ne zaman aynı anda olmaz?", R`
Bir komut diğerinin **sonucunu** kullanıyorsa bekler.

::kod
R5 = R3 * R4;
R6 = R2 + R5;     // R5 hazır değil, bekle
::

Benzer örnek: ~a = 1; b = 1; a++;~ Üç işlem var ama **iki adım** yeter. İlk ikisi birbirine bakmaz, birlikte yapılır. ~a++~ ise ~a = 1~'i bekler.`]],
    sor: [["5 aşamalı pipeline'da 10 komut kaç adım sürer?", "5 + 10 − 1 = 14 adım."], ["x = 2; y = 3; z = x + y; en az kaç adım?", "2 adım. x ve y birlikte, z onlardan sonra."]] },

  { id: "hiz", ad: "Amdahl ve Gustafson", ozet: "Kaç kat hızlanırım? Cevabı bölünemeyen kısım belirler.",
    bolumler: [
    ["Amdahl: aynı iş, daha kısa süre", R`
::benzet
Konsere dört arabayla gidiyorsunuz ama hepiniz tek gişeden geçeceksiniz. Araba sayısını artırsan da gişe kuyruğu kısalmaz.
::

Programın bölünemeyen kısmı o gişedir. **p** paralelleşen oran, **N** işlemci sayısı olsun:

::kod
Hızlanma = 1 / ( (1 - p) + p / N )
::

**Örnek:** programın %90'ı paralel, 10 işlemci var. p = 0,9 ve N = 10.

::kod
1 / (0.1 + 0.9 / 10) = 1 / 0.19 = 5.26
::

10 işlemci aldın, 10 kat değil **5,26 kat** hızlandın. Sonsuz işlemcin olsa bile p / N sıfıra iner ve sınır 1 / 0,1 = **10 kat** olur.`],
    ["Gustafson: aynı süre, daha büyük iş", R`
Gustafson soruyu değiştirir: "Aynı sürede ne kadar **büyük iş** yaparım?"

::kod
Hızlanma = (1 - p) + p * N
::

p = 0,9 ve N = 10 için: 0,1 + 9 = **9,1 kat**.

::tablo
 | Amdahl | Gustafson
Sabit olan | **İş** | **Süre**
Sorusu | Aynı işi ne kadar hızlı bitiririm? | Aynı sürede ne kadar çok iş yaparım?
p neyden ölçülür? | **Tek işlemcideki** çalışmadan | **Paralel** çalışmadan
::`],
    ["İkisi neden aynı sonuca çıkabilir?", R`
Aynı programı iki taraftan ölçelim. Tek işlemcide 100 saniye sürüyor.

::tablo
 | Tek işlemci | 10 işlemci
Seri kısım | 10 | 10
Paralel kısım | 90 | 9
Toplam | 100 | 19
Paralel oran (p) | 90/100 = 0,9 | 9/19
::

- **Amdahl**, p = 0,9: 1 / 0,19 = **5,26**
- **Gustafson**, p = 9/19: 10/19 + (9/19) × 10 = 100/19 = **5,26**

::tuzak
Aynı p sayısını iki formüle birden koyarsan farklı sonuç bulursun, çünkü p'nin tanımı farklıdır. Soruda "tek işlemcide %90'ı" diyorsa Amdahl, "paralel çalışırken sürenin %90'ı" diyorsa Gustafson.
::`]],
    sor: [["p = 0,5 ve N = sonsuz ise Amdahl sınırı kaçtır?", "1 / 0,5 = 2 kat. Yarısı bölünemiyorsa 2 kattan fazla hızlanamazsın."], ["p = 0,8 ve N = 4 için Amdahl?", "1 / (0,2 + 0,2) = 2,5 kat."], ["p = 0,8 ve N = 4 için Gustafson?", "0,2 + 0,8 × 4 = 3,4 kat."]] },

  { id: "omp", ad: "OpenMP'nin temeli", ozet: "parallel işçileri çağırır. Hangi değişkenin kime ait olduğunu sen söylersin.", konu: "temel",
    bolumler: [
    ["Üç parçadan oluşur", R`
::tablo
Parça | Örnek
**Derleyici direktifleri** | ~#pragma omp parallel~
**Fonksiyonlar** | ~omp_get_thread_num()~
**Ortam değişkenleri** | ~OMP_NUM_THREADS~, ~OMP_SCHEDULE~
::

Yazım kalıbı: ~#pragma omp <yapı> <ek> <ek>~. Örneğin ~#pragma omp parallel num_threads(4) private(x)~.

Derlemek için ~gcc -fopenmp 1.c -o 1~. Visual Studio'da: proje özellikleri → C/C++ → Dil → OpenMP desteği. Bu açılmazsa program çalışır ama tek thread ile.`],
    ["Fork-join: çoğal ve birleş", R`
::serit
#pragma omp parallel num_threads(4)
T0 | t0:2:main | t0:3:blok | t0:2:main
T1 | bos:2: | t1:3:blok | bos:2:
T2 | bos:2: | t2:3:blok | bos:2:
T3 | bos:2: | t3:3:blok | bos:2:
::

- **Fork:** tek thread birden çok thread açar.
- **Join:** hepsi bitince yeniden bire iner.

Başlatan thread'in numarası **0**'dır, adı **master**'dır.`],
    ["Kaç thread olsun?", R`
Üç yoldan söylenir. Üstteki alttakini ezer:

- **1.** Pragmada: ~num_threads(8)~
- **2.** Kodda: ~omp_set_num_threads(8);~
- **3.** Komut satırında: ~set OMP_NUM_THREADS=8~ (Windows cmd)`],
    ["parallel ile parallel for farkı", R`
100 turluk döngü ve 4 thread olsun:

- Yalnız ~parallel~: 4 thread de 100 turun **hepsini** yapar, toplam **400**.
- ~parallel for~: 100 tur **paylaşılır**, toplam **100**.

::benzet
"Herkes bulaşıkları yıkasın" dersen dört kişi aynı tabakları dört kez yıkar. ~for~ "bulaşıkları paylaşın" demektir.
::`],
    ["Değişken kimin?", R`
::tablo
Yazılan | Anlamı
~shared(x)~ | Ortada **tek kutu** var, herkes ona bakar
~private(x)~ | Herkese **boş** kopya. İçinde ne olduğu belli değil, blok bitince yok olur
~firstprivate(x)~ | Herkese **dolu** kopya, dışarıdaki değerle başlar
~lastprivate(x)~ | Kopya. **Son turun** değeri dışarı çıkar
::

Paralel bölgenin dışında tanımlanan değişken, bir şey yazmazsan **shared** olur. İçeride tanımlanan zaten kişiye özeldir.

::sim kapsam
::

::defter
Defterde "shared dersek ilk çalışan thread'in sonucu neyse bütün thread'ler aynı cevabı verir" yazıyor. Böyle bir garanti yok. Herkes aynı kutuya yazar, sen okuduğunda içinde en son kim yazdıysa onun değeri vardır. Sonuç her çalıştırmada değişebilir.
::`]],
    sor: [["num_threads(4) ve OMP_NUM_THREADS=8 birlikte varsa kaç thread açılır?", "4. Pragmadaki değer ortam değişkenini ezer."], ["private(x) ile x = 5 dışarıdan içeri taşınır mı?", "Hayır. Bunun için firstprivate(x) gerekir."]] },

  { id: "paylas", ad: "İşi paylaştırmak", ozet: "Döngüyü for ile, ayrı işleri sections ile, tek kişilik işi single ile dağıt.", konu: "bolum",
    bolumler: [
    ["sections: farklı işler", R`
Her ~section~ bir iş paketidir. **Bir kez** ve **tek thread** tarafından yapılır. Hepsi bitmeden kimse bloktan çıkmaz.

::kod
printf("Oku ");
#pragma omp parallel sections
{
    #pragma omp section
    printf("baban gibi ");
    #pragma omp section
    printf(", ");
}
printf("esek olma");
::

İki section arasında sıra yoktur. Virgül bazen önce, bazen sonra basılır ve cümlenin anlamı değişir. "Oku" her zaman başta, "esek olma" her zaman sondadır, çünkü ikisi paralel bölgenin dışında.`],
    ["single ve master", R`
::tablo
 | ~single~ | ~master~
Kim yapar? | **İlk gelen** | Her zaman **thread 0**
Sonunda beklenir mi? | **Evet** | **Hayır**
::

~single~'ın sonunda beklenmesin istersen ~nowait~ eklersin.`],
    ["schedule: turları nasıl dağıtayım?", R`
8 tur, 2 thread, ~schedule(static,2)~:

::tablo
Thread | Turlar
T0 | 0, 1 ve 4, 5
T1 | 2, 3 ve 6, 7
::

- **static:** baştan pay edilir, iskambil dağıtır gibi. Turlar eşit sürüyorsa iyidir.
- **dynamic:** bitiren gelip yenisini alır. Turların süresi farklıysa **yükü dengeler**.
- **guided:** dynamic gibidir ama önce büyük, sonra küçülen parçalar verir.

::sim schedule
::`],
    ["reduction: herkes kendi payını toplasın", R`
1'den 8'e kadar toplam, 4 thread:

::serit
Önce kendi toplamın, sonra birleştir
T0 | t0:3:1+2 = 3 | bekle:2:birleştir
T1 | t1:3:3+4 = 7 | bekle:2:birleştir
T2 | t2:3:5+6 = 11 | bekle:2:birleştir
T3 | t3:3:7+8 = 15 | bekle:2:birleştir
::

3 + 7 + 11 + 15 = **36**

::kod c:36
#include <stdio.h>
#include <omp.h>

int main(void) {
    int toplam = 0;

    #pragma omp parallel for num_threads(4) reduction(+: toplam)
    for (int i = 1; i <= 8; i++)
        toplam += i;

    printf("%d", toplam);
    return 0;
}
::

Her thread'e özel bir kopya verilir, sonunda kopyalar parantezdeki işlemle birleştirilir. İşlem ne ise onu yazarsın:

- ~reduction(*: carpim)~ çarpım
- ~reduction(max: enBuyuk)~ en büyük
- ~reduction(min: enKucuk)~ en küçük`]],
    sor: [["İki section'dan hangisi önce biter?", "Belli değil. Sıra yalnız aynı section'ın içindeki satırlarda garantidir."], ["8 tur, 2 thread, schedule(static,2): 5. tur kimde?", "T0'da. T0: 0, 1, 4, 5."], ["En büyük elemanı ararken ne yazılır?", "reduction(max: enBuyuk)"]] },

  { id: "senkron", ad: "Senkronizasyon", ozet: "Aynı şeye aynı anda dokunan thread'leri sıraya sokmak.", konu: "senkron",
    bolumler: [
    ["Sorun: yarış (race condition)", R`
::benzet
Ortak hesapta 100 lira var. İkiniz aynı anda bakıp 100 gördünüz. Sen 10 ekleyip 110 yazdın, kardeşin de 10 ekleyip 110 yazdı. 120 olmalıydı, 10 lira kayboldu.
::

~sayac++~ da böyledir: **oku, artır, yaz**. İki thread aynı anda okursa bir artış kaybolur.

::sim yaris
::`],
    ["critical ve atomic", R`
- **critical:** bir kod bloğuna **aynı anda tek kişi** girer. İçine birden çok satır, ~printf~ bile yazabilirsin.
- **atomic:** yalnız **tek bir basit güncellemeyi** korur (~sayac++~, ~x += 5~). Daha hızlıdır.

::kod
#pragma omp critical(kayit)
{
    sayac++;
    printf("Thread %d, sayac = %d\n", omp_get_thread_num(), sayac);
}
::

4 thread bunu çalıştırınca sayaç her zaman 1, 2, 3, 4 diye gider. Değişen, hangi thread'in kaçıncı girdiğidir.

Parantezdeki ad kapının adıdır. **Farklı adlı** critical'lara aynı anda girilebilir. Adsız olanların hepsi tek kapı sayılır.`],
    ["barrier: buluşma noktası", R`
::serit
Herkes hazır olmadan ikinci aşama başlamaz
T0 | t0:2:hazırım | bekle:2:bekler | t0:2:2. aşama
T1 | t1:4:hazırım | t1:2:2. aşama
T2 | t2:1:hazırım | bekle:3:bekler | t2:2:2. aşama
::

Ekranda önce bütün "hazırım" yazıları, sonra bütün "ikinci aşamaya geçtim" yazıları görünür. Her grubun kendi içindeki sıra ise değişebilir.`],
    ["Semaphore: izin sayacı", R`
::benzet
Otopark tabelası. İçeride boş yer sayısını gösterir. Araba girince 1 azalır, çıkınca 1 artar.
::

- **semWait:** değeri 1 azaltır. Sonuç eksiye düşerse kuyruğa girer.
- **semSignal:** değeri 1 artırır. Bekleyen varsa birini uyandırır.

::tablo
Değer | Kritik bölge | Kuyruk
**> 0** | O kadar boş yer var | Boş
**= 0** | Dolu | Boş
**< 0** | Dolu | Eksinin yanındaki sayı kadar bekleyen var
::

Başlangıcı 1 olan semaphore içeri tek kişi alır, mutex gibi davranır. Bu soru geçen yıl hem vizede hem finalde çıktı.`],
    ["Peterson algoritması", R`
İki süreç, hazır kilit kullanmadan kritik bölgeyi nasıl paylaşır? Kibar iki insan gibi: "Girmek istiyorum ama önce sen buyur."

::kod
istek[ben] = true;              // girmek istiyorum
sira = diger;                   // ama önce sen buyur
while (istek[diger] && sira == diger)
    ;                           // o da istiyorsa bekle
/* kritik bölge */
istek[ben] = false;             // çıktım
::

İkisi de isterse ~sira~ değişkenine **son yazan** bekler. Böylece ikisi birden giremez ve ikisi birden kapıda kalmaz.

::kitap
Defterde yalnız adı geçiyor, açıklaması yok. Bu bölüm algoritmanın bilinen hâlidir. Günümüz işlemcileri bellek işlemlerinin sırasını değiştirebildiği için gerçek kodda ek önlem ister.
::`],
    ["Beklemenin kötü hâlleri", R`
::tablo
Terim | Ne olur | Günlük hâli
**Deadlock** | Herkes birbirini bekler, **kimse kıpırdamaz** | "Önce sen kapat", "yok önce sen"
**Livelock** | Herkes hareket eder ama **iş ilerlemez** | Koridorda aynı yöne kaçan iki kişi
**Starvation** | Birine **sıra hiç gelmez** | Kuyrukta hep önüne geçilen kişi
**Mutual exclusion** | Kritik bölgeye aynı anda yalnız bir kişi girer | Bu kötü değil, istenen kuraldır
::

Deadlock için **dördü birden** gerekir:

- **Mutual exclusion:** kaynağı aynı anda bir kişi kullanabilir.
- **Hold and wait:** elindekini bırakmadan başkasını bekler.
- **No preemption:** elindeki zorla alınamaz.
- **Circular wait:** A B'yi, B de A'yı bekler, yani halka kapanır.

Birini bozarsan deadlock olmaz (önleme). Olmuşsa sistem bunu bulup bir süreci sonlandırarak halkayı kırar (tespit).`]],
    sor: [["Semaphore değeri −3 ise?", "Kritik bölge dolu, 3 thread kuyrukta bekliyor."], ["critical ile atomic arasında ne zaman critical seçilir?", "Birden çok satır ya da printf gibi basit güncelleme olmayan bir iş korunacaksa."], ["Deadlock ile livelock farkı?", "Deadlock'ta kimse kıpırdamaz. Livelock'ta herkes hareket eder ama iş ilerlemez."]] },

  { id: "task", ad: "Görevler (task)", ozet: "Biri iş fişlerini yazar, boşta olan alıp yapar.", konu: "task",
    bolumler: [
    ["Neden task?", R`
::tablo
 | ~sections~ | ~task~
İş sayısı | Kod yazılırken **sabit** | Çalışırken **üretilir**
Uygun yapı | Birbirinden bağımsız, sayısı belli fonksiyonlar | Bağlı liste, ağaç, özyineleme
Dağıtım | Thread'e doğrudan bir blok verilir | Bir thread üretir, boştakiler tüketir
Yük dengesi | Erken biten sondaki barrier'da **bekler** | Erken biten havuzdan **yeni iş** alır
::`],
    ["Kalıp hep aynı", R`
::kod
#pragma omp parallel num_threads(4)   // işçiler gelsin
{
    #pragma omp single                // fişleri biri yazsın
    {
        #pragma omp task              // fiş 1
        carp();
        #pragma omp task              // fiş 2
        topla();
        #pragma omp taskwait          // ikisi de bitsin
        #pragma omp task              // fiş 3
        bol();
    }
}
::

~taskwait~ olmasaydı ~bol()~ ötekiler bitmeden başlayabilirdi. ~single~ olmasaydı her thread aynı fişleri yazar, işler dört kez yapılırdı.`],
    ["Görevin içinde değişken kimin?", R`
- Paralel bölgenin **dışında** tanımlandıysa ve shared ise: görevde de **ortak**.
- Bir thread'e **özelse** (private): göreve ~firstprivate~ olarak, yani **o anki değeriyle** kopyalanır.
- Görevin **içinde** tanımlandıysa: görevin kendisinindir.

::kod
int a;                                   // ortak
#pragma omp parallel private(b)
{
    #pragma omp task
    {
        int c;    // a: shared, b: firstprivate, c: private
    }
}
::`],
    ["depend: kim kimi bekler?", R`
Görevler normalde birbirini beklemez. Gerekiyorsa söylersin: **out** "bunu ben üretiyorum", **in** "bu bana lazım", **inout** "alıp değiştiriyorum".

::kod c:3
#include <stdio.h>
#include <omp.h>

int main(void) {
    int x = 0, y = 0, z = 0;

    #pragma omp parallel num_threads(4)
    #pragma omp single
    {
        #pragma omp task depend(out: x)
        x = 1;
        #pragma omp task depend(out: y)
        y = 2;
        #pragma omp task depend(in: x, y)
        z = x + y;
    }
    printf("%d", z);
    return 0;
}
::

İlk iki görev aynı anda yürüyebilir. Üçüncüsü ikisini de bekler, bu yüzden sonuç hep 3 olur.`],
    ["Fibonacci'nin iki yolu", R`
**Birinci yol:** ilk 40 sayıyı thread'lere dağıt. Her görev bir ~i~ alır.

::kod
for (int i = 0; i < n; i++)
    #pragma omp task firstprivate(i)
    {
        int id = omp_get_thread_num();
        int sonuc = fib(i);
        #pragma omp critical
        printf("%d, %d, %d\n", id, i, sonuc);
    }
::

~firstprivate(i)~ fişin üstüne o anki ~i~'yi yazar. ~critical~ ekrandaki satırların birbirine karışmasını önler. Satırların **sırası** ise belli değildir.

**İkinci yol:** tek bir büyük sayıyı parçala. Görevler özyinelemeli fonksiyonun **içine** yazılır ve **iki tanedir**: biri ~fib(n-1)~, biri ~fib(n-2)~. İkisi bitsin diye ~taskwait~ eklenir. Tam kodları Klasik bölümünde.`]],
    sor: [["Bağlı liste gezmek için sections mı, task mı?", "task. Kaç düğüm olduğu baştan belli değildir."], ["taskwait neyi bekler?", "O işin o ana kadar oluşturduğu alt görevleri."], ["z = x + y yapan görevin depend'i?", "depend(in: x, y). Sonucu başka görev kullanacaksa ayrıca depend(out: z)."]] },

  { id: "gpu", ad: "GPU'ya iş göndermek", ozet: "target gönderir, teams takım kurar, distribute takımlara, parallel for thread'lere böler.", konu: "gpu",
    bolumler: [
    ["Offloading nedir?", R`
::benzet
Sen ofistesin (**host**, yani CPU). Fabrika başka şehirde (**device**, yani GPU). Malzemeyi kamyonla yollar, orada yüzlerce işçiye yaptırır, ürünü geri alırsın. Kamyonun taşıdığı listeye **map** denir.
::

GPU'da çok sayıda küçük çekirdek vardır. Tek tek CPU'dan yavaştırlar ama kalabalıktırlar. Bu yüzden **çok sayıda, birbirine benzeyen** iş için uygundur.

::defter
Defterde "device 0 → CPU" yazıyor. OpenMP'de 0, **ilk hızlandırıcının** numarasıdır. CPU'nun, yani host'un numarasını ~omp_get_initial_device()~ verir.
::`],
    ["Dört basamak: en önemli tablo", R`
Döngü ~for (i = 0; i < 8; i++)~, 3 takım:

::tablo
Yazılan | Kim çalışır? | Toplam tur
~target~ | Device'ta **tek** thread | 8
~target teams~ | Her takımın başı, **hepsini** yapar | 3 × 8 = **24**
~target teams distribute~ | Her takımın başı, **kendi payını** yapar | 8
~target teams distribute parallel for~ | Takımların **bütün thread'leri** | 8, en hızlısı
::

~distribute~ işi **takımlara**, ~parallel for~ takımın payını **thread'lere** böler. Bütün thread'lerin çalışması için hepsi gerekir. Aşağıdaki denemede 9 tur var, düğmelere sırayla bas.

::sim teams
::

::defter
Defterdeki şekilde turlar "0 to 8" yazılmış. Koşul ~i < 8~ olduğu için son tur 7'dir: 0–7, yani 8 tur. 0–8 dokuz tur ederdi.
::`],
    ["İç içe yazım ve gizli tuzak", R`
Aynı şey tek satırda da yazılır, iç içe de:

::kod
#pragma omp target
{
    #pragma omp teams num_teams(3)
    {
        #pragma omp distribute parallel for
        for (int i = 0; i < 8; i++)
            C[i] = A[i] + B[i];
    }
}
::

::defter
Bunu iyi oku. Defterde "sınavda istenen versiyon" diye ~target~ → ~teams~ → ~parallel for~ yazıyor, **distribute yok**. Bir de "distribute yerine parallel for desek aynı olurdu" notu var. Aynı olmaz: distribute yoksa her takım 8 turun **hepsini** yapar, toplam **24** olur. ~C[i] = A[i] + B[i]~ gibi işlerde sonuç doğru görünür ama iş üç kez yapılır; ~toplam += A[i]~ olsaydı sonuç yanlış çıkardı.
::

Hocan iç içe yazım istiyorsa yukarıdaki gibi yaz, **distribute'u unutma**.`],
    ["map: kamyona ne yükleyelim?", R`
::tablo
Tür | Yön | Ne zaman
~to~ | Yalnız gidiş | Device sadece okuyacak
~from~ | Yalnız dönüş | Sonuç orada üretilecek
~tofrom~ | Gidiş dönüş | Eski değer kullanılıp güncellenecek
~alloc~ | Taşıma yok, **yer ayırır** | Device'taki geçici dizi
::

~map(to: B[0:N], C[0:N]) map(tofrom: A[0:N])~: "B ile C'yi al, A'yı da götür, işleyip bana geri getir." Köşeli parantezdeki ikinci sayı **adettir**, bitiş değil.

::sim map
::`],
    ["Takımlar birbirini duymaz", R`
Farklı takımlardaki thread'ler **birbiriyle senkronize olamaz**. ~barrier~, ~critical~, kilit ve ~atomic~ yalnız **aynı takımın içinde** işe yarar.

::benzet
Ayrı binalarda çalışan ekipler gibi. "Herkes dursun" diye bağırınca yalnız kendi binandakiler duyar.
::

Takımlar arası toplam gerekiyorsa çözüm ~reduction~'dır.`],
    ["Fonksiyonu da gönder: declare target", R`
Döngü içinde kendi fonksiyonunu çağırıyorsan device'ta da bir kopyası olmalı:

::kod c:285
#include <stdio.h>
#include <omp.h>

#pragma omp declare target
int kare(int a) { return a * a; }
#pragma omp end declare target

int main(void) {
    int toplam = 0;

    #pragma omp target teams distribute parallel for \
        map(tofrom: toplam) reduction(+: toplam)
    for (int i = 0; i < 10; i++)
        toplam += kare(i);

    printf("%d", toplam);
    return 0;
}
::

Örneklerde sayaç bazen ~size_t i~ diye yazılır.

::defter
Defterde size_t için "int mi, long mu olacağını dinamik belirler" yazıyor. Tür çalışırken değişmez. ~size_t~, boyutları tutmak için kullanılan **işaretsiz tam sayı** türüdür; 64 bit sistemde 8 bayttır.
::`],
    ["Gerçekten GPU'da mı çalıştı?", R`
~omp_get_num_devices()~ kaç cihaz görüldüğünü söyler. ~omp_is_initial_device()~ bölgenin içinde **1** dönerse kod CPU'da, **0** dönerse device'ta çalışıyor demektir. Cihaz yoksa program hata vermez, sessizce CPU'da çalışır.`],
    ["Hocanın GPU uygulamaları", R`
Defterde iki ayrı sayfada listelenmiş, bazıları daire içine alınmış. Hepsi aynı kalıp, değişen yalnız gövde:

::tablo
Uygulama | Döngü gövdesi | map ve reduction
Vektör çarpımı | ~C[i] = A[i] * B[i]~ | A, B ~to~; C ~from~
**SAXPY** | ~y[i] = a * x[i] + y[i]~ | x ~to~; y ~tofrom~
**Dot product** | ~s += A[i] * B[i]~ | A, B ~to~; s ~tofrom~ + ~reduction~
Matris çarpımı | ~C[i][j] += A[i][k] * B[k][j]~ | A, B ~to~; C ~tofrom~; ~collapse(2)~
π hesabı | ~s += 4 / (1 + x * x)~ | s ~tofrom~ + ~reduction~
Target kontrolü | ~omp_is_initial_device()~ | sonuç ~from~
::

Her birinde iki soru sor. **Sonuç tek sayı mı?** Evetse ~reduction~. **Eski değer okunuyor mu?** Evetse ~tofrom~. Matris, dot, SAXPY ve π kodları Klasik bölümünde.`]],
    sor: [["target teams num_teams(4), 10 turluk döngü, distribute yok: kaç tur yapılır?", "4 takım açıldıysa 4 × 10 = 40. İş bölünmez, tekrarlanır."], ["SAXPY'de y neden tofrom?", "Eski y değeri hesapta okunuyor ve yeni y geri lazım."], ["Farklı takımlar barrier ile birbirini bekleyebilir mi?", "Hayır. barrier yalnız takımın kendi içinde çalışır."]] },

  { id: "ek", ek: true, ad: "Ek: sanallaştırma ve işletim sistemi", ozet: "Defterde var ama 60 soruda yok. Önce diğer dersleri bitir, vakit kalırsa buraya bak.",
    bolumler: [
    ["Sanallaştırma ve bulut", R`
**Sanallaştırma**, fiziksel bir kaynağı sanal ortamlara bölmektir: bir bilgisayarın içinde birkaç bilgisayar varmış gibi. **Bulut** ise CPU, depolama ve veritabanı gibi kaynakları **ağ üzerinden hizmet** olarak sunar.

- **Sistem sanal makinesi:** ayrı bir bilgisayar gibi davranır. Windows'ta VMware ile Linux açmak.
- **Proses sanal makinesi:** tek bir programa çalışma ortamı verir. JVM ve .NET CLR.`],
    ["Hipervizör: tip 1 ve tip 2", R`
**Hipervizör**, birden çok işletim sisteminin aynı donanımda çalışmasını sağlayan yazılımdır.

::tablo
 | Tip 1 | Tip 2
Nerede durur? | **Doğrudan donanımın** üstünde | Kurulu bir **işletim sisteminin** üstünde
Katmanlar | Donanım → hipervizör → sanal makineler | Donanım → ana OS → hipervizör → sanal makineler
Örnek | Sunucu tarafında kullanılanlar | VMware Workstation, VirtualBox
::`],
    ["Sanallaştırma türleri", R`
- **Donanım:** bir fiziksel bilgisayarda birden çok sanal bilgisayar.
- **Oturum:** ortak bir sunucu vardır, bütün iş orada yapılır. Kullanıcıya yalnız görüntü gelir, klavye ve fare hareketi gider. Kişiye ayrı işletim sistemi kurulmaz.
- **Masaüstü:** her kullanıcıya ayrı bir sanal bilgisayarın masaüstü sunulur.
- **Uygulama:** uygulama, ihtiyaç duyduğu dosya ve ayarlarla ayrı bir paket hâline getirilir.`],
    ["CPU zamanlama kelimeleri", R`
::tablo
Terim | Anlamı
Burst time | Sürecin CPU'da ihtiyaç duyduğu süre
Turnaround time | Gelişinden **bitişine** kadar geçen süre
Response time | Gelişinden **ilk yanıta** kadar geçen süre
Throughput | Birim zamanda biten iş sayısı
Convoy effect | Uzun iş önde olduğu için kısa işlerin arkada yığılması
::

Convoy effect markette dolu arabanın arkasında tek sakızla beklemektir.`],
    ["Bellek yönetimi", R`
- **Page (sayfa):** programın eşit boyda kesilmiş parçası. **Frame (çerçeve):** RAM'deki aynı boyda yuva. Sayfa çerçeveye oturur.
- **Segment:** boyu değişen, anlamlı parça (kod, veri, stack gibi).
- Adres iki parçadır: **sayfa numarası** (hangi parça) ve **offset** (parçanın kaçıncı baytı).

::tablo
Parçalanma | Boşluk nerede?
**İç** (internal) | Verilen yerin **içinde** kullanılmayan kısım. Sayfalamada olur
**Dış** (external) | Parçaların **arasında** kalan küçük boşluklar. Segmentlemede olur
::

İç parçalanma, büyük kutuya küçük hediye koymaktır. Dış parçalanma, otoparkta aralarda kalan ve hiçbir arabanın sığmadığı boşluklardır.`]],
    sor: [["VirtualBox hangi tip hipervizördür?", "Tip 2. Kurulu bir işletim sisteminin üstünde çalışır."], ["Sayfalamada hangi parçalanma görülür?", "İç parçalanma. Son sayfa tam dolmayabilir."]] }
  ];
})();
