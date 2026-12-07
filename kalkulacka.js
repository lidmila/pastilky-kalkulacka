/*!
 * Kalkulačka dávkování PRO-VET pastilek pro psy | Granule Jehlička
 * https://github.com/lidmila/pastilky-kalkulacka
 *
 * Vložení do stránky:
 *   <div class="gj-kalk"></div>
 *   <script src="https://lidmila.github.io/pastilky-kalkulacka/kalkulacka.js"></script>
 *
 * Předvybraný přípravek (stránka produktu): <div class="gj-kalk" data-produkt="mobility"></div>
 * Klíče: orthodent, antiparasit, detoxin, mobility, nostress, probiotic, hepatic, epilepsy
 *
 * Dávkování z článku a produktových stránek granulejehlicka.cz (stav 30. 11. 2026).
 * Potíže → přípravky podle tabulky „Pastilky PRO-VET a jejich účinky“ z článku
 * https://www.granulejehlicka.cz/blog/psi-trable-vyreseny--8-prirodnich-doplnku--ktere-skutecne-funguji/
 */
(function () {
  /* Logo PRO-VET (bílé, průhledné pozadí) leží vedle skriptu na GitHub Pages */
  var SRC = (document.currentScript && document.currentScript.src) || "https://lidmila.github.io/pastilky-kalkulacka/kalkulacka.js";
  var LOGO = SRC.replace(/[^\/?#]*([?#].*)?$/, "") + "pro-vet-logo.png";

  /* ---------- Vzhled ---------- */
  var CSS = `
    /* Identita Granule Jehlička (identita_1b.pdf): barvy z loga 009cdd, cf681d, db9319, c9d1d7, a4abb0, 000;
       text Open Sans Regular, nadpisy a zvýraznění Barlow Condensed Semibold.
       Formát podle článků na webu: text 16px/1.8, karta radius 20px + stín, tlačítka radius 25px */
    .gj-kalk{--gj-blue:#009cdd;--gj-blue-l:#e5f5fc;--gj-orange:#cf681d;--gj-orange-h:#db9319;
      --gj-ink:#000;--gj-text:#1a1a1a;--gj-muted:#5c646a;--gj-line:#c9d1d7;--gj-grey:#a4abb0;--gj-bg:#f1f4f6;
      --gj-head:'Barlow Condensed','Open Sans',sans-serif;
      display:block;width:100%;max-width:none;margin:19px 0;font-family:'Open Sans',sans-serif;font-size:16px;line-height:1.8;
      color:var(--gj-text);background:#fff;border:0;border-radius:20px;overflow:hidden;
      box-shadow:0 3px 6px rgba(0,0,0,.16);text-align:left}
    .gj-kalk.gj-kalk *{box-sizing:border-box;font-family:inherit}
    .gj-kalk.gj-kalk p{margin:0;padding:0;line-height:1.8;color:inherit;font-size:16px}
    .gj-kalk.gj-kalk .gj-head{position:relative;padding:24px 30px;color:#fff;background:var(--gj-blue);overflow:hidden}
    .gj-kalk.gj-kalk .gj-head img.gj-logo{display:block;width:auto;height:22px;max-width:100%;margin:0 0 14px;padding:0;border:0;border-radius:0;box-shadow:none;background:none}
    .gj-kalk.gj-kalk .gj-sub{max-width:600px}
    .gj-kalk.gj-kalk .gj-title{font-family:var(--gj-head);font-size:34px;line-height:1.05;font-weight:600;color:#fff}
    .gj-kalk.gj-kalk p.gj-sub{margin-top:8px;font-size:19px;line-height:1.5;font-weight:600}
    .gj-kalk.gj-kalk .gj-body{padding:24px 30px 30px}
    .gj-kalk.gj-kalk .gj-step{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-family:var(--gj-head);font-size:24px;line-height:1.1;font-weight:600;color:var(--gj-ink)}
    .gj-kalk.gj-kalk .gj-num{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;flex:0 0 30px;
      border-radius:50%;background:var(--gj-orange);color:#fff;font-size:19px;font-weight:600;line-height:1}
    .gj-kalk.gj-kalk .gj-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 24px}
    .gj-kalk.gj-kalk .gj-chip{margin:0;padding:6px 16px;border:1px solid var(--gj-line);border-radius:25px;background:#fff;color:var(--gj-text);
      font-size:14px;font-weight:400;line-height:1.4;cursor:pointer;transition:border-color .15s,background .15s}
    .gj-kalk.gj-kalk .gj-chip:hover{border-color:var(--gj-blue)}
    .gj-kalk.gj-kalk .gj-chip[aria-pressed="true"]{border-color:var(--gj-blue);background:var(--gj-blue-l);color:var(--gj-ink);font-weight:600;box-shadow:inset 0 0 0 1px var(--gj-blue)}
    .gj-kalk.gj-kalk .gj-chip.gj-reset{border-style:dashed;color:var(--gj-muted)}
    .gj-kalk.gj-kalk .gj-chip[hidden]{display:none}
    .gj-kalk.gj-kalk .gj-chip:focus-visible{outline:3px solid var(--gj-ink);outline-offset:2px}
    .gj-kalk.gj-kalk .gj-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin:0 0 24px}
    .gj-kalk.gj-kalk .gj-tile{position:relative;display:flex;align-items:center;gap:10px;margin:0;padding:10px 12px;border:1px solid var(--gj-line);
      border-radius:14px;background:#fff;cursor:pointer;transition:border-color .15s,background .15s,box-shadow .15s}
    .gj-kalk.gj-kalk .gj-tile:hover{border-color:var(--gj-blue)}
    .gj-kalk.gj-kalk .gj-tile input{position:absolute;opacity:0;pointer-events:none}
    .gj-kalk.gj-kalk .gj-ico{font-size:24px;line-height:1;flex:0 0 auto}
    .gj-kalk.gj-kalk .gj-tt{display:flex;flex-direction:column;min-width:0}
    .gj-kalk.gj-kalk .gj-tname{font-family:var(--gj-head);font-size:19px;font-weight:600;line-height:1.3;color:var(--gj-ink)}
    .gj-kalk.gj-kalk .gj-tdesc{font-size:14px;color:var(--gj-muted);line-height:1.3}
    .gj-kalk.gj-kalk .gj-tile.is-on{border-color:var(--gj-blue);background:var(--gj-blue-l);box-shadow:inset 0 0 0 1px var(--gj-blue)}
    .gj-kalk.gj-kalk .gj-tile.is-hide{display:none}
    .gj-kalk.gj-kalk .gj-tile:focus-within{outline:3px solid var(--gj-ink);outline-offset:2px}
    .gj-kalk.gj-kalk .gj-weight{display:flex;align-items:center;gap:16px;padding:12px 16px;border-radius:14px;background:var(--gj-bg)}
    .gj-kalk.gj-kalk .gj-range{flex:1;min-width:0;height:8px;margin:0;-webkit-appearance:none;appearance:none;border-radius:8px;cursor:pointer;
      background:linear-gradient(to right,var(--gj-blue) var(--gj-fill,0%),var(--gj-line) var(--gj-fill,0%))}
    .gj-kalk.gj-kalk .gj-range::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;
      border:4px solid var(--gj-blue);box-shadow:0 2px 6px rgba(0,0,0,.2)}
    .gj-kalk.gj-kalk .gj-range::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#fff;border:4px solid var(--gj-blue)}
    .gj-kalk.gj-kalk .gj-kg{display:flex;align-items:center;gap:6px;flex:0 0 auto;margin:0}
    .gj-kalk.gj-kalk .gj-kg input{width:80px;height:auto;margin:0;padding:4px 8px;font-family:var(--gj-head);font-size:24px;font-weight:600;line-height:1.2;text-align:center;
      color:var(--gj-ink);border:1px solid var(--gj-line);border-radius:10px;background:#fff;-moz-appearance:textfield}
    .gj-kalk.gj-kalk .gj-kg input::-webkit-inner-spin-button,.gj-kalk.gj-kalk .gj-kg input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
    .gj-kalk.gj-kalk .gj-kg input:focus{outline:none;border-color:var(--gj-blue)}
    .gj-kalk.gj-kalk .gj-kg span{font-size:16px;font-weight:700;color:var(--gj-muted)}
    .gj-kalk.gj-kalk .gj-out{margin-top:20px;padding:20px 24px;border-radius:20px;background:var(--gj-blue-l)}
    .gj-kalk.gj-kalk .gj-out[hidden],.gj-kalk.gj-kalk .gj-note[hidden],.gj-kalk.gj-kalk .gj-empty[hidden]{display:none}
    .gj-kalk.gj-kalk .gj-olabel{font-weight:700;color:var(--gj-ink)}
    .gj-kalk.gj-kalk .gj-res{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:4px}
    .gj-kalk.gj-kalk .gj-big{font-family:var(--gj-head);font-size:44px;line-height:1.05;font-weight:600;color:var(--gj-ink)}
    .gj-kalk.gj-kalk .gj-big small{font-size:24px;font-weight:600}
    .gj-kalk.gj-kalk .gj-freq{display:inline-block;padding:4px 14px;border-radius:25px;background:var(--gj-orange);color:#fff;font-size:14px;font-weight:700;line-height:1.4}
    .gj-kalk.gj-kalk .gj-freq[hidden]{display:none}
    .gj-kalk.gj-kalk .gj-pills{display:flex;flex-wrap:wrap;gap:5px;margin:12px 0 2px}
    .gj-kalk.gj-kalk .gj-pill{width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#c98a55,#8f5428);
      box-shadow:inset 0 -2px 0 rgba(0,0,0,.18)}
    .gj-kalk.gj-kalk .gj-pill.is-opt{background:transparent;border:2px dashed #8f5428;box-shadow:none}
    .gj-kalk.gj-kalk p.gj-legend{font-size:14px;color:var(--gj-muted)}
    .gj-kalk.gj-kalk .gj-how{margin-top:8px}
    .gj-kalk.gj-kalk .gj-note{margin-top:8px}
    .gj-kalk.gj-kalk .gj-foot2{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:16px}
    .gj-kalk.gj-kalk .gj-btn{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:5px 24px;border:1px solid var(--gj-orange);border-radius:25px;
      background:var(--gj-orange);color:#fff !important;font-size:14px;font-weight:400;line-height:1.2;text-decoration:none !important;
      white-space:nowrap;box-shadow:0 3px 6px rgba(0,0,0,.12);transition:background .15s,border-color .15s}
    .gj-kalk.gj-kalk .gj-btn:hover{background:var(--gj-orange-h);border-color:var(--gj-orange-h)}
    .gj-kalk.gj-kalk .gj-empty{margin-top:20px;padding:14px;border:1px dashed var(--gj-line);border-radius:14px;text-align:center;color:var(--gj-muted)}
    .gj-kalk.gj-kalk p.gj-foot{margin-top:16px;font-size:14px;line-height:1.6;color:var(--gj-muted)}
    .gj-kalk.gj-kalk .gj-foot a{color:var(--gj-ink);font-weight:700;text-decoration:underline}
    @media (max-width:640px){
      .gj-kalk.gj-kalk .gj-head,.gj-kalk.gj-kalk .gj-body{padding-left:18px;padding-right:18px}
      .gj-kalk.gj-kalk .gj-title{font-size:28px}
      .gj-kalk.gj-kalk p.gj-sub{font-size:18.7px}
      .gj-kalk.gj-kalk .gj-head img.gj-logo{height:18px;margin-bottom:10px}
      .gj-kalk.gj-kalk .gj-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
      .gj-kalk.gj-kalk .gj-big{font-size:38px}
      .gj-kalk.gj-kalk .gj-out{padding:16px 18px}
    }
  `;

  /* ---------- Obsah kalkulačky ---------- */
  var HTML = `
  <div class="gj-head">
    <img class="gj-logo" src="${LOGO}" alt="" aria-hidden="true">
    <p class="gj-title">Kolik pastilek dát vašemu pejskovi?</p>
    <p class="gj-sub">Prozraďte nám, co ho trápí a kolik váží. Dávku spočítáme za vás.</p>
  </div>

  <div class="gj-body">
    <p class="gj-step"><span class="gj-num">1</span>Co vašeho pejska trápí?</p>
    <div class="gj-chips" role="group" aria-label="Zdravotní potíže"></div>

    <p class="gj-step"><span class="gj-num">2</span>Který přípravek mu dáte?</p>
    <div class="gj-tiles" role="radiogroup" aria-label="Přípravek"></div>

    <p class="gj-step"><span class="gj-num">3</span>Kolik váš pejsek váží?</p>
    <div class="gj-weight">
      <input class="gj-range" type="range" min="1" max="80" step="1" value="10" aria-label="Hmotnost posuvníkem">
      <label class="gj-kg"><input class="gj-w" type="number" inputmode="decimal" min="0.5" max="100" step="0.5" value="10" aria-label="Hmotnost v kg"><span>kg</span></label>
    </div>

    <div class="gj-empty">👆 Vyberte nahoře, s čím potřebujete pomoct, a dávka se objeví tady.</div>

    <div class="gj-out" hidden aria-live="polite">
      <p class="gj-olabel"></p>
      <div class="gj-res"><p class="gj-big"></p><span class="gj-freq" hidden></span></div>
      <div class="gj-pills" aria-hidden="true"></div>
      <p class="gj-legend"></p>
      <p class="gj-how"></p>
      <p class="gj-note" hidden></p>
      <div class="gj-foot2"><a class="gj-btn" href="#">Mrknout na přípravek <span aria-hidden="true">→</span></a></div>
    </div>

    <p class="gj-foot">Počítáme podle doporučení výrobce na každých 10 kg a zaokrouhlujeme nahoru na celé pastilky.
      Pokud váš pejsek bere léky nebo se léčí, poraďte se nejdřív s veterinářem. A když si nebudete jistí,
      rádi vám poradíme na <a href="tel:+420775013452" style="color:inherit;font-weight:700">775 013 452</a>.</p>
  </div>
  `;

  /* Písma z manuálu identity: Open Sans (text), Barlow Condensed Semibold (nadpisy) */
  if (!document.getElementById("gj-kalk-fonts")) {
    var fl = document.createElement("link");
    fl.id = "gj-kalk-fonts"; fl.rel = "stylesheet";
    fl.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600&family=Open+Sans:wght@400;600;700&display=swap";
    (document.head || document.documentElement).appendChild(fl);
  }

  if (!document.getElementById("gj-kalk-css")) {
    var st = document.createElement("style");
    st.id = "gj-kalk-css";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll(".gj-kalk:not([data-gj-ready])"), function (el) {
      if (!el.querySelector(".gj-body")) el.innerHTML = HTML;
    });

    /* ---------- Logika ---------- */
  (function () {
      var BASE = "https://www.granulejehlicka.cz/";
      /* min/max = počet pastilek na 10 kg na JEDNO podání; times = kolikrát denně [od, do] */
      var PRODUKTY = {
        orthodent:  { name: "Orthodent", desc: "zuby a dásně", ico: "🦷", url: "pastilky-pro-psy-pro-vet-orthodent-135-g/", min: 2, max: 3, times: [1, 1] },
        antiparasit:{ name: "Anti-parasits", desc: "proti parazitům", ico: "🐜", url: "pastilky-pro-psy-pro-vet-anti-parasits-135-g/", min: 2, max: 3, times: [1, 1],
                      note: "Hodí se už pro štěňata od 3 měsíců a můžete je dávat i dlouhodobě." },
        detoxin:    { name: "De-toxin", desc: "zažívání a otravy", ico: "🌿", url: "pastilky-pro-psy-pro-vet-de-toxin-135-g/", min: 1, max: 1, times: [3, 4],
                      note: "Dávejte je nalačno a nejdéle 15 dní. Aktivní uhlí na sebe váže i léky, proto mezi lékem a De-toxinem nechte aspoň 2 hodiny. Pokud má váš pejsek epilepsii, poraďte se nejdřív s veterinářem." },
        mobility:   { name: "Mobility", desc: "klouby a pohyb", ico: "🦴", url: "pastilky-pro-psy-pro-vet-mobility-135-g/", min: 4, max: 4, times: [1, 1], atLeast: true },
        nostress:   { name: "NO-Stress", desc: "ohňostroje, cesty", ico: "🎆", url: "pastilky-pro-psy-pro-vet-no-stress-135-g/", min: 3, max: 4, times: [3, 3],
                      note: "Začněte 5–7 dní předem, ať má pejsek podporu včas, ještě než přijde Silvestr, bouřka nebo cesta. Když je potřeba, celé to zopakujte." },
        probiotic:  { name: "Probiotic", desc: "střevní mikroflóra", ico: "🦠", url: "pro-vet-probiotic-135-g/", min: 3, max: 3, times: [1, 1], atLeast: true },
        hepatic:    { name: "Hepatic", desc: "podpora jater", ico: "💚", url: "pro-vet-hepatic-135-g/", min: 3, max: 3, times: [1, 1],
                      note: "Než s Hepaticem začnete, proberte to prosím s veterinářem." },
        epilepsy:   { name: "Epilepsy", desc: "pro psy i kočky", ico: "🧠", url: "veterinarni-pastilky-pro-psy-a-kocky-pro-vet-epilepsy/", min: 2, max: 2, times: [1, 1],
                      note: "Pastilky jsou prevence, ne náhrada léků od veterináře. Léky proto nikdy nevysazujte bez porady s ním." }
      };
      /* Zdravotní potíže → přípravky, přesně podle tabulky „Pastilky PRO-VET a jejich účinky" v článku */
      var POTIZE = [
        ["Klíšťata, blechy, vši, červi", ["antiparasit"]],
        ["Akutní střevní potíže, otrava jídlem", ["detoxin"]],
        ["Chronické střevní potíže", ["detoxin", "probiotic"]],
        ["Špatné trávení", ["probiotic"]],
        ["Oslabená imunita", ["antiparasit", "probiotic"]],
        ["Stres", ["probiotic", "nostress"]],
        ["Zápach z tlamy", ["orthodent"]],
        ["Zubní kámen", ["orthodent"]],
        ["Artritida, zánět kloubů", ["mobility"]],
        ["Pooperační stavy, rekonvalescence", ["probiotic", "mobility"]],
        ["Stáří, vitalita", ["probiotic", "mobility"]],
        ["Idiopatická epilepsie", ["nostress", "epilepsy"]],
        ["Hepatitida, cholesterol, podpora jater a žlučníku", ["probiotic", "hepatic"]]
      ];
      var MAX_PILLS = 24;

      function plural(n) { return n === 1 ? "pastilka" : (n >= 2 && n <= 4 ? "pastilky" : "pastilek"); }

      /* Česká typografie: řádek nesmí skončit spojovníkem, pomlčkou, jednopísmennou předložkou
         ani číslem odtrženým od jednotky. NBSP = nezlomitelná mezera, WJ = zákaz zalomení. */
      var NBSP = "\u00a0", WJ = "\u2060";
      function typo(t) {
        return t
          .replace(/([A-Za-zÀ-ž])-(?=[A-Za-zÀ-ž])/g, "$1-" + WJ)              /* De-toxin, PRO-VET */
          .replace(/(\d)\s*([–-])\s*(?=\d)/g, "$1" + WJ + "$2" + WJ)          /* 3–4, 6–8 */
          .replace(/ ([–—]) /g, NBSP + "$1 ")                                  /* pomlčka nezačne řádek */
          .replace(/(^|[\s(„"])([KkSsVvZzOoUuAaIi]) /g, "$1$2" + NBSP)         /* v, k, s, z, o, u, a, i */
          .replace(/(^|[\s(„"])([KkSsVvZzOoUuAaIi]) /g, "$1$2" + NBSP)         /* podruhé kvůli „a v“ */
          .replace(/(\d) (?=\S)/g, "$1" + NBSP);                               /* 12 kg, 15 dní, 775 013 452 */
      }
      function typoTree(el) {
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
        while ((n = w.nextNode())) {
          var tag = n.parentNode && n.parentNode.nodeName;
          if (tag === "SCRIPT" || tag === "STYLE") continue;
          var v = typo(n.nodeValue);
          if (v !== n.nodeValue) n.nodeValue = v;
        }
      }
      function range(a, b) { return a === b ? String(a) : a + "–" + b; }

      Array.prototype.forEach.call(document.querySelectorAll(".gj-kalk:not([data-gj-ready])"), function (root) {
        root.setAttribute("data-gj-ready", "1");
        var q = function (s) { return root.querySelector(s); };
        var tiles = q(".gj-tiles"), rng = q(".gj-range"), inp = q(".gj-w"), out = q(".gj-out"), empty = q(".gj-empty"),
            olabel = q(".gj-olabel"), big = q(".gj-big"), freq = q(".gj-freq"), pills = q(".gj-pills"),
            legend = q(".gj-legend"), how = q(".gj-how"), btn = q(".gj-btn"), note = q(".gj-note");
        var grp = "gj" + Math.random().toString(36).slice(2, 7), current = "";

        Object.keys(PRODUKTY).forEach(function (k) {
          var p = PRODUKTY[k], lab = document.createElement("label");
          lab.className = "gj-tile";
          lab.innerHTML = '<input type="radio" name="' + grp + '" value="' + k + '">' +
            '<span class="gj-ico" aria-hidden="true">' + p.ico + '</span>' +
            '<span class="gj-tt"><span class="gj-tname">' + p.name + '</span><span class="gj-tdesc">' + p.desc + '</span></span>';
          lab.querySelector("input").addEventListener("change", function () { select(k); });
          tiles.appendChild(lab);
        });

        var chips = q(".gj-chips"), reset;
        function addChip(label, list, cls) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "gj-chip" + (cls ? " " + cls : ""); b.textContent = label;
          if (list) b.setAttribute("aria-pressed", "false");
          b.addEventListener("click", function () {
            if (!list || b.getAttribute("aria-pressed") === "true") { filter(null); return; }
            filter(list, b);
          });
          chips.appendChild(b);
          return b;
        }
        POTIZE.forEach(function (r) { addChip(r[0], r[1]); });
        reset = addChip("✕ Vybrat jiné potíže", null, "gj-reset"); reset.hidden = true;

        /* list = přípravky k vybrané potíži; null = zobrazit vše */
        function filter(list, chip) {
          Array.prototype.forEach.call(chips.children, function (c) {
            if (c === reset) { c.hidden = !list; return; }
            c.setAttribute("aria-pressed", c === chip ? "true" : "false");
            c.hidden = !!list && c !== chip;
          });
          Array.prototype.forEach.call(tiles.children, function (t) {
            t.classList.toggle("is-hide", !!list && list.indexOf(t.querySelector("input").value) < 0);
          });
          if (list && list.indexOf(current) < 0) select(list[0]);
        }

        function select(k) {
          current = k;
          Array.prototype.forEach.call(tiles.children, function (t) {
            var on = t.querySelector("input").value === k;
            t.classList.toggle("is-on", on); t.querySelector("input").checked = on;
          });
          calc();
        }

        function fill(v) { rng.style.setProperty("--gj-fill", ((Math.min(v, 80) - 1) / 79 * 100) + "%"); }

        function drawPills(lo, hi) {
          pills.innerHTML = "";
          var n = Math.min(hi, MAX_PILLS);
          for (var i = 0; i < n; i++) {
            var d = document.createElement("span");
            d.className = "gj-pill" + (i >= lo ? " is-opt" : "");
            pills.appendChild(d);
          }
          pills.style.display = hi > MAX_PILLS ? "none" : "";
          legend.textContent = (hi > lo && hi <= MAX_PILLS) ? "Plná kolečka jsou základní dávka, čárkovaná můžete přidat podle potřeby." : "";
        }

        function calc() {
          var p = PRODUKTY[current];
          var w = parseFloat(String(inp.value).replace(",", "."));
          if (!p || !(w > 0)) { out.hidden = true; note.hidden = true; empty.hidden = !!p; if (p) { empty.hidden = false; empty.textContent = "Ještě nám prozraďte, kolik váš pejsek váží."; } return; }
          if (w > 100) w = 100;
          empty.hidden = true;

          var lo = Math.max(1, Math.ceil(p.min * w / 10 - 1e-9));
          var hi = Math.max(lo, Math.ceil(p.max * w / 10 - 1e-9));
          var t0 = p.times[0], t1 = p.times[1], wTxt = String(w).replace(".", ",");

          if (t0 === 1 && t1 === 1) {
            olabel.textContent = "Doporučené dávkování pro vašeho pejska (" + wTxt + " kg)";
            big.innerHTML = (p.atLeast ? "<small>alespoň </small>" : "") + range(lo, hi) + " <small>" + plural(hi) + " denně</small>";
            freq.hidden = true;
            how.textContent = hi === 1 ? "Stačí jedna denně, klidně jako odměna po procházce."
                            : hi >= 4 ? "Klidně je rozdělte na ráno a večer, třeba jako odměnu po procházce."
                                      : "Dejte je najednou, nebo je rozdělte na ráno a večer.";
          } else {
            olabel.textContent = "Doporučené dávkování pro vašeho pejska (" + wTxt + " kg)";
            big.innerHTML = range(lo, hi) + " <small>" + plural(hi) + "</small>";
            freq.textContent = range(t0, t1) + "× denně"; freq.hidden = false;
            how.textContent = "Celkem tedy " + range(lo * t0, hi * t1) + " " + plural(hi * t1) + " za den.";
          }
          drawPills(lo, hi);
          btn.href = BASE + p.url;
          btn.firstChild.nodeValue = "Mrknout na PRO-VET " + p.name + " ";
          out.hidden = false;
          if (p.note) { note.textContent = p.note; note.hidden = false; } else { note.hidden = true; }
          typoTree(out);
        }

        rng.addEventListener("input", function () { inp.value = rng.value; fill(+rng.value); calc(); });
        inp.addEventListener("input", function () {
          var v = parseFloat(String(inp.value).replace(",", "."));
          if (v > 0) { rng.value = Math.min(Math.max(Math.round(v), 1), 80); fill(v); }
          calc();
        });
        fill(10);
        var pre = root.getAttribute("data-produkt");
        typoTree(root);
        if (pre && PRODUKTY[pre]) select(pre);
      });
    })();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
