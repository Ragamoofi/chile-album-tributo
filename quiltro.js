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

const boton=document.querySelector('#quiltroBtn');
if(boton){boton.hidden=false;boton.addEventListener('click',()=>{save();location.assign(RUTA)})}

setTimeout(recibir,2800);
addEventListener('pageshow',()=>setTimeout(recibir,600));
addEventListener('storage',e=>{if(e.key===BUZON)recibir()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)recibir()});
})();
