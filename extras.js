'use strict';
/* CHILE · Álbum Tributo — extras visuales: portada, índice, capítulos, logros, certificado y música.
   Usa las variables globales de game.js (S, CARDS, PAGES, GROUPS, modal, ov, toast, gotoPage...). */

/* ================= CAPÍTULOS (introducción de cada sección) ================= */
const INTROS=[
 'Chile se estira 4.300 km entre el desierto y los hielos. Recorre sus 16 regiones, de Arica a Magallanes.',
 'Desiertos floridos, glaciares, fiordos y bosques milenarios: la naturaleza más variada cabe en un solo país.',
 'Puertos de cerros coloridos, plazas, mercados y barrios con historia. Así se vive la ciudad chilena.',
 'Chile es un país de fuego y agua: más de dos mil volcanes, ríos que bajan de los Andes y lagos de aguas turquesa.',
 'Del puma al huemul, de la vicuña al lobo marino: los mamíferos que habitan montañas, bosques y costas.',
 'Cóndores, flamencos, pingüinos y picaflores: miles de kilómetros de cielo para volar.',
 'El océano Pacífico y los bichos chicos también tienen su historia: peces, mariscos, insectos y más.',
 'Árboles milenarios, flores del desierto y plantas que curan: la flora que crece solo aquí.',
 'Empanadas, cazuelas, mariscos y pan amasado: los sabores que reúnen a las familias chilenas.',
 'Manjar, alfajores, mote con huesillo y un buen terremoto: la mesa dulce y las bebidas de siempre.',
 'Cueca, ramadas, volantines y procesiones: las celebraciones que marcan el calendario chileno.',
 'Mapuche, aymara, rapa nui, diaguita y muchos más: pueblos que habitaban estas tierras mucho antes de Chile.',
 'El Caleuche navega de noche y el Trauco vive en el bosque: criaturas y leyendas de norte a sur.',
 'Héroes, batallas y fechas que forjaron la nación, desde los pueblos originarios hasta la independencia.',
 'Dos premios Nobel de Literatura, artistas y científicos: la creatividad chilena.',
 'Del fútbol de barrio al trekking en la Patagonia: el deporte se vive en la cancha, la nieve y el mar.',
 'Guitarras, charangos y trutrucas: los sonidos que acompañan los bailes y las canciones de Chile.',
 '¿Cachai? Aquí aprenderás las palabras que hacen único el habla de Chile.',
 'Trompos, almacenes y micros: los juegos y los recuerdos de la vida de barrio.',
 'Cobre, litio, vino y los cielos más limpios del mundo: lo que Chile le da al planeta.',
 'Datos y curiosidades que muestran lo extraordinario del país más largo y angosto.',
 'La gran final del álbum: láminas doradas y holográficas con lo más querido de Chile.'
];
let lastChap=-1,chapOn=false,chapT=0;
function showChapter(g,tries=0){const el=$('#chap');if(!el||g!==lastChap)return;if(!ov.hidden&&tries<40)return setTimeout(()=>showChapter(g,tries+1),500);
  el.innerHTML=`<small>Capítulo ${g+1} de ${GROUPS.length}</small><b>${GROUPS[g].icon||''} ${GROUPS[g].name}</b><p>${INTROS[g]||GROUPS[g].sub}</p>`;
  el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(chapT);chapT=setTimeout(()=>el.classList.remove('show'),4200)}
window.onRender=()=>{if(!chapOn)return;const first=single()?view:view*2,ps=single()?[first]:[first,first+1];
  const cand=GROUPS.map((x,i)=>ps.includes(x.first)?i:-1).filter(i=>i>=0&&i!==lastChap),g=cand.length?cand[cand.length-1]:-1;if(g>=0){lastChap=g;showChapter(g)}else if(g<0){const pg=PAGES[ps[0]];if(pg)lastChap=pg.g}};
(()=>{const st=$('#stage'),d=document.createElement('div');d.id='chap';st.append(d)})();

/* ================= PORTADA ================= */
const cover=document.createElement('div');cover.id='cover';cover.hidden=true;
cover.innerHTML=`<div class="cvwrap"><div class="cvbook"><div class="cvpages"><div class="cvin"><span>★</span><p>Un tributo a todo lo que hace único a Chile</p></div></div>
  <div class="cvleaf"><div class="cvfront"><div class="cvborder"><div class="cvrays"></div><div class="cvstar">★</div><h2>CHILE</h2><div class="cvline"></div><h3>ÁLBUM TRIBUTO</h3><small>EDICIÓN I</small><div class="cvprog"><i id="cvfill"></i></div><em id="cvtxt"></em></div></div><div class="cvback" aria-hidden="true"></div></div><button type="button" class="cvhit" aria-label="Abrir desde la portada"></button></div>
  <div class="cvbtns"><button class="btn" id="cvOpen">Abrir álbum ✦</button><button class="btn ghost" id="cvIndex">📖 Índice</button></div></div>`;
