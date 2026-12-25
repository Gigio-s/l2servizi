/* L2 Servizi - condominio interattivo: luci, apertura dei piani, scheda servizio */
(function(){
  var svg=document.querySelector('.l2-palazzo'); if(!svg) return;
  var front=document.querySelector('.casa');
  var SERV={
    f3:{piano:'Terzo piano',titolo:'Pulizie',testo:'Pulizie ordinarie e straordinarie, fine locazione e post cantiere. Per privati, condomini e affitti brevi.',link:'pulizie.html'},
    f2:{piano:'Secondo piano',titolo:'Traslochi',testo:'Traslochi e piccoli trasporti con mezzi propri: smontiamo, imballiamo, carichiamo e rimontiamo.',link:'traslochi.html'},
    f1:{piano:'Primo piano',titolo:'Pittura interni',testo:'Imbiancatura di appartamenti completi o di singole stanze, trattamenti antimuffa e piccoli ripristini.',link:'pittura.html'},
    f0:{piano:'Piano terra',titolo:'Sgomberi, giardino ed esterni',testo:'Sgombero di cantine, garage e appartamenti, pittura dei muri esterni. Per il giardino ti mettiamo in contatto con imprese abilitate.',link:'sgomberi.html',label:'Sgomberi',link2:'giardino-esterni.html',label2:'Giardino ed esterni'}
  };
  var card=document.createElement('div'); card.className='l2-card'; card.setAttribute('role','dialog');
  card.innerHTML='<button class="l2-card__close" type="button" aria-label="Chiudi">&times;</button><p class="l2-card__eyebrow"></p><h2 class="l2-card__title"></h2><p class="l2-card__text"></p><div class="l2-card__actions"><a class="l2-card__btn l2-card__btn--main" href="traslochi.html">Scopri il servizio</a><a class="l2-card__btn l2-card__btn--alt" href="giardino-esterni.html" style="display:none"></a><a class="l2-card__btn" href="contatti.html#preventivo">Preventivo gratuito</a></div>';
  (front||document.body).appendChild(card);

  // Telefono: la vista si avvicina al piano in scena. Zona da inquadrare di ogni piano: x, y, larghezza, altezza minima
  var tel=matchMedia('(max-width:767px),(max-height:500px) and (max-width:950px)'), ZONE={f3:[236,36,528,262],f2:[8,296,752,592],f1:[236,462,528,190],f0:[8,640,984,260]}, vista=null;
  function zona(f){ var z=ZONE[f], W=svg.clientWidth||1, H=svg.clientHeight||1, sotto=opened&&innerWidth<innerHeight?Math.max(0,svg.getBoundingClientRect().bottom-innerHeight+card.offsetHeight):0, V=Math.max(90,H-sotto), w=z[2], h=w*V/W, y;
    if(h<z[3]){ h=z[3]; w=h*W/V; }
    y=z[1]+z[3]/2-h/2; y=Math.max(Math.min(y,905-h),Math.min(30,905-h));
    if(y>34&&y<112&&f==='f2'){ w*=871/h; h=871; y=34; }  // l'insegna si vede tutta o niente
    return [z[0]+z[2]/2-w/2,y,w,w*H/W]; }
  function inquadra(dt){ if(!tel.matches){ if(vista!==0){ svg.setAttribute('viewBox','0 0 1000 1000'); vista=0; } return; }
    var a=zona(ora||'f3'), c=vista&&!ferma?1-Math.exp(-dt*4.2):1, fermo=vista&&vista.every(function(v,n){return Math.abs(v-a[n])<.15}); if(fermo) return;
    vista=vista&&c<1?vista.map(function(v,n){return v+(a[n]-v)*c}):a; svg.setAttribute('viewBox',vista.map(function(v){return v.toFixed(2)}).join(' ')); }
  var NOMI={f3:'Terzo piano: pulizie',f2:'Secondo piano: traslochi',f1:'Primo piano: pittura interni',f0:'Piano terra: cantine, garage e giardino'};
  var floors=['f3','f2','f1','f0'], S=window.L2scene.scene, ferma=window.L2scene.ferma, opened=null, ora=null, t=0, i=-1, sopra=false, prima=null;
  var tasti={}; document.querySelectorAll('.scelta button').forEach(function(b){ tasti[b.dataset.piano]=b; b.addEventListener('click',function(e){ e.stopPropagation(); if(opened===b.dataset.piano) close(); else open(b.dataset.piano); }); });
  function mostra(f){ if(ora===f) return; floors.forEach(function(x){svg.classList.remove('open-'+x,'is-'+x)}); ora=f; t=S[f].da; if(f){ S[f].draw(t); svg.classList.add('open-'+f,'is-'+f); floors.forEach(function(x){ if(tasti[x]) tasti[x].classList.toggle('attivo',x===f); }); i=floors.indexOf(f); } }
  function passo(n){ var dt=prima===null?0:Math.min((n-prima)/1000,.1); prima=n; document.body.classList.toggle('sceso',scrollY>innerHeight*.75); if(document.body.classList.contains('fermo')||scrollY>innerHeight){ requestAnimationFrame(passo); return; } inquadra(dt);
    if(ora){ if(!ferma){ t+=dt; S[ora].draw(t); if(tasti[ora]) tasti[ora].style.setProperty('--p',opened?1:Math.min(1,(t-S[ora].da)/S[ora].dura).toFixed(3)); if(!opened&&!sopra&&t>=S[ora].da+S[ora].dura) mostra(floors[(i+1)%4]); } }
    requestAnimationFrame(passo); }
  mostra('f3'); if(ferma) S.f3.draw(3); requestAnimationFrame(passo);

  function open(f){
    if(opened===f) return;
    opened=f; mostra(f); svg.classList.add('is-open');
    var d=SERV[f];
    card.querySelector('.l2-card__eyebrow').textContent=d.piano;
    card.querySelector('.l2-card__title').textContent=d.titolo;
    card.querySelector('.l2-card__text').textContent=d.testo;
    var mb=card.querySelector('.l2-card__btn--main'); mb.setAttribute('href',d.link); mb.textContent=d.label?d.label:'Scopri il servizio';
    var ab=card.querySelector('.l2-card__btn--alt'); if(d.link2){ab.setAttribute('href',d.link2);ab.textContent=d.label2;ab.style.display='';}else{ab.style.display='none';}
    card.querySelector('.l2-card__actions').classList.toggle('con-due',!!d.link2); card.classList.add('is-visible');
  }
  function close(){ svg.classList.remove('is-open'); card.classList.remove('is-visible'); opened=null; sopra=false; }
  svg.querySelectorAll('.l2-floor').forEach(function(a){
    a.addEventListener('mouseenter',function(){ if(opened||matchMedia('(hover:none)').matches) return; sopra=true; mostra(a.dataset.floor); });
    
    a.setAttribute('aria-label',NOMI[a.dataset.floor]);
    a.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); open(a.dataset.floor); });
    a.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(a.dataset.floor); } });
  });
  svg.addEventListener('mouseleave',function(){ sopra=false; });
  card.querySelector('.l2-card__close').addEventListener('click',function(){ close(); });
  card.addEventListener('click',function(e){ e.stopPropagation(); });
  document.addEventListener('click',function(e){ if(opened && !e.target.closest('.menu,.apri-menu,.scelta')) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
})();
