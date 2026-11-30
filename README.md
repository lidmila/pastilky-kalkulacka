# Kalkulačka dávkování PRO-VET pastilek

Kalkulačka pro e-shop [granulejehlicka.cz](https://www.granulejehlicka.cz/). Zákazník vybere,
co jeho pejska trápí, a zadá jeho hmotnost. Kalkulačka spočítá, kolik pastilek PRO-VET mu dát.

Náhled a kód ke zkopírování: https://lidmila.github.io/pastilky-kalkulacka/

## Obsah

- `kalkulacka.js`: celá kalkulačka (vzhled, obsah i výpočet) v jednom souboru. Žádné závislosti, žádný build.
- `index.html`: stránka s živým náhledem, tlačítkem „Zkopírovat kód“ a návodem pro Shoptet.

## Vložení do stránky

```html
<div class="gj-kalk"></div>
<script src="https://lidmila.github.io/pastilky-kalkulacka/kalkulacka.js"></script>
```

Na stránce produktu může být přípravek předvybraný:

```html
<div class="gj-kalk" data-produkt="mobility"></div>
```

Klíče: `orthodent`, `antiparasit`, `detoxin`, `mobility`, `nostress`, `probiotic`, `hepatic`, `epilepsy`.

Do Shoptetu se kód vkládá v editoru v režimu „Zdrojový kód“. Kalkulačka se načítá z GitHub Pages,
takže změna v `kalkulacka.js` se projeví na všech stránkách, kde je vložená. GitHub Pages
soubor ukládá do mezipaměti zhruba na 10 minut.

## Jak počítá

- Dávkování je převzaté z článku
  [Psí trable vyřešeny: 8 přírodních doplňků](https://www.granulejehlicka.cz/blog/psi-trable-vyreseny--8-prirodnich-doplnku--ktere-skutecne-funguji/)
  a z produktových stránek, vždy „X pastilek na každých 10 kg“. Stav k 30. 11. 2026.
- Výsledek se zaokrouhluje nahoru na celé pastilky, nejméně 1.
- Potíže a doporučené přípravky odpovídají tabulce „Pastilky PRO-VET a jejich účinky“ z článku.
- Texty procházejí českou typografií: řádek nekončí jednopísmennou předložkou, spojovníkem
  (De-toxin) ani číslem odtrženým od jednotky (12 kg).

## Úpravy

Přípravky a dávkování jsou v objektu `PRODUKTY`, potíže v poli `POTIZE`. Obojí je na začátku
logiky v `kalkulacka.js`. `min` a `max` udávají počet pastilek na 10 kg na jedno podání,
`times` kolikrát denně, `note` je poznámka pod výsledkem.

## Barvy

- `#0079ad` až `#006a98`: hlavička kalkulačky (o odstín tmavší než `#009cdd` e-shopu, aby byl bílý text čitelný)
- `#cf681d`, při najetí `#db9319`: čísla kroků, štítek „× denně“, tlačítko na produkt. Stejná oranžová
  jako tlačítka `btn-secondary` na e-shopu (např. „Přidat hodnocení“).

## Otevřené otázky

- **Orthodent:** článek uvádí „minimálně 4 tablety na 10 kg“, produktová stránka „2–3 tablety na 10 kg“.
  Kalkulačka teď počítá 2–3 podle produktové stránky.
- **Probiotic:** dávkování je z článku, produktovou stránku jsme neověřovali.
- **De-toxin:** tabulka ho doporučuje i na chronické střevní potíže, ale dávkování říká
  „nejdéle 15 dní“.
