/* Música de fondo: musica.mp3 en bucle infinito. Botón 🎵 = silenciar/activar; barra = volumen. Reemplaza la música sintetizada. */
(()=>{
const btn=document.getElementById('musicBtn');if(!btn)return;
/* apaga la música sintetizada anterior */
window.musicOn=()=>{};window.musicOff=()=>{};window.musicUI=()=>{};S.music=false;
const a=new Audio('musica.mp3');a.loop=true;a.preload='auto';
if(S.musica==null)S.musica=true;if(S.vol==null)S.vol=.5;
const vol=document.createElement('input');vol.type='range';vol.min=0;vol.max=100;vol.value=Math.round(S.vol*100);vol.id='volBar';vol.title='Volumen';vol.setAttribute('aria-label','Volumen de la música');
vol.style.cssText='width:64px;height:4px;vertical-align:middle;accent-color:#f2c14e;cursor:pointer;margin:0 2px';
btn.insertAdjacentElement('afterend',vol);
function aplicar(){a.volume=Math.max(0,Math.min(1,S.vol));btn.textContent=S.musica&&S.vol>0?'🎵':'🔇';btn.style.opacity=S.musica&&S.vol>0?1:.5;btn.title=S.musica?'Silenciar música':'Activar música';
  if(S.musica&&S.vol>0){if(a.paused)a.play().catch(()=>{})}else a.pause()}
btn.onclick=e=>{e.stopImmediatePropagation();S.musica=!S.musica;if(S.musica&&S.vol===0)S.vol=.5,vol.value=50;save();aplicar()};
vol.oninput=()=>{S.vol=vol.value/100;if(S.vol>0)S.musica=true;aplicar()};vol.onchange=()=>save();
/* los navegadores exigen un toque del usuario antes de reproducir audio */
const arrancar=()=>{if(S.musica&&S.vol>0&&a.paused)a.play().catch(()=>{})};
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,arrancar,{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)a.pause();else arrancar()});
window.musicaAudio=a;aplicar();
})();
