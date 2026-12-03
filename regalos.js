/* Códigos de regalo: sobres que reparte el organizador. Cada código va firmado y solo sirve para un jugador. */
const GIFT_PUB={"key_ops":["verify"],"ext":true,"kty":"EC","x":"aFfBDzVaGn5YdEg-s3qt_lWPmgVbcDuAoWRSKxDbrHk","y":"lU9N7UGJ0i5xUTVhnzyqhsBYbGv5fVFxZPqkUn1L_2M","crv":"P-256"};
const GIFT_KEY='chile-album-regalos';
const b64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const giftsUsed=()=>{try{return JSON.parse(localStorage.getItem(GIFT_KEY))||{}}catch(e){return {}}};
async function readGift(txt){
  txt=(txt||'').trim().replace(/\s+/g,'');
  if(!txt.startsWith('CHILEGIFT:'))throw 'Ese código no es de regalo.';
  const [p,s]=txt.slice(10).split('.');if(!p||!s)throw 'El código está incompleto.';
  if(!(window.crypto&&crypto.subtle))throw 'Este navegador no puede verificar el código.';
  const key=await crypto.subtle.importKey('jwk',GIFT_PUB,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
  const ok=await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,b64u(s),b64u(p));
  if(!ok)throw 'El código no es válido.';
  const d=JSON.parse(new TextDecoder().decode(b64u(p)));
  if(d.p!==S.pid)throw 'Este código es para otra persona.';
  if(S.gifts[d.i]||giftsUsed()[d.i])throw 'Ese código ya fue canjeado.';
  return d}
function giftModal(){
  modal(`<h2>🎁 Código de regalo</h2><p style="font-size:13px">Pega aquí el código que te dio el organizador para recibir sobres.</p>
  <textarea id="gfTxt" class="bkbox" spellcheck="false" placeholder="CHILEGIFT:..."></textarea>
  <p id="gfMsg" style="text-align:center;font-size:13px;min-height:18px"></p>
  <div class="row"><button class="btn" id="gfGo">Canjear</button><button class="btn ghost" data-close>Cerrar</button></div>`);
  const msg=t=>$('#gfMsg').textContent=t;
  ov.onclick=async e=>{if(e.target===ov||e.target.closest('[data-close]'))return closeOverlay();
    if(e.target.id!=='gfGo')return;
    try{const d=await readGift($('#gfTxt').value);
      S.gifts[d.i]=1;const u=giftsUsed();u[d.i]=1;localStorage.setItem(GIFT_KEY,JSON.stringify(u));
      S.packs+=d.n||0;S.gold+=d.o||0;save();ui();snd('reward');
      msg('');closeOverlay();toast('🎁 ¡Recibiste '+(d.n?d.n+' sobre'+(d.n>1?'s':''):'')+(d.n&&d.o?' y ':'')+(d.o?d.o+' dorado'+(d.o>1?'s':''):'')+'!')}
    catch(x){msg('❌ '+(typeof x==='string'?x:'No se pudo leer el código.'))}}}
