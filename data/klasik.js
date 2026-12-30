// Open-ended questions. dil: language used by kontrol/derle.py; beklenen: expected stdout (null = machine dependent). ihtimal: place in the likely-questions list at the top; there kod carries a comment on every line and yapi lists the steps.
(function () {
  const R = String.raw;
  window.KLASIK = [
  { id: "f1", grup: "Geçen yılın finali", baslik: "Flynn sınıflandırması", puan: 20,
    soru: R`Flynn sınıflandırması nedir? Sınıfların adlarını yazıp özelliklerini kısaca açıkla.`,
    cozum: R`
Bilgisayar mimarilerini aynı anda işlenen **komut akışı** ve **veri akışı** sayısına göre dörde ayırır.

::tablo
Sınıf | Açılımı | Özelliği ve örneği
**SISD** | Single Instruction, Single Data | Tek komut, tek veri. Klasik sıralı bilgisayar.
**SIMD** | Single Instruction, Multiple Data | Aynı komut, farklı veriler. Vektör ve dizi işlemciler, GPU.
**MISD** | Multiple Instruction, Single Data | Aynı veriye farklı komutlar. Pratikte yaygın değil.
**MIMD** | Multiple Instruction, Multiple Data | Her işlemci kendi komutunu kendi verisiyle yürütür. Çok çekirdekli CPU, cluster.
::

Vakit kalırsa ekle: MIMD, paylaşılan bellekli (SMP, NUMA) ve dağıtık bellekli (cluster) diye ikiye ayrılır.

**Ezber yolu:** S = tek, M = çok. İlk harf komutu, üçüncü harf veriyi söyler.`,
    olcut: ["Komut ve veri akışına göre ayrıldığı yazılmış", "Dört adın açılımı doğru", "Her biri için bir cümle özellik", "SIMD ve MIMD için örnek"] },

  { id: "f2", grup: "Geçen yılın finali", baslik: "Semaphore değerleri", puan: 15,
    soru: R`8 thread'li bir uygulama, kritik bölge erişimi için başlangıç değeri 1 olan bir semaphore kullanmaktadır. Semaphore'un değerinin 0, 1 ve −4 olduğu durumlarda kritik bölgenin durumu nedir?`,
    cozum: R`
Semaphore, kapıda duran izin sayacıdır. Giren 1 azaltır, çıkan 1 artırır.

::tablo
Değer | İçeride | Bekleyen | Cümlesi
0 | 1 | 0 | Bölge dolu, bekleyen yok. Yeni gelen bekler.
1 | 0 | 0 | Bölge boş, bir thread girebilir.
−4 | 1 | 4 | Bölge dolu, 4 thread kuyrukta bekliyor.
::

**Yöntem:** değer eksiyse, eksinin yanındaki sayı bekleyen sayısıdır. Değer sıfır ya da artıysa boş yer sayısıdır. İçerideki = başlangıç − boş yer.`,
    olcut: ["0: dolu, bekleyen yok", "1: boş", "−4: bir içeride, dört bekliyor"] },

  { id: "f3", grup: "Geçen yılın finali", baslik: "task ve depend ile sıralama", puan: 20,
    soru: R`Seri program ekrana ~x = 1, y = 100, z = 1~ yazdırıyor. Çıktıyı kesin olarak ~x = 1, y = 2, z = 3~ yapmak üzere, 8 thread'li CPU'da **task** kullanan bir OpenMP programına çevir.

::kod
int x = 99, y = 0, z = 0;
z = y + 1;
y = x + 1;
x = 1;
printf("x = %d, y = %d, z = %d\n", x, y, z);
::`,
    cozum: R`
Önce kim kime bağlı, onu bul: ~z~ için ~y~ lazım, ~y~ için ~x~ lazım. O hâlde sıra **x → y → z**.

- x'i yazan: ~depend(out:x)~
- y'yi hesaplayan: ~depend(in:x) depend(out:y)~
- z'yi hesaplayan: ~depend(in:y)~

::tuzak
~depend~ görevlerin **oluşturulma sırasına** bakar. Görevler kâğıttaki sırayla (önce z) oluşturulursa z kimseyi beklemez ve sonuç yine 1, 100, 1 olur. Bu yüzden görevler x, y, z sırasıyla yazılır.
::

Soru "kod üzerinde ekleme" istiyor. Satırların yerini okla değiştirdiğini kâğıtta açıkça göster. Hocanın kesin beklediği yazım elimizdeki kaynaklarda yok, ama bu çözüm derlenip denendi.`,
    dil: "c", kod: R`#include <stdio.h>
#include <omp.h>

int main(int argc, char* argv[]) {
    int x = 99, y = 0, z = 0;

    #pragma omp parallel num_threads(8) shared(x, y, z)
    {
        #pragma omp single
        {
            #pragma omp task depend(out:x)
            x = 1;

            #pragma omp task depend(in:x) depend(out:y)
            y = x + 1;

            #pragma omp task depend(in:y) depend(out:z)
            z = y + 1;
        }
    }
    printf("x = %d, y = %d, z = %d\n", x, y, z);
    return 0;
}`, beklenen: "x = 1, y = 2, z = 3",
    olcut: ["parallel num_threads(8)", "single içinde görev üretimi", "Üç doğru depend", "Görev sırası x, y, z", "printf paralel bölgenin dışında"] },

  { id: "f4", grup: "Geçen yılın finali", baslik: "GPU'da toplam mesafe", puan: 30,
    soru: R`Merkezden N noktanın her birine ayrı ayrı gidip gelmek için katedilen toplam mesafeyi hesapla. Program bir accelerator device üzerinde, her biri 16 thread çalıştıran 4 takım ile çalışacak. ~A[i]~ noktanın merkeze uzaklığı, ~yol~ toplam mesafedir.

::kod
long N = 1E+06, yol = 0;
int *A = (int*) malloc(N * sizeof(N));
// A rastgele doldurulur
// Paralel kod başlangıcı
...
// Paralel kod sonu
printf("Sonuc: %ld\n", yol);
::`,
    cozum: R`
Cümleyi parça parça koda çevir:

::tablo
Soruda geçen | Koda yazılan
accelerator device üzerinde | ~target~
4 takım | ~teams num_teams(4)~
işi takımlara böl | ~distribute~
her biri 16 thread | ~parallel for num_threads(16)~
A yalnız okunuyor | ~map(to: A[0:N])~
yol toplanıp geri gelecek | ~map(tofrom: yol) reduction(+: yol)~
gidip **gelmek** | ~2 * A[i]~
::

Aşağıdaki programda rastgele sayı yerine hep 5 kullanıldı ki sonuç kontrol edilebilsin: 2 × 5 × 1.000.000. Sınavda yalnız pragma ile altındaki ~for~ yazılır.`,
    dil: "c", kod: R`#include <stdio.h>
#include <stdlib.h>
#include <omp.h>

int main(int argc, char* argv[]) {
    long N = 1E+06, yol = 0;
    int *A = (int*) malloc(N * sizeof(N));
    for (long i = 0; i < N; i++)
        A[i] = 5;

    #pragma omp target teams distribute parallel for \
        num_teams(4) num_threads(16) \
        map(to: A[0:N]) map(tofrom: yol) reduction(+: yol)
    for (long i = 0; i < N; i++)
        yol += 2 * A[i];

    printf("Sonuc: %ld\n", yol);
    free(A);
    return 0;
}`, beklenen: "Sonuc: 10000000",
    olcut: ["target teams distribute parallel for", "num_teams(4) ve num_threads(16)", "map(to: A[0:N])", "reduction ve yol'un geri alınması", "Gidiş dönüş için 2 ile çarpma"] },

  { id: "f5", grup: "Geçen yılın finali", baslik: "Çıktı analizi: single ve firstprivate", puan: 15,
    soru: R`Programın çıktısını yaz ve sebebini açıkla.`,
    ornek: true,
    cozum: R`
Çıktı: **1 50**

- **İlk single:** bloğun içinde yeni bir ~float y = 0.1f~ tanımlanıyor. Bu, dışarıdaki ~y~'yi o blokta gizler. 10 × 0.1 = 1. ~%.0f~ ondalıksız yazar: 1.
- Blok bitince o ~float y~ yok olur.
- **İkinci single:** artık ~firstprivate(y)~ ile gelen ~int y = 5~ görünür. 10 × 5 = 50.
- 8 thread var ama ~single~ bloklarını birer thread, birer kez çalıştırır. Bu yüzden her sayı bir kez yazılır.
- İlk ~single~ sonunda gizli barrier olduğu için sıra hep aynıdır: önce 1, sonra 50.`,
    dil: "c", kod: R`#include <stdio.h>
#include <omp.h>

int main(int argc, char* argv[]) {
    int x = 10, y = 5;

    #pragma omp parallel default(shared) \
    firstprivate(y) num_threads(8)
    {
        #pragma omp single
        {
            float y = 0.1f;
            printf("%.0f ", x * y);
        }

        #pragma omp single
        printf("%.d ", x * y);
    }
}`, beklenen: "1 50",
    olcut: ["Çıktı 1 50", "İçteki float y'nin gölgelemesi", "firstprivate ile y = 5", "single: bir kez", "Gizli barrier nedeniyle sıra sabit"] },

  { id: "v1", grup: "Geçen yılın vizesi", baslik: "5 durumlu süreç diyagramı", puan: 15,
    soru: R`5 durumlu process state diyagramını çiz ve geçişlerini (transition) yaz.`,
    cozum: R`
::kod
          admit            dispatch             release
  New ----------> Ready ------------> Running ----------> Exit
                    ^  <------------    |
                    |     timeout       | event wait
                    |                   v
                    +------------- Blocked
                      event occurs
::

::tablo
Geçiş | Nereden nereye | Ne zaman
Admit | New → Ready | Sistem süreci kabul eder
Dispatch | Ready → Running | CPU sırası gelir
Timeout | Running → Ready | Süresi dolar
Event wait | Running → Blocked | G/Ç gibi bir olay bekler
Event occurs | Blocked → Ready | Beklenen olay olur
Release | Running → Exit | İşi biter
::

En sık yapılan hata: Blocked'dan doğrudan Running'e ok çizmek. Önce **Ready**'ye dönülür.`,
    olcut: ["Beş durum", "Altı ok ve adları", "Blocked → Ready oku"] },

  { id: "v2", grup: "Geçen yılın vizesi", baslik: "Semaphore, başlangıç 2", puan: 15,
    soru: R`4 thread'li bir uygulama, başlangıç değeri 2 olan bir semaphore kullanmaktadır. Değer −2, 0 ve 1 iken kritik bölgenin durumu nedir?`,
    cozum: R`
::tablo
Değer | İçeride | Bekleyen
−2 | 2 | 2
0 | 2 | 0
1 | 1 | 0 (bir kişilik yer daha var)
::

Finaldeki soruyla aynı yöntem. Yalnız burada içeriye aynı anda iki thread girebiliyor.`,
    olcut: ["−2: iki içeride, iki bekliyor", "0: dolu, bekleyen yok", "1: bir içeride, bir yer boş"] },

  { id: "v3", ihtimal: 1, grup: "Geçen yılın vizesi", baslik: "İki section ile dizi toplamı", puan: 30,
    soru: R`1000 elemanlı dizinin 0–499 arasını birinci thread, 500–999 arasını ikinci thread toplasın. İkisi bitince ara değerleri ve genel toplamı ekrana yazan, 2 section'lı OpenMP programını yaz.`,
    cozum: R`
Her thread **kendi değişkenine** (~t1~, ~t2~) toplar, böylece yarış olmaz. ~sections~ sonunda gizli bekleme olduğu için toplama bölgeden sonra güvenle yapılır.

Örnekte dizinin bütün elemanları 1.`,
    yapi: [R`Diziyi doldur.`, R`İki ayrı toplam değişkeni aç: ~t1~, ~t2~.`, R`~parallel sections~ içinde iki ~section~: biri 0–499, biri 500–999.`, R`Bölge bitince ~t1~, ~t2~ ve ~t1 + t2~ yaz.`],
    dil: "c", kod: R`#include <stdio.h> // printf için
#include <omp.h> // OpenMP için

int main(int argc, char* argv[]) { // program buradan başlar
    int dizi[1000]; // toplanacak 1000 elemanlı dizi
    for (int i = 0; i < 1000; i++) // bütün elemanları gez
        dizi[i] = 1; // her elemana 1 koy

    int t1 = 0, t2 = 0; // t1 birinci thread'in, t2 ikinci thread'in toplamı

    #pragma omp parallel sections num_threads(2) // 2 thread aç, her section'ı birine ver
    {
        #pragma omp section // birinci iş
        {
            for (int i = 0; i < 500; i++) // 0'dan 499'a kadar
                t1 += dizi[i]; // ilk yarıyı t1'e ekle
        }
        #pragma omp section // ikinci iş
        {
            for (int i = 500; i < 1000; i++) // 500'den 999'a kadar
                t2 += dizi[i]; // ikinci yarıyı t2'ye ekle
        }
    }
    printf("1. toplam: %d\n2. toplam: %d\nGenel: %d\n", t1, t2, t1 + t2); // iki iş de bitti: ara toplamları ve genel toplamı yaz
    return 0; // program hatasız bitti
}`, beklenen: "1. toplam: 500\n2. toplam: 500\nGenel: 1000",
    olcut: ["parallel sections num_threads(2)", "İki section", "Sınırlar 0–499 ve 500–999", "Ayrı toplam değişkenleri", "Yazdırma paralel bölgenin dışında"] },

  { id: "v4", grup: "Geçen yılın vizesi", baslik: "Sürecin sürüm numarası", puan: 20,
    soru: R`~GetCurrentProcessId()~ ve ~GetProcessVersion(DWORD ProcessId)~ kullanarak çalışan sürecin sürüm numarasını (5.2, 6.3 gibi) göster. Dönen değerin HIWORD kısmı major, LOWORD kısmı minor numaradır.`,
    cozum: R`
Üç adım: kimliğini öğren, sürümü iste, sayıyı ikiye ayırıp aralarına nokta koy.`,
    dil: "cpp", kod: R`#include <cstdio>
#include <windows.h>

int main(int argc, char* argv[]) {
    DWORD pid = GetCurrentProcessId();
    DWORD surum = GetProcessVersion(pid);

    printf("Surum: %d.%d\n", HIWORD(surum), LOWORD(surum));
    return 0;
}`, beklenen: null,
    olcut: ["PID alınmış", "GetProcessVersion'a verilmiş", "HIWORD.LOWORD sırası doğru"] },

  { id: "v5", grup: "Geçen yılın vizesi", baslik: "Kullanıcı adı ve uzunluğu", puan: 20,
    soru: R`~GetUserName(lpBuffer, lpnSize)~ kullanarak oturum açmış kullanıcının adını ve kaç karakter olduğunu yazdır. ~#define BUFFER 40~ verilmiştir.`,
    cozum: R`
~boyut~ hem giriş hem çıkıştır. Girerken dizinin büyüklüğünü söyler, çıkarken kopyalanan karakter sayısını verir.

::tuzak
Dönen sayıya sondaki görünmez ~\0~ karakteri de dahildir. Gerçek uzunluk ~boyut - 1~.
::`,
    dil: "cpp", kod: R`#include <cstdio>
#include <windows.h>
#define BUFFER 40

int main(int argc, char* argv[]) {
    char ad[BUFFER];
    DWORD boyut = BUFFER;

    if (GetUserNameA(ad, &boyut))
        printf("Kullanici: %s\nUzunluk: %lu\n", ad, boyut - 1);
    return 0;
}`, beklenen: null,
    olcut: ["Karakter dizisi", "boyut = BUFFER ile başlatma", "&boyut ile adres verme", "Uzunlukta 1 eksiltme"] },

  { id: "o1", ihtimal: 8, grup: "Benzer kod soruları", baslik: "1'den 1.000.000'a toplam (ödev)", puan: null,
    soru: R`1'den 1.000.000'a kadar sayıları OpenMP ile paralel topla.`,
    cozum: R`
İki kilit nokta: ~reduction(+: toplam)~ ve ~long long~. Toplam 500.000.500.000 eder, ~int~'e sığmaz.`,
    yapi: [R`~long long toplam = 0~.`, R`~parallel for reduction(+: toplam)~.`, R`1'den N'e kadar ekle.`, R`Döngüden sonra yaz.`],
    dil: "c", kod: R`#include <stdio.h> // printf için
#include <omp.h> // OpenMP için

int main(void) { // program buradan başlar
    const int N = 1000000; // kaça kadar toplanacak
    long long toplam = 0; // sonuç int'e sığmaz, bu yüzden long long

    #pragma omp parallel for reduction(+: toplam) // turları dağıt, her thread'in toplamını sonda birleştir
    for (int i = 1; i <= N; i++) // 1'den N'e kadar, N dahil
        toplam += i; // sayıyı kendi toplamına ekle

    printf("Toplam: %lld\n", toplam); // paralel bölge bitti, sonucu yaz
    return 0; // program hatasız bitti
}`, beklenen: "Toplam: 500000500000",
    olcut: ["parallel for", "reduction(+)", "long long", "printf dışarıda"] },

  { id: "o2", grup: "Benzer kod soruları", baslik: "Üç dizi, 10.000 eleman, 8 thread", puan: null,
    soru: R`Defterde daire içine alınmış soru: 10.000 elemanlı a, b, c dizileri için ~a[i] = b[i] + c[i]~ işlemini 8 thread ile yap.`,
    cozum: R`
Her tur kendi ~a[i]~ hücresine yazar, ~reduction~ gerekmez. Turlar eşit sürdüğü için ~schedule(static)~ uygundur.`,
    dil: "c", kod: R`#include <stdio.h>
#include <omp.h>
#define N 10000

int a[N], b[N], c[N];

int main(void) {
    for (int i = 0; i < N; i++) {
        b[i] = i;
        c[i] = 2 * i;
    }

    #pragma omp parallel for num_threads(8) schedule(static)
    for (int i = 0; i < N; i++)
        a[i] = b[i] + c[i];

    printf("a[1] = %d, a[9999] = %d\n", a[1], a[9999]);
    return 0;
}`, beklenen: "a[1] = 3, a[9999] = 29997",
    olcut: ["parallel for num_threads(8)", "Uygun schedule", "Gereksiz critical ya da reduction yok"] },

  { id: "o3", ihtimal: 4, grup: "Benzer kod soruları", baslik: "Task ile Fibonacci", puan: null,
    soru: R`Özyinelemeli Fibonacci fonksiyonunu task kullanarak paralelleştir ve fib(20) değerini yazdır.`,
    cozum: R`
Defterdeki not: "task, recursive fonksiyonun içinde olmalı, hem de 2 tane".

- İki görev: biri ~fib(n-1)~, biri ~fib(n-2)~.
- ~shared(a)~ ve ~shared(b)~: sonuç dışarı çıksın.
- ~taskwait~: ikisi bitmeden toplama.
- ~main~ içinde ~parallel~ + ~single~: ilk çağrıyı bir kişi yapsın.`,
    yapi: [R`Durma koşulu.`, R`İki ~task~: ~fib(n - 1)~ ve ~fib(n - 2)~.`, R`~taskwait~, sonra ~a + b~.`, R`~main~ içinde ~parallel~ + ~single~ ile ilk çağrı.`],
    dil: "c", kod: R`#include <stdio.h> // printf için
#include <omp.h> // OpenMP için

int fib(int n) { // n'inci Fibonacci sayısını bulan fonksiyon
    if (n < 2) return n; // durma koşulu: fib(0) = 0, fib(1) = 1
    int a, b; // iki görevin sonuçları

    #pragma omp task shared(a) // 1. görev; a ortak, sonuç dışarı çıkar
    a = fib(n - 1); // önceki sayıyı hesapla

    #pragma omp task shared(b) // 2. görev; b ortak, sonuç dışarı çıkar
    b = fib(n - 2); // ondan öncekini hesapla

    #pragma omp taskwait // iki görev de bitene kadar bekle
    return a + b; // ikisi hazır, topla ve döndür
}

int main(void) { // program buradan başlar
    int sonuc; // sonuç burada tutulacak

    #pragma omp parallel num_threads(4) // 4 thread'lik takımı aç
    {
        #pragma omp single // ilk çağrıyı yalnız bir thread yapsın
        sonuc = fib(20); // görevler buradan üremeye başlar
    }
    printf("fib(20) = %d\n", sonuc); // paralel bölge bitti, sonucu yaz
    return 0; // program hatasız bitti
}`, beklenen: "fib(20) = 6765",
    olcut: ["Durma koşulu", "İki task, shared ile", "taskwait", "parallel + single"] },

  { id: "o4", ihtimal: 5, grup: "Benzer kod soruları", baslik: "Seri π programını paralel yap", puan: null,
    soru: R`Hocanın ~pi_squential.c~ dosyasındaki döngüyü paralel hâle getir.

::kod
double x = 0.0, sum = 0.0;
for (i = 0; i < num_steps; i++) {
    x = step * (i + 0.5);
    sum += 4.0 / (1.0 + x * x);
}
pi += sum * step;
::`,
    cozum: R`
İki ortak değişken var, ikisi de yarış çıkarır:

- ~x~: her turda yeniden hesaplanan geçici değer → ~private(x)~
- ~sum~: üzerine eklenen toplam → ~reduction(+: sum)~`,
    yapi: [R`~step~ = 1 / adım sayısı.`, R`~parallel for~ + ~private(x)~ + ~reduction(+: sum)~.`, R`Döngüde ~x~'i bul, yüksekliği ~sum~'a ekle.`, R`Döngüden sonra ~sum * step~.`],
    dil: "c", kod: R`#include <stdio.h> // printf için
#include <omp.h> // OpenMP için

int main(void) { // program buradan başlar
    const long num_steps = 10000000; // alanı kaç dikdörtgene böldüğümüz
    double step = 1.0 / (double) num_steps; // bir dikdörtgenin genişliği
    double x, sum = 0.0; // x geçici değer, sum toplam

    #pragma omp parallel for private(x) reduction(+: sum) // turları dağıt; x herkese özel, sum sonda birleşir
    for (long i = 0; i < num_steps; i++) { // her tur bir dikdörtgen
        x = step * (i + 0.5); // dikdörtgenin orta noktası
        sum += 4.0 / (1.0 + x * x); // o noktadaki yüksekliği toplama ekle
    }

    printf("PI: %.6f\n", sum * step); // yükseklikler × genişlik = π
    return 0; // program hatasız bitti
}`, beklenen: "PI: 3.141593",
    olcut: ["x private", "sum reduction", "step ile çarpma döngü dışında"] },

  { id: "o5", grup: "Benzer kod soruları", baslik: "GPU'da skaler çarpım (ders 14)", puan: null,
    soru: R`İki float dizisinin skaler çarpımını hızlandırıcıda hesapla. Diziler ~malloc~ ile ayrılmıştır.`,
    cozum: R`
- Diziler yalnız okunuyor: ~map(to: v1[0:N], v2[0:N])~. ~malloc~ kullanıldığı için uzunluk şart.
- Sonuç tek sayı: ~map(tofrom: result)~ ve ~reduction(+: result)~.

Evde denerken: Windows'taki GCC 13.2 (MinGW) ile GPU örnekleri doğru sonucu yazıp ara sıra kapanmadan kalabiliyor. Kod doğru; pencereyi Ctrl+C ile kapat ya da önce PowerShell'de ~$env:OMP_NUM_THREADS=4~ yaz.`,
    dil: "c", kod: R`#include <stdio.h>
#include <stdlib.h>
#include <omp.h>

int main(void) {
    const long N = 1000;
    double result = 0.0;
    float* v1 = (float*) malloc(N * sizeof(float));
    float* v2 = (float*) malloc(N * sizeof(float));
    for (long i = 0; i < N; i++) {
        v1[i] = 2.0f;
        v2[i] = 3.0f;
    }

    #pragma omp target teams distribute parallel for simd \
        map(to: v1[0:N], v2[0:N]) map(tofrom: result) \
        reduction(+: result)
    for (long i = 0; i < N; i++)
        result += v1[i] * v2[i];

    printf("Sonuc: %.1f\n", result);
    free(v1);
    free(v2);
    return 0;
}`, beklenen: "Sonuc: 6000.0",
    olcut: ["Tam birleşik yönerge", "[0:N] aralıkları", "to ve tofrom doğru", "reduction(+)"] },

  { id: "o7", ihtimal: 6, grup: "Benzer kod soruları", baslik: "CPU'da matris çarpımı", puan: null,
    soru: R`N × N boyutlu A ve B matrislerinin çarpımını CPU'da 4 thread ile hesapla, sonucu C'ye yaz.`,
    cozum: R`
- Dış döngü paylaştırılır: her thread C'nin **ayrı satırlarını** yazar, yarış olmaz.
- ~toplam~ içeride tanımlı, yani her thread'e özel. Bu yüzden ~reduction~ ve ~critical~ gerekmez.
- ~j~ ve ~k~ da ~for~ içinde tanımlı. Dışarıda tanımlansalardı ~private(j, k)~ yazmak gerekirdi.

**GPU'dan farkı:** bellek ortak olduğu için ~map~ yok, yalnız ~parallel for~ yeter.`,
    yapi: [R`A ve B'yi doldur.`, R`En dış döngünün üstüne ~parallel for~.`, R`Her hücre için ~toplam = 0~.`, R`~k~ döngüsünde ~A[i][k] * B[k][j]~ ekle.`, R`~toplam~'ı ~C[i][j]~'ye yaz.`],
    dil: "c", kod: R`#include <stdio.h> // printf için
#include <omp.h> // OpenMP için
#define N 100 // matris boyutu

int A[N][N], B[N][N], C[N][N]; // A ve B çarpılacak, C sonuç

int main(void) { // program buradan başlar
    for (int i = 0; i < N; i++) // satırları gez
        for (int j = 0; j < N; j++) { // sütunları gez
            A[i][j] = 1; // A'nın bütün elemanları 1
            B[i][j] = 2; // B'nin bütün elemanları 2
        }

    #pragma omp parallel for num_threads(4) schedule(static) // satırları 4 thread'e eşit böl
    for (int i = 0; i < N; i++) // C'nin satırı; paylaştırılan döngü bu
        for (int j = 0; j < N; j++) { // C'nin sütunu
            int toplam = 0; // bu hücrenin toplamı, thread'e özel
            for (int k = 0; k < N; k++) // A'nın satırı ile B'nin sütununda ilerle
                toplam += A[i][k] * B[k][j]; // karşılıklı elemanları çarp, ekle
            C[i][j] = toplam; // hücrenin sonucunu C'ye yaz
        }

    printf("C[0][0] = %d, C[99][99] = %d\n", C[0][0], C[99][99]); // ilk ve son hücre: 100 × 1 × 2 = 200
    return 0; // program hatasız bitti
}`, beklenen: "C[0][0] = 200, C[99][99] = 200",
    olcut: ["parallel for yalnız dış döngüde", "toplam, j ve k her thread'e özel", "A[i][k] * B[k][j]", "Gereksiz reduction ya da critical yok"] },

  { id: "o6", ihtimal: 7, grup: "Benzer kod soruları", baslik: "GPU'da matris çarpımı", puan: null,
    soru: R`N × N boyutlu A ve B matrislerinin çarpımını GPU'da hesapla, sonucu C'ye yaz.`,
    cozum: R`
- Yazılan hücre ~C[i][j]~: yalnız i ve j dağıtılır → ~collapse(2)~.
- ~+=~ eski değeri okur: C için ~tofrom~ ve öncesinde sıfırlama.
- ~k~ döngüsü dağıtılmaz, her hücreyi tek thread toplar.`,
    yapi: [R`A ve B'yi doldur, C'yi sıfırla.`, R`~target teams distribute parallel for collapse(2)~.`, R`~map(to: A, B)~ ve ~map(tofrom: C)~.`, R`i, j, k döngüleri: ~C[i][j] += A[i][k] * B[k][j]~.`],
    dil: "c", kod: R`#include <stdio.h> // printf için
#include <omp.h> // OpenMP için
#define N 100 // matris boyutu

float A[N][N], B[N][N], C[N][N]; // A ve B çarpılacak, C sonuç

int main(void) { // program buradan başlar
    for (int i = 0; i < N; i++) // satırları gez
        for (int j = 0; j < N; j++) { // sütunları gez
            A[i][j] = 1.0f; // A'nın bütün elemanları 1
            B[i][j] = 2.0f; // B'nin bütün elemanları 2
            C[i][j] = 0.0f; // C'yi sıfırla, çünkü += eski değeri okur
        }

    #pragma omp target teams distribute parallel for collapse(2) /* işi GPU'ya gönder, i ve j döngüsünü birlikte dağıt */ \
        map(to: A, B) map(tofrom: C) // A ve B yalnız gider, C gider ve geri gelir
    for (int i = 0; i < N; i++) // C'nin satırı
        for (int j = 0; j < N; j++) // C'nin sütunu
            for (int k = 0; k < N; k++) // toplama döngüsü, dağıtılmaz
                C[i][j] += A[i][k] * B[k][j]; // çarp ve hücreye ekle

    printf("C[0][0] = %.0f, C[99][99] = %.0f\n", C[0][0], C[99][99]); // ilk ve son hücre: 100 × 1 × 2 = 200
    return 0; // program hatasız bitti
}`, beklenen: "C[0][0] = 200, C[99][99] = 200",
    olcut: ["collapse(2), 3 değil", "map(to: A, B) ve map(tofrom: C)", "C sıfırlanmış", "i, j, k sırası"] },

  { id: "d1", grup: "Defter notlarından", baslik: "Amdahl ve Gustafson hesabı", puan: null,
    soru: R`Bir program tek işlemcide 100 saniye sürüyor. Bunun 90 saniyesi paralelleştirilebiliyor. 10 işlemcide hızlanmayı Amdahl ile bul. Aynı sonucu Gustafson ile göster.`,
    cozum: R`
**Amdahl:** p tek işlemcideki orandır, p = 90 / 100 = 0,9.

::kod
S = 1 / ((1 - p) + p / N) = 1 / (0.1 + 0.09) = 1 / 0.19 = 5.26
::

**Gustafson:** p paralel çalışmadaki orandır. 10 işlemcide seri kısım yine 10 saniye, paralel kısım 90 / 10 = 9 saniye, toplam 19 saniye. p = 9 / 19.

::kod
S = (1 - p) + p * N = 10/19 + (9/19) * 10 = 100/19 = 5.26
::

Sağlaması: 100 saniyelik iş 19 saniyeye indi, 100 / 19 = 5,26.

::tuzak
Gustafson'a doğrudan p = 0,9 koyarsan 9,1 çıkar. O, "paralel çalışırken sürenin %90'ı paralel" denirse doğrudur.
::`,
    olcut: ["Amdahl formülü", "p = 0,9 ve sonuç 5,26", "Gustafson formülü", "p = 9/19 farkı açıklanmış"] },

  { id: "d2", grup: "Defter notlarından", baslik: "GPU'da SAXPY", puan: null,
    soru: R`~y[i] = a * x[i] + y[i]~ işlemini N elemanlı iki dizi için GPU'da yap.`,
    cozum: R`
- ~x~ yalnız okunuyor: ~map(to: x[0:N])~
- ~y~ hem okunuyor hem değişiyor: ~map(tofrom: y[0:N])~
- ~a~ tek değişken, yazmazsan da değeri device'a gider.
- Her tur kendi ~y[i]~ hücresine yazar, ~reduction~ gerekmez.`,
    dil: "c", kod: R`#include <stdio.h>
#include <stdlib.h>
#include <omp.h>

int main(void) {
    const int N = 1000;
    float a = 2.0f;
    float* x = (float*) malloc(N * sizeof(float));
    float* y = (float*) malloc(N * sizeof(float));
    for (int i = 0; i < N; i++) {
        x[i] = i;
        y[i] = 1.0f;
    }

    #pragma omp target teams distribute parallel for \
        map(to: x[0:N]) map(tofrom: y[0:N])
    for (int i = 0; i < N; i++)
        y[i] = a * x[i] + y[i];

    printf("y[0] = %.0f, y[999] = %.0f\n", y[0], y[999]);
    free(x);
    free(y);
    return 0;
}`, beklenen: "y[0] = 1, y[999] = 1999",
    olcut: ["Tam birleşik yönerge", "x için to", "y için tofrom", "Gereksiz reduction yok"] },

  { id: "d3", grup: "Defter notlarından", baslik: "target, teams, distribute iç içe", puan: null,
    soru: R`İki dizinin toplamını (~C[i] = A[i] + B[i]~, 8 eleman) 3 takımla GPU'da yap. Yönergeleri tek satırda değil, iç içe yaz.`,
    cozum: R`
~teams~ doğrudan ~target~'ın içine yazılır. İşi takımlara bölen kelime ~distribute~'dur. Yazmazsan 3 takımın her biri 8 turun hepsini yapar: 24 tur.`,
    dil: "c", kod: R`#include <stdio.h>
#include <omp.h>

int main(void) {
    int A[8], B[8], C[8];
    for (int i = 0; i < 8; i++) {
        A[i] = i;
        B[i] = 10;
    }

    #pragma omp target map(to: A, B) map(from: C)
    {
        #pragma omp teams num_teams(3)
        {
            #pragma omp distribute parallel for
            for (int i = 0; i < 8; i++)
                C[i] = A[i] + B[i];
        }
    }

    for (int i = 0; i < 8; i++)
        printf("%d ", C[i]);
    return 0;
}`, beklenen: "10 11 12 13 14 15 16 17",
    olcut: ["teams, target'ın hemen içinde", "distribute unutulmamış", "A, B to; C from"] },

  { id: "d4", ihtimal: 2, grup: "Defter notlarından", baslik: "İlk 40 Fibonacci: parallel for", puan: null,
    soru: R`0'dan 39'a kadar her i için fib(i) değerini 4 thread ile hesapla. Her satırda thread numarasını, i değerini ve sonucu yaz.`,
    cozum: R`
~id~ ve ~i~ döngünün içinde tanımlı olduğu için her thread'e özeldir. Satırların sırası her çalıştırmada değişebilir, ama her ~i~ tam bir kez yazılır.

Büyük ~i~ çok daha uzun sürer, bu yüzden ~schedule(dynamic, 1)~ yükü dengeler. Defterdeki kodda bu yok, eklemek artıdır.`,
    yapi: [R`Özyinelemeli ~fib~ fonksiyonu.`, R`~for~ döngüsünün hemen üstüne ~parallel for~.`, R`Döngünün içinde thread numarasını al.`, R`~fib(i)~ hesapla ve yaz.`],
    dil: "c", kod: R`#include <stdio.h> // printf için
#include <omp.h> // OpenMP için

int fib(int n) { // n'inci Fibonacci sayısını bulan fonksiyon
    if (n == 0) return 0; // durma koşulu: fib(0) = 0
    if (n == 1) return 1; // durma koşulu: fib(1) = 1
    return fib(n - 1) + fib(n - 2); // önceki iki sayının toplamı
}

int main(void) { // program buradan başlar
    int n = 40; // 0'dan 39'a kadar 40 sayı

    #pragma omp parallel for num_threads(4) schedule(dynamic, 1) // turları 4 thread'e dağıt, boşa çıkan sıradaki turu alsın
    for (int i = 0; i < n; i++) { // her tur bir i değeri
        int id = omp_get_thread_num(); // bu turu yapan thread'in numarası
        printf("%d, %d, %d\n", id, i, fib(i)); // thread, i ve fib(i) yaz; sıra değişebilir
    }
    return 0; // program hatasız bitti
}`, beklenen: null,
    olcut: ["Durma koşulları", "parallel for num_threads(4)", "id döngünün içinde", "Sıranın değişebileceği"] },

  { id: "d5", ihtimal: 3, grup: "Defter notlarından", baslik: "İlk 40 Fibonacci: task", puan: null,
    soru: R`Aynı işi bu kez her i için bir görev üreterek yap.`,
    cozum: R`
- ~single~: görevleri tek thread üretir.
- ~firstprivate(i)~: görev, oluşturulduğu andaki i ile çalışır.
- ~critical~: satırlar ekranda birbirine karışmaz.
- Numara görevin **içinde** alınır, çünkü görevi üreten ile yapan farklı olabilir.`,
    yapi: [R`Özyinelemeli ~fib~ fonksiyonu.`, R`~parallel~ takımı açar, ~single~ üreteni teke indirir.`, R`Döngünün her turunda bir ~task firstprivate(i)~.`, R`Görevin içinde hesapla, ~critical~ ile yaz.`],
    dil: "c", kod: R`#include <stdio.h> // printf için
#include <omp.h> // OpenMP için

int fib(int n) { // n'inci Fibonacci sayısını bulan fonksiyon
    if (n == 0) return 0; // durma koşulu: fib(0) = 0
    if (n == 1) return 1; // durma koşulu: fib(1) = 1
    return fib(n - 1) + fib(n - 2); // önceki iki sayının toplamı
}

int main(void) { // program buradan başlar
    int n = 40; // 0'dan 39'a kadar 40 sayı

    #pragma omp parallel num_threads(4) // 4 thread'lik takımı aç
    {
        #pragma omp single // görevleri yalnız bir thread üretsin
        {
            for (int i = 0; i < n; i++) { // 40 tur, her turda bir görev
                #pragma omp task firstprivate(i) // görev oluştur, i'nin o anki değerini sakla
                {
                    int id = omp_get_thread_num(); // görevi yapan thread'in numarası
                    int sonuc = fib(i); // asıl hesap burada, görevin içinde

                    #pragma omp critical // aynı anda tek thread yazsın
                    printf("%d, %d, %d\n", id, i, sonuc); // thread, i ve sonucu yaz
                }
            }
        }
    }
    return 0; // program hatasız bitti
}`, beklenen: null,
    olcut: ["parallel + single", "task firstprivate(i)", "id görevin içinde", "critical içinde printf"] }
  ];
})();
