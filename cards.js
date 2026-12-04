/* Láminas del álbum "CHILE · Álbum Tributo". Formato: Nombre|emoji|descripción */
const SECTIONS=[
{n:'Las 16 Regiones',sub:'De Arica a Magallanes',icon:'🗺️',hue:200,items:`
Arica y Parinacota|🌵|Eterna primavera y altiplano.|imagenes/las-16-regiones/arica-y-parinacota.jpg
Tarapacá|🏜️|Pampa, salitre y Iquique.|imagenes/las-16-regiones/tarapaca.jpg
Antofagasta|⛏️|Cobre, desierto y mar.|imagenes/encuadres/antofagasta-region.webp
Atacama|🌸|Desierto que florece por sorpresa.|imagenes/las-16-regiones/atacama.jpg
Coquimbo|🔭|Cielos limpios y pisco.|imagenes/las-16-regiones/coquimbo.jpg
Valparaíso|⚓|Puerto, cerros y poesía.|imagenes/las-16-regiones/valparaiso.jpg
Metropolitana|🏙️|Santiago, capital entre cerros.|imagenes/las-16-regiones/metropolitana-santiago-hd.webp||Nbendersky / Wikimedia Commons · CC BY-SA 4.0 · recorte|https://commons.wikimedia.org/wiki/File:Santiago_de_Chile_y_Los_Andes_nevado_desde_el_telef%C3%A9rico_del_Cerro_San_Crist%C3%B3bal.jpg
O'Higgins|🍇|Valles, viñas y rodeos.|imagenes/las-16-regiones/o-higgins.jpg
Maule|🍷|Tierra de vinos y campo.|imagenes/las-16-regiones/maule.jpg
Ñuble|🧵|Cuna de O'Higgins y Violeta Parra.|imagenes/las-16-regiones/nuble.jpg
Biobío|🌊|Río, industria y carbón.|imagenes/las-16-regiones/biobio.jpg
La Araucanía|🌲|Tierra mapuche de volcanes.|imagenes/las-16-regiones/la-araucania.jpg
Los Ríos|🛶|Valdivia, selva y ríos.|imagenes/las-16-regiones/los-rios.jpg
Los Lagos|⛰️|Lagos, volcanes y Chiloé.|imagenes/las-16-regiones/los-lagos.jpg
Aysén|🏞️|Patagonia salvaje y glaciares.|imagenes/las-16-regiones/aysen.jpg
Magallanes|🐧|El fin del mundo austral.|imagenes/las-16-regiones/magallanes.jpg`},
{n:'Paisajes Mágicos',sub:'Maravillas naturales',icon:'🏔️',hue:190,items:`
Torres del Paine|🏔️|Granito y glaciares patagónicos.|imagenes/paisajes-magicos/torres-del-paine.jpg
Desierto de Atacama|🏜️|El más árido del planeta.|imagenes/paisajes-magicos/desierto-de-atacama.jpg
Valle de la Luna|🌙|Paisaje lunar en pleno desierto.|imagenes/paisajes-magicos/valle-de-la-luna.jpg
Géiseres del Tatio|♨️|Vapor al amanecer a 4.300 m.
Salar de Atacama|🧂|Lagunas y flamencos entre sal.|imagenes/paisajes-magicos/salar-de-atacama.jpg
Rapa Nui|🗿|Isla de los moáis.|imagenes/paisajes-magicos/rapa-nui.jpg
Lago Llanquihue|🏞️|Gran lago frente al Osorno.|imagenes/paisajes-magicos/lago-llanquihue.jpg
Glaciar Grey|🧊|Hielo azul del Campo de Hielo Sur.|imagenes/paisajes-magicos/glaciar-grey.jpg
Carretera Austral|🛣️|Ruta de ensueño patagónica.|imagenes/paisajes-magicos/carretera-austral.jpg
Capillas de Mármol|💎|Cuevas turquesa del Gral. Carrera.|imagenes/paisajes-magicos/capillas-de-marmol.jpg
Valle del Elqui|🍇|Cielos claros y viñedos.|imagenes/paisajes-magicos/valle-del-elqui.jpg
Cajón del Maipo|🏕️|Aventura cordillerana cerca de Santiago.|imagenes/paisajes-magicos/cajon-del-maipo.jpg
Parque Pumalín|🌳|Selva valdiviana protegida.|imagenes/paisajes-magicos/parque-pumalin.jpg
Laguna San Rafael|🚢|Glaciar que cae al mar.|imagenes/paisajes-magicos/laguna-san-rafael.jpg
Isla Robinson Crusoe|🏝️|Refugio del marinero Selkirk.|imagenes/paisajes-magicos/isla-robinson-crusoe.jpg
Cueva del Milodón|🦥|Hogar de un gigante prehistórico.|imagenes/paisajes-magicos/cueva-del-milodon.jpg
Lago Chungará|🪞|Espejo a los pies del Parinacota.|imagenes/paisajes-magicos/lago-chungara.jpg
Salar de Surire|🦩|Flamencos en el altiplano.|imagenes/paisajes-magicos/salar-de-surire.jpg
Parque Lauca|🦙|Vicuñas y volcanes gemelos.|imagenes/paisajes-magicos/parque-lauca.jpg
Cabo de Hornos|🌬️|Donde se juntan dos océanos.|imagenes/paisajes-magicos/cabo-de-hornos.jpg
Isla Magdalena|🐧|Santuario de pingüinos.|imagenes/paisajes-magicos/isla-magdalena.jpg
Valle de la Muerte|🌄|Dunas a minutos de San Pedro.|imagenes/paisajes-magicos/valle-de-la-muerte.jpg
Fiordos Patagónicos|🛳️|Canales y glaciares sin fin.|imagenes/paisajes-magicos/fiordos-patagonicos.jpg
Punta de Lobos|🏄|Olas legendarias del surf.|imagenes/paisajes-magicos/punta-de-lobos.jpg`},
{n:'Ciudades y Rincones',sub:'Lugares emblemáticos',icon:'🏙️',hue:25,items:`
Ascensores de Valparaíso|🚠|Cerros pintados y funiculares.|imagenes/ciudades-y-rincones/ascensores-de-valparaiso.jpg
La Moneda|🏛️|Palacio de gobierno en Santiago.|imagenes/ciudades-y-rincones/la-moneda.jpg
Plaza de Armas|⛲|Corazón de cada ciudad.|imagenes/ciudades-y-rincones/plaza-de-armas.jpg
Mercado Central|🐟|Mariscos y bullicio santiaguino.|imagenes/ciudades-y-rincones/mercado-central.jpg
Cerro San Cristóbal|⛪|Mirador de Santiago.|imagenes/ciudades-y-rincones/cerro-san-cristobal.jpg
Cerro Santa Lucía|🏰|Fortaleza-jardín en pleno centro.|imagenes/ciudades-y-rincones/cerro-santa-lucia.jpg
Reloj de Flores|🕰️|Postal de Viña del Mar.|imagenes/ciudades-y-rincones/reloj-de-flores.jpg
Palafitos de Castro|🏚️|Casas sobre el agua.|imagenes/ciudades-y-rincones/palafitos-de-castro.jpg
Puerto Varas|🌹|La ciudad de las rosas.|imagenes/ciudades-y-rincones/puerto-varas.jpg
Pucón|🌋|Termas y volcán Villarrica.|imagenes/ciudades-y-rincones/pucon.jpg
Iquique|🏄|Playa, zona franca y pampa.|imagenes/ciudades-y-rincones/iquique.jpg
San Pedro de Atacama|⭐|Oasis de adobe y estrellas.|imagenes/ciudades-y-rincones/san-pedro-de-atacama.jpg
Punta Arenas|⚓|Puerta al Estrecho.|imagenes/ciudades-y-rincones/punta-arenas.jpg
La Serena|🔔|Ciudad de iglesias y faro.|imagenes/ciudades-y-rincones/la-serena.jpg
Cruz del Tercer Milenio|✝️|Gigante vigilante de Coquimbo.
Valdivia|🦭|Ciudad de ríos y lobos marinos.|imagenes/ciudades-y-rincones/valdivia.jpg
Temuco|🌽|Mercado y cultura mapuche.|imagenes/ciudades-y-rincones/temuco.jpg
Concepción|🎓|Capital universitaria del sur.|imagenes/ciudades-y-rincones/concepcion.jpg
Arica|🌴|Ciudad de la eterna primavera.|imagenes/ciudades-y-rincones/arica.jpg
La Portada|🌉|Arco natural sobre el mar.|imagenes/ciudades-y-rincones/la-portada.jpg
Humberstone|🏚️|Pueblo fantasma del salitre.|imagenes/ciudades-y-rincones/humberstone.jpg
Hanga Roa|🌺|Única ciudad de Rapa Nui.|imagenes/ciudades-y-rincones/hanga-roa.jpg
Barrio Bellavista|🎨|Arte y bohemia al pie del cerro.|imagenes/ciudades-y-rincones/barrio-bellavista.jpg
Feria Libre|🥬|Marchantes y gritos de oferta.|imagenes/ciudades-y-rincones/feria-libre.jpg`},
{n:'Volcanes, Ríos y Lagos',sub:'Agua y fuego',icon:'🌋',hue:8,items:`
Volcán Osorno|🗻|Cono perfecto del sur.|imagenes/volcanes-rios-y-lagos/volcan-osorno.jpg
Volcán Villarrica|🌋|Humea sobre Pucón.|imagenes/volcanes-rios-y-lagos/volcan-villarrica.jpg
Volcán Llaima|🔥|Uno de los más activos.|imagenes/volcanes-rios-y-lagos/volcan-llaima.jpg
Ojos del Salado|🧗|Volcán activo más alto del mundo.|imagenes/volcanes-rios-y-lagos/ojos-del-salado.jpg
Volcán Parinacota|⛰️|Gemelo del Pomerape.|imagenes/volcanes-rios-y-lagos/volcan-parinacota.jpg
Volcán Licancabur|🏔️|Guardián de San Pedro.|imagenes/volcanes-rios-y-lagos/volcan-licancabur.jpg
Volcán Calbuco|💨|Gigante de Los Lagos.|imagenes/volcanes-rios-y-lagos/volcan-calbuco.jpg
Río Biobío|🏞️|Caudal mítico del sur.|imagenes/volcanes-rios-y-lagos/rio-biobio.jpg
Río Loa|💧|El río más largo de Chile.|imagenes/volcanes-rios-y-lagos/rio-loa.jpg
Río Baker|💙|El más caudaloso del país.|imagenes/volcanes-rios-y-lagos/rio-baker.jpg
Río Maipo|🌊|Nace en la cordillera santiaguina.|imagenes/volcanes-rios-y-lagos/rio-maipo.jpg
Lago General Carrera|🔷|Enorme lago compartido con Argentina.|imagenes/volcanes-rios-y-lagos/lago-general-carrera.jpg
Lago Villarrica|🛶|Espejo bajo el volcán.|imagenes/volcanes-rios-y-lagos/lago-villarrica.jpg
Lago Todos los Santos|⛵|Aguas esmeralda frente al Osorno.|imagenes/volcanes-rios-y-lagos/lago-todos-los-santos.jpg
Laguna Verde|🟢|Joya verde del altiplano.|imagenes/volcanes-rios-y-lagos/laguna-verde.jpg
Lago Grey|🧊|Icebergs a la deriva.|imagenes/volcanes-rios-y-lagos/lago-grey.jpg`},
{n:'Mamíferos de Chile',sub:'Fauna terrestre y marina',icon:'🦙',hue:30,items:`
Guanaco|🦙|Camélido ágil de la Patagonia.|imagenes/mamiferos-de-chile/guanaco.jpg
Vicuña|🦙|Lana finísima del altiplano.|imagenes/mamiferos-de-chile/vicuna.jpg
Llama|🦙|Compañera de carga andina.|imagenes/mamiferos-de-chile/llama.jpg
Alpaca|🐑|Suave lana del altiplano.|imagenes/mamiferos-de-chile/alpaca.jpg
Huemul|🦌|Ciervo del escudo nacional.|imagenes/mamiferos-de-chile/huemul.jpg
Pudú|🦌|El ciervo más pequeño del mundo.|imagenes/mamiferos-de-chile/pudu.jpg
Puma|🐆|Rey silencioso de la cordillera.|imagenes/mamiferos-de-chile/puma.jpg
Zorro culpeo|🦊|Astuto cazador andino.|imagenes/mamiferos-de-chile/zorro-culpeo.jpg
Chinchilla|🐭|Pelaje suavísimo, en peligro.|imagenes/mamiferos-de-chile/chinchilla.jpg
Degú|🐀|Roedor social del matorral.|imagenes/mamiferos-de-chile/degu.jpg
Monito del Monte|🐁|Marsupial del bosque frío.|imagenes/mamiferos-de-chile/monito-del-monte.jpg
Coipo|🦫|Nadador de ríos y lagunas.|imagenes/mamiferos-de-chile/coipo.jpg
Gato colocolo|🐈|Felino esquivo y misterioso.|imagenes/mamiferos-de-chile/gato-colocolo.jpg
Güiña|🐱|El gato más pequeño de América.|imagenes/mamiferos-de-chile/guina.jpg
Chingue|🦨|Defensa con mal olor.|imagenes/mamiferos-de-chile/chingue.jpg
Quique|🦡|Comadreja ágil.|imagenes/mamiferos-de-chile/quique.jpg
Murciélago orejudo|🦇|Vuelo nocturno.|imagenes/mamiferos-de-chile/murcielago-orejudo.jpg
Vizcacha|🐇|Saltarina de roqueríos.|imagenes/mamiferos-de-chile/vizcacha.jpg
Tuco-tuco|🐹|Excava túneles bajo tierra.|imagenes/mamiferos-de-chile/tuco-tuco.jpg
Chungungo|🦦|Nutria marina de la costa.|imagenes/mamiferos-de-chile/chungungo.jpg
Lobo marino|🦭|Ruidoso habitante de caletas.|imagenes/mamiferos-de-chile/lobo-marino.jpg
Delfín chileno|🐬|Pequeño y tímido de las costas.|imagenes/mamiferos-de-chile/delfin-chileno.jpg
Ballena azul|🐋|Mayor animal que ha existido.|imagenes/mamiferos-de-chile/ballena-azul.jpg
Elefante marino|🦭|Gigante austral de la Patagonia.|imagenes/mamiferos-de-chile/elefante-marino.jpg`},
{n:'Aves de Chile',sub:'Cielos y costas',icon:'🦅',hue:205,items:`
Cóndor andino|🦅|Rey de los cielos cordilleranos.|imagenes/aves-de-chile/condor-andino.jpg
Pingüino de Humboldt|🐧|Vive en las costas del norte.|imagenes/aves-de-chile/pinguino-de-humboldt.jpg
Pingüino rey|🐧|Elegante habitante de Tierra del Fuego.|imagenes/aves-de-chile/pinguino-rey.jpg
Flamenco chileno|🦩|Rosado danzante de los salares.|imagenes/aves-de-chile/flamenco-chileno.jpg
Picaflor de Arica|🐦|Diminuto y en peligro.|imagenes/aves-de-chile/picaflor-de-arica.jpg
Loica|🐦|Pecho rojo de los campos.|imagenes/aves-de-chile/loica.jpg
Chincol|🐦|Canto alegre de la ciudad.|imagenes/aves-de-chile/chincol.jpg
Tiuque|🦅|Ave carroñera y curiosa.|imagenes/aves-de-chile/tiuque.jpg
Queltehue|🐦|Vigilante ruidoso de los potreros.|imagenes/aves-de-chile/queltehue.jpg
Cisne de cuello negro|🦢|Elegancia de los humedales.|imagenes/aves-de-chile/cisne-de-cuello-negro.jpg
Jote|🦅|Limpiador del cielo.|imagenes/aves-de-chile/jote.jpg
Carpintero negro|🐦|Martilla los bosques del sur.
Peuco|🦅|Rapaz veloz del matorral.|imagenes/aves-de-chile/peuco.jpg
Suri|🪶|El ñandú patagónico.|imagenes/aves-de-chile/suri.jpg
Tricahue|🦜|Loro de las paredes rocosas.|imagenes/aves-de-chile/tricahue.jpg
Albatros|🕊️|Planeador de los mares australes.|imagenes/aves-de-chile/albatros.jpg
Chuncho|🦉|Búho pequeño de voz misteriosa.|imagenes/aves-de-chile/chuncho.jpg
Pelícano|🐦|Pescador de caletas.|imagenes/aves-de-chile/pelicano.jpg
Pato jergón|🦆|Habitual de lagunas y ríos.|imagenes/aves-de-chile/pato-jergon.jpg
Cernícalo|🦅|Cazador que flota en el aire.|imagenes/aves-de-chile/cernicalo.jpg`},
{n:'Mar y Bichos',sub:'Fauna menor y del mar',icon:'🐟',hue:215,items:`
Ranita de Darwin|🐸|Los machos cuidan las crías en la boca.|imagenes/mar-y-bichos/ranita-de-darwin.jpg
Iguana chilena|🦎|Reptil de los cerros de Chile central.|imagenes/mar-y-bichos/iguana-chilena.jpg
Tarántula pollito|🕷️|Inofensiva araña peluda.|imagenes/mar-y-bichos/tarantula-pollito.jpg
Piure|🔴|Rojo y misterioso, exquisito del sur.
Erizo|🦔|Espinas con lengua dorada.|imagenes/mar-y-bichos/erizo.jpg
Loco|🐚|Molusco de caletas, joya gastronómica.
Congrio dorado|🐍|Pez estrella de la caldilla.|imagenes/mar-y-bichos/congrio-dorado.jpg
Merluza austral|🐟|Reina de las aguas frías.|imagenes/mar-y-bichos/merluza-austral.jpg
Centolla|🦀|Gigante de las aguas patagónicas.|imagenes/mar-y-bichos/centolla.jpg
Jaiba|🦀|Cangrejo de roqueríos.|imagenes/mar-y-bichos/jaiba.jpg
Pulpo|🐙|Ocho brazos y mucha astucia.|imagenes/mar-y-bichos/pulpo.jpg
Macha|🐚|Molusco de playa, parmesana.|imagenes/mar-y-bichos/macha.jpg
Albacora|🐟|Pez espada de la costa norte.|imagenes/mar-y-bichos/albacora.jpg
Salmón|🍣|Rey de los fiordos australes.|imagenes/mar-y-bichos/salmon.jpg
Langosta de Juan Fernández|🦞|Tesoro del Pacífico.|imagenes/mar-y-bichos/langosta-de-juan-fernandez.jpg
Pejerrey|🐟|Plateado pez de la costa.|imagenes/mar-y-bichos/pejerrey.jpg`},
{n:'Flora Nativa',sub:'Árboles, flores y frutos',icon:'🌺',hue:130,items:`
Araucaria|🌲|Árbol sagrado mapuche, el pehuén.|imagenes/flora-nativa/araucaria.jpg
Copihue|🌺|Flor nacional de Chile.|imagenes/flora-nativa/copihue.jpg
Alerce|🌲|Gigante milenario del sur.|imagenes/flora-nativa/alerce.jpg
Palma chilena|🌴|La más austral del mundo.|imagenes/flora-nativa/palma-chilena.jpg
Quillay|🌳|Su corteza hace espuma.|imagenes/flora-nativa/quillay.jpg
Peumo|🌳|Sombra y frutos rojos.|imagenes/flora-nativa/peumo.jpg
Boldo|🌿|Hojas para el buen estómago.|imagenes/flora-nativa/boldo.jpg
Canelo|🌿|Árbol sagrado mapuche.|imagenes/flora-nativa/canelo.jpg
Lenga|🍂|Rojo otoñal de la Patagonia.|imagenes/flora-nativa/lenga.jpg
Ñire|🍂|Bosque bajo y retorcido.|imagenes/flora-nativa/nire.jpg
Coigüe|🌳|Hojas perennes del sur.|imagenes/flora-nativa/coigue.jpg
Roble|🌳|Madera noble de los bosques.|imagenes/flora-nativa/roble.jpg
Maqui|🫐|Bayas superalimento mapuche.|imagenes/flora-nativa/maqui.jpg
Murta|🍓|Fruta aromática del sur.|imagenes/flora-nativa/murta.jpg
Calafate|🫐|Quien lo come, siempre vuelve.|imagenes/flora-nativa/calafate.jpg
Rosa mosqueta|🌹|Rosa silvestre y su té.|imagenes/flora-nativa/rosa-mosqueta.jpg
Cardón|🌵|Cactus gigante del norte.|imagenes/flora-nativa/cardon.jpg
Llareta|🌿|Planta-roca de crecimiento lentísimo.|imagenes/flora-nativa/llareta.jpg
Flor del desierto|🌸|Alfombra rosada del Norte Chico.|imagenes/flora-nativa/flor-del-desierto.jpg
Quisco|🌵|Cacto de flores blancas.|imagenes/flora-nativa/quisco.jpg
Espino|🌳|Árbol del campo central.|imagenes/flora-nativa/espino.jpg
Avellano chileno|🌰|Fruto del bosque del sur.|imagenes/flora-nativa/avellano-chileno.jpg
Nalca|🌿|Hojas gigantes y comestibles.|imagenes/flora-nativa/nalca.jpg
Michay|🌼|Flores amarillas y fruto azul.|imagenes/flora-nativa/michay.jpg
Chilco|🌺|Gotas rojas en los cercos del sur.|imagenes/flora-nativa/chilco.jpg
Litre|🌳|Cuidado con su savia.|imagenes/flora-nativa/litre.jpg
Piñón|🌰|Fruto de la araucaria.|imagenes/flora-nativa/pinon.jpg
Papa chilota|🥔|Colorida y ancestral.|imagenes/flora-nativa/papa-chilota.jpg`},
{n:'Cocina Chilena',sub:'Sabores de casa',icon:'🥟',hue:20,items:`
Empanada de pino|🥟|Carne, cebolla, huevo y aceituna.|imagenes/cocina-chilena/empanada-de-pino.jpg
Pastel de choclo|🌽|Maíz, pino y pollo al horno.|imagenes/cocina-chilena/pastel-de-choclo.jpg
Cazuela|🍲|Caldo de vacuno o ave con choclo.|imagenes/cocina-chilena/cazuela.jpg
Porotos granados|🫘|Plato de verano con zapallo.|imagenes/cocina-chilena/porotos-granados.jpg
Humitas|🌽|Maíz molido envuelto en hojas.|imagenes/cocina-chilena/humitas.jpg
Charquicán|🥘|Guiso de papa y zapallo.|imagenes/cocina-chilena/charquican.jpg
Curanto|🍖|Mariscos y carnes bajo la tierra.|imagenes/cocina-chilena/curanto.jpg
Completo|🌭|Vienesa con palta y tomate.|imagenes/cocina-chilena/completo.jpg
Chorrillana|🍟|Papas, carne y huevos fritos.|imagenes/cocina-chilena/chorrillana.jpg
Sopaipillas|🫓|Masa de zapallo frita, con pebre.|imagenes/cocina-chilena/sopaipillas.jpg
Pebre|🌶️|Cilantro, cebolla y ají.|imagenes/cocina-chilena/pebre.jpg
Asado|🥩|Parrilla del domingo.|imagenes/cocina-chilena/asado.jpg
Pan amasado|🍞|Recién salido del horno de barro.|imagenes/cocina-chilena/pan-amasado.jpg
Marraqueta|🥖|El pan chileno por excelencia.|imagenes/cocina-chilena/marraqueta.jpg
Palta reina|🥑|Palta rellena con pollo y mayo.|imagenes/cocina-chilena/palta-reina.jpg
Ceviche|🐟|Pescado en limón fresco.|imagenes/cocina-chilena/ceviche.jpg
Machas a la parmesana|🧀|Gratinadas al horno.|imagenes/cocina-chilena/machas-a-la-parmesana.jpg
Paila marina|🍤|Caldo de mariscos variados.|imagenes/cocina-chilena/paila-marina.jpg
Caldillo de congrio|🍜|El plato que inspiró un poeta.|imagenes/cocina-chilena/caldillo-de-congrio.jpg
Chupe de locos|🥣|Locos gratinados con pan.|imagenes/cocina-chilena/chupe-de-locos.jpg
Lentejas|🥘|Clásico de los viernes.|imagenes/cocina-chilena/lentejas.jpg
Pantrucas|🥣|Caldo con masa de harina.|imagenes/cocina-chilena/pantrucas.jpg
Milcao|🥔|Torta de papa del sur.|imagenes/cocina-chilena/milcao.jpg
Chapalele|🥔|Masa de papa y harina cocida.|imagenes/cocina-chilena/chapalele.jpg
Pastel de jaiba|🦀|Jaiba gratinada con queso.|imagenes/cocina-chilena/pastel-de-jaiba.jpg
Pernil|🍖|Cerdo asado para el sándwich.|imagenes/cocina-chilena/pernil.jpg
Prietas|🌭|Morcillas de las ferias.|imagenes/cocina-chilena/prietas.jpg
Longaniza|🌭|Chorizo largo de Chillán.|imagenes/cocina-chilena/longaniza.jpg
Ensalada chilena|🍅|Tomate, cebolla y cilantro.|imagenes/cocina-chilena/ensalada-chilena.jpg
Pollo arvejado|🍗|Pollo con arvejas y zanahoria.|imagenes/cocina-chilena/pollo-arvejado.jpg
Barros Luco|🥪|Carne y queso derretido.|imagenes/cocina-chilena/barros-luco.jpg
Chacarero|🥪|Carne, tomate, poroto verde y ají.|imagenes/cocina-chilena/chacarero.jpg`},
{n:'Dulces y Bebidas',sub:'Para el postre y la sed',icon:'🍑',hue:340,items:`
Mote con huesillo|🍑|El refresco del verano.|imagenes/dulces-y-bebidas/mote-con-huesillo.jpg
Terremoto|🍹|Pipeño con helado de piña.|imagenes/dulces-y-bebidas/terremoto.jpg
Pisco sour|🍸|Pisco, limón y azúcar.|imagenes/dulces-y-bebidas/pisco-sour.jpg
Piscola|🥃|La bebida del carrete.|imagenes/dulces-y-bebidas/piscola.jpg
Chicha de manzana|🍎|Fermentado del sur.|imagenes/dulces-y-bebidas/chicha-de-manzana.jpg
Vino carmenere|🍷|La cepa emblema de Chile.|imagenes/dulces-y-bebidas/vino-carmenere.jpg
Vino navegado|🍷|Caliente, con canela y naranja.|imagenes/dulces-y-bebidas/vino-navegado.jpg
Cola de mono|🥛|Navideño con leche y café.|imagenes/dulces-y-bebidas/cola-de-mono.jpg
Calzones rotos|🍩|Masa frita espolvoreada.
Berlín|🍩|Bola de masa rellena de crema.|imagenes/dulces-y-bebidas/berlin.jpg
Alfajor|🍪|Galletas con manjar.|imagenes/dulces-y-bebidas/alfajor.jpg
Cuchuflí|🍬|Barquillo relleno de manjar.|imagenes/dulces-y-bebidas/cuchufli.jpg
Manjar|🍯|Dulce de leche chilena.|imagenes/dulces-y-bebidas/manjar.jpg
Dulce de membrillo|🍬|Postre con queso fresco.|imagenes/dulces-y-bebidas/dulce-de-membrillo.jpg
Leche asada|🍮|Flan oscuro y suave.|imagenes/dulces-y-bebidas/leche-asada.jpg
Mil hojas|🍰|Capas de hojarasca y manjar.|imagenes/dulces-y-bebidas/mil-hojas.jpg
Chilenitos|🍪|Hojaldre pequeño con manjar.|imagenes/dulces-y-bebidas/chilenitos.jpg
Cabello de ángel|🍮|Dulce de alcayota.|imagenes/dulces-y-bebidas/cabello-de-angel.jpg
Chumbeque|🍯|Postre de miel y masa.|imagenes/dulces-y-bebidas/chumbeque.jpg
Huevo chimbo|🥚|Almíbar, yema y mucho dulce.|imagenes/dulces-y-bebidas/huevo-chimbo.jpg
Sémola con leche|🥛|Postre cremoso de la infancia.|imagenes/dulces-y-bebidas/semola-con-leche.jpg
Frutillas con crema|🍓|Una delicia de verano.|imagenes/dulces-y-bebidas/frutillas-con-crema.jpg
Té con pan (La Once)|🫖|La merienda más querida.|imagenes/dulces-y-bebidas/te-con-pan-la-once.jpg
Helado de lúcuma|🍨|Sabor chileno por excelencia.|imagenes/dulces-y-bebidas/helado-de-lucuma.jpg`},
{n:'Fiestas y Tradiciones',sub:'Costumbres de Chile',icon:'🎉',hue:355,items:`
Fiestas Patrias|★|El 18 de septiembre en familia.|imagenes/fiestas-y-tradiciones/fiestas-patrias.jpg
Cueca|💃|Baile nacional con pañuelo.|imagenes/fiestas-y-tradiciones/cueca.jpg
Ramadas y Fondas|🎪|Cuecas, empanadas y chicha.|imagenes/fiestas-y-tradiciones/ramadas-y-fondas.jpg
Volantín|🪁|Cielos llenos en septiembre.|imagenes/fiestas-y-tradiciones/volantin.jpg
Rodeo|🐎|Deporte nacional a caballo.|imagenes/encuadres/rodeo-tradicion.webp
Carrera a la chilena|🏇|Pistas rectas y mucha pasión.|imagenes/fiestas-y-tradiciones/carrera-a-la-chilena.jpg
Huaso|🤠|Jinete del campo central.|imagenes/fiestas-y-tradiciones/huaso.jpg
Chamanto|🧣|Manto de lana del huaso.
Trilla a yegua suelta|🌾|Tradición de las cosechas.|imagenes/fiestas-y-tradiciones/trilla-a-yegua-suelta.jpg
Fiesta de la Tirana|🎭|Bailes religiosos del norte.|imagenes/fiestas-y-tradiciones/fiesta-de-la-tirana.jpg
La Candelaria|🕯️|Devoción y baile en Copiapó.|imagenes/fiestas-y-tradiciones/la-candelaria.jpg
Año Nuevo en Valparaíso|🎆|Fuegos artificiales sobre la bahía.
Carnaval Andino|🎉|Color y música del altiplano.|imagenes/fiestas-y-tradiciones/carnaval-andino.jpg
We Tripantu|🌅|Año nuevo mapuche en junio.|imagenes/fiestas-y-tradiciones/we-tripantu.jpg
San Pedro y San Pablo|⛵|Procesión de pescadores.|imagenes/fiestas-y-tradiciones/san-pedro-y-san-pablo.jpg
Cuasimodo|⛪|Ciclistas y huasos con el sacerdote.|imagenes/fiestas-y-tradiciones/cuasimodo.jpg
Domingo de asado|🔥|Familia, parrilla y sobremesa.|imagenes/fiestas-y-tradiciones/domingo-de-asado.jpg
Viejito Pascuero|🎅|Navidad a la chilena.|imagenes/fiestas-y-tradiciones/viejito-pascuero.jpg
Todos los Santos|🕯️|Memoria y flores en el cementerio.|imagenes/fiestas-y-tradiciones/todos-los-santos.jpg
Tapati Rapa Nui|🌺|Gran festival de la isla.|imagenes/fiestas-y-tradiciones/tapati-rapa-nui.jpg
Fiesta de la Vendimia|🍇|Cosecha y vino en el valle.|imagenes/fiestas-y-tradiciones/fiesta-de-la-vendimia.jpg
Semana Chilota|🛶|Cocina y cultura de Chiloé.|imagenes/fiestas-y-tradiciones/semana-chilota.jpg
Cruz de Mayo|✝️|Fiesta y baile campesino.|imagenes/fiestas-y-tradiciones/cruz-de-mayo.jpg
Día del Patrimonio|🏛️|Puertas abiertas a la historia.|imagenes/fiestas-y-tradiciones/dia-del-patrimonio.jpg`},
{n:'Pueblos Originarios',sub:'Raíces ancestrales',icon:'🪶',hue:15,items:`
Pueblo Mapuche|🌱|Gente de la tierra.|imagenes/pueblos-originarios/pueblo-mapuche.jpg
Pueblo Aymara|🏔️|Hijos del altiplano.
Pueblo Rapa Nui|🗿|Navegantes del Pacífico.|imagenes/pueblos-originarios/pueblo-rapa-nui.jpg
Pueblo Diaguita|🏺|Alfareros del Norte Chico.|imagenes/pueblos-originarios/pueblo-diaguita.jpg
Pueblo Lickanantay|🧂|Habitantes del salar.|imagenes/pueblos-originarios/pueblo-lickanantay.jpg
Pueblo Quechua|🌽|Herederos del Camino del Inca.|imagenes/pueblos-originarios/pueblo-quechua.jpg
Pueblo Kawésqar|🛶|Nómadas de los canales.|imagenes/pueblos-originarios/pueblo-kawesqar.jpg
Pueblo Yagán|🛶|Navegantes del fin del mundo.|imagenes/pueblos-originarios/pueblo-yagan.jpg
Pueblo Selk'nam|🏹|Cazadores de Tierra del Fuego.|imagenes/pueblos-originarios/pueblo-selk-nam.jpg
Pueblo Chango|🌊|Pescadores de la costa norte.|imagenes/pueblos-originarios/pueblo-chango.webp
Pueblo Colla|⛰️|Pastores de la cordillera.|imagenes/pueblos-originarios/pueblo-colla.jpg
Ruka|🛖|Casa tradicional mapuche.|imagenes/pueblos-originarios/ruka.jpg
Kultrún|🥁|Tambor sagrado de la machi.|imagenes/pueblos-originarios/kultrun.jpg
Trarilonko|👑|Cinta de plata de la mujer mapuche.|imagenes/pueblos-originarios/trarilonko.jpg
Ngillatún|🙏|Ceremonia de agradecimiento.|imagenes/pueblos-originarios/ngillatun.jpg
Moái|🗿|Rostros de piedra de Rapa Nui.|imagenes/pueblos-originarios/moai.jpg
Ahu Tongariki|🌅|Quince moáis frente al amanecer.|imagenes/pueblos-originarios/ahu-tongariki.jpg
Pukará de Quitor|🏯|Fortaleza de piedra atacameña.|imagenes/pueblos-originarios/pukara-de-quitor.jpg
Cerámica diaguita|🏺|Diseños geométricos y finos.|imagenes/pueblos-originarios/ceramica-diaguita.jpg
Platería mapuche|🔗|Joyas de plata ancestrales.
Telar mapuche|🧶|Diseños tejidos con sentido.|imagenes/pueblos-originarios/telar-mapuche.jpg
Mapudungun|💬|La lengua de la tierra.|imagenes/pueblos-originarios/mapudungun.jpg
Machi|🌿|Sanadora y guía espiritual.|imagenes/pueblos-originarios/machi.jpg
Lonko|🪶|Autoridad de la comunidad.|imagenes/pueblos-originarios/lonko.jpg`},
{n:'Mitos y Leyendas',sub:'Criaturas del folclore',icon:'🧙',hue:275,items:`
Trauco|🍄|Duende del bosque chilote.|imagenes/mitos-y-leyendas/trauco.jpg
Pincoya|🧜|Diosa que fertiliza los mares.|imagenes/mitos-y-leyendas/pincoya.jpg
Caleuche|🚢|Barco fantasma de Chiloé.|imagenes/mitos-y-leyendas/caleuche.jpg
Invunche|👹|Guardián de las cuevas de brujos.|imagenes/mitos-y-leyendas/invunche.jpg
Basilisco|🐓|Nace de un huevo de gallo.|imagenes/mitos-y-leyendas/basilisco.jpg
Camahueto|🐂|Toro con un cuerno de plata.|imagenes/mitos-y-leyendas/camahueto.jpg
Alicanto|🐦|Ave que come oro y plata.|imagenes/mitos-y-leyendas/alicanto.jpg
La Llorona|😢|Lamento errante en la noche.|imagenes/mitos-y-leyendas/la-llorona.jpg
La Viuda|👰|Fantasma de caminos desiertos.|imagenes/mitos-y-leyendas/la-viuda.jpg
El Cuco|👻|Amenaza para niños inquietos.|imagenes/mitos-y-leyendas/el-cuco.jpg
Anchimallén|🔥|Llama que cuida el sur.|imagenes/mitos-y-leyendas/anchimallen.jpg
Chonchón|🦉|Cabeza voladora de brujo.|imagenes/mitos-y-leyendas/chonchon.jpg
Culebrón|🐍|Serpiente con cabeza de gallo.
Cai Cai Vilu|🐍|Serpiente que alza el mar.
Tren Tren Vilu|⛰️|Serpiente que levanta la tierra.
Millalobo|🌊|Rey del mar chilote.|imagenes/mitos-y-leyendas/millalobo.jpg
Nahuelito|🦕|Monstruo del lago Nahuel Huapi.|imagenes/mitos-y-leyendas/nahuelito.jpg
Pidén|🐦|Ave de mal agüero.|imagenes/mitos-y-leyendas/piden.jpg
Huallepén|🐑|Mezcla de oveja y perro.|imagenes/mitos-y-leyendas/huallepen.jpg
Piuchén|🦇|Vampiro alado del sur.|imagenes/mitos-y-leyendas/piuchen.jpg
La Calchona|🐺|Mujer-oveja que asusta.|imagenes/mitos-y-leyendas/la-calchona.jpg
Cuchivilu|🐖|Cerdo-serpiente del agua.|imagenes/mitos-y-leyendas/cuchivilu.jpg
Fiura|🧌|Mujer fea que enamora.|imagenes/mitos-y-leyendas/fiura.jpg
Cherufe|🌋|Espíritu de lava y volcanes.|imagenes/mitos-y-leyendas/cherufe.jpg
Nguruvilu|🦊|Zorro-serpiente de los ríos.|imagenes/mitos-y-leyendas/nguruvilu.jpg
Pihuychén|🦇|Culebra voladora.|imagenes/mitos-y-leyendas/pihuychen.jpg
Huecubu|👁️|Espíritu maligno mapuche.|imagenes/mitos-y-leyendas/huecubu.jpg
Ñuke Mapu|🌎|La madre tierra.|imagenes/mitos-y-leyendas/nuke-mapu.jpg`},
{n:'Historia de Chile',sub:'Héroes y hechos',icon:'⚔️',hue:350,items:`
Lautaro|🏹|Joven estratega mapuche.|imagenes/historia-de-chile/lautaro.jpg
Caupolicán|🛡️|Toqui de las guerras de Arauco.|imagenes/historia-de-chile/caupolican.jpg
Galvarino|⚔️|Valor sin manos.|imagenes/historia-de-chile/galvarino.jpg
Janequeo|🏹|Guerrera mapuche.|imagenes/historia-de-chile/janequeo.jpg
Fresia|🌿|Heroína de la Araucanía.|imagenes/historia-de-chile/fresia.jpg
Colo Colo|🦅|Cacique y estratega.|imagenes/historia-de-chile/colo-colo.jpg
Pedro de Valdivia|🐴|Conquistador, fundador de Santiago.|imagenes/historia-de-chile/pedro-de-valdivia.jpg
Inés de Suárez|⚔️|Defensora de Santiago.|imagenes/historia-de-chile/ines-de-suarez.jpg
Bernardo O'Higgins|🎖️|Padre de la patria.|imagenes/historia-de-chile/bernardo-o-higgins.jpg
José Miguel Carrera|⚔️|Soldado de la Independencia.|imagenes/historia-de-chile/jose-miguel-carrera.jpg
Javiera Carrera|🧵|Bordó la primera bandera.|imagenes/historia-de-chile/javiera-carrera.jpg
Manuel Rodríguez|🎭|El guerrillero audaz.|imagenes/historia-de-chile/manuel-rodriguez.jpg
Arturo Prat|⚓|Héroe de Iquique.|imagenes/historia-de-chile/arturo-prat.jpg
Ignacio Carrera Pinto|🛡️|Héroe de La Concepción.|imagenes/historia-de-chile/ignacio-carrera-pinto.jpg
Piloto Pardo|🚢|Rescató a náufragos antárticos.|imagenes/historia-de-chile/piloto-pardo.jpg
Diego Portales|📜|Estadista del siglo XIX.|imagenes/historia-de-chile/diego-portales.jpg
Lord Cochrane|⛵|Marino de la Escuadra Libertadora.|imagenes/historia-de-chile/lord-cochrane.jpg
Ramón Freire|🎖️|Director supremo y soldado.|imagenes/historia-de-chile/ramon-freire.jpg
Manuel Bulnes|🎖️|Vencedor de Yungay.|imagenes/historia-de-chile/manuel-bulnes.jpg
Batalla de Yungay|⚔️|Triunfo de 1839.|imagenes/historia-de-chile/batalla-de-yungay.jpg
Abrazo de Maipú|🤝|Encuentro de San Martín y O'Higgins.|imagenes/historia-de-chile/abrazo-de-maipu.jpg
Batalla de Rancagua|🔥|Resistencia heroica de 1814.|imagenes/historia-de-chile/batalla-de-rancagua.jpg
Combate de Iquique|🚢|El sacrificio de la Esmeralda.|imagenes/historia-de-chile/combate-de-iquique.jpg
Primera Junta|📜|Primer gobierno nacional, 1810.|imagenes/historia-de-chile/primera-junta.jpg
Independencia de Chile|★|Declarada en 1818.|imagenes/historia-de-chile/independencia-de-chile.jpg
Cruce de los Andes|⛰️|Hazaña del Ejército Libertador.|imagenes/historia-de-chile/cruce-de-los-andes.jpg
Escuadra Libertadora|⛵|Primera flota nacional.|imagenes/historia-de-chile/escuadra-libertadora.jpg
Fundación de Santiago|🏰|Nacimiento de la capital, 1541.|imagenes/historia-de-chile/fundacion-de-santiago.jpg`},
{n:'Arte, Letras y Ciencia',sub:'Mentes brillantes',icon:'📚',hue:50,items:`
Gabriela Mistral|📖|Primera Nobel latinoamericana.|imagenes/arte-letras-y-ciencia/gabriela-mistral.jpg
Pablo Neruda|🖋️|Poeta del mar y del amor.|imagenes/arte-letras-y-ciencia/pablo-neruda.jpg
Violeta Parra|🎸|Madre del folclore chileno.|imagenes/arte-letras-y-ciencia/violeta-parra.jpg
Vicente Huidobro|✒️|Creador del creacionismo.|imagenes/arte-letras-y-ciencia/vicente-huidobro.jpg
Claudio Arrau|🎹|Pianista de talla mundial.|imagenes/arte-letras-y-ciencia/claudio-arrau.jpg
Roberto Matta|🎨|Pintor surrealista.|imagenes/arte-letras-y-ciencia/roberto-matta.jpg
Andrés Bello|📚|Humanista y gramático.
Ignacio Domeyko|⛏️|Sabio de la minería.|imagenes/arte-letras-y-ciencia/ignacio-domeyko.jpg
Claudio Gay|🔬|Naturalista de la flora chilena.|imagenes/arte-letras-y-ciencia/claudio-gay.jpg
Rodulfo Philippi|🦴|Sabio y explorador.|imagenes/arte-letras-y-ciencia/rodulfo-philippi.jpg
Eloísa Díaz|🩺|Primera mujer médica de Chile.|imagenes/arte-letras-y-ciencia/eloisa-diaz.jpg
Amanda Labarca|🎓|Educadora y pionera.|imagenes/arte-letras-y-ciencia/amanda-labarca.jpg
Elena Caffarena|⚖️|Luchó por el voto femenino.|imagenes/arte-letras-y-ciencia/elena-caffarena.jpg
Premio Nobel de Literatura|🏅|Chile lo ganó dos veces.|imagenes/arte-letras-y-ciencia/premio-nobel-de-literatura.jpg
La Chascona|🏠|Casa-museo en Santiago.|imagenes/arte-letras-y-ciencia/la-chascona.jpg
Casa de Isla Negra|🐚|Rincón marino de un poeta.|imagenes/arte-letras-y-ciencia/casa-de-isla-negra.jpg
Arpilleras|🧵|Historias bordadas en tela.|imagenes/arte-letras-y-ciencia/arpilleras.jpg
Biblioteca Nacional|📚|Guardiana de la memoria.|imagenes/arte-letras-y-ciencia/biblioteca-nacional.jpg
Teatro Municipal|🎭|Joya lírica de Santiago.|imagenes/arte-letras-y-ciencia/teatro-municipal.jpg
Museo de Bellas Artes|🏛️|Tesoros del arte chileno.|imagenes/arte-letras-y-ciencia/museo-de-bellas-artes.jpg
Cine chileno|🎬|Historias de aquí al mundo.|imagenes/arte-letras-y-ciencia/cine-chileno.jpg
Poesía chilena|✍️|País de poetas.|imagenes/arte-letras-y-ciencia/poesia-chilena.jpg
Muralismo|🎨|Arte callejero y comunitario.|imagenes/arte-letras-y-ciencia/muralismo.jpg
Pomaire|🏺|Capital de la greda.|imagenes/arte-letras-y-ciencia/pomaire.jpg`},
{n:'Deportes',sub:'Pasión en cada cancha',icon:'⚽',hue:145,items:`
Fútbol de barrio|⚽|La cancha de tierra del pasaje.|imagenes/deportes/futbol-de-barrio.jpg
La Roja|⚽|Selección nacional de fútbol.|imagenes/deportes/la-roja.jpg
Copa América 2015|🏆|Campeones por primera vez.|imagenes/deportes/copa-america-2015.jpg
Pichanga|⚽|Partido de amigos al final del día.|imagenes/deportes/pichanga.jpg
Rodeo chileno|🐎|Deporte nacional.|imagenes/deportes/rodeo-chileno.jpg
Palín|🏑|La chueca mapuche.|imagenes/deportes/palin.jpg
Rayuela|🎯|Deporte criollo de fiestas.|imagenes/deportes/rayuela.jpg
Esquí en Portillo|⛷️|Nieve andina de primera.|imagenes/deportes/esqui-en-portillo.jpg
Surf en Pichilemu|🏄|Capital del surf.|imagenes/deportes/surf-en-pichilemu.jpg
Escalada en Cochamó|🧗|Yosemite chileno.|imagenes/deportes/escalada-en-cochamo.jpg
Trekking en Torres del Paine|🥾|Caminata para toda la vida.|imagenes/deportes/trekking-paine-hd.webp||Marcosleal / Wikimedia Commons · CC BY-SA 4.0 · recorte|https://commons.wikimedia.org/wiki/File:Paine_Grande_seen_from_Mirador_Salto_Grande,_Torres_del_Paine_National_Park,_Chile.jpg
Rafting en Futaleufú|🛶|Aguas bravas de clase mundial.
Maratón de Santiago|🏃|Miles corren por la ciudad.|imagenes/deportes/maraton-de-santiago.jpg
Ciclismo de ruta|🚴|Pedalear entre cerros.|imagenes/deportes/ciclismo-de-ruta.jpg
Boxeo|🥊|Escuela de campeones.|imagenes/deportes/boxeo.jpg
Básquetbol|🏀|Gran tradición en el país.|imagenes/deportes/basquetbol.jpg
Tenis|🎾|Historias de gloria olímpica.|imagenes/deportes/tenis.jpg
Hockey sobre patines|🏒|Fuerte tradición nacional.|imagenes/deportes/hockey-sobre-patines.jpg
Pesca con mosca|🎣|Truchas en ríos del sur.|imagenes/deportes/pesca-con-mosca.jpg
Ajedrez|♟️|Pasión de plazas y clubes.|imagenes/deportes/ajedrez.jpg`},
{n:'Música y Folclore',sub:'Sonidos de Chile',icon:'🎸',hue:300,items:`
Guitarra|🎸|Compañera de toda tonada.|imagenes/musica-y-folclore/guitarra.jpg
Charango|🪕|Voz del altiplano.|imagenes/musica-y-folclore/charango.jpg
Cueca brava|🎶|Canto de los barrios.|imagenes/musica-y-folclore/cueca-brava.jpg
Trutruca|📯|Trompeta larga mapuche.|imagenes/musica-y-folclore/trutruca.jpg
Quena|🪈|Flauta andina de caña.
Zampoña|🎶|Flauta de pan del norte.|imagenes/musica-y-folclore/zampona.jpg
Bombo|🥁|Marca el paso en cada fiesta.|imagenes/musica-y-folclore/bombo.jpg
Tonada|🎵|Canto campesino del valle.|imagenes/musica-y-folclore/tonada.jpg
Cumbia chilena|🪗|Ritmo bailable de los 2000.|imagenes/musica-y-folclore/cumbia-chilena.jpg
Nueva Canción Chilena|🎤|Voz y compromiso de una época.|imagenes/musica-y-folclore/nueva-cancion-chilena.jpg
Rock chileno|🤘|Guitarras desde los 80.|imagenes/encuadres/rock-fiskales.webp
Canto a lo poeta|📜|Décimas cantadas del campo.|imagenes/musica-y-folclore/canto-a-lo-poeta.jpg
Guitarrón chileno|🎸|Veinticinco cuerdas de tradición.|imagenes/musica-y-folclore/guitarron-chileno.jpg
Pandero|🪘|Parche, cascabeles y fiesta.|imagenes/musica-y-folclore/pandero.jpg
Acordeón|🪗|Fuelle de las fondas.|imagenes/musica-y-folclore/acordeon.jpg
Arpa|🎼|Cuerdas del folclore.|imagenes/musica-y-folclore/arpa.jpg
Pifilca|🎺|Flauta mapuche ceremonial.|imagenes/musica-y-folclore/pifilca.jpg
Sau Sau|💃|Baile polinésico de Rapa Nui.|imagenes/musica-y-folclore/sau-sau.jpg
Rabel|🎻|Violín de las cantoras.|imagenes/musica-y-folclore/rabel.jpg
Orquesta Sinfónica|🎻|Gran música en vivo.|imagenes/musica-y-folclore/orquesta-sinfonica.jpg`},
{n:'Chilenismos',sub:'Hablar como chileno',icon:'🗣️',hue:90,items:`
Cachai|🗣️|¿Entiendes?|imagenes/chilenismos/cachai.jpg
Bacán|😎|Algo estupendo.
Fome|😑|Aburrido o sin gracia.|imagenes/chilenismos/fome.jpg
Al tiro|⚡|De inmediato.|imagenes/chilenismos/al-tiro.jpg
Pololo|💑|Novio o novia.|imagenes/chilenismos/pololo.jpg
Carrete|🎉|Fiesta o salida nocturna.
Luca|💵|Mil pesos.|imagenes/chilenismos/luca.jpg?v=billete1|contain|Banco Central de Chile · espécimen oficial, anverso|https://www.billetesymonedas.cl/Billetes/BilleteActual/1000
Guagua|👶|Un bebé.|imagenes/chilenismos/guagua.jpg
Taco|🚗|Atochamiento de autos.|imagenes/chilenismos/taco.jpg
Micro|🚌|El bus de la ciudad.|imagenes/chilenismos/micro.jpg
Pega|💼|El trabajo.
Ya po|👌|Está bien, claro.
Sipo|✅|Sí, por supuesto.
Nopo|❌|No, de ninguna manera.|imagenes/chilenismos/nopo.jpg
Cuático|🤯|Increíble o extremo.|imagenes/chilenismos/cuatico.jpg
Penca|👎|Algo malo o de mala calidad.|imagenes/chilenismos/penca.jpg
Pucha|😣|Exclamación de molestia.|imagenes/chilenismos/pucha.jpg
Chuta|😲|Qué sorpresa.|imagenes/chilenismos/chuta.jpg
Estar pato|🦆|No tener plata.|imagenes/chilenismos/estar-pato.jpg
Achacado|😞|Decaído o triste.|imagenes/chilenismos/achacado.jpg
Cabro|👦|Muchacho o chico.|imagenes/chilenismos/cabro.jpg
Pelar el cable|🔌|Desvariar o perder la compostura.|imagenes/chilenismos/pelar-el-cable.jpg
Hacerse el leso|🙈|Fingir que no cachaste.|imagenes/chilenismos/hacerse-el-leso.jpg
Tallar|🔍|Tirar tallas o bromear.|imagenes/chilenismos/tallar.jpg`},
{n:'Barrio y Juegos',sub:'Vida cotidiana',icon:'🪀',hue:60,items:`
Trompo|🪀|Girar y girar en la calle.|imagenes/barrio-y-juegos/trompo.jpg
Emboque|🪃|Pelota y palo de paciencia.|imagenes/barrio-y-juegos/emboque.jpg
Luche|🔲|Rayuela del recreo.|imagenes/barrio-y-juegos/luche.jpg
Cuerda|🪢|Saltar sin tropezar.|imagenes/barrio-y-juegos/cuerda.jpg
Canicas|🔮|Bolitas de colores.|imagenes/barrio-y-juegos/canicas.jpg
Ronda|🎠|Cantar y girar en círculo.|imagenes/barrio-y-juegos/ronda.jpg
Escondidas|🙈|Contar hasta veinte.|imagenes/barrio-y-juegos/escondidas.jpg
La pinta|🏃|Persecución entre amigos.|imagenes/barrio-y-juegos/la-pinta.jpg
Cacho|🎲|Dados en el vaso.|imagenes/barrio-y-juegos/cacho.jpg
Brisca|🃏|Cartas de sobremesa.|imagenes/barrio-y-juegos/brisca.jpg
Dominó|🁣|Fichas en la plaza.|imagenes/barrio-y-juegos/domino.jpg
Dama|♟️|Juego de tablero tradicional.|imagenes/barrio-y-juegos/dama.jpg
Kiosco|📰|Diarios, cigarros y dulces.|imagenes/barrio-y-juegos/kiosco.jpg
Almacén de barrio|🏪|Fiado y buena conversación.
Carro de completos|🛒|El hambre callejera.|imagenes/barrio-y-juegos/carro-de-completos.jpg
Micro amarilla|🚌|Clásico de las calles.|imagenes/barrio-y-juegos/micro-amarilla.jpg
Metro|🚇|Se mueve la capital.|imagenes/barrio-y-juegos/metro.jpg
Colectivo|🚖|Taxi compartido de ruta fija.|imagenes/barrio-y-juegos/colectivo.jpg
Estufa a parafina|🔥|Calor de invierno.|imagenes/barrio-y-juegos/estufa-a-parafina.jpg
Radio a pila|📻|Música desde la cocina.|imagenes/barrio-y-juegos/radio-a-pila.jpg
Tendedero|🧺|Ropa al sol del patio.|imagenes/barrio-y-juegos/tendedero.jpg
Bicicleta de reparto|🚲|Pedaleando por el barrio.|imagenes/barrio-y-juegos/bicicleta-de-reparto.jpg
Pelota de trapo|⚽|Fútbol sin presupuesto.|imagenes/barrio-y-juegos/pelota-de-trapo.jpg
Mesa del domingo|🍽️|Familia entera reunida.|imagenes/barrio-y-juegos/mesa-del-domingo.jpg`},
{n:'Riqueza y Cielo',sub:'Minería, campo y estrellas',icon:'⛏️',hue:32,items:`
Cobre|🟠|El sueldo de Chile.|imagenes/riqueza-y-cielo/cobre.jpg
Litio|🔋|Oro blanco de los salares.|imagenes/riqueza-y-cielo/litio.jpg
Salitre|🧂|Boom del desierto en 1880.|imagenes/riqueza-y-cielo/salitre.jpg
Oro|🥇|Brillo de la historia minera.|imagenes/riqueza-y-cielo/oro.jpg
Lapislázuli|💠|Piedra azul única de Chile.|imagenes/riqueza-y-cielo/lapislazuli.jpg
Chuquicamata|⛏️|Una de las mayores minas.|imagenes/riqueza-y-cielo/chuquicamata.jpg
Pirquineros|⛏️|Mineros artesanales.|imagenes/riqueza-y-cielo/pirquineros.jpg
Los 33|✊|Rescate mundial de 2010.|imagenes/riqueza-y-cielo/los-33.jpg
Vino chileno|🍷|Viñedos entre cordillera y mar.
Salmón|🐟|Cultivo del sur.|imagenes/encuadres/cultivo-salmon-ichuac.webp
Cerezas|🍒|Exportación de verano.|imagenes/riqueza-y-cielo/cerezas.jpg
Paltas|🥑|Verde oro de Petorca.|imagenes/riqueza-y-cielo/paltas.jpg
Uvas de exportación|🍇|Frutas hacia el mundo.|imagenes/riqueza-y-cielo/uvas-de-exportacion.jpg
Manzanas|🍎|Cosecha del Maule.|imagenes/riqueza-y-cielo/manzanas.jpg
Cielos del Norte|🌌|Los más limpios del planeta.|imagenes/riqueza-y-cielo/cielos-del-norte.jpg
Observatorio Paranal|🔭|Ojos gigantes sobre el desierto.|imagenes/riqueza-y-cielo/observatorio-paranal.jpg
ALMA|📡|Antenas que escuchan el cosmos.|imagenes/riqueza-y-cielo/alma.jpg
Eclipse Solar 2019|🌑|Oscuridad sobre La Higuera.|imagenes/riqueza-y-cielo/eclipse-solar-2019.jpg
Vía Láctea|🌌|Camino de estrellas.|imagenes/riqueza-y-cielo/via-lactea.jpg
Cruz del Sur|⭐|Guía de los navegantes.|imagenes/riqueza-y-cielo/cruz-del-sur.jpg
Antártica Chilena|🧊|Territorio de hielo.|imagenes/riqueza-y-cielo/antartica-chilena.jpg
Puerto de San Antonio|🚢|Puerta comercial del Pacífico.|imagenes/riqueza-y-cielo/puerto-de-san-antonio.jpg
Cerro Tololo|🔭|Telescopios en el Elqui.|imagenes/riqueza-y-cielo/cerro-tololo.jpg
Camanchaca|☁️|Neblina que da agua al desierto.|imagenes/riqueza-y-cielo/camanchaca.jpg`},
{n:'Récords y Curiosidades',sub:'Datos asombrosos',icon:'📏',hue:170,items:`
4.300 km de largo|📏|Una larga y angosta faja.|imagenes/records-y-curiosidades/4-300-km-de-largo.jpg
Terremoto de Valdivia|🌎|El mayor sismo registrado, 1960.|imagenes/records-y-curiosidades/terremoto-de-valdivia.jpg
Ruta 5|🛣️|Columna vertebral del país.|imagenes/records-y-curiosidades/ruta-5.jpg
Cinturón de Fuego|🔥|Volcanes y sismos en el Pacífico.|imagenes/encuadres/cinturon-pacifico.webp|contain
Cuatro estaciones|🍂|Todos los climas en un país.|imagenes/records-y-curiosidades/cuatro-estaciones.jpg
Cordillera de los Andes|🏔️|Muralla natural del este.|imagenes/records-y-curiosidades/cordillera-de-los-andes.jpg
Desierto sin lluvia|☔|Hay zonas sin lluvia por décadas.|imagenes/records-y-curiosidades/desierto-sin-lluvia.jpg
Estrecho de Magallanes|🧭|Paso mítico entre océanos.|imagenes/records-y-curiosidades/estrecho-de-magallanes.jpg
País tricontinental|🌏|América, Oceanía y Antártica.|imagenes/records-y-curiosidades/pais-tricontinental.jpg
Más de 2.000 volcanes|🌋|Una geografía inquieta.|imagenes/records-y-curiosidades/mas-de-2-000-volcanes.jpg
Cordillera de la Costa|⛰️|La otra montaña del país.|imagenes/records-y-curiosidades/cordillera-de-la-costa.jpg
Camino del Inca|🥾|Ruta ancestral en el norte.|imagenes/records-y-curiosidades/camino-del-inca.jpg
Hora de Chile|🕐|Cambios de hora de ida y vuelta.|imagenes/records-y-curiosidades/hora-de-chile.jpg
Mar de Chile|🌊|Más de 6.400 km de costa.|imagenes/records-y-curiosidades/mar-de-chile.jpg
Patagonia|🌲|Hielos, bosques y viento.|imagenes/encuadres/patagonia-cerro-castillo.webp
Chile en el mapa|🗺️|Un país que parece una cinta.|imagenes/records-y-curiosidades/chile-en-el-mapa.jpg`},
{n:'Tesoros de Chile',sub:'Gran Final · Doradas y Holo',icon:'👑',hue:45,special:true,items:`
Moái Dorado|🗿|Guardián eterno de Rapa Nui.|imagenes/tesoros-de-chile/moai-dorado.jpg
Cóndor Imperial|🦅|Señor de los Andes.|imagenes/tesoros-de-chile/condor-imperial.jpg
Torres del Paine Dorado|🏔️|Cumbres que tocan el cielo.|imagenes/tesoros-de-chile/torres-del-paine-dorado.jpg
Copihue de Oro|🌺|La flor nacional en su esplendor.|imagenes/tesoros-de-chile/copihue-de-oro.jpg
Cruz del Sur Estelar|✨|Brújula del hemisferio.|imagenes/tesoros-de-chile/cruz-del-sur-estelar.jpg
Caleuche Fantasma|🚢|Surca la niebla de Chiloé.|imagenes/tesoros-de-chile/caleuche-fantasma.jpg
Pincoya del Mar|🧜|Bendición de las costas.|imagenes/tesoros-de-chile/pincoya-del-mar.jpg
Araucaria Milenaria|🌲|Testigo de eras.|imagenes/tesoros-de-chile/araucaria-milenaria.jpg
Desierto Florido|🌸|La magia del Norte Chico.|imagenes/tesoros-de-chile/desierto-florido.jpg
Cueca Eterna|💃|El alma de Chile en un baile.|imagenes/tesoros-de-chile/cueca-eterna.jpg
Lautaro Inmortal|🏹|Estratega legendario.|imagenes/tesoros-de-chile/lautaro-inmortal.jpg
Violeta Parra Eterna|🎸|Gracias a la vida.|imagenes/tesoros-de-chile/violeta-parra-eterna.jpg
Mistral Eterna|🏅|Voz de América.|imagenes/tesoros-de-chile/mistral-eterna.jpg
Neruda Eterno|🖋️|Confieso que he vivido.|imagenes/tesoros-de-chile/neruda-eterno.jpg
Empanada Dorada|🥟|La reina de las fiestas.|imagenes/tesoros-de-chile/empanada-dorada.jpg
Aurora Austral|🌌|Luces del sur del mundo.|imagenes/tesoros-de-chile/aurora-austral.jpg
Patagonia Infinita|🌲|Viento, hielo y soledad.|imagenes/tesoros-de-chile/patagonia-infinita.jpg
Mapa de Chile|🗺️|De Arica a Magallanes.|imagenes/tesoros-de-chile/mapa-de-chile.jpg
La Estrella Solitaria|⭐|Símbolo de la bandera.|imagenes/tesoros-de-chile/la-estrella-solitaria.jpg
La Bandera|★|Blanco, azul y rojo.|imagenes/tesoros-de-chile/la-bandera.jpg
Escudo Nacional|🛡️|Huemul y cóndor custodian.|imagenes/tesoros-de-chile/escudo-nacional.jpg
Himno Nacional|🎼|Dulce Patria, recibe los votos.|imagenes/tesoros-de-chile/himno-nacional.jpg
Corazón de Chile|❤️|Lo que nos une.|imagenes/tesoros-de-chile/corazon-de-chile.jpg
Cordillera Eterna|🏔️|La muralla que nos protege.|imagenes/tesoros-de-chile/cordillera-eterna.jpg`}
];

