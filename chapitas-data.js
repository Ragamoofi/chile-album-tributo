/* Motivos elegidos de la colección, uno distinto por sección. */
const CHAPITA_SELECTION={
  "chile-en-el-mundo": 1208, // Pedro Pascal
  "tribus-urbanas-de-chile": 1151, // Punks
  "chile-se-conecto": 1163, // Fotolog
  "el-chile-que-ya-no-esta": 1167, // Videoclub de barrio
  "tallas-que-quedaron-para-siempre": 1179, // Chile antes de Chile: imagen del puzle
  "historias-de-amor-y-desamor": 1188, // Estrechez de corazón
  "chile-en-vinetas": 1191, // Condorito
  "las-16-regiones": 15,
  "paisajes-magicos": 16,
  "ciudades-y-rincones": 40,
  "volcanes-rios-y-lagos": 64,
  "mamiferos-de-chile": 80,
  "aves-de-chile": 104,
  "mar-y-bichos": 132,
  "flora-nativa": 140,
  "cocina-chilena": 168,
  "dulces-y-bebidas": 200,
  "fiestas-y-tradiciones": 225,
  "pueblos-originarios": 248,
  "mitos-y-leyendas": 274,
  "historia-de-chile": 308,
  "arte-letras-y-ciencia": 328,
  "deportes": 354,
  "musica-y-folclore": 374,
  "chilenismos": 392,
  "barrio-y-juegos": 416,
  "riqueza-y-cielo": 445,
  "records-y-curiosidades": 469,
  "tesoros-de-chile": 480,
  "momentos-de-chile": 505,
  "momentos-de-la-tele-y-la-farandula": 520,
  "teleseries-y-miniseries": 546,
  "programas-clasicos": 558,
  "personajes-de-chile": 579,
  "rostros-de-tv-y-farandula": 591,
  "personajes-virales-de-chile": 604,
  "series-dramaticas": 628,
  "comedia-policial-y-series-juveniles": 634,
  "realities-de-chile": 647,
  "infantil-y-animacion-chilena": 654,
  "musica-chilena": 682,
  "clubes-de-primera-a-2026": 767,
  "clubes-del-ascenso-2026": 781,
  "la-roja-bicampeona": 797,
  "otros-cracks-de-la-roja": 807,
  "leyendas-de-seleccion": 813,
  "referentes-de-otras-epocas": 817,
  "idolos-del-campeonato-chileno": 822,
  "la-roja-femenina": 830,
  "arica-y-tarapaca": 838,
  "antofagasta-y-atacama": 842,
  "coquimbo-y-valparaiso": 848,
  "santiago-o-higgins-y-maule": 854,
  "nuble-biobio-y-la-araucania": 862,
  "los-rios-y-los-lagos": 871,
  "aysen-y-magallanes": 874,
  "chile-insular": 883,
  "de-las-primeras-huellas-a-la-colonia": 892,
  "republica-escuela-y-ciudadania": 899,
  "trabajo-y-transformaciones-sociales": 909,
  "lenguas-y-memorias-vivas": 913,
  "cine-chileno-primeras-decadas": 916,
  "cine-chileno-nuevas-miradas": 926,
  "letras-historietas-y-grafica": 928,
  "artes-y-oficios-que-se-transmiten": 934,
  "ecosistemas-de-chile": 941,
  "fauna-poco-vista": 946,
  "ciencia-hecha-en-chile": 952,
  "cuando-se-mueve-el-suelo": 961,
  "el-chile-que-se-mueve": 967,
  "oficios-de-barrio-y-de-costa": 970,
  "cocinas-y-mesas-regionales": 979,
  "sonidos-de-comunidades": 984,
  "tele-y-farandula-caras-y-oficios": 988,
  "pantalla-y-farandula-recuerdos": 1000,
  "deportes-mas-alla-del-futbol": 1006,
  "deporte-paralimpico-y-comunitario": 1007,
  "la-radio-chilena": 1013,
  "presidentes-del-siglo-xix": 1023,
  "presidentes-del-siglo-xx": 1027,
  "ideas-y-lideres-de-los-anos-sesenta-y-setenta": 1032,
  "las-fuerzas-armadas-y-la-dictadura": 1037,
  "del-gobierno-de-allende-a-la-dictadura": 1044,
  "personas-memoria-y-derechos-humanos": 1052,
  "organizacion-social-durante-la-dictadura": 1057,
  "figuras-de-la-transicion": 1061,
  "acuerdos-elecciones-y-memoria": 1072,
  "trabajo-ciudadania-y-movimientos-sociales": 1074,
  "el-si-el-no-y-sus-voces": 1081,
  "humoristas-de-chile": 1085,
  "dulces-iconicos-de-chile": 1108
};
const CHAPITA_BUCKETS=[
  [
    "Naturaleza",
    [
      "volcanes-rios-y-lagos",
      "mamiferos-de-chile",
      "aves-de-chile",
      "mar-y-bichos",
      "flora-nativa",
      "ecosistemas-de-chile",
      "fauna-poco-vista",
      "cuando-se-mueve-el-suelo"
    ]
  ],
  [
    "Regiones y paisajes",
    [
      "las-16-regiones",
      "paisajes-magicos",
      "ciudades-y-rincones",
      "riqueza-y-cielo",
      "records-y-curiosidades",
      "tesoros-de-chile",
      "arica-y-tarapaca",
      "antofagasta-y-atacama",
      "coquimbo-y-valparaiso",
      "santiago-o-higgins-y-maule",
      "nuble-biobio-y-la-araucania",
      "los-rios-y-los-lagos",
      "aysen-y-magallanes",
      "chile-insular",
      "el-chile-que-se-mueve"
    ]
  ],
  [
    "Sabores y tradiciones",
    [
      "cocina-chilena",
      "dulces-y-bebidas",
      "dulces-iconicos-de-chile",
      "fiestas-y-tradiciones",
      "pueblos-originarios",
      "mitos-y-leyendas",
      "musica-y-folclore",
      "chilenismos",
      "barrio-y-juegos",
      "lenguas-y-memorias-vivas",
      "artes-y-oficios-que-se-transmiten",
      "oficios-de-barrio-y-de-costa",
      "cocinas-y-mesas-regionales",
      "sonidos-de-comunidades"
    ]
  ],
  [
    "Arte, ciencia y radio",
    [
      "arte-letras-y-ciencia",
      "personajes-de-chile",
      "musica-chilena",
      "cine-chileno-primeras-decadas",
      "cine-chileno-nuevas-miradas",
      "letras-historietas-y-grafica",
      "ciencia-hecha-en-chile",
      "la-radio-chilena"
    ]
  ],
  [
    "Tele y cultura popular",
    [
      "momentos-de-la-tele-y-la-farandula",
      "teleseries-y-miniseries",
      "programas-clasicos",
      "humoristas-de-chile",
      "rostros-de-tv-y-farandula",
      "personajes-virales-de-chile",
      "series-dramaticas",
      "comedia-policial-y-series-juveniles",
      "realities-de-chile",
      "infantil-y-animacion-chilena",
      "tele-y-farandula-caras-y-oficios",
      "pantalla-y-farandula-recuerdos"
    ]
  ],
  [
    "Deportes",
    [
      "deportes",
      "clubes-de-primera-a-2026",
      "clubes-del-ascenso-2026",
      "la-roja-bicampeona",
      "otros-cracks-de-la-roja",
      "leyendas-de-seleccion",
      "referentes-de-otras-epocas",
      "idolos-del-campeonato-chileno",
      "la-roja-femenina",
      "deportes-mas-alla-del-futbol",
      "deporte-paralimpico-y-comunitario"
    ]
  ],
  [
    "Historia y sociedad",
    [
      "historia-de-chile",
      "momentos-de-chile",
      "de-las-primeras-huellas-a-la-colonia",
      "republica-escuela-y-ciudadania",
      "trabajo-y-transformaciones-sociales",
      "presidentes-del-siglo-xix",
      "presidentes-del-siglo-xx",
      "ideas-y-lideres-de-los-anos-sesenta-y-setenta",
      "las-fuerzas-armadas-y-la-dictadura",
      "del-gobierno-de-allende-a-la-dictadura",
      "personas-memoria-y-derechos-humanos",
      "organizacion-social-durante-la-dictadura",
      "figuras-de-la-transicion",
      "acuerdos-elecciones-y-memoria",
      "trabajo-ciudadania-y-movimientos-sociales",
      "el-si-el-no-y-sus-voces"
    ]
  ],
  ["Cultura popular chilena", ["tribus-urbanas-de-chile", "chile-se-conecto", "el-chile-que-ya-no-esta", "tallas-que-quedaron-para-siempre", "historias-de-amor-y-desamor", "chile-en-vinetas"]],
  ["Chile en el mundo", ["chile-en-el-mundo"]]
];

const CHAPITA_CLEAR_PREVIEWS=new Set(CHAPITA_BUCKETS.find(([name])=>name==="Cultura popular chilena")?.[1]||[]);
