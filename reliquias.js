/* Reliquias Vivas: isolated from numbered cards, packs, and exchanges. */
const ReliquiasVivas=(()=>{
 const cfg=window.RELIQUIAS_CATALOGO, LIMIT=10;
 const clipOK=c=>!!c&&/^[\w-]{11}$/.test(c.id)&&Number.isInteger(c.start)&&Number.isInteger(c.end)&&c.start>=0&&c.end>c.start&&c.end-c.start<=15;
 if(!cfg?.enabled||!Array.isArray(cfg.items)||cfg.items.length!==LIMIT||
    new Set(cfg.items.map(x=>x.id)).size!==LIMIT||
    !cfg.items.every(x=>x.id&&x.name&&x.poster&&(x.video||clipOK(x.clip))&&x.credit))return;

 const items=cfg.items, FIRST=5, BONUS={normal:10,gold:50};
 const ids=new Set(items.map(x=>x.id)), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const num=i=>String(i+1).padStart(2,'0')+'/10';
 const url=s=>{try{const u=new URL(s,location.href);return /^https?:$/.test(u.protocol)?esc(u.href):''}catch{return ''}};
 const mine=()=>Array.isArray(S.reliquias)?[...new Set(S.reliquias.filter(id=>ids.has(id)))]:[];
 const complete=()=>PAGES.filter(p=>p.cards.length&&p.cards.every(c=>S.stuck[c.id])).length;
 function randomBelow(n){
   const a=new Uint32Array(1), ceiling=2**32-(2**32%n);
   do{crypto.getRandomValues(a)}while(a[0]>=ceiling);
   return a[0]%n;
 }
 function addUnowned(owned){
   const pool=items.filter(x=>!owned.includes(x.id));
   if(!pool.length)return null;
   const prize=pool[randomBelow(pool.length)];
   S.reliquias=[...owned,prize.id];
   return prize.id;
 }
 function jumpToShelf(){window.albumAppendix?.jump('reliquias')}
 function backToShelf(){closeOverlay();if(window.albumAppendix?.active()!=='reliquias')jumpToShelf()}
 function packBonus(kind){
   const owned=mine();
   if(!owned.length||owned.length>=LIMIT||randomBelow(10000)>=BONUS[kind==='gold'?'gold':'normal'])return null;
   return addUnowned(owned);
 }
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let playerAPI=null, archiveActive=null;
 function loadArchiveAPI(){
   if(window.YT?.Player)return Promise.resolve(window.YT);
   if(playerAPI)return playerAPI;
   playerAPI=new Promise((resolve,reject)=>{
     const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';
     const old=window.onYouTubeIframeAPIReady;
     const timer=setTimeout(()=>{script.remove();window.onYouTubeIframeAPIReady=old;reject(Error('Video no disponible'));},12000);
     window.onYouTubeIframeAPIReady=()=>{clearTimeout(timer);window.onYouTubeIframeAPIReady=old;resolve(window.YT);if(typeof old==='function')old()};
     script.onerror=()=>{clearTimeout(timer);script.remove();window.onYouTubeIframeAPIReady=old;reject(Error('Video no disponible'))};
     document.head.append(script);
   }).catch(e=>{playerAPI=null;throw e});
   return playerAPI;
 }
 function stopArchive(){if(!archiveActive)return;const a=archiveActive;archiveActive=null;a.live=false;clearTimeout(a.timer);a.player?.destroy();}
 async function startArchive(panel,clip,button,clipOnly=false){
   stopArchive();const node=panel.querySelector('.rv-clip');button.disabled=true;const alert=panel.querySelector('.rv-alert');alert.hidden=true;
   const run={live:true,player:null,timer:null};archiveActive=run;
   const warn=()=>{if(!run.live||!node.isConnected)return;stopArchive();node.hidden=true;node.replaceChildren();panel.querySelector('.rv-archive-poster').hidden=false;alert.hidden=false;button.hidden=false;button.disabled=false;button.textContent='Volver a intentar el clip'};
   try{
     const YT=await loadArchiveAPI();if(!run.live||!node.isConnected||ov.hidden)return;
     const mount=document.createElement('div');node.replaceChildren(mount);node.hidden=false;panel.querySelector('.rv-archive-poster').hidden=true;
     const range={videoId:clip.id,startSeconds:clip.start,endSeconds:clip.end};
     run.timer=setTimeout(warn,12000);
     run.player=new YT.Player(mount,{width:'100%',height:'100%',host:'https://www.youtube-nocookie.com',
       playerVars:{origin:location.origin,playsinline:1,rel:0,...(clipOnly?{controls:0,fs:0}:{})},events:{
         onReady:e=>{
           if(!run.live)return;
           const frame=e.target.getIframe();frame.title=panel.querySelector('h2').textContent;
           frame.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');
           if(!clipOnly)clearTimeout(run.timer);
           e.target.mute();e.target.loadVideoById(range);button.textContent='Pausar clip';button.disabled=false;
         },
         onStateChange:e=>{
           if(!run.live)return;
           if(!node.isConnected){stopArchive();return}
           if(e.data===0)e.target.loadVideoById(range);
           if(e.data===1){clearTimeout(run.timer);button.textContent='Pausar clip'}
           if(e.data===2)button.textContent='Continuar clip';
         },
         onError:warn,onAutoplayBlocked:()=>{clearTimeout(run.timer);button.hidden=false;button.disabled=false;button.textContent='Reproducir clip'}
       }});
   }catch{warn()}
 }

 // Desktop-only preview; no media requests until the pointer rests on an unlocked card.
 const canHover=matchMedia('(any-hover:hover) and (any-pointer:fine)');
 const previewCard='button.rv-card[data-rv-id]';
 let hoverRun=null, pausedInlineCard=null;
 function stopPreview(){
   const run=hoverRun;if(!run)return;hoverRun=null;
   clearTimeout(run.start);clearTimeout(run.close);clearTimeout(run.timeout);
   run.player?.destroy();run.panel?.remove();
   if(run.video){run.video.pause();run.video.removeAttribute('src');run.video.load();run.video.remove()}
   run.card.classList.remove('rv-preview-playing');
   if(run.card.hasAttribute('aria-pressed'))run.card.setAttribute('aria-pressed','false');
 }
 function leavePreview(run){
   if(run.pinned)return;
   clearTimeout(run.close);
   if(!run.panel){stopPreview();return}
   run.close=setTimeout(()=>{if(hoverRun===run)stopPreview()},160);
 }
 async function previewArchive(run,clip){
   const r=run.card.getBoundingClientRect(), vw=document.documentElement.clientWidth, vh=window.innerHeight;
   const w=Math.min(400,vw-20), h=Math.max(200,Math.round(w*9/16));
   if(w<200||vh<h+20)return stopPreview();
   const panel=document.createElement('div');panel.className='rv-hover-archive';
   const mount=document.createElement('div');panel.append(mount);
   const x=r.right+w+16<=vw?r.right+6:r.left-w-16>=0?r.left-w-6:Math.max(10,Math.min(r.left,vw-w-10));
   const y=x>=r.right||x+w<=r.left?r.top+(r.height-h)/2:
     r.bottom+h+16<=vh?r.bottom+6:r.top-h-6;
   panel.style.cssText=`left:${x}px;top:${Math.max(10,Math.min(y,vh-h-10))}px;width:${w}px;height:${h}px`;
   panel.addEventListener('pointerenter',()=>clearTimeout(run.close));
   panel.addEventListener('pointerleave',e=>{if(!run.card.contains(e.relatedTarget))leavePreview(run)});
   const fail=()=>{if(hoverRun===run)stopPreview()};
   run.timeout=setTimeout(fail,8000);
   try{
     const YT=await loadArchiveAPI();
     if(hoverRun!==run||!run.card.isConnected||!ov.hidden)return;
     run.panel=panel;document.body.append(panel);
     const range={videoId:clip.id,startSeconds:clip.start,endSeconds:clip.end};
     run.player=new YT.Player(mount,{width:'100%',height:'100%',host:'https://www.youtube-nocookie.com',
       playerVars:{origin:location.origin,playsinline:1,rel:0},events:{
         onReady:e=>{
           if(hoverRun!==run)return;
           const frame=e.target.getIframe();frame.title='Vista previa: '+items[Number(run.card.dataset.rvId)].name;
           frame.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');
           e.target.mute();e.target.loadVideoById(range);
         },
         onStateChange:e=>{
           if(hoverRun!==run)return;
           if(e.data===1)clearTimeout(run.timeout);
           if(e.data===0)e.target.loadVideoById(range);
         },
         onError:fail,onAutoplayBlocked:fail
       }});
   }catch{fail()}
 }
 function beginPreview(run){
   const x=items[Number(run.card.dataset.rvId)];
   if(hoverRun!==run||!run.card.isConnected||busy||!ov.hidden||document.hidden||(motion.matches&&!x?.inlineLoop)){if(hoverRun===run)stopPreview();return}
   if(run.video)return;
   clearTimeout(run.start);
   if(!x||!mine().includes(x.id))return stopPreview();
   if(!x.video){if(clipOK(x.clip))previewArchive(run,x.clip);return}
   const v=document.createElement('video');run.video=v;v.className='rv-hover-video';
   v.muted=true;v.loop=true;v.playsInline=true;v.preload='none';v.setAttribute('aria-hidden','true');
   v.addEventListener('playing',()=>{if(hoverRun===run)run.card.classList.add('rv-preview-playing')});
   v.addEventListener('error',()=>{if(hoverRun===run)stopPreview()},{once:true});
   v.src=new URL(x.video,location.href).href;
   run.card.append(v);v.play().catch(()=>{if(hoverRun===run)stopPreview()});
 }
 function previewFromPointer(e){
   if((e.pointerType!=='mouse'&&e.pointerType!=='')||busy||!ov.hidden)return;
   const card=e.target.closest('.relic-leaf '+previewCard);
   if(!card||card===pausedInlineCard||card.closest('.pleaf'))return;
   const x=items[Number(card.dataset.rvId)];
   if(!x?.inlineLoop&&(motion.matches||!canHover.matches))return;
   if(hoverRun?.card===card){clearTimeout(hoverRun.close);return}
   // Do not interrupt a loop the player started with a click.
   if(hoverRun?.pinned)return;
   stopPreview();
   const run={card};hoverRun=run;run.start=setTimeout(()=>beginPreview(run),x?.inlineLoop?170:360);
 }
 book.addEventListener('pointerover',previewFromPointer);
 book.addEventListener('pointermove',e=>{
   if(!hoverRun&&e.target.closest('.relic-leaf .rv-inline'))previewFromPointer(e);
 });
 function toggleInline(card){
   let run=hoverRun;
   if(run?.card===card&&run.pinned){pausedInlineCard=card;stopPreview();return}
   pausedInlineCard=null;
   if(run?.card!==card){stopPreview();run={card};hoverRun=run}
   run.pinned=true;
   card.setAttribute('aria-pressed','true');
   beginPreview(run);
 }
 book.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&hoverRun?.pinned){pausedInlineCard=hoverRun.card;stopPreview();e.preventDefault()}
 });
 book.addEventListener('pointerout',e=>{
   if(pausedInlineCard?.contains(e.target)&&!pausedInlineCard.contains(e.relatedTarget))pausedInlineCard=null;
   const run=hoverRun;if(!run||!run.card.contains(e.target)||run.card.contains(e.relatedTarget)||run.panel?.contains(e.relatedTarget))return;
   leavePreview(run);
 });
 new MutationObserver(()=>{if(hoverRun&&!hoverRun.card.isConnected)stopPreview()}).observe(book,{childList:true,subtree:true});
 new MutationObserver(()=>{if(ov.hidden)stopArchive();else stopPreview()}).observe(ov,{attributes:true,attributeFilter:['hidden','class']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreview()});
 window.addEventListener('blur',()=>{if(!hoverRun?.panel?.contains(document.activeElement))stopPreview()});
 window.addEventListener('resize',stopPreview);
 window.addEventListener('scroll',stopPreview,{passive:true});
 motion.addEventListener('change',stopPreview);
 canHover.addEventListener('change',stopPreview);
 function localModal(body,click){
   stopPreview();
   stopArchive();
   ov.querySelector('.rv-detail video')?.pause();
   modal(body);
   const panel=ov.querySelector('.modal');panel.classList.add('reliquias-modal');panel.querySelector('h2')?.focus({preventScroll:true});
   const close=()=>{stopArchive();panel.querySelector('video')?.pause();closeOverlay()};
   panel.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();close()}};
   ov.onclick=e=>{
     if(e.target===ov||e.target.closest('[data-close]'))return close();
     const b=e.target.closest('button');if(b&&!b.disabled)click(b);
   };
 }
 function detail(i,obtained=false,goBack=backToShelf){
   const x=items[i];if(!x||!mine().includes(x.id))return;
   const poster=url(x.poster),video=x.video?url(x.video):'',source=x.source?url(x.source):'',posterSource=x.posterSource?url(x.posterSource):'',archive=!video&&clipOK(x.clip);
   if(!poster||(!video&&!archive))return;
   const clipOnly=archive&&x.clipOnly;
   localModal(`<div class="rv-detail"><small class="rv-kicker">${obtained?'NUEVA RELIQUIA':'RELIQUIA VIVA'} · ${num(i)}</small>
     <h2 tabindex="-1">${esc(x.name)}</h2>
     <figure class="rv-art">${archive?`<img class="rv-archive-poster" src="${poster}" alt="${esc(x.name)}"><div class="rv-clip" hidden></div>`:`<video muted loop playsinline preload="none" poster="${poster}" aria-label="${esc(x.name)}"></video>`}</figure>
     <p>${esc(x.caption||'')}</p><p class="rv-credit">${esc(x.credit)}${source&&!clipOnly?` · <a href="${source}" target="_blank" rel="noopener noreferrer">Fuente ↗</a>`:''}${posterSource&&!clipOnly?` · <a href="${posterSource}" target="_blank" rel="noopener noreferrer">Portada y licencia ↗</a>`:''}</p>
     <div class="row"><button class="btn small" data-rv-play${clipOnly&&!motion.matches?' hidden':''}>${archive?'Reproducir clip de archivo':'Reproducir'}</button><button class="btn ghost small" data-rv-back>${goBack===backToShelf?'Volver a Reliquias':'Volver al resumen'}</button></div>
     <p hidden class="rv-alert" role="status">El clip no cargó. Puedes volver a intentarlo sin salir del álbum.</p></div>`,b=>{
     if(b.hasAttribute('data-rv-back')){stopArchive();ov.querySelector('video')?.pause();return goBack()}
     if(archive){if(!archiveActive?.player)return startArchive(ov.querySelector('.rv-detail'),x.clip,b,clipOnly);const p=archiveActive.player;if(p.getPlayerState()===1)p.pauseVideo();else p.playVideo();return;}
     if(b.hasAttribute('data-rv-play')){const v=ov.querySelector('video');if(v.paused)play(v);else v.pause()}
   });
   if(archive){
     if(clipOnly&&!motion.matches){
       const panel=ov.querySelector('.rv-detail');
       startArchive(panel,x.clip,panel.querySelector('[data-rv-play]'),true);
     }
     return;
   }
   const v=ov.querySelector('video'),btn=ov.querySelector('[data-rv-play]'),notice=ov.querySelector('.rv-alert');
   function play(vid){if(!vid.hasAttribute('src'))vid.setAttribute('src',video);vid.play().catch(()=>{if(vid.isConnected){notice.hidden=false;btn.textContent='Reproducir'}})}
   v.addEventListener('error',()=>{if(v.isConnected){notice.hidden=false;v.removeAttribute('src');v.load();btn.textContent='Reproducir'}});
   v.addEventListener('play',()=>{notice.hidden=true;btn.textContent='Pausar'});
   v.addEventListener('pause',()=>{btn.textContent='Reproducir'});
   if(!motion.matches||x.inlineLoop)play(v);
 }
 function sheet(index,numPage){
   const owned=mine(), pages=complete(), ready=!owned.length&&pages>=FIRST;
   const rule=!owned.length?`${Math.min(pages,FIRST)}/${FIRST} páginas completas para la primera`:owned.length===LIMIT?'Colección completa':'Bonus en los sobres';
   const label=index===0?'Colección animada':'Escenas de Chile';
   const card=(x,i)=>owned.includes(x.id)
     ?`<button type="button" class="rv-card${x.inlineLoop?' rv-inline':''}" data-rv-id="${i}" aria-label="${x.inlineLoop?'Reproducir':'Abrir'} ${esc(x.name)}"${x.inlineLoop?' aria-pressed="false"':''}><img src="${url(x.poster)}" alt="" loading="lazy"><span>${num(i)} · ${esc(x.name)}</span></button>`
     :`<div class="rv-card rv-locked"><b aria-hidden="true">✦</b><span>${num(i)} · Por descubrir</span></div>`;
   return `<div class="page-inner appendix-page relic-leaf" aria-label="Reliquias Vivas"><header class="phead"><span>Reliquias Vivas</span><small>${label}</small></header>
    <p class="rv-page-rule">${owned.length}/10 descubiertas · ${rule}</p>
    <div class="rv-page-cards">${items.slice(index*5,index*5+5).map((x,i)=>card(x,index*5+i)).join('')}</div>
    ${ready&&index===0?'<div class="row rv-page-claim"><button type="button" class="btn small" data-rv-claim>Revelar una reliquia</button></div>':''}
    <footer class="pfoot"><span>Pág. ${numPage}</span><span>${index+1}/2 · Reliquias</span></footer></div>`;
 }
 book.addEventListener('click',e=>{
   if(busy)return;
   const b=e.target.closest('.relic-leaf button');if(!b||b.disabled)return;
   if(b.hasAttribute('data-rv-id')){
     const i=Number(b.dataset.rvId),x=items[i];
     if(x?.inlineLoop&&x.video&&mine().includes(x.id))return toggleInline(b);
     return detail(i);
   }
   if(!b.hasAttribute('data-rv-claim'))return;
   const current=mine();if(current.length||complete()<FIRST)return renderBook();
   const id=addUnowned(current);if(!id)return renderBook();
   save();renderBook();detail(items.findIndex(x=>x.id===id),true);
 });
 const drawTab=()=>{
   const tabs=$('#tabs');if(!tabs||tabs.querySelector('[data-rv-open]'))return;
   const b=document.createElement('button');b.type='button';b.className='rv-entry';b.dataset.rvOpen='';b.textContent='✦ Reliquias Vivas';b.addEventListener('click',jumpToShelf);tabs.append(b);
 };
 const prev=renderTabs;
 renderTabs=function(){prev.apply(this,arguments);drawTab()};
 const jump=$('#reliquiasJump');
 if(jump){jump.hidden=false;jump.addEventListener('click',jumpToShelf)}
 $('#menuBtn')?.addEventListener('click',()=>{
   const row=$('#overlay .modal .row');if(!row)return;
   const b=document.createElement('button');b.type='button';b.className='btn ghost small';b.textContent='✦ Reliquias Vivas';
   b.addEventListener('click',jumpToShelf);row.prepend(b);
 });
 drawTab();
 return Object.freeze({
   packBonus,
   collectionStats:()=>({owned:mine().length,total:LIMIT}),
   count:2,page:sheet,chrome:active=>jump?.setAttribute("aria-pressed",String(active)),
   banner:id=>ids.has(id)?'<button class="btn small rv-bonus" id="relicBonus">✦ Nueva Reliquia Viva · Ver premio</button>':'',
   showPrize:(id,back)=>detail(items.findIndex(x=>x.id===id),true,back)
 });
})();