// Créditos y arte de los motivos visibles de Mitos y Leyendas.
const MYTH_ART = {
  "Trauco": {
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiuBUKrQCOjo8PdYk9HOFNApZLMWXaDuzwsG0YcYJ4KuzsXpKwhLI3VrKmi3aBzxmmx0JKooQvHNaKEviSsHmpoltcRiDFrEnwt0Z_VGWVtvMRKF6-2Ii8h0nfd-TJyx4PNsmJtf3Gi3kzl/s640/El_Thrauko_por_Renzo_800.jpg",
    "source": "https://mitologiachilota.blogspot.com/2016/04/el-thrauco.html",
    "credit": "Renzo Soto",
    "caption": "Ilustración publicada en Mitología Chilota.",
    "fit": "contain"
  },
  "Caleuche": {
    "img": "https://www.memoriachilena.gob.cl/602/articles-68550_thumbnail.jpg",
    "source": "https://www.memoriachilena.gob.cl/602/w3-article-68550.html",
    "credit": "Omar Larraín Verdugo y Julio González Milla / Biblioteca Nacional de Chile",
    "caption": "Ilustración de la muestra Chiloé mundo fantástico (1995).",
    "fit": "contain"
  },
  "Invunche": {
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiWRssUwxqLAH8hXw9qpmKIrnXWDqcOGvw-d4XkiUDXBv2DHqJF7OinvyLTmGJXDqwir18STscmKgNn-cUk1TEI8-YDFxLvussbM_bPqyTASFM1vdVCPC18ynlfJ2HYhyphenhyphenjut4OoYlmqv0Dw/s640/El_Invunche_por_Renzo_800.jpg",
    "source": "https://mitologiachilota.blogspot.com/2016/04/el-invunche.html",
    "credit": "Renzo Soto",
    "caption": "El guardián de la cueva de los brujos."
  },
  "Basilisco": {
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi2ReAO5pgV-fEzKEoeMWO7NQrBir6-K_X_5oWnrEEVCs84r9R1XdDAZGE7MzHF1EpXnCDgrCYR3efL7ydOrvMkqvI0xGCy4X8jtEflAxi-2_0KZH0x7Wo3ek24kqdGdWEsnfgtgI5_eGkw/s640/basilisco_por_maldonado800.jpg",
    "source": "https://mitologiachilota.blogspot.com/2016/04/el-basilisco.html",
    "credit": "Lorena Maldonado",
    "caption": "Basilisco chilote, entre gallo y culebra.",
    "fit": "contain"
  },
  "La Llorona": {
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgPtI_MJKECzAvaEmAkb_5p93IQYIm2YEmlgNgOX7ksg-aBot2Hot7od6s-lQBcT4UMRCnTNJsE5sR9Eu3eUNszqpGIH6XNn21W3LbU71yzUkysQfJrcx3SGdwzFyuRxbXPu5zLdArikwMK/s640/lallorona_por_LilianMaldonado800.jpg",
    "source": "https://mitologiachilota.blogspot.com/2016/04/la-llorona.html",
    "credit": "Lilian Maldonado",
    "caption": "Ilustración del relato chilote."
  },
  "La Viuda": {
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgDGTbqs2jcnNhtQBsPPHkXN0LJOYxZ5Ex-BwD9MlY7WFO5L3GQY5fd8t_lkxMnqFVEzJK0HNez7S0PBveebv4tHwoSOM1IKAPuop525hUCMCUsKn3S8Mban3TKXx2lGlIyOrbuh40lueH_/s640/Viuda_por_Nat800.jpg",
    "source": "https://mitologiachilota.blogspot.com/2016/04/la-viuda.html",
    "credit": "Natilustra",
    "caption": "La figura de luto que aparece de noche en los caminos."
  },
  "El Cuco": {
    "img": "https://img-cache.oppcdn.com/fixed/28412/assets/2OuUOSxqYvdEyf2s.jpg",
    "source": "https://lorenzobonilla.com/artwork/1894560-El%20Cuco.html",
    "credit": "Lorenzo Angel Bonilla",
    "caption": "Interpretación del personaje sin forma fija del relato infantil.",
    "focus": "50% 40%"
  },
  "Chonchón": {
    "img": "https://mir-s3-cdn-cf.behance.net/project_modules/fs/afda6346957437.586bd59e33d60.jpg",
    "source": "https://www.behance.net/gallery/46957437/Chonchon/modules/280263717",
    "credit": "Emilio Toledo",
    "caption": "Una representación del tué-tué en vuelo.",
    "focus": "50% 42%"
  },
  "Millalobo": {
    "img": "imagenes/mitos-y-leyendas/millalobo-bettina-bae.webp",
    "source": "https://filosofiahumanidades.uahurtado.cl/wp-content/uploads/The-Flight-of-the-Bird_Proyecto-educacion-artistica2.pdf#page=41",
    "credit": "Bettina Bae / The Flight of the Bird, Universidad Alberto Hurtado",
    "caption": "El Millalobo, mitad hombre y mitad lobo marino, representado en la costa de Chiloé.",
    "focus": "50% 0%"
  },
  "Piuchén": {
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiUgxyiA_TVKOetOy9MoGMm32EPBdBKYQ1cIWMBDNwTnNkh7tZAs5O8Vgjlw3ayHHuLXkGwfA8ONYnXFqOPTV4WAXxrpJVbGvFouGJhyphenhyphenLwRLz5e26c9ecWY9LWMW_LZRjT_t8kvPqkOIUxh/s640/piuchen99_608x458.jpg",
    "source": "https://mitologiachilota.blogspot.com/2016/04/el-piuchen.html",
    "credit": "Renzo Soto",
    "caption": "Una versión ilustrada de la criatura nocturna."
  },
  "La Calchona": {
    "img": "https://aprendoenlinea.mineduc.gob.cl/sites/default/files/newtenberg/614/articles-25677_thumbnail.jpg",
    "source": "https://aprendoenlinea.mineduc.gob.cl/recursos/calchona",
    "credit": "Francesca Ratto / Aprendo en Línea",
    "caption": "La mujer-oveja, ilustrada para la adaptación de Mariana Acosta.",
    "focus": "50% 68%"
  },
  "Cuchivilu": {
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4TGL8UUGW0_4Dj6RBENa0-QNQoZDBT6VXrGCTupvekHqzLhojHLd8oObs7twK9mnet8ddC5dsWxmtx1SOn9UUTS-kIcgNa0RFnTvgVyhYW_0yZkVwtBQz_J9CJydyXBz5Klw__kbiQi6T/s640/EL_Cuchivilu_por_Renzo_800.jpg",
    "source": "https://mitologiachilota.blogspot.com/2016/04/el-cuchivilu.html",
    "credit": "Renzo Soto",
    "caption": "El cuerpo anfibio y la cabeza de cerdo distinguen a esta criatura chilota."
  },
  "Fiura": {
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj1fz6xJWOKfYwKc72rn8tB-m3SA_SMOnzIBgO-bvxrrekue7FiG_FBRCTne4YZ7WmqJx5HOb_-9YZt9KwPV3Lh4kWxR3ybu3a7QZWilfxWWN9q6TfaHk0jxKckL1wUJLrA11K5lLqoLqvX/s640/fiura_por_Karmax800.jpg",
    "source": "https://mitologiachilota.blogspot.com/2016/04/la-fiura.html",
    "credit": "Karmax",
    "caption": "Ilustración de la Fiura en el imaginario chilote."
  },
  "Cherufe": {
    "img": "https://img-cache.oppcdn.com/fixed/28412/assets/x2WF4kCgDxT2tnRC.jpg",
    "source": "https://lorenzobonilla.com/artwork/1894840-Cherufe%20-%20Oct%2027%2C%202010.html",
    "credit": "Lorenzo Angel Bonilla",
    "caption": "Interpretación del ser asociado al fuego volcánico."
  },
  "Nguruvilu": {
    "img": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Guevara%281908%29-Psicoloj%C3%ADa-p323-Fig42.4-Ng%C3%BAr%C3%BAvilu.png",
    "source": "https://commons.wikimedia.org/wiki/File:Guevara%281908%29-Psicoloj%C3%ADa-p323-Fig42.4-Ng%C3%BAr%C3%BAvilu.png",
    "credit": "Psicolojía del pueblo araucano, de Tomás Guevara (1908) / Wikimedia Commons",
    "caption": "Dibujo histórico del zorro-culebra, figura 42.4.",
    "fit": "contain"
  },
  "Pihuychén": {
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhHhOqk5UEkZdMv8kXhZICcdrzFHoluCFnm5OnVQFFyARcxXOSQjbPIpMuHmBAZxlCI883QIQybVxfRWG3om2P1XeQboMIwbXxptjTG8mudCK-_DG9OUl4hdMhehJXs90GLnlUQaaumpexu/s640/piuchen_web.jpg",
    "source": "https://renzosoto.blogspot.com/2012/09/mitologia-piuchen.html",
    "credit": "Renzo Soto",
    "caption": "Pihuychén es un nombre emparentado con Piuchén. Aquí, otra versión ilustrada por el mismo artista."
  },
  "Huecubu": {
    "img": "https://img.over-blog-kiwi.com/0/56/62/66/20190128/ob_de7b51_wekufe.jpg",
    "source": "https://peuplesautochtones.wordpress.com/2021/12/08/11795/",
    "credit": "Carolina Eade",
    "caption": "Interpretación artística del wekufe, no una forma única."
  },
  "Ñuke Mapu": {
    "img": "https://images.squarespace-cdn.com/content/v1/5276a231e4b02f841cc3ac0e/1570133681925-KEHTUDCO4HFVI66P01JZ/nuke-mapu.png?format=750w",
    "source": "https://www.marieladelapaz.com/gallery/nuke-mapu-mother-earth",
    "credit": "Mariela de la Paz",
    "caption": "Interpretación pictórica de la Madre Tierra."
  },
  "Pidén": {
    "source": "https://commons.wikimedia.org/wiki/File:Plumbeous_rail_(Pardirallus_sanguinolentus_landbecki)_Santiago.jpg",
    "credit": "Charles J. Sharp / Wikimedia Commons, CC BY-SA 4.0",
    "caption": "La imagen muestra al ave real, asociada a presagios en el folclore."
  },
  "Huallepén": {
    "img": "https://live.staticflickr.com/2147/2365710768_7e5afeb603_c.jpg",
    "source": "https://www.flickr.com/photos/bolsademareo/2365710768/",
    "credit": "Sebastián Campos",
    "caption": "Interpretación del animal híbrido de la tradición oral mapuche.",
    "fit": "contain"
  },
  "Anchimallén": {
    "img": "imagenes/mitos-y-leyendas/anchimallen-hualicho-mapu-1951.webp",
    "source": "https://www.bn.gob.ar/micrositios/admin_assets/issues/files/ddaef3e049692a9e9f857b8352cc892e.pdf#page=85",
    "credit": "Ilustración anónima de Hualicho Mapu (1951) / Biblioteca Nacional Mariano Moreno",
    "caption": "Una esfera luminosa entre los árboles en esta versión del relato."
  }
};
