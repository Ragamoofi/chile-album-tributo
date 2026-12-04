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
  <div class="cvleaf"><div class="cvfront"><div class="cvborder"><div class="cvrays"></div><div class="cvstar">★</div><h2>CHILE</h2><div class="cvline"></div><h3>ÁLBUM TRIBUTO</h3><small>EDICIÓN I</small><div class="cvprog"><i id="cvfill"></i></div><em id="cvtxt"></em></div></div><div class="cvback" aria-hidden="true"></div></div></div>
  <div class="cvbtns"><button class="btn" id="cvOpen">Abrir álbum ✦</button><button class="btn ghost" id="cvIndex">📖 Índice</button></div></div>`;
document.body.append(cover);
const coverButtons=$$('.cvbtns button',cover);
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
      if(!reduced){
        const turn=startCoverAnimation(leaf,[{transform:'rotateY(0deg)'},{transform:`rotateY(${narrow?-165:-174}deg)`}],880,'cubic-bezier(.32,.04,.2,1)');
        motion.push(turn,startCoverAnimation(book,[
          {transform:'translateX(0) rotateY(-6deg) rotateX(3deg) scale(1)'},
          {transform:narrow?'translateX(31%) scale(.74)':'translateX(50%)'}
        ],880,'cubic-bezier(.32,.04,.2,1)'));
        await turn.finished;
      }else{
        // Keep the transition visible while avoiding a large rotation.
        cover.classList.add('cv-static-open');
        const soften=startCoverAnimation(book,[{opacity:.45},{opacity:1}],220);
        motion.push(soften);
        await soften.finished;
      }
      const reveal=startCoverAnimation(cover,[{opacity:1},{opacity:0}],reduced?280:360);
      motion.push(reveal);
      await reveal.finished;
    }else{
      cover.classList.add(reduced?'cv-static-open':'cv-native-fallback');
      await sleep(reduced?220:880);
      cover.classList.add('cv-fade-fallback');
      await sleep(reduced?280:360);
    }
  }finally{
    finishCover();
    cover.classList.remove('cv-static-open','cv-native-fallback','cv-fade-fallback');
    motion.forEach(animation=>animation.cancel());
    lastChap=-1;
    window.onRender();
  }
}
$('#cvOpen').onclick=closeCover;
$('#cvIndex').onclick=()=>{finishCover();indexModal()};
$('#brand').onclick=openCover;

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
const BADGES=[
 {id:'first',i:'📌',n:'Primera lámina',d:'Pega tu primera lámina',t:()=>stuckCount()>=1},
 ...[10,25,50,75,100].map(p=>({id:'p'+p,i:p===100?'👑':'📈',n:p+'% del álbum',d:`Pega el ${p}% de las láminas`,t:()=>stuckCount()>=Math.ceil(TOTAL*p/100)})),
 {id:'perf10',i:'🎯',n:'Pulso firme',d:'10 láminas pegadas perfectas',t:()=>perfCount()>=10},
 {id:'perf50',i:'🔬',n:'Pulso de cirujano',d:'50 láminas pegadas perfectas',t:()=>perfCount()>=50},
 {id:'perf200',i:'🏆',n:'Maestro del pegado',d:'200 láminas perfectas',t:()=>perfCount()>=200},
 {id:'pp1',i:'💎',n:'Página impecable',d:'Una página con todas las láminas perfectas',t:()=>perfPages()>=1},
 {id:'pp10',i:'✨',n:'Diez impecables',d:'10 páginas impecables',t:()=>perfPages()>=10},
 {id:'epic10',i:'🥇',n:'Brillo dorado',d:'Pega 10 láminas épicas',t:()=>rarStuck('epic')>=10},
 {id:'holo5',i:'🌈',n:'Cazador de holos',d:'Pega 5 láminas legendarias',t:()=>rarStuck('legendary')>=5},
 {id:'holoAll',i:'🔮',n:'Señor del holo',d:'Pega todas las legendarias',t:()=>rarStuck('legendary')>=rarTotal('legendary')},
 {id:'open10',i:'🎁',n:'Abre sobres',d:'Abre 10 sobres',t:()=>S.opened>=10},
 {id:'open100',i:'📦',n:'Sobre tras sobre',d:'Abre 100 sobres',t:()=>S.opened>=100},
 {id:'open300',i:'🏭',n:'Fábrica de sobres',d:'Abre 300 sobres',t:()=>S.opened>=300},
 {id:'st3',i:'🔥',n:'Constante',d:'Racha de 3 días',t:()=>(S.best||S.streak||0)>=3},
 {id:'st7',i:'📅',n:'Una semana',d:'Racha de 7 días',t:()=>(S.best||S.streak||0)>=7},
 {id:'st30',i:'🗓️',n:'Un mes entero',d:'Racha de 30 días',t:()=>(S.best||S.streak||0)>=30},
 {id:'q5',i:'🧠',n:'Curioso',d:'Acierta 5 preguntas del día',t:()=>(S.quizOk||0)>=5},
 {id:'q20',i:'🎓',n:'Sabio de Chile',d:'Acierta 20 preguntas del día',t:()=>(S.quizOk||0)>=20},
 ...GROUPS.map((g,i)=>({id:'s'+i,i:g.icon||'★',n:g.name,d:'Completa la sección «'+g.name+'»',t:()=>secDone(i)}))
];
function checkBadges(){if(!S.badges)S.badges=[];const nw=BADGES.filter(b=>!S.badges.includes(b.id)&&b.t());
  if(nw.length){nw.forEach((b,i)=>{S.badges.push(b.id);setTimeout(()=>{toast(`${b.i} Insignia: ${b.n}`);snd('reward')},i*900)});save()}}
function statsModal(){checkBadges();const earned=BADGES.filter(b=>b.t()).length,days=S.started?Math.max(1,Math.round((Date.now()-new Date(S.started).getTime())/864e5)+1):1;
  const bar=(r)=>{const n=rarStuck(r),t=rarTotal(r);return `<div class="srow"><span>${RAR[r].n}</span><span class="sb"><i style="width:${n/t*100}%;background:linear-gradient(90deg,${RAR[r].c.join(',')})"></i></span><b>${n}/${t}</b></div>`};
  const relics=typeof ReliquiasVivas==='undefined'?null:ReliquiasVivas.collectionStats?.();
  const pins=typeof ChapitasAlbum==='undefined'?null:ChapitasAlbum.collectionStats?.();
  const pinBar=pins?`<div class="srow" data-chap-stat><span>Chapitas pegadas</span><span class="sb"><i style="width:${pins.owned/pins.total*100}%;background:linear-gradient(90deg,#c38522,#f8dc86)"></i></span><b>${pins.owned}/${pins.total}</b></div>`:'';
  const relicBar=relics?`<div class="srow" data-rv-stat><span>Reliquias Vivas</span><span class="sb"><i style="width:${relics.owned/relics.total*100}%;background:linear-gradient(90deg,#8854f0,#d3a9ff)"></i></span><b>${relics.owned}/${relics.total}</b></div>`:'';
  const box=(v,l)=>`<div class="sbox"><b>${v}</b><small>${l}</small></div>`;
  modal(`<h2>🏅 Logros y estadísticas</h2>
  <div class="sgrid">${box(stuckCount()+'/'+TOTAL,'láminas pegadas')}${box(donePages()+'/'+NPAGES,'páginas completas')}${box(perfCount(),'pegadas perfectas')}${box(perfPages(),'páginas impecables')}${box(crookedCount(),'pegadas chuecas')}${box(S.opened||0,'sobres abiertos')}${box(S.streak||0,'racha actual')}${box(S.best||S.streak||0,'mejor racha')}${box(S.quizOk||0,'preguntas acertadas')}${box(days,'días jugando')}</div>
  <h3 class="sh">Por rareza</h3>${['common','rare','epic','legendary'].map(bar).join('')}${pinBar}${relicBar}
  <h3 class="sh">Insignias <small>${earned}/${BADGES.length}</small></h3>
  <p style="margin:0 0 8px;font-size:.72rem;color:#b9c3e7">Las insignias no dan sobres. Completar una sección desbloquea su chapita.</p>
  <div class="bgrid">${BADGES.map(b=>{const ok=b.t();return `<div class="bdg ${ok?'ok':''}" title="${b.n} — ${b.d}"><i class="emoji">${ok?b.i:'🔒'}</i><b>${b.n}</b><small>${b.d}</small></div>`}).join('')}</div>
  <div class="row">${S.completed?'<button class="btn" id="certBtn">🏆 Mi certificado</button>':''}<button class="btn ghost" data-close>Cerrar</button></div>`);
  ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-close]'))return closeOverlay();if(e.target.id==='certBtn')certModal()}}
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
async function drawCert(name){const W=1400,H=990,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  try{await document.fonts.load('900 60px Cinzel')}catch(e){}
  const F=w=>`${w} px`,serif="'Cinzel',Georgia,serif";
  let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fbf1d4');g.addColorStop(.5,'#f3e2b0');g.addColorStop(1,'#ead39a');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='#b8862b';x.lineWidth=14;x.strokeRect(34,34,W-68,H-68);x.lineWidth=3;x.strokeRect(58,58,W-116,H-116);
  x.strokeStyle='#d33a52';x.lineWidth=6;x.strokeRect(74,74,W-148,H-148);
  x.textAlign='center';x.fillStyle='#2a1c06';
  x.fillStyle='#0f3a8a';x.font=`900 120px ${serif}`;x.fillText('★',W/2,230);
  x.fillStyle='#2a1c06';x.font=`900 64px ${serif}`;x.fillText('CERTIFICADO',W/2,320);
  x.font=`700 30px ${serif}`;x.fillText('ÁLBUM TRIBUTO · CHILE · EDICIÓN I',W/2,372);
  x.fillStyle='#b8862b';x.fillRect(W/2-220,400,440,4);
  x.fillStyle='#4a3512';x.font=`600 28px ${serif}`;x.fillText('Se certifica que',W/2,468);
  x.fillStyle='#0f3a8a';let fs=84;x.font=`900 ${fs}px ${serif}`;while(x.measureText(name).width>W-300&&fs>34){fs-=4;x.font=`900 ${fs}px ${serif}`}x.fillText(name,W/2,566);
  x.fillStyle='#b8862b';x.fillRect(W/2-380,590,760,3);
  x.fillStyle='#4a3512';x.font=`600 28px ${serif}`;x.fillText(`completó el álbum con sus ${TOTAL} láminas sobre las cosas de Chile,`,W/2,650);
  x.fillText('de Arica a Magallanes, del desierto a los hielos.',W/2,690);
  x.font=`700 24px ${serif}`;x.fillStyle='#6b4c14';
  x.fillText(`${perfCount()} láminas perfectas  ·  ${S.opened||0} sobres abiertos  ·  ${S.badges?S.badges.length:0} insignias`,W/2,760);
  const d=new Date(S.completed||Date.now()).toLocaleDateString('es-CL',{day:'numeric',month:'long',year:'numeric'});
  x.fillText(d,W/2,810);
  // sello
  x.save();x.translate(W-250,H-240);x.rotate(-.2);const rg=x.createRadialGradient(0,0,10,0,0,95);rg.addColorStop(0,'#e0495f');rg.addColorStop(1,'#a3192f');x.fillStyle=rg;x.beginPath();x.arc(0,0,92,0,6.283);x.fill();
  x.strokeStyle='#ffe8a3';x.lineWidth=4;x.beginPath();x.arc(0,0,76,0,6.283);x.stroke();x.fillStyle='#ffe8a3';x.font=`900 80px ${serif}`;x.fillText('★',0,24);x.font=`900 16px ${serif}`;x.fillText('100%',0,56);x.restore();
  x.fillStyle='#8b6a2a';x.font=`600 18px ${serif}`;x.fillText('Hecho por fans, sin fines de lucro',W/2,H-100);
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
async function checkFinish(){if(S.completed||finishing||stuckCount()<TOTAL)return;finishing=true;S.completed=Date.now();save();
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
openCover();
window.afterUI();