document.body.append(cover);
const coverButtons=cover.querySelectorAll('button');
function openCover(){
  $('#cvtxt').textContent=`${stuckCount()} / ${TOTAL} láminas`;
  $('#cvfill').style.width=stuckCount()/TOTAL*100+'%';
  cover.classList.remove('opening');
  coverButtons.forEach(button=>button.disabled=false);
  cover.hidden=false;
  chapOn=false;
}
function finishCover(){
  cover.hidden=true;
  cover.classList.remove('opening');
  chapOn=true;
}
function startCoverAnimation(element, frames, duration, easing='ease'){
  return element.animate(frames,{duration,easing,fill:'forwards'});
}
async function closeCover(){
  if(cover.hidden||cover.classList.contains('opening'))return;
  coverButtons.forEach(button=>button.disabled=true);
  cover.classList.add('opening');
  const book=$('.cvbook',cover),leaf=$('.cvleaf',cover);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow=matchMedia('(max-width: 620px)').matches;
  const motion=[];
  try{
    try{snd('page')}catch{}
    if(typeof cover.animate==='function'){
      // Opening is explicitly requested by the button. Reduce the travel time
      // when the system requests less motion.
      const duration=reduced?540:880;
      const easing=reduced?'ease-out':'cubic-bezier(.32,.04,.2,1)';
      const turn=startCoverAnimation(leaf,[
        {transform:'rotateY(0deg)'},
        {transform:`rotateY(${narrow?-165:-174}deg)`}
      ],duration,easing);
      motion.push(turn,startCoverAnimation(book,[
        {transform:'translateX(0) rotateY(-6deg) rotateX(3deg) scale(1)'},
        {transform:narrow?'translateX(31%) scale(.74)':'translateX(50%)'}
      ],duration,easing));
      await turn.finished;
      const reveal=startCoverAnimation(cover,[{opacity:1},{opacity:0}],reduced?280:360);
      motion.push(reveal);
      await reveal.finished;
    }else{
      cover.classList.add('cv-native-fallback');
      await sleep(reduced?540:880);
      cover.classList.add('cv-fade-fallback');
      await sleep(reduced?280:360);
    }
  }finally{
    finishCover();
    cover.classList.remove('cv-native-fallback','cv-fade-fallback');
    motion.forEach(animation=>animation.cancel());
    lastChap=-1;
    window.onRender();
  }
}
$('#cvOpen').onclick=closeCover;
$('.cvhit',cover).onclick=closeCover;
$('#cvIndex').onclick=()=>{finishCover();indexModal()};
/* El nombre del álbum (arriba a la izquierda) lleva a la portada Laminitas, para cambiar de álbum.
   Antes de salir se guarda lo pendiente en la nube. */
$('#brand').onclick=async()=>{
  const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),q=new URLSearchParams(location.search);
  const destino=local?'/laminitas/'+(q.has('local')?'?local':''):'https://ragamoofi.github.io/laminitas/';
  try{const acc=window.albumAccount;if(acc&&acc.flush)await Promise.race([acc.flush(),new Promise(r=>setTimeout(r,2500))])}catch(e){}
  location.href=destino};

/* ================= ÍNDICE ================= */
function indexModal(){
  modal(`<h2>📖 Índice del álbum</h2><div class="idx">${GROUPS.map((g,i)=>{const cs=CARDS.filter(c=>c.g===i),n=cs.filter(c=>S.stuck[c.id]).length,pgs=PAGES.reduce((a,p,k)=>{if(p.g===i){a[0]=Math.min(a[0],k+1);a[1]=Math.max(a[1],k+1)}return a},[999,0]);
    return `<div class="irow ${n===cs.length?'done':''}" data-g="${i}"><span class="ii emoji">${g.icon||'★'}</span><span class="it"><b>${i+1}. ${g.name}</b><small>${g.sub} · pág. ${pgs[0]}–${pgs[1]}</small><span class="ib"><i style="width:${n/cs.length*100}%"></i></span></span><em>${n===cs.length?'✔':n+'/'+cs.length}</em></div>`}).join('')}</div>
  <div class="row"><button class="btn ghost" data-close>Cerrar</button></div>`);
  ov.onclick=async e=>{if(e.target===ov||e.target.closest('[data-close]'))return closeOverlay();const r=e.target.closest('[data-g]');
    if(r){const g=+r.dataset.g;closeOverlay();chapOn=true;lastChap=-1;await gotoPage(GROUPS[g].first,false);window.onRender()}}}

