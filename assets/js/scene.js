/* L2 Servizi - le quattro scene animate del palazzo in home. Va caricato prima di palazzo.js */
(function(){
var svg=document.querySelector('.l2-palazzo'),room=svg.querySelector('.interior-f2'),scene={},lift=svg.querySelector('.l2-lift');
var N='http://www.w3.org/2000/svg',K='#0b0f16',T=12;
function el(n,a,p){var e=document.createElementNS(N,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function cl(v){return v<0?0:v>1?1:v}
function s(t,a,b){t=cl((t-a)/(b-a));return t*t*(3-2*t)}
function lin(t,a,b){return cl((t-a)/(b-a))}
function mix(a,b,k){return a+(b-a)*k}
function box(w,h,p){var g=el('g',{},p);el('rect',{x:-w/2,y:-h/2,width:w,height:h,fill:'#c99a5b',stroke:K,'stroke-width':4,'stroke-linejoin':'round'},g);el('rect',{x:-4,y:-h/2+2,width:8,height:h-4,fill:'#e6c48d'},g);el('path',{d:'M'+(w/2-10)+' '+(h/2-6)+'h5',stroke:K,'stroke-width':2.5,'stroke-linecap':'round'},g);return g}
function joint(ax,ay,bx,by,l,dir){var dx=bx-ax,dy=by-ay,d=Math.min(Math.hypot(dx,dy),2*l-.01)||.01,h=Math.sqrt(l*l-d*d/4),u=Math.hypot(dx,dy)||1;dx/=u;dy/=u;return [ax+dx*d/2-dy*h*dir,ay+dy*d/2+dx*h*dir,ax+dx*d,ay+dy*d]}
function limb(p,c,w){var a=el('path',{stroke:K,'stroke-width':w+6,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},p),b=el('path',{stroke:c,'stroke-width':w,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},p);return function(d){a.setAttribute('d',d);b.setAttribute('d',d)}}
function person(p,o){
  var g=el('g',{},p),r={g:g};
  r.arm2=limb(g,o.scuro,5);r.leg2=limb(g,'#17283d',6);r.shoe2=el('path',{fill:K},g);
  r.leg1=limb(g,'#24405f',6);r.shoe1=el('path',{fill:K},g);
  r.body=el('path',{stroke:K,'stroke-width':4,fill:o.maglia,'stroke-linejoin':'round'},g);
  r.band=el('path',{stroke:'#f3d27a','stroke-width':4,fill:'none'},g);
  r.head=el('g',{},g);
  el('circle',{r:10.5,fill:'#fff3df',stroke:K,'stroke-width':4},r.head);
  el('path',{d:'M-11.5 -2.5 a11.5 11.5 0 0 1 21.5 -3 l8.5 1.5 q1 3 -2 3 z',fill:o.cap,stroke:K,'stroke-width':3.5,'stroke-linejoin':'round'},r.head);
  el('circle',{cx:5.5,cy:3.2,r:1.7,fill:K},r.head);
  r.hold=el('g',{},g);r.arm1=limb(g,o.maglia,5);r.hand=el('circle',{r:3.6,fill:'#fff3df',stroke:K,'stroke-width':2.5},g);
  return r}
function pose(r,q){ // q: x,f,walk(px percorsi),w(0-1),bend,hx,hy,hx2,hy2,look
  var D=q.passo!=null?q.passo:(q.f<0?-q.x:q.x);var bob=q.w*Math.abs(Math.sin(D/26*Math.PI))*2.4,hipY=-37+q.bend*15-bob+q.w*1.5,hipX=-q.bend*7,a=q.bend*.95+q.w*.07+(q.lean||0),shX=hipX+Math.sin(a)*29,shY=hipY-Math.cos(a)*29+(q.fiato||0);
  r.g.setAttribute('transform','translate('+q.x.toFixed(2)+' '+(q.g||441)+') scale('+q.f.toFixed(3)+' 1)');
  function foot(o){var c=((D/52+o)%1+1)%1,x,y=0;if(c<.5)x=13-c*52;else{var k=(c-.5)*2;x=-13+26*(k*k*(3-2*k));y=-Math.sin(k*Math.PI)*8}
    var rest=o?-7:6;return[mix(rest,x,q.w),y*q.w]}
  [[0,r.leg1,r.shoe1],[.5,r.leg2,r.shoe2]].forEach(function(L){var f=foot(L[0]);var j=joint(hipX,hipY,f[0],f[1]-6,17.5,-1);L[1]('M'+hipX+' '+hipY+'L'+j[0]+' '+j[1]+'L'+j[2]+' '+j[3]);
    L[2].setAttribute('d','M'+(j[2]-5)+' '+(j[3]+7)+'v-5q5 -4 8 -1q8 1 8 6z')});
  var nx=Math.cos(a),ny=Math.sin(a);
  function P(u,v){return (hipX+(shX-hipX)*v+nx*u).toFixed(1)+' '+(hipY+(shY-hipY)*v+ny*u).toFixed(1)}
  r.body.setAttribute('d','M'+P(-8,-.12)+'L'+P(-9,.8)+'Q'+P(-8,1.12)+' '+P(0,1.12)+'Q'+P(8,1.12)+' '+P(8.5,.8)+'L'+P(8,-.12)+'Z');
  r.band.setAttribute('d','M'+P(-7,.34)+'L'+P(6.5,.34));
  var hdx=shX+Math.sin(a*.7)*15,hdy=shY-Math.cos(a*.7)*15;
  r.head.setAttribute('transform','translate('+hdx.toFixed(1)+' '+hdy.toFixed(1)+') rotate('+(a*28+(q.look||0)).toFixed(1)+')');
  function arm(L,hx,hy){var j=joint(shX,shY+4,hx,hy,16,1);L('M'+shX+' '+(shY+4)+'L'+j[0]+' '+j[1]+'L'+j[2]+' '+j[3]);return j}
  arm(r.arm2,q.hx2,q.hy2);var j=arm(r.arm1,q.hx,q.hy);r.hand.setAttribute('cx',j[2]);r.hand.setAttribute('cy',j[3])}

// --- stanza
room.innerHTML='';
var defs=el('defs',{},svg),cp=el('clipPath',{id:'sala2'},defs);el('rect',{x:253,y:307,width:494,height:156},cp);
var R=el('g',{'clip-path':'url(#sala2)'},room);
el('rect',{x:253,y:307,width:494,height:156,fill:'#efe3c8'},R);
el('path',{d:'M430 307h60l70 134h-190z',fill:'#f8eed6'},R);
el('rect',{x:253,y:441,width:494,height:22,fill:'#c9a77a'},R);
el('path',{d:'M253 452h90M372 452h140M541 452h206',stroke:'#a98658','stroke-width':2.5},R);
el('rect',{x:253,y:431,width:494,height:10,fill:'#e0cfa8'},R);
// portafinestra aperta
el('rect',{x:253,y:322,width:58,height:119,fill:'#a9cbe4'},R);el('path',{d:'M253 366q10 -9 18 0q9 -11 20 0h20v75h-58z',fill:'#8fb3d0'},R);
el('path',{d:'M253 322h58v119',fill:'none',stroke:K,'stroke-width':4},R);
el('path',{d:'M311 324l26 8v106l-26 3z',fill:'#cfe2ef',stroke:K,'stroke-width':4,'stroke-linejoin':'round'},R);el('path',{d:'M311 380l26 2',stroke:K,'stroke-width':3},R);
var tenda=el('path',{fill:'#b5523b',stroke:K,'stroke-width':3.5,'stroke-linejoin':'round'},R);
el('path',{d:'M253 318h70',stroke:K,'stroke-width':5,'stroke-linecap':'round'},R);
// quadro gia' staccato: resta il segno sul muro
el('rect',{x:372,y:338,width:44,height:34,fill:'#e4d5b2'},R);el('circle',{cx:394,cy:335,r:2.5,fill:K},R);
var lamp=el('g',{},R);el('path',{d:'M0 0V20',stroke:K,'stroke-width':3},lamp);el('path',{d:'M-13 33h26l-6 -13h-14z',fill:K},lamp);el('circle',{cy:36,r:5.5,fill:'#f3d27a'},lamp);
// scatole, pianta, tappeto, quadro
[[664,421,50,38],[714,423,42,34],[672,385,46,34],[715,392,34,28]].forEach(function(b){box(b[2],b[3],R).setAttribute('transform','translate('+b[0]+' '+b[1]+')')});
el('path',{d:'M706 378l-3 -16h20l-3 16z',fill:'#b5523b',stroke:K,'stroke-width':3.5,'stroke-linejoin':'round'},R);
var pianta=el('g',{},R);el('path',{d:'M0 0q-16 -6 -15 -22q14 4 15 22q-3 -20 4 -30q9 14 -2 30q8 -14 17 -13q-2 12 -19 13z',fill:'#9cc47a',stroke:K,'stroke-width':3,'stroke-linejoin':'round'},pianta);
var fermo=el('g',{},R),B=box(38,30,fermo),A2=el('g',{},R),B2=box(38,30,A2);
var w2=person(R,{maglia:'#4f78a8',scuro:'#3b608b',cap:'#ffffff'}),w1=person(R,{maglia:'#2c4a6e',scuro:'#24405f',cap:'#f3d27a'});
var nastro=el('path',{stroke:'#f8eed6','stroke-width':5,'stroke-linecap':'round'},A2);
w2.hold.appendChild(document.createComment(''));

// --- carrello del montamobili comandato da qui
var car=lift.querySelector('.lift-car'),sofa=lift.querySelector('.lift-sofa');sofa.innerHTML='';
var su=box(38,30,sofa);su.setAttribute('transform','translate(0 -21)');car.style.animation=sofa.style.animation='none';car.style.opacity=1;sofa.style.opacity=1;
var ruota=el('g',{},null),mezzo=el('g',{},null);lift.insertBefore(mezzo,lift.firstChild);
[[62,820,34,28],[62,794,28,24]].forEach(function(b){box(b[2],b[3],mezzo).setAttribute('transform','translate('+b[0]+' '+b[1]+')')});
var giu=box(38,30,mezzo);
var top=403,bot=22,co=Math.cos(74*Math.PI/180),si=Math.sin(74*Math.PI/180);

function draw(t,abs){
  lamp.setAttribute('transform','translate(500 307) rotate('+(Math.sin(abs*1.3)*2.5).toFixed(2)+')');
  pianta.setAttribute('transform','translate(713 362) rotate('+(Math.sin(abs*1.7)*2).toFixed(2)+')');
  var v=Math.sin(abs*1.6)*4;tenda.setAttribute('d','M253 320h20q'+(2+v)+' 40 '+(-6+v)+' 74h-14z');
  var fia=Math.sin(abs*2.4)*.6;
  // omino 1: prende la scatola pronta e la porta al montamobili
  var X0=524,X1=338,go=lin(t,3,5.7),back=lin(t,7.1,9.8),x=t<7?mix(X0,X1,s(t,3,5.7)):mix(X1,X0,s(t,7.1,9.8));
  var f=t<2.7||t>9.9?1:t<7?-1:1; f=t<2.7?1:t<3?mix(1,-1,s(t,2.7,3)):t<6.8?-1:t<7.1?mix(-1,1,s(t,6.8,7.1)):1; if(Math.abs(f)<.32)f=.32;
  var w=(go>0&&go<1)?Math.min(1,go*7,(1-go)*7):(back>0&&back<1)?Math.min(1,back*7,(1-back)*7):0;
  var pick=s(t,1.8,2.2)*(1-s(t,2.2,2.7)),drop=s(t,5.7,6.15)*(1-s(t,6.25,6.7)),bend=Math.max(pick,drop*.75);
  var held=t>2.2&&t<6.2,dt=f<0?-x:x;
  var bx=mix(36,25,s(t,2.2,2.7)),by=mix(-15,-46,s(t,2.2,2.7));
  if(t>5.7){bx=mix(25,X1-301.1,s(t,5.7,6.15));by=mix(-46,-15,s(t,5.7,6.15))}
  if(held){by+=w*Math.abs(Math.sin(dt/26*Math.PI))*-2.4}
  var sw=-Math.cos(dt/52*2*Math.PI)*13*w,hx=4+sw,hy=-37+w*1,h2x=3-sw,h2y=-37;
  var reach=t<3?s(t,1.6,2.2):t<6.2?1:1-s(t,6.2,6.6);
  if(t<6.7&&t>1.5){var tx=held?bx-4:36-4,ty=held?by+15:-2;if(t>=6.2){tx=X1-301.1-4;ty=0}
    hx=mix(hx,tx,reach);hy=mix(hy,ty,reach);h2x=mix(h2x,tx+12,reach);h2y=mix(h2y,ty-2,reach)}
  // si asciuga la fronte mentre aspetta
  var fr=s(t,10.2,10.6)*(1-s(t,11.4,11.8));hx=mix(hx,11+Math.sin(t*9)*3*fr,fr);hy=mix(hy,-76,fr);
  pose(w1,{x:x,f:f,d:dt,w:w,bend:bend,hx:hx,hy:hy,hx2:h2x,hy2:h2y,look:fr*-8,fiato:fia*(1-w)});
  // scatola pronta / in mano / sul montamobili
  fermo.style.display=t<6.2?'':'none';
  if(t<2.2)B.setAttribute('transform','translate(560 426)');else{B.setAttribute('transform','translate('+(x+bx*f).toFixed(1)+' '+(441+by).toFixed(1)+')')}
  if(t<2.2)R.insertBefore(fermo,A2);else R.insertBefore(fermo,w1.g.nextSibling?w1.g:null);
  // omino 2: esce, torna con un'altra scatola, la chiude col nastro
  var o=lin(t,3.1,5.2),r=lin(t,5.4,7.4),x2=t<5.3?mix(600,790,s(t,3.1,5.2)):mix(790,600,s(t,5.4,7.4));
  var f2=t<2.8?-1:t<3.1?mix(-1,1,s(t,2.8,3.1)):t<5.3?1:-1;if(Math.abs(f2)<.32)f2=.32;
  var wb=(o>0&&o<1)?Math.min(1,o*7,(1-o)*7):(r>0&&r<1)?Math.min(1,r*7,(1-r)*7):0,d2=f2<0?-x2:x2;
  var giuB=s(t,7.4,7.9),tape=(t>8.2&&t<11.9)?1:0,tk=tape*s(t,8.2,8.5)*(1-s(t,11.5,11.9));
  var b2=Math.max(giuB*(1-s(t,8,8.4)*.45)*(t<11.5?1:1-s(t,11.5,11.95)),0)*.95,porta=t>5.3&&t<7.9;
  var bbx=mix(25,40,giuB),bby=mix(-46,-15,giuB)-wb*Math.abs(Math.sin(d2/26*Math.PI))*2.4;
  var s2=-Math.cos(d2/52*2*Math.PI)*13*wb,ax=4+s2,ay=-37,cx=3-s2,cy=-37;
  if(porta){ax=bbx-4;ay=bby+15;cx=ax+12;cy=ay-2}
  var pass=(Math.sin((t-8.5)*3.4-1.57)+1)/2;
  if(t>=7.9&&t<11.95){var u=1-s(t,11.5,11.95);ax=mix(4,mix(36,26+pass*28,tk),u);ay=mix(-37,mix(0,-33,Math.max(tk,s(t,8,8.3))),u);cx=mix(3,30,u);cy=mix(-37,-30,u)}
  pose(w2,{x:x2,f:f2,d:d2,w:wb,bend:b2*.8,hx:ax,hy:ay,hx2:cx,hy2:cy,look:0,fiato:-fia*(1-wb)});
  A2.style.display=t>5.3?'':'none';
  B2.setAttribute('transform',t<7.9?'translate('+(x2+bbx*f2).toFixed(1)+' '+(441+bby).toFixed(1)+')':'translate(560 426)');
  if(tk>0&&t<11.6){nastro.style.display='';nastro.setAttribute('d','M'+(574)+' 411H'+(600-(26+Math.max(pass,t>9.5?1:0)*28)).toFixed(1))}else nastro.style.display=t>=11.6?'':'none';
  // montamobili
  var down=s(t,6.7,9.2),up=s(t,9.9,11.9),p=mix(top,bot,down);if(t>9.9)p=mix(bot,top,up);
  car.style.transform='translateX('+p.toFixed(2)+'px)';sofa.style.display=(t>=6.2&&t<9.2)?'':'none';
  var hop=s(t,9.2,9.8);giu.style.display=t>=9.2||t<1.6?'':'none';
  var gx=190+bot*co,gy=836-bot*si-21;
  giu.setAttribute('transform','translate('+mix(gx,112,hop).toFixed(1)+' '+(mix(gy,819,hop)-Math.sin(hop*Math.PI)*10).toFixed(1)+')');
  giu.style.opacity=t<1.6?1-s(t,.9,1.6):1;
}

scene.f2={da:1.5,dura:8.6,draw:function(t){draw(t%T,t)}};

// ===== attrezzi comuni
function clip(id,rs){var c=el('clipPath',{id:id},defs);rs.forEach(function(r){el('rect',{x:r[0],y:r[1],width:r[2],height:r[3]},c)});return 'url(#'+id+')'}
function asta(p){return el('path',{stroke:K,'stroke-width':4,'stroke-linecap':'round',fill:'none'},p)}
// asta tenuta con due mani: testa (tx,ty), omino in x sul pavimento g
function impugna(q,palo,tx,ty,lung){var hx=q.x+15*q.f,hy=q.g-47,dx=tx-hx,dy=ty-hy,d=Math.hypot(dx,dy),L=Math.max(lung,d+14);dx/=d;dy/=d;if(dy<0)L=Math.max(d+2,Math.min(L,(q.g-4-ty)/-dy));
  palo.setAttribute('d','M'+tx.toFixed(1)+' '+ty.toFixed(1)+'L'+(tx-dx*L).toFixed(1)+' '+(ty-dy*L).toFixed(1));
  q.hx=(hx+dx*3-q.x)*q.f;q.hy=hy+dy*3-q.g;q.hx2=(hx+dx*17-q.x)*q.f;q.hy2=hy+dy*17-q.g}
// parete dipinta a strisce, avanti e indietro, ogni passata un colore
function parete(p,cp,o){
  var G=el('g',{'clip-path':cp},p),base=el('rect',{x:o.x0,y:o.y0,width:o.x1-o.x0,height:o.y1-o.y0},G),fatto=el('rect',{y:o.y0,height:o.y1-o.y0},G),ora=el('rect',{rx:3},G),cw=(o.x1-o.x0)/o.n;
  return function(t){var P=o.P,n=Math.floor(t/P),k=Math.min((t%P)/(P-o.pausa),.99999),dir=n%2?-1:1,c=k*o.n,ci=Math.floor(c),fr=c-ci,col=o.colori[(n)%o.colori.length],pre=n?o.colori[(n-1)%o.colori.length]:o.nudo;
    var fine=(t%P)>=P-o.pausa,su=ci%2==0,yt=o.y0+9,yb=o.y1-9,e=s(fr,0,.84),y=su?mix(yb,yt,e):mix(yt,yb,e),sp=s(fr,.84,1),xc=function(i){return dir>0?o.x0+cw*(i+.5):o.x1-cw*(i+.5)};
    var x=mix(xc(ci),xc(Math.min(ci+1,o.n-1)),sp);
    base.setAttribute('fill',pre||'none');fatto.setAttribute('fill',col);ora.setAttribute('fill',col);
    var nf=fine?o.n:ci;fatto.setAttribute('width',cw*nf);fatto.setAttribute('x',dir>0?o.x0:o.x1-cw*nf);
    var a=su?y-9:o.y0-4,b=su?o.y1+4:y+9;ora.setAttribute('x',xc(ci)-cw/2-1);ora.setAttribute('width',cw+2);ora.setAttribute('y',a);ora.setAttribute('height',fine?0:Math.max(0,b-a));
    return {x:x,y:y,dir:dir,k:k,col:col,pos:dir>0?k:1-k,fermo:fine}}}
function posto(p,t,P,pausa,x0,x1,off,min,max){var A=function(d,b){return d>0?Math.max(min,b-off):Math.min(max,b+off)},b=mix(x0,x1,p.pos),x=A(p.dir,b),f=p.dir,w=Math.min(1,(p.dir>0?x-min:max-x)/12)*Math.min(1,(1-p.k)*30)*.85,passo=null;
  if(p.fermo){var u=t%P-(P-pausa),y=A(-p.dir,b),k=s(u,.15,pausa-.1);passo=(f<0?-1:1)*x+k*Math.abs(y-x);f*=mix(1,-1,s(u,pausa*.35,pausa*.65));w=Math.sin(k*Math.PI)*.8;x=mix(x,y,k);if(Math.abs(f)<.32)f=.32}
  return {x:x,f:f,w:w,passo:passo}}
function rullo(p){var g=el('g',{},p);el('path',{d:'M0 11V4',stroke:K,'stroke-width':4},g);g.r=el('rect',{x:-15,y:-9,width:30,height:14,rx:5,stroke:K,'stroke-width':3.5},g);return g}
function brilla(p,x,y,r){return el('path',{d:'M'+x+' '+(y-r)+'l'+r*.28+' '+r*.72+'l'+r*.72+' '+r*.28+'l-'+r*.72+' '+r*.28+'l-'+r*.28+' '+r*.72+'l-'+r*.28+' -'+r*.72+'l-'+r*.72+' -'+r*.28+'l'+r*.72+' -'+r*.28+'z',fill:'#fff',stroke:K,'stroke-width':1.5},p)}

// ===== terzo piano: pulizie
(function(){
  var rm=svg.querySelector('.interior-f3');rm.innerHTML='';var R=el('g',{'clip-path':clip('sala3',[[253,137,494,156]])},rm),g0=271;
  el('rect',{x:253,y:137,width:494,height:156,fill:'#dfeaf0'},R);el('path',{d:'M600 137h90l-60 134h-130z',fill:'#edf4f7'},R);
  el('rect',{x:253,y:g0,width:494,height:22,fill:'#b9cbd6'},R);el('rect',{x:253,y:261,width:494,height:10,fill:'#c9d8e1'},R);
  var lucido=el('rect',{y:g0+2,height:20,fill:'#d9e8f1'},R);
  el('path',{d:'M253 282H747M310 271l-14 22M400 271l-10 22M490 271l-3 22M580 271l5 22M670 271l12 22',stroke:'#a3b8c5','stroke-width':2},R);
  // divano, quadro, lampada
  el('rect',{x:398,y:160,width:52,height:36,fill:'#fff',stroke:K,'stroke-width':4},R);el('path',{d:'M402 192l14 -16 10 9 8 -6 12 13z',fill:'#9cc47a'},R);el('circle',{cx:437,cy:171,r:4,fill:'#f3d27a'},R);
  el('path',{d:'M362 263v8M486 263v8',stroke:K,'stroke-width':6},R);
  el('rect',{x:366,y:212,width:116,height:34,rx:8,fill:'#b5523b',stroke:K,'stroke-width':4},R);el('path',{d:'M424 214v24',stroke:K,'stroke-width':3},R);
  el('rect',{x:356,y:238,width:136,height:25,rx:6,fill:'#c9654d',stroke:K,'stroke-width':4},R);el('rect',{x:348,y:226,width:18,height:37,rx:7,fill:'#b5523b',stroke:K,'stroke-width':4},R);el('rect',{x:482,y:226,width:18,height:37,rx:7,fill:'#b5523b',stroke:K,'stroke-width':4},R);
  // finestra
  var fx=628,fy=150,fw=92,fh=82;el('rect',{x:fx,y:fy,width:fw,height:fh,fill:'#a9cbe4'},R);el('path',{d:'M628 212q12 -12 24 -2q14 -14 28 0q14 -10 40 2v20h-92z',fill:'#7fa5c4'},R);
  var velo=el('g',{},R);el('rect',{x:fx,y:fy,width:fw,height:fh,fill:'#c9cdc8',opacity:.75},velo);el('path',{d:'M640 166q12 8 4 18M664 158q-6 14 8 20M696 170q-10 12 2 26M652 204q12 -4 18 6',stroke:'#8d938c','stroke-width':4,'stroke-linecap':'round',fill:'none'},velo);
  var raggio=el('path',{fill:'#fff',opacity:.75,'clip-path':clip('vetro3',[[fx,fy,fw,fh]])},R);
  el('path',{d:'M628 150h92v82h-92zM674 150v82',fill:'none',stroke:K,'stroke-width':4.5,'stroke-linejoin':'round'},R);el('rect',{x:620,y:232,width:108,height:8,fill:'#fff',stroke:K,'stroke-width':3.5},R);
  var macchie=[[372,284,15],[446,281,11],[512,285,16]].map(function(m){return el('ellipse',{cx:m[0],cy:m[1],rx:m[2],ry:4.5,fill:'#8d7f66'},R)});
  // secchio e sgabello
  el('path',{d:'M268 246q17 -22 34 0',stroke:K,'stroke-width':3,fill:'none'},R);var sch=[[276,244,6],[286,241,8],[296,244,6]].map(function(c){return el('circle',{cx:c[0],cy:c[1],r:c[2],fill:'#fff',stroke:K,'stroke-width':2.5},R)});el('path',{d:'M266 246h38l-5 26h-28z',fill:'#f3d27a',stroke:K,'stroke-width':4,'stroke-linejoin':'round'},R);
  el('path',{d:'M606 254l-5 17M634 254l5 17',stroke:K,'stroke-width':5,'stroke-linecap':'round'},R);el('rect',{x:598,y:247,width:44,height:8,rx:2,fill:'#c99a5b',stroke:K,'stroke-width':3.5},R);
  var b=person(R,{maglia:'#4f78a8',scuro:'#3b608b',cap:'#ffffff'}),panno=el('path',{d:'M-9 -7q9 -5 18 0q3 8 -1 14q-9 4 -17 -1q-3 -6 0 -13z',fill:'#f3d27a',stroke:K,'stroke-width':3},R);R.insertBefore(panno,b.g);
  var palo=asta(R),mocio=el('g',{},R);el('path',{d:'M-13 1q-2 -9 6 -11h14q8 2 6 11q-4 -4 -7 0q-3 -4 -6 0q-3 -4 -7 0q-3 -4 -6 0z',fill:'#fff',stroke:K,'stroke-width':3,'stroke-linejoin':'round'},mocio);
  var a=person(R,{maglia:'#2c4a6e',scuro:'#24405f',cap:'#f3d27a'}),st=[brilla(R,372,276,9),brilla(R,446,280,7),brilla(R,512,277,9),brilla(R,706,164,9),brilla(R,650,214,7)];
  scene.f3={da:0,dura:7,draw:function(t){var P=14,u=t%P,go=lin(u,.4,6),bk=lin(u,7.2,12.8),x=u<6.6?mix(322,540,go):mix(540,322,bk),f=u<6.4?1:u<6.8?mix(1,-1,s(u,6.4,6.8)):u<13.2?-1:mix(-1,1,s(u,13.2,13.6));if(Math.abs(f)<.32)f=.32;
    var w=(go>0&&go<1)||(bk>0&&bk<1)?1:0;w*=Math.min(1,(u<6.6?go:bk)*9,(1-(u<6.6?go:bk))*9);
    var q={x:x,f:f,g:g0+4,d:Math.abs(x-322),w:w*.9,bend:.18};var mx=x+f*(42+Math.sin(t*5.2)*13);impugna(q,palo,mx,g0+3,112);pose(a,q);mocio.setAttribute('transform','translate('+mx.toFixed(1)+' '+(g0+9)+') skewX('+(Math.cos(t*5.2)*-14).toFixed(1)+')');
    var testa=u<6.6?mx:999,la=u<13?1:1-s(u,13,14);lucido.setAttribute('x',253);lucido.setAttribute('width',Math.max(0,Math.min(494,(u<6.6?mx:747)-253)));lucido.style.opacity=la*(u<6.6?1:1);
    macchie.forEach(function(m,i){var mm=[372,446,512][i];m.style.opacity=u>13?s(u,13,14):cl((mm+8-testa)/16);var c=(mm-(322+42))/38.9+.9;var z=cl(1-Math.abs(u-c-.5)/.6);st[i].style.opacity=z;st[i].style.display=z?'':'none'});
    // vetri
    var ph=t*3.6,hx=26+Math.cos(ph)*8+Math.sin(t*.9)*4,hy=-66+Math.sin(ph)*13,bx=612,bg=247;panno.setAttribute('transform','translate('+(bx+hx)+' '+(bg+hy)+') rotate('+(Math.sin(ph)*18)+')');
    pose(b,{x:bx,f:1,g:bg,d:0,w:0,bend:0,lean:.06+Math.cos(ph)*.03,hx:hx-3,hy:hy+2,hx2:9,hy2:-38,look:-10,fiato:0});
    var v=u<12.6?1-s(u,.8,4.6):s(u,12.6,14);velo.style.opacity=v;
    var g=lin(u%4,.2,1.3),gx=mix(600,770,g);raggio.setAttribute('d','M'+gx+' 145l-34 92h-18l34 -92zM'+(gx+14)+' 145l-34 92h-7l34 -92z');raggio.style.display=(u>4.4&&u<12.6&&g>0&&g<1)?'':'none';
    [3,4].forEach(function(i){var z=u>4.6&&u<12.6?cl(1-Math.abs((u%4)-(i==3?1.2:1.7))/.5):0;st[i].style.opacity=z;st[i].style.display=z?'':'none'});
    sch.forEach(function(c,i){c.setAttribute('r',[6,8,6][i]+Math.sin(t*2+i*2)*.9)})}};
})();

// ===== primo piano: pittura
(function(){
  var rm=svg.querySelector('.interior-f1');rm.innerHTML='';var R=el('g',{'clip-path':clip('sala1',[[253,477,494,156]])},rm),g0=611;
  el('rect',{x:253,y:477,width:494,height:156,fill:'#d8d2c4'},R);
  var P=parete(R,clip('muro1',[[253,484,494,117]]),{x0:253,x1:747,y0:484,y1:601,n:15,P:10.2,pausa:1.2,nudo:'#d8d2c4',colori:['#f2c79b','#a9cdb4','#f0d68e','#a8c6de']});
  el('rect',{x:253,y:477,width:494,height:7,fill:'#fff'},R);el('rect',{x:253,y:601,width:494,height:10,fill:'#fff'},R);el('path',{d:'M253 484H747M253 601H747',stroke:K,'stroke-width':2},R);
  el('rect',{x:253,y:g0,width:494,height:22,fill:'#c9a77a'},R);
  // finestra col nastro di carta
  el('rect',{x:520,y:502,width:66,height:68,fill:'#f3d27a'},R);el('rect',{x:526,y:508,width:54,height:56,fill:'#a9cbe4',stroke:K,'stroke-width':4},R);el('path',{d:'M553 508v56M526 534h54',stroke:K,'stroke-width':3},R);
  // telo a terra
  el('path',{d:'M253 611H747V621q-19 9 -38 0q-19 5 -38 0q-19 10 -38 0q-19 6 -38 0q-19 9 -38 0q-19 4 -38 0q-19 10 -38 0q-19 7 -38 0q-19 9 -38 0q-19 5 -38 0q-19 8 -38 0q-19 6 -38 0q-19 9 -38 0V611z',fill:'#fff',stroke:K,'stroke-width':3,'stroke-linejoin':'round'},R);el('path',{d:'M330 616l18 3M470 615l22 3M640 616l16 2',stroke:'#c4ccd2','stroke-width':2.5,'stroke-linecap':'round'},R);
  // mobile coperto
  el('path',{d:'M290 611q-6 -34 6 -52q6 -10 24 -9q12 -8 26 0h26q18 0 22 12q8 20 4 49q-10 -5 -18 0q-10 -6 -20 0q-10 -6 -20 0q-10 -6 -22 0q-12 -6 -28 0z',fill:'#f4f6f7',stroke:K,'stroke-width':4,'stroke-linejoin':'round'},R);el('path',{d:'M312 566q-6 20 -2 36M346 562q4 20 0 42M380 568q6 14 4 32',stroke:'#c4ccd2','stroke-width':3,fill:'none','stroke-linecap':'round'},R);
  // scala e secondo imbianchino
  el('path',{d:'M664 611L678 572M720 611L710 572',stroke:K,'stroke-width':9,'stroke-linecap':'round'},R);el('path',{d:'M664 611L678 572M720 611L710 572',stroke:'#c99a5b','stroke-width':3.5,'stroke-linecap':'round'},R);el('path',{d:'M671 594H715',stroke:K,'stroke-width':4},R);el('rect',{x:670,y:579,width:48,height:7,fill:'#c99a5b',stroke:K,'stroke-width':3.5},R);
  el('path',{d:'M722 590h20l-2 21h-16z',fill:'#fff',stroke:K,'stroke-width':3.5,'stroke-linejoin':'round'},R);var sec=el('path',{d:'M722 590h20l-.6 7q-4 6 -7 0q-3 -3 -6 1l-6 -2z',stroke:K,'stroke-width':2.5},R);
  var b=person(R,{maglia:'#4f78a8',scuro:'#3b608b',cap:'#ffffff'}),pen=el('g',{},R);el('path',{d:'M0 0L7 9',stroke:K,'stroke-width':5,'stroke-linecap':'round'},pen);var set=el('path',{d:'M-7 -8l7 -4l5 8l-6 5z',stroke:K,'stroke-width':2.5,'stroke-linejoin':'round'},pen);
  var palo=asta(R),ru=rullo(R),a=person(R,{maglia:'#ffffff',scuro:'#d9dfe4',cap:'#f3d27a'});
  scene.f1={da:0,dura:7.4,draw:function(t){var p=P(t),q=posto(p,t,10.2,1.2,253,747,32,276,724);
    q={x:q.x,f:q.f,passo:q.passo,g:g0+5,w:q.w,bend:p.y>560?s(p.y,560,592)*.35:0};impugna(q,palo,p.x,p.y+9,92);q.look=-(1-s(p.y,490,590))*14;pose(a,q);
    ru.setAttribute('transform','translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+')');ru.r.setAttribute('fill',p.col);set.setAttribute('fill',p.col);sec.setAttribute('fill',p.col);
    var hx=22+Math.sin(t*3.2)*7,hy=-62+Math.cos(t*3.2)*2;pose(b,{x:690,f:1,g:579,d:0,w:0,bend:0,lean:.04,hx:hx,hy:hy,hx2:8,hy2:-36,look:-16,fiato:0});pen.setAttribute('transform','translate('+(690+hx+2)+' '+(579+hy-8)+') rotate('+(Math.sin(t*3.2)*12)+')')}};
})();

// ===== piano terra: sgombero, esterni, giardino
(function(){
  var X=svg.querySelector('.exterior-f0');X.innerHTML='';var g0=880;
  // facciata
  var P=parete(X,clip('muro0',[[546,648,61,230],[704,648,43,230],[604,648,104,38],[598,803,112,75]]),{x0:546,x1:747,y0:648,y1:878,n:7,P:9.4,pausa:1,nudo:null,colori:['#5b86b8','#f0d68e','#c9654d','#2c4a6e']});
  el('circle',{cx:565,cy:815,r:6,fill:K},X);
  // garage aperto
  el('rect',{x:275,y:738,width:145,height:142,fill:'#4a4234',stroke:K,'stroke-width':5},X);el('path',{d:'M347 738l-46 140h100l-46 -140z',fill:'#5d5341'},X);
  el('path',{d:'M284 786h62M284 818h62M290 786v92M340 786v92',stroke:K,'stroke-width':4},X);
  [[302,775,20,20],[326,778,22,14],[304,806,26,22],[332,809,16,16],[314,861,42,32]].forEach(function(b){box(b[2],b[3],X).setAttribute('transform','translate('+b[0]+' '+b[1]+')')});
  var bici=el('g',{transform:'translate(382 790)'},X);el('path',{d:'M-3 -52v28',stroke:K,'stroke-width':3},bici);el('circle',{cx:-14,cy:0,r:12,fill:'none',stroke:K,'stroke-width':3.5},bici);el('circle',{cx:16,cy:0,r:12,fill:'none',stroke:K,'stroke-width':3.5},bici);el('path',{d:'M-14 0l9 -15h16l5 15M-5 -15l8 16l8 -16M-5 -15l-3 -5h-5M11 -15l1 -7h6',fill:'none',stroke:'#c9654d','stroke-width':3.5,'stroke-linejoin':'round','stroke-linecap':'round'},bici);
  el('rect',{x:278,y:738,width:139,height:16,fill:'#2c4a6e',stroke:K,'stroke-width':4},X);
  var dentro=el('g',{'clip-path':clip('box0',[[278,740,139,140]])},X);
  function cosa(p,i){var g=el('g',{},p);if(i==0)box(38,30,g);
    if(i==1){el('path',{d:'M-8 -16l-9 -12M6 -16l10 -11',stroke:K,'stroke-width':3,'stroke-linecap':'round'},g);el('rect',{x:-20,y:-16,width:40,height:31,rx:4,fill:'#8a5a3c',stroke:K,'stroke-width':4},g);el('rect',{x:-14,y:-10,width:22,height:19,rx:4,fill:'#a9cbe4',stroke:K,'stroke-width':2.5},g);el('path',{d:'M14 -6v0M14 1v0',stroke:K,'stroke-width':4,'stroke-linecap':'round'},g)}
    if(i==2){el('path',{d:'M-14 -28V15M-14 0H14V15',fill:'none',stroke:K,'stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'},g);el('path',{d:'M-14 -28V15M-14 0H14V15',fill:'none',stroke:'#c99a5b','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'},g);el('rect',{x:-17,y:-4,width:34,height:7,rx:2,fill:'#b5523b',stroke:K,'stroke-width':3},g)}return g}
  var pros=[0,1,2].map(function(i){return cosa(dentro,i)}),mano=el('g',{},X),cose=[0,1,2].map(function(i){return cosa(mano,i)});
  // furgone
  var F=el('g',{},X);el('path',{d:'M222 862V790q0 -10 -10 -10H98q-9 0 -15 8L56 822l-26 7q-10 3 -10 14V862z',fill:'#f7f3ea',stroke:K,'stroke-width':5,'stroke-linejoin':'round'},F);
  el('path',{d:'M88 793h20v28H64z',fill:'#a9cbe4',stroke:K,'stroke-width':4,'stroke-linejoin':'round'},F);el('path',{d:'M122 782v78M20 850h202',stroke:K,'stroke-width':3},F);el('rect',{x:123.5,y:826,width:96,height:9,fill:'#f3d27a'},F);el('path',{d:'M111 832h6',stroke:K,'stroke-width':4,'stroke-linecap':'round'},F);el('rect',{x:20,y:836,width:10,height:9,rx:3,fill:'#f3d27a',stroke:K,'stroke-width':3},F);
  var tx=el('text',{x:171,y:817,'text-anchor':'middle','font-family':'Archivo, Arial, sans-serif','font-weight':800,'font-size':27,fill:'#2c4a6e'},F);tx.textContent='L2';
  el('path',{d:'M222 786l15 -6v80l-15 -3z',fill:'#dfe6ea',stroke:K,'stroke-width':4,'stroke-linejoin':'round'},F);
  [60,184].forEach(function(x){el('circle',{cx:x,cy:862,r:17,fill:'#17283d',stroke:K,'stroke-width':5},X);el('circle',{cx:x,cy:862,r:6,fill:'#cfd8de'},X)});
  var w=person(X,{maglia:'#2c4a6e',scuro:'#24405f',cap:'#f3d27a'});X.insertBefore(mano,F);
  var palo=asta(X),ru=rullo(X),pi=person(X,{maglia:'#ffffff',scuro:'#d9dfe4',cap:'#f3d27a'});
  // erba e tosaerba
  var erba=[];for(var i=0;i<27;i++)erba.push([772+i*8.4,9+((i*37)%7)]);var E=el('g',{},X),ciuffi=erba.map(function(){return el('path',{fill:'none',stroke:'#9cc47a','stroke-width':3.5,'stroke-linecap':'round'},E)}),pez=[0,1,2,3,4].map(function(){return el('circle',{r:2.4,fill:'#9cc47a'},X)});
  var man=asta(X),tos=el('g',{},X);el('path',{d:'M-20 -7l4 -13h26l10 9v6z',fill:'#b5523b',stroke:K,'stroke-width':3.5,'stroke-linejoin':'round'},tos);el('rect',{x:-9,y:-27,width:15,height:8,rx:2,fill:'#17283d',stroke:K,'stroke-width':3},tos);el('circle',{cx:-13,cy:-5,r:6,fill:'#17283d',stroke:K,'stroke-width':3},tos);el('circle',{cx:13,cy:-5,r:6,fill:'#17283d',stroke:K,'stroke-width':3},tos);
  var gi=person(X,{maglia:'#6f9a52',scuro:'#587d40',cap:'#f3d27a'});
  scene.f0={da:0,dura:9,draw:function(t){
    // sgombero
    var C=8,n=Math.floor(t/C),u=t%C,i=n%3,A=366,Bx=262,x=u<4?mix(A,Bx,s(u,1.2,3.1)):mix(Bx,A,s(u,4.5,6.4)),go=lin(u,1.2,3.1),bk=lin(u,4.5,6.4),f=u<.9?1:u<1.2?mix(1,-1,s(u,.9,1.2)):u<4.2?-1:u<4.5?mix(-1,1,s(u,4.2,4.5)):1;if(Math.abs(f)<.32)f=.32;
    var ww=u<4?go:bk;ww=ww>0&&ww<1?Math.min(1,ww*7,(1-ww)*7):0;var d=f<0?-x:x,pick=s(u,.1,.5)*(1-s(u,.55,1)),ce=u>.5&&u<3.9;
    var bx=mix(36,25,s(u,.55,1)),by=mix(-16,-46,s(u,.55,1))-ww*Math.abs(Math.sin(d/26*Math.PI))*2.4,sp=s(u,3.1,3.8);bx=mix(bx,72,sp);
    var sw=-Math.cos(d/52*2*Math.PI)*13*ww,hx=4+sw,hy=-37,h2=3-sw,hy2=-37,re=s(u,0,.5)*(1-s(u,3.8,4.2));var th=Math.min(bx-4,33);hx=mix(hx,th,re);h2=mix(h2,th+10,re);hy=mix(hy,by+15,re);hy2=mix(hy2,by+13,re);
    pose(w,{x:x,f:f,g:g0,d:d,w:ww,bend:pick,lean:sp*(1-s(u,3.8,4.2))*.25,hx:hx,hy:hy,hx2:h2,hy2:hy2,look:0,fiato:0});
    cose.forEach(function(c,k){c.style.display=k==i&&ce?'':'none';if(k==i&&ce)c.setAttribute('transform','translate('+(x+bx*f).toFixed(1)+' '+(g0+by).toFixed(1)+')')});
    pros.forEach(function(c,k){var pr=u<.5?k==i:u>4.6&&k==(i+1)%3;c.style.display=pr?'':'none';if(pr)c.setAttribute('transform','translate('+(u<.5?402:mix(446,402,s(u,4.6,5.6)))+' 864)')});
    var bo=u>3.6&&u<4.4?Math.sin((u-3.6)*16)*Math.exp(-(u-3.6)*5)*3:0;F.setAttribute('transform','translate(0 '+bo.toFixed(2)+')');
    // facciata
    var p=P(t),q=posto(p,t,9.4,1,546,747,30,572,722);q={x:q.x,f:q.f,passo:q.passo,g:g0+3,w:q.w,bend:p.y>820?s(p.y,820,868)*.3:0};impugna(q,palo,p.x,p.y+9,110);q.look=-(1-s(p.y,680,860))*18;pose(pi,q);ru.setAttribute('transform','translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+')');ru.r.setAttribute('fill',p.col);
    // prato
    var M=12.6,m=t%M,ga=lin(m,.3,5),gb=lin(m,5.8,10.5),mx=m<5.4?mix(778,922,ga):mix(958,778,gb),fm=m<5?1:m<5.8?mix(1,-1,s(m,5,5.8)):m<11.2?-1:mix(-1,1,s(m,11.2,12));if(m>=5&&m<5.8)mx=mix(922,958,s(m,5,5.8));if(Math.abs(fm)<.32)fm=.32;
    var wm=(ga>0&&ga<1)||(gb>0&&gb<1)?1:0,tr=wm?Math.sin(t*40)*.7:0,tosx=mx+fm*56;
    var qm={x:mx,f:fm,g:g0+4,passo:m>=5&&m<5.8?922+(m-5)*52:null,w:m>=5&&m<5.8?.7:wm*.9,bend:.06,lean:.14,hx:23,hy:-45,hx2:26,hy2:-46,look:4,fiato:0};pose(gi,qm);man.setAttribute('d','M'+(mx+fm*24)+' '+(g0-42)+'L'+(tosx-fm*12)+' '+(g0-12));tos.setAttribute('transform','translate('+tosx.toFixed(1)+' '+(g0+3+tr).toFixed(1)+') scale('+fm.toFixed(2)+' 1)');
    ciuffi.forEach(function(c,k){var e=erba[k],h=e[1]+5;if(m<5.4){if(e[0]<tosx+8)h=4}else h=m>11.2?mix(4,h,s(m,11.2,12.6)):4;var o=Math.sin(t*2+k)*1.4;c.setAttribute('d','M'+(e[0]-3)+' 879l'+(-1.5+o)+' '+(-h*.8)+'M'+(e[0]+1)+' 879l'+(1.5+o)+' '+(-h))});
    pez.forEach(function(c,k){var z=(t*1.6+k*.2)%1;c.style.display=ga>0&&ga<1?'':'none';c.setAttribute('cx',tosx-14-z*26);c.setAttribute('cy',g0-14-Math.sin(z*Math.PI)*(16+k*4))})}};
})();

// ===== regia: un piano alla volta, da solo; il clic apre la scheda
var ferma=matchMedia('(prefers-reduced-motion:reduce)').matches;
window.L2scene={scene:scene,ferma:ferma};
})();
