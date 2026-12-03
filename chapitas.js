/* Chapitas decorativas: las recompensas ganadas no dependen de las rarezas ni de los sobres. */
(()=>{
 const navPrev=$('#prev'),navNext=$('#next'),holder=$('#pageInfo');
 if(!navPrev||!navNext||!holder||typeof CHAPITA_SELECTION==='undefined')return;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const groupCards=GROUPS.map((g,i)=>CARDS.filter(c=>c.g===i));
 const groups=new Map(GROUPS.map((g,i)=>[g.key,{...g,i,items:groupCards[i]}]));
 const claimedBefore=(g)=>!!S.groups?.[g.i]||Array.isArray(S.badges)&&S.badges.includes('s'+g.i);
 const isObj=o=>o&&typeof o==='object'&&!Array.isArray(o);
 const pageSize=8;
 let opened=false,bucket=0,spread=0,justPasted='',dragging=null;
 const stage=document.createElement('section');stage.id='chap-vitrina';stage.hidden=true;stage.setAttribute('aria-label','Vitrina de chapitas');
 book.append(stage);
 const entry=$('#chapitasJump');if(!entry)return;
 entry.addEventListener('click',()=>opened?leave():open());
 // Keep the meter at the midpoint even as the pack counter and other buttons grow.
 const top=$('#top'), brand=$('.brand',top), actions=$('.actions',top);
 const desktop=matchMedia('(min-width:901px)');
 function centerCounter(){
   if(!desktop.matches){top.classList.remove('counter-separate');return}
   const dim=getComputedStyle(top);
   const margins=Math.max(parseFloat(dim.paddingLeft)||0,parseFloat(dim.paddingRight)||0);
   const gap=parseFloat(dim.columnGap)||0;
   const side=Math.max(brand.getBoundingClientRect().width,actions.getBoundingClientRect().width);
   const available=Math.floor(top.clientWidth-2*(side+margins+gap+4));
   top.classList.toggle('counter-separate',available<76);
   const width=Math.max(76,Math.min(340,available))+'px';
   if(top.style.getPropertyValue('--center-counter-width')!==width)top.style.setProperty('--center-counter-width',width);
 }
 if(typeof ResizeObserver==='function'){
   const counterObserver=new ResizeObserver(centerCounter);
   [top,brand,actions].forEach(el=>counterObserver.observe(el));
 }
 addEventListener('resize',centerCounter);centerCounter();

 const realRenderBook=renderBook,realShowView=showView,originalPrev=navPrev.onclick,originalNext=navNext.onclick;
 const oldAfterUI=window.afterUI;
 function mine(){
   if(!isObj(S.chapitas))S.chapitas={};
   if(!isObj(S.chapitas.recibidas))S.chapitas.recibidas={};
   if(!isObj(S.chapitas.pegadas))S.chapitas.pegadas={};
   return S.chapitas;
 }
 function award(){
   const c=mine();let changed=false;
   for(const g of groups.values()){
    if(!c.recibidas[g.key]&&g.items.length&&(claimedBefore(g)||g.items.every(x=>!!S.stuck[x.id]))){
      c.recibidas[g.key]=1;changed=true;
    }
   }
   if(changed)save();
   return c;
 }
 // Foco revisado en la imagen real: una chapita corta distinto de una lámina.
 const faceFocus={"308": "49% 0%", "328": "48% 0%", "579": "37% 0%", "591": "45% 6%", "797": "53% 5%", "807": "52% 8%", "812": "50% 15%", "816": "50% 4%", "822": "50% 0%", "830": "65% 7%", "952": "50% 0%", "970": "49% 0%", "988": "36% 5%", "1000": "56% 18%", "1006": "54% 5%", "1007": "50% 12%", "1013": "34% 5%", "1023": "48% 0%", "1027": "50% 0%", "1032": "52% 0%", "1037": "45% 0%", "1052": "58% 5%", "1061": "50% 12%", "1074": "49% 0%", "1081": "43% 5%"};
 const photo=g=>{
   const candidate=CARDS[CHAPITA_SELECTION[g.key]];
   const first=c=>c.pano!=null?CARDS[c.id-c.pano]:c.qd!=null?CARDS[c.id-c.qd]:c;
   const rep=candidate?.g===g.i?first(candidate):first(g.items.find(c=>c.img||c.remote)||g.items[0]);
   return rep;
 };
 const artwork=g=>{
   const a=photo(g),raw=a?.img||a?.remote||a?.fallback;
   if(!raw)return '';
   const url=new URL(raw,location.href);
   if(!/^https?:$/.test(url.protocol))return '';
   const focus=faceFocus[a?.id]||a?.focus;
   const focal=/^\d{1,3}% \d{1,3}%$/.test(focus||'')?' style="object-position:'+focus+'"':'';
   return `<img src="${esc(url.href)}" alt="${esc(a.name.replace(/ 1\/[24]$/,''))}" decoding="async" loading="lazy" referrerpolicy="no-referrer" draggable="false"${focal}>`;
 };
 function slot(key,rec){
   const g=groups.get(key);if(!g)return '';
   const ready=!!rec.recibidas[key],pasted=!!rec.pegadas[key];
   const n=g.items.filter(c=>S.stuck[c.id]).length;
   const name=photo(g)?.name?.replace(/ 1\/[24]$/,'')||g.name;
   return `<article class="chap-slot${pasted?' chap-done':ready?' chap-ready':''}${justPasted===key?' chap-pop':''}" data-chap-slot="${esc(key)}">
      <div class="chap-disc${pasted?' chap-gold':''}" title="${esc(name)}">${artwork(g)}</div>
      <b>${esc(g.name)}</b><span class="chap-status">${pasted?'Pegada':ready?'Lista para pegar':n+' / '+g.items.length+' láminas'}</span>
      ${ready&&!pasted?`<button type="button" class="chap-mini" data-chap-paste="${esc(key)}">Pegar</button>`:''}
      </article>`;
 }
 function bucketInfo(){const q=CHAPITA_BUCKETS[bucket]||CHAPITA_BUCKETS[0];return [q[0],q[1],Math.max(1,Math.ceil(q[1].length/pageSize))]}
 function render(){
   if(!opened)return;
   const rec=award(),[name,keys,max]=bucketInfo();
   spread=Math.min(max-1,Math.max(0,spread));
   const visible=keys.slice(spread*pageSize,(spread+1)*pageSize);
   const done=Object.keys(rec.pegadas).filter(k=>groups.has(k)&&rec.recibidas[k]).length;
   const queue=keys.filter(k=>rec.recibidas[k]&&!rec.pegadas[k]);
   const tabs=CHAPITA_BUCKETS.map(([t,k],i)=>`<button type="button" data-chap-bucket="${i}" aria-pressed="${i===bucket}">${esc(t)} <span>${k.filter(x=>rec.pegadas[x]).length}/${k.length}</span></button>`).join('');
   const ribbon=queue.length?`<div class="chap-tray"><b>Bandeja de chapitas</b><div class="chap-tray-scroller">${queue.map(k=>{const g=groups.get(k);return `<button type="button" class="chap-coin" draggable="true" data-chap-paste="${esc(k)}" data-chap-drag="${esc(k)}" title="Arrastra o pega · ${esc(g.name)}"><span class="chap-disc chap-gold">${artwork(g)}</span><span>${esc(g.name)}</span></button>`}).join('')}</div></div>`:`<div class="chap-tray chap-empty">Las chapitas de esta temática llegan aquí cuando completas sus secciones.</div>`;
   stage.innerHTML=`<div class="chap-sheets">
     <section class="chap-leaf chap-left"><div class="chap-kicker">CHILE · ÁLBUM TRIBUTO</div>
     <h2>Vitrina de chapitas</h2><p>Completa una sección y pega su chapita.</p>
     <nav class="chap-categories" aria-label="Temas de chapitas">${tabs}</nav>
     <div class="chap-grid">${visible.slice(0,4).map(k=>slot(k,rec)).join('')}</div></section>
     <section class="chap-leaf chap-right"><div class="chap-kicker">LA COLECCIÓN DE TUS LOGROS</div>
     <h3>${esc(name)}</h3><p>${done} de ${groups.size} chapitas pegadas en total</p>
     <div class="chap-grid">${visible.slice(4).map(k=>slot(k,rec)).join('')}</div>
     <div class="chap-shelf-footer"><button type="button" data-chap-spread="-1" ${spread===0?'disabled':''}>‹</button><span>${spread+1} de ${max}</span><button type="button" data-chap-spread="1" ${spread+1>=max?'disabled':''}>›</button></div></section></div>
     ${ribbon}`;
   justPasted='';
 }
 function chrome(){
   const last=view===nViews()-1;entry.setAttribute('aria-pressed',String(opened));
   if(opened){
    holder.textContent='Vitrina de chapitas · después de la página '+NPAGES;
    navPrev.disabled=false;navNext.disabled=true;
    navPrev.setAttribute('aria-label','Volver a las láminas');
   }else{
    navPrev.setAttribute('aria-label','Página anterior');
    if(last)navNext.disabled=false;
   }
   navNext.setAttribute('aria-label',last&&!opened?'Abrir vitrina de chapitas':'Página siguiente');
   const c=mine(),n=[...groups.keys()].filter(k=>c.recibidas[k]&&!c.pegadas[k]).length;
   entry.classList.toggle('has-pending',n>0);entry.title=opened?'Volver al álbum':n?'Vitrina de chapitas · '+n+' por pegar':'Vitrina de chapitas';
   entry.setAttribute('aria-expanded',String(opened));entry.setAttribute('aria-controls','chap-vitrina');
 }
 function leave(){
   opened=false;dragging=null;stage.hidden=true;book.classList.remove('chap-open');document.body.classList.remove('chap-vitrina-open');realRenderBook();chrome();
 }
 function open(){
   if(busy||drag.on)return;
   opened=true;book.classList.add('chap-open');document.body.classList.add('chap-vitrina-open');stage.hidden=false;render();chrome();
 }
 function paste(key){
   const r=award();if(!opened||!groups.has(key)||!r.recibidas[key]||r.pegadas[key])return;
   r.pegadas[key]=1;justPasted=key;save();render();chrome();snd('stick');toast('Chapita pegada: '+groups.get(key).name);
   const picks=$$('[data-chap-slot]',stage);picks.find(x=>x.dataset.chapSlot===key)?.scrollIntoView({block:'nearest'});
 }
 stage.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.chapBucket!=null){bucket=Number(b.dataset.chapBucket);spread=0;render();return}
   if(b.dataset.chapSpread!=null){spread+=Number(b.dataset.chapSpread);render();return}
   if(b.dataset.chapPaste)paste(b.dataset.chapPaste);
 });
 stage.addEventListener('dragstart',e=>{
   const d=e.target.closest('[data-chap-drag]');if(!d||!e.dataTransfer)return;
   dragging=d.dataset.chapDrag;e.dataTransfer.setData('text/plain',dragging);e.dataTransfer.effectAllowed='move';
 });
 stage.addEventListener('dragover',e=>{
   const s=e.target.closest('[data-chap-slot]');
   if(s&&dragging&&s.dataset.chapSlot===dragging){e.preventDefault();e.dataTransfer.dropEffect='move'}
 });
 stage.addEventListener('drop',e=>{
   const s=e.target.closest('[data-chap-slot]');
   if(s&&dragging&&s.dataset.chapSlot===dragging){e.preventDefault();paste(dragging)}
   dragging=null;
 });
 stage.addEventListener('dragend',()=>{dragging=null});
 navPrev.onclick=e=>opened?leave():originalPrev?.call(navPrev,e);
 navNext.onclick=e=>!opened&&view===nViews()-1?open():originalNext?.call(navNext,e);
 showView=function(v,anim=true){if(opened)leave();return realShowView(v,anim)};
 renderBook=function(){realRenderBook();chrome()};
 window.afterUI=function(){oldAfterUI?.apply(this,arguments);award();if(opened)render();chrome()};
 addEventListener('keydown',e=>{
   if(!ov.hidden||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName||'')||drag.on)return;
   if(opened&&(e.key==='ArrowLeft'||e.key==='Escape')){e.stopImmediatePropagation();e.preventDefault();leave()}
   else if(!opened&&e.key==='ArrowRight'&&view===nViews()-1){e.stopImmediatePropagation();e.preventDefault();open()}
 },true);
 award();chrome();
})();