/* ================= LOGROS Y ESTADÍSTICAS ================= */
const stuckList=()=>CARDS.filter(c=>S.stuck[c.id]);
const perfCount=()=>stuckList().filter(c=>S.stuck[c.id].q==='p').length;
const crookedCount=()=>stuckList().filter(c=>S.stuck[c.id].q==='c').length;
const perfPages=()=>PAGES.filter(p=>p.cards.every(c=>S.stuck[c.id]&&S.stuck[c.id].q==='p')).length;
const donePages=()=>PAGES.filter(p=>p.cards.every(c=>S.stuck[c.id])).length;
const secDone=g=>CARDS.filter(c=>c.g===g).every(c=>S.stuck[c.id]);
const rarStuck=r=>CARDS.filter(c=>c.rarity===r&&S.stuck[c.id]).length, rarTotal=r=>CARDS.filter(c=>c.rarity===r).length;
/* Insignias: cada una tiene categoría, valor actual y meta (para mostrar su progreso). Las de sección ('s'+i) abren la chapita de esa sección. */
const secCount=()=>GROUPS.filter((g,i)=>secDone(i)).length;
const CATS=[['alb','📖','Álbum'],['pun','🎯','Puntería'],['rar','💎','Rarezas'],['sob','🎁','Sobres'],['con','🔥','Constancia'],['sec','🗂️','Secciones']];
const mk=(id,cat,i,n,d,cur,goal)=>({id,cat,i,n,d,cur,goal,t:()=>cur()>=goal});
const BADGES=[
 mk('first','alb','📌','Primera lámina','Pega tu primera lámina',stuckCount,1),
 ...[10,25,50,75,100].map(p=>mk('p'+p,'alb',p===100?'👑':'📈',p+'% del álbum','Pega el '+p+'% de las láminas',stuckCount,Math.ceil(TOTAL*p/100))),
 mk('pg10','alb','📄','Diez páginas','Completa 10 páginas',donePages,10),
 mk('pg50','alb','📚','Cincuenta páginas','Completa 50 páginas',donePages,50),
 mk('sec5','alb','🧭','Explorador','Completa 5 secciones',secCount,5),
 mk('sec25','alb','🗺️','Gran viajero','Completa 25 secciones',secCount,25),
 mk('sec50','alb','🌎','Chile de punta a punta','Completa 50 secciones',secCount,50),
 mk('perf10','pun','🎯','Pulso firme','10 láminas pegadas perfectas',perfCount,10),
 mk('perf50','pun','🔬','Pulso de cirujano','50 láminas pegadas perfectas',perfCount,50),
 mk('perf200','pun','🏆','Maestro del pegado','200 láminas perfectas',perfCount,200),
 mk('pp1','pun','💎','Página impecable','Una página con todas las láminas perfectas',perfPages,1),
 mk('pp10','pun','✨','Diez impecables','10 páginas impecables',perfPages,10),
 mk('pp25','pun','🌟','Obra de arte','25 páginas impecables',perfPages,25),
 mk('rare25','rar','🥈','Plata pura','Pega 25 láminas raras',()=>rarStuck('rare'),25),
 mk('epic10','rar','🥇','Brillo dorado','Pega 10 láminas épicas',()=>rarStuck('epic'),10),
 mk('epicAll','rar','👑','Rey del oro','Pega todas las láminas épicas',()=>rarStuck('epic'),rarTotal('epic')),
 mk('holo5','rar','🌈','Cazador de holos','Pega 5 láminas legendarias',()=>rarStuck('legendary'),5),
 mk('holoAll','rar','🔮','Señor del holo','Pega todas las legendarias',()=>rarStuck('legendary'),rarTotal('legendary')),
 mk('open10','sob','🎁','Abre sobres','Abre 10 sobres',()=>S.opened||0,10),
 mk('open100','sob','📦','Sobre tras sobre','Abre 100 sobres',()=>S.opened||0,100),
 mk('open300','sob','🏭','Fábrica de sobres','Abre 300 sobres',()=>S.opened||0,300),
 mk('gold1','sob','✨','Primer dorado','Abre un sobre dorado',()=>S.goldOpened||0,1),
 mk('gold10','sob','🌠','Lluvia de oro','Abre 10 sobres dorados',()=>S.goldOpened||0,10),
 mk('god1','sob','🌌','Sobre divino','Abre un sobre divino',()=>S.godOpened||0,1),
 mk('st3','con','🔥','Constante','Racha de 3 días',()=>S.best||S.streak||0,3),
 mk('st7','con','📅','Una semana','Racha de 7 días',()=>S.best||S.streak||0,7),
 mk('st14','con','🗒️','Dos semanas','Racha de 14 días',()=>S.best||S.streak||0,14),
 mk('st30','con','🗓️','Un mes entero','Racha de 30 días',()=>S.best||S.streak||0,30),
 mk('md3','con','📜','Misionero','Completa las 3 misiones en 3 días',()=>S.misDone||0,3),
 mk('md10','con','🛡️','Cumplidor','Completa las 3 misiones en 10 días',()=>S.misDone||0,10),
 mk('md30','con','⚔️','Leyenda diaria','Completa las 3 misiones en 30 días',()=>S.misDone||0,30),
 mk('q5','con','🧠','Curioso','Acierta 5 preguntas del día',()=>S.quizOk||0,5),
 mk('q20','con','🎓','Sabio de Chile','Acierta 20 preguntas del día',()=>S.quizOk||0,20),
 mk('q50','con','📖','Enciclopedia viviente','Acierta 50 preguntas del día',()=>S.quizOk||0,50),
 ...GROUPS.map((g,i)=>{const cs=CARDS.filter(c=>c.g===i);return mk('s'+i,'sec',g.icon||'★',g.name,'Completa la sección «'+g.name+'»',()=>cs.filter(c=>S.stuck[c.id]).length,cs.length)})
];
function checkBadges(){if(!S.badges)S.badges=[];const nw=BADGES.filter(b=>!S.badges.includes(b.id)&&b.t());
  if(nw.length){nw.forEach((b,i)=>{S.badges.push(b.id);setTimeout(()=>{toast(b.i+' Insignia: '+b.n);snd('reward')},i*900)});save()}}
