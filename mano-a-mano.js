// Puente con MANO A MANO, el juego de cartas: si una lámina también es carta jugable, su vista en grande
// muestra la ficha de la carta (costo, ataque, vida y habilidad) y un botón para jugar.
// Los datos vienen de mano-a-mano-cartas.js, generado desde el juego. El álbum no cambia nada más.
(function () {
  var HEROE = { elias: 'Elías', donfrancisco: 'Don Francisco', violeta: 'Violeta', condorito: 'Condorito', quintrala: 'La Quintrala' };
  var TIPO = { lamina: 'Lámina', jugada: 'Jugada', lugar: 'Lugar', tesoro: 'Tesoro' };
  var ESTRELLAS = { comun: 1, rara: 2, epica: 3, legendaria: 4 };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); };
  var css = document.createElement('style');
  css.textContent =
    '.mano-ficha{margin-top:12px;max-width:440px;width:92vw;border-radius:12px;padding:10px 14px 12px;text-align:left;animation:fade .4s;' +
    'background:linear-gradient(135deg,#3a2408ee,#1a0f04ee);border:1px solid #f0cf7488;box-shadow:0 8px 30px #0008}' +
    '.mano-ficha h4{margin:0 0 8px;font:900 11px/1 system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#f0cf74}' +
    '.mano-carta{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #f0cf7433}' +
    '.mano-carta:first-of-type{border-top:0;padding-top:0}' +
    '.mano-num{display:flex;gap:5px;flex:0 0 auto}' +
    '.mano-num i{width:30px;height:30px;display:grid;place-items:center;font:900 15px/1 system-ui,sans-serif;font-style:normal;color:#fff;text-shadow:0 1px 0 #000,0 0 3px #000}' +
    '.mano-num .c{background:linear-gradient(#aee6ff,#2f86e8 50%,#123a8a);clip-path:polygon(50% 0,94% 25%,94% 75%,50% 100%,6% 75%,6% 25%)}' +
    '.mano-num .a{background:linear-gradient(#ffeaa6,#e8961c 55%,#8a4a06);clip-path:polygon(50% 0,96% 14%,90% 58%,50% 100%,10% 58%,4% 14%)}' +
    '.mano-num .h{background:linear-gradient(#ffa496,#dc2a1c 50%,#700a04);border-radius:50% 50% 50% 50%/40% 40% 60% 60%}' +
    '.mano-num .u{background:radial-gradient(circle at 35% 30%,#efe2c0,#8a744a 55%,#3e2f14);border-radius:50%}' +
    '.mano-txt{flex:1;min-width:0}' +
    '.mano-txt b{display:block;color:#fff3cf;font-size:14px}' +
    '.mano-txt small{display:block;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#d9b36a;margin:1px 0 3px}' +
    '.mano-txt p{margin:0;font-size:12.5px;line-height:1.35;color:#efe6cf}' +
    '.mano-pie{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-top:8px}' +
    '.mano-pie span{font-size:12px;color:#d9c9a0}' +
    '.mano-jugar{display:inline-block;padding:7px 14px;border-radius:999px;font:900 13px/1 system-ui,sans-serif;color:#3a1f04;text-decoration:none;' +
    'background:linear-gradient(#ffe7a0,#e2b14a 50%,#b47b1c);box-shadow:0 3px 0 #6e4710}';
  document.head.appendChild(css);

  /** HTML de la ficha de juego para una lámina del álbum (vacío si no es carta). `tienes` = copias en el álbum. */
  window.manoFicha = function (lamina, tienes) {
    var cartas = (window.MANO_CARTAS || {})[lamina && lamina.key];
    if (!cartas || !cartas.length) return '';
    var copias = Math.min(2, tienes || 0);
    var filas = cartas.map(function (d) {
      var num = '<i class="c" title="Costo">' + d.c + '</i>' +
        (d.t === 'lamina' ? '<i class="a" title="Ataque">' + d.a + '</i><i class="h" title="Vida">' + d.h + '</i>' : d.t === 'lugar' ? '<i class="u" title="Usos">' + (d.u || 3) + '</i>' : '');
      var tipo = TIPO[d.t] + ' · ' + '★★★★'.slice(0, ESTRELLAS[d.r] || 1) + (d.o ? ' · solo ' + HEROE[d.o] : '');
      return '<div class="mano-carta"><div class="mano-num">' + num + '</div><div class="mano-txt"><b>' + esc(d.n) + '</b><small>' + tipo + '</small>' +
        (d.x ? '<p>' + esc(d.x) + '</p>' : '') + '</div></div>';
    }).join('');
    var nota = copias ? 'Puedes poner ' + copias + ' copia' + (copias > 1 ? 's' : '') + ' en tu mazo' : 'Consíguela en un sobre para usarla en tu colección';
    return '<div class="mano-ficha"><h4>🃏 También es carta de MANO A MANO</h4>' + filas +
      '<div class="mano-pie"><span>' + nota + '</span><a class="mano-jugar" href="mano-a-mano/?carta=' + encodeURIComponent(cartas[0].id) + '">▶ Jugar</a></div></div>';
  };
})();
