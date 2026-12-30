(function () {
  "use strict";
  const { KONULAR, SORULAR, ACIKLAMA, IKIZ, KLASIK, ANLATIM, IZLE, KARTLAR, IKILI, SIM, HOCA } = window;
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const SINAV = new Date(2026, 11, 30, 16, 30), ANAHTAR = "pp-final-v1", HARF = "ABCDE";
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const IK = { dogru: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', yanlis: '<path d="M6 6l12 12M18 6L6 18"/>', uyari: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.1"/>', fikir: '<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0z"/>', kitap: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>', silgi: '<path d="M8 19h12M14.5 5l5 5-9 9H8l-4-4z"/><path d="M9.5 10l5 5"/>', liste: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1"/>', yeniden: '<path d="M5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.5 3.5V8H9"/>', kalem: '<path d="M4 20l1.2-4.5L16 4.7l3.3 3.3L8.5 18.8z"/>', sag: '<path d="M9 5l7 7-7 7"/>', sol: '<path d="M15 5l-7 7 7 7"/>', tema: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>' };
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
  const bosD = () => ({ c: {}, kuyruk: [], sira: 1, sekme: "coz", sinav: null, sec: {}, yaz: {}, kar: false, ders: "neden", okundu: {}, hoca: "sert", pr: { bol: "izle", izle: {}, kart: {}, ikili: {} } });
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
  D.kuyruk = D.kuyruk.filter((k) => !(D.c[k.n] && D.c[k.n].son)); // older records queued corrected questions once more
  // c[n]: d = right in a row, y = ever wrong, ilk = first answer was right, son = last result
  const durum = (n) => { const c = D.c[n]; return !c ? "" : c.son ? "d" : "y"; };
  const bitti = (k) => k.sorular.every((n) => durum(n) === "d");
  const damga = (vur) => `<span class="damga${vur ? " vur" : ""}" aria-hidden="true">BİTTİ</span>`;
  // Wrong and not put right yet, or left blank in the mock exam.
  const acik = () => SIRA.filter((n) => durum(n) !== "d" && D.kuyruk.some((k) => k.n === n));
  const yanlis = () => SIRA.filter((n) => durum(n) === "y").length;
  function isleCevap(n, dogru) {
    const c = D.c[n] || (D.c[n] = { d: 0, y: 0, ilk: dogru });
    c.son = dogru; c.d = dogru ? c.d + 1 : 0; if (!dogru) c.y = 1;
    D.kuyruk = D.kuyruk.filter((k) => k.n !== n);
    if (!dogru) D.kuyruk.push({ n });
    kaydet();
  }
  // Next unanswered question in list order. Wrong ones never come back by themselves: D.tur is the round the reader starts.
  function siradaki() {
    if (D.tur && D.tur.length) return D.tur.shift();
    const i = SIRA.indexOf(D.sira);
    return [...SIRA.slice(i + 1), ...SIRA.slice(0, i + 1)].find((n) => !D.c[n]) || null;
  }
  const karistir = (n) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- shell ---------- */
  const ana = $("#ana"), duyur = (s) => { $("#duyuru").textContent = s; };
  const SEKME = [["anlatim", "Anlatım"], ["coz", "Çöz"], ["pratik", "Pratik"], ["deneme", "Deneme"], ["klasik", "Klasik"], ["son", "Son bakış"]];
  function ust() {
    $("#sekmeler").innerHTML = SEKME.map(([k, a]) => `<button type="button" data-s="${k}" ${D.sekme === k ? 'aria-current="page"' : ""}>${a.replace(" bakış", "<span> bakış</span>")}</button>`).join("");
    const t = SORULAR.filter((q) => durum(q.n) === "d").length;
    $("#ilerleme").innerHTML = `${cetele(t)}<span>${t} / 60${yanlis() ? `, ${yanlis()} yanlış` : ""}</span>`; $("#ilerleme").title = `${t} soru öğrenildi`;
  }
  const DK = 60000, UYKU = [+new Date(2026, 11, 30, 0, 30), +new Date(2026, 11, 30, 8, 30)];
  const uyanik = (t = Date.now()) => (SINAV - t - Math.max(0, UYKU[1] - Math.max(t, UYKU[0]))) / DK;
  function sayac() {
    const f = SINAV - Date.now(), dk = Math.max(0, Math.floor(f / DK)), sa = Math.floor(dk / 60), v = `${sa}:${dk % 60}`, b = $("#sayac");
    if (b.dataset.v === v) return; b.dataset.v = v;
    b.innerHTML = f > 0 ? `<span>Sınava</span> <b>${sa ? sa + " sa " : ""}${dk % 60} dk</b>` : "<b>Plan</b>";
  }
  function git(s) { D.sekme = s; kaydet(); ust(); ({ anlatim, coz: dolu() ? defterDolu : coz, pratik, deneme, klasik, son })[s](); hocaKoy(s); }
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
  let GERI = null; // what the last section reset removed, until something is answered
  let G = null, konuCizili = null, gor = "soru";

  function coz() {
    if (G === null || G.n !== D.sira) { const v = D.sec[D.sira]; G = v ? { n: D.sira, sira: v.sira, sec: v.o, eski: D.sonc !== D.sira } : { n: D.sira, sira: karistir(5), sec: null }; }
    const k = konuOf[G.n];
    if (!$(".iki", ana)) {
      ana.innerHTML = `<nav class="ayraclar" aria-label="Konular"></nav><div class="iki defter" data-gor="${gor}"><section class="pano konu" aria-label="Konu anlatımı" tabindex="0"></section><section class="soru" aria-label="Soru"><div class="soru-ic"></div><div class="alt"></div></section></div><div class="mobil-gecis"><button type="button" data-g="konu">Konu</button><button type="button" data-g="soru">Soru</button></div>`;
      konuCizili = null; let boy = ""; // only the outer size counts: fitting changes the inside and must not start itself again
      new ResizeObserver(() => { const ic = $(".soru-ic"), b = ic && ic.offsetWidth + "x" + ic.offsetHeight; if (G && $(".panel") && b !== boy) { boy = b; sigdir(); } }).observe($(".soru-ic"));
    }
    konuSeridi(k); konuCiz(k); soruCiz(k); gorunum(gor);
  }
  function gorunum(g) { gor = g; const i = $(".iki"); if (!i) return; i.dataset.gor = g; $$(".mobil-gecis button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === g)); if (g === "konu") isaretle(false); }
  function konuSeridi(k) {
    const s = $(".ayraclar");
    s.innerHTML = KONULAR.map((x, i) => { const d = x.sorular.filter((n) => durum(n) === "d").length, y = x.sorular.some((n) => durum(n) === "y"); return `<button type="button" data-k="${x.id}" class="r${i % 6}" ${x === k ? 'aria-current="true"' : ""}><b>${i + 1}</b><span class="ad">${esc(x.kisa).replace(/(Senkroni|uygula)(?=\S)/, "$1&shy;")}</span><span class="gizli">, ${d} / ${x.sorular.length} öğrenildi${y ? ", yanlışın var" : ""}</span>${bitti(x) ? KALEM.tik : `<i class="${y ? "nokta" : ""}" aria-hidden="true">${y ? "yanlış" : d + "/" + x.sorular.length}</i>`}</button>`; }).join("");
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
    const q = soruOf(G.n), ikiz = typeof G.n === "string", cvp = G.sec !== null;
    const ic = $(".soru-ic"), nokta = [...k.sorular, "i-" + k.id];
    const kisa = q.o.every((o) => o.replace(/[~`*]/g, "").length <= 24);
    ic.innerHTML = `<nav class="noktalar" aria-label="Bu konunun soruları">` + nokta.map((n) => { const d = durum(n), ad = typeof n === "string" ? "İkiz" : n; return `<button type="button" data-n="${n}" class="${d}" ${n === G.n ? 'aria-current="true"' : ""} aria-label="${typeof n === "string" ? "İkiz soru" : "Soru " + n}${d === "d" ? ", öğrenildi" : d === "y" ? ", yanlış yaptın" : ""}">${ad}</button>`; }).join("") +
      (GERI && (GERI.id === k.id || GERI.id === "hepsi") ? `<button type="button" class="mini geri" data-geral>${ikon("yeniden")}<span>Geri al</span></button>` : `<button type="button" class="mini" data-konusil ${nokta.some((n) => D.c[n]) ? "" : "disabled"} aria-label="Bu bölümü sıfırla" title="Bu bölümdeki cevaplarını temizler, soruları baştan çözersin">${ikon("silgi")}<span>Bu bölümü sıfırla</span></button>`) + `</nav>` +
      `<p class="kunye">${ikiz ? "İkiz soru, siteye ait" : "Soru " + G.n + " / 60"}</p>` + govde(q) +
      `<ol class="siklar ${kisa ? "kisa" : ""}" aria-label="Şıklar">` + G.sira.map((o, i) => {
        const c = !cvp ? "" : o === q.a ? "d" : o === G.sec ? "y" : "diger";
        return `<li class="${c}"><button type="button" class="sik ${c}" ${cvp ? "data-neden" : "data-o"}="${o}"><span class="harf" aria-hidden="true">${HARF[i]}${c === "d" ? KALEM.halka : c === "y" ? KALEM.carpi : ""}</span><span><span class="${c === "y" ? "cizik" : ""}">${sikMetni(q.o[o])}</span>${c === "d" ? '<span class="gizli"> doğru cevap</span>' : c === "y" ? '<span class="gizli"> senin seçimin, yanlış</span>' : ""}</span></button></li>`;
      }).join("") + `</ol><section class="panel" aria-label="Açıklama"></section>`;
    $$(".soru .damga").forEach((x) => x.remove()); if (bitti(k)) $(".soru").insertAdjacentHTML("beforeend", damga(G.damga));
    G.damga = false; if (!G.goster) G.goster = cvp ? "neden" : D.kar ? "kar" : "";
    panelCiz(); sigdir();
    $(".alt").innerHTML = `<button type="button" class="dugme" data-geri aria-label="Listedeki önceki soru">${ikon("sol")}<span>Önceki</span></button><button type="button" class="dugme dar" data-g="konu">${ikon("kitap")}Konu</button>${cvp ? `<button type="button" class="dugme" data-yeniden aria-label="Bu soruyu yeniden çöz">${ikon("yeniden")}<span>Yeniden çöz</span></button>` : '<span class="kisayol">A–E ile de seçebilirsin</span>'}<button type="button" class="dugme ${cvp ? "ana" : ""}" data-ileri>${cvp ? "Sonraki" : "Atla"}${ikon("sag")}</button>`;
  }
  /* The panel under the options: reasons, simple steps or the scratch area. g is "", "neden", "adim", "kar" or an option number. */
  function panelIc(g) {
    const q = soruOf(G.n), harf = (o) => HARF[G.sira.indexOf(o)], satir = (o, sinif, ad) => `<p class="${sinif}"><b>${ad}</b> ${md(q.e[o])}</p>`, h = D.hoca !== "yok", kac = String(G.n).length + (parseInt(G.n, 10) || 0);
    if (g === "adim") return (h ? `<p><b>Şayet hâlâ anlamadıysan:</b></p>` : "") + `<ol class="adim">${q.b.map((x) => `<li>${md(x)}</li>`).join("")}</ol>`;
    if (g === "kar") return `<canvas aria-label="Fareyle ya da parmakla çizebileceğin karalama alanı" role="img"></canvas><button type="button" class="mini" data-sil>${ikon("silgi")}Sil</button>`;
    if (g === "hepsi") return "";
    if (typeof g === "number" && g !== q.a && g !== G.sec) return satir(g, "", h ? `Şayet ${harf(g)} deseydin:` : harf(g) + " neden yanlış?");
    if (!g || G.sec === null) return h ? `<p>${esc(G.laf || (G.laf = HOCA.soz("coz", D.hoca === "sert")))}</p>` : "";
    if (h && G.sec === q.a) return satir(q.a, "d", [`Şayet ${harf(q.a)} dediysen aferin:`, `Şayet ${harf(q.a)} dedin, doğru dedin:`][kac % 2]);
    return (G.sec !== q.a ? satir(G.sec, "y", h ? `${D.hoca === "sert" ? "Lan dangalak! " : ""}Şayet ${harf(G.sec)} dediysen:` : `Sen ${harf(G.sec)} dedin.`) : "") + satir(q.a, "d", `Doğrusu ${harf(q.a)}.`);
  }
  function panelBas(g) {
    const q = soruOf(G.n), cvp = G.sec !== null, dogru = G.sec === q.a, dg = (k, i, a) => `<button type="button" class="mini" data-p="${k}" aria-pressed="${g === k}">${ikon(i)}<span>${a}</span></button>`;
    return (cvp ? `<p class="sonuc-satir ${dogru ? "d" : "y"}">${dogru ? KALEM.tik : ""}${dogru ? "Doğru!" : "Olmadı."}</p>` : "") +
      `<div class="araclar">${cvp && G.az ? dg("hepsi", "liste", "Tüm şıklar") : ""}${cvp && q.b ? dg("adim", "fikir", "Daha basit") : ""}${dg("kar", "kalem", "Karalama")}</div>`;
  }
  function panelCiz() {
    const p = $(".panel"), g = G.goster;
    p.innerHTML = `<div class="panel-bas">${panelBas(g)}</div><div class="panel-ic">${panelIc(g)}</div>${D.hoca !== "yok" ? '<button type="button" class="hoca" data-hoca aria-label="Hocaya tıkla"></button>' : ""}`; hocaCiz();
    $$("[data-neden]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.neden === g)); $(".soru-ic").toggleAttribute("data-az", !!G.az && G.sec !== null && g !== "hepsi"); karala();
  }
  /* Pick the roomiest density at which the question fits together with its longest explanation. Every possible answer is
     measured beforehand, so nothing moves or changes size when an option is picked. If even the tightest one is too tall,
     the other options fold away after answering (data-az) and "Tüm şıklar" brings them back. */
  function sigdir() {
    const ic = $(".soru-ic"), p = $(".panel"); if (!p || !ic.clientHeight) return;
    const g = G, q = soruOf(g.n), yan = [0, 1, 2, 3, 4].filter((o) => o !== q.a), ust = ic.scrollTop, li = $$(".siklar > li"), ilk = li.map((x) => x.className);
    const kur = (sec, gs) => { G = Object.assign({}, g, { sec, az: ic.hasAttribute("data-az") }); p.innerHTML = `<div class="panel-bas">${panelBas("neden")}</div><div class="panel-ic">${panelIc(gs)}</div>`; };
    
    const sigar = (hepsi) => { p.style.minHeight = "0"; let m = 0, ok = true;
      for (const [o, x] of hepsi) { kur(o, x); if (ic.hasAttribute("data-az")) li.forEach((e, i) => { e.className = [q.a, o].includes(g.sira[i]) ? "" : "diger"; }); p.style.flex = "none"; m = Math.max(m, p.offsetHeight); p.style.flex = ""; if (ic.scrollHeight > ic.clientHeight) ok = false; }
      p.style.minHeight = m + "px"; return ok; };
    const tam = [...yan.map((o) => [o, "neden"]), ...(q.b ? [[yan[0], "adim"]] : [])];
    ic.style.overflowY = "hidden"; // a scrollbar would narrow the text and change the result
    ic.removeAttribute("data-az"); ic.toggleAttribute("data-hoca", D.hoca !== "yok"); let s = 0, az = false;
    const ara = (h, son = 5) => { for (; s < son; s++) { ic.dataset.sik = s; if (sigar(h)) return true; } s = son - 1; return false; };
    if (ic.hasAttribute("data-hoca") && !ara(tam, 4)) { ic.removeAttribute("data-hoca"); s = 0; } // no room for him: the question comes first
    if (!ic.hasAttribute("data-hoca") && !ara(tam)) {
      az = true; s = 0; ara([[null, ""]]);
      if (g.sec !== null) { ic.dataset.az = ""; ara(tam); }
    }
    li.forEach((e, i) => { e.className = ilk[i]; }); G = g; G.az = az; const mh = p.style.minHeight; panelCiz(); p.style.minHeight = mh; hocaCiz(); ic.style.overflowY = ""; ic.scrollTop = ust;
  }
  document.fonts.ready.then(() => { if (D.sekme === "coz" && G) sigdir(); });
  /* ---------- scratch area: one drawing per question, kept until the page closes ---------- */
  const KR = {};
  function karala() {
    const cv = $(".panel canvas"); if (!cv) return;
    const o = Math.min(2, devicePixelRatio || 1), g = cv.getContext("2d"), n = G.n; cv.width = cv.clientWidth * o; cv.height = cv.clientHeight * o;
    if (KR[n]) g.drawImage(KR[n], 0, 0);
    let p = null; const yer = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * o, (e.clientY - r.top) * o]; };
    cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); p = yer(e); g.fillStyle = getComputedStyle(cv).color; g.beginPath(); g.arc(p[0], p[1], 1.2 * o, 0, 7); g.fill(); e.preventDefault(); };
    cv.onpointermove = (e) => { if (!p) return; g.strokeStyle = getComputedStyle(cv).color; g.lineWidth = 2.3 * o; g.lineCap = g.lineJoin = "round"; for (const x of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) { const q = yer(x); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); p = q; } };
    cv.onpointerup = cv.onpointercancel = () => { p = null; const k = document.createElement("canvas"); k.width = Math.max(cv.width, KR[n] ? KR[n].width : 0); k.height = Math.max(cv.height, KR[n] ? KR[n].height : 0); const kg = k.getContext("2d"); if (KR[n]) { kg.drawImage(KR[n], 0, 0); kg.clearRect(0, 0, cv.width, cv.height); } kg.drawImage(cv, 0, 0); KR[n] = k; };
  }
  function ac(n, odak = true, taze = false) {
    if (typeof n !== "number" && /^\d+$/.test(n)) n = +n;
    if (taze) delete D.sec[n];
    D.sira = n; G = null; if (D.sekme !== "coz") { D.sekme = "coz"; }
    kaydet(); ust(); coz(); $(".soru-ic").scrollTop = 0; if (odak) { const m = $("#soru-metin"); if (m) m.focus({ preventScroll: true }); }
  }
  function cevapla(o) {
    if (!G || G.sec !== null || G.siliniyor) return;
    const k = konuOf[G.n], onceden = bitti(k);
    GERI = null; const q = soruOf(G.n); G.sec = o; G.goster = "neden"; G.poz = o === q.a ? "dogru" : "yanlis"; D.sec[G.n] = { o, sira: G.sira }; D.sonc = G.n;
    isleCevap(G.n, o === q.a); G.damga = !onceden && bitti(k); const konuBitti = G.damga; if (konuBitti) G.poz = "bitti"; G.canli = true; ust(); konuSeridi(k); soruCiz(k);
    duyur(o === q.a ? "Doğru cevap." + (konuBitti ? " Bu konu bitti." : "") : "Yanlış. Doğru cevap: " + q.o[q.a]);
    const ic = $(".soru-ic"); if (ic.scrollHeight > ic.clientHeight + 1) ic.scrollTop = ic.scrollHeight;
    $("[data-ileri]").focus({ preventScroll: true });
  }
  // The answers are already gone from the record; the eraser only shows it.
  function silgi(k, ilk) {
    const g = G, n = $(".noktalar"), son = () => { if (G !== g) return; if (D.sekme === "coz") ac(ilk); else { D.sira = ilk; G = null; kaydet(); ust(); } if (D.sekme === "coz") hocaSoyle("silgi", "silgi"); duyur(k.ad + " bölümü sıfırlandı. Geri al düğmesiyle dönebilirsin."); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return son();
    g.siliniyor = true; n.insertAdjacentHTML("beforeend", '<span class="silgi" aria-hidden="true"></span>');
    const w = Math.min(n.clientWidth, $$("[data-n]", n).length * 46), t = 800, e = n.lastElementChild;
    e.animate([0, .2, .4, .6, .8, 1].map((x, i) => ({ transform: `translate(${x * w - 40}px, ${i % 2 ? 9 : -5}px) rotate(${i % 2 ? -4 : -12}deg)` })), { duration: t, easing: "linear", fill: "both" });
    $$("[data-n]", n).forEach((x) => setTimeout(() => { x.className = ""; }, t * Math.min(1, (x.offsetLeft - n.offsetLeft + 30) / w)));
    const d = $(".soru .damga"); if (d) d.remove();
    setTimeout(son, t + 60);
  }
  function ileri() {
    if (G.sec === null || G.eski) { const i = SIRA.indexOf(G.n); return ac(SIRA[(i + 1) % SIRA.length]); }
    const n = siradaki(); if (n !== null) return ac(n, true, true);
    defterDolu(); $("#bitis-ad").focus({ preventScroll: true });
  }
  // Every question answered, none being retried: the question tab opens on the empty page.
  const dolu = () => SIRA.every((n) => D.c[n]) && !!D.sec[D.sira] && !(D.tur && D.tur.length);
  function defterDolu() {
    const y = acik().length, soz = HOCA.soz("cimer", D.hoca === "sert"); G = null; clearTimeout(hocaZ);
    ana.innerHTML = `<div class="tek bitis"><h1 class="gizli" id="bitis-ad" tabindex="-1">Bütün soruları çözdün</h1>${D.hoca === "yok" ? `<p class="giris">${esc(soz)}</p>` : `<div class="hoca-yan kenar"><p class="hbalon" role="status">${esc(soz)}</p><button type="button" class="hoca tam" data-hoca aria-label="Hocaya tıkla">${HOCA.ciz("klasik")}</button></div>`}<div class="sirali"><button type="button" class="dugme ana" data-hepsisil>${ikon("silgi")}CİMER'e yaz, hepsini sıfırla</button>${y ? `<button type="button" class="dugme" data-tur>Yanlışlarımı çöz (${y})</button>` : ""}<button type="button" class="dugme" data-bak>Cevaplarıma bak</button></div></div>`;
  }
  ana.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || b.closest(".sim")) return; const d = b.dataset;
    if (d.pr) { pratikBas(d.pr, d.deger); return d.pr === "yer" ? P.uyari ? hocaKoy("pratik", "yanlis", HOCA.soz("yanlis", D.hoca === "sert")) : hocaKoy("pratik", "dogru", HOCA.soz("dogru", D.hoca === "sert")) : hocaKoy("pratik"); }
    if (d.ders) { D.ders = d.ders; kaydet(); anlatim(true); return hocaKoy("anlatim"); }
    if ("okudum" in d) { D.okundu[D.ders] = 1; const s = ANLATIM[ANLATIM.findIndex((x) => x.id === D.ders) + 1]; if (s) D.ders = s.id; kaydet(); anlatim(true); return hocaKoy("anlatim", "dogru", HOCA.soz("dogru", D.hoca === "sert")); }
    if (d.k || d.n) D.tur = null;
    if (d.k) { const k = KONULAR.find((x) => x.id === d.k); return ac(k.sorular.find((n) => durum(n) !== "d") || k.sorular[0]); }
    if ("yeniden" in d) { const n = G.n; delete D.c[n]; delete KR[n]; D.kuyruk = D.kuyruk.filter((x) => x.n !== n); ac(n, true, true); return hocaSoyle("silgi", "silgi"); }
    if ("konusil" in d) {
      const k = konuOf[G.n], hepsi = [...k.sorular, "i-" + k.id], al = (o) => Object.fromEntries(hepsi.filter((n) => o[n]).map((n) => [n, o[n]]));
      GERI = { id: k.id, n: G.n, c: al(D.c), sec: al(D.sec), kuyruk: D.kuyruk.filter((x) => hepsi.includes(x.n)) };
      hepsi.forEach((n) => { delete D.c[n]; delete D.sec[n]; delete KR[n]; }); D.kuyruk = D.kuyruk.filter((x) => !hepsi.includes(x.n));
      kaydet(); b.disabled = true; return silgi(k, hepsi[0]);
    }
    if (d.n) return ac(d.n); if (d.o !== undefined) return cevapla(+d.o); if (d.g) return gorunum(d.g); if (d.git) return git(d.git);
    if ("tur" in d) { D.tur = acik(); return ac(D.tur.shift(), true, true); }
    if ("hepsisil" in d) {
      GERI = { id: "hepsi", n: D.sira, c: D.c, sec: D.sec, kuyruk: D.kuyruk };
      D.c = {}; D.sec = {}; D.kuyruk = []; D.tur = null; Object.keys(KR).forEach((n) => delete KR[n]);
      ac(SIRA[0]); const g = G;
      setTimeout(() => { if (G === g && g.sec === null) hocaSoyle("silgi", "silgi"); }, 150); // the new page is measured once first, which redraws the panel
      return duyur("Bütün cevapların sıfırlandı. Geri al düğmesiyle dönebilirsin.");
    }
    if ("bak" in d) return ac(SIRA[0]);
    if ("geral" in d) { const g = GERI; GERI = null; Object.assign(D.c, g.c); Object.assign(D.sec, g.sec); D.kuyruk.push(...g.kuyruk); if (g.id === "hepsi") { D.sira = g.n; git("coz"); } else ac(g.n); return duyur("Cevapların geri geldi."); }
    if ("hoca" in d) return hocaTikla();
    if (d.hocadil) { D.hoca = d.hocadil; kaydet(); return git("son"); }
    if (d.neden !== undefined) { G.goster = G.goster === +d.neden ? "neden" : +d.neden; panelCiz(); return duyur($(".panel-ic").textContent); }
    if (d.p) { G.goster = G.goster === d.p ? (G.sec === null ? "" : "neden") : d.p; if (d.p === "kar" && G.sec === null) { D.kar = G.goster === "kar"; kaydet(); } panelCiz(); sigdir(); const f = $(`[data-p=${d.p}]`); f.focus({ preventScroll: true }); if (d.p === "kar" && G.goster === "kar") f.scrollIntoView({ block: "nearest" }); else if (d.p !== "kar") duyur($(".panel-ic").textContent); return; }
    if ("sil" in d) { delete KR[G.n]; return karala(); }
    if ("mola" in d) { basla = Date.now(); return molaCiz(); }
    if ("ileri" in d) return ileri(); if ("geri" in d) { const i = SIRA.indexOf(G.n); return ac(SIRA[(i - 1 + SIRA.length) % SIRA.length]); }
    if (d.dn) { denemeBasla(+d.dn); return hocaKoy("deneme"); } if (d.ds !== undefined) { D.sinav.yer = +d.ds; D.sinav.sor = false; kaydet(); return sinavCiz(true); }
    if (d.dc !== undefined) { D.sinav.cvp[D.sinav.yer] = +d.dc; kaydet(); sinavCiz(); return $(`[data-dc="${d.dc}"]`).focus(); }
    if ("dbitir" in d) { const bos = D.sinav.q.length - Object.keys(D.sinav.cvp).length; if (bos && !D.sinav.sor) { D.sinav.sor = true; sinavCiz(); return $("[data-dbitir]").focus(); } return denemeBitir(); }
    if ("dyeni" in d) { D.sinav = null; kaydet(); deneme(); return hocaKoy("deneme"); }
    if ("yazdir" in d) return window.print();
    if ("sifirla" in d) { if (!d.emin) { d.emin = 1; b.textContent = "Emin misin? Bütün cevaplar silinir"; return; } const { yaz, ders, okundu, pr, hoca } = D; D = Object.assign(bosD(), { yaz, ders, okundu, pr, hoca }); D.sekme = "son"; G = null; GERI = null; kaydet(); ust(); return son(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || $("#plan").open || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.closest(".sim")) return;
    const i = "abcde".indexOf(e.key.toLowerCase()) >= 0 && e.key.length === 1 ? "abcde".indexOf(e.key.toLowerCase()) : "12345".indexOf(e.key), tus = i >= 0 && e.key.length === 1;
    if (D.sekme === "coz" && $(".iki")) {
      if (tus) { if (G.sec === null) cevapla(G.sira[i]); else $(`[data-neden="${G.sira[i]}"]`).click(); e.preventDefault(); }
      else if (e.key === "Enter" && G.sec !== null && e.target.tagName !== "BUTTON") { e.preventDefault(); ileri(); }
      else if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.target.closest("pre,.tablo,.sekmeler")) { e.preventDefault(); $(e.key === "ArrowRight" ? "[data-ileri]" : "[data-geri]").click(); }
    } else if (D.sekme === "pratik" && D.pr.bol === "izle" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const b = $(`.pr-alt [data-deger="${e.key === "ArrowRight" ? 1 : -1}"]`); if (b && !b.disabled) { e.preventDefault(); b.click(); }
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
    S.q.forEach((n, i) => { const c = S.cvp[i]; if (c !== undefined) { D.sec[n] = { o: c, sira: S.s[i] }; isleCevap(n, c === soruOf(n).a); } else if (!D.kuyruk.some((k) => k.n === n)) D.kuyruk.push({ n }); });
    kaydet(); ust(); if (D.sekme === "deneme") { sonucCiz(); hocaKoy("deneme"); }
  }
  function sonucCiz() {
    const S = D.sinav, ok = (i) => S.cvp[i] === soruOf(S.q[i]).a, d = S.q.filter((_, i) => ok(i)).length;
    const kp = KONULAR.map((k) => { const i = S.q.map((n, x) => [n, x]).filter(([n]) => konuOf[n] === k); return { k, t: i.length, d: i.filter(([, x]) => ok(x)).length }; }).filter((x) => x.t).sort((a, b) => a.d / a.t - b.d / b.t);
    ana.innerHTML = `<div class="tek sinavda">${kagitUst(S.q.length, `<span>NOTU</span> <b class="not">${Math.round(100 * d / S.q.length)}${KALEM.halka}</b>`)}<h1 class="el">${S.q.length} soruda ${d} doğru</h1><p class="giris">${d === S.q.length ? "Hepsi doğru." : "En zayıf konu en üstte. Yanlış ve boş bıraktıkların Son bakış sayfasındaki listeye eklendi."}</p><h2>Konulara göre</h2>` +
      kp.map((x) => `<div class="konu-puan"><span>${esc(x.k.kisa)}</span><span class="olcek" aria-hidden="true"><i style="width:${100 * x.d / x.t}%"></i></span><span>${x.d} / ${x.t}</span><button type="button" data-n="${S.q.find((n, i) => konuOf[n] === x.k && !ok(i)) || x.k.sorular[0]}" aria-label="${esc(x.k.kisa)} konusuna git">Konuya git</button></div>`).join("") +
      (d < S.q.length ? `<h2>Yanlış ve boşlar</h2>${yanlisListe(S.q.filter((_, i) => !ok(i)))}` : "") + `<h2>Yeniden</h2><button type="button" class="dugme ana" data-dyeni>Yeni deneme</button></div>`;
  }
  const yanlisListe = (l) => `<ul>${l.map((n) => { const q = soruOf(n); return `<li><b>${typeof n === "string" ? "İkiz" : "Soru " + n}:</b> ${md(q.s[0][1])} <b>Cevap:</b> ${sikMetni(q.o[q.a])} <button type="button" class="bag yazdirma" data-n="${n}">Aç</button></li>`; }).join("")}</ul>`;

  /* ---------- the teacher in the margin ----------
     On the question page he stands beside the panel and says the explanation. Elsewhere he takes the empty margin,
     or a row at the top when there is none, so he never covers text. */
  const hareketsiz = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let hocaZ = 0, hocaP = "";
  function hocaCanlan(e, poz) {
    const s = $("svg", e); if (!s || hareketsiz()) return;
    s.animate(poz === "yanlis" ? [0, -8, 7, -4, 0].map((x) => ({ transform: `translateX(${x}px)` })) : ["dogru", "bitti"].includes(poz) ? [0, -14, 0, -6, 0].map((y) => ({ transform: `translateY(${y}px)` })) : [{ transform: "translateY(6px)" }, { transform: "none" }], { duration: 400, easing: "cubic-bezier(.23, 1, .32, 1)" });
  }
  function hocaCiz(poz) {
    const e = $(".panel .hoca"); if (!e) return;
    const p = poz || (G.sec === null ? "coz" : G.poz || (G.sec === soruOf(G.n).a ? "dogru" : "yanlis"));
    const b = $(".panel-ic"); b.style.top = ""; e.style.top = "0"; e.classList.add("tam");
    const bas = $(".panel-bas").offsetHeight, yer = $(".panel").clientHeight - bas, tam = e.offsetHeight + 4 <= yer;
    e.innerHTML = HOCA.ciz(p, !tam); e.classList.toggle("tam", tam);
    // Keep him right beside his words: the bubble is centred on his face and its tail points at it.
    const boy = e.offsetHeight, ust = tam ? 4 : yer - boy, yuz = ust + boy * (tam ? .36 : .5);
    e.style.top = bas + ust + "px";
    // Shifted with top, not margin: sigdir() has already measured the panel, so its height must not change.
    if (!$("canvas", b)) { const by = b.offsetHeight, y0 = b.offsetTop - bas, y = Math.max(y0, Math.min(yuz - by / 2, yer - by - 3)); b.style.top = y - y0 + "px"; b.style.setProperty("--uc", Math.max(12, Math.min(by - 26, yuz - y - 7)) + "px"); }
    if (G.canli || poz) { G.canli = false; hocaCanlan(e, p); }
  }
  function hocaKoy(sekme, poz, soz) {
    clearTimeout(hocaZ); const eski = $(".hoca-yan:not(.bitis > *)"); if (eski) eski.remove();
    if (sekme === "coz" || D.hoca === "yok") return;
    hocaP = poz || (sekme === "deneme" && D.sinav && D.sinav.bitti ? "son" : sekme);
    if (sekme === "deneme" && !poz && D.sinav && D.sinav.bitti) { const S = D.sinav, y = S.q.filter((n, i) => S.cvp[i] === soruOf(n).a).length / S.q.length; hocaP = y >= .85 ? "bitti" : y >= .5 ? "dogru" : "yanlis"; soz = HOCA.soz(y >= .85 ? "iyi" : y >= .5 ? "orta" : "kotu", D.hoca === "sert"); }
    const kap = sekme === "anlatim" ? $(".anlat") : ana, ic = sekme === "anlatim" ? $(".anlat .konu") : $(".tek"); if (!ic) return;
    const kr = ic.getBoundingClientRect(), en = Math.max(...[...ic.children].filter((x) => !x.matches(sekme === "pratik" ? ".hoca-yan, .secim" : ".hoca-yan")).map((x) => x.getBoundingClientRect().right)), alt = Math.max(...[...ic.children].map((x) => x.getBoundingClientRect().bottom));
    const bos = kr.right - en - 16, asagi = sekme === "pratik" ? kr.bottom - alt - 14 : 0, h = document.createElement("div");
    const tur = innerWidth > 900 && bos >= 150 ? "kenar" : asagi >= 150 && (innerWidth > 900 || D.pr.bol !== "izle") ? "dip" : sekme === "pratik" ? "" : "satirda"; if (!tur) return;
    h.className = "hoca-yan " + tur; if (tur === "kenar") h.style.width = Math.min(230, bos) + "px"; if (tur === "dip") h.style.height = Math.min(200, asagi) + "px";
    h.innerHTML = `<p class="hbalon" role="status">${esc(soz || HOCA.soz(sekme === "pratik" ? D.pr.bol : sekme, D.hoca === "sert"))}</p><button type="button" class="hoca tam" data-hoca aria-label="Hocaya tıkla">${HOCA.ciz(hocaP, tur === "satirda")}</button>`;
    if (tur === "satirda") ic.prepend(h); else kap.append(h);
    if (poz) hocaCanlan($(".hoca", h), poz);
  }
  function hocaSoyle(poz, soz, sonra = 5000) {
    if (D.hoca === "yok") return; clearTimeout(hocaZ); const L = HOCA.soz(soz, D.hoca === "sert");
    if (D.sekme === "coz" && !$(".bitis")) {
      const p = $(".panel-ic"); if (!p || !$(".soru-ic").hasAttribute("data-hoca")) return;
      const g = G; if (g.goster !== "kar") p.innerHTML = `<p>${esc(L)}</p>`; hocaCiz(poz);
      hocaZ = setTimeout(() => { if (G === g && $(".panel")) { const mh = $(".panel").style.minHeight; panelCiz(); $(".panel").style.minHeight = mh; } }, sonra);
    } else { const h = $(".hoca-yan"); if (!h) return; $(".hbalon", h).textContent = L; $(".hoca", h).innerHTML = HOCA.ciz(poz, h.classList.contains("satirda")); hocaCanlan($(".hoca", h), poz); const s = D.sekme; hocaZ = setTimeout(() => { if (D.sekme !== s) return; if (s !== "coz") return hocaKoy(s); if ($(".bitis")) { $(".hbalon", h).textContent = HOCA.soz("cimer", D.hoca === "sert"); $(".hoca", h).innerHTML = HOCA.ciz("klasik"); } }, sonra); }
  }
  const hocaTikla = () => hocaSoyle("tikla", "tikla", 4000);
  // His eyes follow the pointer, and he falls asleep after two quiet minutes.
  addEventListener("pointermove", (e) => { $$(".hoca .bebek").forEach((b) => { const r = b.getBoundingClientRect(), a = Math.atan2(e.clientY - r.top, e.clientX - r.left); b.setAttribute("transform", `translate(${(Math.cos(a) * 2.6).toFixed(1)} ${(Math.sin(a) * 1.8).toFixed(1)})`); }); }, { passive: true });
  let hocaUyku = 0; const uyan = () => { clearTimeout(hocaUyku); hocaUyku = setTimeout(() => { if (!document.hidden) hocaSoyle("uyku", "uyku", 20000); }, 120000); };
  ["pointerdown", "keydown", "wheel"].forEach((t) => addEventListener(t, uyan, { passive: true })); uyan();
  let hocaR = 0; addEventListener("resize", () => { clearTimeout(hocaR); hocaR = setTimeout(() => { if (D.sekme !== "coz") hocaKoy(D.sekme); }, 200); });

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

  /* ---------- practice: watch the code, flash cards, look-alike pairs ---------- */
  const P = { kod: 0, adim: 0, deste: null, arka: false, ikili: 0, sira: null, gecti: [], uyari: "" };
  function pratik(odak) {
    const b = D.pr.bol, say = (k) => Object.keys(D.pr[k]).length, eski = $(".pratik"), y = eski ? eski.scrollTop : 0;
    ana.innerHTML = `<div class="tek pratik"><nav class="secim pr-bol" aria-label="Pratik türü">${[["izle", "Kodu izle", IZLE.length], ["kart", "Ezber kartları", KARTLAR.length], ["ikili", "Karıştırılan ikililer", IKILI.length]].map(([k, a, n]) => `<button type="button" data-pr="bol" data-deger="${k}" aria-pressed="${k === b}">${a} <small>${say(k)}/${n}</small></button>`).join("")}</nav>${{ izle: izleCiz, kart: kartCiz, ikili: ikiliCiz }[b]()}</div>`;
    $(".pratik").scrollTop = y; const l = $(".pr-kod"), s = l && $("[aria-pressed=true]", l); if (s) l.scrollLeft = s.offsetLeft - 40;
    if (odak) { const x = $(odak) || $(".pr-alt button:not(:disabled)"); if (x) x.focus({ preventScroll: true }); }
  }
  const prD = (k, v, a, sinif = "dugme", ek = "") => `<button type="button" class="${sinif}" data-pr="${k}" data-deger="${v}" ${ek}>${a}</button>`;
  function izleCiz() {
    const K = IZLE[P.kod], a = K.adim[P.adim], son = P.adim === K.adim.length - 1, ad = (i) => K.adlar ? K.adlar[i] : "T" + i, kisa = (i) => K.kisa ? K.kisa[i] : "T" + i;
    return `<div class="secim pr-kod" role="group" aria-label="Kodlar">${IZLE.map((x, i) => `<button type="button" data-pr="kod" data-deger="${i}" aria-pressed="${i === P.kod}">${esc(x.ad)}${D.pr.izle[x.id] ? ' <span class="oldu">✓</span><span class="gizli"> izlendi</span>' : ""}</button>`).join("")}</div>
      <div class="sahne"><pre class="izle-kod"><code>${window.renk(K.kod).split("\n").map((l, i) => { const t = a[0].map((x, j) => x === i ? `<i class="t${j}">${kisa(j)}</i>` : "").join(""); return `<span class="sat ${t ? "var" : ""}"><span class="kim">${t}</span><span>${l || " "}</span></span>`; }).join("")}</code></pre>
      <div class="izle-yan"><p class="deg">${esc(a[2])}</p><div class="isciler">${a[1].map((t, j) => `<div class="t${j} ${a[0][j] === null ? "yok" : ""}"><b>${ad(j)}</b><span>${esc(t) || "yok"}</span></div>`).join("")}</div>
      <p class="izle-not" role="status">${esc(a[3])}${son ? ` <b>Ekranda: ${esc(K.cikti || K.sonuc)}</b>` : ""}</p>
      <div class="pr-alt">${prD("adim", -1, ikon("sol") + "Geri", "dugme", P.adim ? "" : "disabled")}<span>${P.adim + 1} / ${K.adim.length}</span>${son ? prD("kod", (P.kod + 1) % IZLE.length, "Sonraki kod" + ikon("sag"), "dugme ana") : prD("adim", 1, "İleri" + ikon("sag"), "dugme ana")}</div></div></div>`;
  }
  function kartCiz() {
    if (!P.deste) { P.deste = karistir(KARTLAR.length).filter((i) => !D.pr.kart[i]); P.arka = false; }
    const n = KARTLAR.length, k = KARTLAR[P.deste[0]], b = n - P.deste.length;
    if (!k) return `<h1 class="el">Deste bitti.</h1><p class="giris">${n} kartın hepsini bildin. İstersen baştan karıştır.</p><div class="pr-alt">${prD("karis", 1, "Desteyi baştan karıştır", "dugme ana")}</div>`;
    return `<div class="deste"><p class="kalan">${b} kart bildin, ${P.deste.length} kart kaldı.</p><button type="button" class="ekart ${P.arka ? "arka" : ""}" data-pr="cevir"><small>${k[0]}</small><span>${md(P.arka ? k[2] : k[1])}</span></button>
      <div class="pr-alt">${P.arka ? prD("bildim", 0, "Bir daha göster") + prD("bildim", 1, "Biliyordum", "dugme ana") : prD("cevir", 1, "Cevabı göster", "dugme ana")}</div></div>`;
  }
  function ikiliCiz() {
    const K = IKILI[P.ikili]; if (!P.sira) { P.sira = karistir(K[2].length); P.gecti = []; P.uyari = ""; }
    const s = K[2][P.sira[P.gecti.length]], kutu = (y) => `<div class="ikutu"><h3>${esc(K[y])}</h3><ul>${P.gecti.map((i) => K[2][i]).filter((x) => x[1] === y).map((x) => `<li>${esc(x[0])}</li>`).join("")}</ul></div>`;
    return `<div class="secim pr-kod" role="group" aria-label="İkililer">${IKILI.map((x, i) => `<button type="button" data-pr="ikili" data-deger="${i}" aria-pressed="${i === P.ikili}">${esc(x[0])} / ${esc(x[1])}${D.pr.ikili[i] ? ' <span class="oldu">✓</span><span class="gizli"> tamam</span>' : ""}</button>`).join("")}</div>
      <div class="ikilik">${s ? `<p class="cumle"><span>${esc(s[0])}</span></p><div class="pr-alt ort">${prD("yer", 0, esc(K[0]))}${prD("yer", 1, esc(K[1]))}</div><p class="uyari" role="status">${P.uyari}</p>` : `<p class="cumle bitti" role="status">${esc(K[3])}</p><div class="pr-alt ort">${prD("ikili", P.ikili, "Bir daha")}${prD("ikili", (P.ikili + 1) % IKILI.length, "Sonraki ikili" + ikon("sag"), "dugme ana")}</div><p class="uyari"></p>`}<div class="ikutular">${kutu(0)}${kutu(1)}</div></div>`;
  }
  function pratikBas(k, v) {
    if (k === "bol") { D.pr.bol = v; kaydet(); return pratik(`[data-pr=bol][data-deger=${v}]`); }
    if (k === "kod") { P.kod = +v; P.adim = 0; return pratik('.pr-alt [data-deger="1"]'); }
    if (k === "adim") { const K = IZLE[P.kod]; P.adim = Math.max(0, Math.min(K.adim.length - 1, P.adim + +v)); if (P.adim === K.adim.length - 1) { D.pr.izle[K.id] = 1; kaydet(); } return pratik(+v > 0 ? ".pr-alt .ana" : '.pr-alt [data-deger="-1"]:not(:disabled)'); }
    if (k === "cevir") { P.arka = !P.arka; pratik(".pr-alt .ana"); return duyur($(".ekart span").textContent); }
    if (k === "bildim") { const i = P.deste.shift(); if (+v) { D.pr.kart[i] = 1; kaydet(); } else P.deste.splice(Math.min(4, P.deste.length), 0, i); P.arka = false; pratik(".pr-alt .ana"); return duyur(($(".ekart span") || $("h1")).textContent); }
    if (k === "karis") { D.pr.kart = {}; P.deste = null; kaydet(); return pratik(".pr-alt .ana"); }
    if (k === "ikili") { P.ikili = +v; P.sira = null; return pratik(".pr-alt button"); }
    const K = IKILI[P.ikili], i = P.sira[P.gecti.length];
    if (K[2][i][1] === +v) { P.gecti.push(i); P.uyari = ""; if (P.gecti.length === K[2].length) { D.pr.ikili[P.ikili] = 1; kaydet(); } } else P.uyari = "Tersi. Bir daha dene.";
    pratik(P.gecti.length === K[2].length ? ".pr-alt .ana" : `.pr-alt [data-deger="${v}"]`);
  }

  /* ---------- open-ended questions ---------- */
  // Code on the left of each row, its comment on the right; a trailing /* */ is used where the line ends with a backslash.
  function satirli(kod) {
    const l = kod.split("\n").map((x) => { const m = x.match(/^(.*?) (?:\/\/ (.*)|\/\* (.*) \*\/ (\\))$/); return m ? [m[1] + (m[4] ? " \\" : ""), m[2] || m[3]] : [x, ""]; });
    const r = window.renk(l.map((x) => x[0]).join("\n")).split("\n");
    return `<pre class="satirli" tabindex="0"><code>${l.map((x, i) => `<span class="ks"><span>${r[i] || " "}</span>${x[1] ? `<span class="yor">// ${esc(x[1])}</span>` : ""}</span>`).join("")}</code></pre>`;
  }
  const ikiYan = (k) => `<div class="yan"><div class="yan-sol"><h3>Yapısı</h3><ol>${k.yapi.map((x) => `<li>${md(x)}</li>`).join("")}</ol><h3>Anlatım</h3>${isle(k.cozum)}</div><div class="yan-sag"><h3>Soru</h3>${isle(k.soru)}<h3>Kod</h3>${satirli(k.kod)}${k.beklenen ? `<p class="etiket">Ekran çıktısı</p>${pre(k.beklenen)}` : ""}<details class="cevapli" ${D.yaz[k.id] ? "open" : ""}><summary>Kendin yaz</summary><textarea id="y-${k.id}" aria-label="Senin cevabın" spellcheck="false">${esc(D.yaz[k.id] || "")}</textarea><p class="etiket">Cevabında bunlar var mı?</p><ul class="olcut">${k.olcut.map((o) => `<li><label><input type="checkbox"><span>${md(o)}</span></label></li>`).join("")}</ul></details></div></div>`;
  function klasik() {
    const ih = "Çıkması ihtimal", grup = (k) => k.ihtimal ? ih : k.grup, gr = [ih, ...new Set(KLASIK.map((k) => k.grup))];
    const sirali = [...KLASIK].sort((a, b) => (a.ihtimal || 99) - (b.ihtimal || 99));
    ana.innerHTML = `<div class="tek klasikler"><h1 class="el">Klasik sorular</h1><p class="giris">Sınavın listede olmayan üçte biri için. Geçen yılın soruları ve hocanın kodlarından çıkarılmış benzerleri. Önce kendin yaz, sonra çözümü aç.</p>` + gr.map((g) => `<h2>${g}</h2>` + (g === ih ? "<p>Derste çözülenler ve sınav için adı geçenler. Solda yapısı ve anlatımı, sağda soru ve satır satır açıklamalı kod.</p>" : "") + sirali.filter((k) => grup(k) === g).map((k) =>
      `<details class="klasik" data-id="${k.id}"><summary>${esc(k.baslik)}<span>${[k.ihtimal && k.grup, k.puan && k.puan + " puan"].filter(Boolean).join(", ")} ${ikon("sag")}</span></summary><div class="ic">${k.yapi ? ikiYan(k) : `${isle(k.soru)}${k.ornek ? pre(k.kod) : ""}<label class="etiket" for="y-${k.id}">Senin cevabın</label><textarea id="y-${k.id}" spellcheck="false">${esc(D.yaz[k.id] || "")}</textarea><button type="button" class="dugme" data-coz="${k.id}" aria-expanded="false" aria-controls="c-${k.id}">Çözümü göster</button><div class="cozum" id="c-${k.id}" hidden></div>`}</div></details>`).join("")).join("") + "</div>";
    $$("textarea", ana).forEach((t) => t.addEventListener("input", () => { D.yaz[t.id.slice(2)] = t.value; kaydet(); }));
    $$("[data-coz]", ana).forEach((b) => b.addEventListener("click", () => {
      const k = KLASIK.find((x) => x.id === b.dataset.coz), c = $("#c-" + k.id), ac = c.hidden;
      if (ac) c.innerHTML = isle(k.cozum) + (k.kod && !k.ornek ? pre(k.kod) : "") + (k.beklenen && !k.ornek ? `<p class="etiket">Ekran çıktısı</p>${pre(k.beklenen)}` : "") + `<p class="etiket">Cevabında bunlar var mı?</p><ul class="olcut">${k.olcut.map((o) => `<li><label><input type="checkbox"><span>${md(o)}</span></label></li>`).join("")}</ul>`;
      c.hidden = !ac; b.setAttribute("aria-expanded", ac); b.textContent = ac ? "Çözümü gizle" : "Çözümü göster"; if (ac) hocaSoyle("klasik", "cozum", 7000);
    }));
  }

  /* ---------- last look ---------- */
  function son() {
    const y = acik();
    ana.innerHTML = `<div class="tek"><h1 class="el">Kopya kâğıdı</h1><p class="giris">Cebine değil, aklına koymak için. Sınavdan hemen önce yalnız bunu oku.</p><p class="yazdirma"><button type="button" class="dugme" data-yazdir>Yazdır</button></p><h2>Yanlış ve boş bıraktıkların</h2>${y.length ? `<p class="yazdirma"><button type="button" class="dugme" data-tur>Yanlışlarımı çöz</button></p>` + yanlisListe(y) : `<p>${Object.keys(D.c).length ? "Yanlışın yok." : "Henüz soru çözmedin. Yanlış yaptıkların burada birikecek."}</p>`}<h2>Konu konu</h2><div class="kartlar">${KONULAR.map((k, i) => `<section class="kart"><h3>${i + 1}. ${esc(k.kisa)}</h3><ul>${k.kart.map((x) => `<li>${md(x)}</li>`).join("")}</ul></section>`).join("")}</div><h2 class="yazdirma">Hoca nasıl konuşsun?</h2><div class="secim yazdirma">${[["sert", "Sert"], ["yumusak", "Yumuşak"], ["yok", "Görünmesin"]].map(([k, a]) => `<button type="button" data-hocadil="${k}" aria-pressed="${D.hoca === k}">${a}</button>`).join("")}</div><p class="yazdirma"><button type="button" class="bag" data-sifirla>Soru cevaplarımı sıfırla</button></p></div>`;
  }

  /* ---------- new version check ----------
     The host lets browsers keep files for ten minutes and an open tab never asks again, so the page asks for surum.txt itself.
     Everything the reader did is in localStorage; reloading loses only the scratch drawings. */
  const SURUM = document.documentElement.dataset.surum;
  async function surumBak(sessiz) {
    if (!/^http/.test(location.protocol) || !SURUM) return;
    try {
      const r = await fetch("surum.txt?t=" + Date.now(), { cache: "no-store" }), y = r.ok ? (await r.text()).trim() : "";
      if (!/^\d{8,14}$/.test(y) || y === SURUM) return;
      const sinavda = D.sinav && !D.sinav.bitti && D.sekme === "deneme";
      if (sessiz && !sinavda && sessionStorage.getItem("pp-surum") !== y) { sessionStorage.setItem("pp-surum", y); return location.replace(location.pathname + "?v=" + y); }
      if (!$("#yeni")) { document.body.insertAdjacentHTML("beforeend", '<p id="yeni" role="status">Site güncellendi. <button type="button" class="bag">Yenile</button></p>'); $("#yeni button").onclick = () => location.replace(location.pathname + "?v=" + y + "-" + Date.now()); }
    } catch (e) { /* offline: try again later */ }
  }
  if (/^\?v=/.test(location.search)) history.replaceState(null, "", location.pathname);
  surumBak(true); document.addEventListener("visibilitychange", () => { if (!document.hidden) surumBak(true); }); setInterval(() => { if (!document.hidden) surumBak(false); }, 3 * DK);

  let basla = Date.now(), sonHareket = Date.now();
  ["pointerdown", "keydown", "wheel"].forEach((t) => addEventListener(t, () => { const n = Date.now(); if (n - sonHareket > 5 * DK) { basla = n; molaCiz(); } sonHareket = n; }, { passive: true }));
  function molaCiz() {
    const a = $(".soru .alt"), v = $(".mola"), gerek = a && Date.now() - basla >= 50 * DK;
    if (gerek && !v) a.insertAdjacentHTML("beforebegin", `<p class="mola" role="status">50 dakika oldu. Kalemi bırak, 5 dakika mola. <button type="button" class="bag" data-mola>Tamam</button></p>`); else if (!gerek && v) v.remove();
  }
  setInterval(() => { sayac(); molaCiz(); if (D.sinav && !D.sinav.bitti) { if (Date.now() >= D.sinav.son) denemeBitir(); else { const k = $("#kalan"); if (k) k.textContent = kalan(); } } }, 1000);
  sayac(); if (!SEKME.some((s) => s[0] === D.sekme)) D.sekme = "coz"; git(D.sekme);
})();
