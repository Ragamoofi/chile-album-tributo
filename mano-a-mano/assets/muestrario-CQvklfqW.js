import{N as e,R as t,a as n,c as r,d as i,f as a,i as o,l as s,n as c,o as l,r as u,t as d,u as f,z as p}from"./giro-CyaslZ-x.js";var m=(e,t=``)=>i(p(e),{clase:t}),h=e=>`<div class="mu-fila">${e.map(([e,t])=>`<figure>${e}<figcaption>${t}</figcaption></figure>`).join(``)}</div>`,g={comun:0,rara:1,epica:2,legendaria:3},_=Object.values(t).filter(e=>!e.ficha).sort((e,t)=>(e.heroe??``).localeCompare(t.heroe??``)||e.costo-t.costo||g[e.rareza]-g[t.rareza]||e.nombre.localeCompare(t.nombre));document.getElementById(`m`).innerHTML=`
<header class="mu-cab"><h1>MANO A MANO</h1><p>Muestrario de cartas · ${_.length} cartas coleccionables</p></header>

<section><h2>Anatomía de una carta</h2>
  <div class="mu-anatomia">
    ${m(`lautaro`,`carta-grande`)}
    <ol>
      <li><b class="c-costo mu-ic">5</b><div><strong>Costo</strong>Cristal azul: la energía que gastas para jugarla. Se pone verde si está rebajada.</div></li>
      <li><b class="c-atk mu-ic">4</b><div><strong>Ataque</strong>Escudo con espada: el daño que hace al atacar y al defenderse.</div></li>
      <li><b class="c-hp mu-ic">4</b><div><strong>Vida</strong>Corazón: el daño que aguanta antes de morir.</div></li>
      <li><b class="ic estrellas">★★★★</b><div><strong>Rareza</strong>Las mismas estrellas del álbum, y además el metal del marco: bronce, plata, amatista y oro.</div></li>
      <li><b class="ic fam">🏛️</b><div><strong>Familia</strong>La medalla y el color de la cinta. Muchas cartas potencian a su familia.</div></li>
      <li><b class="ic tipo">⛰</b><div><strong>Tipo</strong>La forma de la ventana: arco para Lámina, medallón para Jugada, paisaje para Lugar y octágono para Tesoro.</div></li>
    </ol>
  </div>
</section>

<section><h2>Dorsos: elige el tuyo</h2>
  <p class="mu-nota">Los mismos dorsos del álbum. Toca uno para usarlo en todas tus cartas. Arrastra la carta para girarla.</p>
  <div class="mu-fila mu-dorsos">${o.map(e=>`<figure><button class="mu-dorso${e.id===l()?` elegido`:``}" data-dorso-elige="${e.id}" style="--dorso:url('https://ragamoofi.github.io/chile-album-tributo/imagenes/dorsos/${e.id}.webp')"></button><figcaption>${e.nombre}</figcaption></figure>`).join(``)}</div>
  <div class="mu-fila"><figure><div class="giro mu-giro">${m(`cherufe`,`carta-grande`)}</div><figcaption><button class="btn-voltear" data-mu-voltear>↻ Dar vuelta</button></figcaption></figure></div>
</section>

<section><h2>Rareza: se nota de lejos</h2>
  ${h([[`pudu`,`comun`],[`colocolo`,`rara`],[`galvarino`,`epica`],[`manuelrodriguez`,`legendaria`]].map(([e,t])=>[m(e),`${`★`.repeat(s[t].estrellas)} ${s[t].nombre}<small>${[`Marco de bronce`,`Marco de plata`,`Amatista con brillo morado`,`Oro con destello que recorre la carta`][g[t]]}</small>`]))}
</section>

<section><h2>Cuatro tipos, cuatro formas</h2>
  ${h([[`huemul`,`lamina`,`Ventana en arco, como las láminas de la mesa`],[`osorno`,`jugada`,`Medallón redondo y pergamino lila`],[`kiosco`,`lugar`,`Paisaje con marco de piedra y contador de usos`],[`tongariki`,`tesoro`,`Octágono y pergamino dorado`]].map(([e,t,n])=>[m(e),`${f[t]}<small>${n}</small>`]))}
</section>

<section><h2>Ocho familias</h2>
  ${h([[`Fauna`,`puma`],[`Naturaleza`,`araucaria`],[`Cocina`,`completo`],[`Fiesta`,`micro`],[`Pantalla`,`cuatico`],[`Deporte`,`alexis`],[`Mito`,`trauco`],[`Patrimonio`,`prat`]].map(([e,t])=>[m(t),`${r[e]} ${e}`]))}
</section>

<section><h2>Acabados del álbum</h2>
  <p class="mu-nota">Si tu lámina del álbum es plateada, dorada u holográfica, tu carta también lo será. Solo cambia cómo se ve: la carta juega igual.</p>
  ${h([[``,`Normal`],[`v-plata`,`Plateada`],[`v-dorada`,`Dorada`],[`v-holo`,`Holográfica`]].map(([e,t])=>[m(`chincol`,e),t]))}
</section>

<section><h2>Cartas de héroe</h2>
  <p class="mu-nota">Solo las puede usar su héroe; lo dice abajo de la carta.</p>
  ${h([`escudo`,`fiestaspatrias`,`arpilleras`,`cuatico`,`nguruvilu`].map(t=>[m(t),e[p(t).heroe].nombre]))}
</section>

<section><h2>Toda la colección</h2>
  <p class="mu-nota">Toca una carta para verla en grande.</p>
  <div class="mu-todas">${_.map(e=>`<button data-ver="${e.id}">${i(e)}</button>`).join(``)}</div>
</section>
<div id="mu-detalle"></div>`,n(),d(),document.addEventListener(`click`,e=>{let t=e.target,r=t.closest(`[data-dorso-elige]`);if(r){n(r.dataset.dorsoElige),document.querySelectorAll(`.mu-dorso`).forEach(e=>e.classList.toggle(`elegido`,e===r));return}if(t.closest(`[data-mu-voltear]`)){let e=document.querySelector(`.mu-giro .carta`);e&&u(e);return}let i=t.closest(`[data-ver]`),o=document.getElementById(`mu-detalle`);i?o.innerHTML=a(i.dataset.ver):t.closest(`[data-cerrar]`)&&(o.innerHTML=``)});var v=/solo-(\d)/.exec(location.hash);v&&document.querySelectorAll(`section`).forEach((e,t)=>{t!==Number(v[1])&&e.remove()});var y=/giro=(-?\d+)/.exec(location.hash),b=document.querySelector(`.mu-giro .carta`);y&&b&&(c(b),b.style.transition=`none`,b.style.transform=`rotateX(12deg) rotateY(${y[1]}deg)`);