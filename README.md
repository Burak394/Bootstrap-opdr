# Opdracht 2 - Bootstrap Rows and columns

Map met de oplossing voor opdracht 2. Open `index.html` in de browser; er is geen build-stap of server nodig.

## Bestanden

- `index.html` - de vier `<section>` elementen, de tabel en de Bootstrap grid-klassen.
- `style.css` - eigen stijlen: achtergrondafbeeldingen, het witte tekstpaneel met afgeronde hoeken en de kaartafbeeldingen.
- `script.js` - vult het jaartal in de footer in.
- `images/` - zeven kattenfoto's, lokaal opgeslagen zodat de pagina ook offline werkt.

## Opbouw van de HTML

1. **Sectie 1:** een tabel met 5 rijen (1 rij in `<thead>` + 4 rijen in `<tbody>`) en 4 kolommen. Gebruik van `thead`, `tbody`, `tr`, `th` en `td`.
2. **Sectie 2:** twee kolommen (`col-12 col-md-6`) met tekstpanelen op een kattenfoto.
3. **Sectie 3:** nog twee kolommen (`col-12 col-md-6`) met dezelfde opbouw.
4. **Sectie 4:** drie kolommen (`col-12 col-md-4`) met Bootstrap cards.

De hiërarchie is overal: **container → row → col → inhoud**. Op kleine schermen gebruiken de kolommen `col-12` (stapelen), vanaf `md` krijgen ze hun breedte (`col-md-6` of `col-md-4`).

## CDN

Bootstrap 5.3.9 wordt geladen via jsDelivr, met `integrity` en `crossorigin` zoals beschreven in de officiële documentatie:

- CSS: `<link>` in de `<head>`
- JS bundle: `<script>` vlak voor `</body>`

De eigen bestanden worden **na** de Bootstrap-bestanden geladen, zodat eigen CSS regels kunnen overschrijven.

## Afbeeldingen

De foto's zijn gedownload van <https://placecats.com/> en staan in `images/`. `placekitten.com` was op het moment van maken niet bereikbaar (HTTP 521), daarom is voor placecats gekozen. De afbeeldingen kunnen dus afwijken van de screenshot in de opdracht. Bootstrap CSS en JS komen nog wel via de CDN; alle inhoudelijke foto's staan lokaal.
