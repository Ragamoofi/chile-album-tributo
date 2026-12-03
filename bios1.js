/* Fichas (biografía) de cada lámina. Formato por sección: Nombre|texto  — el orden no importa, se une por nombre dentro de la sección */
const BIOS_1=[
`Arica y Parinacota|Es la región más septentrional de Chile, en la frontera con Perú y Bolivia. Su capital, Arica, es famosa por su clima templado todo el año y por el Morro. Aquí vivió el pueblo chinchorro, que creó las momias artificiales más antiguas conocidas, de hace unos 7.000 años.
Tarapacá|Región del norte con pampa, oasis y costa. Aquí vivió el auge del salitre y en Iquique ocurrió el Combate Naval de 1879. Cada 16 de julio, el pueblo de La Tirana recibe a miles de bailarines en una de las mayores fiestas religiosas del país.
Antofagasta|Es una de las regiones más extensas del país y concentra gran parte de la producción de cobre. Su costa ofrece paisajes como La Portada y su interior guarda el desierto de Atacama, el más árido del mundo.
Atacama|Región de Copiapó, de minas de cobre, oro y hierro. Su desierto puede transformarse en el famoso desierto florido: tras lluvias inusuales, se cubre de flores. También tiene playas como Bahía Inglesa y cumbres nevadas como el Tres Cruces.
Coquimbo|Región de valles y cielos muy limpios, por eso aloja varios observatorios astronómicos. En el valle del Elqui se produce pisco y nació Gabriela Mistral. Sus ciudades principales, La Serena y Coquimbo, tienen playas, iglesias y un faro.
Valparaíso|Con su puerto y sus cerros coloridos, Valparaíso es Patrimonio de la Humanidad desde 2003. La región incluye Viña del Mar, Isla de Pascua y la Isla Robinson Crusoe. En la ciudad funciona el Congreso Nacional.
Metropolitana|Es el corazón político y económico del país y reúne a más de un tercio de la población. Santiago fue fundada por Pedro de Valdivia en 1541. Está rodeada por la cordillera de los Andes y la cordillera de la Costa.
O'Higgins|Lleva el nombre del Libertador Bernardo O'Higgins. Es tierra de huasos, rodeos y viñedos, como los del valle de Colchagua. Su capital, Rancagua, fue escenario de la batalla de 1814. En su costa está Pichilemu, la capital del surf chileno.
Maule|Región de vinos, campos y tradiciones campesinas. Talca es su capital y alrededor se ven viñedos, huertos de fruta y la reserva Altos de Lircay. Curicó y Linares son otras ciudades importantes del valle central.
Ñuble|Es la región más joven del país: nació en 2018 al separarse del Biobío. Chillán es su capital, y de esta zona fueron Bernardo O'Higgins y Violeta Parra. Es famosa por sus termas, la longaniza y la artesanía.
Biobío|Recibe su nombre del río Biobío, uno de los más importantes de Chile. Concepción es su capital y gran centro universitario e industrial. Históricamente fue la frontera entre el territorio mapuche y la corona española.
La Araucanía|Es el territorio histórico del pueblo mapuche, con volcanes, lagos y bosques de araucarias. Temuco es su capital. Aquí están el Parque Nacional Conguillío y Pucón, a los pies del volcán Villarrica.
Los Ríos|Es una de las regiones más jóvenes: nació en 2007, con capital en Valdivia. Su selva valdiviana, sus ríos navegables y su tradición cervecera la hacen única. Valdivia fue muy golpeada por el terremoto de 1960.
Los Lagos|Región de lagos, volcanes y fiordos con capital en Puerto Montt. Incluye Chiloé, con sus iglesias de madera Patrimonio de la Humanidad, y el Parque Pumalín. Es uno de los principales centros del cultivo de salmón.
Aysén|Región patagónica con capital en Coyhaique, de muy baja densidad de población. La recorre la Carretera Austral y guarda glaciares, fiordos, bosques y el lago General Carrera. Es de las más extensas y menos habitadas.
Magallanes|La región más austral y una de las más extensas de Chile, con capital en Punta Arenas. Incluye Torres del Paine, el estrecho de Magallanes y Tierra del Fuego. Su clima es frío y ventoso y su paisaje de hielos y estepa es único.`,
`Torres del Paine|Parque Nacional de la Patagonia, declarado Reserva de la Biosfera por la UNESCO. Sus torres de granito, lagos y glaciares atraen a visitantes de todo el mundo. En él viven guanacos, pumas y cóndores.
Desierto de Atacama|Se considera el desierto no polar más árido del planeta; en algunas zonas casi no llueve. Pese a ello guarda salares, géiseres y oasis, y sus cielos limpios lo convierten en un centro mundial de la astronomía.
Valle de la Luna|Cerca de San Pedro de Atacama, parece un paisaje lunar por sus formaciones de sal, arena y roca. Al atardecer, la Cordillera de la Sal se tiñe de rojo y naranja.
Géiseres del Tatio|Es uno de los campos geotermales más altos del mundo, a unos 4.300 metros. Al amanecer decenas de columnas de vapor brotan del suelo, cuando el aire está muy frío.
Salar de Atacama|Es el mayor salar de Chile y una de las principales reservas de litio del planeta. En sus lagunas viven flamencos y lo rodean volcanes y cordillera.
Rapa Nui|La Isla de Pascua, a unos 3.700 km del continente, es famosa por sus casi 900 moáis, esculturas de piedra del pueblo rapanui. Fue declarada Patrimonio de la Humanidad en 1995 y pertenece a Chile desde 1888.
Lago Llanquihue|Es el lago más grande que está completamente en territorio chileno, a los pies de los volcanes Osorno y Calbuco. En sus orillas están Puerto Varas y Frutillar, con herencia de colonos alemanes.
Glaciar Grey|Forma parte del Campo de Hielo Patagónico Sur y desemboca en el lago Grey, en Torres del Paine. De su frente se desprenden icebergs azulados que se pueden ver navegando.
Carretera Austral|La Ruta 7 recorre unos 1.240 km por la Patagonia, hasta Villa O'Higgins. Se empezó a construir en 1976 y atraviesa fiordos, glaciares y bosques en uno de los paisajes más remotos del país.
Capillas de Mármol|Cuevas y formaciones de mármol pulidas por el agua del lago General Carrera, cerca de Puerto Río Tranquilo. Sus tonos turquesa y azul cambian según el nivel del lago y la luz.
Valle del Elqui|Está en la región de Coquimbo y es famoso por su pisco, sus viñedos y sus cielos claros. En Vicuña, dentro del valle, nació Gabriela Mistral. Hay varios observatorios astronómicos.
Cajón del Maipo|Valle cordillerano a unos 50 km de Santiago, con ríos, termas y volcanes como el San José. Es muy visitado para el trekking, el rafting y los paseos de fin de semana.
Parque Pumalín|Creado por el filántropo Douglas Tompkins para proteger la selva valdiviana de la Patagonia norte. Hoy es parque nacional y guarda alerces milenarios, fiordos y volcanes.
Laguna San Rafael|Parque Nacional de Aysén famoso por el glaciar San Rafael, que desemboca en una laguna salpicada de icebergs. Se llega navegando por fiordos y canales.
Isla Robinson Crusoe|Pertenece al archipiélago Juan Fernández. Allí vivió unos cuatro años (1704-1709) el marinero escocés Alexander Selkirk, que inspiró la novela de Daniel Defoe. La isla recibió su nombre actual en 1966.
Cueva del Milodón|Cerca de Puerto Natales, fue hogar de milodones, grandes mamíferos perezosos extintos hace unos 10.000 años. Allí se encontraron restos de piel y huesos, y hoy es un monumento natural.
Lago Chungará|Ubicado a más de 4.500 metros en el Parque Nacional Lauca, refleja el volcán Parinacota. Es uno de los lagos más altos del mundo y refugio de aves como flamencos y gaviotas andinas.
Salar de Surire|Monumento natural en el altiplano de Arica y Parinacota, a más de 4.200 metros. Es refugio de flamencos andinos, chilenos y de James, y de vicuñas.
Parque Lauca|Parque Nacional y Reserva de la Biosfera en el altiplano de Arica y Parinacota. Tiene volcanes nevados, bofedales, vicuñas, llamas y el pueblo de Parinacota, con su iglesia colonial.
Cabo de Hornos|Es el extremo sur del continente americano, en la isla Hornos. Su nombre viene de la ciudad holandesa de Hoorn y fue una ruta temida por sus vientos y olas. Es Reserva de la Biosfera.
Isla Magdalena|Está en el estrecho de Magallanes, frente a Punta Arenas. Alberga el Monumento Natural Los Pingüinos, con una gran colonia de pingüinos de Magallanes que llegan en primavera.
Valle de la Muerte|Cerca de San Pedro de Atacama, tiene dunas y formaciones rocosas de colores. Cuenta una historia que su nombre nació de una confusión con "Valle de Marte". Hoy se practica sandboard.
Fiordos Patagónicos|La costa sur de Chile está recortada por fiordos, islas y canales formados por glaciares. Es una de las costas más extensas y menos exploradas del mundo. Allí navegan barcos hacia glaciares y ballenas.
Punta de Lobos|Playa de Pichilemu famosa por una de las olas izquierdas más grandes del mundo. Allí se realizan campeonatos de surf de olas grandes y fue declarada Reserva Mundial del Surf.`,
`Ascensores de Valparaíso|Desde 1883 los ascensores, o funiculares, suben los cerros del puerto. Son parte del Patrimonio de la Humanidad de la ciudad. Varios aún funcionan, como el Artillería, el Concepción y el Reina Victoria.
La Moneda|Sede del Presidente de la República en Santiago. Fue construida como casa de moneda en el siglo XVIII por el arquitecto Joaquín Toesca y es sede del gobierno desde 1846.
Plaza de Armas|Cada ciudad fundada por los españoles tuvo una plaza de armas en su centro. La de Santiago es el punto de partida de la ciudad, con la Catedral y el Correo Central.
Mercado Central|Inaugurado en 1872, este edificio de hierro en Santiago reúne pescaderías y restoranes de mariscos. Es Monumento Nacional y uno de los lugares gastronómicos más visitados.
Cerro San Cristóbal|Es el mayor cerro urbano de Santiago, con unos 880 metros de altura. En su cima hay un santuario con una gran estatua de la Virgen María; se sube en funicular, teleférico o caminando.
Cerro Santa Lucía|Cerro en el centro de Santiago donde Pedro de Valdivia fundó la ciudad en 1541. Es un parque con escaleras, fuentes y castillos, transformado en paseo por Benjamín Vicuña Mackenna en 1872.
Reloj de Flores|Fue inaugurado en 1962, con maquinaria suiza, en Viña del Mar. Su carátula se renueva con flores de la estación y es una de las postales más famosas de la ciudad jardín.
Palafitos de Castro|Casas de madera sobre pilotes en la costa de Chiloé, típicas del siglo XIX. Son un símbolo de Castro y hoy hay hostales y restaurantes, frente al fiordo.
Puerto Varas|Fundada en 1854 por colonos alemanes junto al lago Llanquihue y conocida como la ciudad de las rosas. Mira al volcán Osorno y es base de excursiones hacia lagos y volcanes.
Pucón|Ciudad turística a orillas del lago Villarrica, al pie del volcán del mismo nombre. Es capital del turismo aventura: se practica rafting, trekking, ascenso al volcán y se visitan termas naturales.
Iquique|Ciudad del norte chileno, en la costa del Pacífico. Fue puerto salitrero y escenario del Combate Naval del 21 de mayo de 1879. Hoy es famosa por sus playas, el parapente y la Zofri, una de las zonas francas más importantes de Sudamérica.
San Pedro de Atacama|Oasis de calles de adobe en pleno desierto, desde donde se visitan el Valle de la Luna, los géiseres y el salar. Es un centro de la cultura lickanantay (atacameña) y de la astronomía.
Punta Arenas|Ciudad austral fundada en 1848 a orillas del estrecho de Magallanes. Fue un puerto clave antes del canal de Panamá y hoy es puerta de entrada a la Patagonia y la Antártica.
La Serena|Fundada en 1544 por Juan Bohón, es la segunda ciudad más antigua de Chile. Es famosa por su faro, su arquitectura colonial y por ser la capital regional de Coquimbo.
Cruz del Tercer Milenio|Monumento de unos 83 metros de altura en Coquimbo, inaugurado en el año 2000. Es una de las cruces más altas de América y tiene un mirador hacia la bahía.
Valdivia|Fundada en 1552 por Pedro de Valdivia, es una ciudad de ríos, universidad y cerveza. Sus lobos marinos descansan junto al mercado fluvial. Fue muy dañada por el terremoto de 1960.
Temuco|Capital de La Araucanía y centro cultural mapuche. Fue fundada en 1881 como fuerte militar. Su mercado y sus ferias muestran la gastronomía, la artesanía y la vida del campo.
Concepción|Capital del Biobío y centro universitario del sur. Fue fundada por Pedro de Valdivia en 1550 y refundada varias veces tras terremotos. Su universidad, creada en 1919, es una de las más importantes del país.
Arica|Llamada la ciudad de la eterna primavera, por su clima templado todo el año. Tiene el Morro, cerro histórico donde se libró una batalla en 1880, y es centro de la cultura chinchorro.
La Portada|Arco natural de roca en el mar de Antofagasta, formado por la erosión. Es Monumento Natural y símbolo de la ciudad.
Humberstone|Antigua oficina salitrera en el desierto de Tarapacá, fundada en 1872 y activa hasta 1960. Hoy es sitio del Patrimonio Mundial y conserva viviendas, teatro y una piscina de hierro.
Hanga Roa|Es el único pueblo de Rapa Nui y capital de la isla. Allí viven la mayoría de los rapanui, con su lengua, su música y su artesanía. Desde allí se visitan los sitios con moáis.
Barrio Bellavista|Barrio bohemio de Santiago, junto al cerro San Cristóbal, lleno de murales, teatros y cafés. Allí está La Chascona, la casa de Pablo Neruda, y se vive mucha vida nocturna.
Feria Libre|Mercado popular al aire libre, presente en casi todos los barrios. Los feriantes ofrecen frutas, verduras y pescado con pregones y ofertas. Es parte de la vida cotidiana y de la tradición de comprar fresco.`,
`Volcán Osorno|Volcán de cono casi perfecto de 2.652 metros en la región de Los Lagos. Su cumbre nevada se refleja en el lago Llanquihue. Es un volcán activo; su última erupción fue en 1869.
Volcán Villarrica|Volcán de 2.847 metros junto a Pucón, con un cráter de lava activa. Es uno de los volcanes más activos de Sudamérica y se puede subir con guía.
Volcán Llaima|Volcán de 3.125 metros en La Araucanía, uno de los más activos de Chile. Está dentro del Parque Nacional Conguillío y ha tenido erupciones frecuentes, como la de 2008.
Ojos del Salado|Con 6.893 metros en la frontera con Argentina, es el volcán más alto del mundo y la segunda cima de América. Cerca de su cumbre hay un lago de cráter a unos 6.400 metros.
Volcán Parinacota|Volcán de 6.348 metros que forma con el Pomerape los "Payachatas" o gemelos. Está en el Parque Lauca y su cono simétrico se refleja en el lago Chungará.
Volcán Licancabur|Volcán de unos 5.900 metros cerca de San Pedro de Atacama, en la frontera con Bolivia. En su cima hay un pequeño lago de cráter y vestigios de ceremonias antiguas.
Volcán Calbuco|Volcán de más de 2.000 metros cerca de Puerto Montt. Su erupción de abril de 2015 fue sorpresiva y lanzó una columna de ceniza de varios kilómetros.
Río Biobío|Nace en Argentina y desemboca en el Pacífico cerca de Concepción. Mide unos 380 km; fue la frontera histórica con los mapuche y hoy se usa para riego, energía y deportes de aventura.
Río Loa|Con unos 440 kilómetros, es el río más largo de Chile. Cruza el desierto de Atacama y su valle da vida a pueblos y oasis como Chiu-Chiu y Calama.
Río Baker|Es el río más caudaloso del país. Nace en el lago Bertrand, junto al lago General Carrera, y sus aguas azul turquesa fluyen por la Patagonia hasta el fiordo Baker.
Río Maipo|Nace en las faldas del volcán Maipo y abastece de agua a Santiago y a los campos del valle central. Recorre unos 250 km hasta el Pacífico.
Lago General Carrera|Es el mayor lago de Chile, con unos 1.850 km², compartido con Argentina, donde se llama Buenos Aires. Es famoso por sus aguas turquesa y las Capillas de Mármol.
Lago Villarrica|Lago de origen glacial junto a Pucón y al pie del volcán del mismo nombre. Es famoso por sus playas de arena volcánica y por los deportes náuticos de verano.
Lago Todos los Santos|Lago de aguas verde esmeralda rodeado de bosque y volcanes. Se une con Petrohué por el río y es parte del clásico cruce entre Puerto Varas y Bariloche.
Laguna Verde|Laguna del altiplano de Atacama, a más de 4.000 metros, cerca del Ojos del Salado. Su color verde esmeralda cambia con el viento y los minerales.
Lago Grey|Lago del Parque Torres del Paine alimentado por el glaciar Grey, del que se desprenden icebergs. Su color turquesa se debe al sedimento fino de los glaciares.`,
`Guanaco|Camélido silvestre de la cordillera y la Patagonia, ancestro de la llama. Vive en manadas lideradas por un macho y soporta el frío y la altura. Es símbolo del paisaje patagónico.
Vicuña|El camélido más pequeño de los Andes, con una lana finísima y muy apreciada. Vive en el altiplano del norte. Estuvo en peligro de extinción y hoy se recuperó gracias a su protección.
Llama|Animal doméstico de los Andes, criado por los pueblos aymara y quechua para carga, lana y carne. En Chile abunda en el altiplano del norte y se adorna con aretes de colores en las fiestas.
Alpaca|Camélido criado por su lana suave, que se da en muchos colores naturales. Es doméstico y vive en el altiplano; su fibra es muy valorada en tejidos finos.
Huemul|Ciervo andino de la Patagonia que aparece en el escudo nacional. Es muy escaso y está en peligro de extinción; fue declarado monumento natural.
Pudú|Es el ciervo más pequeño del mundo, de unos 40 cm de alto. Habita los bosques húmedos del sur, y es tímido y difícil de ver.
Puma|El mayor felino de Chile, ágil cazador de guanacos, liebres y ciervos. Vive desde el norte hasta la Patagonia y es una especie protegida, símbolo de poder y sigilo.
Zorro culpeo|El mayor zorro de Chile, con pelaje rojizo y cola larga. Habita desde la cordillera hasta la Patagonia, se alimenta de roedores y frutas y es muy astuto.
Chinchilla|Roedor de pelaje muy denso y suave, que vive en los cerros de Coquimbo y Atacama. Fue cazado casi hasta extinguirlo y hoy está protegido en la Reserva Nacional Las Chinchillas.
Degú|Pequeño roedor social del matorral central, de cola con mechón. Vive en grupos, cava madrigueras y se comunica con sonidos agudos. Es típico de Chile.
Monito del Monte|Pequeño marsupial del bosque templado del sur, más emparentado con los marsupiales de Australia que con los de América. Hiberna en invierno y es considerado un "fósil viviente".
Coipo|Roedor acuático grande, de pelaje castaño y dientes anaranjados. Vive en ríos y humedales y construye madrigueras en las orillas.
Gato colocolo|Felino pequeño, difícil de ver, de pelaje manchado. Habita matorrales y pajonales de Chile central y es poco estudiado.
Güiña|Es el gato salvaje más pequeño de América, de unos 2 kg. Vive en los bosques del sur de Chile y es excelente trepadora; la amenaza la pérdida de bosques.
Chingue|Mamífero de la familia de los zorrillos, que se defiende con un líquido de olor intenso. Es nocturno y se alimenta de insectos. Habita gran parte de Chile.
Quique|Mustélido pequeño y ágil, de cuerpo alargado, que se parece a una comadreja. Caza roedores y aves y vive cerca de los ríos.
Murciélago orejudo|Murciélago de grandes orejas que vive en cuevas y árboles de Chile. Se alimenta de insectos, ayuda a controlar plagas y sale de noche a cazar.
Vizcacha|Roedor andino de cola larga, parecido a un conejo, que vive entre las rocas. Toma sol al amanecer y se alimenta de pastos de altura, en grupos.
Tuco-tuco|Roedor que vive en galerías subterráneas y emite un "tuc-tuc" bajo tierra, de donde viene su nombre. Habita dunas y pastizales.
Chungungo|Nutria marina de la costa del Pacífico, también llamada gato marino. Vive en roqueríos y caza peces y mariscos; está en peligro de extinción.
Lobo marino|El lobo marino común forma colonias ruidosas en las caletas y roqueríos de la costa chilena. Los machos son más grandes y pelean por territorio.
Delfín chileno|Delfín pequeño y tímido, de menos de 2 metros, que solo vive en las costas de Chile. Es difícil de ver porque no se acerca a los barcos.
Ballena azul|Es el animal más grande que ha existido, con hasta 30 metros de largo. En el golfo Corcovado, frente a Chiloé, se alimenta una población de ballenas azules. Está protegida.
Elefante marino|Mamífero marino de gran tamaño, con una trompa en los machos. Vive en la Patagonia austral y puede pesar varias toneladas; descansa en la costa tras largas inmersiones.`,
`Cóndor andino|Ave de unos 3 metros de envergadura, una de las voladoras más grandes del mundo. Es símbolo nacional, aparece en el escudo y planea sobre la cordillera buscando carroña. Puede vivir más de 50 años.
Pingüino de Humboldt|Habita las costas del norte y centro de Chile y Perú. Anida en cuevas y es vulnerable. Su nombre rinde homenaje al naturalista Alexander von Humboldt.
Pingüino rey|Segundo pingüino más grande, de plumaje naranja en el cuello. Una colonia vive en Tierra del Fuego, en Bahía Inútil. Pone un solo huevo que ambos padres incuban.
Flamenco chileno|Ave rosada de patas largas que vive en salares y lagunas, en el norte y el sur. Su color viene de su alimento: algas y crustáceos. Anida en grandes colonias.
Picaflor de Arica|Una de las aves más pequeñas de Chile, en peligro crítico. Habita valles de Arica y Tarapacá y mide unos 9 cm.
Loica|Ave de pecho rojo intenso, símbolo del campo chileno. Canta desde las ramas y vive en praderas del centro y sur.
Chincol|Pájaro pequeño y común en jardines, de cresta gris. Su canto alegre lo hace muy conocido; se alimenta de semillas y vive casi en todo el país.
Tiuque|Ave rapaz de cabeza oscura que se alimenta de carroña, insectos y pequeños animales. Es muy curioso y se acerca a las personas en el campo.
Queltehue|Ave ruidosa de vuelo llamativo que vive en los potreros. Cuando alguien se acerca a su nido, grita y se lanza en picada, por eso se le llama el vigilante del campo.
Cisne de cuello negro|Ave acuática de cuello negro y cuerpo blanco, que habita humedales como el Santuario del Río Cruces en Valdivia, donde su población sufrió un desastre ambiental en 2004.
Jote|Ave carroñera grande, de cabeza roja o negra. Ayuda a limpiar la naturaleza al comer animales muertos y planea en lo alto buscando alimento. Hay jote de cabeza negra y de cabeza colorada.
Carpintero negro|Ave de plumaje negro y cabeza roja en los machos. Vive en los bosques del sur y su golpeteo al buscar insectos en los troncos se oye de lejos.
Peuco|Ave rapaz de tamaño mediano que caza aves y reptiles en el matorral y los bosques. Es veloz y escondido, y emite un chillido fuerte.
Suri|Ñandú cordillerano, una de las aves más grandes de la zona. Vive en la puna y camina grandes distancias; es corredor veloz y no vuela.
Tricahue|Loro de plumaje verde que anida en barrancos de roca de Chile central. Está en peligro por la caza y la pérdida de hábitat; viven en colonias.
Albatros|Ave marina de gran envergadura, que planea sobre el océano austral. Pasa gran parte de su vida en el mar y anida en islas del extremo sur de Chile.
Chuncho|Búho pequeño y nocturno que vive en bosques y matorrales. Su canto sonoro lo convirtió en protagonista de muchas leyendas rurales.
Pelícano|Ave marina de gran pico, común en caletas y puertos. Pesca anchovetas y sardinas y se ve en las costas de Valparaíso, Antofagasta y el norte.
Pato jergón|Ave acuática muy común en lagunas, esteros y humedales. Hay jergón grande y chico, y su plumaje pardo y verdoso lo camufla.
Cernícalo|Pequeño halcón de cuerpo rojizo que flota en el aire con aleteo rápido para detectar presas. Vive en campos y ciudades y ayuda a controlar roedores.`,
`Ranita de Darwin|Anfibio pequeño de los bosques del sur de Chile y Argentina. El macho guarda los huevos y las crías en su saco vocal hasta que se transforman. Fue descubierta por Charles Darwin en 1834.
Iguana chilena|Gran lagarto de los cerros de Chile central, que se alimenta de insectos y pequeños animales. Es de colores oscuros con manchas y vive en matorrales rocosos.
Tarántula pollito|Araña de pelo largo que vive en matorrales del centro. Es poco peligrosa, tímida y se confunde con tarántulas de otros países. Se le llama "pollito" por su tamaño.
Piure|Animal marino de aspecto rojo y rocoso, que vive en las costas del sur. Es un tunicado y se come crudo o cocido; su sabor es fuerte y característico.
Erizo|Animal marino cubierto de espinas. En Chile se extrae el erizo rojo por sus gónadas anaranjadas, muy apreciadas en la gastronomía.
Loco|Molusco marino de concha grande, de Chile y Perú. Es muy valorado en la cocina, pero su extracción está regulada por vedas.
Congrio dorado|Pez de carne blanca y sabrosa, que vive en profundidad. Es la base del caldillo de congrio y los pescadores de Chiloé lo capturan con espineles.
Merluza austral|Pez típico de la Patagonia, de carne blanca y firme. Se pesca en los canales del sur y se consume fresca o congelada.
Centolla|Cangrejo gigante del extremo sur, de patas largas. Se pesca en Magallanes y Tierra del Fuego; su carne es una de las más finas y su captura está regulada.
Jaiba|Crustáceo que vive en las costas. Hay varias especies, como la jaiba mora y la reina; se consumen en pasteles, ensaladas y rellenas.
Pulpo|Molusco de ocho brazos que vive en la costa, muy inteligente. El pulpo del sur se pesca en Chiloé y Magallanes.
Macha|Molusco bivalvo de playa, de concha alargada. Es una delicia chilena, sobre todo a la parmesana, y habita arenas de bahías y costas.
Albacora|Nombre que se da en Chile al pez espada. Es de carne firme, se pesca en el Pacífico norte y central y es muy apreciada.
Salmón|No es nativo de Chile: llegó en el siglo XX y hoy el país es uno de los mayores productores del mundo. Se cría en jaulas en los fiordos del sur.
Langosta de Juan Fernández|Crustáceo del archipiélago Juan Fernández, de gran valor. Se pesca con trampas durante una temporada regulada y es un símbolo de la isla.
Pejerrey|Pez plateado y delgado de la costa chilena y de algunos lagos. Es muy común en la gastronomía popular, frito o en ceviche.`,
`Araucaria|Árbol milenario de la Araucanía, también llamado pehuén. Es monumento natural, puede vivir más de 1.000 años y sus piñones alimentaron al pueblo pehuenche. Es símbolo del sur de Chile.
Copihue|Flor nacional de Chile, de campanas rojas o blancas, que crece como enredadera en los bosques del sur. Se declaró flor nacional en 1977.
Alerce|Conífera gigante y milenaria del sur, que puede superar los 3.000 años. Su madera es muy valiosa, por lo que hoy está protegida. Es uno de los árboles más longevos del mundo.
Palma chilena|Es la palma más austral del mundo y habita el centro del país. Produce miel de palma y pequeños cocos, y se ha explotado tanto que está en peligro.
Quillay|Árbol nativo de Chile central, de hojas perennes. Su corteza contiene saponinas que producen espuma y se ha usado en jabones y medicinas.
Peumo|Árbol nativo del bosque esclerófilo, de frutos rojos comestibles y sombra amplia. Su madera y sus hojas se han usado en medicina popular.
Boldo|Árbol nativo cuyas hojas se usan en infusiones digestivas. Es símbolo de la medicina natural chilena y se toma como té desde hace siglos.
Canelo|Árbol sagrado para el pueblo mapuche, símbolo de paz. Sus ramas se usan en ceremonias, como la rogativa. Tiene una corteza aromática.
Lenga|Árbol de los bosques patagónicos que se vuelve rojo en otoño. Es resistente al frío y su madera es muy utilizada.
Ñire|Árbol bajo de la Patagonia que forma bosques achaparrados y se tiñe de rojo y amarillo en otoño. Resiste el frío y el viento.
Coigüe|Árbol de hojas perennes del sur de Chile, de gran tamaño. Su madera se usa en carpintería y forma gran parte del bosque valdiviano.
Roble|Árbol nativo de madera noble, común en el sur y centro de Chile. Su madera, muy dura, se usa en construcción y muebles.
Maqui|Arbusto cuyos frutos negros-morados son ricos en antioxidantes y fueron usados por los mapuche en bebidas y medicinas. Hoy se vende como superalimento en el mundo.
Murta|Arbusto de frutos rojos pequeños y aromáticos, con los que se hace mermelada y licores. La murtilla es característica del sur y de Chiloé.
Calafate|Arbusto espinoso de la Patagonia con bayas moradas. Cuenta una leyenda que quien prueba sus frutos vuelve a la Patagonia. Se usa para mermeladas y licores.
Rosa mosqueta|Arbusto de rosas silvestres que crece en el sur de Chile. De su fruto se extrae un aceite y se prepara un té rico en vitamina C.
Cardón|Cactus columnar de hasta 8 metros, que crece en el desierto del norte de Chile. Sus frutos son comestibles y su madera se usó en construcciones del desierto.
Llareta|Planta de forma de cojín del altiplano, de lento crecimiento y muy duradera: algunas viven miles de años. Se ve como una roca verde y fue usada como combustible.
Flor del desierto|Nombre de un grupo de flores que brotan en el desierto de Atacama tras lluvias excepcionales, como la pata de guanaco. El fenómeno ocurre cada pocos años y atrae a turistas.
Quisco|Cactus columnar de Chile central, de flores blancas. Su fruto es comestible y es símbolo del paisaje seco. Sirve de refugio para aves.
Espino|Árbol típico del valle central, de espinas y flores amarillas aromáticas. Sirve de leña y carbón y es parte del paisaje del campo chileno.
Avellano chileno|Árbol del sur cuyas semillas, las avellanas, son comestibles. Tiene flores blancas y su madera se usa en muebles.
Nalca|Planta de hojas gigantes, de hasta 2 metros, del sur de Chile. Sus tallos se comen pelados y crudos, y sus hojas se usan en el curanto.
Michay|Arbusto de flores amarillas y bayas moradas que crece en el sur de Chile. Se usa en jardines y atrae abejas y aves.
Chilco|Arbusto de flores colgantes, rojas y moradas, que se ve en cercos y bordes de camino del sur. Atrae picaflores y pertenece al género Fuchsia.
Litre|Árbol del centro de Chile cuya savia produce una fuerte alergia en la piel, similar a la hiedra venenosa. Se dice que su sombra es peligrosa.
Piñón|Fruto de la araucaria, rico en almidón, de gran valor para el pueblo pehuenche. Se come cocido o molido y se recolecta en otoño.
Papa chilota|Variedad de papa nativa de Chiloé, de colores y formas variados. Chiloé conserva cientos de variedades, y se cree que muchas papas del mundo tienen allí su origen.`
];