let lgTab='est',lgCat='todas',lgEst='todos';
function statsModal(){checkBadges();paintLogros()}
function paintLogros(){
  const keep=ov.querySelector('.exp-cuerpo')?.scrollTop||0;
  const ganadas=BADGES.filter(b=>b.t()).length,days=S.started?Math.max(1,Math.round((Date.now()-new Date(S.started).getTime())/864e5)+1):1;
  const pct=Math.round(stuckCount()/TOTAL*100);
  const tile=(v,l,ic)=>'<div class="lg-t"><span class="lg-ic">'+ic+'</span><div><b>'+v+'</b><small>'+l+'</small></div></div>';
  const grupo=(t,ic,tiles)=>'<section class="lg-g"><h3><span>'+ic+'</span>'+t+'</h3><div class="lg-gt">'+tiles.join('')+'</div></section>';
  const bar=r=>{const n=rarStuck(r),t=rarTotal(r),p=Math.round(n/t*100);return '<div class="lg-row"><span class="lg-dot" style="background:linear-gradient(135deg,'+RAR[r].c.join(',')+')"></span><span class="lg-rn">'+RAR[r].n+'</span><span class="lg-bar"><i style="width:'+n/t*100+'%;background:linear-gradient(90deg,'+RAR[r].c.join(',')+')"></i></span><b>'+n+'<small>/'+t+'</small></b><em>'+p+'%</em></div>'};
  const relics=typeof ReliquiasVivas==='undefined'?null:ReliquiasVivas.collectionStats?.();
  const pins=typeof ChapitasAlbum==='undefined'?null:ChapitasAlbum.collectionStats?.();
  const fila=(att,dot,n,o,t,col)=>'<div class="lg-row" '+att+'><span class="lg-dot" style="background:'+dot+'"></span><span class="lg-rn">'+n+'</span><span class="lg-bar"><i style="width:'+o/t*100+'%;background:'+col+'"></i></span><b>'+o+'<small>/'+t+'</small></b><em>'+Math.round(o/t*100)+'%</em></div>';
  const extra=(pins?fila('data-chap-stat','#e0b04a','Chapitas',pins.owned,pins.total,'linear-gradient(90deg,#c38522,#f8dc86)'):'')+(relics?fila('data-rv-stat','#a77bf5','Reliquias',relics.owned,relics.total,'linear-gradient(90deg,#8854f0,#d3a9ff)'):'');
  let cuerpo;
  if(lgTab==='est'){
    cuerpo='<div class="lg-hero"><div class="lg-anillo" style="--p:'+pct+'"><b>'+pct+'<small>%</small></b></div><div class="lg-hd"><div class="lg-ht">'+stuckCount()+' <span>de '+TOTAL+' láminas</span></div>'
     +'<div class="lg-mini"><span><b>'+donePages()+'</b>/'+NPAGES+' páginas</span><span><b>'+secCount()+'</b>/'+GROUPS.length+' secciones</span><span><b>'+ganadas+'</b>/'+BADGES.length+' logros</span></div>'
     +(S.completed?'<button class="xchip on" id="certBtn">🏆 Mi certificado</button>':'')+'</div></div>'
     +'<section class="lg-g"><h3><span>💎</span>Colección</h3><div class="lg-rows">'+['common','rare','epic','legendary'].map(bar).join('')+extra+'</div></section>'
     +grupo('Pegado','📌',[tile(perfCount(),'perfectas','🎯'),tile(perfPages(),'páginas impecables','✨'),tile(crookedCount(),'chuecas','😬')])
     +grupo('Sobres y misiones','🎁',[tile(S.opened||0,'sobres abiertos','📦'),tile((S.goldOpened||0)+(S.godOpened||0),'dorados y divinos','🌟'),tile(S.misDone||0,'días de misiones','📜'),tile(S.quizOk||0,'preguntas acertadas','🧠')])
     +grupo('Constancia','🔥',[tile(S.streak||0,'racha actual','🔥'),tile(S.best||S.streak||0,'mejor racha','📅'),tile(days,'días jugando','⏳')])
     +'';
  }else{
    const pasa=b=>lgEst==='todos'||(lgEst==='logrados'?b.t():!b.t());
    const lista=BADGES.filter(b=>(lgCat==='todas'||b.cat===lgCat)&&pasa(b));
    const prox=lgCat==='todas'&&lgEst!=='logrados'?BADGES.filter(b=>!b.t()&&b.cat!=='sec'&&b.cur()>0).sort((x,y)=>y.cur()/y.goal-x.cur()/x.goal).slice(0,3):[];
    const medalla=b=>{const ok=b.t(),pc=Math.min(100,Math.round(b.cur()/b.goal*100));return '<span class="lg-m '+(ok?'ok':'')+'" style="--p:'+(ok?100:pc)+'"><i class="emoji">'+b.i+'</i></span>'};
    const carta=b=>{const ok=b.t();
      return '<div class="lg-bdg '+(ok?'ok':'')+'" title="'+b.n+' — '+b.d+'">'+medalla(b)+'<div class="lg-bt"><b>'+b.n+'</b><small>'+b.d+'</small>'+(ok?'<em>✔ Lograda</em>':'<em>'+Math.min(b.cur(),b.goal)+' / '+b.goal+'</em>')+'</div></div>'};
    const chico=b=>'<div class="lg-sc '+(b.t()?'ok':'')+'" title="'+b.n+' — '+Math.min(b.cur(),b.goal)+'/'+b.goal+'">'+medalla(b)+'<small>'+b.n+'</small></div>';
    const grilla=lgCat==='sec'?'<div class="lg-secs">'+lista.map(chico).join('')+'</div>':'<div class="lg-lista">'+lista.map(carta).join('')+'</div>';
    cuerpo='<div class="lg-sum"><b>'+ganadas+'</b><span>de '+BADGES.length+' logros</span><span class="lg-bar"><i style="width:'+ganadas/BADGES.length*100+'%"></i></span><em>'+Math.round(ganadas/BADGES.length*100)+'%</em></div>'
     +'<div class="lg-seg">'+[['todos','Todos'],['logrados','Logrados'],['pendientes','Pendientes']].map(c=>'<button class="'+(lgEst===c[0]?'on':'')+'" data-est="'+c[0]+'">'+c[1]+'</button>').join('')+'</div>'
     +'<div class="exp-grp">'+[['todas','✦','Todos']].concat(CATS).map(c=>{const n=BADGES.filter(b=>(c[0]==='todas'||b.cat===c[0])&&b.t()).length,t=BADGES.filter(b=>c[0]==='todas'||b.cat===c[0]).length;return '<button class="xchip '+(lgCat===c[0]?'on':'')+'" data-cat="'+c[0]+'">'+c[1]+' '+c[2]+' <b>'+n+'/'+t+'</b></button>'}).join('')+'</div>'
     +(prox.length?'<h3 class="lg-sh">Más cerca de lograr</h3><div class="lg-lista">'+prox.map(carta).join('')+'</div><h3 class="lg-sh">Todos los logros</h3>':'')
     +(lista.length?grilla:'<p class="lg-vacio">No hay logros en esta vista.</p>')+'<p class="lg-nota">Los logros no dan sobres. Completar una sección desbloquea su chapita.</p>';
  }
  ov.innerHTML='<div class="exp lg"><div class="exp-h"><div class="exp-tabs"><button class="'+(lgTab==='est'?'on':'')+'" data-tab="est">📊 Estadísticas</button><button class="'+(lgTab==='log'?'on':'')+'" data-tab="log">🏅 Logros <small>'+ganadas+'/'+BADGES.length+'</small></button></div><button class="exp-x" data-close aria-label="Cerrar">✕</button></div><div class="exp-cuerpo">'+cuerpo+'</div></div>';
  ov.hidden=false;ov.classList.remove('opening-pack');
  const cb=ov.querySelector('.exp-cuerpo');if(cb)cb.scrollTop=keep;
  ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-close]'))return closeOverlay();
    const t=e.target.closest('[data-tab]');if(t){lgTab=t.dataset.tab;lgCat='todas';lgEst='todos';paintLogros();ov.querySelector('.exp-cuerpo').scrollTop=0;return}
    const c=e.target.closest('[data-cat]');if(c){lgCat=c.dataset.cat;paintLogros();return}
    const q=e.target.closest('[data-est]');if(q){lgEst=q.dataset.est;paintLogros();return}
    if(e.target.id==='certBtn')certModal()}}
