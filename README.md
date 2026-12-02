# Apartmani HELGA – sajt

Statičan sajt (HTML/CSS/JS), bez build koraka. SR na `/`, EN na `/en/`.

## Objava na GitHub Pages
1. Napravi repo i ubaci SADRŽAJ ovog foldera u koren repoa.
2. Settings → Pages → Deploy from branch → `main` / `root`.
3. Fajl `CNAME` postavlja domen `apartmani-helga.rs`. Kod registra domena dodaj DNS: A zapise ka GitHub Pages IP adresama (185.199.108.153, .109.153, .110.153, .111.153) i `www` CNAME ka `<korisnik>.github.io`. Uključi "Enforce HTTPS".
4. Google Search Console: dodaj domen, pošalji `https://apartmani-helga.rs/sitemap.xml`.
5. Google Business Profile: ista adresa i telefon kao na sajtu (Gočka 9, +381 63 608 346).

## Stare adrese
`404.html` preusmerava stare putanje (onama, smestaj, apartman-boss, cenovnik, letnja-basta, hrana, usluge, turisticke-destinacije, mediji-o-nama, preporuke…) na nove stranice.

## Pre objave proveriti
- Udaljenosti na stranici Kraljevo (orijentacione), Krstovgrad nema broj.
- BOSS 80 m², PRESIDENT broj gostiju i soba, naziv doručka.
- Da li broj ima Viber i WhatsApp.
- Booking ocena i broj recenzija na dan objave.

## Izmene
Tekst je u HTML fajlovima (`index.html`, `en/index.html`, `boss/index.html`…). Stil: `site.css`. Ponašanje: `site.js`.
