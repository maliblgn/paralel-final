(function () {
  "use strict";
  const { KONULAR, SORULAR, ACIKLAMA, IKIZ, KLASIK, ANLATIM, SIM } = window;
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const SINAV = new Date(2026, 11, 30, 16, 30), ANAHTAR = "pp-final-v1", HARF = "ABCDE";
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const IK = { dogru: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', yanlis: '<path d="M6 6l12 12M18 6L6 18"/>', uyari: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.1"/>', fikir: '<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0z"/>', kitap: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>', sag: '<path d="M9 5l7 7-7 7"/>', sol: '<path d="M15 5l-7 7 7 7"/>', tema: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>' };
  const ikon = (a) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IK[a]}</svg>`;

  const KALEM = {
    halka: '<svg class="kalem" viewBox="0 0 44 44" aria-hidden="true"><path pathLength="1" d="M31 6C18 1 5 9 4 22s12 20 24 17S44 21 36 11C31 5 20 4 13 9"/></svg>',
    tik: '<svg class="kalem tik" viewBox="0 0 44 44" aria-hidden="true"><path pathLength="1" d="M5 24c4 3 8 8 11 14C20 24 28 12 41 4"/></svg>',
    carpi: '<svg class="kalem carpi" viewBox="0 0 44 44" aria-hidden="true"><path pathLength="1" d="M8 8c9 8 19 18 28 29"/><path pathLength="1" d="M36 7C27 16 17 27 7 37"/></svg>' };
  // five-bar tally, the way everyone counts on squared paper
  const cetele = (n) => { let d = "", x = 3; for (let i = 0; i < n; i++) { const k = i % 5; if (k < 4) { d += `M${x} ${3 + (i * 7) % 3}l${(i % 3) - 1} 17`; x += 5; } else { d += `M${x - 23} 19l25-14`; x += 8; } } return `<svg class="cetele" width="${Math.max(4, x)}" height="24" aria-hidden="true"><path d="${d}"/></svg>`; };

  /* ---------- text and code rendering ---------- */
  const md = (s) => esc(s).replace(/[~`]([^~`]+)[~`]/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const KEL = /\b(int|long|double|float|char|void|for|if|do|while|return|const|size_t|DWORD|HANDLE)\b/g;
  window.renk = (s) => esc(s).split("\n").map((l, i, a) => {
    const pragma = /^\s*#/.test(l) || (i && /\\\s*$/.test(a[i - 1]));
    let not = ""; const c = l.search(/\/\/|\/\* [^_]/); if (c >= 0) { not = `<span class="k-n">${l.slice(c)}</span>`; l = l.slice(0, c); }
    l = pragma ? (l ? `<span class="k-p">${l}</span>` : "") : l.replace(KEL, '<span class="k-k">$1</span>');
    return (l + not).replace(/_{4,}/g, '<span class="k-b">?</span>');
  }).join("\n");
  const pre = (s) => `<pre tabindex="0"><code>${window.renk(s)}</code></pre>`;

  const KUTU = { benzet: ["fikir", "Şöyle düşün."], tuzak: ["uyari", "Dikkat."], kitap: ["kitap", "Kaynak notu."], defter: ["uyari", "Defterdeki notu düzelttim."], duzelt: ["uyari", "Slaytta hata var."] };
  function serit(satir) {
    const [bas, ...yol] = satir;
    return `<figure class="sekil"><figcaption>${md(bas)}</figcaption>` + yol.map((y) => {
      const [ad, ...p] = y.split(" | ");
      return `<div class="yol"><b>${esc(ad)}</b><div>` + p.map((x) => { const [c, g, ...t] = x.trim().split(":"); return `<span class="par ${c}" style="flex:${+g}">${esc(t.join(":"))}</span>`; }).join("") + "</div></div>";
    }).join("") + "</figure>";
  }
  function blok(tur, arg, satir) {
    if (tur === "kod") return pre(satir.join("\n"));
    if (tur === "sim") return `<div class="sim" data-sim="${arg}"></div>`;
    if (tur === "serit") return serit(satir);
    if (tur === "tablo") {
      const h = satir.map((s) => s.split(" | "));
      return `<div class="tablo" tabindex="0" role="region" aria-label="Tablo"><table><thead><tr>${h[0].map((x) => `<th scope="col">${md(x.trim())}</th>`).join("")}</tr></thead><tbody>` +
        h.slice(1).map((r) => `<tr>${r.map((x) => `<td>${md(x.trim())}</td>`).join("")}</tr>`).join("") + "</tbody></table></div>";
    }
    const [i, ad] = KUTU[tur];
    return `<div class="kutu ${tur}">${ikon(i)}<p><b class="ad">${ad}</b> ${md(satir.join(" "))}</p></div>`;
  }
  function isle(metin) {
    const L = metin.trim().split("\n"); let out = "", p = [], li = [];
    const bosalt = () => { if (p.length) out += `<p>${md(p.join(" "))}</p>`; if (li.length) out += `<ul>${li.map((x) => `<li>${md(x)}</li>`).join("")}</ul>`; p = []; li = []; };
    for (let i = 0; i < L.length; i++) {
      const m = L[i].match(/^::(\w+)\s*(\S*)/);
      if (m) { bosalt(); const s = []; while (++i < L.length && L[i] !== "::") s.push(L[i]); out += blok(m[1], m[2], s); }
      else if (/^- /.test(L[i])) { if (p.length) bosalt(); li.push(L[i].slice(2)); }
      else if (!L[i].trim()) bosalt(); else { if (li.length) bosalt(); p.push(L[i]); }
    }
    bosalt(); return out;
  }
  const simler = (k) => $$("[data-sim]", k).forEach((e) => SIM[e.dataset.sim](e));

  /* ---------- saved state ---------- */
  const bosD = () => ({ c: {}, kuyruk: [], sira: 1, sekme: "coz", sinav: null, sec: {}, yaz: {}, kar: false, ders: "neden", okundu: {} });
  let D = bosD();
  try {
    const eski = JSON.parse(localStorage.getItem(ANAHTAR) || "{}"); D = Object.assign(D, eski);
    // Records from before answers were kept: a question whose last result was right can be shown as solved.
    if (!eski.sec) Object.keys(D.c).forEach((n) => { if (D.c[n].son) D.sec[n] = { o: (/^\d+$/.test(n) ? SORULAR[n - 1] : IKIZ[n.slice(2)]).a, sira: [0, 1, 2, 3, 4] }; });
  } catch (e) { /* start clean */ }
  const kaydet = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(D)); } catch (e) { /* private mode */ } };

  const SIRA = KONULAR.flatMap((k) => [...k.sorular, "i-" + k.id]);
  const konuOf = {}; KONULAR.forEach((k) => { k.sorular.forEach((n) => (konuOf[n] = k)); konuOf["i-" + k.id] = k; });
  const soruOf = (n) => typeof n === "number" ? Object.assign({}, SORULAR[n - 1], { e: ACIKLAMA[n].e, b: ACIKLAMA[n].b, bolum: ACIKLAMA[n].s }) : IKIZ[n.slice(2)];
  if (!SIRA.includes(D.sira)) D.sira = 1;
  // c[n]: d = right in a row, y = ever wrong, ilk = first answer was right, son = last result
  const durum = (n) => { const c = D.c[n]; return !c ? "" : c.son && !D.kuyruk.some((k) => k.n === n) ? "d" : "y"; };
  const bitti = (k) => k.sorular.every((n) => durum(n) === "d");
  const damga = (vur) => `<span class="damga${vur ? " vur" : ""}">BİTTİ</span>`;
  function isleCevap(n, dogru) {
    const c = D.c[n] || (D.c[n] = { d: 0, y: 0, ilk: dogru });
    c.son = dogru; c.d = dogru ? c.d + 1 : 0; if (!dogru) c.y = 1;
    D.kuyruk = D.kuyruk.filter((k) => k.n !== n);
    D.kuyruk.forEach((k) => k.kalan--);
    if (!dogru) D.kuyruk.push({ n, kalan: 3 }); else if (c.y && c.d < 2) D.kuyruk.push({ n, kalan: 5 });
    kaydet();
  }
  function siradaki() {
    const hazir = D.kuyruk.filter((k) => k.kalan <= 0 && k.n !== D.sira)[0];
    if (hazir) return hazir.n;
    const i = SIRA.indexOf(D.ana || D.sira), dizi = [...SIRA.slice(i + 1), ...SIRA.slice(0, i + 1)];
    const yeni = dizi.find((n) => !D.c[n]);
    if (yeni) return yeni;
    const k = D.kuyruk.find((x) => x.n !== D.sira) || D.kuyruk[0];
    return k ? k.n : null;
  }
  const karistir = (n) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- shell ---------- */
  const ana = $("#ana"), duyur = (s) => { $("#duyuru").textContent = s; };
  const SEKME = [["anlatim", "Anlatım"], ["coz", "Çöz"], ["deneme", "Deneme"], ["klasik", "Klasik"], ["son", "Son bakış"]];
  function ust() {
    $("#sekmeler").innerHTML = SEKME.map(([k, a]) => `<button type="button" data-s="${k}" ${D.sekme === k ? 'aria-current="page"' : ""}>${a}</button>`).join("");
    const t = SORULAR.filter((q) => durum(q.n) === "d").length;
    $("#ilerleme").innerHTML = `${cetele(t)}<span>${t} / 60${D.kuyruk.length ? `, ${D.kuyruk.length} tekrar` : ""}</span>`; $("#ilerleme").title = `${t} soru öğrenildi`;
  }
  const DK = 60000, UYKU = [+new Date(2026, 11, 30, 0, 30), +new Date(2026, 11, 30, 8, 30)];
  const uyanik = (t = Date.now()) => (SINAV - t - Math.max(0, UYKU[1] - Math.max(t, UYKU[0]))) / DK;
  function sayac() {
    const f = SINAV - Date.now(), dk = Math.max(0, Math.floor(f / DK)), sa = Math.floor(dk / 60), v = `${sa}:${dk % 60}`, b = $("#sayac");
    if (b.dataset.v === v) return; b.dataset.v = v;
    b.innerHTML = f > 0 ? `<span>Sınava</span> <b>${sa ? sa + " sa " : ""}${dk % 60} dk</b>` : "<b>Plan</b>";
  }
  function git(s) { D.sekme = s; kaydet(); ust(); ({ anlatim, coz, deneme, klasik, son })[s](); }
  $("#sekmeler").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { git(b.dataset.s); $(`#sekmeler [data-s=${b.dataset.s}]`).focus(); } });
  $("#tema").innerHTML = ikon("tema");
  $("#tema").addEventListener("click", () => { const r = document.documentElement, t = r.dataset.theme === "dark" ? "light" : "dark"; r.dataset.theme = t; try { localStorage.setItem("pp-tema", t); } catch (e) { /* ignore */ } });
  const Z = (g, s, d = 0) => +new Date(2026, 11, g, s, d);
  const PLAN = [
    [Z(29, 20), Z(30, 0, 30), "Bu akşam", "Konu 1–7, konu başına yaklaşık 20 dakika. Sonra yalnız yanlışlar."],
    [Z(30, 0, 30), Z(30, 8, 30), "Uyku", "8 saat. Bu da plana dahil."],
    [Z(30, 9, 30), Z(30, 12, 30), "09.30", "Konu 8–12. En çok zaman schedule, target ve map'e."],
    [Z(30, 13, 15), Z(30, 14, 15), "13.15", "60 soruluk deneme ve yanlışların tekrarı."],
    [Z(30, 14, 15), Z(30, 15, 15), "14.15", "Klasikler: Flynn, semaphore, task zinciri, GPU mesafe."],
    [Z(30, 15, 15), Z(30, 15, 45), "15.15", "Son bakış sayfası. Sonra yeni konu yok."]];
  let lafNo = 0;
  function laf() {
    const t = Math.floor((SINAV - Date.now()) / DK), u = Math.floor(uyanik()), say = (x) => x.toLocaleString("tr-TR"), m = SORULAR.filter((q) => durum(q.n) !== "d").length, L = [];
    if (t <= 0) return "Sınav saati geldi. Başarılar.";
    if (m) L.push(`Öğrenilecek ${m} soru kaldı. Uykunu çıkarınca soru başına ${say(Math.floor(u / m))} dakikan var.`);
    if (u >= 60) L.push(`Uykunu çıkarınca ${Math.floor(u / 60)} tane 60 dakikalık deneme sığar. Bir tane yeter.`, `schedule(static,50): 50 dakika çalış, 10 dakika mola. Elinde ${Math.floor(u / 60)} tur var.`);
    L.push(`8 thread'e bölebilsen ${say(Math.ceil(t / 8))} dakikada biterdi. Ne yazık ki sınava tek thread giriyorsun.`);
    return L[lafNo++ % L.length];
  }
  $("#sayac").addEventListener("click", () => {
    const n = Date.now(), d = $("#plan");
    d.innerHTML = `<h2 id="plan-baslik">Sınava kadar</h2><p class="laf" id="laf" aria-live="polite">${laf()}</p><button type="button" class="bag" id="baska">Başka türlü söyle</button><ul class="takvim">` +
      PLAN.map(([a, b, ad, ne]) => { const g = n >= b, s = n >= a && !g; return `<li class="${g ? "gecti" : s ? "simdi" : ""}"><span class="kutucuk">${g ? KALEM.tik : ""}</span><b>${ad}</b><span>${ne}${s ? ' <em>şu an buradasın</em>' : g ? '<span class="gizli"> (geçti)</span>' : ""}</span></li>`; }).join("") +
      `<li class="son"><span class="kutucuk"></span><b>16.30</b><span>Sınav.</span></li></ul><button type="button" class="dugme ana" id="plan-kapat">Tamam</button>`;
    d.showModal(); $("#plan-kapat").onclick = () => d.close(); $("#baska").onclick = () => { $("#laf").textContent = laf(); };
  });
  $("#plan").addEventListener("click", (e) => { if (e.target.id === "plan") e.target.close(); });

  /* ---------- question card ---------- */
  const govde = (q) => q.s.map(([k, t], i) => k === "k" ? pre(t) : i ? `<p>${md(t)}</p>` : `<h2 class="soru-metin" id="soru-metin" tabindex="-1">${md(t)}</h2>`).join("");
  // Options that are code read better in monospace; prose options stay as text.
  const sikMetni = (o) => /^(#pragma|map\(|schedule\(|A\[|reduction\(\+?\*?:?\w*\)$|(first|last)?private\(|shared\(|depend\(|Open|Close|Process32|GetProcess|-)/.test(o) && !/ (ve|eklemek|çağrılır)\b/.test(o) ? `<code>${esc(o)}</code>` : md(o);
  let G = null, konuCizili = null, gor = "soru";

  function coz() {
    if (G === null || G.n !== D.sira) { const v = D.sec[D.sira]; G = v ? { n: D.sira, sira: v.sira, sec: v.o, eski: D.sonc !== D.sira } : { n: D.sira, sira: karistir(5), sec: null }; }
    const k = konuOf[G.n];
    if (!$(".iki", ana)) {
      ana.innerHTML = `<nav class="ayraclar" aria-label="Konular"></nav><div class="iki defter" data-gor="${gor}"><section class="pano konu" aria-label="Konu anlatımı" tabindex="0"></section><section class="soru" aria-label="Soru"><div class="soru-ic"></div><div class="alt"></div></section></div><div class="mobil-gecis"><button type="button" data-g="konu">Konu</button><button type="button" data-g="soru">Soru</button></div>`;
      konuCizili = null;
    }
    konuSeridi(k); konuCiz(k); soruCiz(k); gorunum(gor);
  }
  function gorunum(g) { gor = g; const i = $(".iki"); if (!i) return; i.dataset.gor = g; $$(".mobil-gecis button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === g)); if (g === "konu") isaretle(false); }
  function konuSeridi(k) {
    const s = $(".ayraclar");
    s.innerHTML = KONULAR.map((x, i) => { const d = x.sorular.filter((n) => durum(n) === "d").length, y = x.sorular.some((n) => durum(n) === "y"); return `<button type="button" data-k="${x.id}" class="r${i % 6}" ${x === k ? 'aria-current="true"' : ""}><b>${i + 1}</b><span class="ad">${esc(x.kisa).replace(/(Senkroni|uygula)(?=\S)/, "$1&shy;")}</span><span class="gizli">, ${d} / ${x.sorular.length} öğrenildi${y ? ", tekrar var" : ""}</span>${bitti(x) ? KALEM.tik : `<i class="${y ? "nokta" : ""}" aria-hidden="true">${y ? "tekrar" : d + "/" + x.sorular.length}</i>`}</button>`; }).join("");
    const a = $("[aria-current]", s); if (a) s.scrollLeft = a.offsetLeft - s.offsetLeft - s.clientWidth / 2 + a.offsetWidth / 2;
  }
  function konuCiz(k) {
    const p = $(".konu");
    if (konuCizili !== k.id) {
      p.innerHTML = `<h1 class="el">${esc(k.ad)}</h1><p class="ozet">${md(k.ozet)}</p>` + k.bolumler.map((b) => `<section class="bolum" id="b-${b.id}"><p class="burasi" aria-hidden="true">bu soru buradan</p><h2>${md(b.baslik)}</h2>${isle(b.metin)}</section>`).join("") + "";
      simler(p); p.scrollTop = 0; konuCizili = k.id;
    }
    isaretle(true);
  }
  function isaretle(yumusak) {
    const p = $(".konu"), id = soruOf(G.n).bolum;
    $$(".bolum", p).forEach((b) => b.classList.toggle("isaretli", b.id === "b-" + id));
    const h = $("#b-" + id, p); if (!h) return;
    const ust = h.getBoundingClientRect().top - p.getBoundingClientRect().top + p.scrollTop - 44;
    p.scrollTo({ top: ust, behavior: yumusak && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
  }
  function soruCiz(k) {
    const q = soruOf(G.n), ikiz = typeof G.n === "string", cvp = G.sec !== null, dogru = cvp && G.sec === q.a, tekrar = D.kuyruk.some((x) => x.n === G.n);
    const ic = $(".soru-ic"), nokta = [...k.sorular, "i-" + k.id];
    ic.innerHTML = `<nav class="noktalar" aria-label="Bu konunun soruları">` + nokta.map((n) => { const d = durum(n), ad = typeof n === "string" ? "İkiz" : n; return `<button type="button" data-n="${n}" class="${d}" ${n === G.n ? 'aria-current="true"' : ""} aria-label="${typeof n === "string" ? "İkiz soru" : "Soru " + n}${d === "d" ? ", öğrenildi" : d === "y" ? ", tekrar edilecek" : ""}">${ad}</button>`; }).join("") + `</nav>` + (nokta.some((n) => D.c[n]) ? `<p class="konu-sil"><button type="button" class="bag" data-konusil>Bu konuyu baştan çöz</button>${bitti(k) && !G.damga ? damga() : ""}</p>` : "") +
      `<p class="kunye">${ikiz ? "İkiz soru. Bunu site üretti, hocanın listesinde yok." : "Soru " + G.n + " / 60"}${tekrar && !cvp ? ". Bunu daha önce kaçırdın, yeniden dene." : ""}</p>` + govde(q) +
      `<ol class="siklar" aria-label="Şıklar">` + G.sira.map((o, i) => {
        const c = !cvp ? "" : o === q.a ? "d" : o === G.sec ? "y" : "", metin = sikMetni(q.o[o]);
        return cvp ? `<li><div class="sik ${c}"><span class="harf">${HARF[i]}${c === "d" ? KALEM.halka : c === "y" ? KALEM.carpi : ""}</span><span><span class="${c === "y" ? "cizik" : ""}">${metin}</span>${c ? ` <span class="durum">${c === "d" ? "doğru cevap" : "sen bunu seçtin"}</span>` : ""}<span class="neden">${md(q.e[o])}</span></span></div></li>`
          : `<li><button type="button" class="sik" data-o="${o}"><span class="harf" aria-hidden="true">${HARF[i]}</span><span>${metin}</span></button></li>`;
      }).join("") + `</ol>` + (cvp && q.b ? (G.basit ? `<div class="basit"><p><b>Adım adım:</b></p><ol>${q.b.map((x) => `<li>${md(x)}</li>`).join("")}</ol></div>` : `<button type="button" class="dugme" data-basit>${ikon("fikir")}Hâlâ anlamadım, daha basit anlat</button>`) : "") + (cvp ? `<button type="button" class="bag yeniden" data-yeniden>Bu soruyu yeniden çöz</button>` : "") + `<div class="karalama"><button type="button" class="bag" data-kar aria-expanded="${!!D.kar}">${D.kar ? "Karalamayı kapat" : "Karalama yeri aç"}</button>${D.kar ? '<button type="button" class="bag" data-sil>Sil</button><canvas aria-label="Fareyle ya da parmakla çizebileceğin karalama alanı" role="img"></canvas>' : ""}</div>`;
    karala();
    if (cvp) $(".siklar").insertAdjacentHTML("beforebegin", `<p class="sonuc-satir ${dogru ? "d" : "y"}">${dogru ? KALEM.tik : ""}${dogru ? (D.kuyruk.some((x) => x.n === G.n) ? "Doğru! Pekişsin diye bir kez daha soracağım." : "Doğru!") : D.kuyruk.some((x) => x.n === G.n) ? "Olmadı. Birazdan yeniden soracağım." : "Olmadı."}${G.damga ? damga(true) : ""}</p>`); G.damga = false;
    $(".alt").innerHTML = `<button type="button" class="dugme" data-geri aria-label="Listedeki önceki soru">${ikon("sol")}Önceki</button><span class="kisayol">${cvp ? "Enter: sonraki" : "A–E ile de seçebilirsin"}</span><button type="button" class="dugme ${cvp ? "ana" : ""}" data-ileri>${cvp ? "Sonraki" : "Atla"}${ikon("sag")}</button>`;
  }
  /* ---------- scratch area: one drawing per question, kept until the page closes ---------- */
  const KR = {};
  function karala() {
    const cv = $(".karalama canvas"); if (!cv) return;
    const o = Math.min(2, devicePixelRatio || 1), g = cv.getContext("2d"), n = G.n; cv.width = cv.clientWidth * o; cv.height = cv.clientHeight * o;
    if (KR[n]) g.drawImage(KR[n], 0, 0, cv.width, cv.height);
    let p = null; const yer = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * o, (e.clientY - r.top) * o]; };
    cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); p = yer(e); g.fillStyle = getComputedStyle(cv).color; g.beginPath(); g.arc(p[0], p[1], 1.2 * o, 0, 7); g.fill(); e.preventDefault(); };
    cv.onpointermove = (e) => { if (!p) return; g.strokeStyle = getComputedStyle(cv).color; g.lineWidth = 2.3 * o; g.lineCap = g.lineJoin = "round"; for (const x of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) { const q = yer(x); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); p = q; } };
    cv.onpointerup = cv.onpointercancel = () => { p = null; const k = document.createElement("canvas"); k.width = cv.width; k.height = cv.height; k.getContext("2d").drawImage(cv, 0, 0); KR[n] = k; };
  }
  addEventListener("resize", () => { if (D.sekme === "coz") karala(); });
  function ac(n, odak = true, taze = false) {
    if (typeof n !== "number" && /^\d+$/.test(n)) n = +n;
    if (taze) delete D.sec[n];
    D.sira = n; G = null; if (D.sekme !== "coz") { D.sekme = "coz"; }
    kaydet(); ust(); coz(); $(".soru-ic").scrollTop = 0; if (odak) { const m = $("#soru-metin"); if (m) m.focus({ preventScroll: true }); }
  }
  function cevapla(o) {
    if (!G || G.sec !== null || G.siliniyor) return;
    const k = konuOf[G.n], onceden = bitti(k);
    const q = soruOf(G.n); G.sec = o; D.sec[G.n] = { o, sira: G.sira }; D.sonc = G.n;
    if (!D.kuyruk.some((k) => k.n === G.n)) D.ana = G.n;
    isleCevap(G.n, o === q.a); G.damga = !onceden && bitti(k); const konuBitti = G.damga; ust(); konuSeridi(k); soruCiz(k);
    duyur(o === q.a ? "Doğru cevap." + (konuBitti ? " Bu konu bitti." : "") : "Yanlış. Doğru cevap: " + q.o[q.a]);
    const s = $(".sonuc-satir"), ic = $(".soru-ic"); ic.scrollTop += s.getBoundingClientRect().top - ic.getBoundingClientRect().top - 32;
    $("[data-ileri]").focus({ preventScroll: true });
  }
  // The answers are already gone from the record; the eraser only shows it.
  function silgi(k, ilk) {
    const g = G, n = $(".noktalar"), son = () => { if (G !== g) return; if (D.sekme === "coz") ac(ilk); else { D.sira = ilk; G = null; kaydet(); ust(); } duyur(k.ad + " konusu sıfırlandı."); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return son();
    g.siliniyor = true; n.insertAdjacentHTML("beforeend", '<span class="silgi" aria-hidden="true"></span>');
    const w = Math.min(n.clientWidth, $$("button", n).length * 46), t = 800, e = n.lastElementChild;
    e.animate([0, .2, .4, .6, .8, 1].map((x, i) => ({ transform: `translate(${x * w - 40}px, ${i % 2 ? 9 : -5}px) rotate(${i % 2 ? -4 : -12}deg)` })), { duration: t, easing: "linear", fill: "both" });
    $$("button", n).forEach((x) => setTimeout(() => { x.className = ""; }, t * Math.min(1, (x.offsetLeft - n.offsetLeft + 30) / w)));
    const d = $(".konu-sil .damga"); if (d) d.remove();
    setTimeout(son, t + 60);
  }
  function ileri() {
    if (G.sec === null || G.eski) { const i = SIRA.indexOf(G.n); return ac(SIRA[(i + 1) % SIRA.length]); }
    const n = siradaki(); if (n !== null) return ac(n, true, true);
    ana.innerHTML = `<div class="tek"><h1 class="el">Defter doldu.</h1><p class="tam">${cetele(60)}</p><p class="giris">60 sorunun hepsi tamam, tekrar bekleyen yok. Şimdi süreli denemede kendini ölç, sonra klasik sorulara geç.</p><div class="sirali"><button type="button" class="dugme ana" data-git="deneme">Denemeye geç</button><button type="button" class="dugme" data-git="klasik">Klasik sorular</button></div></div>`;
  }
  ana.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || b.closest(".sim")) return; const d = b.dataset;
    if (d.ders) { D.ders = d.ders; kaydet(); return anlatim(true); }
    if ("okudum" in d) { D.okundu[D.ders] = 1; const s = ANLATIM[ANLATIM.findIndex((x) => x.id === D.ders) + 1]; if (s) D.ders = s.id; kaydet(); return anlatim(true); }
    if (d.k) { const k = KONULAR.find((x) => x.id === d.k); return ac(k.sorular.find((n) => durum(n) !== "d") || k.sorular[0]); }
    if ("yeniden" in d) return ac(G.n, true, true);
    if ("konusil" in d) {
      if (!d.emin) { d.emin = 1; b.textContent = "Emin misin? Cevaplar silinir"; return; }
      const k = konuOf[G.n], hepsi = [...k.sorular, "i-" + k.id];
      hepsi.forEach((n) => { delete D.c[n]; delete D.sec[n]; delete KR[n]; }); D.kuyruk = D.kuyruk.filter((x) => !hepsi.includes(x.n)); if (hepsi.includes(D.ana)) D.ana = null;
      kaydet(); b.disabled = true; return silgi(k, hepsi[0]);
    }
    if (d.n) return ac(d.n); if (d.o !== undefined) return cevapla(+d.o); if (d.g) return gorunum(d.g); if (d.git) return git(d.git);
    if ("kar" in d) { D.kar = !D.kar; kaydet(); soruCiz(konuOf[G.n]); if (D.kar) $(".karalama canvas").scrollIntoView({ block: "nearest" }); return $("[data-kar]").focus({ preventScroll: true }); }
    if ("sil" in d) { delete KR[G.n]; return karala(); }
    if ("mola" in d) { basla = Date.now(); return molaCiz(); }
    if ("basit" in d) { G.basit = true; soruCiz(konuOf[G.n]); const x = $(".basit"); x.scrollIntoView({ block: "nearest" }); $("[data-ileri]").focus({ preventScroll: true }); return duyur(x.textContent); }
    if ("ileri" in d) return ileri(); if ("geri" in d) { const i = SIRA.indexOf(G.n); return ac(SIRA[(i - 1 + SIRA.length) % SIRA.length]); }
    if (d.dn) return denemeBasla(+d.dn); if (d.ds !== undefined) { D.sinav.yer = +d.ds; D.sinav.sor = false; kaydet(); return sinavCiz(true); }
    if (d.dc !== undefined) { D.sinav.cvp[D.sinav.yer] = +d.dc; kaydet(); sinavCiz(); return $(`[data-dc="${d.dc}"]`).focus(); }
    if ("dbitir" in d) { const bos = D.sinav.q.length - Object.keys(D.sinav.cvp).length; if (bos && !D.sinav.sor) { D.sinav.sor = true; sinavCiz(); return $("[data-dbitir]").focus(); } return denemeBitir(); }
    if ("dyeni" in d) { D.sinav = null; kaydet(); return deneme(); }
    if ("yazdir" in d) return window.print();
    if ("sifirla" in d) { if (!d.emin) { d.emin = 1; b.textContent = "Emin misin? Bütün cevaplar silinir"; return; } const { yaz, ders, okundu } = D; D = Object.assign(bosD(), { yaz, ders, okundu }); D.sekme = "son"; G = null; kaydet(); ust(); return son(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || $("#plan").open || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.closest(".sim")) return;
    const i = "abcde".indexOf(e.key.toLowerCase()) >= 0 && e.key.length === 1 ? "abcde".indexOf(e.key.toLowerCase()) : "12345".indexOf(e.key), tus = i >= 0 && e.key.length === 1;
    if (D.sekme === "coz" && $(".iki")) {
      if (tus) { cevapla(G.sira[i]); e.preventDefault(); }
      else if (e.key === "Enter" && G.sec !== null && e.target.tagName !== "BUTTON") { e.preventDefault(); ileri(); }
      else if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.target.closest("pre,.tablo,.sekmeler")) { e.preventDefault(); $(e.key === "ArrowRight" ? "[data-ileri]" : "[data-geri]").click(); }
    } else if (D.sekme === "deneme" && D.sinav && !D.sinav.bitti) {
      const S = D.sinav;
      if (tus) { S.cvp[S.yer] = S.s[S.yer][i]; kaydet(); sinavCiz(); }
      else if (e.key === "ArrowRight" && S.yer < S.q.length - 1) { S.yer++; kaydet(); sinavCiz(true); } else if (e.key === "ArrowLeft" && S.yer > 0) { S.yer--; kaydet(); sinavCiz(true); }
    }
  });

  const kagitUst = (n, sag) => `<div class="kagit-ust"><p class="sag-not">${sag}</p><p class="ders">PARALEL PROGRAMLAMA DENEME SINAVI</p><p>${n} soru, ${n} dakika. Şıkların yeri karışıktır.</p></div>`;
  /* ---------- mock exam ---------- */
  function deneme() {
    if (D.sinav) return D.sinav.bitti ? sonucCiz() : sinavCiz();
    ana.innerHTML = `<div class="tek"><h1 class="el">Kâğıtlar dağıtılıyor</h1><p class="giris">Hangi sınavı istersin? Açıklamalar sınav bitene kadar gizli. Sayfayı kapatsan da süre işler.</p><div class="kagitlar"><button type="button" class="kagit" data-dn="60"><b>60 soru</b><span>60 dakika. Listenin tamamı, gerçek prova.</span></button><button type="button" class="kagit" data-dn="20"><b>20 soru</b><span>20 dakika. Her konudan en az bir tane.</span></button></div></div>`;
  }
  function denemeBasla(n) {
    let q = SORULAR.map((x) => x.n);
    if (n < 60) { q = []; const h = KONULAR.map((k) => karistir(k.sorular.length).map((i) => k.sorular[i])); for (let r = 0; q.length < n; r++) for (const i of karistir(12)) if (h[i][r] && q.length < n) q.push(h[i][r]); }
    q = karistir(q.length).map((i) => q[i]);
    D.sinav = { q, s: q.map(() => karistir(5)), cvp: {}, yer: 0, son: Date.now() + n * 60000, bitti: false }; kaydet(); sinavCiz(true);
  }
  const kalan = () => { const s = Math.max(0, Math.round((D.sinav.son - Date.now()) / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  function sinavCiz(odak) {
    const S = D.sinav, q = soruOf(S.q[S.yer]), bos = S.q.length - Object.keys(S.cvp).length;
    ana.innerHTML = `<div class="tek sinavda">${kagitUst(S.q.length, `<span>Kalan süre</span> <b id="kalan" role="timer" aria-label="Kalan süre">${kalan()}</b>`)}<div class="sinav-ust"><span class="el">Soru ${S.yer + 1}</span><button type="button" class="dugme" data-dbitir>${S.sor && bos ? `${bos} soru boş, yine de bitir` : "Sınavı bitir"}</button></div>` +
      `<nav class="noktalar" aria-label="Sınav soruları">${S.q.map((_, i) => `<button type="button" data-ds="${i}" class="${S.cvp[i] !== undefined ? "secildi" : ""}" ${i === S.yer ? 'aria-current="true"' : ""} aria-label="${i + 1}. soru${S.cvp[i] !== undefined ? ", cevaplandı" : ", boş"}">${i + 1}</button>`).join("")}</nav>` +
      govde(q) + `<ol class="siklar" aria-label="Şıklar">${S.s[S.yer].map((o, i) => `<li><button type="button" class="sik ${S.cvp[S.yer] === o ? "secili" : ""}" aria-pressed="${S.cvp[S.yer] === o}" data-dc="${o}"><span class="harf" aria-hidden="true">${HARF[i]}</span><span>${sikMetni(q.o[o])}</span></button></li>`).join("")}</ol>` +
      `<div class="sirali"><button type="button" class="dugme" data-ds="${S.yer - 1}" ${S.yer ? "" : "disabled"}>${ikon("sol")}Önceki</button><button type="button" class="dugme ana" data-ds="${S.yer + 1}" ${S.yer < S.q.length - 1 ? "" : "disabled"}>Sonraki${ikon("sag")}</button></div></div>`;
    if (odak) $("#soru-metin").focus({ preventScroll: true });
  }
  function denemeBitir() {
    const S = D.sinav; S.bitti = true;
    S.q.forEach((n, i) => { const c = S.cvp[i]; if (c !== undefined) { D.sec[n] = { o: c, sira: S.s[i] }; isleCevap(n, c === soruOf(n).a); } else if (!D.kuyruk.some((k) => k.n === n)) D.kuyruk.push({ n, kalan: 0 }); });
    kaydet(); ust(); if (D.sekme === "deneme") sonucCiz();
  }
  function sonucCiz() {
    const S = D.sinav, ok = (i) => S.cvp[i] === soruOf(S.q[i]).a, d = S.q.filter((_, i) => ok(i)).length;
    const kp = KONULAR.map((k) => { const i = S.q.map((n, x) => [n, x]).filter(([n]) => konuOf[n] === k); return { k, t: i.length, d: i.filter(([, x]) => ok(x)).length }; }).filter((x) => x.t).sort((a, b) => a.d / a.t - b.d / b.t);
    ana.innerHTML = `<div class="tek sinavda">${kagitUst(S.q.length, `<span>NOTU</span> <b class="not">${Math.round(100 * d / S.q.length)}${KALEM.halka}</b>`)}<h1 class="el">${S.q.length} soruda ${d} doğru</h1><p class="giris">${d === S.q.length ? "Hepsi doğru." : "En zayıf konu en üstte. Yanlış ve boş bıraktıkların tekrar listesine eklendi."}</p><h2>Konulara göre</h2>` +
      kp.map((x) => `<div class="konu-puan"><span>${esc(x.k.kisa)}</span><span class="olcek" aria-hidden="true"><i style="width:${100 * x.d / x.t}%"></i></span><span>${x.d} / ${x.t}</span><button type="button" data-n="${S.q.find((n, i) => konuOf[n] === x.k && !ok(i)) || x.k.sorular[0]}" aria-label="${esc(x.k.kisa)} konusuna git">Konuya git</button></div>`).join("") +
      (d < S.q.length ? `<h2>Yanlış ve boşlar</h2>${yanlisListe(S.q.filter((_, i) => !ok(i)))}` : "") + `<h2>Yeniden</h2><button type="button" class="dugme ana" data-dyeni>Yeni deneme</button></div>`;
  }
  const yanlisListe = (l) => `<ul>${l.map((n) => { const q = soruOf(n); return `<li><b>${typeof n === "string" ? "İkiz" : "Soru " + n}:</b> ${md(q.s[0][1])} <b>Cevap:</b> ${sikMetni(q.o[q.a])} <button type="button" class="bag yazdirma" data-n="${n}">Aç</button></li>`; }).join("")}</ul>`;

  /* ---------- lessons ---------- */
  function anlatim(odak) {
    const i = Math.max(0, ANLATIM.findIndex((x) => x.id === D.ders)), a = ANLATIM[i], ok = D.okundu, sonr = ANLATIM[i + 1], ders = ANLATIM.filter((x) => !x.ek);
    ana.innerHTML = `<div class="defter anlat"><nav class="dersler" aria-label="Dersler"><p class="el">${ders.filter((x) => ok[x.id]).length} / ${ders.length} okundu</p>` +
      ANLATIM.map((x, j) => `<button type="button" data-ders="${x.id}" ${x === a ? 'aria-current="true"' : ""}><b>${x.ek ? "+" : j + 1}</b><span>${esc(x.ad)}</span>${ok[x.id] ? KALEM.tik + '<span class="gizli">, okundu</span>' : ""}</button>`).join("") +
      `</nav><article class="pano konu" tabindex="0" aria-label="Ders metni"><h1 class="el" id="ders-ad" tabindex="-1">${a.ek ? "" : i + 1 + ". "}${esc(a.ad)}</h1><p class="ozet">${md(a.ozet)}</p>` +
      a.bolumler.map(([b, m]) => `<section class="bolum"><h2>${md(b)}</h2>${isle(m)}</section>`).join("") +
      `<section class="bolum"><h2>Anladın mı?</h2><p>Önce kendin cevapla, sonra tıkla.</p>${a.sor.map(([s, c]) => `<details class="cevapli"><summary>${md(s)}</summary><p>${md(c)}</p></details>`).join("")}</section>` +
      `<div class="sirali ders-alt"><button type="button" class="dugme ana" data-okudum>${sonr ? "Okudum, sonraki ders" : "Okudum"}${sonr ? ikon("sag") : ""}</button>${a.konu ? `<button type="button" class="dugme" data-k="${a.konu}">Bu konudan soru çöz</button>` : ""}</div></article></div>`;
    simler($(".anlat"));
    const n = $(".dersler"), s = $("[aria-current]", n); n.scrollLeft = s.offsetLeft - n.offsetLeft - 60;
    if (odak) $("#ders-ad").focus({ preventScroll: true });
  }

  /* ---------- open-ended questions ---------- */
  function klasik() {
    const gr = [...new Set(KLASIK.map((k) => k.grup))];
    ana.innerHTML = `<div class="tek"><h1 class="el">Klasik sorular</h1><p class="giris">Sınavın listede olmayan üçte biri için. Geçen yılın soruları ve hocanın kodlarından çıkarılmış benzerleri. Önce kendin yaz, sonra çözümü aç.</p>` + gr.map((g) => `<h2>${g}</h2>` + KLASIK.filter((k) => k.grup === g).map((k) =>
      `<details class="klasik" data-id="${k.id}"><summary>${esc(k.baslik)}<span>${k.puan ? k.puan + " puan " : ""}${ikon("sag")}</span></summary><div class="ic">${isle(k.soru)}${k.ornek ? pre(k.kod) : ""}<label class="etiket" for="y-${k.id}">Senin cevabın</label><textarea id="y-${k.id}" spellcheck="false">${esc(D.yaz[k.id] || "")}</textarea><button type="button" class="dugme" data-coz="${k.id}" aria-expanded="false" aria-controls="c-${k.id}">Çözümü göster</button><div class="cozum" id="c-${k.id}" hidden></div></div></details>`).join("")).join("") + "</div>";
    $$("textarea", ana).forEach((t) => t.addEventListener("input", () => { D.yaz[t.id.slice(2)] = t.value; kaydet(); }));
    $$("[data-coz]", ana).forEach((b) => b.addEventListener("click", () => {
      const k = KLASIK.find((x) => x.id === b.dataset.coz), c = $("#c-" + k.id), ac = c.hidden;
      if (ac) c.innerHTML = isle(k.cozum) + (k.kod && !k.ornek ? pre(k.kod) : "") + (k.beklenen && !k.ornek ? `<p class="etiket">Ekran çıktısı</p>${pre(k.beklenen)}` : "") + `<p class="etiket">Cevabında bunlar var mı?</p><ul class="olcut">${k.olcut.map((o) => `<li><label><input type="checkbox"><span>${md(o)}</span></label></li>`).join("")}</ul>`;
      c.hidden = !ac; b.setAttribute("aria-expanded", ac); b.textContent = ac ? "Çözümü gizle" : "Çözümü göster";
    }));
  }

  /* ---------- last look ---------- */
  function son() {
    const y = SIRA.filter((n) => D.kuyruk.some((k) => k.n === n));
    ana.innerHTML = `<div class="tek"><h1 class="el">Kopya kâğıdı</h1><p class="giris">Cebine değil, aklına koymak için. Sınavdan hemen önce yalnız bunu oku.</p><p class="yazdirma"><button type="button" class="dugme" data-yazdir>Yazdır</button></p><h2>Hâlâ tekrar bekleyenler</h2>${y.length ? yanlisListe(y) : `<p>${Object.keys(D.c).length ? "Tekrar bekleyen soru yok." : "Henüz soru çözmedin. Yanlış yaptıkların burada birikecek."}</p>`}<h2>Konu konu</h2><div class="kartlar">${KONULAR.map((k, i) => `<section class="kart"><h3>${i + 1}. ${esc(k.kisa)}</h3><ul>${k.kart.map((x) => `<li>${md(x)}</li>`).join("")}</ul></section>`).join("")}</div><p class="yazdirma"><button type="button" class="bag" data-sifirla>Soru cevaplarımı sıfırla</button></p></div>`;
  }

  let basla = Date.now(), sonHareket = Date.now();
  ["pointerdown", "keydown", "wheel"].forEach((t) => addEventListener(t, () => { const n = Date.now(); if (n - sonHareket > 5 * DK) { basla = n; molaCiz(); } sonHareket = n; }, { passive: true }));
  function molaCiz() {
    const a = $(".soru .alt"), v = $(".mola"), gerek = a && Date.now() - basla >= 50 * DK;
    if (gerek && !v) a.insertAdjacentHTML("beforebegin", `<p class="mola" role="status">50 dakika oldu. Kalemi bırak, 5 dakika mola. <button type="button" class="bag" data-mola>Tamam</button></p>`); else if (!gerek && v) v.remove();
  }
  setInterval(() => { sayac(); molaCiz(); if (D.sinav && !D.sinav.bitti) { if (Date.now() >= D.sinav.son) denemeBitir(); else { const k = $("#kalan"); if (k) k.textContent = kalan(); } } }, 1000);
  sayac(); if (!SEKME.some((s) => s[0] === D.sekme)) D.sekme = "coz"; git(D.sekme);
})();