$('#statsBtn').onclick=statsModal;

/* ================= FINAL DEL ÁLBUM + CERTIFICADO ================= */
function fireworks(ms=7000){const cv=document.createElement('canvas');cv.id='fw';cv.width=innerWidth;cv.height=innerHeight;document.body.append(cv);const x=cv.getContext('2d'),P=[];
  const cols=['#ffd54a','#ff4d6d','#4dd2ff','#7dffb0','#c77dff','#ffffff'];
  const boom=(px,py)=>{const c=cols[Math.floor(Math.random()*cols.length)];for(let i=0;i<70;i++){const a=Math.random()*6.283,s=1+Math.random()*5;P.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c})}};
  const t0=performance.now();let last=0;
  (function f(t){const el=t-t0;x.fillStyle='rgba(5,7,15,.22)';x.fillRect(0,0,cv.width,cv.height);
    if(el<ms-1500&&t-last>380){last=t;boom(cv.width*(.15+Math.random()*.7),cv.height*(.12+Math.random()*.4));snd('epic')}
    for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.vx*=.99;p.l-=.011;x.globalAlpha=Math.max(0,p.l);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2.2,0,6.283);x.fill()}
    x.globalAlpha=1;for(let i=P.length-1;i>=0;i--)if(P[i].l<=0)P.splice(i,1);
    if(el<ms)requestAnimationFrame(f);else{cv.style.transition='opacity 1s';cv.style.opacity=0;setTimeout(()=>cv.remove(),1000)}})(t0)}
