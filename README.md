# FAB-portfolio

Statisk portfolio i HTML5, CSS og Vanilla JavaScript uden afhængigheder eller buildproces.

## Status

Forsiden er implementeret ud fra Figma `x6UAZJg511tXdSHrx3tTbd`, frames `54:49` (1440 px) og `54:117` (390 px). Figma er ikke ændret. De tre casesider er oprettet med tekster fra Figma og gyldige projekt- og tilbagelinks. De to manglende originale mobilskærmbilleder er hentet fra Figma efter særskilt godkendelse og gemt lokalt.

## Filer og redigering

- `index.html`: den godkendte forside, uændret under caseimplementeringen.
- `yin-yoga.html`, `faybel-collection.html`, `horror-house.html`: casesider med ordrette Figma-tekster.
- `assets/css/cases.css`: isoleret caselayout; indlæses kun af casesiderne.
- `assets/css/styles.css`: layout, farver, typografi, responsive regler og marquee.
- `assets/css/fonts.css`: lokale originale Cormorant Garamond Regular/Italic og Inter Regular/Medium.
- `assets/fonts/`: fontfiler og SIL Open Font License for begge familier.
- `assets/js/main.js`: pause/genoptag samt måling af marquee-grupper efter fontindlæsning.
- `assets/images/portfolio-billeder/`: eksisterende originalbilleder, uændrede, samt de godkendte `FAB-horror-figma-original.png`, `FAB-yoga-mobil-figma-original.png` og `FAB-horror-mobil-figma-original.png` hentet fra Figma.

Designvariabler findes i `:root`. Breakpoints ved 768 og 1100 px er tekniske interpolationsvalg mellem Figma-referencerne. Mobilnavigationen bevarer de tre tekstlinks. Billeder anvendes på tværs af skærmstørrelser; portrættets og Horror House-kortets beskæring følger Figma. Marquee har to identiske grupper, 32 px/s hastighed og den godkendte pauseknap. Ved reduceret bevægelse er animation og smooth scroll deaktiveret. Uden JavaScript er båndet statisk.

Ankre: `projekter`, `yin-yoga`, `faybel-collection`, `horror-house`, `om-mig`, `kontakt`. Casesidernes tilbagelinks peger på `index.html#` efterfulgt af det respektive projektnavn.

## Lokal visning

Åbn `index.html` i browseren, eller kør `python3 -m http.server 8000 --bind 127.0.0.1` fra projektmappen og besøg http://127.0.0.1:8000.

## Kontrol og begrænsninger

Udført: JavaScript-syntakskontrol med `node --check`, kontrol af lokale HTML-ressourcestier, billeddimensioner samt visuel sammenligning af lokale billedmotiver med Figma-reference. Alle forsideressourcer findes. Alle tre casesidelinks har nu destinationsfiler. Statisk kontrol af alle fire sider bekræfter én H1 pr. side, entydige ankre, korrekte tilbage- og oversigtslinks. Afsluttende kontrol bekræfter, at alle lokale links og ressourcer findes, alle ankre er gyldige, og alle billeder har dimensioner og alt-tekst. PhpStorm-inspektion rapporterer ingen kodefejl; kun svage adviseringer om dansk stavekontrol og decimaler i Figma-letter-spacing. Hashkontrol bekræfter, at forsiden, dens CSS og JavaScript er uændrede.

Ikke udført: browserbaseret sammenligning ved 390/1440 px og øvrige bredder, zoom-, tastatur-, animationstest, konsolkontrol, Lighthouse eller tværbrowserkontrol. Casesiderne er udviklet uden Computer Use efter brugerens ønske; ingen browsermotor til automatiseret rendering er blevet anvendt. Visuel præcision og WCAG 2.2 AA er derfor endnu ikke endeligt verificeret.

Ingen pakker er installeret. Ingen Git-initialisering, commits, push eller publicering er foretaget.

## Casesidernes designreference

Yin Yoga: `96:42` / `96:102`. Faybel Collection: `109:44` / `109:95`. Horror House: `142:46` / `142:112`. Desktop 1440 px, mobil 390 px. Tablet interpoleres med Grid ved 768 og 1100 px. Samme billedfiler anvendes på alle bredder. Figma-originalens mobilskærmbilleder er projektillustrationer, ikke alternative billedfiler til responsive viewportbredder.

Horror House åbner `https://tema3.dimalevchenko.dk/` i en ny fane med `noopener noreferrer`. Alle navigationselementer er almindelige links og kræver ikke JavaScript eller browserhistorik.
