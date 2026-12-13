# Voor-en-na-tabel Lighthouse (Mobile)

Gemeten op Mobile, met de vier categorieën.

| pagina | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| startpagina, voor | 92 | 94 | 100 | 91 |
| startpagina, na | 100 | 100 | 100 | 100 |
| portfolio.html, voor | 58 | 94 | 100 | 91 |
| portfolio.html, na | 99 | 100 | 100 | 100 |
| project-1.html, voor | 58 | 96 | 100 | 91 |
| project-1.html, na | 99 | 100 | 100 | 100 |
| contact.html, voor | 99 | 96 | 96 | 91 |
| contact.html, na | 100 | 100 | 96 | 100 |

"Voor": gemeten op https://theo-braem.netlify.app (Mobile, privévenster).
"Na": gemeten op de nieuwe versie van de bestanden, op Mobile.

## Wat ik veranderde (de drie grootste problemen en de rest van de checklist)
1. **Zware afbeeldingen** (Performance): de projectfoto's waren png's tot 2,3 MB. Omgezet naar WebP
   (20 tot 115 kB). Largest Contentful Paint ging van 14 s naar 1,7 s, Performance van 58 naar 99.
2. **Geen description en canonical** (SEO): elke pagina kreeg description, canonical en Open Graph. SEO: 91 -> 100.
3. **Te weinig contrast** (Accessibility): groene tekst #00D084 op wit gaf 2,03 op 1. In de witte blokken
   (lichte stand) staat de tekst nu in #1A365D uit mijn eigen kleurenpalet: 12,14 op 1.
   Groen #00D084 blijft op de blauwe achtergrond (5,11 op 1). Accessibility: 94 -> 100.

Verder:
- index.html: 3 keer `<h1>` -> 1 `<h1>`, "Over mij" en "Wat is netwerk- en systeembeheer?" zijn nu `<h2>`
  (zelfde tekst, zelfde opmaak). Kapotte `<link>`/`<meta>` op regel 12 hersteld.
- Projectpagina's: eigen titel ("Project 1" t.e.m. "Project 6") in plaats van overal "Project".
- Projectfoto's: elke foto een eigen alt-tekst in plaats van "Het netwerkrek van het thuisnetwerk".
- Contactformulier werkt online via Netlify Forms (`name="contact" method="POST" data-netlify="true"`).
- Contact blijft 96 bij Best Practices: de kaart gaf een fout in de console tijdens de meting.

## Andere testen
- Echte telefoon: alles werkte.
- Tweede browser: alles werkte.
- Link gedeeld op WhatsApp: het kaartje met titel, tekst en afbeelding verscheen.
- Donkere modus: alles werkte.
- Validator (File Upload): geen errors in mijn eigen code.

## Robots en AI (stap 6)
Ik weer de robots van AI-bedrijven in mijn robots.txt, zodat mijn teksten en projecten niet gebruikt worden om AI-modellen te trainen.
Gewone zoekmachines zoals Google mogen mijn site wel lezen, dus recruiters kunnen mijn portfolio nog altijd vinden.
