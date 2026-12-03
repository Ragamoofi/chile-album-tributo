/* Avisa cuando hay una versión nueva del juego publicada, para no quedarse con archivos viejos. */
(()=>{
const mine=(document.querySelector('meta[name=app-version]')||{}).content;if(!mine)return;
let shown=false;
async function revisar(){if(shown)return;
  try{const t=await (await fetch(location.pathname+'?chk='+Date.now(),{cache:'no-store'})).text();
    const m=t.match(/name="app-version" content="([^"]+)"/);if(!m||m[1]===mine)return;
    shown=true;const b=document.createElement('button');
    b.textContent='🔄 Hay una versión nueva del juego: toca para actualizar';
    b.style.cssText='position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:99999;background:#f2c14e;color:#1a1300;border:0;border-radius:12px;padding:10px 18px;font:700 14px system-ui;box-shadow:0 6px 20px #000a;cursor:pointer;max-width:92vw';
    b.onclick=()=>{try{save()}catch(e){}location.reload()};document.body.append(b)}catch(e){}}
setTimeout(revisar,4000);setInterval(revisar,180000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)revisar()});
})();
