// Small teaching simulators. Each entry of window.SIM fills the element it is given.
(function () {
  const S = window.SIM = {};
  const secim = (ad, deger, liste) => `<div class="secim" role="group" aria-label="${ad}">` + liste.map(([v, t]) =>
    `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(deger)}">${t}</button>`).join("") + "</div>";
  const kod = (s) => `<pre tabindex="0"><code>${window.renk(s)}</code></pre>`;
  // Redraws replace the markup, so put keyboard focus back on the control that was used.
  function bagla(el, ciz) {
    const yenile = () => {
      const a = document.activeElement, i = el.contains(a) ? [...el.querySelectorAll("button,input")].indexOf(a) : -1;
      ciz();
      if (i >= 0) { const y = el.querySelectorAll("button,input")[i]; if (y) y.focus({ preventScroll: true }); }
    };
    ciz(); return yenile;
  }

  // Returns [{t, bas, son}] chunks. Costs are used only to decide who becomes free first.
  window.dagit = function (tur, n, t, k, maliyet) {
    const out = [];
    if (tur === "static") {
      if (!k) {
        const q = Math.floor(n / t), r = n % t; let b = 0;
        for (let i = 0; i < t && b < n; i++) { const u = q + (i < r ? 1 : 0); if (u) out.push({ t: i, bas: b, son: b + u - 1 }); b += u; }
      } else for (let b = 0, i = 0; b < n; b += k, i++) out.push({ t: i % t, bas: b, son: Math.min(n, b + k) - 1 });
      return out;
    }
    const bos = Array(t).fill(0); let b = 0; k = k || 1;
    while (b < n) {
      const u = Math.min(n - b, tur === "guided" ? Math.max(Math.ceil((n - b) / t), k) : k);
      const w = bos.indexOf(Math.min(...bos));
      out.push({ t: w, bas: b, son: b + u - 1 });
      for (let i = b; i < b + u; i++) bos[w] += maliyet(i);
      b += u;
    }
    return out;
  };

  S.schedule = function (el) {
    const d = { tur: "static", n: 12, t: 3, k: 2, m: "esit" };
    const mal = (i) => d.m === "esit" ? 1 : 1 + (i * 7) % 5;
    const y = bagla(el, () => {
      const p = window.dagit(d.tur, d.n, d.t, d.k, mal);
      const yuk = Array(d.t).fill(0); p.forEach((c) => { for (let i = c.bas; i <= c.son; i++) yuk[c.t] += mal(i); });
      const top = Math.max(...yuk);
      el.innerHTML = `<h3>Turları dağıt</h3>` +
        secim("Dağıtım türü", d.tur, [["static", "static"], ["dynamic", "dynamic"], ["guided", "guided"]]) +
        `<div class="ayar">
          <label>Tur sayısı: <output>${d.n}</output><input type="range" data-a="n" min="4" max="24" value="${d.n}"></label>
          <label>Thread: <output>${d.t}</output><input type="range" data-a="t" min="2" max="8" value="${d.t}"></label>
          <label>Parça boyutu: <output>${d.k || "yazılmadı"}</output><input type="range" data-a="k" min="0" max="8" value="${d.k}"></label></div>` +
        `<div class="secim" role="group" aria-label="Turların süresi"><button type="button" data-m="esit" aria-pressed="${d.m === "esit"}">Turlar eşit sürüyor</button><button type="button" data-m="farkli" aria-pressed="${d.m !== "esit"}">Süreler farklı</button></div>` +
        kod(`#pragma omp parallel for num_threads(${d.t}) schedule(${d.tur}${d.k ? "," + d.k : ""})`) +
        `<div class="turlar" aria-hidden="true">` + p.map((c) => Array.from({ length: c.son - c.bas + 1 }, (_, i) =>
          `<span class="tur t${c.t}${i ? "" : " yeni"}">${c.bas + i}</span>`).join("")).join("") + `</div>` +
        yuk.map((w, i) => {
          const turlar = p.filter((c) => c.t === i);
          return `<div class="yol"><b>T${i}</b><div>` + (w ? `<span class="par t${i}" style="flex:${w}">${turlar.map((c) => c.bas === c.son ? c.bas : c.bas + "–" + c.son).join(", ")}</span>` : "") +
            (top - w ? `<span class="par bekle" style="flex:${top - w}">boş</span>` : "") + `</div></div>`;
        }).join("") +
        `<p class="sonuc">${d.tur === "static" ? "Dağılım baştan belli, her çalıştırmada aynı." : "Bu bir örnek akış. Gerçekte parçayı kimin alacağı her çalıştırmada değişebilir."} Parça boyutları: ${p.map((c) => c.son - c.bas + 1).join(", ")}.</p>`;
    });
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.v) d.tur = b.dataset.v; else d.m = b.dataset.m; y(); });
    el.addEventListener("input", (e) => { d[e.target.dataset.a] = +e.target.value; y(); });
  };

  S.yaris = function (el) {
    let mod = "yok", s; const sifir = () => { s = { x: 0, a: [0, 0], r: [null, null], kilit: -1, not: "İki thread de sayac++ yapacak. Sırayı sen belirle." }; }; sifir();
    const ad = ["oku", "1 artır", "yaz", "bitti"];
    const y = bagla(el, () => {
      const bitti = s.a[0] === 3 && s.a[1] === 3;
      el.innerHTML = `<h3>İki thread, tek sayaç</h3>` + secim("Koruma", mod, [["yok", "Koruma yok"], ["critical", "critical ile"]]) +
        `<div class="kutular"><div class="kopya dis">sayac<b>${s.x}</b></div>` + [0, 1].map((i) => `<div class="kopya t${i}">T${i}'ın elinde<b>${s.r[i] === null ? "–" : s.r[i]}</b></div>`).join("") + `</div>` +
        `<div class="secim">` + [0, 1].map((i) => `<button type="button" data-t="${i}" ${s.a[i] === 3 ? "disabled" : ""}>T${i}: ${ad[s.a[i]]}</button>`).join("") + `<button type="button" data-t="s">Baştan</button></div>` +
        `<p class="sonuc" role="status">${bitti ? (s.x === 2 ? "Sonuç 2, doğru." : "Sonuç 1. İki artış yapıldı ama biri kayboldu: ikisi de aynı eski değeri okumuştu.") : s.not}</p>`;
    });
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.v) { mod = b.dataset.v; sifir(); return y(); }
      if (b.dataset.t === "s") { sifir(); return y(); }
      const i = +b.dataset.t;
      if (mod === "critical" && s.kilit >= 0 && s.kilit !== i) { s.not = `T${i} kapıda bekliyor. T${s.kilit} çıkmadan giremez.`; return y(); }
      if (s.a[i] === 0) { s.r[i] = s.x; s.kilit = i; s.not = `T${i} ${s.x} değerini okudu.`; }
      else if (s.a[i] === 1) { s.r[i]++; s.not = `T${i} elindeki değeri ${s.r[i]} yaptı. Bellek henüz değişmedi.`; }
      else { s.x = s.r[i]; s.kilit = -1; s.not = `T${i} belleğe ${s.x} yazdı.`; }
      s.a[i]++; y();
    });
  };

  S.kapsam = function (el) {
    let v = "firstprivate";
    const V = {
      private: { bas: "?", son: "?", dis: 7, n: "Kopyalar boş kâğıt gibi: başlangıç değeri belirsiz. Dışarıdaki x değişmez." },
      firstprivate: { bas: 7, son: (i) => 7 + i, dis: 7, n: "Her kopya 7 ile başlar. Kopyalar yok olur, dışarıdaki x yine 7 kalır." },
      shared: { bas: "aynı x", son: "aynı x", dis: "belirsiz", n: "Kopya yok, üçü de aynı kutuya yazar. Şansın varsa 7+0+1+2 = 10, ama yarış olduğu için garanti yok." },
      reduction: { bas: 0, son: (i) => i, dis: 10, n: "Kopyalar 0 ile başlar. Sonda 0+1+2 = 3, dışarıdaki 7'ye eklenir: 10." },
      lastprivate: { bas: "?", son: (i) => i * 3, dis: 6, n: "Son tur i = 2. Onun yazdığı 6 dışarı çıkar." }
    };
    const y = bagla(el, () => {
      const o = V[v], last = v === "lastprivate";
      el.innerHTML = `<h3>x = 7 iken ne olur?</h3>` + secim("Veri kapsamı", v, Object.keys(V).map((k) => [k, k])) +
        kod(last ? `int x = 7;\n#pragma omp parallel for num_threads(3) lastprivate(x)\nfor (int i = 0; i < 3; ++i)\n    x = 3 * i;` : `int x = 7;\n#pragma omp parallel num_threads(3) ${v === "reduction" ? "reduction(+:x)" : v + "(x)"}\nx += omp_get_thread_num();`) +
        `<div class="kutular">` + [0, 1, 2].map((i) => `<div class="kopya t${i}">T${i}: ${o.bas} →<b>${typeof o.son === "function" ? o.son(i) : o.son}</b></div>`).join("") + `<div class="kopya dis">Bölgeden sonra x<b>${o.dis}</b></div></div><p class="sonuc" role="status">${o.n}</p>`;
    });
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { v = b.dataset.v; y(); } });
  };

  S.pipeline = function (el) {
    let mod = "pipeline", bag = false;
    const y = bagla(el, () => {
      const N = 4, sat = []; let topl = 0;
      const gen = mod === "super" ? 2 : 1, E = [];
      for (let i = 0; i < N; i++) {
        let g, c, u;
        if (mod === "sira") { g = i * 3; c = g + 1; u = g + 2; }
        else {
          g = Math.floor(i / gen); c = g + 1; u = Math.max(c + 1, i ? E[i - 1] : 0);
          if (bag && i === 1) u = Math.max(u, E[0] + 1);
          while (E.filter((x) => x === u).length >= gen) u++;
        }
        E.push(u); sat.push([g, c, u]); topl = Math.max(topl, u + 1);
      }
      el.innerHTML = `<h3>Dört komut kaç çevrim sürer?</h3>` + secim("Yöntem", mod, [["sira", "Teker teker"], ["pipeline", "Pipeline"], ["super", "Superscalar (2'li)"]]) +
        `<div class="secim"><button type="button" data-b="1" aria-pressed="${bag}">2. komut 1.'nin sonucunu beklesin</button></div>` +
        sat.map((s, i) => { let h = ""; for (let t = 0; t < topl; t++) h += t === s[0] ? `<span class="par t${i}" style="flex:1">getir</span>` : t === s[1] ? `<span class="par t${i}" style="flex:1">çöz</span>` : t === s[2] ? `<span class="par t${i}" style="flex:1">yürüt</span>` : t > s[1] && t < s[2] ? `<span class="par bekle" style="flex:1">bekle</span>` : `<span class="par bos" style="flex:1"></span>`; return `<div class="yol"><b>${i + 1}. komut</b><div>${h}</div></div>`; }).join("") +
        `<p class="sonuc" role="status">Toplam <b>${topl} çevrim</b>. ${mod === "sira" ? "Bir komut tamamen bitmeden öteki başlamıyor." : mod === "pipeline" ? (bag ? "2. komut zaten bir çevrim arkada, sonucu tam zamanında bulur." : "Aynı anda üç komut üç farklı aşamada.") : bag ? "1 ve 2 birlikte yürütülemez, araya bekleme girer." : "Her çevrimde iki komut birden başlıyor."}</p>`;
    });
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.v) mod = b.dataset.v; else bag = !bag; y(); });
  };

  S.teams = function (el) {
    let v = 0; const Y = ["target", "target teams", "target teams distribute", "target teams distribute parallel for"];
    const N = ["Tek thread 9 turun hepsini yapıyor. Toplam 9 çağrı.", "3 takım kuruldu ama iş bölünmedi. Her takımın başı 9 turu da yapıyor: toplam 27 çağrı.", "Turlar takımlara bölündü. Takım içinde hâlâ tek kişi çalışıyor: toplam 9 çağrı.", "Takımın payı takım içindeki thread'lere de bölündü. Herkes çalışıyor: toplam 9 çağrı."];
    const y = bagla(el, () => {
      const is = (t, w) => v === 0 ? (t + w === 0 ? "0–8" : "") : v === 1 ? (w ? "" : "0–8") : v === 2 ? (w ? "" : `${t * 3}–${t * 3 + 2}`) : String(t * 3 + w);
      el.innerHTML = `<h3>9 tur, 3 takım, takım başına 3 thread</h3>` + secim("Yönerge", v, Y.map((a, i) => [i, "+ " + ["target", "teams", "distribute", "parallel for"][i]])) +
        kod(`#pragma omp ${Y[v]}${v ? " num_teams(3)" : ""}\nfor (int i = 0; i < 9; ++i)\n    C[i] = A[i] + B[i];`) +
        `<div class="takimlar">` + [0, 1, 2].map((t) => `<div class="takim"><b>${v ? "Takım " + t : "&nbsp;"}</b>` + [0, 1, 2].map((w) => { const s = is(t, w); return `<div class="isci ${s ? "t" + (v === 3 ? (t * 3 + w) % 8 : t) : "bos"}">${s ? "i = " + s : "boş"}</div>`; }).join("") + `</div>`).join("") + `</div><p class="sonuc" role="status">${N[v]}</p>`;
    });
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { v = +b.dataset.v; y(); } });
  };

  S.map = function (el) {
    let m = "to", is = "guncelle";
    const y = bagla(el, () => {
      const git = m === "to" || m === "tofrom", don = m === "from" || m === "tofrom";
      const ilk = [1, 2, 3], c0 = git ? ilk : ["?", "?", "?"], c1 = is === "yaz" ? [10, 20, 30] : c0.map((x) => x === "?" ? "?" : x * 10), h = don ? c1 : ilk;
      const kut = (a, d, c) => `<div class="kopya ${c}">${a}<b>${d.join(" ")}</b></div>`;
      const gereksiz = is === "yaz" && m === "tofrom";
      const iyi = don && (is === "yaz" || git) && !gereksiz;
      el.innerHTML = `<h3>y = {1, 2, 3} cihaza gidip gelirse</h3>` + secim("map türü", m, [["to", "to"], ["from", "from"], ["tofrom", "tofrom"], ["alloc", "alloc"]]) +
        `<div class="secim" role="group" aria-label="Cihazdaki işlem"><button type="button" data-i="guncelle" aria-pressed="${is === "guncelle"}">y[i] *= 10 (eskiyi kullan)</button><button type="button" data-i="yaz" aria-pressed="${is === "yaz"}">y[i] = 10*(i+1) (baştan yaz)</button></div>` +
        `<div class="kutular">${kut("Host, önce", ilk, "dis")}${kut("Cihaza varınca", c0, "t0")}${kut("Hesaptan sonra", c1, "t2")}${kut("Host, sonra", h, "dis")}</div>` +
        `<p class="sonuc" role="status">${git ? "Değerler cihaza gitti." : "Değerler gitmedi, cihazda belirsiz (?) başladı."} ${don ? "Sonuç host'a döndü." : "Sonuç host'a dönmedi, host'taki y eski hâlinde."} <b>${iyi ? "Bu iş için doğru seçim." : gereksiz ? "Sonuç doğru ama ilk değerler boşuna taşındı. from yeterdi." : "Host sonucu istiyorsa bu seçim yanlış."}</b></p>`;
    });
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.v) m = b.dataset.v; else is = b.dataset.i; y(); });
  };
})();
