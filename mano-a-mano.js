// Puente con MANO A MANO, el juego de cartas.
// - Si una lámina también es carta jugable, su vista en grande muestra la ficha de la carta y un botón para jugar.
// - Agrega la entrada al juego en la barra de arriba (🃏) y en la portada, con las mismas piezas del álbum
//   (.ibtn y .btn), así toman el tema que cada uno eligió.
// - Deja una copia de solo lectura de la colección para el juego (con cuenta, el álbum guarda en la nube).
// - Reserva las láminas que usan tus mazos del juego: esas copias no se canjean, intercambian ni subastan.
// Los datos de las cartas vienen de mano-a-mano-cartas.js, generado desde el juego.
(function () {
  var HEROE = { elias: 'Elías', donfrancisco: 'Don Francisco', violeta: 'Violeta', condorito: 'Condorito', quintrala: 'La Quintrala', lautaro: 'Lautaro', gabriela: 'Gabriela Mistral', tulio: 'Tulio Triviño' };
  var TIPO = { lamina: 'Lámina', jugada: 'Jugada', lugar: 'Lugar', tesoro: 'Tesoro' };
  var ESTRELLAS = { comun: 1, rara: 2, epica: 3, legendaria: 4 };
  var JUEGO = 'mano-a-mano/';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); };

  var css = document.createElement('style');
  css.textContent = [
    // la ficha usa los colores del tema del álbum (con los del tema clásico si no hay)
    '.mano-ficha{margin-top:12px;max-width:440px;width:92vw;border-radius:12px;padding:10px 14px 12px;text-align:left;animation:fade .4s;',
    'background:linear-gradient(color-mix(in srgb,var(--panel,#1a2350) 88%,transparent),color-mix(in srgb,var(--fondo,#0b1030) 88%,transparent));',
    'border:1px solid color-mix(in srgb,var(--acento-ui,#ffd54a) 45%,transparent);box-shadow:0 8px 30px #0008}',
    '.mano-ficha h4{margin:0 0 8px;font:900 11px/1 system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--acento-ui,var(--gold2,#ffd54a))}',
    '.mano-carta{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--acento-ui,#ffd54a) 22%,transparent)}',
    '.mano-carta:first-of-type{border-top:0;padding-top:0}',
    '.mano-num{display:flex;gap:5px;flex:0 0 auto}',
    '.mano-num i{width:30px;height:30px;display:grid;place-items:center;font:900 15px/1 system-ui,sans-serif;font-style:normal;color:#fff;text-shadow:0 1px 0 #000,0 0 3px #000}',
    '.mano-num .c{background:linear-gradient(#aee6ff,#2f86e8 50%,#123a8a);clip-path:polygon(50% 0,94% 25%,94% 75%,50% 100%,6% 75%,6% 25%)}',
    '.mano-num .a{background:linear-gradient(#ffeaa6,#e8961c 55%,#8a4a06);clip-path:polygon(50% 0,96% 14%,90% 58%,50% 100%,10% 58%,4% 14%)}',
    '.mano-num .h{background:linear-gradient(#ffa496,#dc2a1c 50%,#700a04);border-radius:50% 50% 50% 50%/40% 40% 60% 60%}',
    '.mano-num .u{background:radial-gradient(circle at 35% 30%,#efe2c0,#8a744a 55%,#3e2f14);border-radius:50%}',
    '.mano-txt{flex:1;min-width:0}',
    '.mano-txt b{display:block;color:var(--tinta-ui,#fff3cf);font-size:14px}',
    '.mano-txt small{display:block;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--detalle-ui,#9fb0e8);margin:1px 0 3px}',
    '.mano-txt p{margin:0;font-size:12.5px;line-height:1.35;color:var(--tinta-ui,#e9e4d2)}',
    '.mano-pie{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-top:8px}',
    '.mano-pie span{font-size:12px;color:var(--detalle-ui,#c9c2ad)}',
    '.mano-jugar{text-decoration:none;display:inline-block}',
    // el botón de la barra: el mismo .ibtn, con un filo del color de acento para que se note que es otra cosa
    '#manoBtn::after{content:"";position:absolute;inset:5px;border-radius:9px;pointer-events:none;',
    'box-shadow:0 0 0 1px color-mix(in srgb,var(--acento-ui,#ffd54a) 55%,transparent)}',
    '#manoBtn{position:relative;overflow:visible}',
    // etiqueta «NUEVO» (barra y portada)
    '.mano-nuevo{position:absolute;top:-7px;right:-5px;z-index:2;padding:2px 4px;border-radius:7px;background:#e8202a;color:#fff;',
    'font:900 7.5px/1.1 system-ui,sans-serif;letter-spacing:.06em;box-shadow:0 2px 6px #0008,0 0 0 1.5px #fff;pointer-events:none;',
    'animation:manoLatido 1.6s ease-in-out infinite}',
    '@keyframes manoLatido{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}',
    // botón grande de la portada
    '#cvMano{position:relative;display:flex;align-items:center;gap:12px;width:min(420px,92vw);margin:12px auto 0;padding:10px 14px;',
    'border-radius:16px;cursor:pointer;text-align:left;color:#fff;font:inherit;overflow:visible;',
    'background:linear-gradient(115deg,#7a1020,#c2262f 45%,#1d3d8f);border:1.5px solid #ffd54acc;',
    'box-shadow:0 10px 28px #000a,inset 0 1px 0 #ffffff40;transition:transform .15s,box-shadow .15s}',
    '#cvMano:hover{transform:translateY(-2px);box-shadow:0 14px 34px #000c,0 0 18px #ffd54a55,inset 0 1px 0 #ffffff40}',
    '#cvMano:active{transform:translateY(1px)}',
    '#cvMano::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;',
    'background:linear-gradient(100deg,transparent 30%,#ffffff38 45%,transparent 60%);background-size:250% 100%;animation:manoBrillo 3.2s ease-in-out infinite}',
    '@keyframes manoBrillo{0%{background-position:150% 0}60%,100%{background-position:-60% 0}}',
    '.mano-cv-icono{font-size:30px;line-height:1;filter:drop-shadow(0 2px 3px #0008)}',
    '.mano-cv-txt{flex:1;min-width:0}',
    '.mano-cv-txt b{display:block;font:900 clamp(13px,3.9vw,15px)/1.15 system-ui,sans-serif;letter-spacing:.04em;color:#fff;text-shadow:0 1px 2px #0009}',
    '.mano-cv-txt small{display:block;margin-top:2px;font-size:11.5px;line-height:1.25;color:#ffe9b8}',
    '@media (max-width:420px){.mano-cv-sep{display:none}.mano-cv-modo{display:block}}',
    '.mano-cv-ir{flex:0 0 auto;padding:7px 11px;border-radius:10px;background:#ffd54a;color:#3a2400;font:900 13px/1 system-ui,sans-serif;box-shadow:0 2px 0 #9a6a00}',
    '#cvMano .mano-nuevo{top:-9px;right:-6px;font-size:10px;padding:3px 7px}',
    '#cover.opening #cvMano{opacity:0;transition:opacity .3s}',
    '.cj-juego{margin:6px 0 0;font-size:12.5px;line-height:1.3;color:#ffd54a}',
  ].join('');
  document.head.appendChild(css);

  /* ---------- láminas reservadas para tus mazos ----------
     El juego guarda tus mazos en este mismo sitio (localStorage 'mano-mazos'). Para cada lámina se reservan
     tantas copias como pida el mazo que más la usa (1 o 2): el canje, los intercambios y las subastas solo
     ofrecen las repetidas que sobran. Los mazos de inicio son gratis y no reservan nada. */
  var reservaCache = { raw: null, porClave: {} };
  function reservasPorClave() {
    var raw = null;
    try { raw = localStorage.getItem('mano-mazos'); } catch (e) { /* sin acceso */ }
    if (raw === reservaCache.raw) return reservaCache.porClave;
    var claveDe = {}, porClave = {};
    var M = window.MANO_CARTAS || {};
    Object.keys(M).forEach(function (k) { (M[k] || []).forEach(function (d) { claveDe[d.id] = k; }); });
    try {
      (JSON.parse(raw || '[]') || []).forEach(function (mazo) {
        var n = {};
        ((mazo && mazo.cartas) || []).forEach(function (id) { if (claveDe[id]) n[id] = (n[id] || 0) + 1; });
        Object.keys(n).forEach(function (id) { var k = claveDe[id]; porClave[k] = Math.max(porClave[k] || 0, Math.min(2, n[id])); });
      });
    } catch (e) { porClave = {}; }
    reservaCache = { raw: raw, porClave: porClave };
    return porClave;
  }
  /** Copias de la lámina (id del álbum) que usan tus mazos de MANO A MANO. */
  window.manoReservadas = function (id) {
    var c = typeof CARDS !== 'undefined' && CARDS[id];
    return c && c.key ? reservasPorClave()[c.key] || 0 : 0;
  };
  /** Copias que el álbum nunca gasta: todas si la lámina tiene candado (candado.js); si no, la pegada (1) o las que piden tus mazos. */
  window.albumGuarda = function (id) {
    if (window.albumCandado && window.albumCandado.tiene(id)) return Infinity;
    return Math.max(1, window.manoReservadas(id));
  };
  // Canjear una lámina que también es carta del juego cuesta más (las comunes quedan igual).
  var COSTO_CANJE_JUEGO = { common: 12, rare: 35, epic: 80, legendary: 150 };
  window.manoCostoCanje = function (lamina) {
    return lamina && (window.MANO_CARTAS || {})[lamina.key] ? COSTO_CANJE_JUEGO[lamina.rarity] || 0 : 0;
  };

  /** HTML de la ficha de juego para una lámina del álbum (vacío si no es carta). `tienes` = copias en el álbum. */
  window.manoFicha = function (lamina, tienes) {
    var cartas = (window.MANO_CARTAS || {})[lamina && lamina.key];
    if (!cartas || !cartas.length) return '';
    var copias = Math.min(2, tienes || 0);
    var filas = cartas.map(function (d) {
      var num = '<i class="c" title="Costo">' + d.c + '</i>' +
        (d.t === 'lamina' ? '<i class="a" title="Ataque">' + d.a + '</i><i class="h" title="Vida">' + d.h + '</i>'
          : d.t === 'lugar' ? '<i class="u" title="Usos">' + (d.u || 3) + '</i>' : '');
      var tipo = TIPO[d.t] + ' · ' + '★★★★'.slice(0, ESTRELLAS[d.r] || 1) + (d.o ? ' · solo ' + HEROE[d.o] : '');
      return '<div class="mano-carta"><div class="mano-num">' + num + '</div><div class="mano-txt"><b>' + esc(d.n) + '</b><small>' + tipo + '</small>' +
        (d.x ? '<p>' + esc(d.x) + '</p>' : '') + '</div></div>';
    }).join('');
    var nota = copias ? 'Puedes poner ' + copias + ' copia' + (copias > 1 ? 's' : '') + ' en tu mazo' : 'Consíguela en un sobre para usarla en tu colección';
    var res = window.manoReservadas(lamina.id);
    if (res) nota += '<br>🔒 ' + (res > 1 ? res + ' copias reservadas' : '1 copia reservada') + ' para tus mazos: no se canjean ni intercambian';
    return '<div class="mano-ficha"><h4>🃏 También es carta de MANO A MANO</h4>' + filas +
      '<div class="mano-pie"><span>' + nota + '</span><a class="btn small mano-jugar" data-mano-ir href="' + JUEGO + '?carta=' +
      encodeURIComponent(cartas[0].id) + '">▶ Jugar</a></div></div>';
  };

  /* Copia de solo lectura de la colección para el juego. Con cuenta, el álbum guarda en la nube y no en el
     navegador; por eso la dejamos aquí al cargar, antes de ir al juego y al salir de la página. */
  function copiarColeccion() {
    try {
      if (typeof deflate !== 'function') return;
      var d = deflate();
      // el alias es el nombre de la cuenta del álbum: el 1 vs 1 lo usa tal cual, no se escribe otro
      var alias = (typeof S === 'object' && S && S.alias) ? String(S.alias) : '';
      localStorage.setItem('mano-coleccion', JSON.stringify({ owned: d.owned || {}, alias: alias, aliasOK: !!(typeof S === 'object' && S && S.aliasOK), t: Date.now() }));
    } catch (e) { /* sin espacio o sin permiso: el juego usará la última copia que tenga */ }
  }
  window.manoCopiarColeccion = copiarColeccion;

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('[data-mano-ir]');
    if (!a) return;
    ev.preventDefault();
    try { localStorage.setItem('mano-visto', '1'); } catch (e) { /* sin permiso */ }
    copiarColeccion();
    location.href = a.getAttribute('href') || JUEGO;
  }, true);
  addEventListener('pagehide', copiarColeccion);
  document.addEventListener('visibilitychange', function () { if (document.hidden) copiarColeccion(); });

  function ponerBotones() {
    var grupo = document.querySelector('#top .actions .igroup');
    if (grupo && !document.getElementById('manoBtn')) {
      var b = document.createElement('button');
      b.id = 'manoBtn'; b.className = 'ibtn'; b.type = 'button';
      b.title = 'MANO A MANO: juega con tus láminas';
      b.setAttribute('aria-label', 'MANO A MANO, juego de cartas');
      b.setAttribute('data-mano-ir', ''); b.setAttribute('href', JUEGO);
      b.textContent = '🃏';
      grupo.insertBefore(b, grupo.firstChild);
    }
    if (b && !visto()) { var n = document.createElement('span'); n.className = 'mano-nuevo'; n.textContent = 'NUEVO'; b.appendChild(n); }
    ponerPortada();
    copiarColeccion();
  }
  // la portada se arma un poco después de cargar la página: se espera a que aparezca
  function ponerPortada() {
    var cv = document.querySelector('#cover .cvbtns');
    if (!cv) {
      if (!ponerPortada.obs) {
        ponerPortada.obs = new MutationObserver(function () { if (document.querySelector('#cover .cvbtns')) { ponerPortada.obs.disconnect(); ponerPortada(); } });
        ponerPortada.obs.observe(document.body, { childList: true, subtree: true });
      }
      return;
    }
    if (document.getElementById('cvMano')) return;
    var c = document.createElement('button');
    c.id = 'cvMano'; c.type = 'button';
    c.setAttribute('data-mano-ir', ''); c.setAttribute('href', JUEGO);
    c.setAttribute('aria-label', 'Jugar MANO A MANO, el juego de cartas 1 vs 1 con tus láminas');
    c.innerHTML = '<span class="mano-cv-icono">🃏</span><span class="mano-cv-txt"><b>MANO A MANO<span class="mano-cv-sep"> ·</span> <span class="mano-cv-modo">1&nbsp;vs&nbsp;1</span></b>' +
      '<small>Arma tu mazo con tus láminas y desafía a tus amigos</small></span>' +
      '<span class="mano-cv-ir">Jugar ▶</span>' + (visto() ? '' : '<span class="mano-nuevo">NUEVO</span>');
    cv.parentNode.insertBefore(c, cv.nextSibling);
  }
  // el aviso «NUEVO» se va cuando entras al juego por primera vez
  function visto() { try { return localStorage.getItem('mano-visto') === '1'; } catch (e) { return false; } }
  /* Premios del Desafío de MANO A MANO. El juego deja recibos en localStorage («gané al rival 3», «premio del día»)
     y aquí se entregan los sobres. La tabla de premios vive en el álbum, no en el juego, y cada recibo se entrega
     una sola vez (queda anotado en S.gifts, que con cuenta también se guarda en la nube). */
  // r1…r8: primera victoria contra cada rival (el número es el id del rival en el juego, no su puesto en la fila) · dia: premio diario · t-…: liga en que terminaste la temporada (el mes) del 1 vs 1
  var PREMIOS = { r1: { n: 1 }, r2: { n: 2 }, r3: { o: 1 }, r4: { o: 3 }, r5: { g: 1 }, r6: { n: 3 }, r7: { n: 2, o: 1 }, r8: { o: 2 }, dia: { n: 1 },
    // misiones del día: fácil, media y difícil · moro: cada tercer día con las tres listas
    m0: { n: 1 }, m1: { n: 1 }, m2: { n: 2 }, moro: { o: 1 },
    't-bronce': { n: 3 }, 't-plata': { n: 5, o: 1 }, 't-oro': { n: 5, o: 3 }, 't-leyenda': { g: 2, o: 3 } };
  // una temporada se cobra una sola vez, cuando ya terminó y hasta tres meses después
  function temporadaValida(i) {
    var m = /^mano-temporada-(\d{4})-(\d{2})$/.exec(i);
    if (!m) return false;
    var d = new Date(), actual = d.getFullYear() * 12 + d.getMonth(), t = Number(m[1]) * 12 + Number(m[2]) - 1;
    return t < actual && actual - t <= 3;
  }
  // una misión se cobra el mismo día o hasta una semana después, y solo la que dice el recibo
  function misionValida(i, k) {
    var m = /^mano-mision-(\d{4}-\d{2}-\d{2})-([012]|oro)$/.exec(i), hace = m ? Date.now() - Date.parse(m[1] + 'T12:00:00') : NaN;
    return !!m && k === 'm' + m[2] && hace > -864e5 && hace < 8 * 864e5;
  }
  function recibirPremios() {
    try {
      if (typeof S === 'undefined' || !S || (window.account && account.paused)) return;
      var lista = JSON.parse(localStorage.getItem('mano-premios') || '[]');
      if (!Array.isArray(lista) || !lista.length) return;
      S.gifts = S.gifts || {};
      var n = 0, o = 0, g = 0, ahora = Date.now();
      lista.forEach(function (x) {
        if (!x || typeof x.i !== 'string' || !PREMIOS[x.k] || S.gifts[x.i]) return;
        var ok = x.k === 'dia'
          ? /^mano-dia-\d{4}-\d{2}-\d{2}$/.test(x.i) && Math.abs(ahora - Date.parse(x.i.slice(9) + 'T12:00:00')) < 2 * 864e5
          : /^m([012]|oro)$/.test(x.k) ? misionValida(x.i, x.k)
          : x.k.indexOf('t-') === 0 ? temporadaValida(x.i)
          : x.i === 'mano-desafio-' + x.k.slice(1);
        if (!ok) return;
        var p = PREMIOS[x.k];
        S.gifts[x.i] = 1; S.packs += p.n || 0; S.gold += p.o || 0; S.godpacks = (S.godpacks || 0) + (p.g || 0);
        n += p.n || 0; o += p.o || 0; g += p.g || 0;
      });
      // la lista no se borra: si la partida en la nube llega después y pisa esta, los recibos se vuelven a entregar
      if (!(n || o || g)) return;
      save(); ui(); if (typeof snd === 'function') snd('reward');
      var partes = [n && n + ' sobre' + (n > 1 ? 's' : ''), o && o + ' sobre' + (o > 1 ? 's' : '') + ' dorado' + (o > 1 ? 's' : ''), g && g + ' Godpack' + (g > 1 ? 's' : '')].filter(Boolean);
      toast('🃏 ¡Premio de MANO A MANO: ' + partes.join(' y ') + '!');
    } catch (e) { /* si algo falla, el recibo queda para la próxima vez */ }
  }
  window.manoRecibirPremios = recibirPremios;
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(recibirPremios, 800); });

  if (document.readyState === 'complete') ponerBotones(); else addEventListener('load', ponerBotones);
  setTimeout(recibirPremios, 3000);
})();
