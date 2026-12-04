/* The same book arrows keep going through the two annexes, without changing PAGES. */
const BookEnd=(()=>{
 const left=$('#prev'),right=$('#next'),info=$('#pageInfo');
 const relic=typeof ReliquiasVivas==='undefined'?null:ReliquiasVivas;
 const badges=typeof ChapitasAlbum==='undefined'?null:ChapitasAlbum;
 const baseRender=renderBook,baseView=showView,basePrev=left.onclick,baseNext=right.onclick;
 const oldUI=window.afterUI;
 let current='album';
 const last=()=>view===nViews()-1;
 const label=(el,txt)=>{el.setAttribute('aria-label',txt);el.title=txt};
 function refresh(){
   left.disabled=current==='album'&&view===0;
   right.disabled=current==='chapitas'?!badges?.canStep(1):current==='reliquias'?!badges:last()&&!relic&&!badges;
   label(left,current==='reliquias'?'Volver a la última página':current==='chapitas'&&!badges.canStep(-1)?(relic?'Volver a Reliquias Vivas':'Volver a la última página'):'Página anterior');
   label(right,current==='reliquias'&&badges?'Ir a Chapitas':current==='album'&&last()?(relic?'Ir a Reliquias Vivas':badges?'Ir a Chapitas':'Fin del álbum'):'Página siguiente');
   if(current==='reliquias'){info.textContent='Reliquias Vivas · al final del álbum';relic.renderShelf()}
   if(current==='chapitas')info.textContent=badges.label();
   if(current!=='album')$('#tabs .tab.on')?.classList.remove('on');
   $('#tabs [data-rv-open]')?.classList.toggle('active',current==='reliquias');
 }
 function leave(){
   if(current==='reliquias')relic.leavePage();
   if(current==='chapitas')badges.leave();
   current='album';
 }
 function motion(stage,dir){
   if(!stage)return;
   stage.classList.remove('end-flip-next','end-flip-prev');
   void stage.offsetWidth;
   stage.classList.add(dir>0?'end-flip-next':'end-flip-prev');
 }
 function backToAlbum(dir=-1){
   leave();view=nViews()-1;renderBook();snd('page');motion(single()?pL:pR,dir);
 }
 function open(key,dir=1){
   if(busy||drag.on||!['reliquias','chapitas'].includes(key)||key==='reliquias'&&!relic||key==='chapitas'&&!badges)return;
   if(!ov.hidden)closeOverlay();
   if(current===key)return;
   leave();view=nViews()-1;baseRender();
   current=key;
   if(key==='reliquias')relic.openPage();else badges.open();
   snd('page');motion(key==='reliquias'?relic.stage:badges.stage,dir);refresh();
 }
 function turn(dir,e){
   if(busy||drag.on||!ov.hidden)return;
   if(current==='album'){
     if(dir>0&&last()){if(relic)return open('reliquias');if(badges)return open('chapitas');return}
     return (dir<0?basePrev:baseNext)?.call(dir<0?left:right,e);
   }
   if(current==='reliquias'){
     if(dir<0)return backToAlbum();
     if(badges)return open('chapitas');
     return;
   }
   if(badges.step(dir)){snd('page');motion(badges.stage,dir);return refresh()}
   if(dir<0){if(relic)return open('reliquias',-1);return backToAlbum()}
 }
 left.onclick=e=>turn(-1,e);right.onclick=e=>turn(1,e);
 addEventListener('keydown',e=>{
   if(!ov.hidden||drag.on||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName||'')||e.target?.isContentEditable)return;
   if(current!=='album'&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();return backToAlbum()}
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
   if(current==='album'&&!(e.key==='ArrowRight'&&last()))return;
   e.stopImmediatePropagation();e.preventDefault();turn(e.key==='ArrowLeft'?-1:1,e);
 },true);
 showView=function(v,anim=true){
   if(current!=='album'){leave();baseRender();refresh()}
   return baseView(v,anim);
 };
 renderBook=function(){
   if(current!=='album')view=nViews()-1;
   baseRender();refresh();
 };
 window.afterUI=function(){oldUI?.apply(this,arguments);refresh()};
 refresh();
 return Object.freeze({open,turn,refresh});
})();
