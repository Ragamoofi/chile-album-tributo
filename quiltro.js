/* Sobres ganados en Quiltro. Los dos juegos están en el mismo dominio: Quiltro suma contadores
   que nunca bajan en localStorage y aquí solo se entrega la diferencia con lo ya recibido. */
(function(){
const BUZON='quiltro.album',RECIBIDOS='chile-album-quiltro',RUTA='/quiltro/';
const leer=k=>{try{return JSON.parse(localStorage.getItem(k))||null}catch(e){return null}};
const num=x=>Number.isSafeInteger(x)&&x>0?x:0;

function recibir(){
  if(account.paused)return;
  const box=leer(BUZON);if(!box||typeof box.id!=='string'||!/^[a-z0-9]{4,40}$/.test(box.id))return;
  S.quiltro=S.quiltro||{};
  /* Como los regalos: sin cuenta, una partida nueva en este equipo no vuelve a cobrar. */
  const local=account.active?{}:leer(RECIBIDOS)||{};
  const ya=k=>Math.max(num(S.quiltro[box.id]&&S.quiltro[box.id][k]),num(local[box.id]&&local[box.id][k]));
  const n=Math.max(0,num(box.normal)-ya('n')),g=Math.max(0,num(box.dorado)-ya('g'));
  if(!n&&!g)return;
  const total={n:Math.max(num(box.normal),ya('n')),g:Math.max(num(box.dorado),ya('g'))};
  S.packs+=n;S.gold=(S.gold||0)+g;S.quiltro[box.id]=total;
  if(!(account.active)){local[box.id]=total;try{localStorage.setItem(RECIBIDOS,JSON.stringify(local))}catch(e){}}
  save();ui();snd('reward');
  const partes=[n&&n+(n>1?' sobres':' sobre'),g&&g+(g>1?' sobres dorados':' sobre dorado')].filter(Boolean);
  toast('🐕 ¡Trajiste '+partes.join(' y ')+' de Quiltro!');
}

/* Antes de salir del álbum se explica de qué se trata. Los topes son los de Quiltro (src/meta/album.ts). */
function explicar(){
  const paso=(icono,titulo,texto)=>'<li><span class="emoji">'+icono+'</span><div><b>'+titulo+'</b>'+texto+'</div></li>';
  modal('<div class="qt"><h2><span class="emoji">🐕</span> Quiltro</h2>'+
    '<p>Un juego aparte: un perro quiltro recorre Chile esquivando y peleando. Mientras juegas, ¡puedes ganar sobres para tu álbum!</p><ul>'+
    paso('🎁','Los enemigos sueltan sobres','Es raro, así que cada uno vale. Los jefes tienen más probabilidades.')+
    paso('✨','Normales y dorados','Los dorados solo los sueltan los enemigos más fuertes. Máximo al día: 5 normales y 2 dorados.')+
    paso('🦴','Recógelo y es tuyo','Pasa por encima. Queda guardado aunque después pierdas.')+
    paso('📖','Vuelve al álbum','Los sobres llegan solos, si juegas en este mismo navegador.')+
    '</ul><p class="qt-pregunta">¿Quieres ir a jugar?</p>'+
    '<div class="row"><button class="btn" id="qtIr" type="button">Ir a Quiltro</button><button class="btn ghost" type="button" data-close>Ahora no</button></div></div>');
  document.querySelector('#qtIr').addEventListener('click',()=>{save();location.assign(RUTA)});
}

const boton=document.querySelector('#quiltroBtn');
if(boton){boton.hidden=false;boton.addEventListener('click',explicar)}

setTimeout(recibir,2800);
addEventListener('pageshow',()=>setTimeout(recibir,600));
addEventListener('storage',e=>{if(e.key===BUZON)recibir()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)recibir()});
})();
