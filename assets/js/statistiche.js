/* Caricato per primo in ogni pagina.
   Statistiche: Microsoft Clarity e Google Analytics 4. Con i codici vuoti e' tutto spento e non compare nessun avviso.
   Prima di scrivere un codice leggere LEGGIMI.md: va aggiornata anche la Content-Security-Policy. */
const STATISTICHE = { clarity: "zyoqaeuyui", google: "G-RQDV2J8Y2W" };
document.documentElement.classList.add("js");
document.documentElement.dataset.statistiche = STATISTICHE.clarity || STATISTICHE.google ? "si" : "no";
