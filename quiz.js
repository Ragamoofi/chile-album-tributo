/* Quiz diario: 5 preguntas de Chile, de menos a más difícil, 10 s cada una, 1 sobre por acierto. */
(()=>{
const T=10000;
/* [pregunta, correcta, mala1, mala2, mala3] — por nivel de dificultad (1 fácil … 5 muy difícil) */
const QZ=[
[ /* 1 */
['¿Cuál es la capital de Chile?','Santiago','Valparaíso','Concepción','La Serena'],
['¿Qué océano baña la costa de Chile?','Pacífico','Atlántico','Índico','Ártico'],
['¿Qué animal aparece junto al huemul en el escudo nacional?','Cóndor','Águila','Pelícano','Flamenco'],
['¿Cuál es la flor nacional de Chile?','Copihue','Rosa','Lirio','Girasol'],
['¿Cómo se llama el baile nacional de Chile?','Cueca','Tango','Samba','Cumbia'],
['¿Qué desierto está en el norte de Chile?','Atacama','Sahara','Gobi','Kalahari'],
['¿Qué día se celebra el aniversario patrio principal de Chile?','18 de septiembre','21 de mayo','12 de octubre','1 de enero'],
['¿Cuál es la moneda de Chile?','Peso chileno','Sol','Bolívar','Real']],
[ /* 2 */
['¿Qué cordillera recorre Chile de norte a sur?','Los Andes','Himalaya','Alpes','Rocosas'],
['¿Cómo se llama la isla de los moáis?','Rapa Nui','Chiloé','Mocha','Santa María'],
['¿Qué escritora chilena ganó el Premio Nobel de Literatura en 1945?','Gabriela Mistral','Isabel Allende','Marcela Paz','María Luisa Bombal'],
['¿Qué pueblo originario resistió por siglos a los españoles en el sur de Chile?','Mapuche','Aymara','Diaguita','Yagán'],
['¿Qué volcán domina la ciudad de Pucón?','Villarrica','Osorno','Calbuco','Lonquimay'],
['¿Quién escribió «Veinte poemas de amor y una canción desesperada»?','Pablo Neruda','Vicente Huidobro','Nicanor Parra','Gonzalo Rojas'],
['¿Qué estrecho separa el continente de Tierra del Fuego?','Estrecho de Magallanes','Canal Chacao','Paso Drake','Canal Moraleda'],
['¿Cuál es la capital de la región de Magallanes?','Punta Arenas','Puerto Natales','Coyhaique','Puerto Montt']],
[ /* 3 */
['¿En qué año se proclamó la Independencia de Chile?','1818','1810','1826','1823'],
['¿Qué batalla de abril de 1818 aseguró la independencia de Chile?','Maipú','Rancagua','Chacabuco','Yungay'],
['¿Cuál es el punto más alto de Chile?','Ojos del Salado','Aconcagua','Tupungato','Parinacota'],
['¿Cuál es el lago más grande que está completamente dentro de Chile?','Llanquihue','Villarrica','Ranco','Rapel'],
['¿Qué chileno ganó el Nobel de Literatura en 1971?','Pablo Neruda','Vicente Huidobro','José Donoso','Nicanor Parra'],
['¿De qué región de Chile es típico el curanto?','Chiloé','Arica','Atacama','Maule'],
['¿Qué presidente nacionalizó el cobre en 1971?','Salvador Allende','Eduardo Frei Montalva','Jorge Alessandri','Carlos Ibáñez'],
['¿En qué ciudad funciona el Congreso Nacional de Chile?','Valparaíso','Santiago','Viña del Mar','Concepción'],
['¿Cómo se llamaba el buque que comandaba Arturo Prat?','Esmeralda','Covadonga','Huáscar','Abtao']],
[ /* 4 */
['¿Cuál es la capital de la región de Aysén?','Coyhaique','Puerto Aysén','Chile Chico','Cochrane'],
['¿Quién fundó Santiago en 1541?','Pedro de Valdivia','Diego de Almagro','Francisco Pizarro','García Hurtado de Mendoza'],
['¿En qué año ocurrió el terremoto de Valdivia, el más fuerte registrado en la historia?','1960','1939','1985','2010'],
['¿Quién compuso «Gracias a la vida»?','Violeta Parra','Víctor Jara','Gabriela Mistral','Margot Loyola'],
['¿En qué archipiélago vivió Alexander Selkirk, inspirador de Robinson Crusoe?','Juan Fernández','Chiloé','Diego Ramírez','Wollaston'],
['¿Cuál es la capital de Rapa Nui?','Hanga Roa','Anakena','Orongo','Vaitea'],
['¿Cerca de qué localidad está el observatorio ALMA?','San Pedro de Atacama','Vicuña','Calama','Taltal'],
['¿Qué batalla de 1879 fue el primer combate naval de la Guerra del Pacífico?','Iquique','Angamos','Punta Gruesa','Tarapacá']],
[ /* 5 */
['¿En qué año se fundó Valdivia?','1552','1541','1550','1558'],
['¿Qué presidente promulgó la Constitución de 1925?','Arturo Alessandri Palma','Pedro Aguirre Cerda','Carlos Ibáñez','Emiliano Figueroa'],
['¿Qué poeta chileno fundó el creacionismo?','Vicente Huidobro','Pablo de Rokha','Nicanor Parra','Gonzalo Rojas'],
['¿En qué año fue la Batalla de Yungay, que disolvió la Confederación Perú-Boliviana?','1839','1837','1841','1879'],
['¿Qué chileno llegó al puesto número 1 del ranking ATP de tenis en 1998?','Marcelo Ríos','Fernando González','Nicolás Massú','Hans Gildemeister'],
['¿Cuál es la capital de la región de Ñuble?','Chillán','Los Ángeles','Linares','Talca'],
['¿Qué papa medió en el conflicto del Beagle entre Chile y Argentina?','Juan Pablo II','Pablo VI','Pío XII','Francisco'],
['¿En qué año cruzó Magallanes el estrecho que lleva su nombre?','1520','1492','1536','1541'],
['¿Cuál es la mayor mina de cobre del mundo por producción, ubicada en Chile?','Escondida','Chuquicamata','El Teniente','Los Pelambres']]
];
const NIV=['Fácil','Media','Difícil','Muy difícil','Extrema'];
function armar(day){let h=11;for(const ch of day)h=(h*31+ch.charCodeAt(0))|0;const r=rng(h);
  return QZ.map(niv=>{const q=niv[Math.floor(r()*niv.length)],ops=q.slice(1).map((t,i)=>({t,ok:i===0}));
    for(let i=ops.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[ops[i],ops[j]]=[ops[j],ops[i]]}return{q:q[0],ops}})}
let timer=null;
const fin=q=>!q||q.fin||q.i==null;
function parar(){if(timer){clearInterval(timer);timer=null}}
function cerrar(){parar();const day=today(),q=S.quiz;
  if(q&&q.day===day&&!fin(q)&&q.open){q.open=false;q.i++;if(q.i>=5)q.fin=true;save()}closeOverlay()}
function pantalla(html){modal(html);ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-close]'))cerrar()}}
function resumen(){const q=S.quiz,n=q.ok||0;
  pantalla(`<h2>🧠 Quiz del día</h2><p style="text-align:center;font-size:42px;margin:6px 0">${n===5?'🏆':n>=3?'🎉':n>=1?'🙂':'😅'}</p>
  <p style="text-align:center;font-size:18px;margin:0 0 6px"><b>${n} de 5</b> correctas</p>
  <p style="text-align:center;margin:0 0 14px">${n?'Ganaste <b>+'+n+' sobre'+(n>1?'s':'')+'</b> 🎁':'Hoy no hubo sobres. ¡Mañana hay otro quiz!'}</p>
  <p style="text-align:center;font-size:12px;opacity:.7">Vuelve mañana para un nuevo quiz.</p>
  <div class="row"><button class="btn" data-close>Cerrar</button></div>`)}
function pregunta(){const day=today(),q=S.quiz;if(fin(q)){resumen();return}
  const P=armar(day)[q.i];q.open=true;q.t0=Date.now();save();
  pantalla(`<h2>🧠 Pregunta ${q.i+1} de 5</h2>
  <p style="text-align:center;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#9fb0e8;margin:0">Dificultad: ${NIV[q.i]} ${'🔥'.repeat(q.i+1)}</p>
  <div style="height:8px;background:#ffffff22;border-radius:6px;margin:12px 0;overflow:hidden"><div id="qbar" style="height:100%;width:100%;background:#3bd16f"></div></div>
  <p id="qsec" style="text-align:center;margin:0;font-weight:700;color:var(--gold2)">10</p>
  <p style="text-align:center;font-size:17px;margin:8px 0 14px">${P.q}</p>
  <div class="qopts">${P.ops.map((o,i)=>`<button class="btn small qopt" data-o="${i}">${o.t}</button>`).join('')}</div>
  <div class="row"><button class="btn ghost" data-close>Rendirme</button></div>`);
  let hecho=false;
  const responder=pk=>{if(hecho)return;hecho=true;parar();const ok=pk>=0&&P.ops[pk].ok;
    q.open=false;if(ok){q.ok=(q.ok||0)+1;S.packs++;S.quizOk=(S.quizOk||0)+1;snd('reward')}else snd('bad');
    document.querySelectorAll('.qopt').forEach((b,i)=>{b.disabled=true;if(P.ops[i].ok)b.classList.add('ok');else if(i===pk)b.classList.add('bad')});
    const s=document.getElementById('qsec');if(s)s.textContent=pk<0?'⏱ ¡Se acabó el tiempo!':ok?'✅ ¡Correcto! +1 sobre':'❌ Incorrecta';
    q.i++;if(q.i>=5)q.fin=true;save();ui();setTimeout(()=>{if(!ov.hidden&&document.getElementById('qsec'))pregunta()},1500)};
  ov.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>responder(+b.dataset.o));
  const t0=q.t0;timer=setInterval(()=>{const rest=T-(Date.now()-t0);const bar=document.getElementById('qbar'),s=document.getElementById('qsec');
    if(!bar){parar();return}
    bar.style.width=Math.max(0,rest/T*100)+'%';bar.style.background=rest<3000?'#ff6b6b':rest<6000?'#ffd54a':'#3bd16f';if(s&&!hecho)s.textContent=Math.max(0,Math.ceil(rest/1000));
    if(rest<=0)responder(-1)},100)}
function quizDia(){const day=today();parar();
  if(!S.quiz||S.quiz.day!==day||(S.quiz.i==null&&!S.quiz.fin)){
    if(S.quiz&&S.quiz.day===day){/* quiz antiguo de 1 pregunta ya contestado hoy */S.quiz.fin=true;S.quiz.ok=S.quiz.ok?1:0;save();resumen();return}
    pantalla(`<h2>🧠 Quiz del día</h2>
    <p style="text-align:center;margin:0 0 10px">5 preguntas de Chile, cada vez más difíciles.</p>
    <ul style="margin:0 0 14px;padding-left:22px;line-height:1.7"><li>⏱ Solo <b>10 segundos</b> por pregunta</li><li>🎁 Cada acierto te da <b>1 sobre</b></li><li>1 intento al día. Si cierras a mitad, la pregunta cuenta como fallada.</li></ul>
    <div class="row"><button class="btn" id="qgo">¡Empezar!</button><button class="btn ghost" data-close>Ahora no</button></div>`);
    document.getElementById('qgo').onclick=()=>{S.quiz={day,i:0,ok:0,open:false,fin:false};save();ui();pregunta()};return}
  if(fin(S.quiz)){resumen();return}
  /* quiz empezado y abierto de nuevo (p. ej. recargó la página): esa pregunta cuenta como fallada */
  if(S.quiz.open){S.quiz.open=false;S.quiz.i++;if(S.quiz.i>=5)S.quiz.fin=true;save()}
  pregunta()}
window.quizModal=quizDia;
$('#quizBtn').onclick=quizDia;
})();
