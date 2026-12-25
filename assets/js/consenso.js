// Avviso cookie. Si accende da solo quando in assets/js/statistiche.js c'e' almeno un codice
(() => {
  if (document.documentElement.dataset.statistiche !== "si") return;
  const NOME = "l2_cookie", VERSIONE = 1, SEI_MESI = 180 * 864e5;
  const EN = document.documentElement.lang === "en", L = (it, en) => EN ? en : it;
  const leggi = () => { try { const v = JSON.parse(localStorage.getItem(NOME)); return v && v.versione === VERSIONE && Date.now() - v.quando < SEI_MESI ? v : null; } catch { return null; } };
  const carica = src => { const s = document.createElement("script"); s.async = true; s.src = src; document.head.append(s); };
  let partite = false;
  function avvia(v) {
    if (partite) return; partite = true;
    if (v.clarity && STATISTICHE.clarity) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      carica("https://www.clarity.ms/tag/" + encodeURIComponent(STATISTICHE.clarity));
    }
    if (v.google && STATISTICHE.google) {
      window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date()); window.gtag("config", STATISTICHE.google);
      carica("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(STATISTICHE.google));
    }
  }
  function pulisci() { // toglie i cookie statistici gia' scritti quando si cambia idea
    document.cookie.split(";").map(c => c.split("=")[0].trim()).filter(n => /^(_ga|_clck|_clsk)/.test(n)).forEach(n => {
      ["", "; domain=" + location.hostname, "; domain=." + location.hostname.replace(/^www\./, "")].forEach(d => { document.cookie = n + "=; max-age=0; path=/" + d; });
    });
  }
  function salva(clarity, google) {
    const v = { versione: VERSIONE, quando: Date.now(), clarity, google };
    try { localStorage.setItem(NOME, JSON.stringify(v)); } catch {}
    document.getElementById("avviso").remove();
    if (partite) { pulisci(); location.reload(); return; }
    if (clarity || google) avvia(v); else pulisci();
  }
  function mostra(fuoco) {
    if (document.getElementById("avviso")) return;
    const prima = leggi() || {}, d = document.createElement("div");
    d.id = "avviso"; d.className = "avviso"; d.setAttribute("role", "region"); d.setAttribute("aria-label", L("Scelta sui cookie", "Cookie choice"));
    d.innerHTML = '<button type="button" class="chiudi" aria-label="' + L("Chiudi e rifiuta", "Close and decline") + '">×</button><p>' + L("Vorremmo usare cookie statistici per capire come viene usato il sito. Senza il tuo sì non partono. <a>Privacy e cookie</a>", "We would like to use statistics cookies to see how the site is used. They do not start without your yes. <a>Privacy (in Italian)</a>") + '</p><div class="dettaglio" hidden></div><div class="scelte"><button type="button" class="no">' + L("Rifiuta", "Decline") + '</button><button type="button" class="si">' + L("Accetta", "Accept") + '</button></div><button type="button" class="altro" aria-expanded="false">' + L("Personalizza", "Customize") + '</button>';
    d.querySelector("a").href = "/privacy.html#cookie";
    const det = d.querySelector(".dettaglio"), caselle = {};
    [["clarity", L("Microsoft Clarity: come si usano le pagine", "Microsoft Clarity: how pages are used")], ["google", L("Google Analytics: quante visite e da dove", "Google Analytics: how many visits and from where")]].forEach(([k, t]) => {
      if (!STATISTICHE[k]) return;
      const l = document.createElement("label"), i = document.createElement("input"); i.type = "checkbox"; i.checked = !!prima[k]; l.append(i, t); det.append(l); caselle[k] = i;
    });
    const altro = d.querySelector(".altro");
    altro.onclick = () => { if (det.hidden) { det.hidden = false; altro.textContent = L("Salva queste scelte", "Save these choices"); altro.setAttribute("aria-expanded", "true"); } else salva(!!(caselle.clarity && caselle.clarity.checked), !!(caselle.google && caselle.google.checked)); };
    d.querySelector(".no").onclick = d.querySelector(".chiudi").onclick = () => salva(false, false);
    d.querySelector(".si").onclick = () => salva(!!STATISTICHE.clarity, !!STATISTICHE.google);
    document.body.append(d);
    if (fuoco) d.querySelector(".no").focus();
  }
  document.querySelectorAll(".preferenze-cookie").forEach(b => b.addEventListener("click", () => mostra(true)));
  const v = leggi();
  if (v) avvia(v); else mostra(false);
})();
