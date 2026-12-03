/* Regalos automáticos: el organizador publica sobres firmados en regalos.json y el juego los recibe solo. */
const GIFT_PUB={"key_ops":["verify"],"ext":true,"kty":"EC","x":"aFfBDzVaGn5YdEg-s3qt_lWPmgVbcDuAoWRSKxDbrHk","y":"lU9N7UGJ0i5xUTVhnzyqhsBYbGv5fVFxZPqkUn1L_2M","crv":"P-256"};
const GIFT_KEY='chile-album-regalos';
const b64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const giftsUsed=()=>{try{return JSON.parse(localStorage.getItem(GIFT_KEY))||{}}catch(e){return {}}};
async function checkGifts(){
  try{
    if(!(window.crypto&&crypto.subtle))return;
    const r=await fetch('regalos.json?'+Date.now(),{cache:'no-store'});if(!r.ok)return;
    const lista=(await r.json()).regalos||[];if(!lista.length)return;
    const key=await crypto.subtle.importKey('jwk',GIFT_PUB,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
    const used=giftsUsed();let n=0,o=0;const msgs=[];
    for(const e of lista){try{
      if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,b64u(e.s),b64u(e.d)))continue;
      const d=JSON.parse(new TextDecoder().decode(b64u(e.d)));
      if(d.p!=='*'&&d.p!==S.pid)continue;
      if(S.gifts[d.i]||used[d.i])continue;
      if(Date.now()-d.t>30*864e5)continue;
      S.gifts[d.i]=1;used[d.i]=1;S.packs+=d.n||0;S.gold+=d.o||0;n+=d.n||0;o+=d.o||0;if(d.m)msgs.push(d.m)
    }catch(x){}}
    if(n||o){localStorage.setItem(GIFT_KEY,JSON.stringify(used));save();ui();snd('reward');
      toast('🎁 ¡Te llegaron '+(n?n+' sobre'+(n>1?'s':''):'')+(n&&o?' y ':'')+(o?o+' dorado'+(o>1?'s':''):'')+'!'+(msgs.length?' '+msgs[0]:''))}
  }catch(e){}}
setTimeout(checkGifts,2500);setInterval(checkGifts,5*60*1000);
