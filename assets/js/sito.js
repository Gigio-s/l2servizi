/* L2 Servizi */
(function(){
  var tasto=document.querySelector('.apri-menu'),menu=document.querySelector('.menu');
  function stato(aperto){menu.classList.toggle('aperto',aperto);document.body.classList.toggle('fermo',aperto);tasto.textContent=aperto?(document.documentElement.lang==='en'?'Close':'Chiudi'):'Menu';tasto.setAttribute('aria-expanded',aperto)}
  tasto.addEventListener('click',function(){stato(!menu.classList.contains('aperto'))});
  menu.addEventListener('click',function(e){if(e.target.closest('a'))stato(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')stato(false)});
  addEventListener('pageshow',function(){stato(false)});

  var indice=document.querySelector('.indice');
  if(indice){
    var piu=indice.querySelector('button'),link=[].slice.call(indice.querySelectorAll('a[href^="#"]'));
    var apri=function(v){indice.classList.toggle('aperto',v);piu.setAttribute('aria-expanded',v)};
    piu.addEventListener('click',function(){apri(!indice.classList.contains('aperto'))});
    indice.addEventListener('click',function(e){if(e.target.closest('a'))apri(false)});
    var segna=function(){var qui=null;link.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<innerHeight*.4)qui=a});link.forEach(function(a){a.classList.toggle('qui',a===qui)})};
    addEventListener('scroll',segna,{passive:true});segna();
  }

  // mentre si scrive nel modulo la barra in basso si toglie
  var modulo=document.querySelector('.modulo');
  if(modulo){var campo=function(e){return e.target.matches('input:not([type=checkbox]),textarea,select')};modulo.addEventListener('focusin',function(e){if(campo(e))document.body.classList.add('scrive')});modulo.addEventListener('focusout',function(){document.body.classList.remove('scrive')})}

  var pezzi=document.querySelectorAll('.apertura h1,.apertura p,.blocco>h2,.testo>*,.lavori>*,.voce>*,.trio>a');
  if(!('IntersectionObserver' in window)){pezzi.forEach(function(p){p.classList.add('visto')});return}
  var occhio=new IntersectionObserver(function(l){l.forEach(function(v){if(v.isIntersecting){v.target.classList.add('visto');occhio.unobserve(v.target)}})});
  pezzi.forEach(function(p){p.classList.add('entra');occhio.observe(p)});
})();
