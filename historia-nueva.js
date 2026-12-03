/* Historia de Chile: 66 láminas, 11 páginas. */
const HISTORY_SECTIONS=[
  {
    "n": "Presidentes del siglo XIX",
    "sub": "La construcción de la República",
    "icon": "🏛️",
    "hue": 35,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "g6",
        "count": 6,
        "title": "Presidentes del siglo XIX"
      }
    ],
    "items": [
      {
        "name": "Ramón Freire",
        "bio": "Dirigió Chile entre 1823 y 1826 y volvió brevemente al poder en 1827. Durante su primer gobierno se abolió definitivamente la esclavitud y Chiloé se incorporó a la República.",
        "blurb": "Director supremo de la república temprana",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-92159.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Retrato_%28Recortada%29_del_General_Coronel_Don_Ram%C3%B3n_Freire.jpg/960px-Retrato_%28Recortada%29_del_General_Coronel_Don_Ram%C3%B3n_Freire.jpg",
        "credit": "Retrato (Recortada) del General Coronel Don Ramón Freire.jpg · José Gil de Castro · Dominio público · https://commons.wikimedia.org/wiki/File:Retrato_(Recortada)_del_General_Coronel_Don_Ram%C3%B3n_Freire.jpg",
        "caption": "Retrato histórico pintado de Ramón Freire.",
        "rarity": "epic",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "50% 0%"
      },
      {
        "name": "José Joaquín Prieto",
        "bio": "Presidió Chile entre 1831 y 1841, tras la guerra civil de 1829–1830. Durante su mandato se promulgó la Constitución de 1833.",
        "blurb": "El comienzo de la República Conservadora",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-661.html",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Joaqu%C3%ADn_Prieto_Vial.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "credit": "Joaquín Prieto Vial.jpg · Atribuido a Manuel Palacios · Dominio público · https://commons.wikimedia.org/wiki/File:Joaqu%C3%ADn_Prieto_Vial.jpg",
        "caption": "Retrato histórico de José Joaquín Prieto Vial.",
        "rarity": "common",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "50% 0%"
      },
      {
        "name": "Manuel Montt",
        "bio": "Gobernó entre 1851 y 1861. En su presidencia se promulgó el Código Civil, redactado por Andrés Bello, y se promulgó la Ley General de Instrucción Primaria de 1860.",
        "blurb": "Un decenio de cambios institucionales",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-96176.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Manuel_Montt_presidente-2.jpg/960px-Manuel_Montt_presidente-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "credit": "Manuel Montt presidente-2.jpg · Alexandro Capalti; versión de Rec79 · Dominio público · https://commons.wikimedia.org/wiki/File:Manuel_Montt_presidente-2.jpg",
        "caption": "Retrato histórico de Manuel Montt Torres.",
        "rarity": "epic",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "52% 0%"
      },
      {
        "name": "José Joaquín Pérez",
        "bio": "Fue presidente entre 1861 y 1871, al comienzo de la República Liberal. Durante su segundo mandato se prohibió la reelección presidencial inmediata.",
        "blurb": "La transición a la República Liberal",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3478.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/JJPEREZ.png/960px-JJPEREZ.png",
        "credit": "JJPEREZ.png · Autor no identificado · Dominio público · https://commons.wikimedia.org/wiki/File:JJPEREZ.png",
        "caption": "Retrato histórico de José Joaquín Pérez Mascayano.",
        "rarity": "common",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "55% 0%"
      },
      {
        "name": "José Manuel Balmaceda",
        "bio": "Fue presidente entre 1886 y 1891. Impulsó obras públicas y educación; el conflicto entre su gobierno y el Congreso desembocó en la guerra civil de 1891.",
        "blurb": "Obras públicas y quiebre institucional",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-662.html",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Balmaceda_-_BCN.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "credit": "Balmaceda - BCN.jpg · Pintor no identificado · CC BY 3.0 cl · https://commons.wikimedia.org/wiki/File:Balmaceda_-_BCN.jpg",
        "caption": "Retrato histórico de José Manuel Balmaceda.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "44% 0%"
      },
      {
        "name": "Jorge Montt",
        "bio": "Fue marino y presidió Chile entre 1891 y 1896. Su mandato abrió el período conocido como República Parlamentaria, en que el Congreso ganó influencia sobre los gabinetes.",
        "blurb": "El gobierno posterior a 1891",
        "source": "https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Jorge_Montt_%C3%81lvarez",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Jorge_Montt_%C3%81lvarez.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "credit": "Jorge Montt Álvarez.jpg · Archivo Fotográfico del Museo Histórico Nacional · Dominio público · https://commons.wikimedia.org/wiki/File:Jorge_Montt_%C3%81lvarez.jpg",
        "caption": "Retrato histórico de Jorge Montt Álvarez.",
        "rarity": "common",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "50% 9%"
      }
    ]
  },
  {
    "n": "Presidentes del siglo XX",
    "sub": "La República de masas",
    "icon": "🏛️",
    "hue": 31,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "g6",
        "count": 6,
        "title": "Presidentes del siglo XX"
      }
    ],
    "items": [
      {
        "name": "Arturo Alessandri Palma",
        "bio": "Conocido como el León de Tarapacá, gobernó en 1920–1925 y 1932–1938. Su primer gobierno impulsó la Constitución de 1925, que reforzó el régimen presidencial y separó la Iglesia del Estado.",
        "blurb": "Dos presidencias en tiempos de cambio",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3307.html",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Alessandri_Ulk_%281932%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "credit": "Alessandri Ulk (1932).jpg · Autor no identificado · Dominio público · https://commons.wikimedia.org/wiki/File:Alessandri_Ulk_(1932).jpg",
        "caption": "Retrato de Arturo Alessandri Palma en 1932.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "43% 0%"
      },
      {
        "name": "Carlos Ibáñez del Campo",
        "bio": "Ejerció la presidencia en 1927–1931 y 1952–1958. En 1927 se unificaron fuerzas policiales para crear Carabineros; en su segundo gobierno se instauró la cédula única electoral.",
        "blurb": "Dos gobiernos separados por dos décadas",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3323.html",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/2/22/Carlos_Ibanez.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "credit": "Carlos Ibanez.jpg · Autor no identificado · Dominio público · https://commons.wikimedia.org/wiki/File:Carlos_Ibanez.jpg",
        "caption": "Retrato de Carlos Ibáñez del Campo.",
        "rarity": "epic",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "53% 0%"
      },
      {
        "name": "Pedro Aguirre Cerda",
        "bio": "Fue presidente entre 1938 y 1941, como candidato del Frente Popular. Su gobierno dio prioridad a la enseñanza e impulsó la creación de la Corporación de Fomento de la Producción en 1939.",
        "blurb": "La educación como prioridad de gobierno",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3647.html",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Pedro_Aguirre_Cerda.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "credit": "Pedro Aguirre Cerda.jpg · Autor no identificado · Dominio público · https://commons.wikimedia.org/wiki/File:Pedro_Aguirre_Cerda.jpg",
        "caption": "Retrato presidencial de Pedro Aguirre Cerda.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "55% 0%"
      },
      {
        "name": "Juan Antonio Ríos",
        "bio": "Fue presidente entre 1942 y 1946. Durante su gobierno se creó Endesa como parte del plan nacional de electrificación y Chile rompió relaciones diplomáticas con las potencias del Eje en 1943.",
        "blurb": "Industria y energía durante la Segunda Guerra Mundial",
        "source": "https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Juan_Antonio_R%C3%ADos_Morales",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Juan_Antonio_R%C3%ADos_%28cropped%29.jpg/960px-Juan_Antonio_R%C3%ADos_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "credit": "Juan Antonio Ríos (cropped).jpg · Atribución no confirmada: Orrego · Dominio público · https://commons.wikimedia.org/wiki/File:Juan_Antonio_R%C3%ADos_(cropped).jpg",
        "caption": "Retrato de Juan Antonio Ríos Morales.",
        "rarity": "common",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "52% 0%"
      },
      {
        "name": "Gabriel González Videla",
        "bio": "Gobernó entre 1946 y 1952. Durante su mandato se promulgó el sufragio femenino en elecciones nacionales y, en contraste, la Ley de Defensa Permanente de la Democracia dejó fuera de la legalidad al Partido Comunista.",
        "blurb": "Ampliación del sufragio y exclusión política",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3430.html",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Gabriel_Gonzalez_Videla.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "credit": "Gabriel Gonzalez Videla.jpg · Autor no identificado · Dominio público · https://commons.wikimedia.org/wiki/File:Gabriel_Gonzalez_Videla.jpg",
        "caption": "Retrato de Gabriel González Videla.",
        "rarity": "epic",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "48% 0%"
      },
      {
        "name": "Jorge Alessandri Rodríguez",
        "bio": "Fue presidente entre 1958 y 1964. Su gobierno afrontó la reconstrucción tras el terremoto de 1960 y promulgó en 1962 la primera ley chilena de reforma agraria.",
        "blurb": "Reconstrucción y primeras reformas agrarias",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3470.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Retrato_de_Jorge_Alessandri_con_banda_presidencial.JPG/960px-Retrato_de_Jorge_Alessandri_con_banda_presidencial.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "credit": "Retrato de Jorge Alessandri con banda presidencial.JPG · Biblioteca del Congreso Nacional de Chile · CC BY 3.0 cl · https://commons.wikimedia.org/wiki/File:Retrato_de_Jorge_Alessandri_con_banda_presidencial.JPG",
        "caption": "Retrato de Jorge Alessandri Rodríguez con la banda presidencial.",
        "rarity": "epic",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "45% 0%"
      }
    ]
  },
  {
    "n": "Ideas y líderes de los años sesenta y setenta",
    "sub": "Reformas y debates antes de 1973",
    "icon": "🗣️",
    "hue": 211,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "g6",
        "count": 6,
        "title": "Ideas y líderes de los años sesenta y setenta"
      }
    ],
    "items": [
      {
        "name": "Eduardo Frei Montalva",
        "bio": "Presidente de Chile entre 1964 y 1970. Su gobierno impulsó la reforma agraria, la promoción popular y la chilenización del cobre.",
        "blurb": "La «Revolución en Libertad».",
        "source": "https://commons.wikimedia.org/wiki/File:Fotografia_Eduardo_Frei_Montalva.jpg",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Fotografia_Eduardo_Frei_Montalva.jpg/960px-Fotografia_Eduardo_Frei_Montalva.jpg",
        "credit": "Biblioteca del Congreso Nacional de Chile; CC BY 3.0 Chile (https://creativecommons.org/licenses/by/3.0/cl/).",
        "caption": "Retrato de Eduardo Frei Montalva del archivo parlamentario.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🗣️",
        "fit": "portrait",
        "focus": "53% 0%"
      },
      {
        "name": "Salvador Allende",
        "bio": "Médico y presidente de Chile entre 1970 y 1973. Su gobierno nacionalizó el cobre con apoyo unánime del Congreso. Murió durante el golpe de Estado de 1973.",
        "blurb": "La Unidad Popular en el gobierno.",
        "source": "https://commons.wikimedia.org/wiki/File:Salvador_Allende%2C_President_of_Chile%2C_gtfy.00155.jpg",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Salvador_Allende%2C_President_of_Chile%2C_gtfy.00155.jpg/960px-Salvador_Allende%2C_President_of_Chile%2C_gtfy.00155.jpg",
        "credit": "Bernard Gotfryd / Library of Congress; dominio público por donación del autor.",
        "caption": "Salvador Allende en Naciones Unidas, 1970–1973.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🗣️",
        "fit": "portrait",
        "focus": "50% 9%"
      },
      {
        "name": "Radomiro Tomic",
        "bio": "Abogado, parlamentario y diplomático. Fue candidato presidencial de la Democracia Cristiana en 1970 y defendió la nacionalización del cobre.",
        "blurb": "La candidatura democratacristiana de 1970.",
        "source": "https://commons.wikimedia.org/wiki/File:Radomiro_Tomic_%281940%29.jpg",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Radomiro_Tomic_%281940%29.jpg/960px-Radomiro_Tomic_%281940%29.jpg",
        "credit": "Historia Política Legislativa del Congreso Nacional de Chile; CC BY 3.0 Chile (https://creativecommons.org/licenses/by/3.0/cl/).",
        "caption": "Retrato de Radomiro Tomic, 1940.",
        "rarity": "epic",
        "img": "",
        "emoji": "🗣️",
        "fit": "portrait",
        "focus": "60% 4%"
      },
      {
        "name": "Luis Corvalán",
        "bio": "Profesor, periodista y senador, fue secretario general del Partido Comunista de Chile entre 1958 y 1990. Fue detenido tras el golpe de 1973 y posteriormente partió al exilio.",
        "blurb": "Tres décadas al frente del Partido Comunista.",
        "source": "https://commons.wikimedia.org/wiki/File:Luis_Corvalan.JPG",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Luis_Corvalan.JPG/960px-Luis_Corvalan.JPG",
        "credit": "Richard Espinoza; CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/).",
        "caption": "Luis Corvalán durante el velatorio de Víctor Jara, Santiago, 2009.",
        "rarity": "rare",
        "img": "",
        "emoji": "🗣️",
        "fit": "portrait",
        "focus": "59% 18%"
      },
      {
        "name": "Carlos Altamirano",
        "bio": "Abogado y parlamentario, dirigió el Partido Socialista desde 1971. Tras el golpe de 1973 salió al exilio y más tarde participó en la renovación del socialismo chileno.",
        "blurb": "El Partido Socialista en tiempos de la Unidad Popular.",
        "source": "https://commons.wikimedia.org/wiki/File:Carlos_Altamirano_%281974%29.jpg",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Carlos_Altamirano_%281974%29.jpg/960px-Carlos_Altamirano_%281974%29.jpg",
        "credit": "Rob Mieremet / Anefo; CC BY-SA 3.0 Países Bajos (https://creativecommons.org/licenses/by-sa/3.0/nl/).",
        "caption": "Carlos Altamirano durante su exilio, 1974; recorte del original.",
        "rarity": "common",
        "img": "",
        "emoji": "🗣️",
        "fit": "portrait",
        "focus": "50% 7%"
      },
      {
        "name": "Jaime Guzmán",
        "bio": "Abogado y fundador de la UDI, asesoró a la dictadura y participó en la elaboración de la Constitución de 1980. Fue elegido senador en 1989.",
        "blurb": "Gremialismo y Constitución de 1980.",
        "source": "https://commons.wikimedia.org/wiki/File:Jaime_Guzman-1987.jpg",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Jaime_Guzman-1987.jpg",
        "credit": "M. Gonzalez / Diario La Nación, Archivo UDP; CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/).",
        "caption": "Jaime Guzmán en una entrevista de La Nación, 1987.",
        "rarity": "epic",
        "img": "",
        "emoji": "🗣️",
        "fit": "portrait",
        "focus": "51% 0%"
      }
    ]
  },
  {
    "n": "Las Fuerzas Armadas y la dictadura",
    "sub": "Mandos, instituciones y responsabilidades",
    "icon": "📜",
    "hue": 219,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "g6",
        "count": 6,
        "title": "Las Fuerzas Armadas y la dictadura"
      }
    ],
    "items": [
      {
        "name": "Carlos Prats",
        "bio": "Comandante en jefe del Ejército y ministro durante el gobierno de Salvador Allende. Renunció a la jefatura en 1973. Fue asesinado junto a Sofía Cuthbert en Argentina en 1974 en un crimen perpetrado por la DINA.",
        "blurb": "La defensa del orden constitucional.",
        "source": "https://commons.wikimedia.org/wiki/File:General_Carlos_Prats%2C_Vicepresidente_de_Chile.jpg",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/1/1e/General_Carlos_Prats%2C_Vicepresidente_de_Chile.jpg",
        "credit": "Ministerio de Relaciones Exteriores de Chile (fotógrafo no identificado); CC BY 2.0 Chile (https://creativecommons.org/licenses/by/2.0/cl/).",
        "caption": "Carlos Prats durante su ejercicio como vicepresidente.",
        "rarity": "epic",
        "img": "",
        "emoji": "📜",
        "fit": "portrait",
        "focus": "41% 7%"
      },
      {
        "name": "Augusto Pinochet",
        "bio": "Encabezó la dictadura que siguió al golpe de Estado de 1973. Durante su régimen se cometieron violaciones sistemáticas de los derechos humanos, incluidas desapariciones forzadas, ejecuciones y torturas.",
        "blurb": "Dictadura militar, 1973–1990.",
        "source": "https://commons.wikimedia.org/wiki/File:Augusto_Pinochet_Ugarte_%28R-BCN-Chile%29.jpg",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Augusto_Pinochet_Ugarte_%28R-BCN-Chile%29.jpg",
        "credit": "Biblioteca del Congreso Nacional de Chile; CC BY 3.0 Chile (https://creativecommons.org/licenses/by/3.0/cl/).",
        "caption": "Retrato de Augusto Pinochet en el archivo parlamentario.",
        "rarity": "legendary",
        "img": "",
        "emoji": "📜",
        "fit": "portrait",
        "focus": "52% 0%"
      },
      {
        "name": "José Toribio Merino",
        "bio": "Comandante en jefe de la Armada e integrante de la Junta Militar de 1973 a 1990, órgano de la dictadura que ejerció el poder legislativo y constituyente.",
        "blurb": "La Armada en la Junta Militar.",
        "source": "https://commons.wikimedia.org/wiki/File:Jos%C3%A9_Toribio_Merino_Castro_cropped.jpg",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Jos%C3%A9_Toribio_Merino_Castro_cropped.jpg",
        "credit": "Archivo Histórico del Ministerio de Relaciones Exteriores de Chile; CC BY 3.0 Chile (https://creativecommons.org/licenses/by/3.0/cl/).",
        "caption": "Retrato de José Toribio Merino, recortado del original de Cancillería.",
        "rarity": "rare",
        "img": "",
        "emoji": "📜",
        "fit": "portrait",
        "focus": "48% 1%"
      },
      {
        "name": "Gustavo Leigh",
        "bio": "Comandante en jefe de la Fuerza Aérea e integrante de la Junta Militar desde el golpe de 1973 hasta su destitución en 1978.",
        "blurb": "La Fuerza Aérea en la primera Junta Militar.",
        "source": "https://commons.wikimedia.org/wiki/File:Gustavo_Leigh-1974.jpg",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Gustavo_Leigh-1974.jpg",
        "credit": "Diario La Patria, Archivo UDP; CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/).",
        "caption": "Retrato de Gustavo Leigh publicado en La Patria en 1974.",
        "rarity": "common",
        "img": "",
        "emoji": "📜",
        "fit": "portrait",
        "focus": "48% 0%"
      },
      {
        "name": "César Mendoza",
        "bio": "Integró la Junta Militar y dirigió Carabineros entre 1973 y 1985. Renunció tras conocerse la participación de agentes de Carabineros en el caso Degollados.",
        "blurb": "Carabineros en la Junta Militar.",
        "source": "https://commons.wikimedia.org/wiki/File:C%C3%A9sar_Mendoza%2C_Estadio%2C_1952-09-13_%28487%29.jpg",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/C%C3%A9sar_Mendoza%2C_Estadio%2C_1952-09-13_%28487%29.jpg/960px-C%C3%A9sar_Mendoza%2C_Estadio%2C_1952-09-13_%28487%29.jpg",
        "credit": "Autor no identificado / revista Estadio, Zig-Zag; dominio público en Chile.",
        "caption": "César Mendoza en la revista Estadio, 1952, antes de su participación en la Junta.",
        "rarity": "common",
        "img": "",
        "emoji": "📜",
        "fit": "portrait",
        "focus": "53% 10%"
      },
      {
        "name": "Fernando Matthei",
        "bio": "Reemplazó a Gustavo Leigh como comandante en jefe de la Fuerza Aérea e integrante de la Junta en 1978. En 1988 reconoció públicamente el triunfo del No en el plebiscito.",
        "blurb": "De la Fuerza Aérea a la Junta Militar.",
        "source": "https://commons.wikimedia.org/wiki/File:Fernando_Matthei-EC_1979_09_11.jpg",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Fernando_Matthei-EC_1979_09_11.jpg/960px-Fernando_Matthei-EC_1979_09_11.jpg",
        "credit": "Diario El Cronista, Archivo UDP; CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/).",
        "caption": "Retrato de Fernando Matthei publicado por El Cronista en 1979.",
        "rarity": "rare",
        "img": "",
        "emoji": "📜",
        "fit": "portrait",
        "focus": "51% 0%"
      }
    ]
  },
  {
    "n": "Del gobierno de Allende a la dictadura",
    "sub": "Hechos y documentos de 1970 a 1982",
    "icon": "🗂️",
    "hue": 201,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "land6",
        "count": 6,
        "title": "Del gobierno de Allende a la dictadura"
      }
    ],
    "items": [
      {
        "name": "Elección presidencial de 1970",
        "bio": "Salvador Allende, candidato de la Unidad Popular, obtuvo la primera mayoría relativa por delante de Jorge Alessandri y Radomiro Tomic. Como ningún candidato alcanzó la mayoría absoluta, el Congreso Pleno lo ratificó en octubre.",
        "blurb": "Una elección decidida en las urnas y ratificada por el Congreso.",
        "source": "https://obtienearchivo.bcn.cl/obtienearchivo?id=recursoslegales%2F10221.3%2F43843%2F1%2FCP19701024_CP.pdf#page=5",
        "remote": "",
        "credit": "Congreso Nacional de Chile / Biblioteca del Congreso Nacional · acta oficial de dominio público, facsímil recortado",
        "caption": "Extracto del acta del Congreso Pleno que proclamó a Salvador Allende presidente electo en octubre de 1970.",
        "rarity": "epic",
        "img": "imagenes/historia-nueva/05-1.webp",
        "emoji": "🗂️"
      },
      {
        "name": "Nacionalización del cobre",
        "bio": "El Congreso Pleno aprobó por unanimidad en 1971 la reforma constitucional que nacionalizó la gran minería del cobre. La Ley N.º 17.450 culminó un proceso que venía de la chilenización impulsada durante el gobierno de Eduardo Frei Montalva.",
        "blurb": "La gran minería del cobre pasa al Estado chileno.",
        "source": "https://obtienearchivo.bcn.cl/obtienearchivo?id=documentos%2F10221.1%2F335%2F3%2FSalvador.Allende.pdf&origen=BDigital#page=158",
        "remote": "",
        "credit": "Museo Histórico Nacional / Biblioteca del Congreso Nacional de Chile · CC BY-SA 3.0 CL, recorte de la fotografía archivística",
        "caption": "Salvador Allende firma el decreto promulgatorio de la reforma que nacionalizó la gran minería del cobre.",
        "rarity": "legendary",
        "img": "imagenes/historia-nueva/05-2.webp",
        "emoji": "🗂️"
      },
      {
        "name": "Golpe de Estado de 1973",
        "bio": "Las Fuerzas Armadas y de Orden derrocaron al gobierno constitucional de Salvador Allende en 1973. La Junta Militar tomó el poder y se inició una dictadura que gobernó hasta 1990, marcada por violaciones sistemáticas de derechos humanos.",
        "blurb": "La ruptura de la democracia chilena en 1973.",
        "source": "https://www.bcn.cl/conmemoracion50-septiembre-1973/golpe_estado.html",
        "remote": "",
        "credit": "La Patria, Fondo Diario La Nación / Archivo de la Palabra Impresa, Universidad Diego Portales · CC0 1.0, fotografía recortada del facsímil: https://arpa.udp.cl/index.php/la-patria-11-de-septiembre-de-1974",
        "caption": "La Moneda en llamas durante el golpe de 1973, en una fotografía reproducida por el diario La Patria al año siguiente.",
        "rarity": "legendary",
        "img": "imagenes/historia-nueva/05-3.webp",
        "emoji": "🗂️"
      },
      {
        "name": "Disolución del Congreso",
        "bio": "Tras el golpe de Estado, la Junta Militar dictó el Decreto Ley N.º 27, publicado en septiembre de 1973. La norma disolvió el Congreso Nacional y puso fin al mandato de sus integrantes; no volvió a funcionar como Congreso elegido hasta 1990.",
        "blurb": "El cierre del Congreso y el cese de sus integrantes.",
        "source": "https://obtienearchivo.bcn.cl/obtienearchivo?id=recursoslegales%2F10221.3%2F35224%2FDTO_27_1973.pdf",
        "remote": "",
        "credit": "Diario Oficial de la República de Chile / Biblioteca del Congreso Nacional · texto oficial de dominio público, facsímil recortado",
        "caption": "Extracto facsimilar del Decreto Ley N.º 27, publicado en el Diario Oficial.",
        "rarity": "common",
        "img": "imagenes/historia-nueva/05-4.webp",
        "emoji": "🗂️"
      },
      {
        "name": "Constitución de 1980",
        "bio": "La Junta Militar sometió el texto constitucional a un plebiscito en 1980, sin registros electorales y con libertades públicas restringidas. Entró en vigencia en 1981 y posteriormente fue objeto de múltiples reformas.",
        "blurb": "Una nueva Constitución aprobada bajo la dictadura.",
        "source": "https://www.bcn.cl/historiapolitica/constituciones/detalle_constitucion?handle=10221.1%2F60446",
        "remote": "",
        "credit": "Archivo Nacional de Chile · dominio público (facsímil de texto oficial, PDM 1.0): https://www.archivonacional.gob.cl/sites/www.archivonacional.gob.cl/files/images/articles-100316_archivo_03.pdf",
        "caption": "Cubierta del ejemplar manuscrito de la Constitución Política de 1980.",
        "rarity": "epic",
        "img": "imagenes/historia-nueva/05-5.webp",
        "emoji": "🗂️"
      },
      {
        "name": "Crisis económica de 1982",
        "bio": "Una recesión internacional agravó las vulnerabilidades de una economía muy endeudada y con tipo de cambio fijo. Chile devaluó el peso e intervino bancos en medio de una fuerte caída de la actividad y del aumento del desempleo.",
        "blurb": "Devaluación, crisis bancaria y desempleo.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-98012.html",
        "remote": "",
        "credit": "Diario La Nación, Fondo La Nación / Archivo Patrimonial Universidad Diego Portales · CC0 1.0, facsímil recortado de la edición del 3 de julio de 1982: https://arpa.udp.cl/uploads/r/cenfoto-udp/8/9/9/89979c55221c2ebd4ee6353720c26201a2d8adc0fcd809a0333953aa25975390/LN_1982_07_03_flat.pdf#page=6",
        "caption": "Recorte de la sección Economía de La Nación sobre la devaluación y las gestiones ante el FMI en 1982.",
        "rarity": "rare",
        "img": "imagenes/historia-nueva/05-6.webp",
        "emoji": "🗂️"
      }
    ]
  },
  {
    "n": "Personas, memoria y derechos humanos",
    "sub": "Vidas, testimonios y búsqueda de justicia",
    "icon": "🕯️",
    "hue": 266,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "g6",
        "count": 6,
        "title": "Personas, memoria y derechos humanos"
      }
    ],
    "items": [
      {
        "name": "Orlando Letelier",
        "bio": "Economista, embajador en Estados Unidos y ministro del gobierno de Salvador Allende. Tras ser encarcelado y salir al exilio, denunció la dictadura; fue asesinado por agentes de la dictadura chilena en Washington en 1976.",
        "blurb": "Diplomacia, exilio y denuncia internacional.",
        "source": "https://archivonacionaldelamemoria.archivonacional.cl/fondos-y-colecciones/orlando-letelier-del-solar",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Orlando_Letelier%2C_Washingron_DC%2C_1976_%28de_Marcelo_Montecino%29_%284x5_cropped%29.jpg/960px-Orlando_Letelier%2C_Washingron_DC%2C_1976_%28de_Marcelo_Montecino%29_%284x5_cropped%29.jpg",
        "credit": "Museo de la Memoria y los Derechos Humanos, donación de Marcelo Montecino; recorte de Wabbuh · CC BY-SA 3.0 · Ficha de la imagen: https://commons.wikimedia.org/wiki/File:Orlando_Letelier%2C_Washingron_DC%2C_1976_(de_Marcelo_Montecino)_(4x5_cropped).jpg",
        "caption": "Retrato de Orlando Letelier en Washington, 1976, conservado por el Museo de la Memoria y los Derechos Humanos.",
        "rarity": "common",
        "img": "",
        "emoji": "🕯️",
        "fit": "portrait",
        "focus": "48% 7%"
      },
      {
        "name": "Carmelo Soria",
        "bio": "Diplomático español y funcionario de la CEPAL en Santiago, fue asesinado en 1976 por agentes de la DINA. Décadas más tarde la Corte Suprema de Chile dictó sentencia definitiva por su homicidio.",
        "blurb": "Un funcionario de la CEPAL recordado por su compromiso.",
        "source": "https://mmdh.cl/noticias/actualidad-en-dd-hh/post-noticia-141",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Placa_a_la_Memoria_de_Carmelo_Soria_en_CEPAL.jpg/960px-Placa_a_la_Memoria_de_Carmelo_Soria_en_CEPAL.jpg",
        "credit": "B1mbo · CC BY-SA 4.0 · Ficha de la imagen: https://commons.wikimedia.org/wiki/File:Placa_a_la_Memoria_de_Carmelo_Soria_en_CEPAL.jpg",
        "caption": "Placa en memoria de Carmelo Soria en la sede de la CEPAL en Santiago.",
        "rarity": "rare",
        "img": "",
        "emoji": "🕯️"
      },
      {
        "name": "Lumi Videla",
        "bio": "Estudió en la Universidad de Chile y militó en el Movimiento de Izquierda Revolucionaria. Fue asesinada en 1974 por agentes de la DINA; la Corte Suprema confirmó condenas en la causa en 2009.",
        "blurb": "Una estudiante recordada en la memoria universitaria.",
        "source": "https://encuentroporlamemoria.facso.uchile.cl/49_lumi_videla.php",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Placa_Lumi_Videla%2C_Embajada_de_Italia_en_Santiago.jpg/960px-Placa_Lumi_Videla%2C_Embajada_de_Italia_en_Santiago.jpg",
        "credit": "Sfs90 · CC BY-SA 4.0 · Ficha de la imagen: https://commons.wikimedia.org/wiki/File:Placa_Lumi_Videla%2C_Embajada_de_Italia_en_Santiago.jpg",
        "caption": "Placa en memoria de Lumi Videla en un muro de la Embajada de Italia, en Santiago.",
        "rarity": "rare",
        "img": "",
        "emoji": "🕯️"
      },
      {
        "name": "Ana González de Recabarren",
        "bio": "Tras la desaparición de su esposo, dos hijos y su nuera en 1976, dedicó su vida a buscar la verdad sobre su familia. Fue cofundadora de la Agrupación de Familiares de Detenidos Desaparecidos y llevó sus denuncias a organismos internacionales.",
        "blurb": "Una vida de búsqueda, memoria y solidaridad.",
        "source": "https://www.indh.cl/fallece-ana-gonzalez-historica-defensora-de-ddhh-de-victimas-de-la-dictadura/",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Ana_Gonz%C3%A1lez_de_Recabarren_%2827446263009%29.jpg/960px-Ana_Gonz%C3%A1lez_de_Recabarren_%2827446263009%29.jpg",
        "credit": "Ministerio Secretaría General de Gobierno · CC BY-SA 2.0 · Ficha de la imagen: https://commons.wikimedia.org/wiki/File:Ana_Gonz%C3%A1lez_de_Recabarren_(27446263009).jpg",
        "caption": "Ana González de Recabarren en el lanzamiento del primer Plan Nacional de Derechos Humanos, en 2017.",
        "rarity": "epic",
        "img": "",
        "emoji": "🕯️",
        "fit": "portrait",
        "focus": "58% 20%"
      },
      {
        "name": "Sola Sierra",
        "bio": "Buscó a su esposo, Waldo Pizarro, tras su desaparición en 1976. Presidió la Agrupación de Familiares de Detenidos Desaparecidos y difundió en Chile y en el extranjero las denuncias por violaciones de derechos humanos.",
        "blurb": "La búsqueda de los desaparecidos cruza fronteras.",
        "source": "https://defensoresydefensoras.indh.cl/defensores/dictadura/sola-sierra/",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Placa_Casa_de_la_Memoria_Sola_Sierra%2C_Santiago_20240815.jpg/960px-Placa_Casa_de_la_Memoria_Sola_Sierra%2C_Santiago_20240815.jpg",
        "credit": "Carlos Figueroa Rojas · CC BY-SA 4.0 · Ficha de la imagen: https://commons.wikimedia.org/wiki/File:Placa_Casa_de_la_Memoria_Sola_Sierra%2C_Santiago_20240815.jpg",
        "caption": "Placa de la Casa de la Memoria Sola Sierra, sede de la Agrupación de Familiares de Detenidos Desaparecidos.",
        "rarity": "common",
        "img": "",
        "emoji": "🕯️"
      },
      {
        "name": "Fabiola Letelier",
        "bio": "Abogada formada en la Universidad de Chile, defendió a víctimas de violaciones de derechos humanos durante la dictadura y participó en la búsqueda de justicia por el asesinato de su hermano Orlando. Recibió el Premio Nacional de Derechos Humanos en 2018.",
        "blurb": "El derecho al servicio de las víctimas y sus familias.",
        "source": "https://www.indh.cl/fabiola-letelier-es-la-ganadora-del-premio-nacional-de-ddhh-2018/",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Fabiola_Letelier.jpg/960px-Fabiola_Letelier.jpg",
        "credit": "Institute for Policy Studies · CC BY 2.0 · Ficha de la imagen: https://commons.wikimedia.org/wiki/File:Fabiola_Letelier.jpg",
        "caption": "Fotografía de Fabiola Letelier tomada en 2006.",
        "rarity": "rare",
        "img": "",
        "emoji": "🕯️",
        "fit": "portrait",
        "focus": "59% 10%"
      }
    ]
  },
  {
    "n": "Organización social durante la dictadura",
    "sub": "Redes de apoyo, exilio y protesta",
    "icon": "🤝",
    "hue": 174,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "land6",
        "count": 6,
        "title": "Organización social durante la dictadura"
      }
    ],
    "items": [
      {
        "name": "Cardenal Raúl Silva Henríquez",
        "bio": "Arzobispo de Santiago entre 1961 y 1983, impulsó el Comité Pro Paz y fundó la Vicaría de la Solidaridad para asistir a personas perseguidas durante la dictadura.",
        "blurb": "La defensa de la dignidad como tarea pública.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3321.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Cardenal_Ra%C3%BAl_Silva_Henr%C3%ADquez.jpg/500px-Cardenal_Ra%C3%BAl_Silva_Henr%C3%ADquez.jpg",
        "credit": "«Cardenal Raúl Silva Henríquez» · Ministerio de Relaciones Exteriores de Chile · CC BY 2.0 cl · Wikimedia Commons",
        "caption": "El cardenal Raúl Silva Henríquez en una fotografía del archivo de Cancillería.",
        "rarity": "epic",
        "img": "",
        "emoji": "🤝",
        "fit": "portrait",
        "focus": "35% 18%"
      },
      {
        "name": "Comité Pro Paz",
        "bio": "Fundado en 1973, el Comité de Cooperación para la Paz en Chile reunió a distintas iglesias y a la comunidad judía para dar asistencia social y jurídica a personas perseguidas. Se disolvió a fines de 1975.",
        "blurb": "Distintas iglesias, una red de ayuda.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-98133.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Helmut_Frenz_%28cropped%29.jpeg/250px-Helmut_Frenz_%28cropped%29.jpeg",
        "credit": "«Helmut Frenz (cropped)» · Willy Pragher · Landesarchiv Baden-Württemberg, Staatsarchiv Freiburg, W 134 Nr. 105565h · CC BY 4.0 · Wikimedia Commons",
        "caption": "Helmut Frenz, copresidente del Comité Pro Paz, fotografiado en Friburgo en noviembre de 1975; no es una fotografía de una reunión del Comité.",
        "rarity": "rare",
        "img": "",
        "emoji": "🤝"
      },
      {
        "name": "Vicaría de la Solidaridad",
        "bio": "El Arzobispado de Santiago creó la Vicaría en 1976. Brindó defensa jurídica y apoyo social, y reunió documentos que hoy permiten investigar violaciones a los derechos humanos.",
        "blurb": "Asistencia que dejó un archivo.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-98139.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Placa_Vicar%C3%ADa_de_la_Solidaridad%2C_Santiago_20200209.jpg/500px-Placa_Vicar%C3%ADa_de_la_Solidaridad%2C_Santiago_20200209.jpg",
        "credit": "«Placa Vicaría de la Solidaridad, Santiago 20200209» · Carlos Figueroa Rojas · CC BY-SA 4.0 · Wikimedia Commons",
        "caption": "Placa conmemorativa de la Vicaría de la Solidaridad en Santiago.",
        "rarity": "epic",
        "img": "",
        "emoji": "🤝"
      },
      {
        "name": "Agrupación de Familiares de Detenidos Desaparecidos",
        "bio": "Familiares de personas detenidas y desaparecidas durante la dictadura se organizaron para buscar su paradero, denunciar la desaparición forzada y exigir verdad y justicia.",
        "blurb": "Sostener la búsqueda en público.",
        "source": "https://www.bcn.cl/leychile/navegar?idNorma=1209301",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Agrupaci%C3%B3n_de_Familiares_de_Detenidos_Desaparecidos_de_Chile_%28de_Kena_Lorenzini%29.jpg/500px-Agrupaci%C3%B3n_de_Familiares_de_Detenidos_Desaparecidos_de_Chile_%28de_Kena_Lorenzini%29.jpg",
        "credit": "«Agrupación de Familiares de Detenidos Desaparecidos de Chile (de Kena Lorenzini)» · Kena Lorenzini · CC BY-SA 3.0 · Wikimedia Commons",
        "caption": "Integrantes de la agrupación se manifiestan frente a La Moneda durante la dictadura.",
        "rarity": "epic",
        "img": "",
        "emoji": "🤝"
      },
      {
        "name": "Exilio chileno",
        "bio": "Tras el golpe de 1973, muchas personas salieron del país por persecución o expulsión. En el exterior se formaron redes de acogida, solidaridad y cultura entre comunidades chilenas.",
        "blurb": "Hacer vida lejos de Chile.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3413.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Chileense_vluchtelingen_op_Schiphol%2C_Bestanddeelnr_926-7817.jpg/500px-Chileense_vluchtelingen_op_Schiphol%2C_Bestanddeelnr_926-7817.jpg",
        "credit": "«Chileense vluchtelingen op Schiphol, Bestanddeelnr 926-7817» · Anefo, fotógrafo no identificado · Nationaal Archief, 926-7817 · CC0 · Wikimedia Commons",
        "caption": "Llegada de personas refugiadas chilenas al aeropuerto de Schiphol, Países Bajos, en 1973.",
        "rarity": "common",
        "img": "",
        "emoji": "🤝"
      },
      {
        "name": "Jornadas de protesta nacional",
        "bio": "En mayo de 1983, la Confederación de Trabajadores del Cobre convocó la primera jornada. Las movilizaciones se extendieron a barrios, sindicatos y organizaciones estudiantiles y recibieron una respuesta represiva del régimen.",
        "blurb": "De los sindicatos a las poblaciones.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-92408.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Panfleto_Tercera_Jornada_Protesta_Nacional.jpg/500px-Panfleto_Tercera_Jornada_Protesta_Nacional.jpg",
        "credit": "«Panfleto Tercera Jornada Protesta Nacional» · Autor no identificado · dominio público · Wikimedia Commons",
        "caption": "Panfleto original de convocatoria a la tercera Jornada de Protesta Nacional, julio de 1983.",
        "rarity": "epic",
        "img": "",
        "emoji": "🤝"
      }
    ]
  },
  {
    "n": "Figuras de la transición",
    "sub": "Distintas posiciones en el retorno democrático",
    "icon": "🏛️",
    "hue": 190,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "g6",
        "count": 6,
        "title": "Figuras de la transición"
      }
    ],
    "items": [
      {
        "name": "Patricio Aylwin",
        "bio": "Abogado y dirigente democratacristiano, ganó la elección presidencial de 1989 y gobernó de 1990 a 1994. Durante su mandato se creó la Comisión Nacional de Verdad y Reconciliación, cuyo trabajo dio origen al Informe Rettig.",
        "blurb": "El primer gobierno tras la dictadura.",
        "source": "https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Patricio_Aylwin_Az%C3%B3car",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Patricio_Aylwin_%281990%29.jpg/500px-Patricio_Aylwin_%281990%29.jpg",
        "credit": "«Patricio Aylwin (1990)» · Biblioteca del Congreso Nacional de Chile · CC BY 3.0 cl · Wikimedia Commons",
        "caption": "Patricio Aylwin en 1990.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "51% 6%"
      },
      {
        "name": "Sergio Onofre Jarpa",
        "bio": "Dirigente del Partido Nacional, fue embajador y ministro del Interior de la dictadura entre 1983 y 1985. Más tarde se desempeñó como senador por el Maule.",
        "blurb": "Del Partido Nacional al Ministerio del Interior.",
        "source": "https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Sergio_Onofre_Jarpa_Reyes",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Sergio_Onofre_Jarpa_%281965%29_cropped.jpg/500px-Sergio_Onofre_Jarpa_%281965%29_cropped.jpg",
        "credit": "«Sergio Onofre Jarpa (1965) cropped» · Autor no identificado · Biblioteca del Congreso Nacional de Chile · recorte de Rec79 · CC BY 3.0 cl · Wikimedia Commons",
        "caption": "Sergio Onofre Jarpa en 1965, antes de integrar el gabinete de la dictadura.",
        "rarity": "rare",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "50% 59%"
      },
      {
        "name": "Andrés Zaldívar",
        "bio": "Abogado y dirigente de la Democracia Cristiana, fue ministro de Hacienda de Eduardo Frei Montalva y ocupó la presidencia del Senado en distintos períodos.",
        "blurb": "Una trayectoria entre el gabinete y el Senado.",
        "source": "https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Andr%C3%A9s_Zald%C3%ADvar_Larra%C3%ADn",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Te_Deum_y_Homil%C3%ADa_dedicada_a_la_labor_pol%C3%ADtica_en_el_segundo_acto_de_conmemoraci%C3%B3n_de_los_200_a%C3%B1os_del_Congreso.jpg/500px-Te_Deum_y_Homil%C3%ADa_dedicada_a_la_labor_pol%C3%ADtica_en_el_segundo_acto_de_conmemoraci%C3%B3n_de_los_200_a%C3%B1os_del_Congreso.jpg",
        "credit": "«Te Deum y Homilía dedicada a la labor política en el segundo acto de conmemoración de los 200 años del Congreso» · Biblioteca del Congreso Nacional de Chile · CC BY 2.0 · Wikimedia Commons",
        "caption": "Andrés Zaldívar durante una conmemoración del bicentenario del Congreso Nacional.",
        "rarity": "common",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "49% 3%"
      },
      {
        "name": "Ricardo Lagos",
        "bio": "Economista y abogado, participó en la oposición a la dictadura y en la campaña del No. Fue presidente entre 2000 y 2006; durante su mandato se aprobaron las reformas constitucionales de 2005.",
        "blurb": "De la oposición a La Moneda.",
        "source": "https://www.bcn.cl/historiapolitica/resenas_parlamentarias/wiki/Ricardo_Lagos_Escobar",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Retrato_Oficial_Presidente_Ricardo_Lagos_Escobar%2C_2000_%28cropped%29.jpg/500px-Retrato_Oficial_Presidente_Ricardo_Lagos_Escobar%2C_2000_%28cropped%29.jpg",
        "credit": "«Retrato Oficial Presidente Ricardo Lagos Escobar, 2000 (cropped)» · Julio Donoso · Estado de Chile · recorte · CC BY 3.0 cl · Wikimedia Commons",
        "caption": "Retrato oficial de Ricardo Lagos al inicio de su presidencia.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "50% 4%"
      },
      {
        "name": "Edgardo Boeninger",
        "bio": "Exrector de la Universidad de Chile, fue ministro secretario general de la Presidencia de Patricio Aylwin entre 1990 y 1994 y más tarde integró el Senado como senador designado.",
        "blurb": "Una figura de la negociación política.",
        "source": "https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Edgardo_Boeninger_Kausel",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Edgardo_Boeninger_%28cropped%29.jpg/250px-Edgardo_Boeninger_%28cropped%29.jpg",
        "credit": "«Edgardo Boeninger (cropped)» · Biblioteca del Congreso Nacional de Chile · CC BY 3.0 cl · Wikimedia Commons",
        "caption": "Retrato de Edgardo Boeninger.",
        "rarity": "rare",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "53% 42%"
      },
      {
        "name": "Mónica Madariaga",
        "bio": "Abogada chilena, fue ministra de Justicia entre 1977 y 1983 y luego ministra de Educación. También fue consejera de Estado durante la dictadura.",
        "blurb": "Justicia y Educación bajo la dictadura.",
        "source": "https://lals.uai.cl/index.php/rld/es/article/download/139/230#page=1",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Monica_Madariaga_1983..jpg/250px-Monica_Madariaga_1983..jpg",
        "credit": "«Monica Madariaga 1983.» · Ministerio de Relaciones Exteriores de Chile. · CC BY 2.0 cl · Wikimedia Commons",
        "caption": "Mónica Madariaga en 1983, como ministra de Educación Pública.",
        "rarity": "common",
        "img": "",
        "emoji": "🏛️",
        "fit": "portrait",
        "focus": "51% 4%"
      }
    ]
  },
  {
    "n": "Acuerdos, elecciones y memoria",
    "sub": "Instituciones y medidas de reparación",
    "icon": "🗳️",
    "hue": 218,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "land6",
        "count": 6,
        "title": "Acuerdos, elecciones y memoria"
      }
    ],
    "items": [
      {
        "name": "Acuerdo Nacional de 1985",
        "bio": "En agosto de 1985, dirigentes de distintas corrientes políticas suscribieron una propuesta de transición democrática, facilitada por el cardenal Juan Francisco Fresno. El texto planteó, entre otros puntos, elecciones libres y garantías para la actividad política.",
        "blurb": "Una mesa común para abrir paso a la democracia.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-92966.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Acuerdo_Nacional_Chile.jpg/960px-Acuerdo_Nacional_Chile.jpg",
        "credit": "Autor no identificado · Wikimedia Commons (CC BY-SA 3.0). https://creativecommons.org/licenses/by-sa/3.0/",
        "caption": "Panfleto de apoyo al Acuerdo Nacional de 1985.",
        "rarity": "epic",
        "img": "",
        "emoji": "🗳️"
      },
      {
        "name": "reformas constitucionales de 1989",
        "bio": "El plebiscito del 30 de julio de 1989 aprobó un paquete de 54 reformas de la Constitución de 1980. Entre ellas se derogó el artículo 8 sobre pluralismo político y se modificaron reglas institucionales antes de las elecciones de diciembre.",
        "blurb": "Cincuenta y cuatro cambios sometidos a las urnas.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3398.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Voto_Plebiscito_Nacional_1989_Chile.jpg/960px-Voto_Plebiscito_Nacional_1989_Chile.jpg",
        "credit": "Servicio Electoral · Wikimedia Commons (dominio público). https://creativecommons.org/publicdomain/mark/1.0/",
        "caption": "Afiche oficial con facsímil de la cédula del plebiscito de 1989.",
        "rarity": "common",
        "img": "",
        "emoji": "🗳️"
      },
      {
        "name": "elecciones de 1989",
        "bio": "El 14 de diciembre de 1989 se celebraron elecciones presidenciales y parlamentarias. Patricio Aylwin ganó la Presidencia y asumió el 11 de marzo de 1990, el mismo día en que se instaló el Congreso electo.",
        "blurb": "De vuelta a las urnas presidenciales y parlamentarias.",
        "source": "https://www.bcn.cl/historiapolitica/elecciones/detalle_eleccion?handle=10221.1%2F63210",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Voto_de_1989_elecci%C3%B3n_presidencial.JPG/960px-Voto_de_1989_elecci%C3%B3n_presidencial.JPG",
        "credit": "Autor no identificado · Museo de la Memoria y los Derechos Humanos vía Wikimedia Commons · CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/) · versión retocada por Sfs90, sin alteraciones adicionales.",
        "caption": "Cédula electoral de la elección presidencial del 14 de diciembre de 1989.",
        "rarity": "legendary",
        "fit": "contain",
        "img": "",
        "emoji": "🗳️"
      },
      {
        "name": "Informe Rettig",
        "bio": "Entregado en 1991, el informe de la Comisión Nacional de Verdad y Reconciliación documentó violaciones de derechos humanos con resultado de muerte o desaparición y hechos de violencia política durante la dictadura. La comisión tomó su nombre de su presidente, Raúl Rettig.",
        "blurb": "Un primer informe oficial de verdad y reconciliación.",
        "source": "https://bibliotecadigital.indh.cl/items/edb83a4d-9121-48ee-8e66-09fe31e926fe",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Informe_Rettig.jpg/960px-Informe_Rettig.jpg",
        "credit": "Ciberprofe · Wikimedia Commons (CC BY-SA 3.0). https://creativecommons.org/licenses/by-sa/3.0/",
        "caption": "Ejemplar del informe de la Comisión Nacional de Verdad y Reconciliación.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🗳️"
      },
      {
        "name": "Informe Valech",
        "bio": "Publicado en 2004, el informe de la comisión encabezada por el obispo Sergio Valech documentó prisión política y tortura durante la dictadura. Los testimonios permitieron reconocer a sobrevivientes y orientar medidas de reparación.",
        "blurb": "La prisión política y la tortura, documentadas.",
        "source": "https://bibliotecadigital.indh.cl/items/77e102d5-e424-4c60-9ff9-70478e618d78",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Mensaje_Presidencial_del_21_de_Mayo_de_2005.PDF/page1-960px-Mensaje_Presidencial_del_21_de_Mayo_de_2005.PDF.jpg",
        "credit": "Biblioteca del Congreso Nacional de Chile · Wikimedia Commons (CC BY 3.0 cl). https://creativecommons.org/licenses/by/3.0/cl/",
        "caption": "Documento asociado: mensaje presidencial de 2005, que refiere a la Comisión Valech.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🗳️"
      },
      {
        "name": "Museo de la Memoria y los Derechos Humanos",
        "bio": "Inaugurado en 2010 en Santiago, el museo preserva y exhibe documentos, objetos y testimonios sobre las violaciones a los derechos humanos cometidas entre 1973 y 1990. Sus archivos y actividades educativas promueven la memoria y la reflexión pública.",
        "blurb": "Testimonios y archivos para una memoria compartida.",
        "source": "https://mmdh.cl/pagina/museo",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Museo_de_la_Memoria_y_los_Derechos_Humanos.jpg/960px-Museo_de_la_Memoria_y_los_Derechos_Humanos.jpg",
        "credit": "Jorge Barrios · Wikimedia Commons (CC BY-SA 3.0). https://creativecommons.org/licenses/by-sa/3.0/",
        "caption": "Fachada del Museo de la Memoria y los Derechos Humanos, fotografiada en 2010.",
        "rarity": "epic",
        "img": "",
        "emoji": "🗳️"
      }
    ]
  },
  {
    "n": "Trabajo, ciudadanía y movimientos sociales",
    "sub": "Organizarse para cambiar el país",
    "icon": "📚",
    "hue": 135,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "g6",
        "count": 6,
        "title": "Trabajo, ciudadanía y movimientos sociales"
      }
    ],
    "items": [
      {
        "name": "Luis Emilio Recabarren",
        "bio": "Tipógrafo, periodista y dirigente obrero, impulsó periódicos y organizaciones de trabajadores. Fundó el Partido Obrero Socialista en Iquique en 1912, que una década después adoptó el nombre de Partido Comunista de Chile.",
        "blurb": "La imprenta como herramienta de organización obrera.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-735.html",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/4/47/Luis_Emilio_Recabarren_-_1906.jpg",
        "credit": "Biblioteca Nacional de Chile; autor no identificado · Wikimedia Commons (dominio público). https://creativecommons.org/publicdomain/mark/1.0/",
        "caption": "Retrato de Luis Emilio Recabarren publicado en el folleto Mi juramento, 1906.",
        "rarity": "legendary",
        "img": "",
        "emoji": "📚",
        "fit": "portrait",
        "focus": "49% 3%"
      },
      {
        "name": "Clotario Blest",
        "bio": "Dirigente sindical que participó en la fundación de la Agrupación Nacional de Empleados Fiscales en 1943 y de la Central Única de Trabajadores en 1953, de la que fue su primer presidente. Posteriormente participó en la defensa de los derechos humanos.",
        "blurb": "Un dirigente al frente de la unidad sindical.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-572.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Clotario_Blest_R.jpg/960px-Clotario_Blest_R.jpg",
        "credit": "Biblioteca del Congreso Nacional de Chile; autor no identificado · Wikimedia Commons (CC BY 3.0 cl). https://creativecommons.org/licenses/by/3.0/cl/",
        "caption": "Retrato de Clotario Blest Riffo.",
        "rarity": "epic",
        "img": "",
        "emoji": "📚",
        "fit": "portrait",
        "focus": "50% 7%"
      },
      {
        "name": "Olga Poblete",
        "bio": "Profesora e historiadora, participó en el Movimiento Pro-Emancipación de las Mujeres de Chile. También impulsó iniciativas por la paz y la cooperación internacional, vinculando su trabajo educativo con el activismo social.",
        "blurb": "Una profesora entre el feminismo y la defensa de la paz.",
        "source": "https://libros.uchile.cl/index.php/sisib/catalog/book/1498",
        "remote": "https://libros.uchile.cl/index.php/sisib/$$$call$$$/submission/cover/cover?submissionId=1498",
        "credit": "Vicerrectoría de Extensión y Comunicaciones, Universidad de Chile / Editorial Universitaria · CC BY-NC-ND 4.0 · https://creativecommons.org/licenses/by-nc-nd/4.0/ · cubierta íntegra, sin modificaciones.",
        "caption": "Cubierta de la biografía universitaria de Olga Poblete, con su retrato.",
        "rarity": "common",
        "fit": "contain",
        "img": "imagenes/historia-nueva/10-3.png",
        "emoji": "📚"
      },
      {
        "name": "María de la Cruz",
        "bio": "Fundó el Partido Femenino de Chile en 1946 y, en una elección complementaria de 1953, se convirtió en la primera mujer elegida al Senado chileno. Su llegada al Congreso abrió una inédita etapa de representación parlamentaria femenina.",
        "blurb": "La primera senadora elegida en Chile.",
        "source": "https://www.bcn.cl/historiapolitica/resenas_parlamentarias/wiki/Mar%C3%ADa_De_la_Cruz_Toledo",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Mar%C3%ADa_de_la_Cruz_Toledo.jpg/500px-Mar%C3%ADa_de_la_Cruz_Toledo.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20221226090636",
        "credit": "Biblioteca del Congreso Nacional de Chile · Wikimedia Commons (CC BY 3.0 cl). https://creativecommons.org/licenses/by/3.0/cl/",
        "caption": "Retrato de María de la Cruz Toledo.",
        "rarity": "common",
        "img": "",
        "emoji": "📚",
        "fit": "portrait",
        "focus": "55% 72%"
      },
      {
        "name": "Movimiento Pro-Emancipación de las Mujeres de Chile",
        "bio": "Formado en 1935, el MEMCH reunió a activistas que defendieron el sufragio femenino, los derechos laborales y el acceso de las mujeres a la educación y la salud. Sus comités locales y su periódico La Mujer Nueva ampliaron el alcance de sus campañas.",
        "blurb": "Sufragio y derechos, organizados desde 1935.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-3611.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Banda-Museo_Hist%C3%B3rico_Nacional_Chile.jpg/960px-Banda-Museo_Hist%C3%B3rico_Nacional_Chile.jpg",
        "credit": "Museo Histórico Nacional · Wikimedia Commons (CC BY-SA 4.0). https://creativecommons.org/licenses/by-sa/4.0/",
        "caption": "Banda del MEMCH utilizada por Elena Caffarena, conservada en el Museo Histórico Nacional.",
        "rarity": "epic",
        "img": "",
        "emoji": "📚"
      },
      {
        "name": "Central Única de Trabajadores de 1953",
        "bio": "Fundada en febrero de 1953, la CUT reunió sindicatos y federaciones de distintas corrientes en una central nacional. Elegido su primer presidente, Clotario Blest defendió la unidad de los trabajadores por sobre sus diferencias políticas.",
        "blurb": "Sindicatos distintos, una central nacional.",
        "source": "https://www.memoriachilena.gob.cl/602/w3-article-96204.html",
        "remote": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Central_%C3%9Anica_de_Trabajadores_de_Chile.png",
        "credit": "Rec79 · Wikimedia Commons (CC BY-SA 4.0). https://creativecommons.org/licenses/by-sa/4.0/",
        "caption": "Emblema histórico de la Central Única de Trabajadores de Chile.",
        "rarity": "epic",
        "img": "",
        "emoji": "📚"
      }
    ]
  },
  {
    "n": "El Sí, el No y sus voces",
    "sub": "Campañas y actores del plebiscito de 1988",
    "icon": "🗳️",
    "hue": 224,
    "expansion": true,
    "atlas": true,
    "pagePlan": [
      {
        "layout": "g6",
        "count": 6,
        "title": "El Sí, el No y sus voces"
      }
    ],
    "items": [
      {
        "name": "Franja del Sí (1988)",
        "bio": "La opción Sí promovió en televisión la continuidad de Augusto Pinochet por un nuevo período presidencial. Su franja comenzó el 5 de septiembre de 1988 y fue transmitida en cadena nacional, junto con la de la opción contraria.",
        "blurb": "El espacio televisivo que promovió la continuidad de Pinochet.",
        "source": "https://www.chilevision.cl/noticias/nacional/a-exactos-30-anos-revive-el-primer-capitulo-de-la-franja-del-no-y-tambien-la-del-si/",
        "remote": "https://media.chilevision.cl/2018/10/foto_0000000120181004204527_eldocumentaldelsi-768x432.png",
        "credit": "Chilevisión · imagen de su documental sobre la franja del Sí, uso como vista previa externa",
        "caption": "Imagen del documental de Chilevisión sobre la franja televisiva del Sí de 1988.",
        "rarity": "epic",
        "img": "",
        "emoji": "🗳️"
      },
      {
        "name": "Franja del No (1988)",
        "bio": "La opción No usó su espacio televisivo para promover el rechazo a un nuevo período de Pinochet. Patricio Bañados presentó la primera emisión, y el arcoíris y la canción «Chile, la alegría ya viene» se volvieron distintivos de la campaña.",
        "blurb": "La campaña televisiva del arcoíris y la alegría.",
        "source": "https://museopublicidad.udp.cl/exposiciones/si-no/15-minutos-en-quince-anos/",
        "remote": "https://i.ytimg.com/vi/_bzsW0YA3lU/hqdefault.jpg",
        "credit": "Museo de la Memoria y los Derechos Humanos · miniatura publicada en su canal de YouTube",
        "caption": "Vista previa del primer capítulo de la franja del No, conservado por el Museo de la Memoria y los Derechos Humanos.",
        "rarity": "epic",
        "img": "",
        "emoji": "🗳️"
      },
      {
        "name": "Gladys Marín",
        "bio": "Profesora y dirigente comunista, Gladys Marín fue diputada entre 1965 y 1973. Tras el golpe de Estado vivió el exilio, regresó clandestinamente a Chile en 1978 y años después dirigió el Partido Comunista.",
        "blurb": "Diputada y dirigente comunista, del exilio al retorno.",
        "source": "https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Gladys_del_Carmen_Mar%C3%ADn_Millie",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Gladys_Mar%C3%ADn.jpg/960px-Gladys_Mar%C3%ADn.jpg",
        "credit": "Autor no identificado / Biblioteca del Congreso Nacional de Chile · CC BY 3.0 Chile (https://creativecommons.org/licenses/by/3.0/cl/)",
        "caption": "Retrato de Gladys Marín conservado por la Biblioteca del Congreso Nacional.",
        "rarity": "legendary",
        "img": "",
        "emoji": "🗳️",
        "fit": "portrait",
        "focus": "47% 9%"
      },
      {
        "name": "Patricia Maldonado",
        "bio": "Cantante y figura de la televisión chilena, Patricia Maldonado hizo público su respaldo a la opción Sí en el plebiscito de 1988. Su trayectoria en el espectáculo incluyó música y, más adelante, programas de conversación televisiva.",
        "blurb": "Cantante y figura televisiva que respaldó públicamente el Sí.",
        "source": "https://www.24horas.cl/politica/a25anosdelplebiscito/que-opcion-apoyaron-los-famosos-en-el-plebiscito-de-1988-874583",
        "credit": "Biblioteca del Congreso Nacional de Chile / Wikimedia Commons · CC BY 3.0 Chile (https://creativecommons.org/licenses/by/3.0/cl/) · recorte de https://commons.wikimedia.org/wiki/File:Sergio_Diez,_junto_a_Augusto_Pinochet_y_Patricia_Maldonado.jpg",
        "caption": "Recorte del retrato de Patricia Maldonado en una fotografía de la década de 1980; no es un fotograma de la franja.",
        "rarity": "rare",
        "remote": "",
        "img": "imagenes/historia-nueva/11-4.webp",
        "emoji": "🗳️",
        "fit": "portrait",
        "focus": "51% 8%"
      },
      {
        "name": "Genaro Arriagada",
        "bio": "Genaro Arriagada fue secretario ejecutivo del Comando por el No en 1988. Desde ese rol coordinó el trabajo de la campaña opositora, que combinó propaganda televisiva, organización territorial y seguimiento de la votación.",
        "blurb": "Secretario ejecutivo del Comando por el No.",
        "source": "https://www.cooperativa.cl/noticias/pais/politica/5-de-octubre/genaro-arriagada-el-triunfo-del-no-significo-recuperar-la-dignidad/2013-10-04/093119.html",
        "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Arriagada%2C_Genaro_-FILSA_20171104_fRF03.jpg/500px-Arriagada%2C_Genaro_-FILSA_20171104_fRF03.jpg",
        "credit": "Rodrigo Fernández / Wikimedia Commons · CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)",
        "caption": "Genaro Arriagada en la Feria Internacional del Libro de Santiago, 2017. Retrato posterior al plebiscito.",
        "rarity": "epic",
        "img": "",
        "emoji": "🗳️",
        "fit": "portrait",
        "focus": "63% 4%"
      },
      {
        "name": "Sergio Fernández Fernández",
        "bio": "Ministro del Interior entre 1987 y 1988, Sergio Fernández Fernández estuvo a cargo de conducir la realización del plebiscito desde el gobierno. Tras el triunfo del No renunció al ministerio el 21 de octubre de 1988.",
        "blurb": "Ministro del Interior cuando se realizó el plebiscito.",
        "source": "https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Sergio_Fern%C3%A1ndez_Fern%C3%A1ndez",
        "credit": "Biblioteca del Congreso Nacional de Chile / Wikimedia Commons · CC BY 3.0 Chile (https://creativecommons.org/licenses/by/3.0/cl/) · recorte de https://commons.wikimedia.org/wiki/File:Senadores_designados_1990-1998.jpg",
        "caption": "Sergio Fernández Fernández en la fotografía de senadores designados del período 1990–1998. Recorte de un retrato posterior al plebiscito.",
        "rarity": "epic",
        "remote": "",
        "img": "imagenes/historia-nueva/11-6.webp",
        "emoji": "🗳️",
        "fit": "portrait",
        "focus": "51% 10%"
      }
    ]
  }
];