/* Tiempo de juego activo: suma solo mientras la pestaña está visible y hubo actividad en el último minuto */
let ultAct=Date.now(),ultTick=Date.now();
['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{ultAct=Date.now()},{passive:true,capture:true}));
setInterval(()=>{const n=Date.now(),dt=n-ultTick;ultTick=n;
  if(!document.hidden&&n-ultAct<60000&&dt<20000&&!S.completed){S.playMs=(S.playMs||0)+dt;if(Math.floor(S.playMs/30000)!==Math.floor((S.playMs-dt)/30000))save()}},5000);
const fmtTiempo=ms=>{const m=Math.round(ms/6e4),h=Math.floor(m/60);return h?h+' h '+String(m%60).padStart(2,'0')+' min':Math.max(1,m)+' min'};
const fechaLarga=d=>d.toLocaleDateString('es-CL',{day:'numeric',month:'long',year:'numeric'});
function codigoCert(name){let h=2166136261;for(const ch of [name,S.completed,perfCount(),S.opened,S.pid].join('|')){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return 'CH-'+(h>>>0).toString(16).toUpperCase().padStart(8,'0')}
async function drawCert(name){const W=1600,H=1131,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  try{await document.fonts.load('900 60px Cinzel')}catch(e){}
  const serif="'Cinzel',Georgia,serif",txt="'Segoe UI',system-ui,sans-serif";
  const F=(w,px,fam)=>w+' '+px+'px '+fam;
  const oro=(x0,x1)=>{const g=x.createLinearGradient(x0,0,x1,0);[[0,'#8a5f12'],[.25,'#e9c25a'],[.5,'#fff3b8'],[.75,'#d9a23a'],[1,'#8a5f12']].forEach(([o,c])=>g.addColorStop(o,c));return g};
  const sp=px=>{if('letterSpacing' in x)x.letterSpacing=px+'px'};
  // fondo
  let g=x.createRadialGradient(W/2,H*.42,80,W/2,H/2,W*.75);g.addColorStop(0,'#1c2d6b');g.addColorStop(.55,'#0f1a45');g.addColorStop(1,'#050816');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='rgba(242,193,78,.06)';x.lineWidth=1.5;for(let r=70;r<1100;r+=36){x.beginPath();x.arc(W/2,H/2,r,0,6.283);x.stroke()}
  x.save();x.globalAlpha=.05;x.fillStyle='#f2c14e';x.font=F('900',760,serif);x.textAlign='center';x.fillText('★',W/2,H/2+270);x.restore();
  // marcos
  x.strokeStyle=oro(0,W);x.lineWidth=12;x.strokeRect(34,34,W-68,H-68);x.lineWidth=2.5;x.strokeRect(58,58,W-116,H-116);
  x.strokeStyle='rgba(242,193,78,.45)';x.lineWidth=1.2;x.strokeRect(72,72,W-144,H-144);
  // esquinas
  const esq=(cx,cy,sx,sy)=>{x.save();x.translate(cx,cy);x.scale(sx,sy);x.strokeStyle=oro(0,120);x.lineWidth=3;x.beginPath();x.arc(0,0,64,0,Math.PI/2);x.stroke();x.beginPath();x.arc(0,0,40,0,Math.PI/2);x.stroke();
    x.fillStyle='#f5d97a';x.beginPath();x.moveTo(0,-14);x.lineTo(14,0);x.lineTo(0,14);x.lineTo(-14,0);x.closePath();x.fill();x.restore()};
  esq(58,58,1,1);esq(W-58,58,-1,1);esq(58,H-58,1,-1);esq(W-58,H-58,-1,-1);
  x.textAlign='center';
  // franja de Chile
  x.fillStyle='#0039a6';x.fillRect(W/2-150,106,100,9);x.fillStyle='#f4f4f4';x.fillRect(W/2-50,106,100,9);x.fillStyle='#d52b1e';x.fillRect(W/2+50,106,100,9);
  // estrella
  x.save();x.shadowColor='rgba(242,193,78,.7)';x.shadowBlur=36;x.fillStyle=oro(W/2-70,W/2+70);x.font=F('900',112,serif);x.fillText('★',W/2,235);x.restore();
  // título
  x.save();sp(10);x.fillStyle=oro(W/2-420,W/2+420);x.font=F('900',76,serif);x.fillText('CERTIFICADO DE HONOR',W/2,340);x.restore();
  x.save();sp(5);x.fillStyle='#cdd6ff';x.font=F('600',26,serif);x.fillText('ÁLBUM TRIBUTO · CHILE · EDICIÓN I',W/2,390);x.restore();
  // divisor
  const div=(y,w)=>{x.fillStyle=oro(W/2-w,W/2+w);x.fillRect(W/2-w,y-1.5,w-22,3);x.fillRect(W/2+22,y-1.5,w-22,3);x.fillStyle='#f5d97a';x.beginPath();x.moveTo(W/2,y-10);x.lineTo(W/2+10,y);x.lineTo(W/2,y+10);x.lineTo(W/2-10,y);x.fill()};
  div(430,300);
  x.fillStyle='#9fb0e8';x.font='italic 500 30px '+serif;x.fillText('se otorga a',W/2,495);
  // nombre
  let fs=118;x.font=F('900',fs,serif);while(x.measureText(name).width>W-380&&fs>40){fs-=4;x.font=F('900',fs,serif)}
  x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=14;x.shadowOffsetY=4;x.fillStyle=oro(W/2-500,W/2+500);x.fillText(name,W/2,628);x.restore();
  x.fillStyle=oro(W/2-440,W/2+440);x.fillRect(W/2-440,656,880,3);
  x.fillStyle='#dfe5ff';x.font=F('500',29,serif);
  x.fillText('por completar las '+TOTAL+' láminas del álbum, de Arica a Magallanes,',W/2,720);x.fillText('del desierto de Atacama a los hielos del sur.',W/2,762);
  // datos
  const juego=S.playAtEnd||S.playMs||0;
  const dias=S.started?Math.max(1,Math.round((new Date(S.completed||Date.now())-new Date(S.started+'T00:00:00'))/864e5)+1):1;
  const datos=[[String(TOTAL),'láminas pegadas'],[String(perfCount()),'pegadas perfectas'],[String(S.opened||0),'sobres abiertos'],juego>=6e4?[fmtTiempo(juego),'de juego activo']:[String(dias),'días de aventura']];
  const bw=300,gap=26,x0=(W-(bw*4+gap*3))/2,by=790;
  datos.forEach((d,i)=>{const bx=x0+i*(bw+gap);x.fillStyle='rgba(255,255,255,.055)';x.beginPath();x.roundRect(bx,by,bw,112,16);x.fill();
    x.strokeStyle='rgba(242,193,78,.55)';x.lineWidth=1.6;x.stroke();
    x.fillStyle=oro(bx,bx+bw);x.font=F('900',46,serif);x.fillText(d[0],bx+bw/2,by+58);x.fillStyle='#b9c6f3';x.font=F('500',19,txt);x.fillText(d[1].toUpperCase(),bx+bw/2,by+90)});
  // fechas
  const fin=new Date(S.completed||Date.now()),ini=S.started?new Date(S.started+'T00:00:00'):null;
  x.fillStyle='#cdd6ff';x.font=F('500',22,txt);
  x.fillText(ini&&!isNaN(ini)?'Comenzó el '+fechaLarga(ini):'',400,976);x.fillText('Completado el '+fechaLarga(fin),W-400,976);
  // sello central
  const sx=W/2,sy=985;
  x.fillStyle='#a3192f';[-1,1].forEach(d=>{x.beginPath();x.moveTo(sx+d*20,sy+40);x.lineTo(sx+d*56,sy+82);x.lineTo(sx+d*36,sy+78);x.lineTo(sx+d*16,sy+92);x.lineTo(sx+d*2,sy+50);x.closePath();x.fill()});
  const rg=x.createRadialGradient(sx-18,sy-18,6,sx,sy,76);rg.addColorStop(0,'#fff3b8');rg.addColorStop(.45,'#e9c25a');rg.addColorStop(1,'#8a5f12');
  x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=16;x.fillStyle=rg;x.beginPath();for(let i=0;i<32;i++){const a=i/32*6.283,r=i%2?70:78;x.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}x.closePath();x.fill();x.restore();
  x.strokeStyle='#6b4a0c';x.lineWidth=3;x.beginPath();x.arc(sx,sy,58,0,6.283);x.stroke();
  x.fillStyle='#3a2606';x.font=F('900',62,serif);x.fillText('★',sx,sy+16);x.font=F('900',16,serif);x.fillText('100%',sx,sy+44);
  // firma y código
  const cod=codigoCert(name);x.fillStyle='rgba(242,193,78,.6)';x.fillRect(250,1040,300,2);x.fillRect(W-550,1040,300,2);
  x.fillStyle='#e9c25a';x.font='italic 600 30px '+serif;x.fillText('Álbum Tributo',400,1030);x.fillText(cod,W-400,1030);
  x.fillStyle='#9fb0e8';x.font=F('500',16,txt);sp(3);x.fillText('SELLO DE LA EDICIÓN',400,1068);x.fillText('CERTIFICADO N.º',W-400,1068);sp(0);
  x.fillStyle='rgba(185,198,243,.6)';x.font=F('500',14,txt);sp(4);x.fillText('HECHO POR FANS · SIN FINES DE LUCRO',W/2,142);sp(0);
  return cv}
async function certModal(){const name=S.name||'';
  modal(`<h2>🏆 ¡Álbum completo!</h2><p style="text-align:center;font-size:13px">Escribe tu nombre para tu certificado:</p><input id="cname" class="lsearch" maxlength="32" placeholder="Tu nombre" value="${name.replace(/"/g,'')}">
  <div class="certwrap"><canvas id="certPrev"></canvas></div><div class="row"><button class="btn small" id="certDl">⬇ Descargar PNG</button><button class="btn small" id="certSh">📤 Compartir</button><button class="btn ghost small" data-close>Cerrar</button></div>`);
  const paint=async()=>{const cv=await drawCert(($('#cname').value||'Coleccionista').trim()),p=$('#certPrev');p.width=cv.width;p.height=cv.height;p.getContext('2d').drawImage(cv,0,0)};
  await paint();$('#cname').oninput=()=>{S.name=$('#cname').value;save();paint()};
  const blob=()=>new Promise(r=>$('#certPrev').toBlob(r,'image/png'));
  ov.onclick=async e=>{if(e.target===ov||e.target.closest('[data-close]'))return closeOverlay();
    if(e.target.id==='certDl'){const b=await blob(),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='certificado-album-chile.png';a.click()}
    if(e.target.id==='certSh'){const b=await blob(),f=new File([b],'certificado-album-chile.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'Completé el Álbum Tributo de Chile'}).catch(()=>{});
      else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='certificado-album-chile.png';a.click();toast('Tu navegador no comparte archivos: lo descargué')}}}}
let finishing=false;
async function checkFinish(){if(S.completed||finishing||stuckCount()<TOTAL)return;finishing=true;S.completed=Date.now();S.playAtEnd=S.playMs||0;save();
  if(!ov.hidden)await sleep(1200);
  const b=document.createElement('div');b.id='finale';b.innerHTML='<small>★ ★ ★</small><h2>¡ÁLBUM COMPLETO!</h2><p>Las '+TOTAL+' láminas de Chile están en su lugar</p>';document.body.append(b);
  fireworks(7500);snd('legend');await sleep(7800);b.classList.add('out');await sleep(900);b.remove();finishing=false;certModal()}

/* ================= MÚSICA AMBIENTE (síntesis, sin archivos) ================= */
const MUS={ctx:null,out:null,timer:null,step:0,bar:0,t:0};
const CH=[[110,164.8,220,261.6,329.6],[98,146.8,196,246.9,293.7],[87.3,130.8,174.6,220,261.6],[82.4,123.5,164.8,207.7,246.9]];
const PENTA=[440,523.3,587.3,659.3,784,880];
function pluck(f,t,v=.16,dur=1.4){const c=MUS.ctx,o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();
  o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.003;lp.type='lowpass';lp.frequency.setValueAtTime(2600,t);lp.frequency.exponentialRampToValueAtTime(500,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+dur);
  const g2=c.createGain();g2.gain.value=.35;o.connect(lp);o2.connect(g2).connect(lp);lp.connect(g).connect(MUS.out);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05)}
function thump(t){const c=MUS.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(48,t+.18);g.gain.setValueAtTime(.22,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(MUS.out);o.start(t);o.stop(t+.35)}
function musicTick(){const c=MUS.ctx,E=.21;while(MUS.t<c.currentTime+.6){const ch=CH[MUS.bar%4],s=MUS.step,t=MUS.t;
    const idx=[0,2,3,2,4,3][s];pluck(ch[idx],t,idx===0?.2:.12);
    if(s===0||s===3)thump(t);
    if((s===0||s===3)&&Math.random()<.45){const n=PENTA[Math.floor(Math.random()*PENTA.length)]*(MUS.bar%4===3?.94:1);pluck(n,t+E*.5,.1,1.8)}
    MUS.t+=E;MUS.step++;if(MUS.step>=6){MUS.step=0;MUS.bar++}}}
function musicOn(){try{if(!MUS.ctx){MUS.ctx=new(window.AudioContext||window.webkitAudioContext)();MUS.out=MUS.ctx.createGain();MUS.out.gain.value=.5;
      const d=MUS.ctx.createDelay(1),fb=MUS.ctx.createGain(),wet=MUS.ctx.createGain();d.delayTime.value=.32;fb.gain.value=.34;wet.gain.value=.38;
      MUS.out.connect(MUS.ctx.destination);MUS.out.connect(d);d.connect(fb).connect(d);d.connect(wet).connect(MUS.ctx.destination)}
    MUS.ctx.resume();MUS.t=MUS.ctx.currentTime+.1;MUS.step=0;clearInterval(MUS.timer);MUS.timer=setInterval(musicTick,120)}catch(e){}}
function musicOff(){clearInterval(MUS.timer);MUS.timer=null}
function musicUI(){$('#musicBtn').style.opacity=S.music?1:.4;$('#musicBtn').title=S.music?'Música: activada':'Música: apagada'}
$('#musicBtn').onclick=()=>{S.music=!S.music;save();S.music?musicOn():musicOff();musicUI();if(S.music)toast('🎵 Música ambiente de guitarra y bombo')};
document.addEventListener('visibilitychange',()=>{if(!MUS.ctx)return;if(document.hidden){musicOff();MUS.ctx.suspend()}else if(S.music)musicOn()});
if(S.music)addEventListener('pointerdown',()=>{if(S.music&&!MUS.timer)musicOn()},{once:true});

/* ================= ENGANCHE CON game.js ================= */
window.afterUI=()=>{if(!S.started)S.started=today();checkBadges();checkFinish()};
musicUI();
// Se entra directo al álbum (desde Laminitas o desde el enlace de siempre). La tapa sigue disponible al tocar el título.
finishCover();
window.afterUI();
