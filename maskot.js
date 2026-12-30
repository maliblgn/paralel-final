// The site's mascot: drawing, poses and lines. HOCA.ciz(pose, bust) returns an SVG string.
(function () {
const I = "#1c2a4d";
const p=(d,f="none",w=3.4,s=I)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,c=(x,y,r,f="#fff",w=3.4,s=I)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,e=(x,y,a,b,f,w=3.4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${I}" stroke-width="${w}"/>`;
/* poses: arms are [elbow x, y, hand x, y] */
const POZ={
 anlatim:{ad:"Anlatım",l:[44,178,62,196],r:[158,150,164,118],g:"yan",k:"",a:"ac",s:"cubuk",t:-2},
 coz:{ad:"Çöz",l:[52,184,92,176],r:[150,166,126,124],g:"yan",k:"kalkik",a:"",t:4},
 pratik:{ad:"Pratik",l:[36,160,40,130],r:[164,160,160,130],g:"",k:"",a:"gul",s:"kartlar",t:-3},
 deneme:{ad:"Deneme",l:[46,178,64,190],r:[160,166,152,140],g:"asagi",k:"kizgin",a:"",s:"saat",t:0},
 klasik:{ad:"Klasik",l:[44,176,70,166],r:[158,176,130,170],g:"asagi",k:"kalkik",a:"",s:"kagit",t:3},
 son:{ad:"Son bakış",l:[46,182,64,198],r:[156,172,142,144],g:"mutlu",k:"",a:"gul",s:"kahve",t:-3},
 dogru:{ad:"Doğru",l:[46,178,64,194],r:[162,156,158,122],g:"mutlu",k:"",a:"gul",s:"basparmak",t:-4},
 yanlis:{ad:"Yanlış",l:[34,164,26,136],r:[166,158,174,126],g:"",k:"kizgin",a:"bagir",s:"simsek",t:3},
 bitti:{ad:"Bölüm bitti",l:[42,122,36,88],r:[158,122,164,88],g:"mutlu",k:"",a:"bagir",s:"konfeti",t:0},
 uyku:{ad:"Boş durunca",l:[52,186,86,198],r:[148,186,114,198],g:"kapali",k:"",a:"o",s:"zzz",t:8},
 silgi:{ad:"Sıfırlayınca",l:[46,178,64,194],r:[160,168,166,142],g:"yan",k:"",a:"gul",s:"silgi",t:-2},
 mola:{ad:"50 dakika oldu",l:[46,180,64,196],r:[156,172,142,144],g:"",k:"uzgun",a:"ac",s:"kahve",t:2},
 tikla:{ad:"Tıklayınca",l:[38,164,38,136],r:[162,164,162,136],g:"saskin",k:"kalkik",a:"o",t:0}};
const ESYA={cubuk:(x,y)=>p(`M${x-5} ${y+14}L${x+20} ${y-84}`,"none",5,"#8b5e34")+c(x+20,y-85,4,"#b3262e",2),
 saat:(x,y)=>c(x,y-14,16)+p(`M${x-4} ${y-34}h8M${x} ${y-14}v-10M${x} ${y-14}l6 4`,"none",3)+p(`M${x} ${y-14}v-10`,"none",3,"#b3262e"),
 kagit:(x,y,lx,ly)=>`<g transform="rotate(-7 ${lx} ${ly})">`+p(`M${lx-20} ${ly-26}h44v50h-44z`,"#fff",3)+p(`M${lx-13} ${ly-15}h29M${lx-13} ${ly-6}h23M${lx-13} ${ly+3}h29`,"none",2,"#8ba3cc")+p(`M${lx+2} ${ly+11}l5 6 11 -14`,"none",3,"#b3262e")+"</g>"+p(`M${x+8} ${y+12}L${x-12} ${y-12}`,"none",6,"#b3262e"),
 kahve:(x,y)=>p(`M${x-13} ${y-20}h26v20q0 7 -7 7h-12q-7 0 -7 -7z`,"#fff",3)+p(`M${x+13} ${y-15}q11 0 11 8t-11 7`,"none",3)+p(`M${x-5} ${y-29}q-5 -7 0 -13M${x+5} ${y-29}q5 -7 0 -13`,"none",2.6,"#8794a0"),
 kartlar:(x,y,lx,ly)=>[["#a9cdf5",-20],["#ffe07a",0],["#ffb3a7",20]].map(([f,a])=>`<g transform="rotate(${a-8} ${lx} ${ly})">${p(`M${lx-9} ${ly-36}h18v28h-18z`,f,2.8)}</g>`).join("")+`<g transform="rotate(10 ${x} ${y})">${p(`M${x-10} ${y-38}h20v30h-20z`,"#fff",2.8)}<text x="${x}" y="${y-16}" text-anchor="middle" font-family="Segoe Print,cursive" font-weight="700" font-size="17" fill="#b3262e">?</text></g>`,
 basparmak:(x,y)=>p(`M${x-3} ${y-5}q-1 -11 3 -15q7 0 5 14`,"var(--ten)",3),
 simsek:()=>p("M12 92l12 -4 -4 13 13 -3M188 86l-11 -3 3 13 -12 -4","none",3.4,"#b3262e"),
 konfeti:()=>[[18,60,"#ffb3a7"],[182,54,"#a9cdf5"],[10,120,"#ffe07a"],[192,118,"#b5e0a4"],[58,8,"#dfb6ea"],[146,6,"#ffe07a"]].map(([x,y,f],i)=>`<rect x="${x-5}" y="${y-4}" width="11" height="8" fill="${f}" stroke="${I}" stroke-width="2" transform="rotate(${i*37} ${x} ${y})"/>`).join(""),
 zzz:()=>`<g font-family="Segoe Print,cursive" font-weight="700" fill="#2f5497"><text x="154" y="50" font-size="19">z</text><text x="168" y="33" font-size="24">z</text><text x="183" y="13" font-size="29">z</text></g>`,
 silgi:(x,y)=>`<g transform="rotate(-16 ${x} ${y})">${p(`M${x-17} ${y-20}h36v19h-36z`,"#fff",3)}${p(`M${x-17} ${y-20}h22v19h-22z`,"#2f5497",3)}</g>`};
const bacak=(f,x1=84,x2=116)=>p(`M${x1} 200v25M${x2} 200v25`,"none",13,I)+p(`M${x1} 200v25M${x2} 200v25`,"none",7,f)+p(`M${x1-14} 233q0 -10 14 -10h6v10zM${x2+14} 233q0 -10 -14 -10h-6v10z`,I,2);
/* The teacher's face has its own eyes and mouth: small, heavy-lidded, more detail than the other characters. */
const L=(d,s="#b98260",w=2)=>p(d,"none",w,s),dol=(d,f)=>`<path d="${d}" fill="${f}"/>`;
function hGoz(t,x,y,yon){const a=yon,h=t==="saskin"?1.55:t==="kizgin"?1.12:1;
 if(t==="mutlu")return L(`M${x-10} ${y+2}q10 -10 20 0`,I,3.6)+L(`M${x-9} ${y+7}q9 4 18 0`,"#c48d69",1.8)+L(`M${x+a*13} ${y-2}l${a*6} -3M${x+a*13} ${y+2}l${a*6} 1`,"#c48d69",1.8);
 if(t==="kapali")return L(`M${x-10} ${y}q10 7 20 0`,I,3.6)+L(`M${x-9} ${y-6}q9 -4 18 0`,"#c48d69",1.8);
 const b={yan:[3.4,0],yukari:[2,-2],asagi:[-1,2.2]}[t]||[0,0];
 return`<g class="kirp">`+p(`M${x-11} ${y+1}q11 ${-10*h} 22 0q-11 ${8*h} -22 0z`,"#fffdf8",1.6)+`<g class="bebek"><circle cx="${x+b[0]}" cy="${y-.4+b[1]}" r="${t==="saskin"?4:4.9}" fill="#4a2f1f"/><circle cx="${x+b[0]}" cy="${y-.4+b[1]}" r="2.3" fill="#17120f"/><circle cx="${x+b[0]+1.6}" cy="${y-2.2+b[1]}" r="1.3" fill="#fff"/></g>`+L(`M${x-12} ${y+1.5}q12 ${-11*h} 24 0`,I,3.2)+"</g>"+L(`M${x-10} ${y-6.5*h}q10 -5 20 ${a>0?1.5:0}`,"#b98260",1.8)+L(`M${x-9} ${y+7}q9 5 18 0`,"#c9936f",1.8)}
function hKas(k){const w={kizgin:["M61 57q14 0 29 11l-2 6q-12 -9 -27 -10z","M139 57q-14 0 -29 11l2 6q12 -9 27 -10z"],kalkik:["M62 68q5 -9 15 -9q8 0 13 4l-2 4.500q-13 -4 -26 .5z","M138 62q-6 -8 -16 -8q-8 0 -12 5l2 4q13 -5 26 -1z"],uzgun:["M64 70q10 -9 24 -11l1 6q-12 2 -22 10z","M136 70q-10 -9 -24 -11l-1 6q12 2 22 10z"]}[k]||["M62 70q5 -9 15 -9.500q8 0 13 4l-2 4.500q-13 -4 -26 1z","M138 70q-5 -9 -15 -9.500q-8 0 -13 4l2 4.500q13 -4 26 1z"];return w.map(d=>p(d,"#5d5e63",1.4,"#46474c")).join("")}
function hAgiz(a){return a==="gul"?L("M84 108q16 15 32 0",I,3.2)+L("M81 106q1 3 4 3M119 106q-1 3 -4 3","#b98260",2)+L("M92 120q8 3 16 0","#c9936f",1.8):a==="ac"?p("M87 107q13 -4 26 0q-1 14 -13 14t-13 -14z","#8f1f25",2.8)+dol("M90 108.500q10 -2.500 20 0l-1 3.500h-18z","#fff"):a==="bagir"?p("M82 104q18 -6 36 0q0 21 -18 21t-18 -21z","#8f1f25",3)+dol("M86 105.500q14 -3.500 28 0l-1 4.500h-26z","#fff")+dol("M90 119q10 -7 20 0q-10 7 -20 0z","#e0777a"):a==="o"?e(100,113,5,6,"#8f1f25",2.8):p("M85 111q8 -4 15 -1.500q7 -2.500 15 1.500q-15 2 -30 0z","#c98a78",0)+L("M84 111q8 -1.500 16 0q8 -1.500 16 0",I,2.8)+L("M91 117q9 4 18 0","#b9745f",2)}
const HOCAM={ten:"#eebd97",kol:"#26304a",omuz:[58,156,142,156],
 ciz:o=>bacak("#2f3a56",83,117)+p("M50 160q2 -16 22 -20q28 -10 56 0q20 4 22 20l0 46h-100z","#26304a")+dol("M128 142q20 3 20 20v43h-14z","#1b2338")+p("M82 134h36l-18 58z","#4f9fe6",2.8)+dol("M100 160l9 -10 -9 42z","#3b86cc")+L("M100 158v32","#2c6cab",2)+c(100,170,1.8,"#dcebf9",1,"#2c6cab")+c(100,181,1.8,"#dcebf9",1,"#2c6cab")
  +p("M80 134l-13 7 8 20 -6 4 28 32 3 -5 -14 -36zM120 134l13 7 -8 20 6 4 -28 32 -3 -5 14 -36z","#313d5c",2.8)+L("M124 178h13","#8c97b5",2)+c(100,199,2.4,"#11182a",1.4),
 bas:o=>p("M80 112h40v24q-9 12 -20 20q-11 -8 -20 -20z","#e0a983",3)+dol("M82 124q18 14 36 0v8q-18 12 -36 0z","#cf9470")+p("M82 133l-7 5 12 25 13 -8zM118 133l7 5 -12 25 -13 -8z","#6db4f0",2.8)
  +p("M55 72q-9 -4 -10 8q0 14 11 18zM145 72q9 -4 10 8q0 14 -11 18z","#e8b38c",3)+L("M50 80q3 5 4 11M150 80q-3 5 -4 11","#b98260",2)
  +p("M54 60C51 84 51 102 60 114C70 127 86 132 100 132C114 132 130 127 140 114C149 102 149 84 146 60C146 38 128 28 100 28C72 28 54 38 54 60z","#eebd97")
  +dol("M146 62c3 24 1 40 -7 51c-8 11 -22 17 -35 18c17 -6 28 -18 32 -34c2 -12 2 -24 2 -36z","#dda57f")+`<ellipse cx="70" cy="98" rx="9" ry="6" fill="#e79c80" opacity=".5"/><ellipse cx="129" cy="98" rx="8" ry="6" fill="#d98a6d" opacity=".5"/>`
  +L("M80 52q20 -4 40 0M84 45.500q15 -3 31 0","#d9a582",1.8)+L("M96 66l-1 5M104 66l1 5","#c48d69",1.8)
  +hGoz(o.k==="kizgin"&&!o.g?"kizgin":o.g,78,79,-1)+hGoz(o.k==="kizgin"&&!o.g?"kizgin":o.g,122,79,1)+hKas(o.k)
  +dol("M100 72l7 20q7 4 3 10h-10z","#dda57f")+L("M94 74q-1 10 -6 17q-5 7 2 10q4 -1 6 1q4 3 8 0q2 -2 6 -1q7 -3 2 -10q-4 -5 -5 -9","#a86d4a",2.5)+L("M92 99q2 -2 4 0M104 99q2 -2 4 0","#7c4a30",2.2)
  +(o.a==="bagir"?L("M80 93q-10 8 -8 22M120 93q10 8 8 22","#b0744f",2.2):L("M82 95q-7 5 -8 14M118 95q7 5 8 14","#b0744f",2.2))+hAgiz(o.a)+L("M63 104q2 10 11 16M137 104q-2 10 -11 16","#cf9672",2)
  +p("M53 80C45 63 44 45 53 33L52 27L59 27C63 20 70 18 75 17L78 12L85 15C95 11 104 11 110 13L117 10L121 15C130 17 138 21 141 25L148 25L148 32C156 46 153 66 147 80L142 74C143 62 141 54 135 47C128 40 121 38 114 39C100 43 84 44 72 40C64 46 60 58 59 74z","#c5cad0")
  +dol("M152 36c5 16 1 32 -5 44l-5 -6c1 -12 -1 -20 -7 -27c-7 -7 -14 -9 -21 -8c14 -7 26 -12 38 -3z","#9ca3ab")+dol("M53 80c-3 -6 -6 -12 -7 -20c4 4 9 5 15 -2c-2 5 -2 10 -2 16z","#9ca3ab")
  +L("M59 39q10 -14 31 -18M67 39q14 -14 38 -17M78 40q18 -14 42 -17M94 41q17 -11 36 -11M112 38q14 -5 27 3M126 40q10 3 14 12","#8b929b",2.1)+L("M64 29q11 -8 25 -10M100 17q15 -1 28 6M50 50q0 9 4 17M149 48q1 10 -2 18","#eef1f3",2.2)};

// Every line opens with "Şayet"; [sharp, soft].
const SOZ = {
  anlatim: [["Şayet burayı anlamazsan aşağıdaki soruları hiç açma.", "Şayet burayı anlarsan soruların yarısı bitti."], ["Şayet uykun geldiyse kahve al, daha GPU var.", "Şayet yorulduysan bir kahve molası ver."]],
  coz: [["Şayet biliyorsan işaretle, bilmiyorsan sola bak.", "Şayet takılırsan sola bak, cevap orada."], ["Şayet ezberden işaretlersen anlarım.", "Şayet emin değilsen soruyu bir daha oku."], ["Şayet bunu bilemezsen kimseye benden ders aldığını söyleme.", "Şayet acelen yoksa şıkları tek tek ele."]],
  kart: [["Şayet kartı çevirmeden bilirsen kahveler benden.", "Şayet kartı çevirmeden bilirsen kahveler benden."], ["Şayet bilmeden \"biliyordum\" dersen görüyorum.", "Şayet emin değilsen \"bir daha göster\" de."]],
  izle: [["Şayet T1'in nerede olduğunu kaçırdıysan Geri'ye bas.", "Şayet bir adımı kaçırdıysan Geri'ye bas."], ["Şayet çıktıyı önceden bilirsen şaşırırım.", "Şayet çıktıyı önceden tahmin edersen daha iyi öğrenirsin."]],
  ikili: [["Şayet bunları karıştırırsan sınavda yakalarım.", "Şayet bunları ayırırsan tuzaklara düşmezsin."]],
  deneme: [["Şayet kopya çekersen görürüm. Gözüm üstünde.", "Şayet bir soruda takılırsan geç, sonra dönersin."]],
  klasik: [["Şayet reduction'ı unutursan kırmızı kalemim hazır.", "Şayet kodu önce kendin yazarsan aklında kalır."]],
  son: [["Şayet bunları da bilmiyorsan gel birlikte ağlayalım.", "Şayet buraya kadar geldiysen hazırsın."]],
  dogru: [["Şayet böyle gidersen geçersin. Şaşırdım valla.", "Şayet böyle gidersen geçersin."], ["Şayet şansa yapmadıysan aferin.", "Şayet şansa yapmadıysan aferin."]],
  yanlis: [["Lan dangalak! Şayet okusaydın bilirdin.", "Şayet acele etmeseydin görürdün."], ["Lan dangalak! Şayet böyle yaparsan sınavda ağlarsın.", "Şayet şimdi yanlış yaptıysan sınavda yapmazsın."]],
  silgi: [["Şayet hepsini sildiysen ben de hiçbir şey görmedim.", "Şayet baştan başlıyorsan bu kez daha kolay gelir."]],
  mola: [["Şayet kafan yandıysa kalk bir su iç, dangalak.", "Şayet yorulduysan beş dakika mola ver."]],
  uyku: [["Şayet çalışmayacaksan ben uyuyorum.", "Şayet dinleniyorsan ben de dinleneyim."]],
  tikla: [["Lan! Şayet bir daha dürtersen soruyu zorlaştırırım.", "Şayet beni dürtmek yerine soru çözsen..."], ["Şayet canın sıkıldıysa schedule çöz.", "Şayet canın sıkıldıysa schedule çöz."], ["Şayet gıdıklanıyor muyum diye merak ettiysen: evet.", "Şayet gıdıklanıyor muyum diye merak ettiysen: evet."]],
  cimer: [["Şayet hepsini yeniden çözmek istiyorsan CİMER'e yaz.", "Şayet hepsini yeniden çözmek istiyorsan CİMER'e yaz."]],
  cozum: [["Şayet kendin yazmadan açtıysan dangalaksın.", "Şayet önce kendin yazdıysan şimdi karşılaştır."]],
  iyi: [["Şayet sınavda da bunu yaparsan elini sıkarım.", "Şayet sınavda da bunu yaparsan tamamsın."]],
  orta: [["Şayet yanlışlarını çözersen kurtarırsın.", "Şayet yanlışlarını çözersen kurtarırsın."]],
  kotu: [["Lan dangalak! Şayet bu gerçek sınav olsaydı yandıydın.", "Şayet bu gerçek sınav olsaydı üzülürdün. Neyse ki değil."]]
};
const sira = {};
function ciz(poz, bust) {
  const K = HOCAM, P = POZ[poz], [a, b, d, f] = K.omuz, o = { g: P.g, k: P.k, a: P.a };
  const kol = (x, y, h) => p(`M${x} ${y}Q${h[0]} ${h[1]} ${h[2]} ${h[3]}`, "none", 18, I) + p(`M${x} ${y}Q${h[0]} ${h[1]} ${h[2]} ${h[3]}`, "none", 11.5, K.kol) + c(h[2], h[3], 8.5, K.ten, 3.2);
  const s = P.s ? ESYA[P.s](P.r[2], P.r[3], P.l[2], P.l[3]) : "", on = ["basparmak", "simsek", "konfeti", "zzz"].includes(P.s);
  return `<svg viewBox="${bust ? "22 0 156 150" : "0 0 200 236"}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style="--ten:${K.ten}"><g class="nefes">${K.ciz(o)}<g transform="rotate(${P.t} 100 130)">${K.bas(o)}</g>${on ? "" : s}${kol(a, b, P.l)}${kol(d, f, P.r)}${on ? s : ""}</g></svg>`;
}
window.HOCA = { ciz, soz: (k, sert) => { const l = SOZ[k]; sira[k] = ((sira[k] === undefined ? -1 : sira[k]) + 1) % l.length; return l[sira[k]][sert ? 0 : 1]; } };
})();
