# L2 Servizi - l2servizi.it

Versione 6 del 25/12/2026, adattata al "Manuale di creazione siti web" di Studio Digital Italia, v1.2.
Sito statico HTML + CSS + JS. Questa cartella e' il contenuto della repo. Netlify: nessuna build, si pubblica ".".
Questo file non si legge dal sito: netlify.toml lo blocca.

## Dove si cambia cosa
- Testi: nella pagina .html. Le schede del palazzo in prima pagina: assets/js/palazzo.js
- Statistiche: assets/js/statistiche.js. Codici vuoti = spente, nessun avviso cookie
- Foto: assets/img, formato WebP, larghezza massima 1280

## Decisioni e deroghe al manuale
- Aspetto invariato rispetto alla versione scelta da Luca
- Cartella "font" invece di "fonts": era gia' cosi'
- Statistiche pronte ma spente, finche' non ci sono i due account
- Conservazione delle richieste: 12 mesi. E' una proposta, la conferma Luca
- Modulo: Netlify Forms, deciso da Luca il 24/12/2026. Avviso email da attivare nel pannello Netlify
- Verde: lo fanno imprese abilitate (legge 154/2016, art. 12), con preventivo e fattura propri. I nomi restano privati
- "Mezzi propri" resta, deciso da Luca. La pedana si cita come "a disposizione", senza dire di chi e'. Nessun nome di partner sul sito
- Indirizzo: solo Vicenza, come sugli altri siti di Luca

## In attesa di Luca (non applicato)
- Pulizie, le tre foto (punto 6 su Notion)
- Foto ritoccate con AI: la nota vicino alle foto c'e' gia'. Manca l'elenco di quali sono: lo da' Luca, va scritto qui
- Testo privacy da far controllare

## Dopo che e' online
- [ ] Modulo: attivare Forms e avviso email in Netlify, invio di prova, pagina "Richiesta inviata"
- [ ] HTTPS, un solo indirizzo (l2servizi.it), securityheaders.com, PageSpeed da telefono
- [ ] Se la console del browser non segnala nulla, togliere "-Report-Only" in netlify.toml
- [ ] Search Console e sitemap

## Se si accendono le statistiche, aggiungere alla Content-Security-Policy
- Clarity: script-src e connect-src https://*.clarity.ms
- Analytics: script-src https://www.googletagmanager.com; connect-src https://*.google-analytics.com https://*.analytics.google.com

## Mappa dei dati personali
- Visita: Netlify, dati tecnici
- Modulo: Netlify, poi Gmail
- Contatto diretto: telefono, Gmail, WhatsApp

## Foto prese da internet (25/12/2026)
- pulizie-hero: Pexels 4239125 (licenza libera)
- esterni-siepe: Pexels 5231138 (licenza libera)
- esterni-prato: Pexels 17151642 (licenza libera, marchio tolto)
- esterni-recinzione: Pexels 221027 (licenza libera)
- americans-base: DVIDS 1012840, Paolo Bovo, pubblico dominio, 2/7/2013. Ritoccata: tolti i militari e aggiunto cielo. La frase in fondo alla pagina inglese e' richiesta dal Dipartimento americano: non toglierla

## Animazioni della home (25/12/2026)
- assets/js/scene.js: disegni e movimenti dei quattro piani. assets/js/palazzo.js: ordine dei piani, clic e scheda
- I piani si animano da soli in sequenza. Durata in secondi di ogni piano: "dura" in scene.js
- Chi ha chiesto meno movimento nel telefono o nel PC vede una scena ferma

## Telefono (25/12/2026)
- Regole in fondo a assets/css/sito.css, sotto "Telefono". Valgono fino a 767 px e per il telefono in orizzontale
- Index: la vista si avvicina al piano in scena (ZONE in palazzo.js), sotto ci sono i tasti dei servizi, preventivo e WhatsApp
- Altre pagine: barra fissa in basso Chiama, WhatsApp, Preventivo. Sparisce mentre si scrive nel modulo

## Recensioni (25/12/2026)
- Copiate dal profilo Google L2Traslochi. Il voto e il numero (5,0 e 19) sono scritti in index, contatti e pagine dei servizi: vanno aggiornati a mano
- Non aggiungere le stelle nei dati per Google (aggregateRating): Google non lo permette per le recensioni sulla propria attivita'

## SEO (25/12/2026)
- Index: sotto il palazzo ci sono i testi per Google e per le risposte AI. Non toglierli
- Immagini per la condivisione su WhatsApp e social: assets/img/anteprima-*.jpg, 1200x630
- Niente llms.txt e niente FAQPage: Google dice che non servono
