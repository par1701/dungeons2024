import { useState, useEffect } from "react";

// ─── Datos del sistema ────────────────────────────────────────────────────────

const HABS = [
  { id: "acrobacia",      nombre: "Acrobacias",           attr: "des" },
  { id: "trato_animales", nombre: "Trato con animales",  attr: "sab" },
  { id: "arcanos",        nombre: "Conocimiento arcano",             attr: "int" },
  { id: "atletismo",      nombre: "Atletismo",           attr: "fue" },
  { id: "engano",         nombre: "Engaño",              attr: "car" },
  { id: "historia",       nombre: "Historia",            attr: "int" },
  { id: "perspicacia",    nombre: "Perspicacia",         attr: "sab" },
  { id: "intimidacion",   nombre: "Intimidación",        attr: "car" },
  { id: "investigacion",  nombre: "Investigación",       attr: "int" },
  { id: "medicina",       nombre: "Medicina",            attr: "sab" },
  { id: "naturaleza",     nombre: "Naturaleza",          attr: "int" },
  { id: "percepcion",     nombre: "Percepción",          attr: "sab" },
  { id: "actuacion",      nombre: "Interpretación",           attr: "car" },
  { id: "persuasion",     nombre: "Persuasión",          attr: "car" },
  { id: "religion",       nombre: "Religión",            attr: "int" },
  { id: "juego_manos",    nombre: "Juego de manos",      attr: "des" },
  { id: "sigilo",         nombre: "Sigilo",              attr: "des" },
  { id: "supervivencia",  nombre: "Supervivencia",       attr: "sab" },
];

const ATTRS = ["fue", "des", "con", "int", "sab", "car"];
const ATTR_NOMBRE = { fue: "Fuerza", des: "Destreza", con: "Constitución", int: "Inteligencia", sab: "Sabiduría", car: "Carisma" };
const ATTR_CORTO  = { fue: "FUE",    des: "DES",      con: "CON",          int: "INT",          sab: "SAB",       car: "CAR" };

// Especies de las reglas de 2024: PHB 2024 y Eberron: Forja del Artificiero
// (Replicante y Cambiante: nombres oficiales de Monstruos del Multiverso ES; Forjado: trad. no oficial)
const ESPECIES = [
  // ── PHB 2024 (especie y linaje) ──────────────────────
  "Aasimar",
  "Dracónido (Azul)",
  "Dracónido (Blanco)",
  "Dracónido (Bronce)",
  "Dracónido (Cobre)",
  "Dracónido (Negro)",
  "Dracónido (Oro)",
  "Dracónido (Oropel)",
  "Dracónido (Plata)",
  "Dracónido (Rojo)",
  "Dracónido (Verde)",
  "Elfo (Alto Elfo)",
  "Elfo (Drow)",
  "Elfo (Elfo de los Bosques)",
  "Enano",
  "Gnomo (Gnomo de las Rocas)",
  "Gnomo (Gnomo de los Bosques)",
  "Goliat (Gigante de Escarcha)",
  "Goliat (Gigante de Fuego)",
  "Goliat (Gigante de las Colinas)",
  "Goliat (Gigante de las Nubes)",
  "Goliat (Gigante de Piedra)",
  "Goliat (Gigante de las Tormentas)",
  "Humano",
  "Mediano",
  "Orco",
  "Tiefling (Abisal)",
  "Tiefling (Ctónico)",
  "Tiefling (Infernal)",
  // ── Eberron: Forja del Artificiero (2025) ────────────
  "Cambiante",
  "Forjado",
  "Kalashtar",
  "Khoravar",
  "Replicante",
  // ── Ravenloft: The Horror Within (trad. no oficial) ──
  "Dhampiro",
  "Sangre bruja",
  "Lupino",
  "Renacido",
  // ── Otra ─────────────────────────────────────────────
  "Otra",
];

const CLASES = [
  // PHB 2024
  "Bárbaro",
  "Bardo",
  "Brujo",
  "Clérigo",
  "Druida",
  "Explorador",
  "Guerrero",
  "Hechicero",
  "Mago",
  "Monje",
  "Paladín",
  "Pícaro",
  // Tasha's Cauldron of Everything
  "Artífice",
];

const TRASFONDOS = [
  // ── PHB 2024 ─────────────────────────────────────────
  "Acólito",
  "Animador",
  "Artesano",
  "Campesino",
  "Charlatán",
  "Comerciante",
  "Criminal",
  "Ermitaño",
  "Erudito",
  "Escriba",
  "Guardia",
  "Guía",
  "Marinero",
  "Noble",
  "Soldado",
  "Vagabundo",
  // ── Héroes de Faerûn ─────────────────────────────────
  "Arpista",
  "Caballero del Guantelete",
  "Cuidador del Enclave Esmeralda",
  "Errante rashemí",
  "Escudero del Dragón Púrpura",
  "Expulsado de los Amos de las Sombras",
  "Filibustero chondathano",
  "Guardián de los mythales",
  "Iniciado en el Fuego Mágico",
  "Ladrón de tumbas mulhorandín",
  "Mercenario de los Zhentarim",
  "Mercenario del Puño Ardiente",
  "Morador de tierras sin magia",
  "Peregrino de los Manantiales Lunares",
  "Pescador en hielo",
  "Sectario del Dragón",
  "Tocado por un genio",
  "Vasallo de la Alianza de los Lores",
  // ── Arcana Unleashed (trad. no oficial) ──────────────
  "Agente de la Novena Pluma",
  "Espía del Cónclave Enjoyado",
  "Experimento del Alba Cósmica",
  "Recluta del Pacto de la Tumba",
  "Cazatormentas del Crisol",
  "Adiestrador de Familiares",
  "Iniciado de los Tejedores del Horizonte",
  "Artista del Circo Fantasmal",
  "Aprendiz de Vidente",
  "Pupilo de las Manos Protectoras",
  // ── Eberron: Forja del Artificiero (trad. no oficial) 
  "Heredero Aberrante",
  "Arqueólogo",
  "Agente de una Casa",
  "Heredero de la Casa Cannith",
  "Heredero de la Casa Deneith",
  "Heredero de la Casa Ghallanda",
  "Heredero de la Casa Jorasco",
  "Heredero de la Casa Kundarak",
  "Heredero de la Casa Lyrandar",
  "Heredero de la Casa Medani",
  "Heredero de la Casa Orien",
  "Heredero de la Casa Phiarlan",
  "Heredero de la Casa Sivis",
  "Heredero de la Casa Tharashk",
  "Heredero de la Casa Thuranni",
  "Heredero de la Casa Vadalis",
  "Inquisitivo",
  // ── Ravenloft: The Horror Within (trad. no oficial) ──
  "Alma atormentada",
  "Investigador",
  "Errante de la niebla",
  "Médium",
];
const ALINEAMIENTOS = ["Legal bueno","Neutral bueno","Caótico bueno","Legal neutral","Neutral verdadero","Caótico neutral","Legal malvado","Neutral malvado","Caótico malvado"];
const DADO_CLASE = {
  "Bárbaro": "d12", "Bardo": "d8", "Brujo": "d8", "Clérigo": "d8",
  "Druida": "d8", "Explorador": "d10", "Guerrero": "d10", "Hechicero": "d6",
  "Mago": "d6", "Monje": "d8", "Paladín": "d10", "Pícaro": "d8",
  "Artífice": "d8",
};

// ops: IDs de habilidades elegibles | null = cualquiera | n: número a elegir
const PROF_CLASE = {
  "Bárbaro":    { salv:["fue","con"], ops:["trato_animales","atletismo","intimidacion","naturaleza","percepcion","supervivencia"], n:2 },
  "Bardo":      { salv:["des","car"], ops:null, n:3 },
  "Brujo":      { salv:["sab","car"], ops:["arcanos","engano","historia","intimidacion","investigacion","naturaleza","religion"], n:2 },
  "Clérigo":    { salv:["sab","car"], ops:["historia","perspicacia","medicina","persuasion","religion"], n:2 },
  "Druida":     { salv:["int","sab"], ops:["arcanos","trato_animales","perspicacia","medicina","naturaleza","percepcion","religion","supervivencia"], n:2 },
  "Explorador": { salv:["fue","des"], ops:["trato_animales","atletismo","perspicacia","investigacion","naturaleza","percepcion","sigilo","supervivencia"], n:3 },
  "Guerrero":   { salv:["fue","con"], ops:["acrobacia","trato_animales","atletismo","historia","perspicacia","intimidacion","percepcion","supervivencia"], n:2 },
  "Hechicero":  { salv:["con","car"], ops:["arcanos","engano","perspicacia","intimidacion","persuasion","religion"], n:2 },
  "Mago":       { salv:["int","sab"], ops:["arcanos","historia","perspicacia","investigacion","medicina","religion"], n:2 },
  "Monje":      { salv:["fue","des"], ops:["acrobacia","atletismo","historia","perspicacia","religion","sigilo"], n:2 },
  "Paladín":    { salv:["sab","car"], ops:["atletismo","perspicacia","intimidacion","medicina","persuasion","religion"], n:2 },
  "Pícaro":     { salv:["des","int"], ops:["acrobacia","atletismo","engano","perspicacia","intimidacion","investigacion","percepcion","actuacion","persuasion","juego_manos","sigilo"], n:4 },
  "Artífice":{ salv:["con","int"], ops:["arcanos","historia","investigacion","medicina","naturaleza","percepcion","juego_manos"], n:2 },
};
const MAESTRIAS    = ["—","Debilitar","Derribar","Empujar","Hender","Mellar","Molestar","Ralentizar","Rozar"];

// Subclases de las reglas de 2024 (✦ = PHB 2024; después, Héroes de Faerûn, Eberron: Forja del Artificiero
// y Arcana Unleashed — estas últimas con traducción no oficial)
const SUBCLASES = {
  "Bárbaro": [
    "✦ Senda del Árbol del Mundo",
    "✦ Senda del Berserker",
    "✦ Senda del Corazón Salvaje",
    "✦ Senda del Fanático",
  ],
  "Bardo": [
    "✦ Colegio de la Danza",
    "✦ Colegio del Conocimiento",
    "✦ Colegio del Glamour",
    "✦ Colegio del Valor",
    "Colegio de la Luna",
    "Colegio de los Espíritus",
  ],
  "Brujo": [
    "✦ Patrón Celestial",
    "✦ Patrón Feérico",
    "✦ Patrón Infernal",
    "✦ Patrón Primigenio",
    "Patrón Vestigio",
    "Patrón No Muerto",
  ],
  "Clérigo": [
    "✦ Dominio de la Guerra",
    "✦ Dominio de la Luz",
    "✦ Dominio de la Vida",
    "✦ Dominio del Engaño",
    "Dominio del Conocimiento",
    "Dominio Arcano",
    "Dominio de la Tumba",
  ],
  "Druida": [
    "✦ Círculo de la Luna",
    "✦ Círculo de la Tierra",
    "✦ Círculo de las Estrellas",
    "✦ Círculo del Mar",
  ],
  "Explorador": [
    "✦ Acechador en la Penumbra",
    "✦ Cazador",
    "✦ Errante Feérico",
    "✦ Señor de las Bestias",
    "Caminante Invernal",
    "Guardián Hueco",
  ],
  "Guerrero": [
    "✦ Caballero Arcano",
    "✦ Campeón",
    "✦ Guerrero Psiónico",
    "✦ Maestro del Combate",
    "Abanderado",
    "Arquero Arcano",
  ],
  "Hechicero": [
    "✦ Hechicería Aberrante",
    "✦ Hechicería de Magia Salvaje",
    "✦ Hechicería Dracónica",
    "✦ Hechicería Mecánica",
    "Hechicería del Fuego Mágico",
    "Hechicería de las Sombras",
  ],
  "Mago": [
    "✦ Abjurador",
    "✦ Adivino",
    "✦ Evocador",
    "✦ Ilusionista",
    "Hojacantante",
    "Conjurador",
    "Encantador",
    "Nigromante",
    "Transmutador",
  ],
  "Monje": [
    "✦ Guerrero de la Mano Abierta",
    "✦ Guerrero de la Misericordia",
    "✦ Guerrero de la Sombra",
    "✦ Guerrero de los Elementos",
    "Guerrero de las Artes Místicas",
  ],
  "Paladín": [
    "✦ Juramento de Entrega",
    "✦ Juramento de Gloria",
    "✦ Juramento de los Antiguos",
    "✦ Juramento de Venganza",
    "Juramento de los genios nobles",
  ],
  "Pícaro": [
    "✦ Asesino",
    "✦ Embaucador Arcano",
    "✦ Ladrón",
    "✦ Rebanaalmas",
    "Vástago de los Tres",
    "Fantasma",
  ],
  "Artífice": [
    "Alquimista",
    "Armero",
    "Artillero",
    "Herrero de Batalla",
    "Cartógrafo",
    "Reanimador",
  ],
};



// Dotes de las reglas de 2024 (✦ = Origen | ★ = Don épico | dotes de estilo de combate = Estilo de combate | sin marca = General)
// Fuentes: PHB 2024, Héroes de Faerûn, Arcana Unleashed y Eberron: Forja del Artificiero
const DOTES_PHB = [
  // ══ Origen (nivel 1, por trasfondo) ══════════════════
  // PHB 2024
  "✦ Afortunado",
  "✦ Alerta",
  "✦ Atacante salvaje",
  "✦ Duro",
  "✦ Fabricante",
  "✦ Habilidoso",
  "✦ Iniciado en la magia (clérigo)",
  "✦ Iniciado en la magia (druida)",
  "✦ Iniciado en la magia (mago)",
  "✦ Matón de taberna",
  "✦ Músico",
  "✦ Sanador",
  // Héroes de Faerûn
  "✦ Agente de la Alianza de los Lores",
  "✦ Agente de los Arpistas",
  "✦ Aprendiz del Dragón Púrpura",
  "✦ Chispa del fuego mágico",
  "✦ Iniciado del Culto del Dragón",
  "✦ Novato del Guantelete",
  "✦ Principiante del Enclave Esmeralda",
  "✦ Rufián de los Zhentarim",
  // Arcana Unleashed (trad. no oficial)
  "✦ Artista Arcano",
  "✦ Elocuencia Arcana",
  "✦ Infiltrado Arcano",
  "✦ Presagios Arcanos",
  "✦ Sobrecarga Arcana",
  "✦ Salvaguarda Arcana",
  "✦ Enterrador Arcano",
  "✦ Amigo Familiar",
  "✦ Saltaportales",
  "✦ Anatomía Transmutada",
  // Eberron: Forja del Artificiero (trad. no oficial)
  "✦ Marca Aberrante",
  "✦ Marca de Detección",
  "✦ Marca de Hallazgo",
  "✦ Marca de Adiestramiento",
  "✦ Marca de Sanación",
  "✦ Marca de Hospitalidad",
  "✦ Marca de Creación",
  "✦ Marca de Paso",
  "✦ Marca de Escritura",
  "✦ Marca de Centinela",
  "✦ Marca de Sombra",
  "✦ Marca de Tormenta",
  "✦ Marca de Protección",
  // ══ Generales (nivel 4+) ═════════════════════════════
  // PHB 2024
  "Acechador",
  "Actor",
  "Apresador",
  "Atacante a la carga",
  "Atleta",
  "Azote de magos",
  "Centinela",
  "Chef",
  "Combatiente con dos armas",
  "Combatiente montado",
  "Duelista defensivo",
  "Entrenamiento con armas marciales",
  "Envenenador",
  "Experto en ballestas",
  "Experto en habilidades",
  "Influencia feérica",
  "Influencia sombría",
  "Lanzador en combate",
  "Lanzador preciso",
  "Lanzador ritual",
  "Líder inspirador",
  "Ligeramente acorazado",
  "Maestro de armas",
  "Maestro en armaduras medias",
  "Maestro en armaduras pesadas",
  "Maestro en armas de asta",
  "Maestro en armas pesadas",
  "Maestro en escudos",
  "Mejora de característica",
  "Mente aguda",
  "Moderadamente acorazado",
  "Muy acorazado",
  "Observador",
  "Perforador",
  "Rebanador",
  "Resiliente",
  "Resistente",
  "Telepático",
  "Telequinético",
  "Tirador de primera",
  "Triturador",
  "Veloz",
  "Versado en un elemento",
  // Héroes de Faerûn
  "Colaboración de los Arpistas",
  "Comandante del Dragón Púrpura",
  "Conjurador de frío",
  "Determinación señorial",
  "Dracoseñalado",
  "Embaucador feérico",
  "Justicia callejera",
  "Magia de genio",
  "Magia del Enclave",
  "Resistencia de la Orden",
  "Tácticas de los Zhentarim",
  "Tocado por los mythales",
  "Versado en el fuego mágico",
  // Arcana Unleashed (trad. no oficial)
  "Adepto en Abjuración",
  "Adepto en Conjuración",
  "Adepto en Adivinación",
  "Adepto en Encantamiento",
  "Adepto en Evocación",
  "Adepto en Ilusionismo",
  "Adepto en Nigromancia",
  "Adepto en Transmutación",
  "Conocedor de la Magia",
  "Familiar Elemental",
  "Familiar de Otro Mundo",
  "Familiar Sanador",
  "Familiar Belicoso",
  "Resistente a Conjuros",
  "Subterfugio Mágico",
  // Eberron: Forja del Artificiero (trad. no oficial)
  "Marca Aberrante Mayor",
  "Marca Mayor de Detección",
  "Marca Mayor de Hallazgo",
  "Marca Mayor de Adiestramiento",
  "Marca Mayor de Sanación",
  "Marca Mayor de Hospitalidad",
  "Marca Mayor de Creación",
  "Marca Mayor de Paso",
  "Marca Mayor de Escritura",
  "Marca Mayor de Centinela",
  "Marca Mayor de Sombra",
  "Marca Mayor de Tormenta",
  "Marca Mayor de Protección",
  "Marca de Dragón Potente",
  // ══ Estilos de combate ═══════════════════════════════
  // PHB 2024
  "Combate con armas a dos manos",
  "Combate con armas arrojadizas",
  "Combate con dos armas",
  "Combate sin armas",
  "Defensa",
  "Duelo",
  "Intercepción",
  "Lucha a ciegas",
  "Protección",
  "Tiro con arco",
  // Arcana Unleashed (trad. no oficial)
  "Guerrero arcano",
  // Ravenloft: The Horror Within (trad. no oficial)
  "✦ Ojo avizor",
  "✦ Superviviente",
  // ══ Dones épicos (nivel 19+) ═════════════════════════
  // PHB 2024
  "★ Don de la fortaleza",
  "★ Don de la habilidad",
  "★ Don de la pericia en combate",
  "★ Don de la recuperación",
  "★ Don de la resistencia a energías",
  "★ Don de la velocidad",
  "★ Don de la visión verdadera",
  "★ Don del ataque imparable",
  "★ Don del destino",
  "★ Don del espíritu de la noche",
  "★ Don del recuerdo de conjuros",
  "★ Don del viaje dimensional",
  // Héroes de Faerûn
  "★ Don de la absorción de almas",
  "★ Don de la comunicación",
  "★ Don de la furia de la tormenta",
  "★ Don de la resistencia desesperada",
  "★ Don de la salud plena",
  "★ Don de las formas fluidas",
  "★ Don del derramamiento de sangre",
  "★ Don del dominio de los venenos",
  "★ Don del favor de la fortuna",
  "★ Don del fulgor exquisito",
  "★ Don del jolgorio",
  "★ Don del sol brillante",
  "★ Don del terror",
  // Arcana Unleashed (trad. no oficial)
  "★ Don del Poder Mágico Desbordante",
  "★ Don de la Maestría en una Escuela de Magia",
  "★ Don de la Mente de Hierro",
  // Eberron: Forja del Artificiero (trad. no oficial)
  "★ Don de Siberys",
  // Ravenloft: Dones oscuros (trad. no oficial)
  "Anatomía aberrante",
  "Eco del alma",
  "Susurros reunidos",
  "Sombra viviente",
  "Caminante de la niebla",
  "Segunda piel",
  "Ser simbiótico",
  "Toque de la muerte",
  "Vigilantes",
];

// Beneficios (nombres oficiales de cada libro) y mejora de característica de cada dote
const DATOS_DOTE = {
  "✦ Afortunado": { desc: "Tienes tantos puntos de suerte como tu bonificador por competencia (se recuperan con un descanso largo). Gasta 1 para tener ventaja en una prueba con d20 tuya, o para imponer desventaja a una tirada de ataque contra ti.", asi: null },
  "✦ Alerta": { desc: "Sumas tu bonificador por competencia a la iniciativa. Justo después de tirarla, puedes intercambiar tu iniciativa con un aliado voluntario (ninguno de los dos incapacitado).", asi: null },
  "✦ Atacante salvaje": { desc: "Una vez por turno, al acertar con un arma, tira dos veces los dados de daño del arma y usa el resultado que prefieras.", asi: null },
  "✦ Duro": { desc: "Tus PG máximos aumentan el doble de tu nivel de personaje al obtenerla, y +2 cada vez que subes de nivel.", asi: null },
  "✦ Fabricante": { desc: "Competencia con tres herramientas de artesano de la tabla de Fabricación rápida. 20 % de descuento al comprar objetos no mágicos. Tras un descanso largo, con las herramientas adecuadas, fabricas un objeto que dura hasta el siguiente descanso largo: albañil (polipasto), alfarero (jarro, lámpara), carpintero (antorcha, escalera), curtidor (bolsa, estuche), ebanista (bastón, garrote, garrote grande), herrero (abrojos, bolas de metal, cubo, garfio de escalada, olla de hierro), manitas (campana, pala, yesquero), tejedor (cesta, cuerda, red, tienda).", asi: null },
  "✦ Habilidoso": { desc: "Competencia en tres habilidades o herramientas, en cualquier combinación. Repetible.", asi: null },
  "✦ Iniciado en la magia (clérigo)": { desc: "Aprendes dos trucos y un conjuro de nivel 1 de clérigo (aptitud: Int, Sab o Car). El conjuro está siempre preparado; lo lanzas una vez gratis por descanso largo y también con espacios. Al subir de nivel puedes cambiar uno por otro de la misma lista y nivel. Repetible con otra lista.", asi: null },
  "✦ Iniciado en la magia (druida)": { desc: "Aprendes dos trucos y un conjuro de nivel 1 de druida (aptitud: Int, Sab o Car). El conjuro está siempre preparado; lo lanzas una vez gratis por descanso largo y también con espacios. Al subir de nivel puedes cambiar uno por otro de la misma lista y nivel. Repetible con otra lista.", asi: null },
  "✦ Iniciado en la magia (mago)": { desc: "Aprendes dos trucos y un conjuro de nivel 1 de mago (aptitud: Int, Sab o Car). El conjuro está siempre preparado; lo lanzas una vez gratis por descanso largo y también con espacios. Al subir de nivel puedes cambiar uno por otro de la misma lista y nivel. Repetible con otra lista.", asi: null },
  "✦ Matón de taberna": { desc: "Tu ataque sin armas causa 1d4 + mod. Fue contundente y repites los 1 en sus dados de daño. Competencia con armas improvisadas. Una vez por turno, al acertar un ataque sin armas con la acción de Atacar, además de dañar puedes empujar al objetivo 1,5 m.", asi: null },
  "✦ Músico": { desc: "Competencia con tres instrumentos. Al terminar un descanso corto o largo, tocando un instrumento que domines, das inspiración heroica a tantos aliados que te oigan como tu bonificador por competencia.", asi: null },
  "✦ Sanador": { desc: "Con útiles de sanador, como acción de utilizar gastas un uso y tratas a una criatura a 1,5 m: gasta un dado de golpe, lo tiras y recupera el resultado + tu competencia. Repites los 1 en los dados de curación de conjuros y de este rasgo.", asi: null },
  "✦ Agente de la Alianza de los Lores": { desc: "Una vez por turno, al hacer un crítico, un aliado a 9 m que te vea u oiga y no tenga inspiración heroica la gana. Cuando un enemigo que ves daña a un aliado a 1,5 m de ti, tienes ventaja en tu siguiente ataque contra él antes del final de tu siguiente turno.", asi: null },
  "✦ Agente de los Arpistas": { desc: "Conoces la jerga de ladrones. Competencia con un instrumento. Al usar la acción de ayudar en un ataque, el enemigo distraído puede estar a 9 m (en vez de 1,5 m) si te ve u oye.", asi: null },
  "✦ Aprendiz del Dragón Púrpura": { desc: "Competencia en Interpretación, Perspicacia o Persuasión. Al tirar iniciativa (sin estar incapacitado), tantas criaturas que veas a 9 m como tu competencia ganan inspiración heroica; una vez por descanso largo.", asi: null },
  "✦ Chispa del fuego mágico": { desc: "Una vez por turno, el daño que recibas de un conjuro o efecto mágico se reduce 1d4 (no si estás incapacitado). Aprendes llama sagrada (Int, Sab o Car) y puedes lanzarla como acción adicional tantas veces como tu competencia por descanso largo.", asi: null },
  "✦ Iniciado del Culto del Dragón": { desc: "Aprendes dracónico (u otro idioma si ya lo sabías). Acción de magia: una criatura que veas a 9 m hace salvación de Sab (CD 8 + mod. Sab + competencia) o queda asustada hasta el final de tu siguiente turno; si supera o al terminar, inmune 24 h. Una vez por descanso corto o largo, al asustar a una criatura ganas inspiración heroica si no la tienes.", asi: null },
  "✦ Novato del Guantelete": { desc: "Reacción: impides que un aliado a 1,5 m (no incapacitado) sea empujado o arrastrado. Al preparar una acción, el siguiente ataque contra ti antes de tu siguiente turno tiene desventaja.", asi: null },
  "✦ Principiante del Enclave Esmeralda": { desc: "Siempre tienes preparado hablar con los animales (Int, Sab o Car), lanzable con espacios; como ritual dura 8 horas. Al usar la acción de ayudar, intercambias posición con un aliado voluntario a 1,5 m sin provocar ataques de oportunidad.", asi: null },
  "✦ Rufián de los Zhentarim": { desc: "En los ataques de oportunidad tiras dos veces los dados de daño y eliges. Si tienes inspiración heroica al tirar iniciativa, puedes gastarla para que tú y tus aliados tengáis ventaja en esa iniciativa.", asi: null },
  "✦ Artista Arcano": { desc: "[Trad. no oficial] Aprendes ilusión menor (Int, Sab o Car). Una vez por descanso largo, al lanzar un conjuro de ilusionismo, un aliado a 9 m que te vea gana inspiración heroica.", asi: null },
  "✦ Elocuencia Arcana": { desc: "[Trad. no oficial] Aprendes burla dañina (Int, Sab o Car). En pruebas de Carisma (Engaño, Intimidación o Persuasión) sumas 1d4.", asi: null },
  "✦ Infiltrado Arcano": { desc: "[Trad. no oficial] Aprendes amistad (Int, Sab o Car). Usas Esquivar como acción adicional tantas veces como tu competencia por descanso largo.", asi: null },
  "✦ Presagios Arcanos": { desc: "[Trad. no oficial] Aprendes guía (Int, Sab o Car). Reacción cuando tú o una criatura que veas a 9 m falla una salvación: suma 1d4 (puede convertirla en éxito). Usos: competencia por descanso largo.", asi: null },
  "✦ Sobrecarga Arcana": { desc: "[Trad. no oficial] Aprendes descarga de fuego (Int, Sab o Car). Una vez por descanso largo, al dañar con un conjuro de evocación, sumas tu competencia a una tirada de daño.", asi: null },
  "✦ Salvaguarda Arcana": { desc: "[Trad. no oficial] Aprendes resistencia (Int, Sab o Car) y puedes lanzarla como acción adicional tantas veces como tu competencia por descanso largo. Al usar ayudar en una prueba de un aliado, este gana PG temporales iguales a tu competencia.", asi: null },
  "✦ Enterrador Arcano": { desc: "[Trad. no oficial] Aprendes un truco de nigromancia de clérigo o mago (Int, Sab o Car). +1d4 a tus pruebas de Inteligencia (Historia) y Sabiduría (Medicina). Una vez por descanso largo, al usar ayudar para estabilizar a una criatura a 0 PG, ganas inspiración heroica.", asi: null },
  "✦ Amigo Familiar": { desc: "[Trad. no oficial] Siempre tienes preparado encontrar familiar (Int, Sab o Car): una vez gratis y sin componentes materiales por descanso largo, o con espacios. Tu familiar gana PG (máximos y actuales) iguales al doble de tu nivel. Con el familiar a 1,5 m, ventaja en una prueba de habilidad en la que seas competente; usos: competencia por descanso largo.", asi: null },
  "✦ Saltaportales": { desc: "[Trad. no oficial] Resistencia a necrótico, psíquico o radiante (a elegir). Gastando 4,5 m de movimiento te teletransportas hasta 4,5 m a un espacio libre que veas; una vez por turno, tantas veces como tu competencia por descanso largo.", asi: null },
  "✦ Anatomía Transmutada": { desc: "[Trad. no oficial] +1,5 m de velocidad. Ventaja en salvaciones contra efectos que te cambien de forma contra tu voluntad. Reacción al fallar una salvación de Con: suma 1d4 (puede convertirla en éxito); usos: competencia por descanso largo.", asi: null },
  "✦ Marca Aberrante": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. Reacción al fallar una salvación de Con: suma 1d4 (una vez por descanso largo). Aprendes un truco de hechicero y tienes siempre preparado un conjuro de hechicero de nivel 1 (Constitución): una vez gratis por descanso corto o largo, o con espacios. Al lanzar ese conjuro puedes gastar un dado de golpe: si sale par, ganas esos PG temporales; si sale impar, una criatura a 9 m (no tú) sufre ese daño de fuerza (si no hay ninguna, lo sufres tú).", asi: null },
  "✦ Marca de Detección": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Investigación y Perspicacia. Siempre preparados detectar magia y detectar venenos y enfermedades (y ver invisibilidad desde nivel 3): cada uno una vez gratis por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 detectar el bien y el mal, identificar; 2 detectar pensamientos, detectar trampas; 3 clarividencia, indetectable; 4 ojo arcano, adivinación; 5 conocer las leyendas.", asi: null },
  "✦ Marca de Hallazgo": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Percepción y Supervivencia. Siempre preparado marca del cazador (y localizar objeto desde nivel 3): una vez gratis por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 fuego feérico, zancada prodigiosa; 2 localizar animales o plantas, clavo mental; 3 clarividencia, hablar con las plantas; 4 adivinación, localizar criatura; 5 comunión con la naturaleza.", asi: null },
  "✦ Marca de Adiestramiento": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Naturaleza y Trato con animales. Siempre preparados encantar animal y hablar con los animales: una vez gratis cada uno por descanso largo, o con espacios (Int, Sab o Car); desde nivel 3 también afectan a monstruosidades de Int 3 o menos. Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 orden imperiosa, encontrar familiar; 2 sentidos de la bestia, calmar emociones; 3 señal de esperanza, conjurar animales; 4 aura de vida, dominar bestia; 5 despertar.", asi: null },
  "✦ Marca de Sanación": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Medicina y a pruebas con útiles de herborista. Siempre preparado curar heridas (y restablecimiento menor desde nivel 3): una vez gratis por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 falsa vida, palabra de curación; 2 vigor arcano, plegaria de curación; 3 aura de vitalidad, palabra de curación en masa; 4 aura de vida, aura de pureza; 5 restablecimiento mayor.", asi: null },
  "✦ Marca de Hospitalidad": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Persuasión y a pruebas con suministros de cervecero o útiles de cocinero. Siempre preparados purificar comida y bebida y sirviente invisible (y calmar emociones desde nivel 3): una vez gratis cada uno por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 buenas bayas, dormir; 2 auxilio, potenciar característica; 3 crear comida y agua, pequeña choza de Leomund; 4 aura de pureza, sanctasanctórum privado de Mordenkainen; 5 consagrar.", asi: null },
  "✦ Marca de Creación": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Conocimiento arcano y a pruebas con herramientas de artesano. Aprendes reparar y siempre tienes preparado arma mágica: una vez gratis por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 identificar, disco flotante de Tenser; 2 llama permanente, arma espiritual; 3 conjurar descarga de proyectiles, arma elemental; 4 fabricar, moldear la piedra; 5 creación.", asi: null },
  "✦ Marca de Paso": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1,5 m de velocidad. +1d4 a Atletismo y Acrobacias. Siempre preparado paso brumoso: una vez gratis por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 retirada expeditiva, salto; 2 hallar corcel, pasar sin rastro; 3 desplazamiento, corcel fantasma; 4 puerta dimensional, libertad de movimiento; 5 círculo de teletransportación.", asi: null },
  "✦ Marca de Escritura": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Historia y a pruebas con suministros de calígrafo. Aprendes mensaje y siempre tienes preparado entender idiomas (y boca mágica desde nivel 3): una vez gratis por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 orden imperiosa, texto ilusorio; 2 mensajero animal, silencio; 3 recado, don de lenguas; 4 ojo arcano, confusión; 5 ensueño.", asi: null },
  "✦ Marca de Centinela": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Perspicacia y Percepción. Siempre preparado escudo: una vez gratis por descanso largo, o con espacios (Int, Sab o Car). Reacción cuando una criatura que ves a 1,5 m recibe un ataque que acierta: intercambiáis el sitio y el ataque te acierta a ti; usos: competencia por descanso largo. Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 duelo forzado, escudo de fe; 2 vínculo protector, zona de la verdad; 3 contrahechizo, protección contra energía; 4 guarda contra la muerte, guardián de la fe; 5 mano de Bigby.", asi: null },
  "✦ Marca de Sombra": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Sigilo e Interpretación. Aprendes ilusión menor y siempre tienes preparado invisibilidad: una vez gratis por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 disfrazarse, imagen silenciosa; 2 oscuridad, pasar sin rastro; 3 clarividencia, imagen mayor; 4 invisibilidad mejorada, terreno alucinatorio; 5 engañar.", asi: null },
  "✦ Marca de Tormenta": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Acrobacias y a pruebas con herramientas de navegante. Resistencia al relámpago. Aprendes tronar y, desde nivel 3, siempre tienes preparado ráfaga de viento: una vez gratis por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 caída de pluma, nube de oscurecimiento; 2 levitar, hacer añicos; 3 tormenta de aguanieve, muro de viento; 4 conjurar elementales menores, controlar agua; 5 conjurar elemental.", asi: null },
  "✦ Marca de Protección": { desc: "[Trad. no oficial] Requiere campaña de Eberron y no tener otra marca. +1d4 a Investigación y a pruebas con herramientas de ladrón. Siempre preparados alarma y armadura de mago (y cerradura arcana desde nivel 3): una vez gratis cada uno por descanso largo, o con espacios (Int, Sab o Car). Si tienes Lanzamiento de conjuros o Magia del pacto, añades a tu lista: 1 armadura de Agathys, santuario; 2 abrir, aura mágica de Nystul; 3 glifo custodio, círculo mágico; 4 cofre oculto de Leomund, mastín fiel de Mordenkainen; 5 caparazón antivida.", asi: null },
  "Acechador": { desc: "+1 Des. Visión ciega 3 m. Ventaja en Sigilo al esconderte en combate. Si atacas estando escondido y fallas, no revelas tu posición.", asi: { des: 1 } },
  "Actor": { desc: "+1 Car. Disfrazado de alguien, ventaja en Engaño e Interpretación para hacerte pasar por él. Imitas voces y sonidos; descubrirlo exige Perspicacia contra CD 8 + mod. Car + competencia.", asi: { car: 1 } },
  "Apresador": { desc: "+1 Fue o Des. Una vez por turno, al acertar un ataque sin armas con la acción de Atacar, aplicas a la vez daño y agarre. Ventaja al atacar a quien agarras. Mover a una criatura agarrada de tu tamaño o menor no te cuesta movimiento extra.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Atacante a la carga": { desc: "+1 Fue o Des. Al Correr, +3 m de velocidad. Una vez por turno, si te mueves 3 m en línea recta y aciertas cuerpo a cuerpo con la acción de Atacar: +1d8 al daño o empujas 3 m al objetivo (como mucho un tamaño mayor que tú).", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Atleta": { desc: "+1 Fue o Des. Velocidad trepando igual a tu velocidad. Levantarte de derribado cuesta 1,5 m. Saltos con carrerilla tras moverte solo 1,5 m.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Azote de magos": { desc: "+1 Fue o Des. Quien se concentra y recibe tu daño tiene desventaja en la salvación de concentración. Una vez por descanso corto o largo, si fallas una salvación de Int, Sab o Car, la superas.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Centinela": { desc: "+1 Fue o Des. Ataque de oportunidad contra una criatura a 1,5 m que use Destrabarse o acierte a otro que no seas tú. Si aciertas un ataque de oportunidad, su velocidad pasa a 0 el resto del turno.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Chef": { desc: "+1 Con o Sab. Competencia con útiles de cocinero. En un descanso corto cocinas para 4 + competencia criaturas: quien gaste dados de golpe recupera +1d8. Con 1 hora o tras un descanso largo preparas tantos tentempiés como tu competencia (duran 8 h): comer uno (acción adicional) da PG temporales iguales a tu competencia.", asi: { elige: 1, opciones: ["con", "sab"] } },
  "Combatiente con dos armas": { desc: "+1 Fue o Des. Al atacar con un arma ligera en la acción de Atacar, puedes hacer un ataque extra como acción adicional con otra arma cuerpo a cuerpo que no sea a dos manos (aunque no sea ligera), sin sumar el modificador al daño salvo si es negativo. Desenvainas o envainas dos armas a la vez.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Combatiente montado": { desc: "+1 Fue, Des o Sab. Montado, ventaja contra criaturas no montadas a 1,5 m de tu montura y al menos un tamaño menores que ella. Tu montura usa evasión en salvaciones de Destreza (ninguno incapacitado). Puedes hacer que un ataque que acierta a tu montura te acierte a ti.", asi: { elige: 1, opciones: ["fue", "des", "sab"] } },
  "Duelista defensivo": { desc: "+1 Des. Empuñando un arma sutil, reacción cuando te acierta un ataque cuerpo a cuerpo: +competencia a la CA contra ataques cuerpo a cuerpo hasta el inicio de tu siguiente turno (puede hacer fallar ese ataque).", asi: { des: 1 } },
  "Entrenamiento con armas marciales": { desc: "+1 Fue o Des. Competencia con armas marciales.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Envenenador": { desc: "+1 Des o Int. Tu daño de veneno ignora la resistencia. Competencia con útiles de envenenador: con 1 hora y 50 po creas tantas dosis como tu competencia. Aplicarla a un arma o munición es una acción adicional; dura 1 minuto o hasta dañar: salvación de Con (CD 8 + mod. de la característica aumentada + competencia) o 2d8 de veneno y envenenado hasta el final de tu siguiente turno.", asi: { elige: 1, opciones: ["des", "int"] } },
  "Experto en ballestas": { desc: "+1 Des. Ignoras la propiedad de recarga de las ballestas y puedes cargarlas sin mano libre. No tienes desventaja por disparar con un enemigo a 1,5 m. En el ataque extra de la propiedad ligera con una ballesta ligera, sumas el modificador al daño.", asi: { des: 1 } },
  "Experto en habilidades": { desc: "+1 a una característica. Competencia en una habilidad y pericia en otra en la que ya seas competente.", asi: { elige: 1 } },
  "Influencia feérica": { desc: "+1 Int, Sab o Car. Siempre tienes preparados paso brumoso y un conjuro de nivel 1 de adivinación o encantamiento; cada uno se lanza una vez gratis por descanso largo, o con espacios. Aptitud: la característica aumentada.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Influencia sombría": { desc: "+1 Int, Sab o Car. Siempre tienes preparados invisibilidad y un conjuro de nivel 1 de ilusionismo o nigromancia; cada uno se lanza una vez gratis por descanso largo, o con espacios. Aptitud: la característica aumentada.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Lanzador en combate": { desc: "+1 Int, Sab o Car. Ventaja en las salvaciones de Con para mantener la concentración. Cuando una criatura provoca un ataque de oportunidad al salir de tu alcance, puedes lanzarle un conjuro de una acción (solo a ella) en su lugar. Haces los componentes somáticos con armas o escudo en las manos.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Lanzador preciso": { desc: "+1 Int, Sab o Car. Tus ataques de conjuro ignoran la cobertura media y tres cuartos y no sufren desventaja con un enemigo a 1,5 m. Los conjuros con ataque y alcance de 3 m o más ganan +18 m de alcance.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Lanzador ritual": { desc: "+1 Int, Sab o Car. Siempre tienes preparados tantos conjuros rituales de nivel 1 como tu competencia (uno más cada vez que aumenta). Una vez por descanso largo lanzas un ritual preparado en su tiempo normal y sin gastar espacio.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Líder inspirador": { desc: "+1 Sab o Car. Tras un descanso corto o largo, con un discurso, canción o baile, hasta seis aliados a 9 m (tú incluido) ganan PG temporales iguales a tu nivel + el mod. de la característica aumentada.", asi: { elige: 1, opciones: ["sab", "car"] } },
  "Ligeramente acorazado": { desc: "+1 Fue o Des. Entrenamiento con armadura ligera y escudos.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Maestro de armas": { desc: "+1 Fue o Des. Usas la propiedad de maestría de un tipo de arma sencilla o marcial con la que seas competente (cambiable tras un descanso largo).", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Maestro en armaduras medias": { desc: "+1 Fue o Des. Con armadura media sumas hasta +3 de Destreza a la CA (en vez de +2) si tienes Des 16 o más.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Maestro en armaduras pesadas": { desc: "+1 Con o Fue. Con armadura pesada, cuando te acierta un ataque reduces el daño contundente, cortante y perforante en tu bonificador por competencia.", asi: { elige: 1, opciones: ["con", "fue"] } },
  "Maestro en armas de asta": { desc: "+1 Fue o Des. Tras la acción de Atacar con bastón, lanza o arma pesada con gran alcance, acción adicional: golpe con el otro extremo (1d4 contundente). Con esas armas, reacción para atacar cuerpo a cuerpo a una criatura que entra en tu alcance.", asi: { elige: 1, opciones: ["des", "fue"] } },
  "Maestro en armas pesadas": { desc: "+1 Fue. Al acertar con un arma pesada en la acción de Atacar, +daño igual a tu competencia. Tras un crítico o dejar a 0 PG a una criatura con un arma cuerpo a cuerpo, atacas con esa arma como acción adicional.", asi: { fue: 1 } },
  "Maestro en escudos": { desc: "+1 Fue. Una vez por turno, al acertar cuerpo a cuerpo con la acción de Atacar a una criatura a 1,5 m, golpe de escudo: salvación de Fue (CD 8 + mod. Fue + competencia) o la empujas 1,5 m o la derribas. Con escudo, reacción en salvaciones de Destreza de mitad de daño: si la superas, no recibes daño.", asi: { fue: 1 } },
  "Mejora de característica": { desc: "+2 a una característica o +1 a dos (máximo 20). Repetible.", asi: { elige: 2 } },
  "Mente aguda": { desc: "+1 Int. Competencia (o pericia si ya la tenías) en Conocimiento arcano, Historia, Investigación, Naturaleza o Religión. Usas la acción de estudiar como acción adicional.", asi: { int: 1 } },
  "Moderadamente acorazado": { desc: "+1 Fue o Des. Entrenamiento con armadura media.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Muy acorazado": { desc: "+1 Con o Fue. Entrenamiento con armadura pesada.", asi: { elige: 1, opciones: ["con", "fue"] } },
  "Observador": { desc: "+1 Int o Sab. Competencia (o pericia si ya la tenías) en Investigación, Percepción o Perspicacia. Usas la acción de buscar como acción adicional.", asi: { elige: 1, opciones: ["int", "sab"] } },
  "Perforador": { desc: "+1 Fue o Des. Una vez por turno, al acertar con daño perforante, repites un dado de daño (usas el nuevo). En un crítico perforante, tiras un dado de daño adicional.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Rebanador": { desc: "+1 Fue o Des. Una vez por turno, al acertar con daño cortante, reduces 3 m la velocidad del objetivo hasta el inicio de tu siguiente turno. En un crítico cortante, el objetivo tiene desventaja en sus ataques hasta el inicio de tu siguiente turno.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Resiliente": { desc: "+1 a una característica en cuya salvación no seas competente, y ganas competencia en esa salvación.", asi: { elige: 1 } },
  "Resistente": { desc: "+1 Con. Ventaja en las tiradas de salvación contra muerte. Acción adicional: gastas un dado de golpe y recuperas lo que saques.", asi: { con: 1 } },
  "Telepático": { desc: "+1 Int, Sab o Car. Hablas telepáticamente a una criatura que veas a 18 m (solo te entiende si conoce tu idioma; no puede responder). Siempre tienes preparado detectar pensamientos: una vez gratis y sin componentes por descanso largo, o con espacios.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Telequinético": { desc: "+1 Int, Sab o Car. Aprendes mano de mago: sin componentes V ni S, puede ser invisible y su alcance aumenta 9 m. Acción adicional: una criatura que veas a 9 m hace salvación de Fue (CD 8 + mod. aumentado + competencia) o la mueves 1,5 m hacia ti o lejos de ti.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Tirador de primera": { desc: "+1 Des. Tus ataques con armas a distancia ignoran la cobertura media y tres cuartos, no sufren desventaja con un enemigo a 1,5 m ni por atacar a alcance largo.", asi: { des: 1 } },
  "Triturador": { desc: "+1 Fue o Con. Una vez por turno, al acertar con daño contundente, mueves 1,5 m al objetivo (como mucho un tamaño mayor que tú) a un espacio libre. En un crítico contundente, los ataques contra el objetivo tienen ventaja hasta el inicio de tu siguiente turno.", asi: { elige: 1, opciones: ["fue", "con"] } },
  "Veloz": { desc: "+1 Des o Con. +3 m de velocidad. Si usas Correr, el terreno difícil no te cuesta movimiento extra ese turno. Los ataques de oportunidad contra ti tienen desventaja.", asi: { elige: 1, opciones: ["des", "con"] } },
  "Versado en un elemento": { desc: "+1 Int, Sab o Car. Elige ácido, frío, fuego, relámpago o trueno: tus conjuros ignoran la resistencia a ese daño y tratas los 1 en sus dados de daño como 2. Repetible con otro tipo.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Colaboración de los Arpistas": { desc: "Requiere Agente de los Arpistas. +1 Des o Car. Cuando usas ayudar en un ataque contra un enemigo, este tiene además desventaja en su primera salvación antes de tu siguiente turno. Si superas una salvación para terminar asustado o paralizado, ese estado termina también para un aliado que veas a 9 m.", asi: { elige: 1, opciones: ["des", "car"] } },
  "Comandante del Dragón Púrpura": { desc: "Requiere Aprendiz del Dragón Púrpura o competencia con armas marciales. +1 Fue o Des. Acción adicional: un aliado que veas a 9 m gana 2d6 + mod. aumentado PG temporales (usos: competencia por descanso largo). Ventaja en tus ataques mientras estés maltrecho.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Conjurador de frío": { desc: "+1 Int, Sab o Car. Aprendes rayo de escarcha (u otro truco de mago si ya lo tenías). Una vez por turno, al dañar con frío con un ataque, el objetivo resta 1d4 a su siguiente salvación antes del final de tu siguiente turno.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Determinación señorial": { desc: "Requiere Agente de la Alianza de los Lores. +1 Fue o Car. Una vez por descanso largo, acción adicional: hasta tres criaturas a 18 m que te vean pueden levantarse con su reacción y, durante 1 minuto, no pueden ser poseídas, asustadas ni hechizadas (ventaja en nuevas salvaciones si ya lo están).", asi: { elige: 1, opciones: ["fue", "car"] } },
  "Dracoseñalado": { desc: "Requiere Iniciado del Culto del Dragón. +1 Con o Car. Resistencia a ácido, frío, fuego, relámpago o veneno (a elegir). Si dañas a una criatura con la acción de Atacar o de magia, puedes usar Terror del dragón como acción adicional ese turno.", asi: { elige: 1, opciones: ["con", "car"] } },
  "Embaucador feérico": { desc: "+1 Des o Car. Tras Destrabarse, el terreno difícil no te cuesta movimiento extra ese turno. Al acertar un ataque: salvación de Sab (CD 8 + mod. aumentado + competencia) o desventaja en sus salvaciones hasta el final de tu siguiente turno; usos: competencia por descanso largo.", asi: { elige: 1, opciones: ["des", "car"] } },
  "Justicia callejera": { desc: "+1 Fue o Des. Tus aliados tienen ventaja al atacar a quien agarras. Al atar con cadena, cuerda o esposas, sumas tu competencia a la CD para escapar o romperlas. La actitud hostil no te da desventaja en Intimidación.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Magia de genio": { desc: "+1 Int, Sab o Car. Una vez por descanso largo, acción de magia: lanzas un conjuro de hechicero de nivel 1 de una acción (como de nivel 2 desde el nivel 11 y de nivel 3 desde el 17).", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Magia del Enclave": { desc: "Requiere Principiante del Enclave Esmeralda. +1 Int, Sab o Car. Ventaja en las pruebas para influir en bestias. Siempre tienes preparado sentidos de la bestia: una vez gratis por descanso largo y sin concentración, o con espacios.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Resistencia de la Orden": { desc: "Requiere Novato del Guantelete. +1 Fue, Sab o Car. Levantarte de derribado cuesta 1,5 m. A 1,5 m de un aliado no incapacitado, ambos tenéis ventaja en salvaciones de Fuerza.", asi: { elige: 1, opciones: ["fue", "sab", "car"] } },
  "Tácticas de los Zhentarim": { desc: "Requiere Rufián de los Zhentarim. +1 Des o Car. Justo después de que una criatura a 1,5 m te acierte cuerpo a cuerpo, le haces un ataque de oportunidad. Tras un descanso largo, ganas pericia en una habilidad competente hasta el siguiente.", asi: { elige: 1, opciones: ["des", "car"] } },
  "Tocado por los mythales": { desc: "+1 Int, Sab o Car. Reacción cuando te acierta un ataque de conjuro o fallas una salvación contra un conjuro: tiras 1d20 en la tabla Magia de los mythales (CD 8 + mod. aumentado + competencia). 1-2: tú y las criaturas a 4,5 m, salvación de Des o 1d8 × nivel del conjuro de fuerza (mitad si supera); 3-7: vínculo telepático 1 h con el lanzador; 8-10: invertir la gravedad centrado en ti 1 minuto; 11-13: tú y el lanzador, salvación de Con o aturdidos hasta el final de vuestro siguiente turno; 14-17: +2 CA 1 minuto (puede hacer fallar el ataque); 18-19: objetos inflamables no llevados a 3 m del lanzador arden (1d4 de fuego); 20: el conjuro se disipa sin efecto y no se gasta el espacio. Usos: competencia por descanso largo.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Versado en el fuego mágico": { desc: "Requiere Chispa del Fuego Mágico o Magia del pacto. +1 Int, Sab o Car. Una vez por turno, al causar daño radiante con un conjuro, gastas hasta dos dados de golpe y sumas lo que saques. Tu daño radiante ignora la resistencia.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Abjuración": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 escudo; 2 restablecimiento menor; 3 protección contra energía; 4 destierro; 5 curar heridas en masa. Al lanzar con espacio un conjuro de abjuración, tú o una criatura que veas a 9 m ganáis PG temporales iguales al doble del nivel del espacio.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Conjuración": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 enmarañar; 2 paso brumoso; 3 conjurar animales; 4 puerta dimensional; 5 conjurar elemental. Mientras te concentres en un conjuro de conjuración, sumas el mod. de la característica aumentada a las salvaciones de Con para mantener la concentración.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Adivinación": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 detectar el bien y el mal; 2 clavo mental; 3 clarividencia; 4 adivinación; 5 escudriñar. Reacción cuando una criatura que ves a 18 m hace una prueba con d20: le das ventaja o desventaja. Una vez por descanso largo; se recupera al lanzar con espacio un conjuro de adivinación.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Encantamiento": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 susurros discordantes; 2 embelesar; 3 inmovilizar persona; 4 dominar bestia; 5 alterar los recuerdos. Al lanzar con espacio un conjuro de encantamiento, puedes hacerlo sin componentes (salvo materiales con coste o que se consuman).", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Evocación": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 orbe cromático; 2 hacer añicos; 3 bola de fuego; 4 esfera vitriólica; 5 muro de fuerza. Una vez por turno, al dañar con un conjuro de evocación, gastas hasta dos dados de golpe y sumas lo que saques a una tirada de daño.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Ilusionismo": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 imagen silenciosa; 2 fuerza fantasmal; 3 imagen mayor; 4 terreno alucinatorio; 5 apariencia. Al lanzar con espacio un conjuro de ilusionismo, puedes hacerlo sin componentes (salvo materiales con coste o que se consuman). Las criaturas tienen desventaja en Investigación para descubrir tus ilusiones.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Nigromancia": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 infligir heridas; 2 rayo debilitador; 3 toque vampírico; 4 marchitar; 5 alzar a los muertos. Al lanzar con espacio un conjuro de nigromancia, gastas hasta dos dados de golpe y recuperas lo que saques + el nivel del espacio.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Transmutación": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 salto; 2 trepar cual arácnido; 3 ralentizar; 4 polimorfar; 5 animar objetos. En tu turno, al lanzar con espacio un conjuro de transmutación, tu velocidad aumenta 1,5 m × nivel del espacio hasta el final del turno.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Conocedor de la Magia": { desc: "[Trad. no oficial] Requiere Iniciado en la magia. +1 Int, Sab o Car. Siempre tienes preparados un conjuro de nivel 1 y otro de nivel 2 de la lista de tu Iniciado en la Magia: cada uno una vez gratis por descanso largo, o con espacios. Al subir de nivel puedes cambiar uno.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Familiar Elemental": { desc: "[Trad. no oficial] Requiere Amigo Familiar. +1 a una característica. Al lanzar encontrar familiar eliges ácido, frío, fuego, relámpago o trueno: el familiar tiene resistencia a ese tipo y, con tu acción adicional (a 36 m) y su reacción, emite un pulso de 1,5 m: salvación de Des (CD 8 + tu mod. de aptitud + competencia) o 2d4 de ese tipo y derribado si es Mediano o menor.", asi: { elige: 1 } },
  "Familiar de Otro Mundo": { desc: "[Trad. no oficial] Requiere Amigo Familiar. +1 a una característica. Al lanzar encontrar familiar, este gana resistencia a necrótico, psíquico, radiante, trueno o veneno (a elegir) y atraviesa criaturas y objetos como terreno difícil.", asi: { elige: 1 } },
  "Familiar Sanador": { desc: "[Trad. no oficial] Requiere Amigo Familiar. +1 a una característica. Con el familiar a 36 m o menos, los aliados en una emanación de 1,5 m a su alrededor tratan los 1 y 2 de los dados de curación como 3.", asi: { elige: 1 } },
  "Familiar Belicoso": { desc: "[Trad. no oficial] Requiere Amigo Familiar. +1 a una característica. Siempre tienes preparado familiar de batalla: una vez gratis por descanso largo, o con espacios. Reacción del familiar cuando una criatura a 1,5 m de él recibe un ataque que acierta: +competencia a su CA contra ese ataque.", asi: { elige: 1 } },
  "Resistente a Conjuros": { desc: "[Trad. no oficial] +1 Des o Con. Resistencia a necrótico, psíquico, radiante o trueno (a elegir). Al ir a fallar una salvación contra un conjuro o efecto mágico, sumas 1d6; usos: competencia por descanso largo.", asi: { elige: 1, opciones: ["des", "con"] } },
  "Subterfugio Mágico": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Tras lanzar con espacio un conjuro de una acción, Correr y Esconderte como una sola acción adicional; usos: mod. de la característica aumentada por descanso largo. Si eres invisible por esconderte, lanzar con componente verbal o hacer un ataque de conjuro no te revela si terminas el turno tras cobertura tres cuartos o completa.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Marca Aberrante Mayor": { desc: "[Trad. no oficial] Requiere Marca Aberrante. +1 Con. Fortaleza aberrante pasa a 1d6 y se recupera con descanso corto o largo. Al lanzar un truco, puedes gastar uno o dos dados de golpe: ganas lo que saques + mod. Con en PG temporales y una criatura a 9 m (no tú) sufre lo que saques de fuerza; usos: competencia por descanso largo.", asi: { con: 1 } },
  "Marca Mayor de Detección": { desc: "[Trad. no oficial] Requiere Marca de Detección. +1 a una característica. Su intuición pasa a 1d6. Al lanzar gratis ver invisibilidad, una criatura que veas a 9 m también recibe su efecto.", asi: { elige: 1 } },
  "Marca Mayor de Hallazgo": { desc: "[Trad. no oficial] Requiere Marca de Hallazgo. +1 a una característica. Su intuición pasa a 1d6. Al lanzar gratis marca del cazador, su alcance se duplica y el objetivo no se beneficia de ser invisible mientras dure.", asi: { elige: 1 } },
  "Marca Mayor de Adiestramiento": { desc: "[Trad. no oficial] Requiere Marca de Adiestramiento. +1 a una característica. Su intuición pasa a 1d6. Montado, justo después de acertar cuerpo a cuerpo a un objetivo a 1,5 m de tu montura, esta puede usar su reacción para moverse su velocidad o hacer un ataque. Acción de magia: una bestia o monstruosidad que veas a 9 m hace salvación de Sab (CD 8 + mod. Sab + competencia) o queda asustada hasta el inicio de tu siguiente turno; usos: competencia por descanso largo.", asi: { elige: 1 } },
  "Marca Mayor de Sanación": { desc: "[Trad. no oficial] Requiere Marca de Sanación. +1 a una característica. Su intuición pasa a 1d6. Lanzas curar heridas gratis tantas veces como tu competencia por descanso largo, y en sus dados tratas los 1 y 2 como 3.", asi: { elige: 1 } },
  "Marca Mayor de Hospitalidad": { desc: "[Trad. no oficial] Requiere Marca de Hospitalidad. +1 a una característica. Su intuición pasa a 1d6. Una vez por descanso largo, al lanzar purificar comida y bebida, en su lugar las criaturas que elijas a 9 m reducen 1 nivel de cansancio y ganan PG temporales iguales a competencia + mod. Int, Sab o Car.", asi: { elige: 1 } },
  "Marca Mayor de Creación": { desc: "[Trad. no oficial] Requiere Marca de Creación. +1 a una característica. Su intuición pasa a 1d6. Al lanzar gratis arma mágica, lo haces como conjuro de nivel 3.", asi: { elige: 1 } },
  "Marca Mayor de Paso": { desc: "[Trad. no oficial] Requiere Marca de Paso. +1 a una característica. Su intuición pasa a 1d6. Al lanzar gratis paso brumoso, hasta dos criaturas voluntarias que veas a 9 m pueden usar su reacción para teletransportarse también hasta 9 m.", asi: { elige: 1 } },
  "Marca Mayor de Escritura": { desc: "[Trad. no oficial] Requiere Marca de Escritura. +1 a una característica. Su intuición pasa a 1d6. Una vez por descanso largo, al lanzar entender idiomas, hasta tres criaturas voluntarias a 9 m reciben también su efecto y podéis comunicaros telepáticamente a 1,5 km mientras dure.", asi: { elige: 1 } },
  "Marca Mayor de Centinela": { desc: "[Trad. no oficial] Requiere Marca de Centinela. +1 a una característica. Su intuición pasa a 1d6. Al usar Guardián vigilante, con esa misma reacción haces un ataque con un arma o sin armas.", asi: { elige: 1 } },
  "Marca Mayor de Sombra": { desc: "[Trad. no oficial] Requiere Marca de Sombra. +1 a una característica. Su intuición pasa a 1d6. Al lanzar gratis invisibilidad, lo haces como conjuro de nivel 3.", asi: { elige: 1 } },
  "Marca Mayor de Tormenta": { desc: "[Trad. no oficial] Requiere Marca de Tormenta. +1 a una característica. Su intuición pasa a 1d6. Al lanzar gratis ráfaga de viento, ganas velocidad volando de 18 m mientras dure.", asi: { elige: 1 } },
  "Marca Mayor de Protección": { desc: "[Trad. no oficial] Requiere Marca de Protección. +1 a una característica. Su intuición pasa a 1d6. Reacción cuando una criatura ataca a ti o a otra criatura que ves a 9 m: impones desventaja; usos: competencia por descanso largo.", asi: { elige: 1 } },
  "Marca de Dragón Potente": { desc: "[Trad. no oficial] Requiere una marca de dragón. +1 a la característica de lanzamiento de tu marca. Siempre tienes preparados los conjuros de la lista de tu marca. Tienes un espacio extra (nivel igual a la mitad de tu nivel, redondeando arriba, máx. 5) solo para conjuros de tu marca; se recupera con un descanso corto o largo.", asi: null },
  "Combate con armas a dos manos": { desc: "Con un arma cuerpo a cuerpo a dos manos o versátil empuñada con ambas manos, tratas los 1 y 2 de los dados de daño como 3.", asi: null },
  "Combate con armas arrojadizas": { desc: "+2 al daño al acertar un ataque a distancia con un arma arrojadiza.", asi: null },
  "Combate con dos armas": { desc: "En el ataque extra de la propiedad ligera, sumas tu modificador de característica al daño.", asi: null },
  "Combate sin armas": { desc: "Tu ataque sin armas causa 1d6 + mod. Fue contundente (1d8 si no empuñas armas ni escudo). Al inicio de cada turno tuyo, 1d4 contundente a una criatura que tengas agarrada.", asi: null },
  "Defensa": { desc: "+1 a la CA mientras lleves armadura ligera, media o pesada.", asi: null },
  "Duelo": { desc: "+2 al daño con un arma cuerpo a cuerpo empuñada en una mano sin otra arma en la otra.", asi: null },
  "Intercepción": { desc: "Con escudo o arma sencilla o marcial, reacción cuando una criatura que ves acierta a otra a 1,5 m de ti: reduces ese daño 1d10 + tu competencia.", asi: null },
  "Lucha a ciegas": { desc: "Visión ciega 3 m.", asi: null },
  "Protección": { desc: "Con escudo, reacción cuando una criatura que ves ataca a otro objetivo a 1,5 m de ti: ese ataque y los demás contra el objetivo tienen desventaja hasta el inicio de tu siguiente turno, mientras sigas a 1,5 m.", asi: null },
  "Tiro con arco": { desc: "+2 a las tiradas de ataque con armas a distancia.", asi: null },
  "Guerrero arcano": { desc: "[Trad. no oficial] Aprendes dos trucos de mago (Int, Sab o Car); al subir de nivel puedes cambiar uno.", asi: null },
  "★ Don de la fortaleza": { desc: "+1 a una característica (máx. 30). +40 PG máximos. Una vez por turno, al recuperar PG, recuperas además tu mod. Con.", asi: { elige: 1 } },
  "★ Don de la habilidad": { desc: "+1 a una característica (máx. 30). Competencia en todas las habilidades y pericia en una.", asi: { elige: 1 } },
  "★ Don de la pericia en combate": { desc: "+1 a una característica (máx. 30). Si fallas una tirada de ataque, puedes convertirla en acierto (una vez por turno).", asi: { elige: 1 } },
  "★ Don de la recuperación": { desc: "+1 a una característica (máx. 30). Una vez por descanso largo, al ir a caer a 0 PG te quedas a 1 y recuperas la mitad de tus PG máximos. Reserva de 10d10 (se recupera con un descanso largo): acción adicional, gastas los dados que quieras y recuperas lo que saques.", asi: { elige: 1 } },
  "★ Don de la resistencia a energías": { desc: "+1 a una característica (máx. 30). Resistencia a dos tipos entre ácido, frío, fuego, necrótico, psíquico, radiante, relámpago, trueno o veneno (cambiables tras un descanso largo). Reacción al recibir daño de uno de ellos: una criatura que veas a 18 m sin cobertura completa hace salvación de Des (CD 8 + mod. Con + competencia) o recibe 2d12 + mod. Con de ese tipo.", asi: { elige: 1 } },
  "★ Don de la velocidad": { desc: "+1 a una característica (máx. 30). +9 m de velocidad. Acción adicional: Destrabarse, que además termina el estado de agarrado.", asi: { elige: 1 } },
  "★ Don de la visión verdadera": { desc: "+1 a una característica (máx. 30). Visión verdadera 18 m.", asi: { elige: 1 } },
  "★ Don del ataque imparable": { desc: "+1 Fue o Des (máx. 30). Tu daño contundente, cortante y perforante ignora la resistencia. Con un 20 natural en un ataque, daño extra igual a la puntuación aumentada (del mismo tipo).", asi: { elige: 1, opciones: ["fue", "des"] } },
  "★ Don del destino": { desc: "+1 a una característica (máx. 30). Cuando tú u otra criatura a 18 m superáis o falláis una prueba con d20, tiras 2d4 y lo sumas o restas. Se recupera al tirar iniciativa o con un descanso corto o largo.", asi: { elige: 1 } },
  "★ Don del espíritu de la noche": { desc: "+1 a una característica (máx. 30). En luz tenue u oscuridad: acción adicional para volverte invisible (termina al usar acción, acción adicional o reacción) y resistencia a todo daño salvo psíquico y radiante.", asi: { elige: 1 } },
  "★ Don del recuerdo de conjuros": { desc: "+1 Int, Sab o Car (máx. 30). Al lanzar con un espacio de nivel 1-4, tira 1d4: si sale el nivel del espacio, no lo gastas.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don del viaje dimensional": { desc: "+1 a una característica (máx. 30). Justo después de usar la acción de Atacar o de magia, te teletransportas hasta 9 m a un espacio libre que veas.", asi: { elige: 1 } },
  "★ Don de la absorción de almas": { desc: "+1 a una característica (máx. 30). Resistencia al frío y necrótico. Reacción cuando un enemigo a 36 m cae a 0 PG: recuperas 50 PG (una vez por descanso corto o largo).", asi: { elige: 1 } },
  "★ Don de la comunicación": { desc: "+1 Int, Sab o Car (máx. 30). Sin desventaja al influir en criaturas hostiles. Entiendes el significado literal de cualquier idioma hablado, escrito o signado. Telepatía 36 m.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don de la furia de la tormenta": { desc: "+1 Int, Sab o Car (máx. 30). Resistencia a relámpago y trueno (inmunidad mientras estés maltrecho). Desventaja en las salvaciones contra tus conjuros de relámpago o trueno.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don de la resistencia desesperada": { desc: "+1 Fue o Con (máx. 30). Mientras estés maltrecho, resistencia a todo daño salvo fuerza.", asi: { elige: 1, opciones: ["fue", "con"] } },
  "★ Don de la salud plena": { desc: "+1 a una característica (máx. 30). Ganas +5 en cada obtención de PG temporales. Al gastar dados de golpe, puedes usar el máximo de cada dado.", asi: { elige: 1 } },
  "★ Don de las formas fluidas": { desc: "+1 Int, Sab o Car (máx. 30). Una vez por descanso largo, acción de magia: adoptas la forma de una bestia, humanoide o monstruosidad de VD 10 o menos durante 1 hora, con PG temporales iguales a los PG de la forma + 20 (termina si se agotan o con otra acción de magia). Usas su perfil pero conservas tipo, Int, Sab, Car, PG, dados de golpe, competencias, comunicación y lanzamiento de conjuros.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don del derramamiento de sangre": { desc: "+1 a una característica (máx. 30). Cuando un enemigo que ves cae a 0 PG, ventaja en tu siguiente ataque antes del final de tu siguiente turno. Una vez por turno, estando maltrecho, +competencia al daño de un ataque.", asi: { elige: 1 } },
  "★ Don del dominio de los venenos": { desc: "+1 a una característica (máx. 30). Inmunidad al daño de veneno y a envenenado. Una vez por turno, puedes usar el máximo de los dados de daño de veneno que causes.", asi: { elige: 1 } },
  "★ Don del favor de la fortuna": { desc: "+1 a una característica (máx. 30). Si fallas una salvación, la repites (una vez hasta el inicio de tu siguiente turno).", asi: { elige: 1 } },
  "★ Don del fulgor exquisito": { desc: "+1 a una característica (máx. 30). Quien dejes a 0 PG no puede convertirse en muerto viviente. Una vez por descanso largo, usas el máximo de los dados en una tirada de daño radiante.", asi: { elige: 1 } },
  "★ Don del jolgorio": { desc: "+1 Int, Sab o Car (máx. 30). Siempre tienes preparado baile irresistible de Otto: una vez gratis por descanso largo, o con espacios; sin componentes y el daño no rompe tu concentración. Las criaturas hechizadas por él no pueden lanzar conjuros con componente verbal.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don del sol brillante": { desc: "+1 Con, Sab o Car (máx. 30). Acción adicional: emanación de 9 m de luz brillante que es luz solar y disipa la oscuridad de conjuros que solape; dura hasta que la termines, mueras o quedes incapacitado. Mientras dure, al inicio de cada turno tuyo, tú y los aliados que veas en ella ganáis 10 PG temporales.", asi: { elige: 1, opciones: ["con", "sab", "car"] } },
  "★ Don del terror": { desc: "+1 Car (máx. 30). Inmunidad a asustado. Competencia y pericia en Intimidación. Reacción cuando una criatura asustada que ves a 18 m sin cobertura completa empieza su turno: salvación de Sab (CD 8 + mod. Car + competencia) o dedica el turno a huir de ti; una vez por descanso corto o largo.", asi: { car: 1 } },
  "★ Don del Poder Mágico Desbordante": { desc: "[Trad. no oficial] +1 Int, Sab o Car (máx. 30). Al lanzar con espacio un conjuro de daño, tratas los 1 y 2 de sus dados de daño como 3 y las criaturas dañadas quedan derribadas. Se recupera al tirar iniciativa o con un descanso corto o largo.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don de la Maestría en una Escuela de Magia": { desc: "[Trad. no oficial] +1 Int, Sab o Car (máx. 30). Eliges una escuela: siempre tienes preparado un conjuro de nivel 1 de ella de tu lista de clase, que lanzas sin espacio ni componentes, y otro de nivel 7 o inferior que lanzas gratis una vez por descanso largo (ambos también con espacios). Repetible con otra escuela.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don de la Mente de Hierro": { desc: "[Trad. no oficial] +1 a una característica (máx. 30). Solo pierdes la concentración si lanzas otro conjuro o activas otro efecto de concentración, quedas petrificado o inconsciente, o mueres.", asi: { elige: 1 } },
  "★ Don de Siberys": { desc: "[Trad. no oficial] Requiere campaña de Eberron. +1 a una característica (máx. 30). Siempre tienes preparado un conjuro de hechicero de nivel 8 o inferior, o uno de la tabla de marcas de Siberys (aspectos animales, controlar el clima, semiplano, festín de héroes, laberinto, mente en blanco, desplazamiento entre planos, proyectar imagen, regenerar, símbolo, teletransporte, visión veraz): una vez gratis y sin componentes por descanso corto o largo, o con espacios (Int, Sab o Car).", asi: { elige: 1 } },
  "Anatomía aberrante": { desc: "[Trad. no oficial] Requisito: campaña de Ravenloft. Sin aliento: puedes contener la respiración 1 hora. Percepción extrasensorial: competencia y pericia en Percepción (si ya la tienes, solo la pericia); además, visión ciega de 4,5 m. Carne retorcida: justo después de sacar un 1 en el d20 de una prueba de d20, haz una salvación de Constitución (CD 13 + competencia); si fallas, quedas aturdido hasta el final de tu próximo turno.", asi: null },
  "Eco del alma": { desc: "[Trad. no oficial] Requisito: campaña de Ravenloft. Destreza canalizada: competencia en dos habilidades a tu elección; además eliges una habilidad en la que ya seas competente y ganas pericia en ella (puedes cambiarla al acabar un descanso largo). Lenguas heredadas: conoces un idioma adicional a tu elección de las tablas del PHB. Ecos intrusos: justo después de sacar un 1 en el d20 de una prueba de d20, haz una salvación de Constitución (CD 13 + competencia); si fallas, quedas incapacitado hasta el final de tu próximo turno y, mientras tanto, tu velocidad se reduce a la mitad.", asi: null },
  "Susurros reunidos": { desc: "[Trad. no oficial] Requisito: campaña de Ravenloft. Susurros espirituales: aprendes el conjuro Mensaje y puedes lanzarlo sin componentes materiales; además siempre tienes preparado Augurio y puedes lanzarlo una vez sin espacio ni componentes (recuperas el uso con un descanso largo), o con tus espacios. Aptitud mágica: Inteligencia, Sabiduría o Carisma (a elegir). Grito sobrenatural: cuando te acierte una tirada de ataque, puedes usar tu reacción para sumar tu competencia a tu CA contra ese ataque. Usos: tu competencia; los recuperas con un descanso largo. Voces del más allá: justo después de sacar un 1 en el d20 de una prueba de d20, haz una salvación de Sabiduría (CD 13 + competencia); si fallas, quedas ensordecido hasta el final de tu próximo turno, con desventaja en pruebas de característica y tiradas de ataque.", asi: null },
  "Sombra viviente": { desc: "[Trad. no oficial] Requisito: campaña de Ravenloft. Sombra aferradora: aprendes el conjuro Mano de mago y puedes lanzarlo sin componentes (aptitud mágica: Inteligencia, Sabiduría o Carisma, a elegir). Golpe alargado: al hacer una tirada de ataque cuerpo a cuerpo como parte de la acción de Atacar o de magia, puedes aumentar tu alcance 3 m para ese ataque. Usos: tu competencia; los recuperas con un descanso largo. Voluntad ominosa: justo después de sacar un 1 en el d20 de una prueba de d20, haz una salvación de Sabiduría (CD 13 + competencia); si fallas, quedas incapacitado hasta el inicio de tu próximo turno, momento en el que tiras en la tabla de Voluntad de la sombra para saber qué haces: 1 no haces acción ni acción adicional y usas todo tu movimiento (tira 1d4: 1 norte, 2 este, 3 sur, 4 oeste); 2-6 no te mueves ni haces acción adicional y usas la acción de Atacar para un ataque cuerpo a cuerpo contra una criatura aleatoria a tu alcance (si no hay, no haces nada); 7-8 quedas caído y termina tu turno.", asi: null },
  "Caminante de la niebla": { desc: "[Trad. no oficial] Requisito: campaña de Ravenloft. Viajero de dominios: al entrar en las Brumas con la intención de llegar a un dominio concreto, se te trata como si tuvieras un talismán de la niebla de ese dominio (debes conocer su nombre; no tienes que haberlo visitado; no salta fronteras cerradas por un Señor Oscuro). Paso de niebla: cuando recibas daño o falles una salvación para evitar o terminar las condiciones de agarrado o apresado, puedes usar tu reacción para teletransportarte hasta 4,5 m a un espacio libre que veas. Usos: tu competencia; los recuperas con un descanso largo. Raíces envenenadas: al acabar un descanso largo, el mundo en 16 km a tu alrededor se convierte en un sifón que drena tu vitalidad: cada vez que acabes un descanso corto en esa zona, haz una salvación de Constitución (CD 13 + competencia); si fallas, no obtienes los beneficios de ese descanso.", asi: null },
  "Segunda piel": { desc: "[Trad. no oficial] Requisito: campaña de Ravenloft. Forma alternativa: siempre tienes preparado Alterar el propio aspecto y puedes lanzarlo una vez sin espacio ni componentes (recuperas el uso con un descanso largo), o con tus espacios del nivel adecuado; al lanzarlo sin espacio no requiere concentración. Aptitud mágica: Inteligencia, Sabiduría o Carisma (a elegir). Cambio involuntario: al elegir esta dote, tira 1d6 en la tabla de catalizadores (1 ver una fase concreta de la luna; 2 oler cierta flor; 3 oír campanas de templo; 4 oír una melodía concreta; 5 tocar plata pura con la piel; 6 ver a alguien que se parezca a un individuo concreto). Tras experimentar el catalizador, al inicio de tu siguiente turno haz una salvación de Carisma (CD 13 + competencia); si fallas, lanzas de inmediato Alterar el propio aspecto sin espacio; si ya has gastado ese uso, quedas aturdido hasta el inicio de tu siguiente turno.", asi: null },
  "Ser simbiótico": { desc: "[Trad. no oficial] Requisito: campaña de Ravenloft. Existencia entrelazada: tu simbionte no puede ser objetivo de nada; si mueres, muere con él, y si te devuelven a la vida, revive. Segunda mente: competencia en una habilidad entre Arcanos, Engaño, Historia, Intimidación, Perspicacia, Investigación, Naturaleza, Religión, Percepción o Persuasión; y conoces un idioma adicional. Simbiosis sostenida: al fallar una salvación, puedes usar tu reacción para gastar un Dado de Golpe, tirarlo y sumar el resultado, pudiendo convertir el fallo en éxito. Usos: tu competencia; los recuperas con un descanso largo. Agenda simbiótica: justo después de sacar un 1 en el d20 de una prueba de d20, haz una salvación de Carisma (CD 13 + competencia); si fallas, quedas hechizado 1d12 horas, debiendo seguir las órdenes y fines del simbionte según el DM; al recibir daño repites la salvación y terminas el efecto si la superas. A criterio del DM, puedes tener que hacerla cuando actúes contra la agenda del simbionte.", asi: null },
  "Toque de la muerte": { desc: "[Trad. no oficial] Requisito: campaña de Ravenloft. Toque mortal: aprendes el truco Toque helado y puedes lanzarlo sin componentes; el daño necrótico que cause con él ignora la resistencia. Aptitud mágica: Inteligencia, Sabiduría o Carisma (a elegir). Llamada de la tumba: desventaja en las salvaciones de muerte.", asi: null },
  "Vigilantes": { desc: "[Trad. no oficial] Requisito: campaña de Ravenloft. Ojos prestados: siempre tienes preparados Sentidos de la bestia y Hablar con los animales; puedes lanzar cada uno una vez sin espacio (recuperas el uso con un descanso largo), o con tus espacios. Sospecha aumentada: al hacer la acción de Buscar, puedes tirar 1d4 y sumarlo a cualquier prueba de característica hecha como parte de esa acción. Vigilantes incesantes: desventaja en las salvaciones contra el conjuro Escudriñar. Además, justo después de sacar un 1 en el d20 de una prueba de d20, haz una salvación de Sabiduría (CD 13 + competencia); si fallas, tienes desventaja en pruebas de d20 durante 1 minuto; puedes repetir la salvación al final de cada uno de tus turnos.", asi: null },
  "✦ Ojo avizor": { desc: "[Trad. no oficial] Al realizar la acción de Buscar o Estudiar, puedes tener ventaja en cualquier prueba de característica hecha como parte de esa acción. Usos: tu bonificador de competencia; los recuperas con un descanso largo. Si la prueba falla, no se gasta el uso.", asi: null },
  "✦ Superviviente": { desc: "[Trad. no oficial] Hipervigilancia: al tirar iniciativa, puedes repetir el d20 si sale 9 o menos (debes usar la nueva tirada). Contrólate: al hacer una salvación para evitar o terminar las condiciones de hechizado o asustado, puedes usar tu reacción para sumar un bonificador igual a tu competencia, pudiendo convertirla en éxito. Una vez usada la reacción, no puedes volver a hacerlo hasta un descanso largo.", asi: null },
};

// Datos mecánicos de los trasfondos (reglas de 2024)
// asi: sugerencia (+2/+1) | elegibles: las tres características del trasfondo | habilidades: IDs | dote: dote de origen
const DATOS_TRASFONDO = {
  // PHB 2024
  "Acólito": { asi: { sab: 2, int: 1 }, elegibles: ["sab", "int", "car"], habilidades: ["perspicacia", "religion"], herramienta: "Suministros de calígrafo", dote: "✦ Iniciado en la magia (clérigo)" },
  "Animador": { asi: { car: 2, des: 1 }, elegibles: ["car", "des", "fue"], habilidades: ["acrobacia", "actuacion"], herramienta: "Instrumento musical (elige uno)", dote: "✦ Músico" },
  "Artesano": { asi: { int: 2, des: 1 }, elegibles: ["int", "des", "fue"], habilidades: ["investigacion", "persuasion"], herramienta: "Herramientas de artesano (elige un tipo)", dote: "✦ Fabricante" },
  "Campesino": { asi: { con: 2, sab: 1 }, elegibles: ["con", "sab", "fue"], habilidades: ["naturaleza", "trato_animales"], herramienta: "Herramientas de carpintero", dote: "✦ Duro" },
  "Charlatán": { asi: { car: 2, des: 1 }, elegibles: ["car", "des", "con"], habilidades: ["engano", "juego_manos"], herramienta: "Útiles para falsificar", dote: "✦ Habilidoso" },
  "Comerciante": { asi: { car: 2, int: 1 }, elegibles: ["car", "int", "con"], habilidades: ["persuasion", "trato_animales"], herramienta: "Herramientas de navegante", dote: "✦ Afortunado" },
  "Criminal": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "con"], habilidades: ["juego_manos", "sigilo"], herramienta: "Herramientas de ladrón", dote: "✦ Alerta" },
  "Ermitaño": { asi: { sab: 2, con: 1 }, elegibles: ["sab", "con", "car"], habilidades: ["medicina", "religion"], herramienta: "Útiles de herborista", dote: "✦ Sanador" },
  "Erudito": { asi: { int: 2, sab: 1 }, elegibles: ["int", "sab", "con"], habilidades: ["arcanos", "historia"], herramienta: "Suministros de calígrafo", dote: "✦ Iniciado en la magia (mago)" },
  "Escriba": { asi: { int: 2, sab: 1 }, elegibles: ["int", "sab", "des"], habilidades: ["investigacion", "percepcion"], herramienta: "Suministros de calígrafo", dote: "✦ Habilidoso" },
  "Guardia": { asi: { fue: 2, int: 1 }, elegibles: ["fue", "int", "sab"], habilidades: ["atletismo", "percepcion"], herramienta: "Juego (elige un tipo)", dote: "✦ Alerta" },
  "Guía": { asi: { sab: 2, des: 1 }, elegibles: ["sab", "des", "con"], habilidades: ["sigilo", "supervivencia"], herramienta: "Herramientas de cartógrafo", dote: "✦ Iniciado en la magia (druida)" },
  "Marinero": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "sab"], habilidades: ["acrobacia", "percepcion"], herramienta: "Herramientas de navegante", dote: "✦ Matón de taberna" },
  "Noble": { asi: { car: 2, int: 1 }, elegibles: ["car", "int", "fue"], habilidades: ["historia", "persuasion"], herramienta: "Juego (elige un tipo)", dote: "✦ Habilidoso" },
  "Soldado": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "des"], habilidades: ["atletismo", "intimidacion"], herramienta: "Juego (elige un tipo)", dote: "✦ Atacante salvaje" },
  "Vagabundo": { asi: { des: 2, sab: 1 }, elegibles: ["des", "sab", "car"], habilidades: ["perspicacia", "sigilo"], herramienta: "Herramientas de ladrón", dote: "✦ Afortunado" },
  // Héroes de Faerûn
  "Arpista": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "car"], habilidades: ["actuacion", "juego_manos"], herramienta: "Útiles para disfrazarse", dote: "✦ Agente de los Arpistas" },
  "Caballero del Guantelete": { asi: { fue: 2, int: 1 }, elegibles: ["fue", "int", "sab"], habilidades: ["atletismo", "medicina"], herramienta: "Herramientas de herrero", dote: "✦ Novato del Guantelete" },
  "Cuidador del Enclave Esmeralda": { asi: { con: 2, int: 1 }, elegibles: ["con", "int", "sab"], habilidades: ["naturaleza", "supervivencia"], herramienta: "Útiles de herborista", dote: "✦ Principiante del Enclave Esmeralda" },
  "Errante rashemí": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "car"], habilidades: ["intimidacion", "percepcion"], herramienta: "Herramientas de cartógrafo", dote: "✦ Duro" },
  "Escudero del Dragón Púrpura": { asi: { fue: 2, sab: 1 }, elegibles: ["fue", "sab", "car"], habilidades: ["perspicacia", "trato_animales"], herramienta: "Herramientas de navegante", dote: "✦ Aprendiz del Dragón Púrpura" },
  "Expulsado de los Amos de las Sombras": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "car"], habilidades: ["acrobacia", "sigilo"], herramienta: "Herramientas de ladrón", dote: "✦ Atacante salvaje" },
  "Filibustero chondathano": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "sab"], habilidades: ["atletismo", "juego_manos"], herramienta: "Herramientas de tejedor", dote: "✦ Habilidoso" },
  "Guardián de los mythales": { asi: { int: 2, sab: 1 }, elegibles: ["int", "sab", "car"], habilidades: ["arcanos", "historia"], herramienta: "Herramientas de joyero", dote: "✦ Fabricante" },
  "Iniciado en el Fuego Mágico": { asi: { con: 2, int: 1 }, elegibles: ["con", "int", "car"], habilidades: ["arcanos", "percepcion"], herramienta: "Juego (elige un tipo)", dote: "✦ Chispa del fuego mágico" },
  "Ladrón de tumbas mulhorandín": { asi: { des: 2, con: 1 }, elegibles: ["des", "con", "int"], habilidades: ["investigacion", "religion"], herramienta: "Herramientas de albañil", dote: "✦ Afortunado" },
  "Mercenario de los Zhentarim": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "car"], habilidades: ["intimidacion", "percepcion"], herramienta: "Útiles para falsificar", dote: "✦ Rufián de los Zhentarim" },
  "Mercenario del Puño Ardiente": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "car"], habilidades: ["intimidacion", "percepcion"], herramienta: "Herramientas de herrero", dote: "✦ Duro" },
  "Morador de tierras sin magia": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "sab"], habilidades: ["medicina", "supervivencia"], herramienta: "Herramientas de curtidor", dote: "✦ Sanador" },
  "Peregrino de los Manantiales Lunares": { asi: { con: 2, sab: 1 }, elegibles: ["con", "sab", "car"], habilidades: ["naturaleza", "actuacion"], herramienta: "Suministros de pintor", dote: "✦ Iniciado en la magia (druida)" },
  "Pescador en hielo": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "con"], habilidades: ["atletismo", "trato_animales"], herramienta: "Herramientas de ebanista", dote: "✦ Alerta" },
  "Sectario del Dragón": { asi: { des: 2, con: 1 }, elegibles: ["des", "con", "int"], habilidades: ["engano", "sigilo"], herramienta: "Suministros de calígrafo", dote: "✦ Iniciado del Culto del Dragón" },
  "Tocado por un genio": { asi: { des: 2, sab: 1 }, elegibles: ["des", "sab", "car"], habilidades: ["percepcion", "persuasion"], herramienta: "Herramientas de soplador de vidrio", dote: "✦ Iniciado en la magia (mago)" },
  "Vasallo de la Alianza de los Lores": { asi: { fue: 2, int: 1 }, elegibles: ["fue", "int", "car"], habilidades: ["perspicacia", "persuasion"], herramienta: "Suministros de calígrafo", dote: "✦ Agente de la Alianza de los Lores" },
  // Arcana Unleashed (trad. no oficial)
  "Agente de la Novena Pluma": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "car"], habilidades: ["arcanos", "juego_manos"], herramienta: "Herramientas de ladrón", dote: "✦ Infiltrado Arcano" },
  "Espía del Cónclave Enjoyado": { asi: { des: 2, sab: 1 }, elegibles: ["des", "sab", "car"], habilidades: ["engano", "percepcion"], herramienta: "Útiles para disfrazarse", dote: "✦ Elocuencia Arcana" },
  "Experimento del Alba Cósmica": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "con"], habilidades: ["atletismo", "supervivencia"], herramienta: "Herramientas de artesano (elige un tipo)", dote: "✦ Anatomía Transmutada" },
  "Recluta del Pacto de la Tumba": { asi: { fue: 2, int: 1 }, elegibles: ["fue", "int", "sab"], habilidades: ["historia", "medicina"], herramienta: "Útiles de herborista", dote: "✦ Enterrador Arcano" },
  "Cazatormentas del Crisol": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "int"], habilidades: ["atletismo", "naturaleza"], herramienta: "Herramientas de soplador de vidrio", dote: "✦ Sobrecarga Arcana" },
  "Adiestrador de Familiares": { asi: { con: 2, int: 1 }, elegibles: ["con", "int", "sab"], habilidades: ["trato_animales", "arcanos"], herramienta: "Juego (elige un tipo)", dote: "✦ Amigo Familiar" },
  "Iniciado de los Tejedores del Horizonte": { asi: { des: 2, con: 1 }, elegibles: ["des", "con", "sab"], habilidades: ["acrobacia", "supervivencia"], herramienta: "Herramientas de tejedor", dote: "✦ Saltaportales" },
  "Artista del Circo Fantasmal": { asi: { des: 2, con: 1 }, elegibles: ["des", "con", "car"], habilidades: ["engano", "actuacion"], herramienta: "Útiles para disfrazarse", dote: "✦ Artista Arcano" },
  "Aprendiz de Vidente": { asi: { int: 2, sab: 1 }, elegibles: ["int", "sab", "car"], habilidades: ["historia", "perspicacia"], herramienta: "Herramientas de navegante", dote: "✦ Presagios Arcanos" },
  "Pupilo de las Manos Protectoras": { asi: { con: 2, sab: 1 }, elegibles: ["con", "sab", "car"], habilidades: ["perspicacia", "medicina"], herramienta: "Útiles de cocinero", dote: "✦ Salvaguarda Arcana" },
  // Eberron: Forja del Artificiero (trad. no oficial)
  "Heredero Aberrante": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "car"], habilidades: ["historia", "intimidacion"], herramienta: "Útiles para disfrazarse", dote: "✦ Marca Aberrante" },
  "Arqueólogo": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "sab"], habilidades: ["historia", "supervivencia"], herramienta: "Herramientas de cartógrafo", dote: "✦ Habilidoso" },
  "Agente de una Casa": { asi: { fue: 2, int: 1 }, elegibles: ["fue", "int", "car"], habilidades: ["investigacion", "persuasion"], herramienta: "Herramientas de artesano (elige un tipo)", dote: "✦ Afortunado" },
  "Heredero de la Casa Cannith": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "int"], habilidades: ["investigacion", "juego_manos"], herramienta: "Herramientas de artesano (elige un tipo)", dote: "✦ Marca de Creación" },
  "Heredero de la Casa Deneith": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "sab"], habilidades: ["perspicacia", "percepcion"], herramienta: "Juego (elige un tipo)", dote: "✦ Marca de Centinela" },
  "Heredero de la Casa Ghallanda": { asi: { des: 2, sab: 1 }, elegibles: ["des", "sab", "car"], habilidades: ["perspicacia", "persuasion"], herramienta: "Útiles de cocinero", dote: "✦ Marca de Hospitalidad" },
  "Heredero de la Casa Jorasco": { asi: { des: 2, con: 1 }, elegibles: ["des", "con", "sab"], habilidades: ["medicina", "sigilo"], herramienta: "Útiles de herborista", dote: "✦ Marca de Sanación" },
  "Heredero de la Casa Kundarak": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "int"], habilidades: ["arcanos", "investigacion"], herramienta: "Herramientas de ladrón", dote: "✦ Marca de Protección" },
  "Heredero de la Casa Lyrandar": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "car"], habilidades: ["acrobacia", "naturaleza"], herramienta: "Herramientas de navegante", dote: "✦ Marca de Tormenta" },
  "Heredero de la Casa Medani": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "sab"], habilidades: ["perspicacia", "investigacion"], herramienta: "Útiles para disfrazarse", dote: "✦ Marca de Detección" },
  "Heredero de la Casa Orien": { asi: { des: 2, con: 1 }, elegibles: ["des", "con", "int"], habilidades: ["acrobacia", "atletismo"], herramienta: "Herramientas de cartógrafo", dote: "✦ Marca de Paso" },
  "Heredero de la Casa Phiarlan": { asi: { des: 2, sab: 1 }, elegibles: ["des", "sab", "car"], habilidades: ["engano", "sigilo"], herramienta: "Útiles para disfrazarse", dote: "✦ Marca de Sombra" },
  "Heredero de la Casa Sivis": { asi: { int: 2, sab: 1 }, elegibles: ["int", "sab", "car"], habilidades: ["historia", "percepcion"], herramienta: "Suministros de calígrafo", dote: "✦ Marca de Escritura" },
  "Heredero de la Casa Tharashk": { asi: { con: 2, int: 1 }, elegibles: ["con", "int", "sab"], habilidades: ["percepcion", "supervivencia"], herramienta: "Juego (elige un tipo)", dote: "✦ Marca de Hallazgo" },
  "Heredero de la Casa Thuranni": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "car"], habilidades: ["actuacion", "sigilo"], herramienta: "Instrumento musical (elige uno)", dote: "✦ Marca de Sombra" },
  "Heredero de la Casa Vadalis": { asi: { con: 2, sab: 1 }, elegibles: ["con", "sab", "car"], habilidades: ["trato_animales", "naturaleza"], herramienta: "Útiles de herborista", dote: "✦ Marca de Adiestramiento" },
  "Inquisitivo": { asi: { con: 2, int: 1 }, elegibles: ["con", "int", "car"], habilidades: ["perspicacia", "investigacion"], herramienta: "Herramientas de ladrón", dote: "✦ Alerta" },
  // Ravenloft: The Horror Within (trad. no oficial)
  "Alma atormentada": { asi: { con: 2, sab: 1 }, elegibles: ["con", "sab", "car"], habilidades: ["arcanos", "supervivencia"], herramienta: "Juego (elige un tipo)", dote: "✦ Superviviente" },
  "Investigador": { asi: { int: 2, sab: 1 }, elegibles: ["int", "sab", "car"], habilidades: ["perspicacia", "investigacion"], herramienta: "Útiles para disfrazarse", dote: "✦ Ojo avizor" },
  "Errante de la niebla": { asi: { des: 2, con: 1 }, elegibles: ["des", "con", "sab"], habilidades: ["supervivencia", "sigilo"], herramienta: "Herramientas de artesano (elige un tipo)", dote: "Caminante de la niebla" },
  "Médium": { asi: { con: 2, int: 1 }, elegibles: ["con", "int", "sab"], habilidades: ["perspicacia", "religion"], herramienta: "Juego (elige un tipo)", dote: "Susurros reunidos" },
};

// Nombres antiguos → terminología oficial PHB 2024 ES (para personajes exportados antes del cambio)
const RENOMBRES = {
  "Estilo: Combate con Armas a Dos Manos": "Combate con armas a dos manos",
  "Estilo: Combate con Armas Arrojadizas": "Combate con armas arrojadizas",
  "Estilo: Combate con Dos Armas": "Combate con dos armas",
  "Estilo: Combate sin Armas": "Combate sin armas",
  "Estilo: Defensa": "Defensa",
  "Estilo: Duelo": "Duelo",
  "Estilo: Intercepción": "Intercepción",
  "Estilo: Lucha a Ciegas": "Lucha a ciegas",
  "Estilo: Protección": "Protección",
  "Estilo: Tiro con Arco": "Tiro con arco",
  "Estilo: Guerrero Arcano": "Guerrero arcano",
  "✦ Iniciado en la Magia (Clérigo)": "✦ Iniciado en la magia (clérigo)",
  "✦ Iniciado en la Magia (Druida)": "✦ Iniciado en la magia (druida)",
  "✦ Iniciado en la Magia (Mago)": "✦ Iniciado en la magia (mago)",

  "Oleadas de Agotamiento": "Oleadas de Cansancio",
  "✦ Artesano": "✦ Fabricante",
  "✦ Iniciado en Magia: Clérigo": "✦ Iniciado en la magia (clérigo)",
  "✦ Iniciado en Magia: Druida": "✦ Iniciado en la magia (druida)",
  "✦ Iniciado en Magia: Mago": "✦ Iniciado en la magia (mago)",
  "✦ Pendenciero de Taberna": "✦ Matón de taberna",
  "✦ Robusto": "✦ Duro",
  "Adepto Elemental": "Versado en un elemento",
  "Aplastador": "Triturador",
  "Cargador": "Atacante a la carga",
  "Cortador": "Rebanador",
  "Experto con Ballesta": "Experto en ballestas",
  "Gran Maestro de Armas": "Maestro en armas pesadas",
  "Hechicero en Combate": "Lanzador en combate",
  "Iniciado Ritual": "Lanzador ritual",
  "Inspirador": "Líder inspirador",
  "Luchador con Dos Armas": "Combatiente con dos armas",
  "Maestro de Armadura Pesada": "Maestro en armaduras pesadas",
  "Maestro de Armas de Asta": "Maestro en armas de asta",
  "Maestro del Escudo": "Maestro en escudos",
  "Merodeador": "Acechador",
  "Sniper de Conjuros": "Lanzador preciso",
  "Tirador Certero": "Tirador de primera",
  "Tocado por el Feérico": "Influencia feérica",
  "Tocado por las Sombras": "Influencia sombría",
  "Velocista": "Veloz",
  "Estilo: Arquería": "Tiro con arco",
  "Estilo: Combate a Ciegas": "Lucha a ciegas",
  "Estilo: Lucha con Armas Grandes": "Combate con armas a dos manos",
  "Estilo: Armas Arrojadizas": "Combate con armas arrojadizas",
  "Estilo: Lucha con Dos Armas": "Combate con dos armas",
  "★ Don: Valor en Combate": "★ Don de la pericia en combate",
  "★ Don: Viaje Dimensional": "★ Don del viaje dimensional",
  "★ Don: Resistencia a Energía": "★ Don de la resistencia a energías",
  "★ Don: Destino": "★ Don del destino",
  "★ Don: Fortaleza": "★ Don de la fortaleza",
  "★ Don: Ataque Irresistible": "★ Don del ataque imparable",
  "★ Don: Recuperación": "★ Don de la recuperación",
  "★ Don: Habilidades": "★ Don de la habilidad",
  "★ Don: Velocidad": "★ Don de la velocidad",
  "★ Don: Recuerdo de Conjuros": "★ Don del recuerdo de conjuros",
  "★ Don: Espíritu Nocturno": "★ Don del espíritu de la noche",
  "★ Don: Visión Verdadera": "★ Don de la visión verdadera",
  "Mejora de Puntuación de Característica": "Mejora de característica",
  "✦ Camino del Berserker": "✦ Senda del Berserker",
  "✦ Camino del Corazón Salvaje": "✦ Senda del Corazón Salvaje",
  "✦ Camino del Árbol del Mundo": "✦ Senda del Árbol del Mundo",
  "✦ Camino del Zelota": "✦ Senda del Fanático",
  "✦ Colegio del Saber": "✦ Colegio del Conocimiento",
  "✦ Patrón del Gran Antiguo": "✦ Patrón Primigenio",
  "✦ Patrón del Archifeérico": "✦ Patrón Feérico",
  "✦ Patrón del Diablo": "✦ Patrón Infernal",
  "✦ Dominio de la Travesura": "✦ Dominio del Engaño",
  "✦ Conclave del Maestro de Bestias": "✦ Señor de las Bestias",
  "✦ Conclave del Cazador": "✦ Cazador",
  "✦ Conclave del Trotamundos Feérico": "✦ Errante Feérico",
  "✦ Conclave del Merodeador del Crepúsculo": "✦ Acechador en la Penumbra",
  "✦ Maestro de Batalla": "✦ Maestro del Combate",
  "✦ Guerrero Psíquico": "✦ Guerrero Psiónico",
  "✦ Linaje Dracónico": "✦ Hechicería Dracónica",
  "✦ Alma Silvestre": "✦ Hechicería de Magia Salvaje",
  "✦ Mente Aberrante": "✦ Hechicería Aberrante",
  "✦ Alma Mecánica": "✦ Hechicería Mecánica",
  "✦ Escuela de Abjuración": "✦ Abjurador",
  "✦ Escuela de Adivinación": "✦ Adivino",
  "✦ Escuela de Evocación": "✦ Evocador",
  "✦ Escuela de Ilusión": "✦ Ilusionista",
  "✦ Escuela de Conjuración": "Conjurador",
  "Escuela de Conjuración": "Conjurador",
  "✦ Escuela de Encantamiento": "Encantador",
  "Escuela de Encantamiento": "Encantador",
  "✦ Escuela de Nigromancia": "Nigromante",
  "Escuela de Nigromancia": "Nigromante",
  "✦ Escuela de Transmutación": "Transmutador",
  "Escuela de Transmutación": "Transmutador",
  "✦ Tradición del Puño Abierto": "✦ Guerrero de la Mano Abierta",
  "✦ Tradición de la Sombra": "✦ Guerrero de la Sombra",
  "✦ Tradición de los Cuatro Elementos": "✦ Guerrero de los Elementos",
  "✦ Tradición de la Misericordia": "✦ Guerrero de la Misericordia",
  "✦ Juramento de Devoción": "✦ Juramento de Entrega",
  "✦ Alma Afilada": "✦ Rebanaalmas",
  "Elfo del Bosque": "Elfo (Elfo de los Bosques)",
  "Gnomo Forestal": "Gnomo (Gnomo de los Bosques)",
  "Goliath (Ancestría de Gigante de Nube)": "Goliat (Gigante de las Nubes)",
  "Goliath (Ancestría de Gigante de Escarcha)": "Goliat (Gigante de Escarcha)",
  "Goliath (Ancestría de Gigante de Fuego)": "Goliat (Gigante de Fuego)",
  "Goliath (Ancestría de Gigante de Roca)": "Goliat (Gigante de Piedra)",
  "Goliath (Ancestría de Gigante de Colina)": "Goliat (Gigante de las Colinas)",
  "Goliath (Ancestría de Gigante de Tormenta)": "Goliat (Gigante de las Tormentas)",
  "Entretenido": "Animador",
  "Granjero": "Campesino",
  "Mercader": "Comerciante",
  "Sabio": "Erudito",
  "Viajero": "Vagabundo",
  "Artificiero": "Artífice",
  "Elfo Drow": "Elfo (Drow)",
  "Elfo de los Bosques": "Elfo (Elfo de los Bosques)",
  "Gnomo de las Rocas": "Gnomo (Gnomo de las Rocas)",
  "Gnomo de los Bosques": "Gnomo (Gnomo de los Bosques)",
  "Cambiante (Changeling)": "Replicante",
  "Cambiante de Eberron": "Replicante",
  "Mutante (Shifter)": "Cambiante",
  "Linaje Artificial (Warforged)": "Forjado",
  "Durable": "Resistente",
  "Caballero Púrpura": "Abanderado",
  // Conjuros
  "Estallido sobrenatural": "Descarga sobrenatural",
  "Rayo de fuego": "Descarga de fuego",
  "Orientación": "Guía",
  "Luces danzarinas": "Luces danzantes",
  "Tañido de difuntos": "Tañido por los muertos",
  "Burla mordaz": "Burla dañina",
  "Toque helador": "Toque helado",
  "Artes druídicas": "Saber druídico",
  "Palabra de radiance": "Palabra de resplandor",
  "Garrote": "Shillelagh",
  "Dar esperanza al moribundo": "Piedad con los moribundos",
  "Trueno": "Tronar",
  "Golpe certero": "Impacto certero",
  "Reparación": "Reparar",
  "Sueño": "Dormir",
  "Comprensión de idiomas": "Entender idiomas",
  "Bendecir": "Bendición",
  "Maldecir": "Perdición",
  "Ola de trueno": "Ola atronadora",
  "Enlace de maldición": "Maleficio",
  "Detectar bien y mal": "Detectar el bien y el mal",
  "Zancada veloz": "Zancada prodigiosa",
  "Imagen reflejada": "Imagen múltiple",
  "Levitación": "Levitar",
  "Zona de verdad": "Zona de la verdad",
  "Contraconjuro": "Contrahechizo",
  "Vuelo": "Volar",
  "Tormenta de nieve": "Tormenta de aguanieve",
  "Hipnótico patrón": "Patrón hipnótico",
  "Polimorfismo": "Polimorfar",
  "Libertad de movimientos": "Libertad de movimiento",
  "Viaje planar": "Desplazamiento entre planos",
  "Curación masiva": "Curar heridas en masa",
  "Teletransportación": "Teletransporte",
  "Visión verdadera": "Visión veraz",
  "Sugestión masiva": "Sugestión en masa",
  "Círculo de la muerte": "Círculo de muerte",
  "Cadena de relámpagos": "Relámpago en cadena",
  "Invertir gravedad": "Invertir la gravedad",
  "Teletransportación por círculo": "Círculo de teletransportación",
  "Previsión": "Presciencia",
  "Tormenta de venganza": "Tormenta de la venganza",
  "Puerta": "Portal",
  "Aguijón ácido de Melf": "Flecha ácida de Melf",
  "Reencarnación": "Reencarnar",
  // ── Nombres oficiales del PHB 2024 ES (minúsculas tras la primera palabra) ──
  "Abjurar de los Enemigos": "Abjurar de los enemigos",
  "Abrasar Muertos Vivientes": "Abrasar muertos vivientes",
  "Acción Astuta": "Acción astuta",
  "Adepto en Rituales": "Adepto en rituales",
  "Apoteosis Arcana": "Apoteosis arcana",
  "Aprendiz de Mucho": "Aprendiz de mucho",
  "Artes Marciales": "Artes marciales",
  "Astucia Mágica": "Astucia mágica",
  "Atacante a la Carga": "Atacante a la carga",
  "Ataque Adicional": "Ataque adicional",
  "Ataque Furtivo": "Ataque furtivo",
  "Ataque Temerario": "Ataque temerario",
  "Ataques Estudiados": "Ataques estudiados",
  "Aura de Coraje": "Aura de coraje",
  "Aura de Protección": "Aura de protección",
  "Azote de Enemigos": "Azote de enemigos",
  "Azote de Magos": "Azote de magos",
  "Campeón Primordial": "Campeón primordial",
  "Canalizar Divinidad": "Canalizar divinidad",
  "Castigo de Paladín": "Castigo de paladín",
  "Cazador Persistente": "Cazador persistente",
  "Cazador Preciso": "Cazador preciso",
  "Combatiente Montado": "Combatiente montado",
  "Combatiente con Dos Armas": "Combatiente con dos armas",
  "Compañero Salvaje": "Compañero salvaje",
  "Concentración Agudizada": "Concentración agudizada",
  "Concentración Perfecta": "Concentración perfecta",
  "Concentración de Monje": "Concentración de monje",
  "Conjurador de Frío": "Conjurador de frío",
  "Conjurar Como Bestia": "Conjurar como bestia",
  "Conjuros Característicos": "Conjuros característicos",
  "Conocimiento Primigenio": "Conocimiento primigenio",
  "Contactar Patrón": "Contactar patrón",
  "Cuerpo y Mente": "Cuerpo y mente",
  "Defensa Superior": "Defensa superior",
  "Defensa sin Armadura": "Defensa sin armadura",
  "Desplazamiento Táctico": "Desplazamiento táctico",
  "Desviar Ataques": "Desviar ataques",
  "Desviar Energía": "Desviar energía",
  "Determinación Señorial": "Determinación señorial",
  "Don Épico": "Don épico",
  "Dos Ataques Adicionales": "Dos ataques adicionales",
  "Duelista Defensivo": "Duelista defensivo",
  "Embaucador Feérico": "Embaucador feérico",
  "Encarnación Mágica": "Encarnación mágica",
  "Enemigo Predilecto": "Enemigo predilecto",
  "Entrenamiento con Armas Marciales": "Entrenamiento con armas marciales",
  "Errante Rashemí": "Errante rashemí",
  "Esquiva Asombrosa": "Esquiva asombrosa",
  "Estilo de Combate": "Estilo de combate",
  "Expansión de Aura": "Expansión de aura",
  "Experto en Ballestas": "Experto en ballestas",
  "Experto en Habilidades": "Experto en habilidades",
  "Explorador Hábil": "Explorador hábil",
  "Filibustero Chondathano": "Filibustero chondathano",
  "Forma Salvaje": "Forma salvaje",
  "Fuente de Inspiración": "Fuente de inspiración",
  "Fuente de Magia": "Fuente de magia",
  "Furia Elemental": "Furia elemental",
  "Furia Elemental Mejorada": "Furia elemental mejorada",
  "Furia Implacable": "Furia implacable",
  "Furia Persistente": "Furia persistente",
  "Golpe Astuto": "Golpe astuto",
  "Golpe Astuto Mejorado": "Golpe astuto mejorado",
  "Golpe Aturdidor": "Golpe aturdidor",
  "Golpe Brutal": "Golpe brutal",
  "Golpe Brutal Mejorado": "Golpe brutal mejorado",
  "Golpe de Suerte": "Golpe de suerte",
  "Golpes Benditos": "Golpes benditos",
  "Golpes Benditos Mejorados": "Golpes benditos mejorados",
  "Golpes Potenciados": "Golpes potenciados",
  "Golpes Radiantes": "Golpes radiantes",
  "Golpes Taimados": "Golpes taimados",
  "Guardián de los Mythales": "Guardián de los mythales",
  "Hechicería Innata": "Hechicería innata",
  "Imponer las Manos": "Imponer las manos",
  "Influencia Feérica": "Influencia feérica",
  "Influencia Sombría": "Influencia sombría",
  "Inspiración Bárdica": "Inspiración bárdica",
  "Inspiración Superior": "Inspiración superior",
  "Instinto Salvaje": "Instinto salvaje",
  "Intercesión Divina": "Intercesión divina",
  "Intercesión Divina Mayor": "Intercesión divina mayor",
  "Invocaciones Sobrenaturales": "Invocaciones sobrenaturales",
  "Jerga de Ladrones": "Jerga de ladrones",
  "Juramento de los Genios Nobles": "Juramento de los genios nobles",
  "Justicia Callejera": "Justicia callejera",
  "Ladrón de Tumbas Mulhorandín": "Ladrón de tumbas mulhorandín",
  "Lanzador Preciso": "Lanzador preciso",
  "Lanzador Ritual": "Lanzador ritual",
  "Lanzador en Combate": "Lanzador en combate",
  "Lanzamiento de Conjuros": "Lanzamiento de conjuros",
  "Ligeramente Acorazado": "Ligeramente acorazado",
  "Luz DEL DÍA": "Luz del día",
  "Líder Inspirador": "Líder inspirador",
  "Maestro Sobrenatural": "Maestro sobrenatural",
  "Maestro Táctico": "Maestro táctico",
  "Maestro de Armas": "Maestro de armas",
  "Maestro en Armaduras Medias": "Maestro en armaduras medias",
  "Maestro en Armaduras Pesadas": "Maestro en armaduras pesadas",
  "Maestro en Armas Pesadas": "Maestro en armas pesadas",
  "Maestro en Armas de Asta": "Maestro en armas de asta",
  "Maestro en Escudos": "Maestro en escudos",
  "Maestría Sobre Conjuros": "Maestría sobre conjuros",
  "Maestría con Armas": "Maestría con armas",
  "Magia de Genio": "Magia de genio",
  "Magia del Pacto": "Magia del pacto",
  "Mejora de Característica": "Mejora de característica",
  "Memorizar Conjuro": "Memorizar conjuro",
  "Mente Aguda": "Mente aguda",
  "Mente Escurridiza": "Mente escurridiza",
  "Mente Táctica": "Mente táctica",
  "Metabolismo Asombroso": "Metabolismo asombroso",
  "Moderadamente Acorazado": "Moderadamente acorazado",
  "Morador de Tierras sin Magia": "Morador de tierras sin magia",
  "Movimiento Acrobático": "Movimiento acrobático",
  "Movimiento Rápido": "Movimiento rápido",
  "Movimiento sin Armadura": "Movimiento sin armadura",
  "Muy Acorazado": "Muy acorazado",
  "Orden Divina": "Orden divina",
  "Orden Primigenia": "Orden primigenia",
  "Palabras de Creación": "Palabras de creación",
  "Pescador en Hielo": "Pescador en hielo",
  "Poderío Indómito": "Poderío indómito",
  "Puntería Certera": "Puntería certera",
  "Recuperación Arcana": "Recuperación arcana",
  "Recuperación Mágica": "Recuperación mágica",
  "Resurgimiento Salvaje": "Resurgimiento salvaje",
  "Salto Instintivo": "Salto instintivo",
  "Secretos Mágicos": "Secretos mágicos",
  "Sentidos Salvajes": "Sentidos salvajes",
  "Sentir el Peligro": "Sentir el peligro",
  "Superviviente Disciplinado": "Superviviente disciplinado",
  "Talentos Fiables": "Talentos fiables",
  "Tirador de Primera": "Tirador de primera",
  "Tocado por los Mythales": "Tocado por los mythales",
  "Tocado por un Genio": "Tocado por un genio",
  "Tomar Aliento": "Tomar aliento",
  "Toque Reparador": "Toque reparador",
  "Tres Ataques Adicionales": "Tres ataques adicionales",
  "Velo de la Naturaleza": "Velo de la naturaleza",
  "Versado en el Fuego Mágico": "Versado en el fuego mágico",
  "Versado en un Elemento": "Versado en un elemento",
  "★ Don de la Absorción de Almas": "★ Don de la absorción de almas",
  "★ Don de la Comunicación": "★ Don de la comunicación",
  "★ Don de la Fortaleza": "★ Don de la fortaleza",
  "★ Don de la Furia de la Tormenta": "★ Don de la furia de la tormenta",
  "★ Don de la Habilidad": "★ Don de la habilidad",
  "★ Don de la Pericia en Combate": "★ Don de la pericia en combate",
  "★ Don de la Recuperación": "★ Don de la recuperación",
  "★ Don de la Resistencia Desesperada": "★ Don de la resistencia desesperada",
  "★ Don de la Resistencia a Energías": "★ Don de la resistencia a energías",
  "★ Don de la Salud Plena": "★ Don de la salud plena",
  "★ Don de la Velocidad": "★ Don de la velocidad",
  "★ Don de la Visión Verdadera": "★ Don de la visión verdadera",
  "★ Don de las Formas Fluidas": "★ Don de las formas fluidas",
  "★ Don del Ataque Imparable": "★ Don del ataque imparable",
  "★ Don del Derramamiento de Sangre": "★ Don del derramamiento de sangre",
  "★ Don del Destino": "★ Don del destino",
  "★ Don del Dominio de los Venenos": "★ Don del dominio de los venenos",
  "★ Don del Espíritu de la Noche": "★ Don del espíritu de la noche",
  "★ Don del Favor de la Fortuna": "★ Don del favor de la fortuna",
  "★ Don del Fulgor Exquisito": "★ Don del fulgor exquisito",
  "★ Don del Jolgorio": "★ Don del jolgorio",
  "★ Don del Recuerdo de Conjuros": "★ Don del recuerdo de conjuros",
  "★ Don del Sol Brillante": "★ Don del sol brillante",
  "★ Don del Terror": "★ Don del terror",
  "★ Don del Viaje Dimensional": "★ Don del viaje dimensional",
  "✦ Atacante Salvaje": "✦ Atacante salvaje",
  "✦ Chispa del Fuego Mágico": "✦ Chispa del fuego mágico",
  "✦ Matón de Taberna": "✦ Matón de taberna",
  "Caótico Bueno": "Caótico bueno",
  "Caótico Malvado": "Caótico malvado",
  "Caótico Neutral": "Caótico neutral",
  "Legal Bueno": "Legal bueno",
  "Legal Malvado": "Legal malvado",
  "Legal Neutral": "Legal neutral",
  "Neutral Bueno": "Neutral bueno",
  "Neutral Malvado": "Neutral malvado",
  "Neutral Verdadero": "Neutral verdadero",
  "Clase de Armadura": "Clase de armadura",
  "Competencia con Herramientas": "Competencia con herramientas",
  "Conjuros de Caminante Invernal": "Conjuros de caminante invernal",
  "Conjuros del Fuego Mágico": "Conjuros del fuego mágico",
  "Conjuros del Infernal": "Conjuros del infernal",
  "Juego de Manos": "Juego de manos",
  "Trato con Animales": "Trato con animales",
  "Conocimiento Arcano": "Conocimiento arcano",
  "Protección de la Naturaleza": "Protección de la naturaleza",
  "Puntos de Experiencia": "Puntos de experiencia",
};
const renombrar = n => RENOMBRES[n] ?? n;
// ─── Puntuaciones de característica: base + modificadores ────────────────────
// PHB 2024, cap. 2: matriz estándar, tiradas (4d6, se descarta el menor) y coste en puntos (27 puntos, 8–15)
const MATRIZ_ESTANDAR = [15, 14, 13, 12, 10, 8];
const COSTE_PUNTOS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const PUNTOS_TOTALES = 27;
const tirar4d6 = () => {
  const dados = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 6));
  const total = dados.reduce((a, b) => a + b, 0) - Math.min(...dados);
  return { dados, total };
};
// Base según el método elegido (las características sin asignar quedan en 10)
const baseSegunMetodo = c => {
  const m = c.metodoCar || "libre";
  if (m === "puntos") return { ...c.compra };
  if (m === "estandar" || m === "tiradas") {
    const valores = m === "estandar" ? MATRIZ_ESTANDAR : (c.tiradas || []).map(t => t.total);
    return Object.fromEntries(ATTRS.map(a => {
      const i = c.asignacion?.[a];
      return [a, i !== undefined && i !== "" && valores[i] !== undefined ? valores[i] : 10];
    }));
  }
  return { ...c.base };
};
// Mejora que aporta una dote: fija según la dote, o la elegida por el jugador (d.asiSel)
const asiDeDote = d => {
  const info = (typeof DATOS_DOTE !== "undefined" && DATOS_DOTE[d.nombre]?.asi) || null;
  if (!info) return d.asi || {};                       // dote personalizada: lo que se haya anotado
  if (!info.elige) return info;                        // p. ej. { des: 1 }
  const out = {};
  for (const a of (d.asiSel || []).slice(0, info.elige)) if (a) out[a] = (out[a] || 0) + 1;
  return out;
};
// Desglose de modificadores por característica
const modsCaracteristica = c => {
  const tras = c.asiAplicado || {};
  const dotes = {};
  for (const d of (c.dotes || [])) for (const [a, v] of Object.entries(asiDeDote(d))) dotes[a] = (dotes[a] || 0) + (Number(v) || 0);
  return { tras, dotes, otros: c.otrosMod || {} };
};
const recalcCaracteristicas = c => {
  if (!c.base) return c;
  const base = baseSegunMetodo(c);
  const { tras, dotes, otros } = modsCaracteristica(c);
  const next = { ...c };
  for (const a of ATTRS) next[a] = (base[a] || 0) + (tras[a] || 0) + (dotes[a] || 0) + (Number(otros[a]) || 0);
  return next;
};
// ─── Ataques: bonificador y daño (PHB 2024, cap. 1 «Combate» y cap. 6 «Armas») ─
// Ataque con arma: d20 + modificador (Fuerza cuerpo a cuerpo, Destreza a distancia; «sutil»: el mayor)
// + bonificador por competencia si eres competente. Daño: dado del arma + el mismo modificador.
const ATAQUE_SIN_ARMAS = { nombre: "Ataque sin armas", cat: "simple", tipo: "melee", dano: "1 contundente", props: "—", maestria: "—" };
const tieneDote = (c, n) => (c.dotes || []).some(d => d.nombre === n);
const nivelEn = (c, clase) => (c.progresion || []).filter(p => p.clase === clase).reduce((t, p) => t + (p.niveles || 0), 0);
// Competencia con armas: todas las clases dan armas sencillas; marciales: Bárbaro, Explorador, Guerrero
// y Paladín (también al hacerse multiclase), Clérigo Protector y Druida Guardián (marcar a mano),
// dote Entrenamiento con armas marciales; Monje inicial: marciales ligeras; Pícaro inicial: marciales sutiles o ligeras.
const competenteConArma = (c, w) => {
  if (w.nombre === ATAQUE_SIN_ARMAS.nombre || w.cat === "simple") return true;
  const clases = (c.progresion || []).filter(p => p.clase).map(p => p.clase);
  if (clases.some(x => ["Bárbaro", "Explorador", "Guerrero", "Paladín"].includes(x))) return true;
  if (tieneDote(c, "Entrenamiento con armas marciales")) return true;
  const p = (w.props || "").toLowerCase(), inicial = clases[0];
  if (inicial === "Monje" && /liger/.test(p) && w.tipo === "melee") return true;
  if (inicial === "Pícaro" && /liger|sutil/.test(p)) return true;
  return false;
};
const dadoMedia = d => { const m = /^(\d+)d(\d+)$/.exec(d || ""); return m ? m[1] * (Number(m[2]) + 1) / 2 : Number(d) || 0; };
const fmtDano = (dado, mod, tipo) => /^\d+$/.test(dado)
  ? `${Math.max(1, Number(dado) + mod)} ${tipo}`.trim()                       // daño fijo (ataque sin armas: 1 + mod. Fue)
  : `${dado}${mod ? (mod > 0 ? `+${mod}` : `${mod}`) : ""} ${tipo}`.trim();
const calcAtaque = (c, a) => {
  const prof = calcProf(nivelTotal(c.progresion));
  const notas = [];
  if (a.tipoAtk === "conjuro") {
    const attr = ATTRS.find(k => ATTR_NOMBRE[k] === c.conjAttr || k === c.conjAttr) || "";
    const mod = attr ? calcMod(c[attr]) : 0;
    const bono = mod + prof + (Number(a.extraAtk) || 0);
    return { bono: fmtBono(bono), dano: a.dano || "", notas: attr ? [`${ATTR_CORTO[attr]} ${fmtBono(mod)} + competencia ${fmtBono(prof)}`] : ["Elige la característica de lanzamiento en «Conjuros»"] };
  }
  const w = a.arma === ATAQUE_SIN_ARMAS.nombre ? ATAQUE_SIN_ARMAS : ARMAS_DB.find(x => x.nombre === a.arma);
  if (!w) return { bono: a.bono || "", dano: a.dano || "", notas: [] };
  const props = (w.props || "").toLowerCase();
  const sutil = /sutil/.test(props), distancia = w.tipo === "ranged", lanzada = !!a.lanzada && /arrojadiz/.test(props);
  const fue = calcMod(c.fue), des = calcMod(c.des);
  // Monje: armas de monje (sencillas cuerpo a cuerpo y marciales cuerpo a cuerpo ligeras) y ataques sin armas
  const nvMonje = nivelEn(c, "Monje");
  const armaMonje = nvMonje > 0 && !distancia && (w === ATAQUE_SIN_ARMAS || w.cat === "simple" || /liger/.test(props));
  let attr = a.caract && a.caract !== "auto" ? a.caract : distancia ? "des" : (sutil || armaMonje) ? (des > fue ? "des" : "fue") : "fue";
  const mod = calcMod(c[attr]);
  const comp = a.comp === "si" ? true : a.comp === "no" ? false : competenteConArma(c, w);
  const magia = Number(a.magico) || 0;
  let bono = mod + (comp ? prof : 0) + magia + (Number(a.extraAtk) || 0);
  if (distancia && tieneDote(c, "Tiro con arco")) { bono += 2; notas.push("Tiro con arco +2"); }
  // Dado de daño
  let [dado, ...tipoD] = (w.dano || "").split(" ");
  const versatil = /versátil \((\d+d\d+)\)/.exec(props);
  if (versatil && a.dosManos) dado = versatil[1];
  if (w === ATAQUE_SIN_ARMAS && tieneDote(c, "Combate sin armas")) { dado = a.dosManos ? "1d8" : "1d6"; notas.push("Combate sin armas"); }
  if (armaMonje) {
    const da = nvMonje >= 17 ? "1d12" : nvMonje >= 11 ? "1d10" : nvMonje >= 5 ? "1d8" : "1d6";
    if (dadoMedia(da) > dadoMedia(dado)) { dado = da; notas.push("Artes marciales"); }
  }
  let dmod = mod + magia + (Number(a.extraDano) || 0);
  if (!distancia && !lanzada && !/a dos manos/.test(props) && !a.dosManos && w !== ATAQUE_SIN_ARMAS && tieneDote(c, "Duelo")) { dmod += 2; notas.push("Duelo +2"); }
  if (lanzada && tieneDote(c, "Combate con armas arrojadizas")) { dmod += 2; notas.push("Armas arrojadizas +2"); }
  if (c.enFuria && attr === "fue" && nivelEn(c, "Bárbaro") > 0) {
    const nb = nivelEn(c, "Bárbaro"), f = nb >= 16 ? 4 : nb >= 9 ? 3 : 2;
    dmod += f; notas.push(`Furia +${f}`);
  }
  if (!comp) notas.push("Sin competencia");
  notas.unshift(`${ATTR_CORTO[attr]} ${fmtBono(mod)}${comp ? ` + competencia ${fmtBono(prof)}` : ""}${magia ? ` + mágica ${fmtBono(magia)}` : ""}`);
  return { bono: fmtBono(bono), dano: fmtDano(dado, dmod, tipoD.join(" ")), notas };
};
// Lo que se muestra/exporta de un ataque (los manuales se usan tal cual)
const vistaAtaque = (c, a) => {
  if (!a || !a.tipoAtk || a.tipoAtk === "manual") return a;
  const r = calcAtaque(c, a);
  const w = ARMAS_DB.find(x => x.nombre === a.arma);
  return { ...a, nombre: a.nombre || a.arma || "", bono: r.bono, dano: r.dano, maestria: a.maestria && a.maestria !== "—" ? a.maestria : (w?.maestria || a.maestria) };
};

// ─── Velocidad (PHB 2024: especies, rasgos de clase, dotes y armadura) ───────
const fmtM = m => `${String(Math.round(m * 10) / 10).replace(".", ",")} m`;
const calcVelocidad = c => {
  const esp = c.especie || "";
  const base = esp.startsWith("Goliat") || esp === "Elfo (Elfo de los Bosques)" ? 10.5 : 9;
  const notas = [`${esp || "Especie"}: ${fmtM(base)}`];
  let v = base;
  const arm = (c.armaduras || []).filter(a => a.equipada);
  const pesada = arm.find(a => a.tipo === "Pesada");
  const conArmadura = arm.some(a => a.tipo !== "Escudo"), conEscudo = arm.some(a => a.tipo === "Escudo");
  const sumar = (m, txt) => { v += m; notas.push(`${txt} ${m > 0 ? "+" : ""}${fmtM(m)}`); };
  if (nivelEn(c, "Bárbaro") >= 5 && !pesada) sumar(3, "Movimiento rápido");
  const nm = nivelEn(c, "Monje");
  if (nm >= 2 && !conArmadura && !conEscudo) sumar(nm >= 18 ? 9 : nm >= 14 ? 7.5 : nm >= 10 ? 6 : nm >= 6 ? 4.5 : 3, "Movimiento sin armadura");
  const errante = nivelEn(c, "Explorador") >= 6;
  if (errante && !pesada) sumar(3, "Errante");
  if ((c.progresion || []).some(p => p.clase === "Paladín" && p.subclase === "✦ Juramento de Gloria" && p.niveles >= 7)) sumar(3, "Aura de celeridad");
  if (tieneDote(c, "Veloz")) sumar(3, "Veloz");
  if (tieneDote(c, "★ Don de la velocidad")) sumar(9, "Don de la velocidad");
  if (pesada && (pesada.fueMín || 0) > (c.fue || 0)) sumar(-3, `${pesada.nombre} sin Fue ${pesada.fueMín}`);
  if (Number(c.velOtros)) sumar(Number(c.velOtros), "Otros");
  v = Math.max(0, v);
  const extra = [];
  if (errante || tieneDote(c, "Atleta")) extra.push(`trepar ${fmtM(v)}`);
  if (errante) extra.push(`nadar ${fmtM(v)}`);
  const temp = [];
  if (esp.startsWith("Dracónido") && nivelTotal(c.progresion) >= 5) temp.push("Vuelo dracónico (temporal)");
  if (esp === "Aasimar" && nivelTotal(c.progresion) >= 3) temp.push("Revelación celestial: alas (temporal)");
  return { andar: v, texto: fmtM(v), extra, temp, notas };
};

// ─── PDF directo: renderiza el HTML de la hoja y lo convierte en un PDF descargable ───
// (evita el diálogo de impresión, cuyos márgenes y escalado varían según el navegador)
const generarPDFDirecto = async (html, archivo) => {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import("html2canvas"), import("jspdf")]);
  const aviso = document.createElement("div");
  aviso.textContent = "Generando PDF…";
  aviso.style.cssText = "position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:99999;background:#140f07;color:#e8d5a3;border:1px solid #5a3a18;padding:8px 16px;border-radius:6px;font:600 14px Georgia,serif";
  document.body.appendChild(aviso);
  const ifr = document.createElement("iframe");
  ifr.style.cssText = "position:fixed;left:-10000px;top:0;width:900px;height:1200px;border:0;visibility:hidden";
  document.body.appendChild(ifr);
  try {
    const d = ifr.contentDocument;
    d.open(); d.write(html); d.close();
    await Promise.all([...d.images].map(i => i.complete ? null : new Promise(r => { i.onload = i.onerror = r; })));
    if (d.fonts?.ready) await d.fonts.ready;
    await new Promise(r => setTimeout(r, 150));
    const opts = { scale: 2.5, backgroundColor: "#ffffff", useCORS: true, logging: false };
    const jpg = c => c.toDataURL("image/jpeg", 0.92);
    let pdf = null;
    const nuevaPagina = (w, h) => {
      if (!pdf) pdf = new jsPDF({ unit: "pt", format: [w, h], orientation: w > h ? "l" : "p", compress: true });
      else pdf.addPage([w, h], w > h ? "l" : "p");
    };

    // Hojas oficiales: una página del tamaño de la hoja (603×774 pt)
    for (const hoja of d.querySelectorAll(".sheet-page")) {
      hoja.style.margin = "0"; hoja.style.boxShadow = "none";
      const c = await html2canvas(hoja, opts);
      nuevaPagina(603, 774);
      pdf.addImage(jpg(c), "JPEG", 0, 0, 603, 774, undefined, "FAST");
    }

    // Hojas de texto: A4, empaquetando bloques sin cortarlos cuando caben
    const A4w = 595.28, A4h = 841.89, mg = 34;
    const anchoPx = 700, k = (A4w - 2 * mg) / anchoPx, altoPx = (A4h - 2 * mg) / k, hueco = 8;
    for (const pg of d.querySelectorAll(".txt-page")) {
      pg.style.cssText += ";padding:0;margin:0;box-shadow:none;max-width:none;width:" + anchoPx + "px;background:#fff";
      const bloques = [...pg.children];
      let y = altoPx + 1; // fuerza página nueva al empezar
      for (let i = 0; i < bloques.length; i++) {
        const b = bloques[i];
        const h = b.getBoundingClientRect().height;
        if (h < 1) continue;
        const sig = bloques[i + 1];
        const reserva = b.classList.contains("txt-h1") && sig ? Math.min(h + hueco + sig.getBoundingClientRect().height, altoPx) : h;
        const c = await html2canvas(b, opts);
        if (h <= altoPx) {
          if (y + reserva > altoPx) { nuevaPagina(A4w, A4h); y = 0; }
          pdf.addImage(jpg(c), "JPEG", mg, mg + y * k, anchoPx * k, h * k, undefined, "FAST");
          y += h + hueco;
        } else {
          // Bloque más alto que una página: se trocea por filas de la imagen
          const porTrozo = Math.floor(c.height * (altoPx / h));
          for (let off = 0; off < c.height; off += porTrozo) {
            const alto = Math.min(porTrozo, c.height - off);
            const t = document.createElement("canvas");
            t.width = c.width; t.height = alto;
            t.getContext("2d").drawImage(c, 0, off, c.width, alto, 0, 0, c.width, alto);
            nuevaPagina(A4w, A4h);
            pdf.addImage(jpg(t), "JPEG", mg, mg, anchoPx * k, (alto / c.height) * h * k, undefined, "FAST");
            y = ((off + alto) / c.height) * h + hueco;
          }
          y = y % altoPx;
        }
      }
    }
    pdf.save(archivo);
  } finally {
    ifr.remove();
    aviso.remove();
  }
};


// ─── Lanzamiento de conjuros: trucos, preparados y espacios según clase y nivel ───
const _normT = x => (x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
// Columnas de las filas "Tabla —" de la clase, acumuladas hasta un nivel
const columnasTabla = (clase, nivel) => {
  const rasgos = RASGOS_CLASE[clase] || {}, cols = {};
  for (let n = 1; n <= nivel; n++)
    for (const r of (rasgos[n] || [])) {
      if (!r.startsWith("Tabla — ")) continue;
      for (const parte of r.slice(8).split(" | ")) {
        const m = parte.match(/^(.+?): (.+)$/);
        if (m) cols[_normT(m[1])] = m[2];
      }
    }
  return cols;
};
const _num = v => { const n = parseInt(v, 10); return Number.isFinite(n) ? n : 0; };
// Tabla de espacios de conjuro por nivel de lanzador (PHB 2024: multiclase y lanzadores completos)
const ESPACIOS_LANZADOR = [null,
  [2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],
  [4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],
  [4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]];
// Lanzadores: tipo completo (1), mitad (redondeo arriba), tercio (subclase, redondeo abajo) o pacto
const TIPO_LANZADOR = { Bardo:"completo", Clérigo:"completo", Druida:"completo", Hechicero:"completo", Mago:"completo",
  Paladín:"mitad", Explorador:"mitad", Artífice:"mitad", Brujo:"pacto" };
const SUBCLASE_TERCIO = {
  "✦ Caballero Arcano":  { lista:"Mago", truco:[2,10], aptitud:"Inteligencia" },
  "✦ Embaucador Arcano": { lista:"Mago", truco:[2,10], aptitud:"Inteligencia" },
  "Guerrero de las Artes Místicas": { lista:"Hechicero", truco:[2,10], aptitud:"Sabiduría" },
};
const PREPARADOS_TERCIO = [0,0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13];
// Resumen de lanzamiento de un nivel concreto de una entrada de la progresión
const lanzamientoEntrada = (p, nivel) => {
  const tipo = TIPO_LANZADOR[p.clase];
  if (tipo) {
    const c = columnasTabla(p.clase, nivel);
    return { tipo, trucos: _num(c["trucos"]), preparados: _num(c["conjuros preparados"]),
      pacto: tipo === "pacto" ? { n: _num(c["espacios de conjuro"]), nivel: _num(c["nivel de los espacios"]) } : null,
      invocaciones: _num(c["invocaciones sobrenaturales"]) };
  }
  const t = SUBCLASE_TERCIO[p.subclase];
  if (t && nivel >= 3) return { tipo: "tercio", trucos: t.truco[0] + (nivel >= t.truco[1] ? 1 : 0), preparados: PREPARADOS_TERCIO[nivel] || 0, pacto: null, invocaciones: 0 };
  return null;
};
const nivelLanzador = (progresion) => {
  const ent = progresion.filter(p => p.clase).map(p => {
    const tipo = TIPO_LANZADOR[p.clase] || (SUBCLASE_TERCIO[p.subclase] && p.niveles >= 3 ? "tercio" : null);
    return { tipo, n: p.niveles || 0 };
  }).filter(e => e.tipo && e.tipo !== "pacto");
  // Con una sola clase lanzadora se usa su propia tabla (el tercio redondea hacia arriba); en multiclase, hacia abajo
  const sola = ent.length === 1;
  return ent.reduce((t, e) => t + (e.tipo === "completo" ? e.n : e.tipo === "mitad" ? Math.ceil(e.n / 2)
    : sola ? Math.ceil(e.n / 3) : Math.floor(e.n / 3)), 0);
};
// Aptitud mágica por clase (PHB 2024) y valores derivados
const APTITUD_CLASE = { Bardo: "Carisma", Brujo: "Carisma", Hechicero: "Carisma", Paladín: "Carisma",
  Clérigo: "Sabiduría", Druida: "Sabiduría", Explorador: "Sabiduría", Mago: "Inteligencia", Artífice: "Inteligencia" };
const aptitudFila = f => APTITUD_CLASE[f.clase] || SUBCLASE_TERCIO[f.subclase]?.aptitud || "";
const valoresLanzamiento = (c, f) => {
  const nombre = aptitudFila(f);
  const attr = ATTRS.find(k => ATTR_NOMBRE[k] === nombre);
  if (!attr) return null;
  const mod = calcMod(c[attr]), prof = calcProf(nivelTotal(c.progresion));
  return { nombre, mod, cd: 8 + mod + prof, ataque: mod + prof };
};
// Cálculo completo del personaje
const calcularLanzamiento = (char) => {
  const filas = [];
  for (const p of char.progresion.filter(p => p.clase)) {
    const nv = p.niveles || 0;
    const ahora = lanzamientoEntrada(p, nv); if (!ahora) continue;
    const antes = nv > 1 ? lanzamientoEntrada(p, nv - 1) : null;
    const t3 = SUBCLASE_TERCIO[p.subclase];
    filas.push({ clase: p.clase, subclase: p.subclase, niveles: nv, lista: t3 ? t3.lista : p.clase,
      ...ahora,
      nuevosTrucos: Math.max(0, ahora.trucos - (antes?.trucos || 0)),
      nuevosPrep: Math.max(0, ahora.preparados - (antes?.preparados || 0)),
      libro: p.clase === "Mago" ? 6 + 2 * (nv - 1) : 0 });
  }
  const nl = nivelLanzador(char.progresion);
  const espacios = nl > 0 ? ESPACIOS_LANZADOR[Math.min(20, nl)] : [];
  const pacto = filas.find(f => f.pacto && f.pacto.n);
  return { filas, nl, espacios, pacto: pacto ? pacto.pacto : null };
};

// ─── Pericia (expertise) que conceden las clases: [nivel, cantidad] ───
const PERICIA_CLASE = { Bardo: [[2,2],[9,2]], Pícaro: [[1,2],[6,2]], Explorador: [[2,1],[9,2]], Mago: [[2,1]] };
const PERICIA_RESTRINGIDA = { Mago: ["arcanos","historia","investigacion","medicina","naturaleza","religion"] };
const hueco_pericias = (clase, nivel) => (PERICIA_CLASE[clase] || []).reduce((t, [n, k]) => t + (nivel >= n ? k : 0), 0);

const MATERIALES = {"Acelerar": "una viruta de raíz de regaliz", "Adivinación": "incienso que valga al menos 25 po, que se consume como parte del conjuro", "Agrandar/reducir": "una pizca de hierro en polvo", "Alarma": "una campana e hilo de plata", "Aliento de dragón": "una guindilla", "Alzar a los muertos": "un diamante que valga al menos 500 po y que se consume como parte del conjuro", "Amistad": "un poco de maquillaje", "Anillo de Relámpagos": "un poco de pelaje y un anillo de cristal", "Animar a los muertos": "una gota de sangre, un pedazo de carne y una pizca de polvo de hueso", "Antipatía/simpatía": "una mezcla de vinagre y miel", "Armadura de Agathys": "un trozo de vidrio azul", "Armadura de mago": "un trozo de piel curtida", "Armadura de muerte": "un ónice que valga al menos 50 po, que se consume como parte del conjuro", "Atadura planar": "una joya que valga al menos 1000 po y que se consume como parte del conjuro", "Augurio": "palitos, huesos, cartas u otros abalorios marcados de forma especial que valgan al menos 25 po", "Aura mágica de Nystul": "un pequeño cuadrado de seda", "Aura sagrada": "un relicario que valga al menos 1000 po", "Auxilio": "una tira de tela blanca", "Avalancha de Energía Negativa": "un hueso roto y un cuadrado de seda negra", "Bendición": "un símbolo sagrado que valga al menos 5 po", "Boca mágica": "polvo de jade que valga al menos 10 po, que se consume como parte del conjuro", "Bola de fuego": "una pelota de guano de murciélago y azufre", "Bola de fuego de explosión retardada": "una pelota de guano de murciélago y azufre", "Buenas bayas": "una rama de muérdago", "Caldero burbujeante de Tasha": "un cucharón bañado en oro que valga al menos 500 po", "Calentar metal": "un trozo de hierro y una llama", "Cambiar de forma": "una diadema de jade que valga al menos 1500 po", "Caminar sobre el agua": "un trozo de corcho", "Campo antimagia": "virutas de hierro", "Campo de Duelo": "una bandera de seda que valga al menos 100 po", "Capa lunar de Alustriel": "una piedra lunar que valga al menos 50 po", "Carcaj veloz": "una aljaba que valga al menos 1 po", "Cautiverio": "una estatuilla del objetivo que valga al menos 5000 po", "Caída de pluma": "una pluma pequeña o un poco de plumón", "Cerradura arcana": "polvo de oro que valga al menos 25 po, que se consume como parte del conjuro", "Clarividencia": "un canalizador que valga al menos 100 po; puede ser una trompetilla enjoyada o un ojo de cristal", "Clon": "un diamante que valga al menos 1000 po, que se consume como parte del conjuro, y un recipiente sellable que valga al menos 2000 po y sea lo bastante grande como para alojar a la criatura que se clone", "Cofre oculto de Leomund": "un cofre con unas dimensiones de 90 cm por 60 cm por 60 cm, construido de materiales raros que valgan al menos 5000 po, así como una réplica Diminuta hecha de los mismos materiales y que valga al menos 50 po", "Comunión": "incienso", "Confusión": "tres cáscaras de nuez", "Conjurar autómatas": "una rueda dentada de latón", "Conjurar descarga de proyectiles": "un arma cuerpo a cuerpo o a distancia que valga al menos 1 pc", "Conjurar lluvia de flechas": "un arma cuerpo a cuerpo o a distancia que valga al menos 1 pc", "Cono de frío": "un cono pequeño de cristal o vidrio", "Conocer las leyendas": "incienso que valga al menos 250 po, que se consume como parte del conjuro, y cuatro tiras de marfil que valgan al menos 50 po", "Consagrar": "incienso que valga al menos 1000 po, que se consume como parte del conjuro", "Contingencia": "una estatuilla de ti tallada y decorada con gemas que valga al menos 1500 po", "Controlar agua": "una mezcla de agua y polvo", "Controlar el clima": "incienso para quemar", "Cordón de flechas": "una trenza ornamental", "Creación": "un pincel", "Crear muerto viviente": "un ónice negro que valga al menos 150 po por cada cadáver", "Crear o destruir agua": "una mezcla de agua y arena", "Crecimiento espinoso": "siete espinas", "Cuchillo de hielo": "una gota de agua o un trozo de hielo", "Cuerpo de Hierro": "polvo de diamante que valga al menos 250 po, que se consume como parte del conjuro", "Círculo de muerte": "una perla negra pulverizada que valga al menos 500 po", "Círculo de teletransportación": "tintas inusuales que valgan al menos 50 po, que se consumen como parte del conjuro", "Círculo mágico": "sal y plata en polvo que valga al menos 100 po, que se consumen como parte del conjuro", "De la carne a la piedra": "una pluma de cocatriz", "Desintegrar": "un imán natural y polvo", "Despertar": "un ágata que valga al menos 1000 po y que se consume como parte del conjuro", "Desplazamiento entre planos": "una vara de metal con forma de horquilla que valga al menos 250 po y esté sintonizada con un plano de existencia", "Destierro": "un pentáculo", "Detectar pensamientos": "1 pieza de cobre", "Detectar venenos y enfermedades": "una hoja de tejo", "Detonar": "un trozo de yesca", "Disco flotante de Tenser": "una gota de mercurio", "Disipar el bien y el mal": "plata y hierro en polvo", "Don de lenguas": "un zigurat en miniatura", "Dormir": "una pizca de arena o pétalos de rosa", "Dulce descanso": "2 piezas de cobre, que se consumen como parte del conjuro", "Emanación elemental de Songal": "una perla que valga al menos 100 po", "Encantar animal": "unas migajas de comida", "Encontrar el camino": "un juego de herramientas de adivinación, como cartas o runas, que valga al menos 100 po", "Encontrar familiar": "incienso para quemar que valga al menos 10 po, que se consume como parte del conjuro", "Enlace telepático de Rary": "dos huevos", "Ensueño": "un puñado de arena", "Entender idiomas": "una pizca de hollín y sal", "Escudo de fe": "un pergamino de plegarias", "Escudo de fuego": "una luciérnaga o una pizca de fósforo", "Esferas brillantes de Elminster": "un ópalo que valga al menos 1000 po", "Escudriñar": "un canalizador que valga al menos 1000 po, como una bola de cristal, un espejo o una pila llena de agua", "Esfera congelante de Otiluke": "una esfera de cristal en miniatura", "Esfera de llamas": "una bola de cera", "Esfera elástica de Otiluke": "una esfera de cristal", "Esfera vitriólica": "una gota de bilis", "Espada de Mordenkainen": "una espada en miniatura que valga al menos 250 po", "Espejos Hechizantes": "un fragmento de espejo", "Espíritus guardianes": "un pergamino de plegarias", "Explosión solar": "un trozo de heliolita", "Falsa vida": "una gota de alcohol", "Familiar de Batalla": "un diamante que valga al menos 25 po", "Festín de héroes": "un cuenco incrustado de gemas que valga al menos 1000 po y que se consume como parte del conjuro", "Fingir muerte": "una pizca de tierra de cementerio", "Flecha ácida de Melf": "ruibarbo en polvo", "Forma gaseosa": "un poco de gasa", "Fuerza fantasmal": "un poco de vellón", "Glifo custodio": "diamante en polvo que valga al menos 200 po, que se consume como parte del conjuro", "Globo de invulnerabilidad": "una cuenta de cristal", "Golpe de viento acerado": "un arma cuerpo a cuerpo que valga al menos 1 pp", "Golpe flamígero": "una pizca de azufre", "Grasa": "un poco de piel de cerdo o de mantequilla", "Guardas y guardias": "una vara de plata que valga al menos 10 po", "Haz desorientador": "una mano de arcilla en miniatura", "Hablar con los muertos": "incienso para quemar", "Hacer añicos": "una lasca de mica", "Hambre de Hadar": "un tentáculo en salmuera", "Hoja de fuego": "una hoja de zumaque", "Homúnculos serviciales de Deryan": "polvo de piedras preciosas que valga al menos 100 po, que se consume como parte del conjuro, y un juego de herramientas de artesano con las que tengas competencia", "Identificar": "una perla que valga al menos 100 po", "Ilusión menor": "un poco de vellón", "Ilusión programada": "polvo de jade con un valor de al menos 25 po", "Imagen mayor": "un poco de vellón", "Imagen silenciosa": "un poco de vellón", "Impacto certero": "un arma con la que tengas competencia y que valga al menos 1 pc", "Indetectable": "una pizca de diamante en polvo que valga al menos 25 po, que se consume como parte del conjuro", "Inmovilizar monstruo": "un trozo de hierro recto", "Inmovilizar persona": "un trozo de hierro recto", "Invertir la gravedad": "un imán natural y virutas de hierro", "Invisibilidad": "una pestaña envuelta en goma arábiga", "Invocación instantánea de Drawmij": "un zafiro que valga al menos 1000 po", "Invocar Dinosaurio": "una escama pulida que valga al menos 600 po", "Invocar Planta": "hierbas que valgan al menos 500 po", "Invocar aberración": "un tentáculo en salmuera y un globo ocular en un vial con incrustaciones de platino que valga al menos 400 po", "Invocar autómata": "una caja de seguridad que valga al menos 400 po", "Invocar bestia": "una pluma, un poco de pelaje y cola de pez dentro de una bellota bañada en oro que valga al menos 200 po", "Invocar celestial": "un relicario que valga al menos 500 po", "Invocar dragón": "un objeto con la imagen de un dragón grabada en él que valga al menos 500 po", "Invocar elemental": "aire, un guijarro, ceniza y agua dentro de un vial con incrustaciones de oro que valga al menos 400 po", "Invocar feérico": "una flor bañada en oro que valga al menos 300 po", "Invocar infernal": "un vial con sangre que valga al menos 600 po", "Invocar muerto viviente": "una calavera bañada en oro que valga al menos 300 po", "Invulnerabilidad": "una pieza de adamantita que valga al menos 500 po, que se consume como parte del conjuro", "Jaula de fuerza": "polvo de rubí que valga al menos 1500 po, que se consume como parte del conjuro", "Lanza de plata de Laeral": "un broche de plata que valga al menos 250 po", "Levitar": "un muelle de metal", "Libertad de movimiento": "una tira de cuero", "Linterna Espiritual": "una linterna negra", "Llama permanente": "polvo de rubí que valga al menos 50 po, que se consume como parte del conjuro", "Localizar animales o plantas": "pelaje de un sabueso", "Localizar criatura": "pelaje de un sabueso", "Localizar objeto": "una ramita con forma de horquilla", "Luces danzantes": "una pizca de fósforo", "Luz": "una luciérnaga o musgo fosforescente", "Látigo de espinas": "el tallo de una planta con espinas", "Maleficio": "el ojo petrificado de un tritón", "Mano de Bigby": "una cáscara de huevo y un guante", "Mansión magnífica de Mordenkainen": "una puerta en miniatura que valga al menos 15 po", "Marchitar y Florecer": "una vid marchita retorcida en forma de lazo", "Marea de perdición": "hollín y anguila seca", "Mastín fiel de Mordenkainen": "un silbato de plata", "Mensaje": "un alambre de cobre", "Mensajero animal": "unas migajas de comida", "Moldear la piedra": "arcilla blanda", "Mover la tierra": "una pala en miniatura", "Muro de espinas": "un puñado de espinas vegetales", "Muro de fuego": "un trozo de carbón", "Muro de fuerza": "un trozo de vidrio", "Muro de hielo": "un trozo de cuarzo", "Muro de piedra": "un cubo de granito", "Muro de viento": "un abanico y una pluma", "Nube apestosa": "un huevo podrido", "Nube de dagas": "un fragmento de cristal", "Ofuscación": "un llavero sin llaves", "Ojo arcano": "un poco de pelo de murciélago", "Oleadas de Cansancio": "un trozo de carne seca", "Orbe cromático": "un diamante que valga al menos 50 po", "Oscuridad": "pelaje de murciélago y un trozo de carbón", "Palabra de resplandor": "un símbolo con forma de rayo", "Pasamuros": "una pizca de semillas de sésamo", "Pasar sin rastro": "cenizas de muérdago quemado", "Paso Incierto": "una lente distorsionada", "Patrón hipnótico": "una pizca de confeti", "Pequeña choza de Leomund": "una cuenta de cristal", "Perdición": "una gota de sangre", "Piel pétrea": "polvo de diamante que valga al menos 100 po y que se consume como parte del conjuro", "Piel robliza": "un puñado de corteza", "Plaga de insectos": "una langosta", "Polimorfar": "un capullo de oruga", "Polimorfar verdadero": "una gota de mercurio, un poco de goma arábiga y un jirón de humo", "Portal": "un diamante que valga al menos 5000 po", "Potenciar característica": "pelo de animal o una pluma", "Presciencia": "una pluma de colibrí", "Presencia regia de Yolande": "una tiara en miniatura", "Prohibición": "polvo de rubí que valga al menos 1000 po", "Protección contra el bien y el mal": "un frasco de agua bendita que valga al menos 25 po, que se consume como parte del conjuro", "Proyección astral": "por cada objetivo del conjuro, un jacinto que valga al menos 1000 po y un lingote de plata que valga al menos 100 po, que se consumen como parte del conjuro", "Proyectar imagen": "una estatuilla de ti que valga al menos 5 po", "Ralentizar": "una gota de melaza", "Rayo de hechicería": "una ramita golpeada por un rayo", "Rayo de luna": "una hoja con forma de media luna", "Rayo solar": "una lupa", "Recado": "un alambre de cobre", "Recluir": "polvo de piedras preciosas que valga al menos 5000 po, que se consume como parte del conjuro", "Reencarnar": "aceites raros que valgan al menos 1000 po, que se consumen como parte del conjuro", "Regenerar": "una rueda de plegarias", "Relámpago": "un poco de pelaje y una vara de cristal", "Relámpago en cadena": "tres alfileres de plata", "Reparar": "dos imanes naturales", "Respirar bajo el agua": "un junco corto", "Restablecimiento mayor": "polvo de diamante que valga al menos 100 po y que se consume como parte del conjuro", "Resurrección": "un diamante que valga al menos 1000 po y que se consume como parte del conjuro", "Resurrección verdadera": "diamantes que valgan al menos 25 000 po, que se consumen como parte del conjuro", "Retrovisión": "un reloj de arena diminuto que valga al menos 500 po, que se consume como parte del conjuro", "Revivir": "un diamante que valga al menos 300 po, que se consume como parte del conjuro", "Risa horrible de Tasha": "una tarta y una pluma", "Rociada de color": "una pizca de arena de colores", "Ráfaga de viento": "la semilla de una legumbre", "Salto": "la pata trasera de un saltamontes", "Sanctasanctórum privado de Mordenkainen": "una lámina fina de plomo", "Santuario": "un trozo de vidrio de un espejo", "Shillelagh": "muérdago", "Siesta": "una pizca de arena", "Simulacro": "rubí en polvo que valga al menos 1500 po, que se consume como parte del conjuro", "Sirviente invisible": "un trozo de cuerda y uno de madera", "Suelo Sepulcral": "un puñado de tierra de tumba", "Sugestión": "una gota de miel", "Sugestión en masa": "una lengua de serpiente", "Símbolo": "diamante en polvo que valga al menos 1000 po y que se consume como parte del conjuro", "Telaraña": "un poco de tela de araña", "Telepatía": "un par de anillos de plata enlazados", "Tentáculos negros de Evard": "un tentáculo", "Terremoto": "una piedra fracturada", "Terreno alucinatorio": "una seta", "Terror": "una pluma blanca", "Texto ilusorio": "tinta que valga al menos 10 po, que se consume como parte del conjuro", "Tormenta de aguanieve": "un paraguas en miniatura", "Tormenta de hielo": "una manopla", "Tormenta resplandeciente de Jallarzi": "una pizca de fósforo", "Trepar cual arácnido": "una gota de betún y una araña", "Truco de la cuerda": "un trozo de cuerda", "Urna mágica": "una gema, un cristal o un relicario que valga al menos 500 po", "Ver invisibilidad": "una pizca de talco", "Viajar con el viento": "una vela", "Visión en la oscuridad": "una zanahoria seca", "Visión veraz": "hongos pulverizados que valgan al menos 25 po, que se consumen como parte del conjuro", "Volar": "una pluma", "Vínculo protector": "un par de anillos de platino que valgan al menos 50 po cada uno y que debéis llevar puestos tanto tú como el objetivo hasta que termine el conjuro", "Zancada prodigiosa": "una pizca de tierra"};
// Componentes con el material nombrado: "V, S, M" → "V, S, M (un trozo de …)"
const compC = c => (c && c.c && MATERIALES[c.nombre] && /\bM\b/.test(c.c)) ? c.c.replace(/\bM\b/, `M (${MATERIALES[c.nombre]})`) : (c ? c.c : "");
// Canalizador de cada clase y si puede sustituir al material (solo si no tiene coste ni se consume)
const CANALIZADOR_CLASE = { Bardo: "instrumento musical", Brujo: "canalizador arcano", Hechicero: "canalizador arcano", Mago: "canalizador arcano o tu libro de conjuros",
  Clérigo: "símbolo sagrado", Paladín: "símbolo sagrado", Druida: "canalizador druídico", Explorador: "canalizador druídico", Artífice: "herramientas de ladrón o de artesano" };
const materialConCoste = nombre => /\d\s*(po|pp|pc)\b|valga|consum/i.test(MATERIALES[nombre] || "");
// ─── Dotes: cuántas y de qué categoría según las reglas de 2024 ──────────────
// Origen: trasfondo (nivel 1) y Humano (Versátil). Mejora de característica (niveles de clase):
// esa dote u otra para la que cumplas los requisitos. Don épico (nivel 19): un don épico u otra dote.
// Estilo de combate (Guerrero 1, Paladín 2, Explorador 2; Campeón 7): una dote de estilo de combate.
const ESTILOS_COMBATE = new Set(["Combate con armas a dos manos","Combate con armas arrojadizas","Combate con dos armas","Combate sin armas","Defensa","Duelo","Intercepción","Lucha a ciegas","Protección","Tiro con arco","Guerrero arcano"]);
const catDote = n => !n ? "" : n.startsWith("✦") ? "origen" : n.startsWith("★") ? "don" : ESTILOS_COMBATE.has(n) ? "estilo" : "general";
const CAT_NOMBRE = { origen: "origen", general: "general", estilo: "estilo de combate", don: "don épico" };
const ranurasDotes = c => {
  const r = [];
  const dt = DATOS_TRASFONDO[c.trasfondo];
  if (c.trasfondo) r.push({ id: "trasfondo", etiqueta: `Nivel 1 · Trasfondo: ${c.trasfondo}`, tipos: ["origen"], fija: dt?.dote });
  if ((c.especie || "").startsWith("Humano")) r.push({ id: "especie", etiqueta: "Nivel 1 · Especie: Humano (Versátil)", tipos: ["origen"] });
  const estilos = [];
  for (const p of (c.progresion || [])) {
    if (!p.clase) continue;
    const rc = RASGOS_CLASE[p.clase] || {}, rs = RASGOS_SUBCLASE[p.subclase] || {};
    for (let lv = 1; lv <= (p.niveles || 0); lv++) {
      const rasgos = [...(rc[lv] || []), ...(rs[lv] || [])];
      if (rasgos.some(x => /^Estilo de combate/.test(x)))
        estilos.push({ id: `${p.clase}-${lv}-estilo`, etiqueta: `${p.clase} nv. ${lv} · Estilo de combate`, tipos: ["estilo"] });
      if (rasgos.includes("Mejora de característica"))
        r.push({ id: `${p.clase}-${lv}-mejora`, etiqueta: `${p.clase} nv. ${lv} · Mejora de característica`, tipos: ["general", "origen"] });
      if (rasgos.includes("Don épico"))
        r.push({ id: `${p.clase}-${lv}-don`, etiqueta: `${p.clase} nv. ${lv} · Don épico`, tipos: ["don", "general", "origen"] });
    }
  }
  // Las dotes de estilo de combate solo están al alcance de quien tenga el rasgo Estilo de combate
  if (estilos.length) for (const x of r) if (x.id.endsWith("-mejora") || x.id.endsWith("-don")) x.tipos.push("estilo");
  return [...r.filter(x => x.id === "trasfondo" || x.id === "especie"), ...estilos, ...r.filter(x => x.id !== "trasfondo" && x.id !== "especie")];
};
// Coloca en ranuras libres las dotes que no tienen ranura (personajes antiguos)
const autoAsignarDotes = c => {
  const ranuras = ranurasDotes(c);
  const ocupadas = new Set((c.dotes || []).map(d => d.ranura).filter(Boolean));
  const dotes = (c.dotes || []).map(d => {
    if (d.ranura && (d.ranura === "extra" || ranuras.some(r => r.id === d.ranura))) return d;
    const cat = catDote(d.nombre);
    const libre = ranuras.find(r => !ocupadas.has(r.id) && (r.fija ? r.fija === d.nombre : r.tipos.includes(cat)));
    if (libre) { ocupadas.add(libre.id); return { ...d, ranura: libre.id }; }
    return { ...d, ranura: "" };
  });
  return { ...c, dotes };
};

// Personajes guardados antes de este cambio: la puntuación guardada ya incluía las mejoras;
// se deduce la base restando trasfondo y dotes para que el total no cambie.
const migrarCaracteristicas = d => {
  if (d.base) return d;
  const { tras, dotes } = modsCaracteristica(d);
  const base = Object.fromEntries(ATTRS.map(a => [a, (d[a] ?? 10) - (tras[a] || 0) - (dotes[a] || 0)]));
  return { ...d, metodoCar: "libre", base };
};

const migrarPersonaje = d => ({
  ...d,
  especie: renombrar(d.especie),
  trasfondo: renombrar(d.trasfondo),
  trasfondoAplicado: renombrar(d.trasfondoAplicado),
  alineamiento: renombrar(d.alineamiento),
  ...(Array.isArray(d.progresion) && { progresion: d.progresion.map(p => ({ ...p, clase: renombrar(p.clase), subclase: renombrar(p.subclase) })) }),
  ...(Array.isArray(d.dotes) && { dotes: d.dotes.map(x => ({ ...x, nombre: renombrar(x.nombre) })) }),
  ...(Array.isArray(d.conjuros) && { conjuros: d.conjuros.map(c => c.custom ? c : { ...c, nombre: renombrar(c.nombre) }) }),
});

// ─── Armas PHB 2024 ───────────────────────────────────────────────────────────
// cat: simple/marcial | tipo: melee/ranged | props: propiedades | maestria: maestría
const ARMAS_DB = [
  // ── Armas cuerpo a cuerpo sencillas ────────────────────────────────────────
  { nombre:"Bastón",              cat:"simple",  tipo:"melee",  dano:"1d6 contundente", props:"Versátil (1d8)",                                                  maestria:"Derribar" },
  { nombre:"Daga",                cat:"simple",  tipo:"melee",  dano:"1d4 perforante",  props:"Arrojadiza (alcance 6/18), ligera, sutil",                        maestria:"Mellar" },
  { nombre:"Garrote",             cat:"simple",  tipo:"melee",  dano:"1d4 contundente", props:"Ligero",                                                          maestria:"Ralentizar" },
  { nombre:"Garrote grande",      cat:"simple",  tipo:"melee",  dano:"1d8 contundente", props:"A dos manos",                                                     maestria:"Empujar" },
  { nombre:"Hacha de mano",       cat:"simple",  tipo:"melee",  dano:"1d6 cortante",    props:"Arrojadiza (alcance 6/18), ligera",                               maestria:"Molestar" },
  { nombre:"Hoz",                 cat:"simple",  tipo:"melee",  dano:"1d4 cortante",    props:"Ligera",                                                          maestria:"Mellar" },
  { nombre:"Jabalina",            cat:"simple",  tipo:"melee",  dano:"1d6 perforante",  props:"Arrojadiza (alcance 9/36)",                                       maestria:"Ralentizar" },
  { nombre:"Lanza",               cat:"simple",  tipo:"melee",  dano:"1d6 perforante",  props:"Arrojadiza (alcance 6/18), versátil (1d8)",                       maestria:"Debilitar" },
  { nombre:"Martillo ligero",     cat:"simple",  tipo:"melee",  dano:"1d4 contundente", props:"Arrojadizo (alcance 6/18), ligero",                               maestria:"Mellar" },
  { nombre:"Maza",                cat:"simple",  tipo:"melee",  dano:"1d6 contundente", props:"—",                                                               maestria:"Debilitar" },
  // ── Armas a distancia sencillas ────────────────────────────────────────────
  { nombre:"Arco corto",          cat:"simple",  tipo:"ranged", dano:"1d6 perforante",  props:"A dos manos, munición (alcance 24/96; flecha)",                   maestria:"Molestar" },
  { nombre:"Ballesta ligera",     cat:"simple",  tipo:"ranged", dano:"1d8 perforante",  props:"A dos manos, munición (alcance 24/96; virote), recarga",          maestria:"Ralentizar" },
  { nombre:"Dardo",               cat:"simple",  tipo:"ranged", dano:"1d4 perforante",  props:"Arrojadizo (alcance 6/18), sutil",                                maestria:"Molestar" },
  { nombre:"Honda",               cat:"simple",  tipo:"ranged", dano:"1d4 contundente", props:"Munición (alcance 9/36; proyectil)",                              maestria:"Ralentizar" },
  // ── Armas cuerpo a cuerpo marciales ────────────────────────────────────────
  { nombre:"Alabarda",            cat:"marcial", tipo:"melee",  dano:"1d10 cortante",   props:"A dos manos, gran alcance, pesada",                               maestria:"Hender" },
  { nombre:"Cimitarra",           cat:"marcial", tipo:"melee",  dano:"1d6 cortante",    props:"Ligera, sutil",                                                   maestria:"Mellar" },
  { nombre:"Espada corta",        cat:"marcial", tipo:"melee",  dano:"1d6 perforante",  props:"Ligera, sutil",                                                   maestria:"Molestar" },
  { nombre:"Espada larga",        cat:"marcial", tipo:"melee",  dano:"1d8 cortante",    props:"Versátil (1d10)",                                                 maestria:"Debilitar" },
  { nombre:"Espadón",             cat:"marcial", tipo:"melee",  dano:"2d6 cortante",    props:"A dos manos, pesado",                                             maestria:"Rozar" },
  { nombre:"Estoque",             cat:"marcial", tipo:"melee",  dano:"1d8 perforante",  props:"Sutil",                                                           maestria:"Molestar" },
  { nombre:"Guja",                cat:"marcial", tipo:"melee",  dano:"1d10 cortante",   props:"A dos manos, gran alcance, pesada",                               maestria:"Rozar" },
  { nombre:"Hacha a dos manos",   cat:"marcial", tipo:"melee",  dano:"1d12 cortante",   props:"A dos manos, pesada",                                             maestria:"Hender" },
  { nombre:"Hacha de guerra",     cat:"marcial", tipo:"melee",  dano:"1d8 cortante",    props:"Versátil (1d10)",                                                 maestria:"Derribar" },
  { nombre:"Lanza de caballería", cat:"marcial", tipo:"melee",  dano:"1d10 perforante", props:"A dos manos (salvo montado), gran alcance, pesada",               maestria:"Derribar" },
  { nombre:"Látigo",              cat:"marcial", tipo:"melee",  dano:"1d4 cortante",    props:"Gran alcance, sutil",                                             maestria:"Ralentizar" },
  { nombre:"Lucero del alba",     cat:"marcial", tipo:"melee",  dano:"1d8 perforante",  props:"—",                                                               maestria:"Debilitar" },
  { nombre:"Mangual",             cat:"marcial", tipo:"melee",  dano:"1d8 contundente", props:"—",                                                               maestria:"Debilitar" },
  { nombre:"Martillo de guerra",  cat:"marcial", tipo:"melee",  dano:"1d8 contundente", props:"Versátil (1d10)",                                                 maestria:"Empujar" },
  { nombre:"Maza a dos manos",    cat:"marcial", tipo:"melee",  dano:"2d6 contundente", props:"A dos manos, pesada",                                             maestria:"Derribar" },
  { nombre:"Pica",                cat:"marcial", tipo:"melee",  dano:"1d10 perforante", props:"A dos manos, gran alcance, pesada",                               maestria:"Empujar" },
  { nombre:"Pico de guerra",      cat:"marcial", tipo:"melee",  dano:"1d8 perforante",  props:"Versátil (1d10)",                                                 maestria:"Debilitar" },
  { nombre:"Tridente",            cat:"marcial", tipo:"melee",  dano:"1d8 perforante",  props:"Arrojadizo (alcance 6/18), versátil (1d10)",                      maestria:"Derribar" },
  // ── Armas a distancia marciales ────────────────────────────────────────────
  { nombre:"Arco largo",          cat:"marcial", tipo:"ranged", dano:"1d8 perforante",  props:"A dos manos, munición (alcance 45/180; flecha), pesado",          maestria:"Ralentizar" },
  { nombre:"Ballesta de mano",    cat:"marcial", tipo:"ranged", dano:"1d6 perforante",  props:"Ligera, munición (alcance 9/36; virote), recarga",                maestria:"Molestar" },
  { nombre:"Ballesta pesada",     cat:"marcial", tipo:"ranged", dano:"1d10 perforante", props:"A dos manos, munición (alcance 30/120; virote), pesada, recarga", maestria:"Empujar" },
  { nombre:"Cerbatana",           cat:"marcial", tipo:"ranged", dano:"1 perforante",    props:"Munición (alcance 7,5/30; dardo), recarga",                       maestria:"Molestar" },
  { nombre:"Mosquete",            cat:"marcial", tipo:"ranged", dano:"1d12 perforante", props:"A dos manos, munición (alcance 12/36; bala), recarga",            maestria:"Ralentizar" },
  { nombre:"Pistola",             cat:"marcial", tipo:"ranged", dano:"1d10 perforante", props:"Munición (alcance 9/27; bala), recarga",                          maestria:"Molestar" },
];

// ─── Armaduras PHB 2024 ──────────────────────────────────────────────────────
const ARMADURAS_DB = [
  // ── Armaduras ligeras ──────────────────────────────────────────────────────
  { nombre:"Armadura acolchada",          tipo:"Ligera", caBase:"11 + mod DES",         fueMín:0,  sigilo:true,  peso:"4 kg" },
  { nombre:"Armadura de cuero",           tipo:"Ligera", caBase:"11 + mod DES",         fueMín:0,  sigilo:false, peso:"5 kg" },
  { nombre:"Armadura de cuero tachonado", tipo:"Ligera", caBase:"12 + mod DES",         fueMín:0,  sigilo:false, peso:"6,5 kg" },
  // ── Armaduras medias ───────────────────────────────────────────────────────
  { nombre:"Armadura de pieles",          tipo:"Media",  caBase:"12 + mod DES (máx 2)", fueMín:0,  sigilo:false, peso:"6 kg" },
  { nombre:"Camisa de malla",             tipo:"Media",  caBase:"13 + mod DES (máx 2)", fueMín:0,  sigilo:false, peso:"10 kg" },
  { nombre:"Cota de escamas",             tipo:"Media",  caBase:"14 + mod DES (máx 2)", fueMín:0,  sigilo:true,  peso:"22,5 kg" },
  { nombre:"Coraza",                      tipo:"Media",  caBase:"14 + mod DES (máx 2)", fueMín:0,  sigilo:false, peso:"10 kg" },
  { nombre:"Media armadura",              tipo:"Media",  caBase:"15 + mod DES (máx 2)", fueMín:0,  sigilo:true,  peso:"20 kg" },
  // ── Armaduras pesadas ──────────────────────────────────────────────────────
  { nombre:"Cota guarnecida",             tipo:"Pesada", caBase:"14",                   fueMín:0,  sigilo:true,  peso:"20 kg" },
  { nombre:"Cota de malla",               tipo:"Pesada", caBase:"16",                   fueMín:13, sigilo:true,  peso:"27,5 kg" },
  { nombre:"Armadura de bandas",          tipo:"Pesada", caBase:"17",                   fueMín:15, sigilo:true,  peso:"30 kg" },
  { nombre:"Armadura de placas",          tipo:"Pesada", caBase:"18",                   fueMín:15, sigilo:true,  peso:"32,5 kg" },
  // ── Escudos ────────────────────────────────────────────────────────────────
  { nombre:"Escudo",                      tipo:"Escudo", caBase:"+2",                   fueMín:0,  sigilo:false, peso:"3 kg" },
];

// ─── Base de datos de conjuros (reglas de 2024) ──────────────────────────────
// PHB 2024 (391), Héroes de Faerûn (18), Arcana Unleashed (33) y Eberron: Forja del Artificiero (1).
// v=nivel, esc=escuela, t=tiempo, alc=alcance, c=componentes, dur=duración, cls=clases, d=descripción breve.
// Las descripciones de los conjuros del SRD proceden del «Documento de referencia del sistema 5.2.1»
// de Wizards of the Coast LLC, disponible bajo licencia CC BY 4.0
// (https://creativecommons.org/licenses/by/4.0/legalcode.es). El resto son resúmenes propios.
// La lista del Artífice sigue la Forja del Artificiero. [Trad. no oficial] = nombre traducido sin edición española.

const ESCUELAS = ["Abjuración","Adivinación","Conjuración","Encantamiento","Evocación","Ilusionismo","Nigromancia","Transmutación"];

const CONJUROS_DB = [
  // ── Trucos ─────────────────────────────────────────────
  {nombre:"Agarre electrizante", v:0, esc:"Evocación", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Ataque de conjuro cuerpo a cuerpo: 1d8 de relámpago y el objetivo no puede hacer ataques de oportunidad hasta el inicio de su siguiente turno. Mejora de truco: 2d8, 3d8, 4d8 en niveles 5, 11 y 17."},
  {nombre:"Amistad", v:0, esc:"Encantamiento", t:"Acción", alc:"3 m", c:"S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Sab o hechizada mientras dure. Supera automáticamente si no es humanoide, si estás luchando contra ella o si se lo lanzaste en las últimas 24 h. Termina si recibe daño o si atacas, dañas u obligas a una salvación a cualquiera. Al terminar sabe que la hechizaste."},
  {nombre:"Burla dañina", v:0, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo"], d:"Una criatura que veas u oigas: salvación de Sab o 1d6 psíquico y desventaja en su siguiente ataque antes del final de su siguiente turno. Mejora de truco: 2d6, 3d6, 4d6 en niveles 5, 11 y 17."},
  {nombre:"Crear llama", v:0, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"10 minutos", cls:["Druida"], d:"Llama en tu mano: luz brillante 6 m y tenue 6 m más; no quema. Acción de magia: la lanzas a una criatura u objeto a 18 m con un ataque de conjuro a distancia: 1d8 de fuego. Termina si lo vuelves a lanzar. Mejora de truco: 2d8, 3d8, 4d8 en niveles 5, 11 y 17."},
  {nombre:"Descarga de fuego", v:0, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Ataque de conjuro a distancia contra una criatura u objeto: 1d10 de fuego; prende objetos inflamables no llevados. Mejora de truco: 2d10, 3d10, 4d10 en niveles 5, 11 y 17."},
  {nombre:"Descarga sobrenatural", v:0, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Brujo"], d:"Ataque de conjuro a distancia: 1d10 de fuerza. Mejora de truco: 2 rayos en nivel 5, 3 en 11 y 4 en 17 (ataque por separado; mismo o distinto objetivo)."},
  {nombre:"Elementalismo", v:0, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago", "Artífice"], d:"Un efecto: esculpir tierra, arena, fuego, humo, niebla o agua (cubo de 30 cm) en forma tosca 1 hora; niebla fría en cubo de 1,5 m o una taza de agua (se evapora en 1 minuto); brisa en cubo de 1,5 m (ondea telas, cierra puertas abiertas no sujetas); ascuas inofensivas y humo de color y olor en cubo de 1,5 m (enciende velas, antorchas, lámparas); capa de polvo o arena de 1,5 m o una palabra escrita en tierra o arena."},
  {nombre:"Estallido mágico", v:0, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero"], d:"Ataque de conjuro a distancia: 1d8 de ácido, frío, fuego, psíquico, relámpago, trueno o veneno (a elegir). Cada 8 sacado añade otro d8 (máximo tantos d8 extra como tu mod. de aptitud). Mejora de truco: 2d8, 3d8, 4d8 en niveles 5, 11 y 17."},
  {nombre:"Fragmento mental", v:0, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"1 asalto", cls:["Brujo", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Int o 1d6 psíquico y resta 1d4 a su siguiente salvación antes del final de tu siguiente turno. Mejora de truco: 2d6, 3d6, 4d6 en niveles 5, 11 y 17."},
  {nombre:"Guardia de cuchillas", v:0, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Mientras dure, quien te ataque resta 1d4 a su tirada de ataque."},
  {nombre:"Guía", v:0, esc:"Adivinación", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Artífice"], d:"Tocas a una criatura voluntaria y eliges una habilidad: suma 1d4 a una prueba de característica con esa habilidad mientras dure."},
  {nombre:"Ilusión menor", v:0, esc:"Ilusionismo", t:"Acción", alc:"9 m", c:"S, M", dur:"1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Un sonido (de susurro a grito) o la imagen de un objeto (cubo de 1,5 m, sin sonido, luz ni olor; atravesable). Con la acción de estudiar, Investigación contra tu CD la descubre. Termina si lo vuelves a lanzar."},
  {nombre:"Impacto certero", v:0, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"S, M", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago", "Artífice"], d:"Haces un ataque con el arma usada para lanzarlo, usando tu aptitud mágica para atacar y dañar; daño radiante o del arma. Mejora de truco: +1d6 radiante en nivel 5, +2d6 en 11, +3d6 en 17."},
  {nombre:"Llama sagrada", v:0, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"Una criatura que veas: salvación de Des (sin beneficio de cobertura media ni tres cuartos) o 1d8 radiante. Mejora de truco: 2d8, 3d8, 4d8 en niveles 5, 11 y 17."},
  {nombre:"Luces danzantes", v:0, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Hasta cuatro luces (o una figura Mediana) que dan luz tenue 3 m y levitan. Acción adicional: las mueves hasta 18 m; deben estar a 6 m entre sí y dentro del alcance."},
  {nombre:"Luz", v:0, esc:"Evocación", t:"Acción", alc:"Toque", c:"V, M", dur:"1 hora", cls:["Bardo", "Clérigo", "Hechicero", "Mago", "Artífice"], d:"Un objeto Grande o menor no llevado da luz brillante 6 m y tenue 6 m más (del color que quieras). Cubrirlo con algo opaco la tapa. Termina si lo vuelves a lanzar."},
  {nombre:"Látigo de espinas", v:0, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Instantáneo", cls:["Druida", "Artífice"], d:"Ataque de conjuro cuerpo a cuerpo: 1d6 perforante y, si es Grande o menor, lo arrastras hasta 3 m hacia ti. Mejora de truco: 2d6, 3d6, 4d6 en niveles 5, 11 y 17."},
  {nombre:"Mano de mago", v:0, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V, S", dur:"1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago", "Artífice"], d:"Mano espectral a tu alcance (desaparece a más de 9 m de ti o si lo relanzas). Al lanzarlo y con una acción de magia en turnos siguientes: manipula un objeto, abre puertas o recipientes sin llave, saca o guarda objetos, vierte un vial; se mueve 9 m. No ataca, no activa objetos mágicos ni carga más de 5 kg."},
  {nombre:"Mensaje", v:0, esc:"Transmutación", t:"Acción", alc:"36 m", c:"S, M", dur:"1 asalto", cls:["Bardo", "Druida", "Hechicero", "Mago", "Artífice"], d:"Susurras un mensaje a una criatura dentro del alcance; solo ella lo oye y puede responder en susurro. Atraviesa obstáculos si la conoces y sabes que está detrás; lo bloquean silencio mágico, 30 cm de piedra, metal o madera o una lámina de plomo."},
  {nombre:"Palabra de resplandor", v:0, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, M", dur:"Instantáneo", cls:["Clérigo"], d:"Las criaturas que elijas y veas en una emanación de 1,5 m: salvación de Con o 1d6 radiante. Mejora de truco: 2d6, 3d6, 4d6 en niveles 5, 11 y 17."},
  {nombre:"Piedad con los moribundos", v:0, esc:"Nigromancia", t:"Acción", alc:"4,5 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida", "Artífice"], d:"Una criatura a 0 PG no muerta queda estable. Mejora de truco: alcance 9 m (nivel 5), 18 m (11), 36 m (17)."},
  {nombre:"Prestidigitación", v:0, esc:"Transmutación", t:"Acción", alc:"3 m", c:"V, S", dur:"Hasta 1 hora", cls:["Bardo", "Brujo", "Hechicero", "Mago", "Artífice"], d:"Un efecto menor (hasta tres no instantáneos a la vez): efecto sensorial inofensivo; encender o apagar una vela, antorcha u hoguera pequeña; limpiar o ensuciar un objeto pequeño; enfriar, calentar o dar sabor a material inerte 1 hora; marca o símbolo 1 hora; abalorio no mágico o imagen ilusoria del tamaño de la mano hasta el final de tu siguiente turno."},
  {nombre:"Rayo de escarcha", v:0, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Ataque de conjuro a distancia: 1d8 de frío y −3 m de velocidad hasta el inicio de tu siguiente turno. Mejora de truco: 2d8, 3d8, 4d8 en niveles 5, 11 y 17."},
  {nombre:"Reparar", v:0, esc:"Transmutación", t:"1 minuto", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida", "Hechicero", "Mago"], d:"Reparas una rotura o desgarrón de hasta 30 cm en un objeto que toques (también la parte física de un objeto mágico, no su magia)."},
  {nombre:"Resistencia", v:0, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Artífice"], d:"Tocas a una criatura voluntaria y eliges ácido, contundente, cortante, frío, fuego, necrótico, perforante, radiante, relámpago, trueno o veneno: al recibir ese daño lo reduce 1d4 (una vez por turno)."},
  {nombre:"Rociada venenosa", v:0, esc:"Nigromancia", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Druida", "Hechicero", "Mago", "Artífice"], d:"Ataque de conjuro a distancia: 1d12 de veneno. Mejora de truco: 2d12, 3d12, 4d12 en niveles 5, 11 y 17."},
  {nombre:"Saber druídico", v:0, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Druida"], d:"Un efecto: predecir el clima de las próximas 24 h; hacer florecer una flor, abrir una vaina o brotar una hoja; efecto sensorial inofensivo en un cubo de 1,5 m; o encender o apagar una vela, antorcha u hoguera."},
  {nombre:"Salpicadura ácida", v:0, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Esfera de 1,5 m de radio en un punto: salvación de Des o 1d6 de ácido. Mejora de truco: 2d6, 3d6, 4d6 en niveles 5, 11 y 17."},
  {nombre:"Shillelagh", v:0, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"1 minuto", cls:["Druida"], d:"Un bastón o garrote que sostienes: usas tu aptitud mágica para atacar y dañar, su dado pasa a d8 y el daño puede ser de fuerza. Termina si lo sueltas o lo relanzas. Mejora de truco: d10 en nivel 5, d12 en 11, 2d6 en 17."},
  {nombre:"Taumaturgia", v:0, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V", dur:"Hasta 1 minuto", cls:["Clérigo"], d:"Un pequeño milagro (hasta tres de 1 minuto a la vez): llamas que parpadean o cambian 1 minuto; abrir o cerrar de golpe una puerta o ventana sin llave; cambiar tus ojos 1 minuto; sonido instantáneo en un punto; temblores inofensivos 1 minuto; voz tres veces más alta 1 minuto (y ventaja en Intimidación)."},
  {nombre:"Tañido por los muertos", v:0, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Clérigo", "Mago"], d:"Una criatura que veas: salvación de Sab o 1d8 necrótico (1d12 si no tiene todos sus PG). Mejora de truco: un dado más en niveles 5, 11 y 17."},
  {nombre:"Toque helado", v:0, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Ataque de conjuro cuerpo a cuerpo: 1d10 necrótico y no puede recuperar PG hasta el final de tu siguiente turno. Mejora de truco: 2d10, 3d10, 4d10 en niveles 5, 11 y 17."},
  {nombre:"Tronar", v:0, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"S", dur:"Instantáneo", cls:["Bardo", "Brujo", "Druida", "Hechicero", "Mago", "Artífice"], d:"Emanación de 1,5 m desde ti: salvación de Con o 1d6 de trueno; se oye a 30 m. Mejora de truco: 2d6, 3d6, 4d6 en niveles 5, 11 y 17."},
  {nombre:"Voluta estelar", v:0, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Druida"], d:"Ataque de conjuro a distancia: 1d8 radiante; hasta el final de tu siguiente turno el objetivo da luz tenue 3 m y no se beneficia de ser invisible. Mejora de truco: 2d8, 3d8, 4d8 en niveles 5, 11 y 17."},
  // ── Nivel 1 ────────────────────────────────────────────
  {nombre:"Alarma", v:1, esc:"Abjuración", t:"1 minuto o un ritual", alc:"9 m", c:"V, S, M", dur:"8 horas", cls:["Explorador", "Mago", "Artífice"], ritual:true, d:"Vigila una puerta, ventana o zona de hasta un cubo de 6 m: te avisa cuando una criatura no designada la toca o entra. Mental (te despierta, hasta 1,5 km) o sonora (campanilla 10 s audible a 18 m)."},
  {nombre:"Armadura de Agathys", v:1, esc:"Abjuración", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"1 hora", cls:["Brujo"], d:"Ganas 5 PG temporales; quien te acierte cuerpo a cuerpo sufre 5 de frío. Termina si pierdes esos PG temporales. A mayor nivel: +5 PG temporales y +5 de frío por cada nivel de espacio por encima del 1."},
  {nombre:"Armadura de mago", v:1, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Hechicero", "Mago"], d:"Criatura voluntaria sin armadura: CA base 13 + mod. Des. Termina si se pone armadura."},
  {nombre:"Bendición", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Paladín"], d:"Hasta tres criaturas suman 1d4 a sus tiradas de ataque y de salvación. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 1."},
  {nombre:"Brazos de Hadar", v:1, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Brujo"], d:"Emanación de 3 m desde ti: salvación de Fue o 2d6 necrótico y sin reacciones hasta el inicio de su siguiente turno; mitad si supera. A mayor nivel: +1d6 por cada nivel de espacio por encima del 1."},
  {nombre:"Buenas bayas", v:1, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"24 horas", cls:["Druida", "Explorador"], d:"Diez bayas: comer una (acción adicional) cura 1 PG y alimenta un día. Desaparecen al terminar."},
  {nombre:"Castigo abrasador", v:1, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"1 minuto", cls:["Paladín"], d:"Al acertar: +1d6 de fuego; al inicio de cada turno suyo sufre 1d6 de fuego y hace salvación de Con (si la supera, termina). A mayor nivel: +1d6 a todo el daño por cada nivel de espacio por encima del 1."},
  {nombre:"Castigo atronador", v:1, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Paladín"], d:"Al acertar: +2d6 de trueno (audible a 90 m) y, si es una criatura, salvación de Fue o empujada 3 m y derribada. A mayor nivel: +1d6 por cada nivel de espacio por encima del 1."},
  {nombre:"Castigo divino", v:1, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Paladín"], d:"Al acertar: +2d8 radiante (+1d8 más contra infernales y muertos vivientes). A mayor nivel: +1d8 por cada nivel de espacio por encima del 1."},
  {nombre:"Castigo furioso", v:1, esc:"Nigromancia", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"1 minuto", cls:["Paladín"], d:"Al acertar: +1d6 necrótico y salvación de Sab o asustado mientras dure (repite al final de cada turno). A mayor nivel: +1d6 por cada nivel de espacio por encima del 1."},
  {nombre:"Caída de pluma", v:1, esc:"Transmutación", t:"Reacción", alc:"18 m", c:"V, M", dur:"1 minuto", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Reacción al caer: hasta cinco criaturas que caen descienden a 18 m por asalto; si aterrizan antes de que termine, no reciben daño."},
  {nombre:"Crear o destruir agua", v:1, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida"], d:"Creas hasta 40 l de agua limpia (o lluvia en cubo de 9 m que apaga llamas) o destruyes hasta 40 l (o niebla en cubo de 9 m). A mayor nivel: +40 l o +1,5 m de cubo por cada nivel de espacio por encima del 1."},
  {nombre:"Cuchillo de hielo", v:1, esc:"Conjuración", t:"Acción", alc:"18 m", c:"S, M", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago"], d:"Ataque de conjuro a distancia: 1d10 perforante. Acierte o falle, estalla: el objetivo y las criaturas a 1,5 m hacen salvación de Des o 2d6 de frío. A mayor nivel: +1d6 de frío por cada nivel de espacio por encima del 1."},
  {nombre:"Curar heridas", v:1, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Una criatura que toques recupera 2d8 + tu mod. de aptitud. A mayor nivel: +2d8 por cada nivel de espacio por encima del 1."},
  {nombre:"Detectar el bien y el mal", v:1, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Paladín"], d:"Percibes aberraciones, celestiales, elementales, feéricos, infernales y muertos vivientes a 9 m y la presencia de consagrar. Lo bloquean 30 cm de piedra, tierra o madera, 2,5 cm de metal o plomo."},
  {nombre:"Detectar magia", v:1, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Explorador", "Hechicero", "Mago", "Paladín", "Artífice"], ritual:true, d:"Percibes magia a 9 m; con una acción de magia ves el aura de objetos o criaturas afectados y la escuela del conjuro. Mismo bloqueo que detectar el bien y el mal."},
  {nombre:"Detectar venenos y enfermedades", v:1, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Druida", "Explorador", "Paladín"], ritual:true, d:"Percibes e identificas venenos, criaturas venenosas y enfermedades mágicas a 9 m. Lo bloquean 30 cm de piedra, tierra o madera, 2,5 cm de metal o plomo."},
  {nombre:"Disco flotante de Tenser", v:1, esc:"Conjuración", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"1 hora", cls:["Mago"], ritual:true, d:"Disco de fuerza de 90 cm a 90 cm del suelo que carga hasta 250 kg; te sigue a 6 m, sube y baja escaleras y pendientes pero no desniveles de 3 m. Termina si se sobrecarga o te alejas más de 30 m."},
  {nombre:"Disfrazarse", v:1, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V, S", dur:"1 hora", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Cambias tu aspecto y lo que llevas (±30 cm de altura, misma forma de miembros) mientras dure. Al tacto se nota; descubrirlo: acción de estudiar e Investigación contra tu CD."},
  {nombre:"Dormir", v:1, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Criaturas que elijas en esfera de 1,5 m de radio: salvación de Sab o incapacitadas hasta el final de su siguiente turno; entonces repiten y si fallan quedan inconscientes mientras dure. Termina si reciben daño o alguien a 1,5 m usa una acción para despertarlas. Inmunes: quienes no duermen o son inmunes al cansancio."},
  {nombre:"Duelo forzado", v:1, esc:"Encantamiento", t:"Acción adicional", alc:"9 m", c:"V", dur:"Conc., hasta 1 minuto", cls:["Paladín"], d:"Una criatura que veas: salvación de Sab o desventaja al atacar a otros que no seas tú y no puede alejarse voluntariamente a más de 9 m de ti. Termina si atacas o lanzas conjuros a otro, un aliado la daña o acabas tu turno a más de 9 m."},
  {nombre:"Encantar animal", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Druida", "Explorador"], d:"Una bestia que veas: salvación de Sab o hechizada mientras dure; termina si tú o tus aliados la dañáis. A mayor nivel: +1 bestia por cada nivel de espacio por encima del 1."},
  {nombre:"Encontrar familiar", v:1, esc:"Conjuración", t:"1 hora o un ritual", alc:"3 m", c:"V, S, M", dur:"Instantáneo", cls:["Mago"], ritual:true, d:"Familiar con forma de bestia de VD 0 (araña, búho, gato, rata…), de tipo celestial, feérico o infernal. Obedece; tira su propia iniciativa; no ataca. Telepatía a 30 m; con acción adicional ves y oyes a través de él hasta tu siguiente turno. Puede entregar tus conjuros de toque (a 30 m, con su reacción). A 0 PG desaparece; con acción de magia lo guardas en una dimensión de bolsillo y lo traes a 9 m. Solo uno a la vez."},
  {nombre:"Enmarañar", v:1, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador"], d:"Cuadrado de 6 m: terreno difícil; las criaturas en la zona al lanzarlo hacen salvación de Fue o quedan apresadas. Escapar: acción y Atletismo contra tu CD."},
  {nombre:"Entender idiomas", v:1, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Brujo", "Hechicero", "Mago"], ritual:true, d:"Entiendes el significado literal de lo que oyes, ves signado o lees (tocando el texto, 1 minuto por página). No descifra códigos ni símbolos."},
  {nombre:"Escudo", v:1, esc:"Abjuración", t:"Reacción", alc:"Lanzador", c:"V, S", dur:"1 asalto", cls:["Hechicero", "Mago"], d:"Reacción al ser acertado o atacado por proyectil mágico: +5 a la CA hasta el inicio de tu siguiente turno (también contra ese ataque) y no recibes daño de proyectil mágico."},
  {nombre:"Escudo de fe", v:1, esc:"Abjuración", t:"Acción adicional", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Paladín"], d:"Una criatura que elijas obtiene +2 a la CA mientras dure."},
  {nombre:"Falsa vida", v:1, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Ganas 2d4 + 4 PG temporales. A mayor nivel: +5 PG temporales por cada nivel de espacio por encima del 1."},
  {nombre:"Favor divino", v:1, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"1 minuto", cls:["Paladín"], d:"Tus ataques con armas causan +1d4 radiante al acertar."},
  {nombre:"Fuego feérico", v:1, esc:"Evocación", t:"Acción", alc:"18 m", c:"V", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Artífice"], d:"Cubo de 6 m: objetos y criaturas que fallen una salvación de Des quedan perfilados (luz tenue 3 m), no se benefician de ser invisibles y los ataques contra ellos tienen ventaja si el atacante los ve."},
  {nombre:"Fulgor de fuego mágico", v:1, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Ataque de conjuro a distancia que ignora cobertura media y tres cuartos: 2d10 radiante. A mayor nivel: +1 ráfaga (ataque por separado) por cada nivel de espacio por encima del 1."},
  {nombre:"Golpe apresador", v:1, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Explorador"], d:"Al acertar: salvación de Fue (ventaja si es Grande o mayor) o apresado mientras dure, sufriendo 1d6 perforante al inicio de cada turno suyo; si supera, termina. Liberarse: acción y Atletismo contra tu CD (él o alguien a su alcance). A mayor nivel: +1d6 por cada nivel de espacio por encima del 1."},
  {nombre:"Grasa", v:1, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Cuadrado de 3 m: terreno difícil; quien esté al aparecer, entre o termine su turno en ella hace salvación de Des o queda derribado."},
  {nombre:"Hablar con los animales", v:1, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S", dur:"10 minutos", cls:["Bardo", "Brujo", "Druida", "Explorador"], ritual:true, d:"Entiendes y hablas con bestias y puedes usar con ellas la acción de influir; suelen saber de lugares y monstruos cercanos del último día."},
  {nombre:"Haz desorientador", v:1, esc:"Abjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Mago", "Paladín"], d:"Fuerza mágica desorientadora contra una criatura a tu alcance: salvación de Constitución (los autómatas y los muertos vivientes la superan automáticamente). [El texto del libro no indica el efecto de fallarla.]"},
  {nombre:"Hechizar persona", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S", dur:"1 hora", cls:["Bardo", "Brujo", "Druida", "Hechicero", "Mago"], d:"Un humanoide que veas: salvación de Sab (ventaja si lucháis contra él) o hechizado (amistoso contigo) mientras dure o hasta que lo dañéis; al terminar sabe que lo hechizaste. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 1."},
  {nombre:"Heroísmo", v:1, esc:"Encantamiento", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Paladín"], d:"Una criatura voluntaria que toques es inmune a asustado y gana PG temporales iguales a tu mod. de aptitud al inicio de cada turno suyo. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 1."},
  {nombre:"Identificar", v:1, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Mago", "Artífice"], ritual:true, d:"Tocando un objeto mágico o imbuido conoces sus propiedades, uso, si requiere sintonización, cargas y conjuros que lo afectan; tocando una criatura, los conjuros que la afectan."},
  {nombre:"Imagen silenciosa", v:1, esc:"Ilusionismo", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Hechicero", "Mago"], d:"Imagen solo visual de hasta un cubo de 4,5 m. Acción de magia: la mueves y animas. Atravesable al tacto; con la acción de estudiar, Investigación contra tu CD la descubre."},
  {nombre:"Infligir heridas", v:1, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"Una criatura que toques: salvación de Con, 2d10 necrótico (mitad si supera). A mayor nivel: +1d10 por cada nivel de espacio por encima del 1."},
  {nombre:"Maleficio", v:1, esc:"Encantamiento", t:"Acción adicional", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo"], d:"Una criatura que veas recibe +1d6 necrótico cada vez que la aciertas y tiene desventaja en las pruebas de la característica que elijas. Si cae a 0 PG, en un turno posterior puedes trasladarlo a otra con una acción adicional. A mayor nivel: dura hasta 4 h (nivel 2), 8 h (3-4) o 24 h (5+)."},
  {nombre:"Manos ardientes", v:1, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Cono de 4,5 m: salvación de Des, 3d6 de fuego (mitad si supera); prende objetos inflamables no llevados. A mayor nivel: +1d6 por cada nivel de espacio por encima del 1."},
  {nombre:"Marca del cazador", v:1, esc:"Adivinación", t:"Acción adicional", alc:"27 m", c:"V", dur:"Conc., hasta 1 hora", cls:["Explorador"], d:"Una criatura que veas recibe +1d6 de fuerza cada vez que la aciertas; ventaja en Percepción y Supervivencia para encontrarla. Si cae a 0 PG, con una acción adicional trasladas la marca a otra. A mayor nivel: dura hasta 8 h (nivel 3-4) o 24 h (5+)."},
  {nombre:"Nube de oscurecimiento", v:1, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador", "Hechicero", "Mago"], d:"Esfera de niebla de 6 m de radio, muy oscura, hasta que termine o la disperse un viento fuerte. A mayor nivel: +6 m de radio por cada nivel de espacio por encima del 1."},
  {nombre:"Ola atronadora", v:1, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Druida", "Hechicero", "Mago"], d:"Cubo de 4,5 m adyacente a ti: salvación de Con o 2d8 de trueno y empujado 3 m; mitad si supera. Empuja objetos sueltos 3 m; se oye a 90 m. A mayor nivel: +1d8 por cada nivel de espacio por encima del 1."},
  {nombre:"Orbe cromático", v:1, esc:"Evocación", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Ataque de conjuro a distancia: 3d8 de ácido, frío, fuego, relámpago, trueno o veneno. Si dos o más d8 sacan igual, salta a otro objetivo a 9 m (nuevo ataque y daño). A mayor nivel: +1d8 y +1 salto por cada nivel de espacio por encima del 1. Cada criatura solo una vez por lanzamiento."},
  {nombre:"Orden imperiosa", v:1, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Paladín"], d:"Una criatura que veas: salvación de Sab o en su próximo turno obedece una orden: Acércate, Detente (no se mueve ni actúa), Huye, Póstrate (derribado y termina su turno) o Suelta. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 1."},
  {nombre:"Palabra de curación", v:1, esc:"Abjuración", t:"Acción adicional", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida"], d:"Una criatura que veas recupera 2d4 + tu mod. de aptitud. A mayor nivel: +2d4 por cada nivel de espacio por encima del 1."},
  {nombre:"Perdición", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Clérigo"], d:"Hasta tres criaturas que veas: salvación de Car o restan 1d4 a sus tiradas de ataque y salvación mientras dure. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 1."},
  {nombre:"Protección contra el bien y el mal", v:1, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Clérigo", "Druida", "Mago", "Paladín"], d:"Una criatura voluntaria que toques: aberraciones, celestiales, elementales, feéricos, infernales y muertos vivientes tienen desventaja al atacarla y no pueden poseerla, asustarla ni hechizarla (ventaja en nuevas salvaciones si ya lo están)."},
  {nombre:"Proyectil mágico", v:1, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Tres dardos que aciertan automáticamente a criaturas que veas: 1d4 + 1 de fuerza cada uno. A mayor nivel: +1 dardo por cada nivel de espacio por encima del 1."},
  {nombre:"Purificar comida y bebida", v:1, esc:"Transmutación", t:"Acción o ritual", alc:"3 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida", "Paladín", "Artífice"], ritual:true, d:"Elimina veneno y podredumbre de la comida y bebida no mágicas en una esfera de 1,5 m de radio."},
  {nombre:"Rayo de hechicería", v:1, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Hechicero", "Mago"], d:"Ataque de conjuro a distancia: 2d12 de relámpago. En tus turnos siguientes, acción adicional: 1d12 automático (aunque el primer ataque fallara). Termina si sale del alcance o tiene cobertura completa. A mayor nivel: +1d12 al daño inicial por cada nivel de espacio por encima del 1."},
  {nombre:"Rayo nauseabundo", v:1, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Ataque de conjuro a distancia: 2d8 de veneno y envenenado hasta el final de tu siguiente turno. A mayor nivel: +1d8 por cada nivel de espacio por encima del 1."},
  {nombre:"Reprensión infernal", v:1, esc:"Evocación", t:"Reacción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Brujo"], d:"Reacción al recibir daño de una criatura que veas: salvación de Des, 2d10 de fuego (mitad si supera). A mayor nivel: +1d10 por cada nivel de espacio por encima del 1."},
  {nombre:"Retirada expeditiva", v:1, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Hechicero", "Mago", "Artífice"], d:"Usas Correr al lanzarlo y, mientras dure, puedes Correr como acción adicional."},
  {nombre:"Risa horrible de Tasha", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Mago"], d:"Una criatura que veas: salvación de Sab o derribada e incapacitada mientras dure (no puede levantarse). Repite al final de cada turno y al recibir daño (con ventaja). A mayor nivel: +1 criatura por cada nivel de espacio por encima del 1."},
  {nombre:"Rociada de color", v:1, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Cono de 4,5 m: salvación de Con o cegadas hasta el final de tu siguiente turno."},
  {nombre:"Saeta guía", v:1, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"1 asalto", cls:["Clérigo"], d:"Ataque de conjuro a distancia: 4d6 radiante y el siguiente ataque contra el objetivo antes del final de tu siguiente turno tiene ventaja. A mayor nivel: +1d6 por cada nivel de espacio por encima del 1."},
  {nombre:"Salto", v:1, esc:"Transmutación", t:"Acción adicional", alc:"Toque", c:"V, S, M", dur:"1 minuto", cls:["Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Una criatura voluntaria que toques puede, una vez por turno, saltar hasta 9 m gastando 3 m de movimiento. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 1."},
  {nombre:"Santuario", v:1, esc:"Abjuración", t:"Acción adicional", alc:"9 m", c:"V, S, M", dur:"1 minuto", cls:["Clérigo", "Artífice"], d:"Quien ataque o lance un conjuro de daño contra la criatura protegida debe superar antes una salvación de Sab o elegir otro objetivo o perder el ataque o conjuro. No protege de áreas. Termina si la protegida ataca, lanza un conjuro o causa daño."},
  {nombre:"Sirviente invisible", v:1, esc:"Conjuración", t:"Acción o ritual", alc:"18 m", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Brujo", "Mago"], ritual:true, d:"Fuerza invisible Mediana (CA 10, 1 PG, Fue 2, no ataca) que hace tareas sencillas. Acción adicional, una vez por turno: le ordenas moverse 4,5 m e interactuar con un objeto. Termina si cae a 0 PG o se aleja más de 18 m."},
  {nombre:"Susurros discordantes", v:1, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo"], d:"Una criatura que veas: salvación de Sab o 3d6 psíquico y debe usar su reacción para alejarse de ti; mitad si supera. A mayor nivel: +1d6 por cada nivel de espacio por encima del 1."},
  {nombre:"Texto ilusorio", v:1, esc:"Ilusionismo", t:"1 minuto o un ritual", alc:"Toque", c:"S, M", dur:"10 días", cls:["Bardo", "Brujo", "Mago"], ritual:true, d:"Escribes un texto que solo tú y quienes designes leéis con normalidad; para el resto es ininteligible o puede parecer otro texto (en un idioma que conozcas). La visión verdadera lo revela. Si se disipa, desaparece todo."},
  {nombre:"Tormenta de espinas", v:1, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Explorador"], d:"Al acertar con un arma a distancia: el objetivo y las criaturas a 1,5 m de él hacen salvación de Des, 1d10 perforante (mitad si superan). A mayor nivel: +1d10 por cada nivel de espacio por encima del 1."},
  {nombre:"Zancada prodigiosa", v:1, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Druida", "Explorador", "Mago", "Artífice"], d:"Una criatura que toques gana +3 m de velocidad. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 1."},
  // ── Nivel 2 ────────────────────────────────────────────
  {nombre:"Abrir", v:2, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Abre un objeto que veas cerrado con cerradura normal, atascado o atrancado (un cierre por lanzamiento); anula cerradura arcana 10 minutos. Golpe audible a 90 m."},
  {nombre:"Agrandar/reducir", v:2, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Hechicero", "Mago", "Artífice"], d:"Una criatura u objeto no llevado que veas (no voluntario: salvación de Con) cambia un tamaño con lo que lleve. Agrandar: ventaja en pruebas y salvaciones de Fue y +1d4 al daño con armas o sin armas. Reducir: desventaja en pruebas y salvaciones de Fue y −1d4 al daño (mín. 1)."},
  {nombre:"Aliento de dragón", v:2, esc:"Transmutación", t:"Acción adicional", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Una criatura voluntaria que toques puede, con una acción de magia, exhalar un cono de 4,5 m de ácido, frío, fuego, relámpago o veneno (elegido al lanzar): salvación de Des, 3d6 (mitad si supera). A mayor nivel: +1d6 por cada nivel de espacio por encima del 2."},
  {nombre:"Alterar el propio aspecto", v:2, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Hechicero", "Mago", "Artífice"], d:"Eliges (y cambias con una acción de magia): adaptación acuática (respiras bajo el agua y nadas a tu velocidad); armas naturales (ataque sin armas de 1d6 contundente, perforante o cortante usando tu aptitud mágica para atacar y dañar); o cambiar de aspecto (rasgos, voz, otra especie; mismo tamaño y forma básica)."},
  {nombre:"Arma espiritual", v:2, esc:"Evocación", t:"Acción adicional", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Clérigo"], d:"Arma espectral a tu alcance: al lanzarla y con acción adicional en turnos siguientes (moviéndola 6 m) haces un ataque de conjuro cuerpo a cuerpo contra una criatura a 1,5 m de ella: 1d8 + mod. de aptitud de fuerza. A mayor nivel: +1d8 por cada nivel de espacio por encima del 2."},
  {nombre:"Arma mágica", v:2, esc:"Transmutación", t:"Acción adicional", alc:"Toque", c:"V, S", dur:"1 hora", cls:["Explorador", "Hechicero", "Mago", "Paladín", "Artífice"], d:"Un arma no mágica que toques se vuelve mágica con +1 al ataque y al daño. Termina si lo relanzas. A mayor nivel: +2 con espacios de nivel 3-5 y +3 con nivel 6+."},
  {nombre:"Armadura de muerte", v:2, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Hechicero", "Mago"], d:"Una criatura que toques tiene ventaja en las salvaciones contra muerte y, una vez por turno, quien la acierte cuerpo a cuerpo desde 1,5 m sufre 2d4 necrótico."},
  {nombre:"Augurio", v:2, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Mago"], ritual:true, d:"Recibes un presagio sobre un plan para los próximos 30 minutos: Fortuna (bueno), Desdicha (malo), Fortuna y desdicha (ambos) o Indiferencia. Cada uso extra antes de un descanso largo tiene un 25 % acumulativo de no responder."},
  {nombre:"Aura mágica de Nystul", v:2, esc:"Ilusionismo", t:"Acción", alc:"Toque", c:"V, S, M", dur:"24 horas", cls:["Mago"], d:"A una criatura voluntaria: la magia la trata como del tipo de criatura que elijas. A un objeto no llevado: cambia su aura mágica (parecer mágico o no, o de otra escuela). Lanzado 30 días seguidos sobre el mismo objetivo, dura hasta ser disipado."},
  {nombre:"Auxilio", v:2, esc:"Abjuración", t:"Acción", alc:"9 m", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Hasta tres criaturas ganan +5 PG máximos y actuales. A mayor nivel: +5 PG por cada nivel de espacio por encima del 2."},
  {nombre:"Boca mágica", v:2, esc:"Ilusionismo", t:"1 minuto o un ritual", alc:"9 m", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Bardo", "Mago", "Artífice"], ritual:true, d:"Implantas en un objeto no llevado un mensaje de hasta 25 palabras que se pronuncia cuando ocurre una condición visual o auditiva a 9 m; puede repetirse o no."},
  {nombre:"Calentar metal", v:2, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Artífice"], d:"Un objeto metálico manufacturado que veas se pone al rojo: quien lo toque sufre 2d8 de fuego al lanzarlo y, con acción adicional, en tus turnos siguientes. Quien lo sostenga o lleve: salvación de Con o lo suelta; si no lo suelta, desventaja en ataques y pruebas hasta tu siguiente turno. A mayor nivel: +1d8 por cada nivel de espacio por encima del 2."},
  {nombre:"Calmar emociones", v:2, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Clérigo"], d:"Humanoides en esfera de 6 m de radio: salvación de Car o, a tu elección por criatura, inmunes a asustado y hechizado (se suprimen si ya lo estaban) o indiferentes hacia quienes elijas (termina si reciben daño o ven dañar a un aliado)."},
  {nombre:"Campo de Duelo", v:2, esc:"Abjuración", t:"10 minutos o ritual", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Artífice", "Bardo", "Clérigo", "Druida", "Paladín", "Explorador", "Hechicero", "Brujo", "Mago"], ritual:true, d:"[Trad. no oficial] Esfera de 4,5 m de radio con dos criaturas voluntarias designadas; termina si entra otra criatura. Si un duelista cae a 0 PG dentro, queda estable y se teletransporta fuera; si un efecto lo mataría sin daño, queda a 0 PG, inconsciente y estable, fuera. Al quedar uno, unas runas le coronan. A mayor nivel: +1 duelista por cada nivel de espacio por encima del 2."},
  {nombre:"Castigo brillante", v:2, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Paladín"], d:"Al acertar: +2d6 radiante; mientras dure, el objetivo da luz brillante 1,5 m, los ataques contra él tienen ventaja y no se beneficia de ser invisible. A mayor nivel: +1d6 por cada nivel de espacio por encima del 2."},
  {nombre:"Cerradura arcana", v:2, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago", "Artífice"], d:"Cierras mágicamente una puerta, ventana, portón, recipiente o trampilla: no se abre por medios no mágicos salvo para ti y quienes designes; puedes fijar una contraseña que lo abre 1 minuto."},
  {nombre:"Clavo mental", v:2, esc:"Adivinación", t:"Acción", alc:"36 m", c:"S", dur:"Conc., hasta 1 hora", cls:["Brujo", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Sab, 3d8 psíquico (mitad si supera); si falla, sabes dónde está mientras dure (mismo plano), no puede esconderse de ti ni beneficiarse de ser invisible contra ti. A mayor nivel: +1d8 por cada nivel de espacio por encima del 2."},
  {nombre:"Contorno borroso", v:2, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Los ataques contra ti tienen desventaja, salvo de quien te perciba con visión ciega o verdadera."},
  {nombre:"Cordón de flechas", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Explorador"], d:"Clavas hasta cuatro flechas o virotes en tu espacio: cuando una criatura no designada entra por primera vez en un turno a 9 m o termina allí su turno, uno la ataca: salvación de Des o 2d4 perforante, y se destruye. A mayor nivel: +2 proyectiles por cada nivel de espacio por encima del 2."},
  {nombre:"Corona de la locura", v:2, esc:"Encantamiento", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Un humanoide que veas: salvación de Sab o hechizado; antes de moverse cada turno debe atacar cuerpo a cuerpo a una criatura que elijas mentalmente (si no hay, actúa normal). Repite al final de cada turno. Debes usar tu acción de magia cada turno para mantenerlo."},
  {nombre:"Crecimiento espinoso", v:2, esc:"Transmutación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida", "Explorador"], d:"Esfera de 6 m de radio: terreno difícil y 2d4 perforante por cada 1,5 m recorrido dentro. Camuflado: quien no la viera al lanzarse necesita buscar y Percepción o Supervivencia contra tu CD para notarla."},
  {nombre:"Detectar pensamientos", v:2, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Acción de magia mientras dure: sentir criaturas pensantes a 9 m (mismo bloqueo que detectar magia) o leer el pensamiento superficial de una a 9 m. Al turno siguiente puedes sondear: salvación de Sab o conoces su razonamiento, emociones y algo importante (si supera, termina); ella lo nota y puede intentar Conocimiento arcano contra tu CD para terminarlo."},
  {nombre:"Detectar trampas", v:2, esc:"Adivinación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida", "Explorador"], d:"Sabes si hay trampas (mecánicas o mágicas) en línea de visión dentro del alcance y su naturaleza general, no su ubicación exacta."},
  {nombre:"Dulce descanso", v:2, esc:"Nigromancia", t:"Acción o ritual", alc:"Toque", c:"V, S, M", dur:"10 días", cls:["Clérigo", "Mago", "Paladín"], ritual:true, d:"Unos restos que toques no se descomponen ni pueden convertirse en muerto viviente; esos días no cuentan para el límite de resurrección."},
  {nombre:"Elusión de Elminster", v:2, esc:"Abjuración", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Ventaja en salvaciones contra conjuros y efectos mágicos; si superas una que daría mitad de daño, no recibes ninguno."},
  {nombre:"Embelesar", v:2, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo"], d:"Las criaturas que elijas y veas: salvación de Sab (superan si lucháis contra ellas) o −10 a Percepción y Percepción pasiva mientras dure."},
  {nombre:"Esfera de llamas", v:2, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Esfera de fuego de 1,5 m: quien termine su turno a 1,5 m hace salvación de Des, 2d6 de fuego (mitad si supera). Acción adicional: la haces rodar 9 m (salta 1,5 m de alto y 3 m de hueco); si entra en el espacio de una criatura, esta hace la salvación y la esfera se detiene. Prende objetos y da luz 6 m. A mayor nivel: +1d6 por cada nivel de espacio por encima del 2."},
  {nombre:"Familiar de Batalla", v:2, esc:"Conjuración", t:"Acción", alc:"3 m", c:"V, S, M", dur:"1 hora", cls:["Druida", "Brujo", "Mago"], d:"[Trad. no oficial] Invocas (o potencias a tu familiar de encontrar familiar) un familiar de combate Mediano (celestial, feérico o infernal) con forma Bruto, Volador o Acechador. CA 11 + nivel (+2 bruto); PG 30 bruto o 20 resto, +5 por nivel sobre 2; velocidad 12 m (volador: volar 9 m levitando; nadar 9 m); inmune a hechizado y asustado; suma la mitad del nivel a pruebas y salvaciones. Ataque múltiple: tantos Desgarros como la mitad del nivel (bonificador de tu ataque de conjuros, 1d8 + 3 + nivel de fuerza); el acechador puede sustituir uno por moverse la mitad sin provocar y Esconderse; el volador no provoca al alejarse volando. Tira su iniciativa. Si potencias tu familiar, gana PG temporales iguales a los del perfil y termina si se le agotan."},
  {nombre:"Flecha ácida de Melf", v:2, esc:"Evocación", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Instantáneo", cls:["Mago"], d:"Ataque de conjuro a distancia: 4d4 de ácido y 2d4 más al final de su siguiente turno; si fallas, la mitad del daño inicial. A mayor nivel: +1d4 a ambos daños por cada nivel de espacio por encima del 2."},
  {nombre:"Fuerza fantasmal", v:2, esc:"Ilusionismo", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Int o percibe un fantasma (cubo de 3 m) que cree real, con sonido y otros estímulos. Cada uno de tus turnos le causa 2d8 psíquico si está en él o a 1,5 m. Con la acción de estudiar, Investigación contra tu CD lo descubre y termina."},
  {nombre:"Hacer añicos", v:2, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Esfera de 3 m de radio: salvación de Con (desventaja los autómatas), 3d8 de trueno (mitad si supera); daña también objetos no llevados. A mayor nivel: +1d8 por cada nivel de espacio por encima del 2."},
  {nombre:"Hallar corcel", v:2, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Paladín"], d:"Corcel sobrenatural Grande (celestial, feérico o infernal) con forma de montura a tu elección: CA 10 + nivel; PG 5 + 10 por nivel; 18 m (volar 18 m con nivel 4+); Fue 18, Des 12, Con 14; telepatía contigo a 1,5 km. Golpetazo: ataque con tu bonificador de conjuros, 1d8 + nivel radiante, psíquico o necrótico según tipo. Una vez por descanso largo: mirada siniestra (infernal, asusta), paso feérico (feérico, se teletransporta 18 m con jinete) o toque sanador (celestial, 2d8 + nivel PG). Recupera los PG que tú recuperes por conjuro si está a 1,5 m. Comparte tu iniciativa; montura controlada. A mayor nivel: usa el nivel del espacio."},
  {nombre:"Hoja de fuego", v:2, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida", "Hechicero"], d:"Hoja ardiente en tu mano libre (si la sueltas, la recuperas con acción adicional): acción de magia, ataque de conjuro cuerpo a cuerpo, 3d6 + mod. de aptitud de fuego. Luz 3 m. A mayor nivel: +1d6 por cada nivel de espacio por encima del 2."},
  {nombre:"Homúnculos serviciales de Deryan", v:2, esc:"Conjuración", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"8 horas", cls:["Clérigo", "Mago"], ritual:true, d:"Espíritus serviciales intangibles e invulnerables, competentes en Conocimiento arcano y en las herramientas de artesano usadas para lanzarlo: al fabricar un objeto cuentan como un ayudante y reducen el tiempo a la mitad."},
  {nombre:"Imagen múltiple", v:2, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V, S", dur:"1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Tres duplicados ilusorios. Cuando un ataque te acierta, tira 1d6 por duplicado restante: con un 3 o más, uno recibe el golpe y se destruye. No afecta a criaturas cegadas o con visión ciega o verdadera."},
  {nombre:"Inmovilizar persona", v:2, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Hechicero", "Mago"], d:"Un humanoide que veas: salvación de Sab o paralizado mientras dure (repite al final de cada turno). A mayor nivel: +1 humanoide por cada nivel de espacio por encima del 2."},
  {nombre:"Invisibilidad", v:2, esc:"Ilusionismo", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Hechicero", "Mago", "Artífice"], d:"Una criatura que toques se vuelve invisible; termina justo después de que ataque, cause daño o lance un conjuro. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 2."},
  {nombre:"Invocar bestia", v:2, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador"], d:"Espíritu bestial Pequeño (tierra, mar o aire): CA 11 + nivel; PG 20 (aire) o 30 (mar y tierra) +5 por nivel sobre 2; 9 m (nadar 9 m mar, trepar 9 m tierra, volar 18 m aire); visión en la oscuridad 18 m. Ataques: la mitad del nivel en desgarros (tu bonificador de conjuros, 1d8 + 4 + nivel perforante). Tierra y mar: ventaja si un aliado está a 1,5 m del objetivo; aire: no provoca al alejarse volando. Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Levitar", v:2, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Hechicero", "Mago", "Artífice"], d:"Una criatura u objeto (hasta 250 kg) que veas se eleva hasta 6 m (no voluntario: salvación de Con). Solo se desplaza empujándose en superficies. Ajustas la altura 6 m por turno (si eres tú, con tu movimiento; si no, con acción de magia). Al terminar desciende suavemente."},
  {nombre:"Llama permanente", v:2, esc:"Evocación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Clérigo", "Druida", "Mago", "Artífice"], d:"Llama sin calor ni combustible en un objeto que toques: luz brillante 6 m y tenue 6 m más; se puede tapar pero no apagar."},
  {nombre:"Localizar animales o plantas", v:2, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Druida", "Explorador"], ritual:true, d:"Sabes dirección y distancia del ejemplar más cercano (a 7,5 km) del tipo de bestia, criatura planta o planta no mágica que nombres."},
  {nombre:"Localizar objeto", v:2, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Mago", "Paladín"], d:"Percibes la dirección de un objeto conocido (visto de cerca) o del más cercano de un tipo, si está a 300 m, y si se mueve. Lo bloquea cualquier plomo."},
  {nombre:"Marchitar y Florecer", v:2, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago"], d:"[Trad. no oficial] Esfera de 3 m de radio: las criaturas que elijas hacen salvación de Con, 3d6 necrótico (mitad si superan); marchita plantas no mágicas. Una criatura que elijas en la zona gasta un dado de golpe y recupera su resultado + tu mod. de aptitud. A mayor nivel: +1d6 y +1 dado de golpe por cada nivel de espacio por encima del 2."},
  {nombre:"Melodía Disruptiva", v:2, esc:"Abjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"[Trad. no oficial] Esfera de 6 m de radio: salvación de Con o pierde la concentración y tiene desventaja en las salvaciones para mantenerla mientras dure."},
  {nombre:"Mensajero animal", v:2, esc:"Encantamiento", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Druida", "Explorador"], ritual:true, d:"Una bestia Diminuta que veas (VD 0; salvación de Car) lleva un mensaje de 25 palabras a un lugar que hayas visitado y a quien describas; recorre 37,5 km al día (75 km volando). Si no llega, regresa. A mayor nivel: +48 h de duración por cada nivel de espacio por encima del 2."},
  {nombre:"Nube de dagas", v:2, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Cubo de 1,5 m: 4d4 cortante a quien esté al lanzarlo, entre, termine su turno o sea alcanzado por el cubo (una vez por turno). Acción de magia: lo teletransportas 9 m. A mayor nivel: +2d4 por cada nivel de espacio por encima del 2."},
  {nombre:"Oscuridad", v:2, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, M", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Hechicero", "Mago"], d:"Esfera de 4,5 m de radio (o emanación desde un objeto no llevado, que se bloquea tapándolo) de oscuridad mágica: la visión en la oscuridad no la atraviesa y la luz no mágica no la ilumina. Disipa luz de conjuros de nivel 2 o menos que solape."},
  {nombre:"Pasar sin rastro", v:2, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador"], d:"Emanación de 9 m: tú y quienes elijas dentro tenéis +10 a Sigilo y no dejáis huellas."},
  {nombre:"Paso brumoso", v:2, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Te teletransportas hasta 9 m a un espacio libre que veas."},
  {nombre:"Paso Incierto", v:2, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Artífice", "Bardo", "Brujo", "Mago"], d:"[Trad. no oficial] Hasta tres criaturas que veas: salvación de Int o su velocidad se reduce a la mitad y no pueden Correr; repiten al final de cada turno."},
  {nombre:"Piel robliza", v:2, esc:"Transmutación", t:"Acción adicional", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Druida", "Explorador"], d:"Una criatura voluntaria que toques no puede tener CA inferior a 17."},
  {nombre:"Plegaria de curación", v:2, esc:"Abjuración", t:"10 minutos", alc:"9 m", c:"V", dur:"Instantáneo", cls:["Clérigo", "Paladín"], d:"Hasta cinco criaturas que permanezcan en alcance durante el lanzamiento obtienen los beneficios de un descanso corto y recuperan 2d8 PG; no de nuevo hasta un descanso largo. A mayor nivel: +1d8 por cada nivel de espacio por encima del 2."},
  {nombre:"Potenciar característica", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Una criatura que toques tiene ventaja en las pruebas de Fue, Des, Int, Sab o Car (a elegir). A mayor nivel: +1 criatura (puede ser otra característica) por cada nivel de espacio por encima del 2."},
  {nombre:"Protección contra veneno", v:2, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"1 hora", cls:["Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Una criatura que toques deja de estar envenenada y, mientras dure, tiene ventaja contra envenenado y resistencia al veneno."},
  {nombre:"Rayo abrasador", v:2, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Tres rayos; un ataque de conjuro a distancia por rayo: 2d6 de fuego cada uno. A mayor nivel: +1 rayo por cada nivel de espacio por encima del 2."},
  {nombre:"Rayo de luna", v:2, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida"], d:"Cilindro de 1,5 m de radio y 12 m de alto con luz tenue: al aparecer, al alcanzar a alguien, al entrar o al terminar el turno dentro (una vez por turno): salvación de Con, 2d10 radiante (mitad si supera); si falla y ha cambiado de forma, vuelve a la suya y no puede cambiar mientras esté dentro. Acción de magia: lo mueves 18 m. A mayor nivel: +1d10 por cada nivel de espacio por encima del 2."},
  {nombre:"Rayo debilitador", v:2, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Mago"], d:"Una criatura: salvación de Con; si falla, desventaja en pruebas con d20 de Fuerza y −1d8 a sus tiradas de daño mientras dure (repite al final de cada turno); si supera, desventaja en su siguiente ataque antes de tu siguiente turno."},
  {nombre:"Restablecimiento menor", v:2, esc:"Abjuración", t:"Acción adicional", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Tocas a una criatura y terminas uno de sus estados: cegado, ensordecido, envenenado o paralizado."},
  {nombre:"Ráfaga de viento", v:2, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador", "Hechicero", "Mago"], d:"Línea de 18 × 3 m desde ti: salvación de Fue o empujado 4,5 m (también al terminar el turno dentro); acercarse a ti cuesta el doble de movimiento. Dispersa gases y apaga llamas desprotegidas. Acción adicional: cambias la dirección."},
  {nombre:"Sentidos de la bestia", v:2, esc:"Adivinación", t:"Acción o ritual", alc:"Toque", c:"S", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador"], ritual:true, d:"Percibes a través de los sentidos de una bestia voluntaria que toques (con sus sentidos especiales), además de los tuyos."},
  {nombre:"Silencio", v:2, esc:"Ilusionismo", t:"Acción o ritual", alc:"36 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Clérigo", "Explorador"], ritual:true, d:"Esfera de 6 m de radio sin sonido: inmunidad al trueno dentro, criaturas ensordecidas y no se pueden lanzar conjuros con componente verbal."},
  {nombre:"Sirviente Homúnculo", v:2, esc:"Conjuración", t:"1 hora o ritual", alc:"3 m", c:"V, S, M", dur:"Instantáneo", cls:["Artífice"], ritual:true, d:"[Trad. no oficial] Homúnculo Diminuto (autómata): CA 13, PG 5 + 5 por nivel; 6 m, volar 9 m; visión en la oscuridad 18 m; telepatía contigo a 1,5 km; evasión; suma el nivel a pruebas y salvaciones; inmune a veneno, cansancio y envenenado. Golpe de fuerza: ataque cuerpo a cuerpo o a distancia (1,5 m / 9 m) con tu bonificador de conjuros, 1d6 + nivel de fuerza. Reacción: entrega tus conjuros de toque si está a 36 m. Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). Solo uno a la vez. A mayor nivel: usa el nivel del espacio."},
  {nombre:"Sordera/ceguera", v:2, esc:"Transmutación", t:"Acción", alc:"36 m", c:"V", dur:"1 minuto", cls:["Bardo", "Clérigo", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Con o cegada o ensordecida (a tu elección) mientras dure (repite al final de cada turno). A mayor nivel: +1 criatura por cada nivel de espacio por encima del 2."},
  {nombre:"Sugestión", v:2, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, M", dur:"Conc., hasta 8 horas", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Una criatura que te vea, oiga y entienda: salvación de Sab o hechizada y sigue una sugerencia razonable (25 palabras) lo mejor que puede; termina si la dañáis o al completarla."},
  {nombre:"Telaraña", v:2, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Hechicero", "Mago", "Artífice"], d:"Cubo de 6 m de telarañas (deben anclarse o caen): terreno difícil y ligeramente oscuro. Al entrar por primera vez en un turno o terminar el turno dentro: salvación de Des o apresado mientras siga en ellas; liberarse: acción y Atletismo contra tu CD. Arden: cada cubo de 1,5 m se quema en un asalto (2d4 de fuego a quien empiece allí)."},
  {nombre:"Trepar cual arácnido", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Hechicero", "Mago", "Artífice"], d:"Una criatura voluntaria que toques se mueve por paredes y techos sin usar las manos y gana velocidad trepando igual a su velocidad. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 2."},
  {nombre:"Truco de la cuerda", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Mago", "Artífice"], d:"Una cuerda se alza y en su extremo se abre un portal invisible a un espacio extradimensional para hasta ocho criaturas Medianas; nada cruza el portal salvo la vista desde dentro. Al terminar, todo cae fuera."},
  {nombre:"Ver invisibilidad", v:2, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Ves criaturas y objetos invisibles y el Plano Etéreo."},
  {nombre:"Vigor arcano", v:2, esc:"Abjuración", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Gastas uno o dos dados de golpe y recuperas lo que saques + tu mod. de aptitud. A mayor nivel: +1 dado por cada nivel de espacio por encima del 2."},
  {nombre:"Visión en la oscuridad", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Una criatura voluntaria que toques obtiene visión en la oscuridad de 45 m."},
  {nombre:"Vínculo protector", v:2, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Clérigo", "Paladín"], d:"Otra criatura voluntaria que toques, mientras esté a 18 m de ti: +1 a CA y salvaciones y resistencia a todo daño, pero tú recibes el mismo daño que ella. Termina si caes a 0 PG, os separáis más de 18 m o se relanza sobre alguno."},
  {nombre:"Zona de la verdad", v:2, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"10 minutos", cls:["Bardo", "Clérigo", "Paladín"], d:"Esfera de 4,5 m de radio: quien entre por primera vez en un turno o empiece allí hace salvación de Car o no puede mentir dentro (sabes quién falla); puede evadir respuestas."},
  // ── Nivel 3 ────────────────────────────────────────────
  {nombre:"Acelerar", v:3, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Una criatura voluntaria que veas: velocidad doble, +2 a la CA, ventaja en salvaciones de Des y una acción extra cada turno (solo un ataque, Correr, Destrabarse, Esconderse o Utilizar). Al terminar queda incapacitada y con velocidad 0 hasta el final de su siguiente turno."},
  {nombre:"Animar a los muertos", v:3, esc:"Nigromancia", t:"1 minuto", alc:"3 m", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Mago"], d:"Conviertes huesos o un cadáver de humanoide Mediano o Pequeño en esqueleto o zombi. Acción adicional: das órdenes mentales a los que estén a 18 m (si no, usan la acción de esquivar). Obedecen 24 h; relanzarlo antes renueva el control de hasta cuatro. A mayor nivel: +2 muertos vivientes por cada nivel de espacio por encima del 3."},
  {nombre:"Arma elemental", v:3, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador", "Paladín", "Artífice"], d:"Un arma no mágica que toques se vuelve mágica: +1 al ataque y +1d4 de ácido, frío, fuego, relámpago o trueno al acertar. A mayor nivel: +2 y 2d4 con nivel 5-6; +3 y 3d4 con nivel 7+."},
  {nombre:"Aura de vitalidad", v:3, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Paladín"], d:"Emanación de 9 m: al crearla y al inicio de cada turno tuyo, una criatura dentro recupera 2d6 PG."},
  {nombre:"Bola de fuego", v:3, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Esfera de 6 m de radio en un punto: salvación de Des, 8d6 de fuego (mitad si supera); prende objetos inflamables no llevados. A mayor nivel: +1d6 por cada nivel de espacio por encima del 3."},
  {nombre:"Caminar sobre el agua", v:3, esc:"Transmutación", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"1 hora", cls:["Clérigo", "Druida", "Explorador", "Hechicero", "Artífice"], ritual:true, d:"Hasta diez criaturas voluntarias caminan sobre cualquier líquido como si fuera suelo (la lava sigue quemando); pasar al líquido y volver cuesta una acción adicional."},
  {nombre:"Castigo cegador", v:3, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"1 minuto", cls:["Paladín"], d:"Al acertar: +3d8 radiante y cegado mientras dure; repite salvación de Con al final de cada turno. A mayor nivel: +1d8 por cada nivel de espacio por encima del 3."},
  {nombre:"Clarividencia", v:3, esc:"Adivinación", t:"10 minutos", alc:"1,5 km", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Clérigo", "Hechicero", "Mago"], d:"Sensor invisible e invulnerable en un lugar conocido u obvio: ves u oyes desde él (acción adicional para alternar). Quien perciba lo invisible ve un orbe del tamaño de un puño."},
  {nombre:"Conjurar animales", v:3, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida", "Explorador"], d:"Manada espectral Grande e intangible. Ventaja en tus salvaciones de Fue a 1,5 m de ella; cuando te mueves la mueves 9 m. Cuando se mueve a 3 m de una criatura que veas, o esta entra o termina su turno a 3 m: salvación de Des o 3d10 cortante (una vez por turno). A mayor nivel: +1d10 por cada nivel de espacio por encima del 3."},
  {nombre:"Conjurar autómatas", v:3, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Grupo Mediano de espíritus-autómata intangibles. Al lanzarlo y con acción de magia: contra una criatura u objeto a 1,5 m de ellos, Fuerza mecánica (salvación de Des, 3d6 de fuerza, mitad si supera) o Protección organizada (1d6 + mod. de aptitud PG temporales). Cuando te mueves, los mueves 9 m. A mayor nivel: +1d6 al daño y a los PG temporales por cada nivel de espacio por encima del 3."},
  {nombre:"Conjurar descarga de proyectiles", v:3, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Explorador"], d:"Cono de 18 m: las criaturas que elijas hacen salvación de Des, 5d8 de fuerza (mitad si superan). A mayor nivel: +1d8 por cada nivel de espacio por encima del 3."},
  {nombre:"Contrahechizo", v:3, esc:"Abjuración", t:"Reacción", alc:"18 m", c:"S", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Reacción al ver lanzar un conjuro a 18 m: el lanzador hace salvación de Con o el conjuro falla sin efecto y pierde la acción (el espacio no se gasta)."},
  {nombre:"Corcel fantasma", v:3, esc:"Ilusionismo", t:"1 minuto o un ritual", alc:"9 m", c:"V, S", dur:"1 hora", cls:["Mago"], ritual:true, d:"Montura equina Grande cuasirreal con arreos: perfil de caballo de monta con 30 m de velocidad (20 km/h). Termina si recibe daño; al terminar da 1 minuto para desmontar."},
  {nombre:"Crear comida y agua", v:3, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Paladín", "Artífice"], d:"Creas 22,5 kg de comida sosa pero nutritiva y 120 l de agua; la comida se estropea en 24 h."},
  {nombre:"Crecimiento vegetal", v:3, esc:"Transmutación", t:"Acción (sobrecrecimiento) u 8 horas (fertilización)", alc:"45 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Druida", "Explorador"], d:"Sobrecrecimiento (acción): plantas en esfera de 30 m de radio se espesan; moverse cuesta 4 m por metro (puedes excluir zonas). Fertilización (8 horas): plantas en 750 m de radio dan el doble de cosecha durante un año."},
  {nombre:"Círculo mágico", v:3, esc:"Abjuración", t:"1 minuto", alc:"3 m", c:"V, S, M", dur:"1 hora", cls:["Brujo", "Clérigo", "Mago", "Paladín"], d:"Cilindro de 3 m de radio y 6 m de alto contra celestiales, elementales, feéricos, infernales o muertos vivientes: no entran por medios no mágicos (teletransporte: salvación de Car), desventaja al atacar a quien está dentro y no pueden poseer, asustar ni hechizar a quien está dentro. Puede invertirse para encerrarlos. A mayor nivel: +1 hora por cada nivel de espacio por encima del 3."},
  {nombre:"Desplazamiento", v:3, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Al final de cada turno tuyo tira 1d6: con 4-6 pasas al Plano Etéreo hasta el inicio de tu siguiente turno (solo afectas y te afectan criaturas etéreas); al volver apareces a 3 m de donde estabas."},
  {nombre:"Disipar magia", v:3, esc:"Abjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Explorador", "Hechicero", "Mago", "Paladín", "Artífice"], d:"Terminan los conjuros de nivel 3 o menos sobre una criatura, objeto o efecto; para cada uno de nivel 4+, prueba con tu aptitud contra CD 10 + su nivel. A mayor nivel: disipas automáticamente los de nivel igual o inferior al espacio usado."},
  {nombre:"Don de lenguas", v:3, esc:"Adivinación", t:"Acción", alc:"Toque", c:"V, M", dur:"1 hora", cls:["Bardo", "Brujo", "Clérigo", "Hechicero", "Mago"], d:"Una criatura que toques entiende cualquier idioma hablado o signado, y quien conozca algún idioma la entiende a ella."},
  {nombre:"Escudo de cacofonía", v:3, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Hechicero", "Mago"], d:"Emanación de 3 m: cuando alcanza a una criatura, o esta entra o termina su turno dentro (una vez por turno): salvación de Con o 3d6 de trueno y ensordecida hasta tu siguiente turno (mitad si supera); excluyes a quien elijas. Tienes resistencia al trueno y los ataques a distancia contra ti tienen desventaja. A mayor nivel: +1d6 por cada nivel de espacio por encima del 3."},
  {nombre:"Espíritus guardianes", v:3, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo"], d:"Emanación de 4,5 m (excluyes a quien elijas): las demás criaturas mueven a mitad de velocidad. Cuando los alcanza, entran o terminan su turno dentro (una vez por turno): salvación de Sab, 3d8 radiante (o necrótico si eres malvado), mitad si superan. A mayor nivel: +1d8 por cada nivel de espacio por encima del 3."},
  {nombre:"Fingir muerte", v:3, esc:"Nigromancia", t:"Acción o ritual", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Clérigo", "Druida", "Mago"], ritual:true, d:"Una criatura voluntaria parece muerta a toda inspección: cegada, incapacitada, velocidad 0, resistencia a todo daño salvo psíquico e inmune a envenenado."},
  {nombre:"Flecha de relámpago", v:3, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Explorador"], d:"Tras un ataque con arma a distancia: el objetivo recibe 4d8 de relámpago si acierta (mitad si falla) en lugar del daño normal; las criaturas a 3 m hacen salvación de Des, 2d8 (mitad si superan). A mayor nivel: +1d8 a ambos efectos por cada nivel de espacio por encima del 3."},
  {nombre:"Forma gaseosa", v:3, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Hechicero", "Mago"], d:"Una criatura voluntaria se vuelve niebla con lo que lleva: solo vuela a 3 m levitando, ocupa espacios ajenos, pasa por rendijas, resistencia a contundente, cortante y perforante, inmune a derribado, ventaja en salvaciones de Fue, Des y Con; no habla, ataca, lanza conjuros ni usa objetos. Termina si cae a 0 PG o con su acción de magia. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 3."},
  {nombre:"Fundirse con la piedra", v:3, esc:"Transmutación", t:"Acción o ritual", alc:"Toque", c:"V, S", dur:"8 horas", cls:["Clérigo", "Druida", "Explorador"], ritual:true, d:"Te fundes con tu equipo en piedra que toques: indetectable sin magia; no ves fuera y tienes desventaja al escuchar. Sales gastando 1,5 m de movimiento. Si la piedra se rompe parcialmente, sales con 6d6 de fuerza; si se destruye, 50 de fuerza y derribado."},
  {nombre:"Glifo custodio", v:3, esc:"Abjuración", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado o se active", cls:["Bardo", "Clérigo", "Mago", "Artífice"], d:"Glifo de hasta 3 m (Percepción contra tu CD para verlo; se rompe si se mueve más de 3 m) con activador a tu elección. Runa explosiva: esfera de 6 m de radio, salvación de Des, 5d8 de ácido, frío, fuego, relámpago o trueno (mitad si supera). Glifo de conjuro: almacena un conjuro preparado de nivel 3 o menos que afecta a quien lo activa. A mayor nivel: +1d8 a la runa por nivel sobre 3 y conjuros almacenados hasta el nivel del espacio."},
  {nombre:"Hablar con las plantas", v:3, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"10 minutos", cls:["Bardo", "Druida", "Explorador"], d:"Las plantas en una emanación de 9 m te informan de lo ocurrido el último día y obedecen órdenes sencillas; puedes convertir terreno difícil vegetal en normal o al revés. Hablas con criaturas planta."},
  {nombre:"Hablar con los muertos", v:3, esc:"Nigromancia", t:"Acción", alc:"3 m", c:"V, S, M", dur:"10 minutos", cls:["Bardo", "Clérigo", "Mago"], d:"Un cadáver con boca (no muerto viviente ni usado en 10 días) responde hasta cinco preguntas con lo que sabía en vida; puede ser críptico o mentir si eres hostil."},
  {nombre:"Hambre de Hadar", v:3, esc:"Conjuración", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo"], d:"Esfera de oscuridad de 6 m de radio que ninguna luz ilumina: terreno difícil y cegadas las criaturas dentro. Al empezar el turno dentro: 2d6 de frío; al terminarlo: salvación de Des o 2d6 de ácido. A mayor nivel: +1d6 al frío o al ácido por cada nivel de espacio por encima del 3."},
  {nombre:"Imagen mayor", v:3, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Imagen de hasta un cubo de 6 m con sonido, olor y temperatura (no daña). Acción de magia: la mueves y animas. Atravesable; con la acción de estudiar, Investigación contra tu CD la descubre. A mayor nivel: con nivel 4+ dura hasta ser disipada, sin concentración."},
  {nombre:"Imponer maldición", v:3, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Clérigo", "Mago"], d:"Tocas a una criatura: salvación de Sab o maldita con un efecto: desventaja en pruebas y salvaciones de una característica; desventaja al atacarte; al inicio de cada turno salvación de Sab o usa la acción de esquivar; o +1d8 necrótico cuando la dañas. A mayor nivel: nivel 4, hasta 10 min; 5-6, 8 h sin concentración; 7-8, 24 h; 9, hasta ser disipado."},
  {nombre:"Indetectable", v:3, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Explorador", "Mago"], d:"Una criatura voluntaria, o un lugar u objeto de hasta 3 m, no puede ser objetivo de adivinación ni percibido por sensores de escudriñamiento."},
  {nombre:"Infundir Duda", v:3, esc:"Encantamiento", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Una criatura que veas: salvación de Sab o desventaja en sus pruebas con d20 mientras dure (repite al final de cada turno)."},
  {nombre:"Invocar feérico", v:3, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Druida", "Explorador", "Mago"], d:"Espíritu feérico Pequeño (alegre, burlón o enfurecido): CA 12 + nivel; PG 30 + 10 por nivel sobre 3; 9 m, volar 9 m; inmune a hechizado. Ataques: la mitad del nivel con su filo (tu bonificador de conjuros, 2d6 + 3 + nivel de fuerza). Acción adicional: se teletransporta 9 m y según ánimo: alegre (una criatura a 3 m, salvación de Sab o hechizada 1 minuto o hasta recibir daño), burlón (cubo de oscuridad de 3 m) o enfurecido (ventaja en su siguiente ataque). Actúa tras tu turno. A mayor nivel: usa el nivel del espacio."},
  {nombre:"Invocar muerto viviente", v:3, esc:"Nigromancia", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Mago"], d:"Espíritu muerto viviente Mediano (esquelético, fantasmal o pútrido): CA 11 + nivel; PG 30 (fantasmal, pútrido) o 20 (esquelético) + 10 por nivel sobre 3; 9 m (fantasmal: volar 12 m levitando, atraviesa criaturas y objetos); inmune a necrótico, veneno, asustado, cansancio, envenenado y paralizado. Ataques: la mitad del nivel (tu bonificador de conjuros): pútrido, garra 1d6 + 3 + nivel cortante que paraliza a un envenenado hasta su siguiente turno, y aura de 1,5 m (salvación de Con o envenenado); fantasmal, toque 1d8 + 3 + nivel necrótico y asustado hasta su siguiente turno; esquelético, rayo a 45 m de 2d4 + 3 + nivel necrótico. Actúa tras tu turno. A mayor nivel: usa el nivel del espacio."},
  {nombre:"Lanza de plata de Laeral", v:3, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Hechicero", "Mago"], d:"Línea de 36 × 1,5 m: las criaturas que elijas hacen salvación de Fue o 3d10 de fuerza y derribadas; mitad si superan. A mayor nivel: +1d10 por cada nivel de espacio por encima del 3."},
  {nombre:"Levantar maldición", v:3, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Clérigo", "Mago", "Paladín"], d:"Al tocar a una criatura u objeto eliminas todas las maldiciones; en un objeto maldito, rompe la sintonización y permite deshacerse de él."},
  {nombre:"Llamar al relámpago", v:3, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida"], d:"Nube de tormenta (cilindro de 18 m de radio): al lanzarlo y con acción de magia, un rayo en un punto bajo ella: criaturas a 1,5 m hacen salvación de Des, 3d10 de relámpago (mitad si superan); +1d10 si ya había tormenta al aire libre. A mayor nivel: +1d10 por cada nivel de espacio por encima del 3."},
  {nombre:"Luz del día", v:3, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"1 hora", cls:["Clérigo", "Druida", "Explorador", "Hechicero", "Paladín"], d:"Esfera de 18 m de radio de luz solar brillante (y tenue 18 m más), o emanación desde un objeto no llevado (tapable). Disipa oscuridad de conjuros de nivel 3 o menos que solape."},
  {nombre:"Manto del cruzado", v:3, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Paladín"], d:"Emanación de 9 m: tú y tus aliados dentro causáis +1d4 radiante al acertar con armas o ataques sin armas."},
  {nombre:"Muro de viento", v:3, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador"], d:"Muro de 15 m de largo, 4,5 m de alto y 30 cm: al aparecer, salvación de Fue, 4d8 contundente (mitad si supera). Detiene gases, criaturas voladoras Pequeñas o menores y criaturas en forma gaseosa; los proyectiles normales que lo cruzan fallan."},
  {nombre:"Nube apestosa", v:3, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Esfera de 6 m de radio muy oscura (la dispersa un viento fuerte): quien empiece su turno dentro hace salvación de Con o queda envenenado ese turno sin poder usar acciones ni acciones adicionales."},
  {nombre:"Palabra de curación en masa", v:3, esc:"Abjuración", t:"Acción adicional", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo"], d:"Hasta seis criaturas que veas recuperan 2d4 + tu mod. de aptitud. A mayor nivel: +1d4 por cada nivel de espacio por encima del 3."},
  {nombre:"Patrón hipnótico", v:3, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Cubo de 9 m: quien vea el patrón hace salvación de Sab o queda hechizado, incapacitado y con velocidad 0 mientras dure; termina si recibe daño o alguien usa una acción para sacudirlo."},
  {nombre:"Pequeña choza de Leomund", v:3, esc:"Evocación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Mago"], ritual:true, d:"Cúpula de 3 m inmóvil (falla si no caben todos): solo entran y salen quienes estaban dentro al lanzarlo; no la atraviesan conjuros de nivel 3 o menos; clima interior cómodo y luz a tu elección; opaca desde fuera. Termina si sales o lo relanzas."},
  {nombre:"Protección contra energía", v:3, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Clérigo", "Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Una criatura voluntaria que toques tiene resistencia a ácido, frío, fuego, relámpago o trueno (a elegir)."},
  {nombre:"Ralentizar", v:3, esc:"Transmutación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Hasta seis criaturas en un cubo de 12 m: salvación de Sab o mitad de velocidad, −2 a CA y salvaciones de Des, sin reacciones, acción o acción adicional (no ambas), un solo ataque, y 25 % de fallo en conjuros con componente somático. Repiten al final de cada turno."},
  {nombre:"Recado", v:3, esc:"Adivinación", t:"Acción", alc:"Ilimitado", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Mago"], d:"Envías un mensaje de 25 palabras a una criatura conocida (a cualquier distancia; 5 % de fallo entre planos) y puede responder. Puede bloquearte 8 horas."},
  {nombre:"Relámpago", v:3, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Línea de 30 × 1,5 m desde ti: salvación de Des, 8d6 de relámpago (mitad si supera); prende objetos inflamables no llevados. A mayor nivel: +1d6 por cada nivel de espacio por encima del 3."},
  {nombre:"Respirar bajo el agua", v:3, esc:"Transmutación", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"24 horas", cls:["Druida", "Explorador", "Hechicero", "Mago", "Artífice"], ritual:true, d:"Hasta diez criaturas voluntarias respiran bajo el agua (y también aire)."},
  {nombre:"Revivir", v:3, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Una criatura muerta en el último minuto revive con 1 PG (no si murió de vejez; no repone partes perdidas)."},
  {nombre:"Señal de esperanza", v:3, esc:"Abjuración", t:"Acción", alc:"9 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Clérigo"], d:"Las criaturas que elijas tienen ventaja en salvaciones de Sab y contra muerte, y recuperan el máximo posible en toda curación."},
  {nombre:"Siesta", v:3, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"S, M", dur:"10 minutos", cls:["Artífice", "Bardo", "Hechicero", "Mago"], d:"[Trad. no oficial] Hasta tres criaturas voluntarias quedan inconscientes; si duermen los 10 minutos completos obtienen los beneficios de un descanso corto (no de nuevo hasta un descanso largo). Despiertan si reciben daño o alguien las sacude. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 3."},
  {nombre:"Terror", v:3, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Cono de 9 m: salvación de Sab o sueltan lo que sostienen y quedan asustadas, usando Correr para huir de ti; si acaban el turno sin verte, repiten."},
  {nombre:"Toque vampírico", v:3, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Hechicero", "Mago"], d:"Ataque de conjuro cuerpo a cuerpo: 3d6 necrótico y recuperas la mitad. Mientras dure, repites el ataque con una acción de magia cada turno. A mayor nivel: +1d6 por cada nivel de espacio por encima del 3."},
  {nombre:"Tormenta de aguanieve", v:3, esc:"Conjuración", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Cilindro de 6 m de radio y 12 m de alto: muy oscuro, terreno difícil, apaga llamas. Al entrar por primera vez en un turno o empezarlo dentro: salvación de Des o derribado y pierde la concentración."},
  {nombre:"Volar", v:3, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Hechicero", "Mago", "Artífice"], d:"Una criatura voluntaria que toques vuela a 18 m y puede levitar. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 3."},
  // ── Nivel 4 ────────────────────────────────────────────
  {nombre:"Adivinación", v:4, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Mago"], ritual:true, d:"Una pregunta sobre algo de los próximos 7 días: el DM da una respuesta verdadera, quizá críptica. Cada uso extra antes de un descanso largo tiene un 25 % acumulativo de no responder."},
  {nombre:"Asesino fantasmal", v:4, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Una criatura que veas: salvación de Sab, 4d10 psíquico y desventaja en pruebas de característica y ataques mientras dure; si supera, mitad y termina. Repite al final de cada turno: si falla vuelve a sufrir el daño; si supera, termina. A mayor nivel: +1d10 por cada nivel de espacio por encima del 4."},
  {nombre:"Aura de pureza", v:4, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Paladín"], d:"Emanación de 9 m: tú y tus aliados dentro tenéis resistencia al veneno y ventaja contra asustado, aturdido, cegado, ensordecido, envenenado, hechizado y paralizado."},
  {nombre:"Aura de vida", v:4, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Paladín"], d:"Emanación de 9 m: tú y tus aliados dentro tenéis resistencia necrótica y vuestros PG máximos no pueden reducirse; un aliado a 0 PG que empiece su turno dentro recupera 1 PG."},
  {nombre:"Castigo abrumador", v:4, esc:"Encantamiento", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Paladín"], d:"Al acertar: +4d6 psíquico y salvación de Sab o aturdido hasta el final de tu siguiente turno. A mayor nivel: +1d6 por cada nivel de espacio por encima del 4."},
  {nombre:"Cofre oculto de Leomund", v:4, esc:"Conjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago", "Artífice"], d:"Guardas en el Plano Etéreo un cofre (hasta 90 × 60 × 60 cm) y lo traes o devuelves tocando su réplica en miniatura con una acción de magia. Tras 60 días, 5 % acumulativo diario de que termine; termina si se destruye la réplica."},
  {nombre:"Compulsión", v:4, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo"], d:"Las criaturas que elijas y veas: salvación de Sab o hechizadas. Acción adicional: indicas una dirección horizontal y en su siguiente turno deben moverse todo lo posible hacia ella; tras moverse repiten la salvación."},
  {nombre:"Confusión", v:4, esc:"Encantamiento", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Hechicero", "Mago"], d:"Esfera de 3 m de radio: salvación de Sab o sin reacciones ni acciones adicionales y tira 1d10 al inicio de cada turno: 1 se mueve en dirección aleatoria sin actuar; 2-6 no se mueve ni actúa; 7-8 ataca cuerpo a cuerpo a una criatura aleatoria a su alcance; 9-10 actúa con normalidad. Repite al final de cada turno. A mayor nivel: +1,5 m de radio por cada nivel de espacio por encima del 4."},
  {nombre:"Conjurar elementales menores", v:4, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida", "Mago"], d:"Emanación de 4,5 m: tus ataques que aciertan a criaturas dentro causan +2d8 de ácido, frío, fuego o relámpago, y el suelo es terreno difícil para tus enemigos. A mayor nivel: +2d8 por cada nivel de espacio por encima del 4."},
  {nombre:"Conjurar seres del bosque", v:4, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida", "Explorador"], d:"Emanación de 3 m: cuando alcanza a una criatura que veas, o esta entra o termina su turno dentro (una vez por turno): salvación de Sab, 5d8 de fuerza (mitad si supera). Puedes Destrabarte como acción adicional. A mayor nivel: +1d8 por cada nivel de espacio por encima del 4."},
  {nombre:"Contragolpe", v:4, esc:"Abjuración", t:"Reacción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Reacción al recibir daño: lo reduces 4d6 + tu mod. de aptitud; si lo causó una criatura dentro del alcance, salvación de Con, 4d6 de fuerza (mitad si supera). A mayor nivel: +1d6 a ambos por cada nivel de espacio por encima del 4."},
  {nombre:"Controlar agua", v:4, esc:"Transmutación", t:"Acción", alc:"90 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Druida", "Mago"], d:"Controlas el agua en un cubo de hasta 30 m (cambias de efecto con acción de magia): abrir las aguas (canal); inundación (sube 6 m o crea una ola de 6 m que arrastra y puede volcar vehículos); redirigir caudal; o remolino (área de 15 m y 7,5 m de profundidad: atrae 3 m a quien nade a 7,5 m; al entrar o terminar el turno, salvación de Fue, 2d8 contundente, mitad si supera; salir exige acción y Atletismo contra tu CD)."},
  {nombre:"Destierro", v:4, esc:"Abjuración", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Clérigo", "Hechicero", "Mago", "Paladín"], d:"Una criatura que veas: salvación de Car o va a un semiplano inofensivo (incapacitada) mientras dure; si dura el minuto entero y es aberración, celestial, elemental, feérico o infernal, no vuelve y va a su plano de origen. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 4."},
  {nombre:"Distancia Distorsionada", v:4, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Artífice", "Bardo", "Brujo", "Mago"], d:"[Trad. no oficial] Esfera de 18 m de radio. A cada criatura que veas dentro (y a quien entre o termine su turno, una vez por turno) le aplicas: alargamiento (salvación de Int o 2d10 psíquico y la esfera es terreno difícil para ella ese turno) o espacio acortado (+6 m de velocidad hasta el final de su siguiente turno)."},
  {nombre:"Dominar bestia", v:4, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador", "Hechicero"], d:"Una bestia que veas: salvación de Sab (ventaja si lucháis) o hechizada; repite al recibir daño. Vínculo telepático: le das órdenes sin acción; sus reacciones te cuestan la tuya. A mayor nivel: hasta 10 min (nivel 5), 1 h (6) u 8 h (7+)."},
  {nombre:"Enredadera", v:4, esc:"Conjuración", t:"Acción adicional", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador"], d:"Enredadera en una superficie: ataque de conjuro cuerpo a cuerpo contra una criatura a 9 m de ella: 4d8 contundente, arrastrada 9 m hacia ella y, si es Enorme o menor, agarrada (CD de escape tu CD). Acción adicional: repites el ataque. A mayor nivel: +1 criatura agarrada por cada nivel de espacio por encima del 4."},
  {nombre:"Escudo de fuego", v:4, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"10 minutos", cls:["Druida", "Hechicero", "Mago"], d:"Llamas que dan luz 3 m. Cálido (resistencia al frío) o frío (resistencia al fuego); quien te acierte cuerpo a cuerpo desde 1,5 m sufre 2d8 de fuego o de frío respectivamente."},
  {nombre:"Esfera elástica de Otiluke", v:4, esc:"Abjuración", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Mago", "Artífice"], d:"Encierra a una criatura u objeto Grande o menor (no voluntario: salvación de Des). Nada la atraviesa ni la daña; quien está dentro puede hacerla rodar a mitad de velocidad. Desintegrar la destruye."},
  {nombre:"Esfera vitriólica", v:4, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Esfera de 6 m de radio: salvación de Des, 10d4 de ácido y 5d4 más al final de su siguiente turno; mitad del inicial si supera. A mayor nivel: +2d4 al daño inicial por cada nivel de espacio por encima del 4."},
  {nombre:"Estallido Purulento", v:4, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S", dur:"1 minuto", cls:["Druida", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Línea de 18 × 3 m: salvación de Con o 4d10 necrótico y envenenado 1 minuto, sufriendo 2d10 de veneno al inicio de cada turno; repite al final de cada turno. A mayor nivel: +1d10 al daño inicial por cada nivel de espacio por encima del 4."},
  {nombre:"Fabricar", v:4, esc:"Transmutación", t:"10 minutos", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Mago", "Artífice"], d:"Conviertes materias primas en un objeto Grande o menor (cubo de 3 m; Mediano si es metal o piedra). No crea criaturas, objetos mágicos ni objetos de oficio (armas, armaduras) sin competencia con las herramientas."},
  {nombre:"Fuente de luz lunar", v:4, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Druida"], d:"Luz brillante 6 m y tenue 6 m más; resistencia radiante; tus ataques cuerpo a cuerpo causan +2d6 radiante. Reacción tras recibir daño de una criatura que veas a 18 m: salvación de Con o cegada hasta el final de tu siguiente turno."},
  {nombre:"Guarda contra la muerte", v:4, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"8 horas", cls:["Clérigo", "Paladín"], d:"La primera vez que la criatura iba a caer a 0 PG, se queda a 1 y termina; también anula un efecto que la mataría al instante sin daño."},
  {nombre:"Guardián de la fe", v:4, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V", dur:"8 horas", cls:["Clérigo"], d:"Guardián Grande invulnerable: un enemigo que entre por primera vez en un turno a 3 m o empiece allí su turno hace salvación de Des, 20 radiante (mitad si supera). Desaparece tras causar 60 de daño."},
  {nombre:"Hechizar monstruo", v:4, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S", dur:"1 hora", cls:["Bardo", "Brujo", "Druida", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Sab (ventaja si lucháis) o hechizada (amistosa) mientras dure o hasta que la dañéis; al terminar lo sabe. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 4."},
  {nombre:"Insecto gigante", v:4, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida"], d:"Araña, avispa o ciempiés gigante Grande: CA 11 + nivel; PG 30 + 10 por nivel sobre 4; 12 m, trepar 12 m (avispa: volar 12 m); trepa como arácnido. Ataques: la mitad del nivel en punzadas (alcance 3 m, tu bonificador de conjuros, 1d6 + 3 + nivel perforante + 1d4 de veneno); araña: telaraña a 18 m (1d10 + 3 + nivel contundente y velocidad 0); ciempiés, acción adicional: escupitajo (salvación de Con o envenenado). Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Invisibilidad mejorada", v:4, esc:"Ilusionismo", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Una criatura que toques es invisible mientras dure (aunque ataque o lance conjuros)."},
  {nombre:"Invocar aberración", v:4, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Mago"], d:"Espíritu aberrante Mediano (azotamentes, contemplador o slaad): CA 11 + nivel; PG 40 + 10 por nivel sobre 4; 9 m (contemplador: volar 9 m levitando); inmune a psíquico. Ataques: la mitad del nivel (tu bonificador de conjuros): slaad, garra 1d10 + 3 + nivel cortante y sin curación hasta su turno, regenera 5 PG; azotamentes, golpe 1d8 + 3 + nivel psíquico y aura (a 1,5 m, salvación de Sab o 2d6 psíquico); contemplador, rayo a 45 m de 1d8 + 3 + nivel psíquico. Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Invocar autómata", v:4, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago", "Artífice"], d:"Espíritu autómata Mediano (arcilla, metal o piedra): CA 13 + nivel; PG 40 + 15 por nivel sobre 4; 9 m; resistencia al veneno; inmune a asustado, cansancio, envenenado, hechizado y paralizado. Ataques: la mitad del nivel en golpes (tu bonificador de conjuros, 1d8 + 4 + nivel contundente). Metal: quien lo acierte cuerpo a cuerpo o esté en su agarre sufre 1d10 de fuego. Piedra: quien empiece a 3 m hace salvación de Sab o sin ataques de oportunidad y mitad de velocidad. Arcilla: reacción al recibir daño, ataca o se acerca. Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Invocar elemental", v:4, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador", "Mago"], d:"Espíritu elemental Mediano (agua, aire, fuego o tierra): CA 11 + nivel; PG 50 + 10 por nivel sobre 4; 12 m (excavar tierra, nadar agua, volar levitando aire); resistencias según elemento; inmune a veneno, cansancio, envenenado, paralizado y petrificado (y fuego el de fuego). Ataques: la mitad del nivel en golpes (tu bonificador de conjuros, 1d10 + 4 + nivel contundente, frío, fuego o relámpago). Agua, aire y fuego pasan por huecos de 2,5 cm. Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Libertad de movimiento", v:4, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Artífice"], d:"Una criatura voluntaria que toques ignora el terreno difícil, la magia no reduce su velocidad ni la apresa o paraliza, nada a su velocidad y se libera de ataduras no mágicas o agarres gastando 1,5 m. A mayor nivel: +1 criatura por cada nivel de espacio por encima del 4."},
  {nombre:"Localizar criatura", v:4, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Mago", "Paladín"], d:"Sabes la dirección de una criatura conocida (o la más cercana de un tipo visto de cerca) a 300 m y si se mueve; no si ha cambiado de forma. Lo bloquea cualquier plomo."},
  {nombre:"Marchitar", v:4, esc:"Nigromancia", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Druida", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Con, 8d8 necrótico (mitad si supera); las plantas fallan automáticamente. Alternativa: marchita una planta no mágica. A mayor nivel: +1d8 por cada nivel de espacio por encima del 4."},
  {nombre:"Marea de perdición", v:4, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Clérigo"], d:"Esfera de niebla de 6 m de radio (oscuridad mágica; la dispersa un viento fuerte): al aparecer, al entrar, al ser alcanzado o al terminar el turno dentro (una vez por turno): salvación de Sab, 5d6 psíquico y −1d6 a sus salvaciones hasta el final de su siguiente turno (mitad del daño si supera). Se aleja 3 m de ti al inicio de cada turno tuyo."},
  {nombre:"Mastín fiel de Mordenkainen", v:4, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V, S, M", dur:"8 horas", cls:["Mago", "Artífice"], d:"Perro guardián invisible (salvo para ti), intangible e invulnerable, con visión verdadera 9 m: ladra si se acerca a 9 m una criatura Pequeña o mayor sin la contraseña. Al inicio de tu turno muerde a un enemigo a 1,5 m: salvación de Des o 4d8 de fuerza. Acción de magia: lo mueves 9 m. Termina si os alejáis más de 90 m."},
  {nombre:"Moldear la piedra", v:4, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Mago", "Artífice"], d:"Moldeas a voluntad un objeto de piedra Mediano o menor o una sección de hasta 1,5 m (pasajes, armas, cofres, sellar puertas); hasta dos bisagras y un pestillo."},
  {nombre:"Muro de fuego", v:4, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Muro opaco recto (18 × 6 m) o circular (6 m de diámetro), 30 cm de grosor: al aparecer, salvación de Des, 5d8 de fuego (mitad si supera). El lado que elijas causa 5d8 a quien termine su turno a 3 m de él o dentro, o entre por primera vez en un turno. A mayor nivel: +1d8 por cada nivel de espacio por encima del 4."},
  {nombre:"Ojo arcano", v:4, esc:"Adivinación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago", "Artífice"], d:"Ojo invisible e invulnerable que levita, con visión en la oscuridad 9 m; ves a través de él. Acción adicional: lo mueves 9 m; pasa por huecos de 2,5 cm."},
  {nombre:"Piel pétrea", v:4, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Una criatura voluntaria que toques tiene resistencia a daño contundente, cortante y perforante."},
  {nombre:"Polimorfar", v:4, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Druida", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Sab o se transforma en una bestia de VD igual o menor (o su nivel). Usa el perfil de la bestia; conserva alineamiento, personalidad, tipo, PG y dados de golpe y gana PG temporales iguales a los de la bestia (termina si se agotan). No habla ni lanza conjuros; el equipo se funde."},
  {nombre:"Puerta dimensional", v:4, esc:"Conjuración", t:"Acción", alc:"150 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Te teletransportas a un lugar dentro del alcance que veas, visualices o describas, con una criatura voluntaria a 1,5 m. Si el destino está ocupado, ambos sufrís 4d6 de fuerza y falla."},
  {nombre:"Sanctasanctórum privado de Mordenkainen", v:4, esc:"Abjuración", t:"10 minutos", alc:"36 m", c:"V, S, M", dur:"24 horas", cls:["Mago", "Artífice"], d:"Proteges un cubo de 1,5 a 30 m con las propiedades que elijas: sin sonido a través; barrera opaca (también para visión en la oscuridad); sin sensores de adivinación; las criaturas dentro no son objetivo de adivinación; sin teletransporte; sin viaje planar. Lanzado 365 días seguidos dura hasta ser disipado. A mayor nivel: +30 m de lado por cada nivel de espacio por encima del 4."},
  {nombre:"Tentáculos negros de Evard", v:4, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Mago"], d:"Cuadrado de 6 m: terreno difícil; al aparecer, al entrar o al terminar el turno dentro (una vez por turno): salvación de Fue o 3d6 contundente y apresado. Liberarse: acción y Atletismo contra tu CD."},
  {nombre:"Terreno alucinatorio", v:4, esc:"Ilusionismo", t:"10 minutos", alc:"90 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Brujo", "Druida", "Mago"], d:"Un terreno natural en un cubo de 45 m parece, suena y huele como otro (construcciones, equipo y criaturas no cambian); el tacto puede revelarlo; con la acción de estudiar, Investigación contra tu CD."},
  {nombre:"Tormenta de fuego mágico", v:4, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago"], d:"Cilindro de 6 m de radio y 6 m de alto de luz brillante: al aparecer, al entrar por primera vez en un turno o terminarlo dentro: salvación de Con, 4d10 radiante (mitad si supera). Quien lance un conjuro dentro hace salvación de Con o el conjuro falla (sin gastar espacio). Excluyes a quien elijas. Como conjuro de círculo (zafiro estrella de 25 000 po consumido): sin concentración, alcance 1,5 km y área y duración mayores según lanzadores secundarios (1-3: 12 m, 1 h; 4-6: 18 m, 8 h; 7+: 30 m, 24 h). A mayor nivel: +1d10 por cada nivel de espacio por encima del 4."},
  {nombre:"Tormenta de hielo", v:4, esc:"Evocación", t:"Acción", alc:"90 m", c:"V, S, M", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago"], d:"Cilindro de 6 m de radio y 12 m de alto: salvación de Des, 2d10 contundente y 4d6 de frío (mitad si supera); terreno difícil hasta el final de tu siguiente turno. A mayor nivel: +1d10 contundente por cada nivel de espacio por encima del 4."},
  {nombre:"Zona de Amistad", v:4, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V, S", dur:"10 minutos", cls:["Bardo", "Brujo"], d:"[Trad. no oficial] Emanación de 18 m: en tus pruebas para influir en criaturas dentro, un 9 o menos en el d20 cuenta como 10."},
  // ── Nivel 5 ────────────────────────────────────────────
  {nombre:"Alterar los recuerdos", v:5, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Una criatura que veas: salvación de Sab (ventaja si lucháis) o hechizada e incapacitada, ajena a su entorno pero oyéndote; termina si recibe daño u otro conjuro. Mientras dure, modificas un suceso de las últimas 24 h de hasta 10 minutos (borrarlo, aclararlo, cambiarlo o inventar otro), describiéndolo en un idioma que entienda. Levantar maldición o restablecimiento mayor lo revierten. A mayor nivel: sucesos de hace 7 días (nivel 6), 30 (7), 365 (8) o cualquier momento (9)."},
  {nombre:"Alzar a los muertos", v:5, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Paladín"], d:"Revives con 1 PG a una criatura muerta hace 10 días o menos (no muerta viviente), neutralizando venenos y cerrando heridas mortales; no repone partes vitales. Tiene −4 a las pruebas con d20, que se reduce en 1 por descanso largo."},
  {nombre:"Animar objetos", v:5, esc:"Transmutación", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Animas hasta tantos objetos no mágicos no llevados como tu mod. de aptitud (Grande cuenta 2, Enorme 3). Objeto animado: CA 15; PG 10 (Mediano o menor), 20 (Grande) o 40 (Enorme); 9 m; visión ciega 9 m; golpe con tu bonificador de conjuros: 1d4 + 3 (Mediano o menor), 2d6 + 3 + mod. de aptitud (Grande) o 2d12 + 3 + mod. de aptitud (Enorme) de fuerza. Acción adicional: órdenes mentales a 150 m (si no, usan la acción de esquivar). A mayor nivel: +1d4/1d6/1d12 al golpe según tamaño por cada nivel de espacio por encima del 5."},
  {nombre:"Apariencia", v:5, esc:"Ilusionismo", t:"Acción", alc:"9 m", c:"V, S", dur:"8 horas", cls:["Bardo", "Hechicero", "Mago"], d:"Cambias el aspecto (cuerpo y equipo; ±30 cm, misma forma de miembros) de las criaturas que elijas y veas (no voluntaria: salvación de Car). Al tacto se nota; con la acción de estudiar, Investigación contra tu CD lo descubre."},
  {nombre:"Atadura planar", v:5, esc:"Abjuración", t:"1 hora", alc:"18 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Mago"], d:"Un celestial, elemental, feérico o infernal en alcance durante todo el lanzamiento: salvación de Car o te sirve mientras dure (24 h), cumpliendo tus órdenes (si es hostil, las retuerce). A mayor nivel: 10 días (nivel 6), 30 (7), 180 (8) o 366 (9)."},
  {nombre:"Avalancha de Energía Negativa", v:5, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, M", dur:"Instantáneo", cls:["Brujo", "Mago"], d:"[Trad. no oficial] Una criatura que veas: si no es muerto viviente, salvación de Con, 3d10 + 25 necrótico (mitad si supera); un humanoide que muera así se alza como zombi a tus órdenes 24 h. Si es muerto viviente, gana 3d10 PG temporales. A mayor nivel: +1d10 por cada nivel de espacio por encima del 5."},
  {nombre:"Capa lunar de Alustriel", v:5, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Explorador", "Mago"], d:"Emanación de 6 m de luz tenue: tú y tus aliados dentro tenéis cobertura media y resistencia a frío, radiante y relámpago. Puedes terminarla para: Alivio (acción de magia, tú o un aliado dentro recuperáis 4d10 + mod. de aptitud) o Liberación (reacción al fallar una salvación contra agarrado, apresado o asustado: la superas)."},
  {nombre:"Caparazón antivida", v:5, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Druida"], d:"Emanación de 3 m que impide entrar a criaturas que no sean autómatas ni muertos vivientes (sí pueden atacar a distancia o con alcance y lanzar conjuros a través). Termina si tu movimiento fuerza a una a atravesarla."},
  {nombre:"Carcaj veloz", v:5, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Explorador"], d:"Al lanzarlo y como acción adicional mientras dure, haces dos ataques con un arma de flechas o virotes; la munición se crea y se desintegra."},
  {nombre:"Castigo desterrador", v:5, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Paladín"], d:"Al acertar: +5d10 de fuerza; si queda a 50 PG o menos, salvación de Car o desterrado a un semiplano (incapacitado) mientras dure."},
  {nombre:"Comunión", v:5, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V, S, M", dur:"1 minuto", cls:["Clérigo"], ritual:true, d:"Haces hasta tres preguntas de sí o no a una deidad o su representante (puede responder «ambiguo»). Cada uso extra antes de un descanso largo tiene un 25 % acumulativo de no responder."},
  {nombre:"Comunión con la naturaleza", v:5, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Druida", "Explorador"], ritual:true, d:"Aprendes tres datos de la zona (4,5 km al aire libre, 90 m bajo tierra natural; no en construcciones): asentamientos, portales, una criatura poderosa (VD 10+) celestial, elemental, feérica, infernal o muerta viviente, planta, mineral o bestia predominante, o masas de agua."},
  {nombre:"Conjurar elemental", v:5, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida", "Mago"], d:"Espíritu Grande e intangible (agua: frío; aire: relámpago; fuego: fuego; tierra: trueno). Si no tiene a nadie apresado, cuando una criatura que veas entra en su espacio o empieza su turno a 1,5 m: salvación de Des o 8d8 de su tipo y apresada; al inicio de cada turno repite: si falla, 4d8; si supera, se libera. A mayor nivel: +2d8 por cada nivel de espacio por encima del 5."},
  {nombre:"Conjurar lluvia de flechas", v:5, esc:"Conjuración", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Explorador"], d:"Cilindro de 12 m de radio y 6 m de alto: las criaturas que elijas y veas hacen salvación de Des, 8d8 de fuerza (mitad si superan)."},
  {nombre:"Cono de frío", v:5, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago"], d:"Cono de 18 m: salvación de Con, 8d8 de frío (mitad si supera); quien muera queda como estatua congelada. A mayor nivel: +1d8 por cada nivel de espacio por encima del 5."},
  {nombre:"Conocer las leyendas", v:5, esc:"Adivinación", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Mago"], d:"Recibes un resumen (quizá metafórico) de lo relevante sobre una persona, lugar u objeto famoso; más preciso cuanto más sepas. Si no es famoso, falla."},
  {nombre:"Consagrar", v:5, esc:"Abjuración", t:"24 horas", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Clérigo"], d:"Zona de hasta 18 m de radio (no solapable): las criaturas de los tipos que elijas (aberración, celestial, elemental, feérico, infernal, muerto viviente) no entran voluntariamente y quien estuviera poseído, asustado o hechizado por ellas deja de estarlo dentro. Más un efecto: coraje (sin asustado), descanso plácido (los cadáveres no se alzan), don de lenguas, bloqueo de teletransporte y viaje planar, luz del día, oscuridad, resistencia o vulnerabilidad a un tipo de daño, silencio o terror (asustados), para los tipos que elijas."},
  {nombre:"Contactar con otro plano", v:5, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V", dur:"1 minuto", cls:["Brujo", "Mago"], ritual:true, d:"Salvación de Int CD 15: si la superas, hasta cinco preguntas respondidas con una palabra; si fallas, 6d6 psíquico e incapacitado hasta un descanso largo (restablecimiento mayor lo termina)."},
  {nombre:"Contagio", v:5, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S", dur:"7 días", cls:["Clérigo", "Druida"], d:"Toque: salvación de Con o 11d8 necrótico y envenenado, con desventaja en salvaciones de la característica que elijas. Repite al final de cada turno: tres éxitos lo terminan; tres fallos, dura 7 días. Para curar el envenenado debe superar otra salvación de Con."},
  {nombre:"Creación", v:5, esc:"Ilusionismo", t:"1 minuto", alc:"9 m", c:"V, S, M", dur:"Especial", cls:["Hechicero", "Mago", "Artífice"], d:"Creas un objeto vegetal o mineral (de forma y material que hayas visto) de hasta un cubo de 1,5 m. Dura: vegetal 24 h; piedra o cristal 12 h; metales preciosos 1 h; gemas 10 min; adamantina o mithral 1 min. No sirve como componente material. A mayor nivel: +1,5 m de cubo por cada nivel de espacio por encima del 5."},
  {nombre:"Curar heridas en masa", v:5, esc:"Abjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida"], d:"Hasta seis criaturas en una esfera de 9 m de radio recuperan 5d8 + tu mod. de aptitud. A mayor nivel: +1d8 por cada nivel de espacio por encima del 5."},
  {nombre:"Círculo de poder", v:5, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Mago", "Paladín", "Artífice"], d:"Emanación de 9 m: tú y tus aliados dentro tenéis ventaja en salvaciones contra conjuros y efectos mágicos, y si superáis una de mitad de daño no recibís ninguno."},
  {nombre:"Círculo de teletransportación", v:5, esc:"Conjuración", t:"1 minuto", alc:"3 m", c:"V, M", dur:"1 asalto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Círculo de 1,5 m que abre un portal hasta el final de tu siguiente turno hacia un círculo permanente cuya secuencia de sellos conozcas (en el mismo plano). Empiezas con dos secuencias; memorizas una nueva en 1 minuto. Lanzado 365 días en el mismo lugar crea uno permanente."},
  {nombre:"Despertar", v:5, esc:"Transmutación", t:"8 horas", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Druida"], d:"Una bestia o planta de Int 3 o menos (o una planta natural) obtiene Int 10 y habla un idioma tuyo (la planta se vuelve criatura); queda hechizada 30 días o hasta que la dañéis."},
  {nombre:"Disipar el bien y el mal", v:5, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Paladín"], d:"Celestiales, elementales, feéricos, infernales y muertos vivientes tienen desventaja al atacarte. Puedes terminarlo para: Despido (acción de magia, una de esas criaturas a 1,5 m hace salvación de Car o vuelve a su plano) o Romper encantamiento (acción de magia, liberas a una criatura de posesión, asustado o hechizado causados por ellas)."},
  {nombre:"Dominar persona", v:5, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Un humanoide que veas: salvación de Sab (ventaja si lucháis) o hechizado; repite al recibir daño. Vínculo telepático: órdenes sin acción; sus reacciones te cuestan la tuya. A mayor nivel: hasta 10 min (nivel 6), 1 h (7) u 8 h (8+)."},
  {nombre:"Emanación elemental de Songal", v:5, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Resistencia a ácido, frío, fuego, relámpago o trueno (a elegir); volar 9 m levitando; al lanzarlo y al inicio de cada turno, emanación de 4,5 m: las criaturas que elijas hacen salvación de Des, 2d6 del tipo que elijas y derribadas (mitad si superan). Como conjuro de círculo (1 minuto, hasta 10 minutos): +1 beneficiario por lanzador secundario (máx. 9)."},
  {nombre:"Enervación", v:5, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Una criatura que veas: salvación de Des, 6d8 necrótico; si falla, en tus turnos siguientes, acción adicional: 2d8 automático (termina si sale del alcance o tiene cobertura completa); si supera, mitad y termina. Recuperas la mitad del daño necrótico causado. A mayor nivel: +1d8 al daño inicial por cada nivel de espacio por encima del 5."},
  {nombre:"Engañar", v:5, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"S", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Mago"], d:"Te vuelves invisible y aparece un doble ilusorio intangible en tu lugar; la invisibilidad termina si atacas, dañas o lanzas un conjuro. Acción de magia: mueves al doble hasta el doble de tu velocidad y lo animas; ves y oyes a través de él."},
  {nombre:"Enlace telepático de Rary", v:5, esc:"Adivinación", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Mago"], ritual:true, d:"Hasta ocho criaturas voluntarias que usen idiomas se comunican telepáticamente a cualquier distancia en el mismo plano."},
  {nombre:"Ensueño", v:5, esc:"Ilusionismo", t:"1 minuto", alc:"Especial", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Brujo", "Mago"], d:"Tú o una criatura voluntaria entráis en trance (incapacitado, velocidad 0) y aparecéis en los sueños de una criatura conocida del mismo plano para conversar y moldear el sueño. Si es aterrador: mensaje de 10 palabras y salvación de Sab o no descansa y sufre 3d6 psíquico al despertar."},
  {nombre:"Escudriñar", v:5, esc:"Adivinación", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Mago"], d:"Ves y oyes a una criatura del mismo plano: salvación de Sab modificada por tu conocimiento (+5 de oídas, 0 conocido, −5 familiar) y conexión (−2 retrato, −4 posesión, −10 parte del cuerpo). Si falla, sensor invisible que la sigue a 3 m; si supera, inmune 24 h. También puedes elegir un lugar que hayas visto."},
  {nombre:"Estática sináptica", v:5, esc:"Encantamiento", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Esfera de 6 m de radio: salvación de Int, 8d6 psíquico (mitad si supera); si falla, resta 1d6 a ataques, pruebas de característica y salvaciones de concentración durante 1 minuto (repite al final de cada turno)."},
  {nombre:"Geas", v:5, esc:"Encantamiento", t:"1 minuto", alc:"18 m", c:"V", dur:"30 días", cls:["Bardo", "Clérigo", "Druida", "Mago", "Paladín"], d:"Una criatura que veas y te entienda: salvación de Sab o hechizada; sufre 5d10 psíquico (una vez al día) si contraviene tu orden. Una orden suicida lo termina; deseo, levantar maldición o restablecimiento mayor también. A mayor nivel: 365 días (nivel 7-8) o permanente (9)."},
  {nombre:"Golpe de viento acerado", v:5, esc:"Conjuración", t:"Acción", alc:"9 m", c:"S, M", dur:"Instantáneo", cls:["Explorador", "Mago"], d:"Ataque de conjuro cuerpo a cuerpo contra hasta cinco criaturas que veas: 6d10 de fuerza cada una; luego te teletransportas a 1,5 m de una de ellas."},
  {nombre:"Golpe flamígero", v:5, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo"], d:"Cilindro de 3 m de radio y 12 m de alto: salvación de Des, 5d6 de fuego y 5d6 radiante (mitad si supera). A mayor nivel: +1d6 a cada tipo por cada nivel de espacio por encima del 5."},
  {nombre:"Inmovilizar monstruo", v:5, esc:"Encantamiento", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Sab o paralizada (repite al final de cada turno). A mayor nivel: +1 criatura por cada nivel de espacio por encima del 5."},
  {nombre:"Invocar celestial", v:5, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Clérigo", "Paladín"], d:"Espíritu celestial Grande (defensor o vengador): CA 11 + nivel (+2 defensor); PG 40 + 10 por nivel sobre 5; 9 m, volar 12 m; resistencia radiante; inmune a asustado y hechizado. Ataques: la mitad del nivel: defensor, maza (1d10 + 3 + nivel radiante y da 1d10 PG temporales a sí o a otra criatura a 3 m del objetivo); vengador, arco a 180 m (2d6 + 2 + nivel radiante). Toque sanador (1/día): 2d8 + nivel PG. Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Invocar dragón", v:5, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago"], d:"Espíritu dracónico Grande: CA 14 + nivel; PG 50 + 10 por nivel sobre 5; 9 m, nadar 9 m, volar 18 m; resistencia a ácido, frío, fuego, relámpago y veneno (compartes una contigo); inmune a asustado, envenenado y hechizado. Ataques: la mitad del nivel en desgarros (alcance 3 m, 1d6 + 4 + nivel perforante) y su aliento: cono de 9 m, salvación de Des, 2d6 de un tipo de sus resistencias (mitad si supera). Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Invocar Planta", v:5, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador"], d:"[Trad. no oficial] Espíritu vegetal Grande (hongo, árbol o enredadera): CA 11 + nivel (+2 árbol); PG 50 + 10 por nivel sobre 5; 12 m (enredadera: trepar 12 m); vulnerable al fuego (árbol) o cortante (hongo, enredadera). Ataques: la mitad del nivel: árbol o enredadera, golpe 1d10 + 3 + nivel contundente (el árbol hace doble daño a objetos); hongo, esporas (1,5 m o 9 m) 1d4 + nivel de veneno y envenenado (si ya lo estaba, +3d4). Enredadera: Correr o Destrabarse como acción adicional. Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Linterna Espiritual", v:5, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"10 minutos", cls:["Artífice", "Clérigo", "Brujo", "Mago"], d:"[Trad. no oficial] Linterna espectral que da luz tenue 18 m: cuando un enemigo muere en esa luz, guarda un fragmento de alma (máx. tu mod. de aptitud). Acción adicional, gastando un fragmento: drenar vida (una criatura a 18 m, salvación de Con, 4d8 + mod. necrótico, mitad si supera), reparar muerto viviente (4d8 + mod. PG) o proteger aliado (desventaja en ataques contra él hasta tu siguiente turno)."},
  {nombre:"Lucubración de Mordenkainen", v:5, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Mago"], d:"[Trad. no oficial] Recuperas hasta dos espacios gastados de nivel 2 o inferior. A mayor nivel: hasta nivel 3 (espacio 6-7) o 4 (8+)."},
  {nombre:"Mano de Bigby", v:5, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Mano Grande (objeto, CA 20, PG iguales a tus PG máximos). Al lanzarlo y como acción adicional: la mueves 18 m y eliges: apresadora (criatura Enorme o menor a 1,5 m, salvación de Des o agarrada, CD de escape tu CD; acción adicional para aplastar: 4d6 + mod. contundente); contundente (salvación de Fue o empujada); interpuesta (cobertura media para ti y terreno difícil para enemigos); o puño cerrado (ataque de conjuro cuerpo a cuerpo, 5d8 de fuerza). A mayor nivel: +2d8 al puño y +2d6 a la apresadora por cada nivel de espacio por encima del 5."},
  {nombre:"Muro de fuerza", v:5, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Muro invisible de 6 mm: cúpula o esfera de hasta 3 m de radio, o hasta diez paneles de 3 × 3 m contiguos, en cualquier orientación. Nada lo atraviesa, es inmune a todo daño y a disipar magia (desintegrar lo destruye) y también bloquea el Plano Etéreo. Empuja a un lado a quien quede atravesado."},
  {nombre:"Muro de piedra", v:5, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida", "Hechicero", "Mago", "Artífice"], d:"Muro de piedra no mágico: diez paneles de 3 × 3 m y 15 cm (o de 3 × 6 m y 7,5 cm), anclado a piedra existente (puentes, rampas, almenas). Quien vaya a quedar encerrado hace salvación de Des y puede escapar con su reacción. Cada panel: CA 15, 30 PG por cada 2,5 cm, inmune a psíquico y veneno. Si mantienes la concentración toda la duración, es permanente."},
  {nombre:"Nube aniquiladora", v:5, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Hechicero", "Mago"], d:"Esfera de 6 m de radio muy oscura (la dispersa un viento fuerte): al aparecer, al alcanzar a alguien, al entrar o al terminar el turno dentro (una vez por turno): salvación de Con, 5d8 de veneno (mitad si supera). Se aleja 3 m de ti al inicio de cada turno tuyo. A mayor nivel: +1d8 por cada nivel de espacio por encima del 5."},
  {nombre:"Ola destructora", v:5, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Paladín"], d:"Emanación de 9 m: las criaturas que elijas hacen salvación de Con o 5d6 de trueno, 5d6 radiante o necrótico (a tu elección) y derribadas; mitad si superan."},
  {nombre:"Oleadas de Cansancio", v:5, esc:"Nigromancia", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Nimbo de luz gris: mientras dure, acción de magia para emitir un cono de 18 m: salvación de Con o +1 nivel de cansancio (máx. 4 por este conjuro). Esos niveles desaparecen al terminar."},
  {nombre:"Pasamuros", v:5, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"1 hora", cls:["Mago"], d:"Abres un pasaje de hasta 1,5 m de ancho, 2,4 m de alto y 6 m de largo en madera, yeso o piedra. Al terminar, quien siga dentro sale ileso al espacio libre más cercano."},
  {nombre:"Paso arbóreo", v:5, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador"], d:"Una vez por turno, gastando 1,5 m entras en un árbol vivo y sales por otro del mismo tipo a 150 m (otros 1,5 m para salir a 1,5 m de él). Debes terminar cada turno fuera."},
  {nombre:"Plaga de insectos", v:5, esc:"Conjuración", t:"Acción", alc:"90 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Druida", "Hechicero"], d:"Esfera de 6 m de radio: ligeramente oscura y terreno difícil; al aparecer, al entrar por primera vez en un turno o al terminarlo dentro: salvación de Con, 4d10 perforante (mitad si supera). A mayor nivel: +1d10 por cada nivel de espacio por encima del 5."},
  {nombre:"Presencia regia de Yolande", v:5, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Emanación de 3 m: cuando alcanza a una criatura que veas, o esta entra o termina su turno dentro (una vez por turno): salvación de Sab o 4d6 psíquico, derribada y puedes empujarla 3 m; mitad si supera."},
  {nombre:"Reencarnar", v:5, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Druida"], d:"Un humanoide muerto hace 10 días o menos vuelve en un cuerpo nuevo de especie al azar (1d10: aasimar, dracónido, elfo, enano, gnomo, goliat, humano, mediano, orco, tiefling) o a elección del DM; conserva sus capacidades salvo los atributos de especie."},
  {nombre:"Restablecimiento mayor", v:5, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Tocas a una criatura y eliminas uno: 1 nivel de cansancio, hechizado o petrificado, una maldición (incluida la sintonización con un objeto maldito), una reducción de característica o de PG máximos."},
  {nombre:"Suelo Sepulcral", v:5, esc:"Nigromancia", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Brujo", "Mago"], d:"[Trad. no oficial] Hasta cuatro cuadrados contiguos de 3 m: terreno difícil para enemigos; al aparecer, al entrar o al terminar el turno dentro (una vez por turno): salvación de Fue o 6d6 necrótico y −1d6 a sus tiradas de daño hasta el final de su siguiente turno. A mayor nivel: +1d6 por cada nivel de espacio por encima del 5."},
  {nombre:"Telequinesis", v:5, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Hechicero", "Mago"], d:"Al lanzarlo y con acción de magia cada turno: mueves una criatura Enorme o menor 9 m (salvación de Fue; queda apresada y suspendida hasta el final de tu siguiente turno) o un objeto Enorme o menor 9 m (si alguien lo lleva, salvación de Fue). Puedes manipular objetos con precisión (abrir puertas, usar herramientas, verter un vial)."},
  {nombre:"Tormenta resplandeciente de Jallarzi", v:5, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Mago"], d:"Cilindro de 3 m de radio y 12 m de alto: dentro, cegadas, ensordecidas y sin conjuros verbales; al aparecer, al entrar por primera vez en un turno o terminarlo dentro: salvación de Con, 2d10 radiante y 2d10 de trueno (mitad si supera). A mayor nivel: +1d10 a cada tipo por cada nivel de espacio por encima del 5."},
  // ── Nivel 6 ────────────────────────────────────────────
  {nombre:"Aliado planar", v:6, esc:"Conjuración", t:"10 minutos", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"Una entidad conocida envía un celestial, elemental o infernal que no está obligado: negocias su servicio (orientativo: 100 po por minuto, 1000 po por hora, 10 000 po por día, hasta 10 días; menos si encaja con sus valores, más si es peligroso). Al acabar, vuelve a su plano."},
  {nombre:"Baile irresistible de Otto", v:6, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Una criatura que veas: si supera la salvación de Sab, baila hasta el final de su siguiente turno gastando su movimiento; si falla, hechizada: baila sin moverse, desventaja en ataques y salvaciones de Des, y los ataques contra ella tienen ventaja; puede usar una acción para repetir la salvación."},
  {nombre:"Barrera de cuchillas", v:6, esc:"Evocación", t:"Acción", alc:"27 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Clérigo"], d:"Muro recto (30 × 6 × 1,5 m) o circular (18 m de diámetro): cobertura tres cuartos y terreno difícil; al estar dentro, entrar o terminar el turno en él (una vez por turno): salvación de Des, 6d10 de fuerza (mitad si supera)."},
  {nombre:"Caldero burbujeante de Tasha", v:6, esc:"Conjuración", t:"Acción", alc:"1,5 m", c:"V, S, M", dur:"10 minutos", cls:["Brujo", "Mago"], d:"Caldero inmóvil a 1,5 m que produce tantas pociones (común o infrecuente a tu elección) como tu mod. de aptitud (mín. 1); sacar una es una acción adicional. Desaparecen al relanzarlo."},
  {nombre:"Conjurar feérico", v:6, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida"], d:"Espíritu feérico Mediano: al aparecer, ataque de conjuro cuerpo a cuerpo contra una criatura a 1,5 m: 3d12 + mod. de aptitud psíquico y asustada de ti y del espíritu hasta tu siguiente turno. Acción adicional: lo teletransportas 9 m y repite el ataque. A mayor nivel: +2d12 por cada nivel de espacio por encima del 6."},
  {nombre:"Contingencia", v:6, esc:"Abjuración", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"10 días", cls:["Mago"], d:"Almacenas en ti un conjuro de nivel 5 o menos, de una acción y que pueda afectarte, que se activa cuando ocurre la condición que describas (solo te afecta a ti). Solo una contingencia a la vez; termina si pierdes el componente."},
  {nombre:"Crear muerto viviente", v:6, esc:"Nigromancia", t:"1 minuto", alc:"3 m", c:"V, S, M", dur:"Instantáneo", cls:["Brujo", "Clérigo", "Mago"], d:"Solo de noche: hasta tres cadáveres de humanoide Mediano o Pequeño se vuelven gules bajo tu control. Acción adicional: órdenes mentales a 36 m (si no, usan la acción de esquivar). Control 24 h; relanzarlo lo renueva. A mayor nivel: 4 gules (nivel 7); 5 gules o 2 ghasts o tumularios (8); 6 gules, 3 ghasts o tumularios o 2 momias (9)."},
  {nombre:"Curar", v:6, esc:"Abjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida"], d:"Una criatura que veas recupera 70 PG y deja de estar cegada, ensordecida y envenenada. A mayor nivel: +10 PG por cada nivel de espacio por encima del 6."},
  {nombre:"Círculo de muerte", v:6, esc:"Nigromancia", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Esfera de 18 m de radio: salvación de Con, 8d8 necrótico (mitad si supera). A mayor nivel: +2d8 por cada nivel de espacio por encima del 6."},
  {nombre:"Dañar", v:6, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"Una criatura que veas: salvación de Con, 14d6 necrótico y sus PG máximos se reducen en esa cantidad (mín. 1); mitad sin reducción si supera."},
  {nombre:"De la carne a la piedra", v:6, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Una criatura que veas (los autómatas superan): salvación de Con; si falla, apresada; si supera, velocidad 0 hasta tu siguiente turno. Repite al final de cada turno: tres éxitos lo terminan; tres fallos, petrificada mientras dure. Si mantienes la concentración toda la duración, la petrificación es permanente hasta restablecimiento mayor."},
  {nombre:"Desintegrar", v:6, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Rayo contra una criatura, objeto no mágico o creación de fuerza: la criatura hace salvación de Des o 10d6 + 40 de fuerza; si cae a 0 PG queda reducida a polvo (solo deseo o resurrección verdadera la reviven). Desintegra objetos no mágicos Grandes o menores, creaciones de fuerza y un cubo de 3 m de objetos mayores. A mayor nivel: +3d6 por cada nivel de espacio por encima del 6."},
  {nombre:"Encontrar el camino", v:6, esc:"Adivinación", t:"1 minuto", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 día", cls:["Bardo", "Clérigo", "Druida"], d:"Conoces la distancia y dirección hacia un destino conocido del mismo plano y el camino más corto en cada bifurcación."},
  {nombre:"Endecha", v:6, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Clérigo"], d:"Emanación de 18 m (excluyes a quien elijas): las demás criaturas no pueden recuperar PG dentro; cuando las alcanza, entran o terminan el turno dentro (una vez por turno): salvación de Con o 3d10 necrótico y derribadas; si superan, mitad y mitad de velocidad. Como conjuro de círculo (dos lanzadores secundarios, hasta 10 minutos): quien falla gana además 1 nivel de cansancio y no se recupera con descanso largo mientras lo tenga."},
  {nombre:"Esfera congelante de Otiluke", v:6, esc:"Evocación", t:"Acción", alc:"90 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Esfera de 18 m de radio: salvación de Con, 10d6 de frío (mitad si supera). Sobre agua, congela un cuadrado de 9 m y 15 cm de grosor durante 1 minuto (los nadadores quedan apresados; liberarse: acción y Atletismo contra tu CD). Puedes guardar el globo para lanzarlo después a mano (12 m) o con honda; explota solo al minuto si se deja en el suelo."},
  {nombre:"Esferas brillantes de Elminster", v:6, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"1 hora", cls:["Druida", "Hechicero", "Mago"], d:"Seis esferas te orbitan (una más por nivel de espacio sobre 6): reacción al recibir daño de ácido, frío, fuego, relámpago o trueno, gastas una para tener resistencia a él hasta tu siguiente turno; o acción adicional, la lanzas con un ataque de conjuro a distancia (36 m): 3d6 de ácido, frío, fuego, relámpago o trueno. Termina al agotarlas."},
  {nombre:"Festín de héroes", v:6, esc:"Conjuración", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida"], d:"Banquete para hasta doce criaturas (1 hora): durante 24 h tienen resistencia al veneno, inmunidad a asustado y envenenado, y +2d10 PG máximos (y los recuperan)."},
  {nombre:"Globo de invulnerabilidad", v:6, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago"], d:"Emanación de 3 m inmóvil: los conjuros de nivel 5 o menos lanzados desde fuera no afectan a nada dentro. A mayor nivel: bloquea un nivel más por nivel de espacio sobre 6."},
  {nombre:"Guardas y guardias", v:6, esc:"Abjuración", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Mago"], d:"Protege hasta 250 m² (6 m de alto) salvo a quienes designes o digan la contraseña: escaleras con telarañas que se regeneran; pasillos con niebla muy oscura y 50 % de que el intruso se desoriente en cada bifurcación; puertas cerradas como con cerradura arcana (hasta 10 disimuladas como pared); y un efecto extra: luces danzantes en cuatro pasillos, boca mágica en dos lugares, nube apestosa en dos lugares, ráfaga de viento en un pasillo o sala, o sugestión en un cuadrado de 1,5 m. Disipar magia solo quita efectos sueltos. Lanzado 365 días seguidos, permanente."},
  {nombre:"Ilusión programada", v:6, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Bardo", "Mago"], d:"Ilusión de hasta un cubo de 9 m, imperceptible hasta que se cumple una condición visual o auditiva a 9 m; entonces actúa como programaste (hasta 5 minutos) y queda inactiva 10 minutos antes de poder repetirse. Atravesable; con la acción de estudiar, Investigación contra tu CD la descubre."},
  {nombre:"Invocación instantánea de Drawmij", v:6, esc:"Conjuración", t:"1 minuto o un ritual", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago"], ritual:true, d:"Marcas un objeto de hasta 5 kg y 1,8 m con un zafiro. Acción de magia: aplastas el zafiro y el objeto aparece en tu mano (cualquier distancia o plano); si alguien lo lleva, sabes quién es y dónde está."},
  {nombre:"Invocar Dinosaurio", v:6, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida"], d:"[Trad. no oficial] Espíritu dinosaurio Enorme (anquilosaurio, tricerátops o tiranosaurio): CA 11 + nivel (+2 anquilosaurio); PG 60 + 10 por nivel sobre 6; 12 m; suma la mitad del nivel a salvaciones de Fue y Con; el anquilosaurio hace doble daño a objetos. Ataques: la mitad del nivel (tu bonificador de conjuros): golpe (3 m, 1d10 + 5 + nivel contundente); tiranosaurio, mordisco (3 m, 2d10 + 5 + nivel perforante; Grande o menor queda agarrado y apresado); tricerátops, cornada (1d10 + 5 + nivel perforante; si cargó 6 m, +1d10 y derribado). Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Invocar infernal", v:6, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Mago"], d:"Espíritu infernal Grande (demonio, diablo o yugoloth): CA 12 + nivel; PG 50 demonio, 40 diablo, 60 yugoloth + 15 por nivel sobre 6; 12 m (demonio trepa 12 m, diablo vuela 18 m); resistencia al fuego; inmune a veneno y envenenado; ventaja en salvaciones contra magia; telepatía 18 m. Ataques: la mitad del nivel: demonio, mordisco 1d12 + 3 + nivel necrótico y al morir explota (3 m, salvación de Des, 2d10 + nivel de fuego); diablo, golpe ardiente (1,5 m o 45 m) 2d6 + 3 + nivel de fuego y ve en oscuridad mágica; yugoloth, garras 1d8 + 3 + nivel cortante y se teletransporta 9 m tras atacar. Actúa tras tu turno según tus órdenes (si no, usa la acción de esquivar). A mayor nivel: usa el nivel del espacio."},
  {nombre:"Mal de ojo", v:6, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Una criatura que veas a 18 m: salvación de Sab o, a tu elección, náuseas (envenenada), pánico (asustada, usa Correr para huir; termina si está a 18 m y no te ve) o sueño (inconsciente hasta recibir daño o ser despertada). Cada turno, acción de magia para otro objetivo (no uno que ya lo superara)."},
  {nombre:"Mover la tierra", v:6, esc:"Transmutación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 2 horas", cls:["Druida", "Hechicero", "Mago"], d:"Remodelas tierra, arena o arcilla en una zona de hasta 12 m (elevar, rebajar, zanjas, muros, columnas de hasta la mitad de la dimensión mayor); cada cambio tarda 10 minutos y cada 10 minutos puedes elegir otra zona. No afecta a piedra natural ni construcciones de piedra."},
  {nombre:"Muro de espinas", v:6, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida"], d:"Muro recto (18 × 3 × 1,5 m) o circular (6 m de diámetro, 6 m de alto) que bloquea la visión: al aparecer, salvación de Des, 7d8 perforante (mitad si supera). Cruzarlo cuesta 4 m por metro; al entrar por primera vez en un turno o terminarlo dentro: salvación de Des, 7d8 cortante (mitad si supera). A mayor nivel: +1d8 a cada daño por cada nivel de espacio por encima del 6."},
  {nombre:"Muro de hielo", v:6, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Cúpula o esfera de hasta 3 m de radio o diez paneles de 3 m, de 30 cm: quien quede atravesado es empujado y hace salvación de Des, 10d6 de frío (mitad si supera). Cada sección de 3 m: CA 12, 30 PG, vulnerable al fuego; destruida deja aire gélido (al cruzarlo por primera vez en un turno: salvación de Con, 5d6 de frío, mitad si supera). A mayor nivel: +2d6 al aparecer y +1d6 al aire gélido por nivel sobre 6."},
  {nombre:"Palabra de regreso", v:6, esc:"Conjuración", t:"Acción", alc:"1,5 m", c:"V", dur:"Instantáneo", cls:["Clérigo"], d:"Tú y hasta cinco criaturas voluntarias a 1,5 m os teletransportáis a un santuario designado previamente (lanzándolo allí)."},
  {nombre:"Prohibición", v:6, esc:"Abjuración", t:"10 minutos o un ritual", alc:"Toque", c:"V, S, M", dur:"1 día", cls:["Clérigo"], ritual:true, d:"Zona de hasta 4000 m² y 9 m de alto: nadie entra teletransportándose, por portales ni por viaje planar. Los tipos de criatura que elijas sufren 5d10 radiante o necrótico al entrar por primera vez en un turno o terminarlo dentro (salvo con contraseña). Lanzado 30 días seguidos, permanente."},
  {nombre:"Puerta arcana", v:6, esc:"Conjuración", t:"Acción", alc:"150 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Hechicero", "Mago"], d:"Dos portales enlazados (uno a 3 m de ti y otro dentro del alcance), abiertos por un lado: lo que entra por uno sale por el otro. Acción adicional: giras los lados abiertos."},
  {nombre:"Rayo solar", v:6, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Hechicero", "Mago"], d:"Línea de 18 × 1,5 m: salvación de Con, 6d8 radiante y cegada hasta tu siguiente turno (mitad sin ceguera si supera). Acción de magia: nueva línea mientras dure. Una mota sobre ti da luz solar 9 m (tenue 9 m más)."},
  {nombre:"Relámpago en cadena", v:6, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Rayo a un objetivo que veas y de él a otros tres a 9 m (cada uno solo una vez): salvación de Des, 10d8 de relámpago (mitad si supera). A mayor nivel: +1 objetivo por cada nivel de espacio por encima del 6."},
  {nombre:"Sugestión en masa", v:6, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, M", dur:"24 horas", cls:["Bardo", "Hechicero", "Mago"], d:"Hasta doce criaturas que te vean, oigan y entiendan: salvación de Sab o hechizadas, siguen una sugerencia razonable (25 palabras) hasta completarla, 24 h o que las dañéis. A mayor nivel: 10 días (nivel 7), 30 (8) o 366 (9)."},
  {nombre:"Urna mágica", v:6, esc:"Nigromancia", t:"1 minuto", alc:"Lanzador", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago"], d:"Tu alma pasa a un recipiente (tu cuerpo queda catatónico). Desde él, con una acción, vuelves a tu cuerpo o intentas poseer a un humanoide que veas a 30 m (salvación de Car; si supera, inmune 24 h): usas sus PG, dados de golpe, Fue, Des, Con, velocidad y sentidos y su alma queda en el recipiente. Si el anfitrión muere, salvación de Car contra tu CD para volver al recipiente o mueres. Si el recipiente se destruye o termina, vuelves a tu cuerpo (si está a más de 30 m o muerto, mueres)."},
  {nombre:"Viajar con el viento", v:6, esc:"Transmutación", t:"1 minuto", alc:"9 m", c:"V, S, M", dur:"8 horas", cls:["Druida"], d:"Tú y hasta diez criaturas voluntarias os volvéis nubes: volar 90 m levitando, inmunes a derribado y resistentes a contundente, cortante y perforante; solo podéis Correr o usar una acción de magia para volver a la forma normal (1 minuto aturdido). Al terminar en el aire, descendéis 18 m por asalto durante 1 minuto."},
  {nombre:"Viajar mediante plantas", v:6, esc:"Conjuración", t:"Acción", alc:"3 m", c:"V, S", dur:"1 minuto", cls:["Druida"], d:"Enlazas una planta Grande o mayor con otra del mismo plano que hayas visto o tocado: cualquiera entra por una y sale por la otra gastando 1,5 m de movimiento."},
  {nombre:"Visión veraz", v:6, esc:"Adivinación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Brujo", "Clérigo", "Hechicero", "Mago"], d:"Una criatura voluntaria que toques obtiene visión verdadera 36 m."},
  // ── Nivel 7 ────────────────────────────────────────────
  {nombre:"Aura de Evasión", v:7, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Emanación de 9 m: tú y tus aliados dentro (no incapacitados) tenéis ventaja en salvaciones de Des y, en las de mitad de daño, no recibís daño si superáis y mitad si falláis."},
  {nombre:"Bola de fuego de explosión retardada", v:7, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago"], d:"Cuenta brillante en un punto: al terminar el conjuro explota en esfera de 6 m de radio: salvación de Des, 12d6 de fuego +1d6 por cada turno tuyo que pase (mitad si supera). Si alguien la toca: salvación de Des o explota; si supera, puede lanzarla 12 m (explota al chocar). A mayor nivel: +1d6 base por cada nivel de espacio por encima del 7."},
  {nombre:"Conjurar celestial", v:7, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Clérigo"], d:"Pilar de luz de 3 m de radio y 12 m de alto (lo mueves 9 m al moverte): a cada criatura que veas en él (al aparecer, al alcanzarla, al entrar o terminar su turno; una vez por turno) le aplicas luz abrasadora (salvación de Des, 6d12 radiante, mitad si supera) o luz sanadora (4d12 + mod. de aptitud PG). A mayor nivel: +1d12 por cada nivel de espacio por encima del 7."},
  {nombre:"Consciencia Fracturada", v:7, esc:"Adivinación", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Una criatura que veas: salvación de Int, 12d10 psíquico y desventaja en pruebas con d20 mientras dure (repite al final de cada turno); si supera, mitad y termina."},
  {nombre:"Dedo de la muerte", v:7, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Con, 7d8 + 30 necrótico (mitad si supera); un humanoide que muera se alza como zombi a tus órdenes."},
  {nombre:"Desplazamiento entre planos", v:7, esc:"Conjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Brujo", "Clérigo", "Druida", "Hechicero", "Mago"], d:"Tú y hasta ocho criaturas voluntarias en círculo viajáis a otro plano, a un destino general o a un círculo de teletransportación cuya secuencia de sellos conozcas."},
  {nombre:"Espada de Mordenkainen", v:7, esc:"Evocación", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Espada espectral: al crearla, ataque de conjuro cuerpo a cuerpo contra un objetivo a 1,5 m: 4d12 + mod. de aptitud de fuerza. Acción adicional: la mueves 9 m y repites el ataque."},
  {nombre:"Espejismo arcano", v:7, esc:"Ilusionismo", t:"10 minutos", alc:"Vista", c:"V, S", dur:"10 días", cls:["Bardo", "Druida", "Mago"], d:"Un terreno de hasta 1,5 km de lado parece, suena, huele y se siente como otro (incluidas estructuras; no oculta criaturas), y puede crear o quitar terreno difícil. Lo sacado de la zona desaparece. La visión verdadera lo revela, pero sus elementos siguen siendo tangibles."},
  {nombre:"Excursión etérea", v:7, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Hasta 8 horas", cls:["Bardo", "Brujo", "Clérigo", "Hechicero", "Mago"], d:"Entras en la Frontera Etérea (moverse arriba o abajo cuesta el doble; ves tu plano en gris a 18 m): solo afectas y te afectan cosas etéreas. Al terminar vuelves al lugar equivalente (2 de fuerza por cada 30 cm desplazado si está ocupado). A mayor nivel: +3 criaturas voluntarias por cada nivel de espacio por encima del 7."},
  {nombre:"Fascinar", v:7, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Mago"], d:"[Trad. no oficial] Una criatura que veas a 18 m: salvación de Car o hechizada e incapacitada; en su turno se acerca a ti por la vía directa (sin evitar ataques de oportunidad; antes de terreno peligroso repite la salvación) y si termina el turno a 1,5 m sufre 4d8 psíquico. Acción de magia: otro objetivo (no quien ya superó). A mayor nivel: +1d8 por cada nivel de espacio por encima del 7."},
  {nombre:"Invertir la gravedad", v:7, esc:"Transmutación", t:"Acción", alc:"30 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Cilindro de 15 m de radio y 30 m de alto: lo no anclado cae hacia arriba (salvación de Des para agarrarse a algo fijo) y choca o flota arriba; al terminar, cae."},
  {nombre:"Jaula de fuerza", v:7, esc:"Evocación", t:"Acción", alc:"30 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Mago"], d:"Prisión invisible e inmóvil: jaula de barrotes de hasta 6 m o caja sólida de hasta 3 m (bloquea materia y conjuros). Atrapa a quien quede totalmente dentro; salir por teletransporte o viaje planar exige salvación de Car (si falla, se pierde). Bloquea el Plano Etéreo; inmune a disipar magia."},
  {nombre:"Mansión magnífica de Mordenkainen", v:7, esc:"Conjuración", t:"1 minuto", alc:"90 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Mago"], d:"Puerta (que solo tú abres o cierras a 9 m) a una mansión extradimensional de hasta 50 cubos de 3 m, amueblada, con comida para 100 y 100 sirvientes invulnerables que no atacan. Al terminar, todo sale por la entrada."},
  {nombre:"Palabra de Poder: Dolor", v:7, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Una criatura que veas: 6d8 de fuerza; si tiene 100 PG o menos queda además hechizada 1 minuto: velocidad máx. 3 m, desventaja en pruebas con d20 salvo salvaciones de Con, y para lanzar un conjuro debe superar una salvación de Con (si falla, se pierde sin gastar espacio). Repite al final de cada turno."},
  {nombre:"Palabra de poder: fortalecer", v:7, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo"], d:"Repartes 120 PG temporales entre hasta seis criaturas que veas."},
  {nombre:"Palabra divina", v:7, esc:"Evocación", t:"Acción adicional", alc:"9 m", c:"V", dur:"Instantáneo", cls:["Clérigo"], d:"Las criaturas que elijas hacen salvación de Car; si fallan y tienen 50 PG o menos: 0-20 mueren; 21-30 aturdidas, cegadas y ensordecidas 1 hora; 31-40 cegadas y ensordecidas 10 minutos; 41-50 ensordecidas 1 minuto. Celestiales, elementales, feéricos e infernales que fallen vuelven a su plano y no regresan en 24 h."},
  {nombre:"Proyectar imagen", v:7, esc:"Ilusionismo", t:"Acción", alc:"750 km", c:"V, S, M", dur:"Conc., hasta 1 día", cls:["Bardo", "Mago"], d:"Copia ilusoria tuya, intangible, en un lugar que hayas visto dentro del alcance; ves y oyes a través de ella y con acción de magia la mueves 18 m y la animas. Desaparece si recibe daño; con la acción de estudiar, Investigación contra tu CD la descubre."},
  {nombre:"Recluir", v:7, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago"], d:"Un objeto o criatura voluntaria que toques queda invisible e indetectable por adivinación; la criatura queda en animación suspendida (inconsciente, sin envejecer ni necesitar aire ni comida). Termina con la condición que fijes (perceptible a 1,5 km) o si recibe daño."},
  {nombre:"Regenerar", v:7, esc:"Transmutación", t:"1 minuto", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Clérigo", "Druida"], d:"Una criatura que toques recupera 4d8 + 15 PG y 1 PG al inicio de cada turno durante 1 hora; los miembros cercenados vuelven a crecer en 2 minutos."},
  {nombre:"Resurrección", v:7, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo"], d:"Revives con todos sus PG a una criatura muerta hace menos de un siglo (no de vejez ni muerta viviente), reponiendo partes del cuerpo y neutralizando venenos. Tiene −4 a las pruebas con d20, −1 por descanso largo. Si llevaba 365 días o más muerta, hasta tu descanso largo no puedes lanzar conjuros y tienes desventaja en pruebas con d20."},
  {nombre:"Retejer el Destino", v:7, esc:"Adivinación", t:"Reacción", alc:"18 m", c:"S", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Brujo", "Mago"], d:"[Trad. no oficial] Reacción cuando una criatura falla una prueba con d20: la repite con ventaja; si tiene éxito, gana 6d10 PG temporales."},
  {nombre:"Rociada prismática", v:7, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Cono de 18 m: salvación de Des; tira 1d8 por criatura: 1 rojo (12d6 de fuego), 2 naranja (12d6 de ácido), 3 amarillo (12d6 de relámpago), 4 verde (12d6 de veneno), 5 azul (12d6 de frío) —mitad si supera—; 6 añil (apresado; salvaciones de Con al final de cada turno: tres éxitos lo terminan, tres fallos lo petrifican); 7 violeta (cegado; al inicio de tu siguiente turno salvación de Sab: si supera termina, si falla va a otro plano); 8 dos rayos (tira dos veces)."},
  {nombre:"Simulacro", v:7, esc:"Ilusionismo", t:"12 horas", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago"], d:"Duplicado de hielo o nieve de una bestia o humanoide presente durante el lanzamiento: autómata con su perfil y la mitad de PG máximos; te obedece y actúa en tu turno; no descansa ni sube de nivel; se repara en tus descansos largos con 100 po por PG. Solo uno; se derrite a 0 PG."},
  {nombre:"Sinosteficio de la Simbul", v:7, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S", dur:"1 hora", cls:["Hechicero", "Mago"], d:"Una criatura que toques, cada vez que lance un conjuro con espacio, puede gastar tantos dados de golpe como el nivel del espacio y recuperar lo que saque + tu mod. de aptitud."},
  {nombre:"Símbolo", v:7, esc:"Abjuración", t:"1 minuto", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado o se active", cls:["Bardo", "Clérigo", "Druida", "Mago"], d:"Glifo de hasta 3 m (Percepción contra tu CD para verlo) con activador a tu elección. Al activarse, esfera de 18 m de luz tenue durante 10 minutos; afecta a quien esté, entre o termine su turno dentro (una vez por turno): aturdimiento (Sab o aturdido 1 minuto), discordia (Sab o discute 1 minuto con desventaja en ataques y pruebas), dolor (Con o incapacitado 1 minuto), muerte (Con, 10d10 necrótico, mitad si supera), sueño (Sab o inconsciente 10 minutos) o terror (Sab o asustado 1 minuto, alejándose 9 m)."},
  {nombre:"Teletransporte", v:7, esc:"Conjuración", t:"Acción", alc:"3 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Tú y hasta ocho criaturas voluntarias (o un objeto Grande o menor) viajáis a un destino conocido del mismo plano. El DM tira 1d100 según tu familiaridad (círculo permanente u objeto vinculado: siempre aciertas; muy familiar 01-05 percance, 06-13 área similar, 14-24 lejos, 25-00 en el objetivo; visto a veces 01-33/34-43/44-53/54-00; visto una vez o descrito 01-43/44-53/54-73/74-00; destino falso 01-50 percance, 51-00 área similar). Percance: 3d10 de fuerza y se repite la tirada. Lejos: 2d12 × 1,5 km en dirección aleatoria."},
  {nombre:"Tormenta de fuego", v:7, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida", "Hechicero"], d:"Hasta diez cubos de 3 m contiguos: salvación de Des, 7d10 de fuego (mitad si supera); prende objetos inflamables no llevados."},
  // ── Nivel 8 ────────────────────────────────────────────
  {nombre:"Anillo de Relámpagos", v:8, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Emanación de 3 m: cuando alcanza a una criatura, o esta entra o termina su turno dentro: salvación de Con o 3d6 de relámpago + 3d6 de trueno y ensordecida 1 minuto (mitad si supera). Acción de magia: línea de 18 × 1,5 m, salvación de Des, 6d6 de relámpago (mitad si supera)."},
  {nombre:"Antipatía/simpatía", v:8, esc:"Encantamiento", t:"1 hora", alc:"18 m", c:"V, S, M", dur:"10 días", cls:["Bardo", "Druida", "Mago"], d:"Un objetivo Enorme o menor afecta a un tipo de criatura elegido que se acerque a 36 m: salvación de Sab o antipatía (asustada, se aleja) o simpatía (hechizada, se acerca y no se aleja si está a 1,5 m). Si termina su turno a más de 36 m, repite; quien supera es inmune 1 minuto."},
  {nombre:"Aspectos animales", v:8, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S", dur:"24 horas", cls:["Druida"], d:"Las criaturas voluntarias que elijas se transforman en bestias Grandes o menores de VD 4 o menos (acción de magia para cambiarlas): perfil de la bestia, conservando tipo, PG, dados de golpe, alineamiento, comunicación, Int, Sab y Car, y PG temporales iguales a los de la primera forma; no lanzan conjuros; el equipo se funde. Pueden terminarlo con acción adicional."},
  {nombre:"Aura sagrada", v:8, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo"], d:"Emanación de 9 m: las criaturas que elijas tienen ventaja en todas las salvaciones y los ataques contra ellas tienen desventaja; un infernal o muerto viviente que acierte cuerpo a cuerpo a una hace salvación de Con o queda cegado hasta el final de su siguiente turno."},
  {nombre:"Campo antimagia", v:8, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Clérigo", "Mago"], d:"Emanación de 3 m: no se pueden lanzar conjuros ni usar acciones de magia o efectos mágicos dentro ni hacia dentro; los objetos mágicos no funcionan; no entran áreas mágicas ni teletransportes; los conjuros activos se suprimen (salvo de artefactos o deidades). Inmune a disipar magia."},
  {nombre:"Clon", v:8, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Mago"], d:"Creas un duplicado inerte que madura en 120 días; si la criatura muere después, su alma pasa al clon (si quiere) con sus recuerdos y capacidades, sin equipo."},
  {nombre:"Controlar el clima", v:8, esc:"Transmutación", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 8 horas", cls:["Clérigo", "Druida", "Mago"], d:"Al aire libre, controlas el clima a 7,5 km: cambias un paso cada vez precipitación, temperatura o viento (y su dirección); cada cambio tarda 1d4 × 10 minutos."},
  {nombre:"Cuerpo de Hierro", v:8, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Una criatura voluntaria que toques: su cansancio no aumenta; resistencia a contundente, fuego, perforante y cortante; inmune al veneno, paralizado, petrificado y envenenado (que terminan si los tenía)."},
  {nombre:"Dominar monstruo", v:8, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Una criatura que veas: salvación de Sab (ventaja si lucháis) o hechizada; repite al recibir daño. Vínculo telepático: órdenes sin acción; sus reacciones te cuestan la tuya. A mayor nivel: hasta 8 h (nivel 9)."},
  {nombre:"Dragón Ilusorio", v:8, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"S", dur:"Conc., hasta 1 minuto", cls:["Mago"], d:"[Trad. no oficial] Dragón de sombra Enorme y tangible (inmune a daño y estados) en un espacio que veas. Al aparecer, los enemigos que lo vean hacen salvación de Sab o sueltan lo que sostienen y quedan asustados mientras dure (si acaban su turno sin línea de visión, repiten). Acción adicional: lo mueves 18 m y puede exhalar un cono de 18 m: salvación de Int, 6d6 de ácido, frío, fuego, relámpago, necrótico o veneno (elegido al crearlo; mitad si supera). Con la acción de estudiar, Investigación contra tu CD lo descubre: ventaja contra su miedo y su aliento."},
  {nombre:"Espejos Hechizantes", v:8, esc:"Ilusionismo", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Hasta tres criaturas que veas: salvación de Int, 7d6 psíquico y aturdidas con la mitad de velocidad (repiten al final de cada turno); mitad del daño si superan."},
  {nombre:"Estrella sagrada de Mystra", v:8, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Mago"], d:"Mota luminosa sobre ti (luz brillante 1,5 m y tenue 1,5 m más). Al lanzarlo y con acción adicional en turnos posteriores: ataque de conjuro a distancia contra una criatura a 36 m: 4d10 + mod. de aptitud de fuerza o radiante (a elegir). Mientras esté, tienes cobertura tres cuartos y, si superas una salvación contra un conjuro de nivel 7 o menor que solo te tenía a ti como objetivo y sin área, puedes usar tu reacción para devolvérselo al lanzador, que hace la salvación con su propia CD."},
  {nombre:"Explosión solar", v:8, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Hechicero", "Mago"], d:"Esfera de 18 m de radio: salvación de Con, 12d6 radiante y cegada 1 minuto (repite al final de cada turno); mitad sin ceguera si supera. Disipa oscuridad mágica."},
  {nombre:"Laberinto", v:8, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Destierras a una criatura que veas a un semilaberinto; con la acción de estudiar intenta Investigación CD 20 para escapar. Al terminar vuelve a su espacio."},
  {nombre:"Labia", v:8, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V", dur:"1 hora", cls:["Bardo", "Brujo"], d:"Puedes sustituir por 15 el resultado de tus pruebas de Carisma, y la magia que detecte mentiras indica que dices la verdad."},
  {nombre:"Mente en blanco", v:8, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"24 horas", cls:["Bardo", "Mago"], d:"Una criatura voluntaria que toques es inmune al daño psíquico y a hechizado, y nada (ni deseo) puede leer sus emociones, alineamiento o pensamientos, localizarla, observarla o controlar su mente."},
  {nombre:"Momento de Presciencia", v:8, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Mago"], d:"[Trad. no oficial] Reacción al fallar una prueba con d20 o al recibir un ataque que acierta: conviertes tu tirada fallida en 20 o la del ataque en 1."},
  {nombre:"Nube incendiaria", v:8, esc:"Conjuración", t:"Acción", alc:"45 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Esfera de 6 m de radio muy oscura (la dispersa un viento fuerte): al aparecer, al alcanzar a alguien, al entrar o al terminar el turno dentro (una vez por turno): salvación de Des, 10d8 de fuego (mitad si supera). Se mueve 3 m en la dirección que elijas al inicio de cada turno tuyo."},
  {nombre:"Ofuscación", v:8, esc:"Encantamiento", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Brujo", "Druida", "Mago"], d:"Una criatura que veas: salvación de Int, 10d12 psíquico y no puede lanzar conjuros ni usar acciones de magia (repite cada 30 días; también lo terminan curar, deseo o restablecimiento mayor); mitad sin efecto si supera."},
  {nombre:"Palabra de poder: aturdir", v:8, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Una criatura que veas con 150 PG o menos queda aturdida (salvación de Con al final de cada turno para terminarlo); si tiene más, velocidad 0 hasta tu siguiente turno."},
  {nombre:"Semiplano", v:8, esc:"Conjuración", t:"Acción", alc:"18 m", c:"S", dur:"1 hora", cls:["Brujo", "Hechicero", "Mago"], d:"Puerta de sombras a una sala vacía de 9 m de lado (madera o piedra), nueva o una ya creada (también de otro lanzador si la conoces). Al terminar, los objetos quedan dentro y las criaturas eligen quedarse o salir derribadas junto a la puerta."},
  {nombre:"Telepatía", v:8, esc:"Adivinación", t:"Acción", alc:"limitado", c:"V, S, M", dur:"24 horas", cls:["Mago"], d:"Enlace telepático con una criatura voluntaria conocida del mismo plano: compartís palabras, imágenes y sensaciones al instante y entendéis el significado."},
  {nombre:"Terremoto", v:8, esc:"Transmutación", t:"Acción", alc:"150 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Hechicero"], d:"Círculo de 30 m de radio: terreno difícil; al lanzarlo y al final de cada turno tuyo, quien esté en el suelo hace salvación de Des o queda derribado y pierde la concentración. Se abren 1d6 grietas (1d10 × 3 m de profundidad y 3 m de ancho; salvación de Des o cae). Las estructuras sufren 50 contundente por turno; si se derrumban, quien esté cerca hace salvación de Des o 12d6 contundente, derribado y enterrado (Atletismo CD 20 para salir); mitad si supera."},
  {nombre:"Tsunami", v:8, esc:"Conjuración", t:"1 minuto", alc:"1,5 km", c:"V, S", dur:"Conc., hasta 6 asaltos", cls:["Druida"], d:"Muro de agua de hasta 90 × 90 × 15 m: al aparecer, salvación de Fue, 6d10 contundente (mitad si supera). Cada turno avanza 15 m arrastrando a quien contiene: las criaturas Enormes o menores dentro o alcanzadas hacen salvación de Fue o 5d10 contundente (una vez por asalto); luego pierde 15 m de altura y 1d10 de daño. Moverse dentro exige Atletismo contra tu CD."},
  // ── Nivel 9 ────────────────────────────────────────────
  {nombre:"Cambiar de forma", v:9, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Mago"], d:"Adoptas la forma de una criatura vista de VD igual o menor a tu nivel (no autómata ni muerto viviente) y puedes cambiar con acción de magia: usas su perfil conservando tipo, alineamiento, personalidad, Int, Sab, Car, PG, dados de golpe, competencias, comunicación y Lanzamiento de conjuros; ganas PG temporales iguales a los de la primera forma; el equipo cae o se adapta."},
  {nombre:"Cautiverio", v:9, esc:"Abjuración", t:"1 minuto", alc:"9 m", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Brujo", "Mago"], d:"Una criatura que veas: salvación de Sab o queda aprisionada (no envejece, ni come ni respira; no se la localiza ni teletransporta) con un efecto: contención mínima (encogida dentro de una gema), encadenamiento (apresada e inmóvil), entierro (globo de fuerza bajo tierra), presidio cercado (semiplano) o sueño (inconsciente). Fijas una condición de fin probable en una década; solo disipar magia de nivel 9 lo termina. Si supera, inmune 24 h."},
  {nombre:"Curar en masa", v:9, esc:"Abjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"Repartes hasta 700 PG entre las criaturas que veas y dejan de estar cegadas, ensordecidas y envenenadas."},
  {nombre:"Deseo", v:9, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Duplica cualquier conjuro de nivel 8 o menos sin requisitos ni componentes costosos, o: crear un objeto no mágico de hasta 25 000 po; curar del todo a hasta veinte criaturas y quitarles los efectos de restablecimiento mayor; resistencia permanente a un tipo de daño para hasta diez criaturas; inmunidad a un conjuro o efecto durante 8 h para hasta diez; cambiar una dote; repetir una tirada del último asalto (con ventaja o desventaja); u otro deseo a criterio del DM. Salvo para duplicar un conjuro: hasta un descanso largo sufres 1d10 necrótico por nivel de cada conjuro que lances, tu Fuerza es 3 durante 2d4 días y hay un 33 % de no poder volver a lanzarlo nunca."},
  {nombre:"Detonar", v:9, esc:"Evocación", t:"Acción", alc:"150 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Una criatura que veas: salvación de Con, 10d10 de fuego (mitad si supera); luego explota en una emanación de 18 m (sin incluirla): salvación de Des (con desventaja si murió por el conjuro), 10d10 de fuego (mitad si supera); daña y prende objetos no llevados."},
  {nombre:"Hoja de desastre", v:9, esc:"Conjuración", t:"Acción adicional", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Hechicero", "Mago"], d:"Grieta planar en forma de espada: al crearla y como acción adicional (moviéndola 18 m), dos ataques de conjuro cuerpo a cuerpo contra criaturas u objetos a 1,5 m: 10d6 de fuerza; crítico con 18-20. Atraviesa cualquier barrera, incluso muro de fuerza."},
  {nombre:"Invulnerabilidad", v:9, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago"], d:"[Trad. no oficial] Eres inmune a todo daño mientras dure (concentración, hasta 10 minutos)."},
  {nombre:"Lamento de la Banshee", v:9, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Hasta diez criaturas que te oigan: las de 50 PG o menos mueren; las demás hacen salvación de Con, 12d10 psíquico y ensordecidas 1 hora (mitad sin ensordecer si superan)."},
  {nombre:"Muro prismático", v:9, esc:"Abjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"10 minutos", cls:["Bardo", "Mago"], d:"Muro opaco (27 × 9 m) o globo de 9 m; luz 30 m. Quien se acerque a 6 m sin estar designado: salvación de Con o cegado 1 minuto. Para atravesarlo, salvación de Des por capa: roja 12d6 de fuego (detiene proyectiles no mágicos; la destruyen 25 de frío); naranja 12d6 de ácido (detiene ataques a distancia mágicos; la destruye un viento fuerte); amarilla 12d6 de relámpago (la destruyen 60 de fuerza); verde 12d6 de veneno (la destruye pasamuros o similar); azul 12d6 de frío (la destruyen 25 de fuego); añil, apresado y tres salvaciones de Con o petrificado (bloquea conjuros; la destruye luz del día); violeta, cegado y salvación de Sab o enviado a otro plano (la destruye disipar magia). Mitad de daño si supera. Inmune a campo antimagia."},
  {nombre:"Palabra de poder: matar", v:9, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Una criatura que veas con 100 PG o menos muere; si tiene más, sufre 12d12 psíquico."},
  {nombre:"Palabra de poder: sanar", v:9, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo"], d:"Una criatura que veas recupera todos sus PG y deja de estar asustada, aturdida, envenenada, hechizada y paralizada; si está derribada puede levantarse con su reacción."},
  {nombre:"Parar el tiempo", v:9, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Juegas 1d4 + 1 turnos seguidos mientras el tiempo se detiene para los demás. Termina si afectas a otra criatura u objeto que otro lleve, o si te alejas más de 300 m."},
  {nombre:"Polimorfar verdadero", v:9, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Mago"], d:"Una criatura (no voluntaria: salvación de Sab) u objeto no mágico que veas: criatura en otra criatura de VD igual o menor (como polimorfar, con PG temporales), objeto en criatura de VD 9 o menos y no mayor (amistosa, actúa tras tu turno; tras 1 hora dejas de controlarla) o criatura en objeto no mayor. Si mantienes la concentración toda la hora, es permanente hasta ser disipado."},
  {nombre:"Portal", v:9, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Clérigo", "Hechicero", "Mago"], d:"Portal de 1,5 a 6 m a un lugar preciso de otro plano, transitable por su lado frontal. Si nombras a una criatura de otro plano, el portal se abre junto a ella y la trae (sin control sobre ella)."},
  {nombre:"Presciencia", v:9, esc:"Adivinación", t:"1 minuto", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Brujo", "Druida", "Mago"], d:"Una criatura voluntaria que toques tiene ventaja en las pruebas con d20 y los ataques contra ella tienen desventaja. Termina si lo relanzas."},
  {nombre:"Proyección astral", v:9, esc:"Nigromancia", t:"1 hora", alc:"3 m", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Brujo", "Clérigo", "Mago"], d:"Tú y hasta ocho criaturas voluntarias proyectáis vuestros cuerpos astrales al Plano Astral (los cuerpos quedan en animación suspendida). Si se corta el cordón de plata, ambos mueren; al salir del Astral a otro plano, el cuerpo viaja contigo. Termina si la forma o el cuerpo caen a 0 PG o con tu acción de magia."},
  {nombre:"Resurrección verdadera", v:9, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida"], d:"Revives con todos sus PG a una criatura muerta hace 200 años o menos (no de vejez), curando heridas, venenos, enfermedades mágicas y maldiciones y reponiendo miembros; un muerto viviente vuelve a su forma normal; puede crear un cuerpo nuevo si nombras a la criatura."},
  {nombre:"Retrovisión", v:9, esc:"Adivinación", t:"10 minutos", alc:"150 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago"], d:"[Trad. no oficial] Ves los sucesos ocurridos dentro del alcance durante los últimos 10 años, a un día por segundo, y puedes ralentizar, pausar, rebobinar o avanzar."},
  {nombre:"Terror abyecto", v:9, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Mago"], d:"Esfera de 9 m de radio: las criaturas que elijas hacen salvación de Sab, 10d10 psíquico y asustadas mientras dure (mitad sin miedo si superan). Al final de cada turno repiten: si fallan, 5d10 psíquico; si superan, termina."},
  {nombre:"Tormenta de la venganza", v:9, esc:"Conjuración", t:"Acción", alc:"1,5 km", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida"], d:"Nube de 90 m de radio: al aparecer, salvación de Con o 2d6 de trueno y ensordecidas. Turno 2: lluvia ácida, 4d6 de ácido. Turno 3: seis rayos a objetivos distintos, salvación de Des, 10d6 de relámpago (mitad si supera). Turno 4: granizo, 2d6 contundente. Turnos 5-10: 1d6 de frío; terreno difícil, muy oscuro y sin ataques con armas a distancia."},
  {nombre:"Tormenta de meteoritos", v:9, esc:"Evocación", t:"Acción", alc:"1,5 km", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Cuatro esferas de 12 m de radio (cada criatura afectada solo por una): salvación de Des, 20d6 de fuego y 20d6 contundente (mitad si supera); daña y prende objetos no llevados."},
  {nombre:"Visión de los Eones", v:9, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S", dur:"1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Una criatura que veas: salvación de Int o 10d12 psíquico y paralizada 1 minuto; al final de cada turno repite: si falla, +1 nivel de cansancio; si supera, termina. También termina si alguien a 1,5 m usa una acción para sacudirla."},
];

// Rasgos de clase por nivel — PHB 2024 ES; «Tabla —» = columnas oficiales cuando cambian (Artífice: Eberron: Forja del Artificiero;
// nombres del Caldero de Tasha ES cuando existen; * = sin traducción oficial)
const RASGOS_CLASE = {
  "Bárbaro": {
    1:  ["Defensa sin armadura", "Furia", "Maestría con armas", "Tabla — Furias: 2 | Daño por furia: +2 | Maestría con armas: 2"],
    2:  ["Ataque temerario", "Sentir el peligro"],
    3:  ["Conocimiento primigenio", "Subclase de bárbaro", "Tabla — Furias: 3 | Daño por furia: +2 | Maestría con armas: 2"],
    4:  ["Mejora de característica", "Tabla — Furias: 3 | Daño por furia: +2 | Maestría con armas: 3"],
    5:  ["Ataque adicional", "Movimiento rápido"],
    6:  ["Rasgo de subclase", "Tabla — Furias: 4 | Daño por furia: +2 | Maestría con armas: 3"],
    7:  ["Instinto salvaje", "Salto instintivo"],
    8:  ["Mejora de característica"],
    9:  ["Golpe brutal", "Tabla — Furias: 4 | Daño por furia: +3 | Maestría con armas: 3"],
    10: ["Rasgo de subclase", "Tabla — Furias: 4 | Daño por furia: +3 | Maestría con armas: 4"],
    11: ["Furia implacable"],
    12: ["Mejora de característica", "Tabla — Furias: 5 | Daño por furia: +3 | Maestría con armas: 4"],
    13: ["Golpe brutal mejorado"],
    14: ["Rasgo de subclase"],
    15: ["Furia persistente"],
    16: ["Mejora de característica", "Tabla — Furias: 5 | Daño por furia: +4 | Maestría con armas: 4"],
    17: ["Golpe brutal mejorado", "Tabla — Furias: 6 | Daño por furia: +4 | Maestría con armas: 4"],
    18: ["Poderío indómito"],
    19: ["Don épico"],
    20: ["Campeón primordial"],
  },
  "Bardo": {
    1:  ["Inspiración bárdica", "Lanzamiento de conjuros", "Tabla — Dado bárdico: d6 | Trucos: 2 | Conjuros preparados: 4 | Espacios 1.º 2"],
    2:  ["Aprendiz de mucho", "Pericia", "Tabla — Dado bárdico: d6 | Trucos: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    3:  ["Subclase de bardo", "Tabla — Dado bárdico: d6 | Trucos: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de característica", "Tabla — Dado bárdico: d6 | Trucos: 3 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Fuente de inspiración", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de subclase", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Contraencantamiento", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de característica", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Pericia", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Secretos mágicos", "Tabla — Dado bárdico: d10 | Trucos: 4 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Dado bárdico: d10 | Trucos: 4 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de característica"],
    13: ["Tabla — Dado bárdico: d10 | Trucos: 4 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Rasgo de subclase"],
    15: ["Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de característica"],
    17: ["Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Inspiración superior", "Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 20 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don épico", "Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Palabras de creación", "Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Brujo": {
    1:  ["Invocaciones sobrenaturales", "Magia del pacto", "Tabla — Invocaciones sobrenaturales: 1 | Trucos: 2 | Conjuros preparados: 2 | Espacios de conjuro: 1 | Nivel de los espacios: 1"],
    2:  ["Astucia mágica", "Tabla — Invocaciones sobrenaturales: 3 | Trucos: 2 | Conjuros preparados: 3 | Espacios de conjuro: 2 | Nivel de los espacios: 1"],
    3:  ["Subclase de brujo", "Tabla — Invocaciones sobrenaturales: 3 | Trucos: 2 | Conjuros preparados: 4 | Espacios de conjuro: 2 | Nivel de los espacios: 2"],
    4:  ["Mejora de característica", "Tabla — Invocaciones sobrenaturales: 3 | Trucos: 3 | Conjuros preparados: 5 | Espacios de conjuro: 2 | Nivel de los espacios: 2"],
    5:  ["Tabla — Invocaciones sobrenaturales: 5 | Trucos: 3 | Conjuros preparados: 6 | Espacios de conjuro: 2 | Nivel de los espacios: 3"],
    6:  ["Rasgo de subclase", "Tabla — Invocaciones sobrenaturales: 5 | Trucos: 3 | Conjuros preparados: 7 | Espacios de conjuro: 2 | Nivel de los espacios: 3"],
    7:  ["Tabla — Invocaciones sobrenaturales: 6 | Trucos: 3 | Conjuros preparados: 8 | Espacios de conjuro: 2 | Nivel de los espacios: 4"],
    8:  ["Mejora de característica", "Tabla — Invocaciones sobrenaturales: 6 | Trucos: 3 | Conjuros preparados: 9 | Espacios de conjuro: 2 | Nivel de los espacios: 4"],
    9:  ["Contactar patrón", "Tabla — Invocaciones sobrenaturales: 7 | Trucos: 3 | Conjuros preparados: 10 | Espacios de conjuro: 2 | Nivel de los espacios: 5"],
    10: ["Rasgo de subclase", "Tabla — Invocaciones sobrenaturales: 7 | Trucos: 4 | Conjuros preparados: 10 | Espacios de conjuro: 2 | Nivel de los espacios: 5"],
    11: ["Arcanum Místico (conjuro de nivel 6)", "Tabla — Invocaciones sobrenaturales: 7 | Trucos: 4 | Conjuros preparados: 11 | Espacios de conjuro: 3 | Nivel de los espacios: 5"],
    12: ["Mejora de característica", "Tabla — Invocaciones sobrenaturales: 8 | Trucos: 4 | Conjuros preparados: 11 | Espacios de conjuro: 3 | Nivel de los espacios: 5"],
    13: ["Arcanum Místico (conjuro de nivel 7)", "Tabla — Invocaciones sobrenaturales: 8 | Trucos: 4 | Conjuros preparados: 12 | Espacios de conjuro: 3 | Nivel de los espacios: 5"],
    14: ["Rasgo de subclase"],
    15: ["Arcanum Místico (conjuro de nivel 8)", "Tabla — Invocaciones sobrenaturales: 9 | Trucos: 4 | Conjuros preparados: 13 | Espacios de conjuro: 3 | Nivel de los espacios: 5"],
    16: ["Mejora de característica"],
    17: ["Arcanum Místico (conjuro de nivel 9)", "Tabla — Invocaciones sobrenaturales: 9 | Trucos: 4 | Conjuros preparados: 14 | Espacios de conjuro: 4 | Nivel de los espacios: 5"],
    18: ["Tabla — Invocaciones sobrenaturales: 10 | Trucos: 4 | Conjuros preparados: 14 | Espacios de conjuro: 4 | Nivel de los espacios: 5"],
    19: ["Don épico", "Tabla — Invocaciones sobrenaturales: 10 | Trucos: 4 | Conjuros preparados: 15 | Espacios de conjuro: 4 | Nivel de los espacios: 5"],
    20: ["Maestro sobrenatural"],
  },
  "Clérigo": {
    1:  ["Lanzamiento de conjuros", "Orden divina", "Tabla — Trucos: 3 | Conjuros preparados: 4 | Espacios 1.º 2"],
    2:  ["Canalizar divinidad", "Tabla — Canalizar divinidad: 2 | Trucos: 3 | Conjuros preparados: 5 | Espacios 1.º 3"],
    3:  ["Subclase de clérigo", "Tabla — Canalizar divinidad: 2 | Trucos: 3 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de característica", "Tabla — Canalizar divinidad: 2 | Trucos: 4 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Abrasar muertos vivientes", "Tabla — Canalizar divinidad: 2 | Trucos: 4 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de subclase", "Tabla — Canalizar divinidad: 3 | Trucos: 4 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Golpes benditos", "Tabla — Canalizar divinidad: 3 | Trucos: 4 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de característica", "Tabla — Canalizar divinidad: 3 | Trucos: 4 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Tabla — Canalizar divinidad: 3 | Trucos: 4 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Intercesión divina", "Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de característica"],
    13: ["Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Golpes benditos mejorados"],
    15: ["Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de característica"],
    17: ["Rasgo de subclase", "Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Tabla — Canalizar divinidad: 4 | Trucos: 5 | Conjuros preparados: 20 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don épico", "Tabla — Canalizar divinidad: 4 | Trucos: 5 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Intercesión divina mayor", "Tabla — Canalizar divinidad: 4 | Trucos: 5 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Druida": {
    1:  ["Druídico", "Lanzamiento de conjuros", "Orden primigenia", "Tabla — Trucos: 2 | Conjuros preparados: 4 | Espacios 1.º 2"],
    2:  ["Compañero salvaje", "Forma salvaje", "Tabla — Forma salvaje: 2 | Trucos: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    3:  ["Subclase de druida", "Tabla — Forma salvaje: 2 | Trucos: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de característica", "Tabla — Forma salvaje: 2 | Trucos: 3 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Resurgimiento salvaje", "Tabla — Forma salvaje: 2 | Trucos: 3 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de subclase", "Tabla — Forma salvaje: 3 | Trucos: 3 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Furia elemental", "Tabla — Forma salvaje: 3 | Trucos: 3 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de característica", "Tabla — Forma salvaje: 3 | Trucos: 3 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Tabla — Forma salvaje: 3 | Trucos: 3 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Rasgo de subclase", "Tabla — Forma salvaje: 3 | Trucos: 4 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Forma salvaje: 3 | Trucos: 4 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de característica"],
    13: ["Tabla — Forma salvaje: 3 | Trucos: 4 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Rasgo de subclase"],
    15: ["Furia elemental mejorada", "Tabla — Forma salvaje: 3 | Trucos: 4 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de característica"],
    17: ["Tabla — Forma salvaje: 4 | Trucos: 4 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Conjurar como bestia", "Tabla — Forma salvaje: 4 | Trucos: 4 | Conjuros preparados: 20 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don épico", "Tabla — Forma salvaje: 4 | Trucos: 4 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Archidruida", "Tabla — Forma salvaje: 4 | Trucos: 4 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Explorador": {
    1:  ["Lanzamiento de conjuros", "Enemigo predilecto", "Maestría con armas", "Tabla — Enemigo predilecto: 2 | Conjuros preparados: 2 | Espacios 1.º 2"],
    2:  ["Estilo de combate", "Explorador hábil", "Tabla — Enemigo predilecto: 2 | Conjuros preparados: 3 | Espacios 1.º 2"],
    3:  ["Subclase de explorador", "Tabla — Enemigo predilecto: 2 | Conjuros preparados: 4 | Espacios 1.º 3"],
    4:  ["Mejora de característica", "Tabla — Enemigo predilecto: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    5:  ["Ataque adicional", "Tabla — Enemigo predilecto: 3 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    6:  ["Errante"],
    7:  ["Rasgo de subclase", "Tabla — Enemigo predilecto: 3 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    8:  ["Mejora de característica"],
    9:  ["Pericia", "Tabla — Enemigo predilecto: 4 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    10: ["Infatigable"],
    11: ["Rasgo de subclase", "Tabla — Enemigo predilecto: 4 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    12: ["Mejora de característica"],
    13: ["Cazador persistente", "Tabla — Enemigo predilecto: 5 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    14: ["Velo de la naturaleza"],
    15: ["Rasgo de subclase", "Tabla — Enemigo predilecto: 5 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    16: ["Mejora de característica"],
    17: ["Cazador preciso", "Tabla — Enemigo predilecto: 6 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    18: ["Sentidos salvajes"],
    19: ["Don épico", "Tabla — Enemigo predilecto: 6 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    20: ["Azote de enemigos"],
  },
  "Guerrero": {
    1:  ["Estilo de combate", "Maestría con armas", "Tomar aliento", "Tabla — Tomar aliento: 2 | Maestría con armas: 3"],
    2:  ["Acción Súbita (un uso)", "Mente táctica"],
    3:  ["Subclase de guerrero"],
    4:  ["Mejora de característica", "Tabla — Tomar aliento: 3 | Maestría con armas: 4"],
    5:  ["Ataque adicional", "Desplazamiento táctico"],
    6:  ["Mejora de característica"],
    7:  ["Rasgo de subclase"],
    8:  ["Mejora de característica"],
    9:  ["Indómito (un uso)", "Maestro táctico"],
    10: ["Rasgo de subclase", "Tabla — Tomar aliento: 4 | Maestría con armas: 5"],
    11: ["Dos ataques adicionales"],
    12: ["Mejora de característica"],
    13: ["Indómito (dos usos)", "Ataques estudiados"],
    14: ["Mejora de característica"],
    15: ["Rasgo de subclase"],
    16: ["Mejora de característica", "Tabla — Tomar aliento: 4 | Maestría con armas: 6"],
    17: ["Acción Súbita (dos usos)", "Indómito (tres usos)"],
    18: ["Rasgo de subclase"],
    19: ["Don épico"],
    20: ["Tres ataques adicionales"],
  },
  "Hechicero": {
    1:  ["Lanzamiento de conjuros", "Hechicería innata", "Tabla — Trucos: 4 | Conjuros preparados: 2 | Espacios 1.º 2"],
    2:  ["Fuente de magia", "Metamagia", "Tabla — Puntos de hechicería: 2 | Trucos: 4 | Conjuros preparados: 4 | Espacios 1.º 3"],
    3:  ["Subclase de hechicero", "Tabla — Puntos de hechicería: 3 | Trucos: 4 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de característica", "Tabla — Puntos de hechicería: 4 | Trucos: 5 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Recuperación mágica", "Tabla — Puntos de hechicería: 5 | Trucos: 5 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de subclase", "Tabla — Puntos de hechicería: 6 | Trucos: 5 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Encarnación mágica", "Tabla — Puntos de hechicería: 7 | Trucos: 5 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de característica", "Tabla — Puntos de hechicería: 8 | Trucos: 5 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Tabla — Puntos de hechicería: 9 | Trucos: 5 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Metamagia", "Tabla — Puntos de hechicería: 10 | Trucos: 6 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Puntos de hechicería: 11 | Trucos: 6 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de característica", "Tabla — Puntos de hechicería: 12 | Trucos: 6 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    13: ["Tabla — Puntos de hechicería: 13 | Trucos: 6 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Rasgo de subclase", "Tabla — Puntos de hechicería: 14 | Trucos: 6 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    15: ["Tabla — Puntos de hechicería: 15 | Trucos: 6 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de característica", "Tabla — Puntos de hechicería: 16 | Trucos: 6 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    17: ["Metamagia", "Tabla — Puntos de hechicería: 17 | Trucos: 6 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Rasgo de subclase", "Tabla — Puntos de hechicería: 18 | Trucos: 6 | Conjuros preparados: 20 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don épico", "Tabla — Puntos de hechicería: 19 | Trucos: 6 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Apoteosis arcana", "Tabla — Puntos de hechicería: 20 | Trucos: 6 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Mago": {
    1:  ["Lanzamiento de conjuros", "Adepto en rituales", "Recuperación arcana", "Tabla — Trucos: 3 | Conjuros preparados: 4 | Espacios 1.º 2"],
    2:  ["Académico", "Tabla — Trucos: 3 | Conjuros preparados: 5 | Espacios 1.º 3"],
    3:  ["Subclase de mago", "Tabla — Trucos: 3 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de característica", "Tabla — Trucos: 4 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Memorizar conjuro", "Tabla — Trucos: 4 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de subclase", "Tabla — Trucos: 4 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Tabla — Trucos: 4 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de característica", "Tabla — Trucos: 4 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Tabla — Trucos: 4 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Rasgo de subclase", "Tabla — Trucos: 5 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Trucos: 5 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de característica"],
    13: ["Tabla — Trucos: 5 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Rasgo de subclase", "Tabla — Trucos: 5 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    15: ["Tabla — Trucos: 5 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de característica", "Tabla — Trucos: 5 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    17: ["Tabla — Trucos: 5 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Maestría sobre conjuros", "Tabla — Trucos: 5 | Conjuros preparados: 23 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don épico", "Tabla — Trucos: 5 | Conjuros preparados: 24 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Conjuros característicos", "Tabla — Trucos: 5 | Conjuros preparados: 25 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Monje": {
    1:  ["Artes marciales", "Defensa sin armadura", "Tabla — Artes marciales: 1d6"],
    2:  ["Concentración de monje", "Metabolismo asombroso", "Movimiento sin armadura", "Tabla — Artes marciales: 1d6 | Puntos de concentración: 2 | Movimiento sin armadura: +3 m"],
    3:  ["Desviar ataques", "Subclase de Monje", "Tabla — Artes marciales: 1d6 | Puntos de concentración: 3 | Movimiento sin armadura: +3 m"],
    4:  ["Caída Lenta", "Mejora de característica", "Tabla — Artes marciales: 1d6 | Puntos de concentración: 4 | Movimiento sin armadura: +3 m"],
    5:  ["Ataque adicional", "Golpe aturdidor", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 5 | Movimiento sin armadura: +3 m"],
    6:  ["Golpes potenciados", "Rasgo de subclase", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 6 | Movimiento sin armadura: +4,5 m"],
    7:  ["Evasión", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 7 | Movimiento sin armadura: +4,5 m"],
    8:  ["Mejora de característica", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 8 | Movimiento sin armadura: +4,5 m"],
    9:  ["Movimiento acrobático", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 9 | Movimiento sin armadura: +4,5 m"],
    10: ["Autorrestablecimiento", "Concentración agudizada", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 10 | Movimiento sin armadura: +6 m"],
    11: ["Rasgo de subclase", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 11 | Movimiento sin armadura: +6 m"],
    12: ["Mejora de característica", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 12 | Movimiento sin armadura: +6 m"],
    13: ["Desviar energía", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 13 | Movimiento sin armadura: +6 m"],
    14: ["Superviviente disciplinado", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 14 | Movimiento sin armadura: +7,5 m"],
    15: ["Concentración perfecta", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 15 | Movimiento sin armadura: +7,5 m"],
    16: ["Mejora de característica", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 16 | Movimiento sin armadura: +7,5 m"],
    17: ["Rasgo de subclase", "Tabla — Artes marciales: 1d12 | Puntos de concentración: 17 | Movimiento sin armadura: +7,5 m"],
    18: ["Defensa superior", "Tabla — Artes marciales: 1d12 | Puntos de concentración: 18 | Movimiento sin armadura: +9 m"],
    19: ["Don épico", "Tabla — Artes marciales: 1d12 | Puntos de concentración: 19 | Movimiento sin armadura: +9 m"],
    20: ["Cuerpo y mente", "Tabla — Artes marciales: 1d12 | Puntos de concentración: 20 | Movimiento sin armadura: +9 m"],
  },
  "Paladín": {
    1:  ["Imponer las manos", "Lanzamiento de conjuros", "Maestría con armas", "Tabla — Conjuros preparados: 2 | Espacios 1.º 2"],
    2:  ["Castigo de paladín", "Estilo de combate", "Tabla — Conjuros preparados: 3 | Espacios 1.º 2"],
    3:  ["Canalizar divinidad", "Subclase de Paladín", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 4 | Espacios 1.º 3"],
    4:  ["Mejora de característica", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    5:  ["Ataque adicional", "Corcel Fiel", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    6:  ["Aura de protección"],
    7:  ["Rasgo de subclase", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    8:  ["Mejora de característica"],
    9:  ["Abjurar de los enemigos", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    10: ["Aura de coraje"],
    11: ["Golpes radiantes", "Tabla — Canalizar divinidad: 3 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    12: ["Mejora de característica"],
    13: ["Tabla — Canalizar divinidad: 3 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    14: ["Toque reparador"],
    15: ["Rasgo de subclase", "Tabla — Canalizar divinidad: 3 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    16: ["Mejora de característica"],
    17: ["Tabla — Canalizar divinidad: 3 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    18: ["Expansión de aura"],
    19: ["Don épico", "Tabla — Canalizar divinidad: 3 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    20: ["Rasgo de subclase"],
  },
  "Pícaro": {
    1:  ["Ataque furtivo", "Jerga de ladrones", "Maestría con armas", "Pericia", "Tabla — Ataque furtivo: 1d6"],
    2:  ["Acción astuta"],
    3:  ["Puntería certera", "Subclase de Pícaro", "Tabla — Ataque furtivo: 2d6"],
    4:  ["Mejora de característica"],
    5:  ["Esquiva asombrosa", "Golpe astuto", "Tabla — Ataque furtivo: 3d6"],
    6:  ["Pericia"],
    7:  ["Evasión", "Talentos fiables", "Tabla — Ataque furtivo: 4d6"],
    8:  ["Mejora de característica"],
    9:  ["Rasgo de subclase", "Tabla — Ataque furtivo: 5d6"],
    10: ["Mejora de característica"],
    11: ["Golpe astuto mejorado", "Tabla — Ataque furtivo: 6d6"],
    12: ["Mejora de característica"],
    13: ["Rasgo de subclase", "Tabla — Ataque furtivo: 7d6"],
    14: ["Golpes taimados"],
    15: ["Mente escurridiza", "Tabla — Ataque furtivo: 8d6"],
    16: ["Mejora de característica"],
    17: ["Rasgo de subclase", "Tabla — Ataque furtivo: 9d6"],
    18: ["Elusivo"],
    19: ["Don épico", "Tabla — Ataque furtivo: 10d6"],
    20: ["Golpe de suerte"],
  },
  "Artífice": {
    1:  ["Lanzamiento de conjuros", "Magia de Manitas*", "Tabla — Trucos: 2 | Conjuros preparados: 2 | Espacios 1.º 2"],
    2:  ["Replicar Objeto Mágico*", "Tabla — Planos conocidos*: 4 | Objetos mágicos*: 2 | Trucos: 2 | Conjuros preparados: 3 | Espacios 1.º 2"],
    3:  ["Subclase de Artífice", "Tabla — Planos conocidos*: 4 | Objetos mágicos*: 2 | Trucos: 2 | Conjuros preparados: 4 | Espacios 1.º 3"],
    4:  ["Mejora de característica", "Tabla — Planos conocidos*: 4 | Objetos mágicos*: 2 | Trucos: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    5:  ["Rasgo de subclase", "Tabla — Planos conocidos*: 4 | Objetos mágicos*: 2 | Trucos: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    6:  ["Manitas de Objetos Mágicos*", "Tabla — Planos conocidos*: 5 | Objetos mágicos*: 3 | Trucos: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    7:  ["Destello de Genio", "Tabla — Planos conocidos*: 5 | Objetos mágicos*: 3 | Trucos: 2 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    8:  ["Mejora de característica"],
    9:  ["Rasgo de subclase", "Tabla — Planos conocidos*: 5 | Objetos mágicos*: 3 | Trucos: 2 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    10: ["Versado en Objetos Mágicos", "Tabla — Planos conocidos*: 6 | Objetos mágicos*: 4 | Trucos: 3 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    11: ["Objeto Guardaconjuros", "Tabla — Planos conocidos*: 6 | Objetos mágicos*: 4 | Trucos: 3 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    12: ["Mejora de característica"],
    13: ["Tabla — Planos conocidos*: 6 | Objetos mágicos*: 4 | Trucos: 3 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    14: ["Artificio Avanzado*", "Tabla — Planos conocidos*: 7 | Objetos mágicos*: 5 | Trucos: 4 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    15: ["Rasgo de subclase", "Tabla — Planos conocidos*: 7 | Objetos mágicos*: 5 | Trucos: 4 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    16: ["Mejora de característica"],
    17: ["Tabla — Planos conocidos*: 7 | Objetos mágicos*: 5 | Trucos: 4 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    18: ["Maestro de los Objetos Mágicos", "Tabla — Planos conocidos*: 8 | Objetos mágicos*: 6 | Trucos: 4 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    19: ["Don épico", "Tabla — Planos conocidos*: 8 | Objetos mágicos*: 6 | Trucos: 4 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    20: ["Alma de Artífice"],
  },
};

// Rasgos de subclase por nivel — PHB 2024 ES, Héroes de Faerûn ES, Forja del Artificiero y Arcana Unleashed
// (las claves coinciden con los nombres de SUBCLASES; * = sin traducción oficial)
const RASGOS_SUBCLASE = {
  "✦ Senda del Árbol del Mundo": {
    3:  ["Vitalidad del Árbol"],
    6:  ["Ramas del Árbol"],
    10: ["Raíces Apaleadoras"],
    14: ["Viajar por el Árbol"],
  },
  "✦ Senda del Berserker": {
    3:  ["Frenesí"],
    6:  ["Furia Irracional"],
    10: ["Represalia"],
    14: ["Presencia Intimidante"],
  },
  "✦ Senda del Corazón Salvaje": {
    3:  ["Furia de Lo Salvaje", "Portavoz de los Animales"],
    6:  ["Aspecto de Lo Salvaje"],
    10: ["Hablante de la Naturaleza"],
    14: ["Poder de Lo Salvaje"],
  },
  "✦ Senda del Fanático": {
    3:  ["Furia Divina", "Guerrero de los Dioses"],
    6:  ["Foco Fanático"],
    10: ["Presencia Ferviente"],
    14: ["Furia de los Dioses"],
  },
  "✦ Colegio de la Danza": {
    3:  ["Juego de Pies Deslumbrante"],
    6:  ["Juego de Pies Conjunto", "Movimiento Inspirador"],
    14: ["Evasión Dirigida"],
  },
  "✦ Colegio del Conocimiento": {
    3:  ["Competencias Adicionales", "Palabras Cortantes"],
    6:  ["Descubrimientos Mágicos"],
    14: ["Habilidad sin Parangón"],
  },
  "✦ Colegio del Glamour": {
    3:  ["Magia Cautivadora", "Manto de Inspiración"],
    6:  ["Manto de Majestad"],
    14: ["Majestad Inquebrantable"],
  },
  "✦ Colegio del Valor": {
    3:  ["Entrenamiento Marcial", "Inspiración en Combate"],
    6:  ["Ataque adicional"],
    14: ["Magia de Batalla"],
  },
  "✦ Patrón Celestial": {
    3:  ["Conjuros del Celestial", "Luz Sanadora"],
    6:  ["Alma Radiante"],
    10: ["Resiliencia Celestial"],
    14: ["Venganza Ardiente"],
  },
  "✦ Patrón Feérico": {
    3:  ["Conjuros del Señor Feérico", "Pasos Feéricos"],
    6:  ["Escape Brumoso"],
    10: ["Defensas Seductoras"],
    14: ["Magia Embrujadora"],
  },
  "✦ Patrón Infernal": {
    3:  ["Bendición del Oscuro", "Conjuros del infernal"],
    6:  ["La Suerte del Oscuro"],
    10: ["Resistencia Infernal"],
    14: ["Arrastrar por el Infierno"],
  },
  "✦ Patrón Primigenio": {
    3:  ["Conjuros del Primigenio", "Conjuros Psíquicos", "Mente Iluminada"],
    6:  ["Combatiente Clarividente"],
    10: ["Escudo Mental", "Maleficio Sobrenatural"],
    14: ["Crear Siervo"],
  },
  "✦ Dominio de la Guerra": {
    3:  ["Conjuros del Dominio de la Guerra", "Golpe Guiado", "Sacerdote Guerrero"],
    6:  ["Bendición del Dios de la Guerra"],
    17: ["Avatar de la Batalla"],
  },
  "✦ Dominio de la Luz": {
    3:  ["Conjuros del Dominio de la Luz", "Fulgor Protector", "Resplandor del Amanecer"],
    6:  ["Fulgor Protector Mejorado"],
    17: ["Halo de Luz"],
  },
  "✦ Dominio de la Vida": {
    3:  ["Conjuros del Dominio de la Vida", "Discípulo de la Vida", "Preservar Vida"],
    6:  ["Sanador Bendito"],
    17: ["Sanación Suprema"],
  },
  "✦ Dominio del Engaño": {
    3:  ["Bendición del Embaucador", "Conjuros del Dominio del Engaño", "Invocar Duplicidad"],
    6:  ["Transposición del Embaucador"],
    17: ["Duplicidad Mejorada"],
  },
  "✦ Círculo de la Luna": {
    3:  ["Conjuros del Círculo de la Luna", "Formas del Círculo"],
    6:  ["Formas del Círculo Mejoradas"],
    10: ["Paso de la Luz Lunar"],
    14: ["Forma Lunar"],
  },
  "✦ Círculo de la Tierra": {
    3:  ["Ayuda de la Tierra", "Conjuros del Círculo de la Tierra"],
    6:  ["Recuperación Natural"],
    10: ["Protección de la naturaleza"],
    14: ["Santuario de la Naturaleza"],
  },
  "✦ Círculo de las Estrellas": {
    3:  ["Forma Estelar", "Mapa Estelar"],
    6:  ["Presagio Cósmico"],
    10: ["Constelaciones Centelleantes"],
    14: ["Colmado de Luz Estelar"],
  },
  "✦ Círculo del Mar": {
    3:  ["Conjuros del Círculo del Mar", "Ira de los Mares"],
    6:  ["Afinidad Acuática"],
    10: ["Nacido de la Tempestad"],
    14: ["Obsequio Oceánico"],
  },
  "✦ Acechador en la Penumbra": {
    3:  ["Conjuros de Acechador en la Penumbra", "Emboscador Pavoroso", "Visión en la Umbra"],
    7:  ["Mente de Hierro"],
    11: ["Oleada del Acechador"],
    15: ["Esquiva de las Sombras"],
  },
  "✦ Cazador": {
    3:  ["El Cazador y la Presa", "Sabiduría del Cazador"],
    7:  ["Tácticas Defensivas"],
    11: ["El Cazador Experto y la Presa"],
    15: ["Defensa de Cazador Experto"],
  },
  "✦ Errante Feérico": {
    3:  ["Conjuros de Errante Feérico", "Glamur Sobrenatural", "Golpes Pavorosos"],
    7:  ["Giro Seductor"],
    11: ["Refuerzos Feéricos"],
    15: ["Errante Brumoso"],
  },
  "✦ Señor de las Bestias": {
    3:  ["Compañero Primigenio"],
    7:  ["Entrenamiento Excepcional"],
    11: ["Furia Bestial"],
    15: ["Compartir Conjuros"],
  },
  "✦ Caballero Arcano": {
    3:  ["Lanzamiento de conjuros", "Vínculo de Guerra"],
    7:  ["Magia de Guerra"],
    10: ["Golpe Sobrenatural"],
    15: ["Carga Arcana"],
    18: ["Magia de Guerra Mejorada"],
  },
  "✦ Campeón": {
    3:  ["Atleta Sobresaliente", "Crítico Mejorado"],
    7:  ["Estilo de combate Adicional"],
    10: ["Guerrero Heroico"],
    15: ["Crítico Superior"],
    18: ["Superviviente"],
  },
  "✦ Guerrero Psiónico": {
    3:  ["Poder Psiónico"],
    7:  ["Adepto Telequinético"],
    10: ["Mente Robusta"],
    15: ["Bastión de Fuerza"],
    18: ["Maestro Telequinético"],
  },
  "✦ Maestro del Combate": {
    3:  ["Estudioso de la Guerra", "Supremacía en Combate"],
    7:  ["Conoce a Tu Enemigo"],
    10: ["Supremacía en Combate Mejorada"],
    15: ["Incansable"],
    18: ["Supremacía en Combate Definitiva"],
  },
  "✦ Hechicería Aberrante": {
    3:  ["Conjuros Psiónicos", "Habla Telepática"],
    6:  ["Defensas Psíquicas", "Hechicería Psiónica"],
    14: ["Revelación en Carne"],
    18: ["Implosión Deformadora"],
  },
  "✦ Hechicería de Magia Salvaje": {
    3:  ["Mareas del Caos", "Sobrecarga de Magia Salvaje"],
    6:  ["Doblegar la Suerte"],
    14: ["Caos Controlado"],
    18: ["Sobrecarga Domada"],
  },
  "✦ Hechicería Dracónica": {
    3:  ["Conjuros Dracónicos", "Resistencia Dracónica"],
    6:  ["Afinidad Elemental"],
    14: ["Alas de Dragón"],
    18: ["Compañero Dragón"],
  },
  "✦ Hechicería Mecánica": {
    3:  ["Conjuros Mecánicos", "Restablecer Equilibrio"],
    6:  ["Bastión de la Ley"],
    14: ["Trance de Orden"],
    18: ["Cabalgata Mecánica"],
  },
  "✦ Abjurador": {
    3:  ["Experto en Abjuración", "Salvaguarda Arcana"],
    6:  ["Salvaguarda Proyectada"],
    10: ["Rompeconjuros"],
    14: ["Resistencia a Conjuros"],
  },
  "✦ Adivino": {
    3:  ["Experto en Adivinación", "Presagio"],
    6:  ["Adivino Avezado"],
    10: ["El Tercer Ojo"],
    14: ["Presagio Mayor"],
  },
  "✦ Evocador": {
    3:  ["Experto en Evocación", "Truco Potente"],
    6:  ["Esculpir Conjuros"],
    10: ["Evocación Potenciada"],
    14: ["Sobrecanalizar"],
  },
  "✦ Ilusionista": {
    3:  ["Experto en Ilusionismo", "Ilusiones Mejoradas"],
    6:  ["Criaturas Fantasmales"],
    10: ["Yo Ilusorio"],
    14: ["Realidad Ilusoria"],
  },
  "✦ Guerrero de la Mano Abierta": {
    3:  ["Técnica de la Mano Abierta"],
    6:  ["Plenitud de Cuerpo"],
    11: ["Paso Veloz"],
    17: ["Palma Estremecedora"],
  },
  "✦ Guerrero de la Misericordia": {
    3:  ["Instrumentos de Misericordia", "Mano de Aflicción", "Mano de Curación"],
    6:  ["Toque de Galeno"],
    11: ["Ráfaga de Curación y Aflicción"],
    17: ["Mano de Misericordia Suprema"],
  },
  "✦ Guerrero de la Sombra": {
    3:  ["Artes Sombrías"],
    6:  ["Paso Entre Sombras"],
    11: ["Paso Entre Sombras Mejorado"],
    17: ["Capa de Sombras"],
  },
  "✦ Guerrero de los Elementos": {
    3:  ["Armonía con los Elementos", "Manipular los Elementos"],
    6:  ["Explosión Elemental"],
    11: ["Paso de los Elementos"],
    17: ["Paradigma Elemental"],
  },
  "✦ Juramento de Entrega": {
    3:  ["Arma Sagrada", "Conjuros del Juramento de Entrega"],
    7:  ["Aura de Entrega"],
    15: ["Castigo Protector"],
    20: ["Halo Sagrado"],
  },
  "✦ Juramento de Gloria": {
    3:  ["Atleta sin Parangón", "Castigo Inspirador", "Conjuros del Juramento de Gloria"],
    7:  ["Aura de Celeridad"],
    15: ["Defensa Gloriosa"],
    20: ["Leyenda Viviente"],
  },
  "✦ Juramento de los Antiguos": {
    3:  ["Conjuros del Juramento de los Antiguos", "Ira de la Naturaleza"],
    7:  ["Aura de Salvaguarda"],
    15: ["Centinela Imperecedero"],
    20: ["Campeón Ancestral"],
  },
  "✦ Juramento de Venganza": {
    3:  ["Conjuros del Juramento de Venganza", "Voto de Enemistad"],
    7:  ["Vengador Implacable"],
    15: ["Espíritu Vengativo"],
    20: ["Ángel Vengador"],
  },
  "✦ Asesino": {
    3:  ["Asesinar", "Herramientas de Asesino"],
    9:  ["Pericia en Infiltrarse"],
    13: ["Envenenar Armas"],
    17: ["Golpe Mortal"],
  },
  "✦ Embaucador Arcano": {
    3:  ["Lanzamiento de conjuros", "Destreza con Mano de Mago"],
    9:  ["Emboscada Mágica"],
    13: ["Embaucador Versátil"],
    17: ["Ladrón de Conjuros"],
  },
  "✦ Ladrón": {
    3:  ["Balconero", "Manos Rápidas"],
    9:  ["Sigilo Supremo"],
    13: ["Usar Objetos Mágicos"],
    17: ["Reflejos de Ladrón"],
  },
  "✦ Rebanaalmas": {
    3:  ["Cuchillas Psíquicas", "Poder Psiónico"],
    9:  ["Cuchillas del Alma"],
    13: ["Velo Psíquico"],
    17: ["Desgarro Mental"],
  },
  "Colegio de la Luna": {
    3:  ["Conocimientos Primigenios", "Inspiración Lunar"],
    6:  ["Bendición de la Luz Lunar"],
    14: ["Esplendor del Ocaso"],
  },
  "Dominio del Conocimiento": {
    3:  ["Bendiciones del Conocimiento", "Conjuros del Dominio del Conocimiento", "Magia Mental"],
    6:  ["Mente Ilimitada"],
    17: ["Precognición Divina"],
  },
  "Caminante Invernal": {
    3:  ["Conjuros de caminante invernal", "Escarcha del Cazador", "Explorador Gélido"],
    7:  ["Alma Fortalecedora"],
    11: ["Represalia Escalofriante"],
    15: ["Espectro Congelado"],
  },
  "Abanderado": {
    3:  ["Caballero Emisario", "Recuperación Grupal"],
    7:  ["Tácticas de Equipo"],
    10: ["Arenga Súbita"],
    15: ["Resistencia Compartida"],
    18: ["Comandante Inspirador"],
  },
  "Hechicería del Fuego Mágico": {
    3:  ["Conjuros del fuego mágico", "Ráfaga de Fuego Mágico"],
    6:  ["Absorber Conjuros"],
    14: ["Fuego Mágico Perfeccionado"],
    18: ["Corona de Fuego Mágico"],
  },
  "Hojacantante": {
    3:  ["Canción de la Hoja", "Entrenarse en la Guerra y la Canción"],
    6:  ["Ataque adicional"],
    10: ["Canción de Defensa"],
    14: ["Canción de la Victoria"],
  },
  "Juramento de los genios nobles": {
    3:  ["Castigo Elemental", "Conjuros de Genio", "Esplendor del Genio"],
    7:  ["Aura de Escudo Elemental"],
    15: ["Represalia Elemental"],
    20: ["Vástago Noble"],
  },
  "Vástago de los Tres": {
    3:  ["Lealtad Aterradora", "Sed de Sangre"],
    9:  ["Golpe Terrorífico"],
    13: ["Aura de Maldad"],
    17: ["Encarnación del Terror"],
  },
  "Alquimista": {
    3:  ["Competencia con herramientas", "Conjuros de Alquimista", "Elixir Experimental"],
    5:  ["Experto en Alquimia"],
    9:  ["Reactivos Restablecedores"],
    15: ["Dominio de la Química"],
  },
  "Armero": {
    3:  ["Competencia con herramientas", "Conjuros de Armero", "Armadura Arcana", "Modelos de Armadura"],
    5:  ["Ataque adicional"],
    9:  ["Armero Mejorado*"],
    15: ["Armadura Perfeccionada"],
  },
  "Artillero": {
    3:  ["Competencia con herramientas", "Conjuros de Artillero", "Cañón Sobrenatural"],
    5:  ["Arma de Fuego Arcana"],
    9:  ["Cañón Explosivo"],
    15: ["Posición Fortificada"],
  },
  "Herrero de Batalla": {
    3:  ["Competencia con herramientas", "Conjuros de Herrero de Batalla", "Listo para el Combate", "Defensor de Acero"],
    5:  ["Ataque adicional"],
    9:  ["Descarga Arcana"],
    15: ["Defensor Mejorado"],
  },
  "Cartógrafo": {
    3:  ["Competencia con herramientas", "Conjuros de Cartógrafo*", "Atlas del Aventurero*", "Magia Cartográfica*"],
    5:  ["Precisión Guiada*"],
    9:  ["Movimiento Ingenioso*"],
    15: ["Atlas Superior*"],
  },
  "Dominio Arcano": {
    3:  ["Conjuros del Dominio Arcano*", "Modificar Magia*", "Estudiante de lo Arcano*"],
    6:  ["Recuperación Disipadora*"],
    17: ["Maestría Mágica*"],
  },
  "Arquero Arcano": {
    3:  ["Saber del Arquero Arcano*", "Disparo Arcano*"],
    7:  ["Disparo Curvo*", "Munición Mágica*"],
    10: ["Disparo Siempre Listo*"],
    15: ["Teletransporte Indómito*"],
    18: ["Disparos Magistrales*"],
  },
  "Guerrero de las Artes Místicas": {
    3:  ["Lanzamiento de conjuros"],
    6:  ["Estilo de combate Místico*", "Enfoque Místico*"],
    11: ["Golpe Concentrado*"],
    17: ["Estilo de combate Místico Mejorado*"],
  },
  "Patrón Vestigio": {
    3:  ["Compañero Vestigio*", "Conjuros de Vestigio*"],
    6:  ["Poder del Vestigio*"],
    10: ["Recuperación del Vestigio*"],
    14: ["Apariencia de Vida*"],
  },
  "Conjurador": {
    3:  ["Transposición Benigna*", "Experto en Conjuración*"],
    6:  ["Transposición Lejana*", "Invocaciones Duraderas*"],
    10: ["Conjuración Concentrada*"],
    14: ["Invocaciones Fragmentadas*"],
  },
  "Encantador": {
    3:  ["Conversador Encantador*", "Experto en Encantamiento*", "Presencia Hipnótica*"],
    6:  ["Encantamiento Dividido*"],
    10: ["Hechizo Instintivo*"],
    14: ["Alterar Recuerdos*"],
  },
  "Nigromante": {
    3:  ["Experto en Nigromancia*", "Libro de Conjuros Nigromántico*"],
    6:  ["Poder de la Tumba*", "Siervos Muertos Vivientes*"],
    10: ["Cosechar Muertos Vivientes*"],
    14: ["Señor de la Muerte*"],
  },
  "Transmutador": {
    3:  ["Experto en Transmutación*", "Piedra del Transmutador*", "Alteración Prodigiosa*"],
    6:  ["Transmutación Potenciada*"],
    10: ["Piedra Potente*", "Cambiaformas*"],
    14: ["Maestro Transmutador*"],
  },
  "Reanimador": {
    3: ["Conjuros del reanimador", "Habilidades del reanimador", "Compañero reanimado"],
    5: ["Modificaciones extrañas"],
    9: ["Reanimación mejorada", "Modificaciones macabras"],
    15: ["Reanimación refinada"],
  },
  "Colegio de los Espíritus": {
    3: ["Canalizador", "Espíritus del más allá"],
    6: ["Canalización potenciada"],
    14: ["Conexión mística"],
  },
  "Dominio de la Tumba": {
    3: ["Conjuros del Dominio de la Tumba", "Círculo de mortalidad", "Camino a la tumba"],
    6: ["Centinela a las puertas de la muerte"],
    17: ["Segador divino"],
  },
  "Guardián Hueco": {
    3: ["Conjuros del Guardián Hueco", "Cólera de lo salvaje"],
    7: ["Poder famélico"],
    11: ["Podredumbre y violencia"],
    15: ["Poder ancestral"],
  },
  "Fantasma": {
    3: ["Lamentos de la tumba", "Susurros de los muertos"],
    9: ["Fichas de los difuntos", "Voz de la muerte"],
    13: ["Paseo fantasmal"],
    17: ["Amigo de la muerte"],
  },
  "Hechicería de las Sombras": {
    3: ["Conjuros de las sombras", "Poder de la sombra"],
    6: ["Bestias de mal agüero"],
    14: ["Paso de sombra"],
    18: ["Forma umbral"],
  },
  "Patrón No Muerto": {
    3: ["Forma de pavor", "Conjuros no muertos"],
    6: ["Tocado por la tumba"],
    10: ["Cáscara necrótica"],
    14: ["Pavor superior"],
  },
};

// ── Descripciones desarrolladas de rasgos (para la página de textos del PDF) ──
// Resúmenes mecánicos propios. Los de clases, subclases ✦ del SRD y especies del SRD se basan en el SRD 5.2.1 ES (CC BY 4.0, Wizards of the Coast).
const DESC_RASGOS = {"clase":{"Bárbaro":{"defensa sin armadura":"Mientras no lleves armadura alguna, tu clase de armadura base será igual a 10 más tus modificadores por Destreza y Constitución. Obtienes este beneficio aunque lleves un escudo.","furia":"Acción adicional, sin armadura pesada. Usos según la tabla (recuperas 1 con descanso corto y todos con largo). Mientras dure: resistencia a daño contundente, cortante y perforante; +daño por furia (tabla) en ataques que usen Fuerza; ventaja en pruebas y salvaciones de Fuerza; no puedes concentrarte ni lanzar conjuros. Dura hasta el final de tu siguiente turno y se prolonga otro turno si atacas a un enemigo, le obligas a una salvación o usas una acción adicional; máximo 10 minutos. Termina si te pones armadura pesada o quedas incapacitado.","maestría con armas":"Usas la propiedad de maestría de dos tipos de armas cuerpo a cuerpo sencillas o marciales (más según la tabla). Tras un descanso largo puedes cambiar una elección.","ataque temerario":"Al hacer tu primer ataque del turno puedes atacar temerariamente: ventaja en tus ataques con Fuerza hasta el inicio de tu siguiente turno, pero los ataques contra ti también tienen ventaja.","sentir el peligro":"Ventaja en las tiradas de salvación de Destreza salvo si estás incapacitado.","conocimiento primigenio":"Competencia en otra habilidad de bárbaro. Enfurecido, puedes hacer como prueba de Fuerza las de Acrobacias, Intimidación, Percepción, Sigilo y Supervivencia.","subclase de bárbaro":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","ataque adicional":"Cuando lleves a cabo la acción de atacar en tu turno, podrás hacer dos ataques en lugar de uno.","movimiento rápido":"Tu velocidad aumenta en 3 m si no llevas armadura pesada.","instinto salvaje":"Tus instintos están tan afinados que tienes ventaja en las tiradas de iniciativa.","salto instintivo":"Como parte de la acción adicional para dejarte llevar por la furia, puedes moverte hasta la mitad de tu velocidad.","golpe brutal":"Usando Ataque temerario, puedes renunciar a la ventaja en un ataque con Fuerza (que no tenga desventaja): si acierta, +1d10 de daño y un efecto: Golpe enérgico (empujas 4,5 m al objetivo y puedes moverte hasta la mitad de tu velocidad hacia él sin provocar) o Golpe ralentizador (−4,5 m de velocidad hasta el inicio de tu siguiente turno).","furia implacable":"Si caes a 0 PG enfurecido sin morir, salvación de Con CD 10: si la superas, te quedas con el doble de tu nivel de bárbaro en PG. Cada uso posterior sube la CD en 5; vuelve a 10 tras un descanso corto o largo.","golpe brutal mejorado":"Nuevas opciones de Golpe brutal: Golpe abrumador (desventaja en su siguiente salvación y sin ataques de oportunidad hasta el inicio de tu siguiente turno) o Golpe desgarrador (el siguiente ataque de otra criatura contra él antes de tu siguiente turno tiene +5).","furia persistente":"Al tirar iniciativa recuperas todos los usos de furia (una vez por descanso largo). La furia dura 10 minutos sin prolongarla; solo termina si quedas inconsciente o te pones armadura pesada.","poderío indómito":"Si una prueba o salvación de Fuerza da menos que tu puntuación de Fuerza, usas la puntuación.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del ataque imparable).","campeón primordial":"Fuerza y Constitución +4 (máximo 25)."},"Bardo":{"inspiración bárdica":"Acción adicional: una criatura a 18 m que te vea u oiga recibe un dado de Inspiración bárdica (d6; d8 en nivel 5, d10 en 10, d12 en 15). Solo puede tener uno. Durante la siguiente hora, una vez, al fallar una prueba con d20 puede tirarlo y sumarlo. Usos: mod. Car (mín. 1) por descanso largo.","lanzamiento de conjuros":"Trucos: 2 de bardo (más en niveles 4 y 10); al subir de nivel puedes cambiar uno. Espacios y número de conjuros preparados según la tabla de la clase; los espacios se recuperan con un descanso largo. Conjuros preparados de nivel 1+: al empezar, cuatro de nivel 1 de bardo; solo de niveles para los que tengas espacios. Al subir de nivel puedes cambiar uno preparado. Aptitud mágica: Carisma. Canalizador: instrumento musical.","aprendiz de mucho":"Sumas la mitad de tu competencia (redondeando abajo) a las pruebas de habilidad en las que no seas competente y que no sumen ya tu competencia.","pericia":"Pericia en dos habilidades en las que seas competente; dos más en el nivel 9.","subclase de bardo":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","fuente de inspiración":"Recuperas todos los usos de Inspiración bárdica con un descanso corto o largo. Además, puedes gastar un espacio de conjuro (sin acción) para recuperar un uso.","contraencantamiento":"Reacción cuando tú o una criatura a 9 m falla una salvación contra asustado o hechizado: la repite con ventaja.","secretos mágicos":"Cada vez que aumentan tus conjuros preparados, puedes elegir los nuevos de las listas de bardo, clérigo, druida o mago (cuentan como de bardo); también al sustituir uno.","inspiración superior":"Al tirar iniciativa, si te quedan menos de dos usos de Inspiración bárdica, recuperas hasta tener dos.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del recuerdo de conjuros).","palabras de creación":"Siempre tienes preparados palabra de poder: sanar y palabra de poder: matar; al lanzarlos puedes afectar a una segunda criatura a 3 m de la primera."},"Brujo":{"invocaciones sobrenaturales":"Aprendes invocaciones (cantidad según la tabla; la primera puede ser un Pacto). Debes cumplir sus requisitos. Al subir de nivel puedes cambiar una (salvo si es requisito de otra). No puedes repetir una salvo que lo indique.","magia del pacto":"Trucos: 2 de brujo (más en niveles 4 y 10); al subir de nivel puedes cambiar uno. Espacios: pocos y todos del mismo nivel (según la tabla, hasta nivel 5); se recuperan con un descanso corto o largo, y todo conjuro lanzado con ellos se lanza a ese nivel. Conjuros preparados: al empezar, dos de nivel 1; después según la tabla, de nivel igual o inferior al de tus espacios; al subir de nivel puedes cambiar uno. Aptitud: Carisma. Canalizador: canalizador arcano.","astucia mágica":"Rito de 1 minuto: recuperas espacios de Magia del pacto hasta la mitad de tu máximo (redondeando arriba). Una vez por descanso largo.","subclase de brujo":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","contactar patrón":"Siempre tienes preparado contactar con otro plano; una vez por descanso largo lo lanzas sin espacio para contactar con tu patrón y superas automáticamente su salvación.","arcanum místico":"Eliges un conjuro de brujo de nivel 6 que lanzas una vez sin espacio por descanso largo; ganas otros de nivel 7 (nivel 13), 8 (15) y 9 (17). Al subir de nivel puedes cambiar uno por otro del mismo nivel.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del destino).","maestro sobrenatural":"Al usar Astucia mágica recuperas todos los espacios de Magia del pacto."},"Clérigo":{"lanzamiento de conjuros":"Trucos: 3 de clérigo (más en niveles 4 y 10); al subir de nivel puedes cambiar uno. Espacios y número de conjuros preparados según la tabla de la clase; los espacios se recuperan con un descanso largo. Conjuros preparados de nivel 1+: al empezar, cuatro de nivel 1 de clérigo; solo de niveles para los que tengas espacios. Tras un descanso largo puedes cambiar cualquiera. Aptitud mágica: Sabiduría. Canalizador: símbolo sagrado.","orden divina":"Eliges: Protector (competencia con armas marciales y entrenamiento con armadura pesada) o Taumaturgo (un truco de clérigo extra y +mod. Sab, mín. +1, a tus pruebas de Conocimiento arcano y Religión).","canalizar divinidad":"Usos según la tabla (2 al empezar; recuperas 1 con descanso corto y todos con largo). CD: tu CD de conjuros. Chispa divina: acción de magia, una criatura que veas a 9 m recupera 1d8 + mod. Sab PG, o hace salvación de Con o sufre esa cantidad de daño necrótico o radiante (mitad si supera); 2d8 en nivel 7, 3d8 en 13, 4d8 en 18. Expulsar muertos vivientes: acción de magia, los muertos vivientes que elijas a 9 m hacen salvación de Sab o quedan asustados e incapacitados 1 minuto, alejándose de ti; termina si reciben daño o si quedas incapacitado o mueres.","subclase de clérigo":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","abrasar muertos vivientes":"Al usar Expulsar muertos vivientes, los que fallen la salvación sufren tantos d8 de daño radiante como tu mod. Sab (mín. 1d8), sin terminar la expulsión.","golpes benditos":"Eliges: Golpe divino (una vez por turno, al acertar con un arma, +1d8 necrótico o radiante) o Lanzamiento potente (sumas mod. Sab al daño de tus trucos de clérigo).","intercesión divina":"Acción de magia: lanzas cualquier conjuro de clérigo de nivel 5 o menos que no sea de reacción, sin espacio ni componentes materiales. Una vez por descanso largo.","golpes benditos mejorados":"Golpe divino pasa a 2d8. Lanzamiento potente: al dañar con un truco de clérigo, tú u otra criatura a 18 m ganáis PG temporales iguales al doble de tu mod. Sab.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del destino).","intercesión divina mayor":"Con Intercesión divina puedes elegir deseo; si lo haces, no puedes volver a usar Intercesión divina hasta tras 2d4 descansos largos."},"Druida":{"druídico":"Conoces druídico y siempre tienes preparado hablar con los animales. Puedes dejar mensajes ocultos en druídico (otros los detectan con Investigación CD 15, pero no los descifran sin magia).","lanzamiento de conjuros":"Trucos: 2 de druida (más en niveles 4 y 10); al subir de nivel puedes cambiar uno. Espacios y número de conjuros preparados según la tabla de la clase; los espacios se recuperan con un descanso largo. Conjuros preparados de nivel 1+: al empezar, cuatro de nivel 1 de druida; solo de niveles para los que tengas espacios. Tras un descanso largo puedes cambiar cualquiera. Aptitud mágica: Sabiduría. Canalizador: canalizador druídico.","orden primigenia":"Eliges: Guardián (competencia con armas marciales y entrenamiento con armadura media) o Naturalista (un truco de druida extra y +mod. Sab, mín. +1, a tus pruebas de Conocimiento arcano y Naturaleza).","compañero salvaje":"Acción de magia: gastando un espacio o un uso de Forma salvaje lanzas encontrar familiar sin componentes materiales; el familiar es feérico y desaparece con tu siguiente descanso largo.","forma salvaje":"Acción adicional: adoptas una forma de bestia conocida durante la mitad de tu nivel de druida en horas (termina si vuelves a usarla, quedas incapacitado, mueres o con otra acción adicional). Usos según la tabla (2 al empezar; recuperas 1 con descanso corto y todos con largo). Formas conocidas: nivel 2 → 4 formas, VD 1/4, sin volar; nivel 4 → 6, VD 1/2, sin volar; nivel 8 → 8, VD 1, con volar (cambias una tras un descanso largo). En la forma: ganas PG temporales iguales a tu nivel de druida; usas el perfil de la bestia pero conservas tipo, PG, dados de golpe, Int, Sab, Car, rasgos de clase, idiomas, dotes y competencias (usa el mayor bonificador); no puedes lanzar conjuros (no se rompe la concentración); el equipo cae, se funde o lo sigues llevando si cabe.","subclase de druida":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","resurgimiento salvaje":"Una vez por turno, sin usos de Forma salvaje, gastas un espacio para recuperar uno (sin acción). Una vez por descanso largo, gastas un uso de Forma salvaje para obtener un espacio de nivel 1.","furia elemental":"Eliges: Golpe primordial (una vez por turno, al acertar con un arma o un ataque de bestia en Forma salvaje, +1d8 de frío, fuego, relámpago o trueno) o Lanzamiento potente (sumas mod. Sab al daño de tus trucos de druida).","furia elemental mejorada":"Golpe primordial pasa a 2d8. Lanzamiento potente: tus trucos de druida con alcance de 3 m o más ganan +90 m de alcance.","conjurar como bestia":"Puedes lanzar conjuros en Forma salvaje, salvo los que tengan componente material con coste o que se consuma.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del viaje dimensional).","archidruida":"Al tirar iniciativa sin usos de Forma salvaje, recuperas uno. Una vez por descanso largo, conviertes usos de Forma salvaje en un espacio de conjuro (2 niveles por uso). Envejeces un año por cada diez."},"Explorador":{"lanzamiento de conjuros":"Espacios y número de conjuros preparados según la tabla de la clase; los espacios se recuperan con un descanso largo. Conjuros preparados de nivel 1+: al empezar, dos de nivel 1 de explorador; solo de niveles para los que tengas espacios. Tras un descanso largo puedes cambiar uno. Aptitud mágica: Sabiduría. Canalizador: canalizador druídico.","enemigo predilecto":"Siempre tienes preparado marca del cazador y lo lanzas sin espacio tantas veces como indica la tabla (2 al empezar) por descanso largo.","maestría con armas":"Usas la propiedad de maestría de dos tipos de armas con las que seas competente; puedes cambiarlos tras un descanso largo.","estilo de combate":"Obtienes una dote de estilo de combate o, en su lugar, Guerrero druídico: dos trucos de druida (Sabiduría, cuentan como de explorador; puedes cambiar uno al subir de nivel).","explorador hábil":"Dos idiomas y pericia en una habilidad en la que seas competente.","subclase de explorador":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","ataque adicional":"Dos ataques al usar la acción de Atacar.","errante":"+3 m de velocidad sin armadura pesada; velocidad nadando y trepando iguales a tu velocidad.","pericia":"Pericia en dos habilidades en las que seas competente.","infatigable":"Acción de magia: ganas 1d8 + mod. Sab (mín. 1) PG temporales; usos: mod. Sab (mín. 1) por descanso largo. Cada descanso corto reduce 1 nivel de cansancio.","cazador persistente":"Recibir daño no rompe tu concentración en marca del cazador.","velo de la naturaleza":"Acción adicional: te vuelves invisible hasta el final de tu siguiente turno. Usos: mod. Sab (mín. 1) por descanso largo.","cazador preciso":"Ventaja en los ataques contra la criatura marcada con tu marca del cazador.","sentidos salvajes":"Visión ciega 9 m.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del viaje dimensional).","azote de enemigos":"El dado de daño de tu marca del cazador pasa a d10."},"Guerrero":{"estilo de combate":"Obtienes una dote de estilo de combate (se recomienda Defensa); al subir de nivel puedes cambiarla por otra.","maestría con armas":"Usas la propiedad de maestría de tres tipos de armas sencillas o marciales (más según la tabla); tras un descanso largo puedes cambiar una.","tomar aliento":"Acción adicional: recuperas 1d10 + tu nivel de guerrero PG. Usos según la tabla (2 al empezar; recuperas 1 con descanso corto y todos con largo).","acción súbita":"En tu turno haces una acción adicional más (no la de magia). Una vez por descanso corto o largo; dos veces desde el nivel 17 (una por turno).","mente táctica":"Al fallar una prueba de característica, gastas un uso de Tomar aliento y sumas 1d10; si aun así fallas, no se gasta.","subclase de guerrero":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 6, 8, 12, 14 y 16).","ataque adicional":"Dos ataques al usar la acción de Atacar.","desplazamiento táctico":"Al usar Tomar aliento, te mueves hasta la mitad de tu velocidad sin provocar ataques de oportunidad.","indómito":"Si fallas una tirada de salvación, la repites con un bonificador igual a tu nivel de guerrero. Una vez por descanso largo (dos en nivel 13, tres en 17).","maestro táctico":"Al atacar con un arma cuya maestría usas, puedes sustituir esa propiedad por Debilitar, Empujar o Ralentizar en ese ataque.","dos ataques adicionales":"Tres ataques al usar la acción de Atacar.","ataques estudiados":"Si fallas un ataque contra una criatura, tienes ventaja en tu siguiente ataque contra ella antes del final de tu siguiente turno.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don de la pericia en combate).","tres ataques adicionales":"Cuatro ataques al usar la acción de Atacar."},"Hechicero":{"lanzamiento de conjuros":"Trucos: 4 de hechicero (más en niveles 4 y 10); al subir de nivel puedes cambiar uno. Espacios y número de conjuros preparados según la tabla de la clase; los espacios se recuperan con un descanso largo. Conjuros preparados de nivel 1+: al empezar, dos de nivel 1 de hechicero; solo de niveles para los que tengas espacios. Al subir de nivel puedes cambiar uno. Aptitud mágica: Carisma. Canalizador: canalizador arcano.","hechicería innata":"Acción adicional, 1 minuto: +1 a la CD de tus conjuros de hechicero y ventaja en sus ataques de conjuro. Dos usos por descanso largo.","fuente de magia":"Tienes puntos de hechicería según la tabla (se recuperan con un descanso largo). Sin acción, gastas un espacio y ganas tantos puntos como su nivel. Acción adicional: conviertes puntos en un espacio (dura hasta el descanso largo): nivel 1 = 2 puntos (hechicero 2+), nivel 2 = 3 (3+), nivel 3 = 5 (5+), nivel 4 = 6 (7+), nivel 5 = 7 (9+).","metamagia":"Conoces dos opciones (dos más en los niveles 10 y 17; al subir de nivel puedes cambiar una). Solo una por conjuro salvo indicación. Acelerado (2): un conjuro de una acción se lanza como acción adicional; no si ya lanzaste o vas a lanzar ese turno otro conjuro de nivel 1+. Buscador (1): repites un ataque de conjuro fallado (combinable). Cuidadoso (1): hasta mod. Car criaturas superan automáticamente la salvación y no reciben daño si superarla da mitad. Distante (1): duplica el alcance (mín. 1,5 m) o convierte toque en 9 m. Extendido (1): duplica una duración de 1 minuto o más (máx. 24 h) y ventaja en salvaciones de concentración. Gemelo (1): +1 al nivel efectivo de un conjuro que gana objetivos al subir de nivel. Intensificado (2): un objetivo tiene desventaja en sus salvaciones contra el conjuro. Potenciado (1): repites hasta mod. Car dados de daño (combinable). Sutil (1): sin componentes V, S ni M (salvo con coste o consumibles). Transmutado (1): cambias ácido, frío, fuego, relámpago, trueno o veneno por otro de esa lista.","subclase de hechicero":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","recuperación mágica":"Tras un descanso corto recuperas puntos de hechicería hasta la mitad de tu nivel de hechicero. Una vez por descanso largo.","encarnación mágica":"Sin usos de Hechicería innata, puedes activarla gastando 2 puntos de hechicería. Con ella activa, puedes usar hasta dos opciones de metamagia por conjuro.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del viaje dimensional).","apoteosis arcana":"Con Hechicería innata activa, una opción de metamagia por turno no cuesta puntos."},"Mago":{"lanzamiento de conjuros":"Trucos: 3 de mago (más en niveles 4 y 10); tras un descanso largo puedes cambiar uno. Libro de conjuros (1,5 kg, 100 páginas; solo lo lees tú o con identificar): empiezas con seis conjuros de mago de nivel 1 y añades dos gratis por cada nivel de mago, de niveles para los que tengas espacios. Copiar un conjuro encontrado: 2 h y 50 po por nivel; copiar de tu libro a otro: 1 h y 10 po por nivel. Conjuros preparados: al empezar, cuatro de tu libro; después según la tabla; tras un descanso largo puedes cambiar cualquiera por otros del libro. Espacios según la tabla (se recuperan con un descanso largo). Aptitud: Inteligencia. Canalizador: canalizador arcano o tu libro.","adepto en rituales":"Puedes lanzar como ritual cualquier conjuro ritual de tu libro sin tenerlo preparado, leyéndolo del libro.","recuperación arcana":"Tras un descanso corto recuperas espacios gastados cuyos niveles sumen hasta la mitad de tu nivel de mago (redondeando arriba), ninguno de nivel 6+. Una vez por descanso largo.","académico":"Pericia en una habilidad competente entre Conocimiento arcano, Historia, Investigación, Medicina, Naturaleza o Religión.","subclase de mago":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","memorizar conjuro":"Tras un descanso corto puedes cambiar un conjuro preparado de nivel 1+ por otro de nivel 1+ de tu libro.","maestría sobre conjuros":"Eliges un conjuro de nivel 1 y otro de nivel 2 de tu libro, de una acción: siempre preparados y los lanzas a su nivel mínimo sin gastar espacio (a mayor nivel, con espacio). Tras un descanso largo puedes cambiar uno por otro del mismo nivel.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del recuerdo de conjuros).","conjuros característicos":"Eliges dos conjuros de nivel 3 de tu libro: siempre preparados y cada uno se lanza una vez a nivel 3 sin espacio por descanso corto o largo (a mayor nivel, con espacio)."},"Monje":{"artes marciales":"Armas de monje: cuerpo a cuerpo sencillas y marciales ligeras. Sin armadura ni escudo, y desarmado o con armas de monje: ataque sin armas como acción adicional; usas el dado de Artes marciales (d6 al empezar, sube según la tabla) en lugar del daño normal; usas Destreza en lugar de Fuerza para atacar y dañar, y para la CD de agarre y empujón.","defensa sin armadura":"Sin armadura ni escudo, tu CA base es 10 + mod. Des + mod. Sab.","concentración de monje":"Tienes puntos de concentración según la tabla (se recuperan con un descanso corto o largo). CD de sus efectos: 8 + mod. Sab + competencia. Defensa paciente: Destrabarse como acción adicional, o por 1 punto Destrabarse y Esquivar. Paso del viento: Correr como acción adicional, o por 1 punto Destrabarse y Correr y duplicas tu distancia de salto ese turno. Ráfaga de golpes: por 1 punto, dos ataques sin armas como acción adicional.","metabolismo asombroso":"Al tirar iniciativa recuperas todos los puntos de concentración y PG iguales a tu nivel de monje + una tirada del dado de Artes marciales. Una vez por descanso largo.","movimiento sin armadura":"+3 m de velocidad sin armadura ni escudo (aumenta según la tabla).","desviar ataques":"Reacción cuando te acierta un ataque con daño contundente, cortante o perforante: reduces el daño 1d10 + mod. Des + nivel de monje. Si lo reduces a 0, por 1 punto rediriges el golpe a una criatura que veas a 1,5 m (cuerpo a cuerpo) o a 18 m sin cobertura completa (a distancia): salvación de Des o recibe dos dados de Artes marciales + mod. Des del mismo tipo.","subclase de monje":"Eliges subclase; ganas sus rasgos a los niveles indicados.","caída lenta":"Reacción al caer: reduces el daño de la caída en 5 × tu nivel de monje.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","ataque adicional":"Dos ataques al usar la acción de Atacar.","golpe aturdidor":"Una vez por turno, al acertar con un arma de monje o ataque sin armas, gastas 1 punto: salvación de Con o aturdido hasta el inicio de tu siguiente turno; si la supera, su velocidad se reduce a la mitad y el siguiente ataque contra él antes de ese momento tiene ventaja.","golpes potenciados":"Tu ataque sin armas puede causar daño de fuerza o su tipo normal.","evasión":"En salvaciones de Destreza de mitad de daño: si la superas no recibes daño y si fallas recibes la mitad (no si estás incapacitado).","movimiento acrobático":"Sin armadura ni escudo, te mueves por superficies verticales y sobre líquidos sin caer durante el movimiento.","autorrestablecimiento":"Al final de cada turno tuyo puedes terminar en ti asustado, envenenado o hechizado. No sufres cansancio por falta de comida y bebida.","concentración agudizada":"Defensa paciente con punto: +dos dados de Artes marciales en PG temporales. Paso del viento con punto: llevas contigo a una criatura voluntaria Grande o menor a 1,5 m, sin que provoque ataques de oportunidad. Ráfaga de golpes: tres ataques en vez de dos.","desviar energía":"Desviar ataques funciona con cualquier tipo de daño.","superviviente disciplinado":"Competencia en todas las salvaciones; si fallas una, gastas 1 punto para repetirla.","concentración perfecta":"Al tirar iniciativa sin usar Metabolismo asombroso, si te quedan 3 puntos o menos, recuperas hasta tener 4.","defensa superior":"Al inicio de tu turno gastas 3 puntos: durante 1 minuto (o hasta quedar incapacitado) resistencia a todo daño salvo fuerza.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del ataque imparable).","cuerpo y mente":"Destreza y Sabiduría +4 (máximo 25)."},"Paladín":{"imponer las manos":"Reserva de curación de 5 × tu nivel de paladín PG (se rellena con un descanso largo). Acción adicional: tocas a una criatura (o a ti) y le devuelves PG de la reserva; por 5 puntos de la reserva, en su lugar le quitas envenenado.","lanzamiento de conjuros":"Espacios y número de conjuros preparados según la tabla de la clase; los espacios se recuperan con un descanso largo. Conjuros preparados de nivel 1+: al empezar, dos de nivel 1 de paladín; solo de niveles para los que tengas espacios. Tras un descanso largo puedes cambiar uno. Aptitud mágica: Carisma. Canalizador: símbolo sagrado.","maestría con armas":"Usas la propiedad de maestría de dos tipos de armas con las que seas competente; puedes cambiarlos tras un descanso largo.","castigo de paladín":"Siempre tienes preparado castigo divino y lo lanzas una vez sin espacio por descanso largo.","estilo de combate":"Obtienes una dote de estilo de combate o, en su lugar, Guerrero bendito: dos trucos de clérigo (Carisma, cuentan como de paladín; puedes cambiar uno al subir de nivel).","canalizar divinidad":"Dos usos (tres en nivel 11; recuperas 1 con descanso corto y todos con largo). CD: tu CD de conjuros. Sentidos divinos: acción adicional, durante 10 minutos (o hasta quedar incapacitado) sabes dónde hay celestiales, infernales y muertos vivientes a 18 m y su tipo, y detectas lugares u objetos consagrados o profanados.","subclase de paladín":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 12 y 16).","ataque adicional":"Dos ataques al usar la acción de Atacar.","corcel fiel":"Siempre tienes preparado hallar corcel y lo lanzas una vez sin espacio por descanso largo.","aura de protección":"Emanación de 3 m (inactiva si estás incapacitado): tú y tus aliados en ella sumáis tu mod. Car (mín. +1) a las tiradas de salvación. Una criatura solo se beneficia de un Aura de protección a la vez.","abjurar de los enemigos":"Acción de magia, gastando un uso de Canalizar divinidad: tantas criaturas que veas a 18 m como tu mod. Car (mín. 1) hacen salvación de Sab o quedan asustadas 1 minuto o hasta recibir daño; mientras, en su turno solo pueden moverse, hacer una acción o hacer una acción adicional.","aura de coraje":"Tú y tus aliados en tu Aura de protección sois inmunes a asustado (si un aliado asustado entra, el estado no le afecta mientras esté dentro).","golpes radiantes":"Al acertar con un arma cuerpo a cuerpo o un ataque sin armas, +1d8 de daño radiante.","toque reparador":"Con Imponer las manos puedes quitar además asustado, aturdido, cegado, ensordecido, hechizado o paralizado, gastando 5 puntos de la reserva por estado.","expansión de aura":"Tu Aura de protección pasa a 9 m.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don de la visión verdadera)."},"Pícaro":{"ataque furtivo":"Una vez por turno, +1d6 de daño (sube según la tabla) al acertar con un arma sutil o a distancia si tienes ventaja, o si un aliado no incapacitado está a 1,5 m del objetivo y no tienes desventaja.","jerga de ladrones":"Conoces la jerga de ladrones y otro idioma.","maestría con armas":"Usas la propiedad de maestría de dos tipos de armas con las que seas competente; puedes cambiarlos tras un descanso largo.","pericia":"Pericia en dos habilidades competentes (se recomiendan Juego de manos y Sigilo); dos más en el nivel 6.","acción astuta":"Acción adicional: Correr, Destrabarse o Esconderte.","puntería certera":"Acción adicional si no te has movido este turno: ventaja en tu siguiente ataque del turno; tu velocidad pasa a 0 hasta el final del turno.","subclase de pícaro":"Eliges subclase; ganas sus rasgos a los niveles indicados.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos (también en los niveles 8, 10, 12 y 16).","esquiva asombrosa":"Reacción cuando un atacante que ves te acierta: reduces ese daño a la mitad.","golpe astuto":"Al causar daño de Ataque furtivo, puedes renunciar a dados para añadir un efecto (CD 8 + mod. Des + competencia). Retirada (1d6): te mueves la mitad de tu velocidad sin provocar ataques de oportunidad. Tropiezo (1d6): si es Grande o menor, salvación de Des o derribado. Veneno (1d6, requiere útiles de envenenador): salvación de Con o envenenado 1 minuto (repite al final de cada turno).","evasión":"En salvaciones de Destreza de mitad de daño: si la superas no recibes daño y si fallas recibes la mitad (no si estás incapacitado).","talentos fiables":"En pruebas con una habilidad o herramienta en la que seas competente, un 9 o menos en el d20 cuenta como 10.","golpe astuto mejorado":"Puedes aplicar hasta dos efectos de Golpe astuto a la vez, pagando cada uno.","golpes taimados":"Nuevas opciones de Golpe astuto: Confundir (2d6, salvación de Con o en su próximo turno solo se mueve, hace una acción o una acción adicional); Ofuscar (3d6, salvación de Des o cegado hasta el final de su siguiente turno); Noquear (6d6, salvación de Con o inconsciente 1 minuto o hasta recibir daño; repite al final de cada turno).","mente escurridiza":"Competencia en salvaciones de Sabiduría y Carisma.","elusivo":"Ningún ataque contra ti tiene ventaja salvo que estés incapacitado.","don épico":"Obtienes una dote de don épico u otra para la que cumplas los requisitos (se recomienda Don del espíritu de la noche).","golpe de suerte":"Si fallas una prueba con d20, puedes convertir el resultado en un 20. Una vez por descanso corto o largo."},"Artífice":{"lanzamiento de conjuros":"Lanzas conjuros de artífice con Inteligencia a través de herramientas: necesitas en la mano herramientas de ladrón, de manitas u otras de artesano con las que seas competente (el conjuro siempre tiene componente M). Trucos: 2 (3 en nivel 10, 4 en 14); puedes cambiar uno tras un descanso largo. Conjuros preparados según la tabla; puedes cambiar cualquiera tras un descanso largo. Los conjuros que te den siempre preparados otros rasgos no cuentan para el límite. Recuperas los espacios con un descanso largo.","magia de manitas":"Conoces el truco reparar. Acción de magia con herramientas de manitas: creas a 1,5 m un objeto de la lista (abrojos, aceite, antorcha, bolas de metal, bolsa, botella de cristal, campana, cesta, cordel, cubo, cuerda, esposas, frasco, garfio de escalada, jarro, lámpara, manta, palanqueta, pala, papel, pergamino, petate, polipasto, puntas de hierro, red, saco, trampa para cazar, vara, vela, vial o yesquero). Dura hasta tu siguiente descanso largo. Usos: mod. Int (mín. 1) por descanso largo.","replicar objeto mágico":"Conoces planos de objetos mágicos (4 al empezar; más según la columna Planos conocidos) elegidos de las tablas de planos por nivel de artífice (nivel 2+: p. ej. bolsa de contención, gorro de respiración acuática*, piedras mensajeras, varita del mago de guerra +1, arma +1, escudo +1, objeto común que no sea poción ni pergamino; nivel 6+: armadura +1, botas y capa élficas, anillo de natación…; 10+: armadura de resistencia, arma +2, objeto maravilloso infrecuente…; 14+: armadura +2, lengua de fuego, anillo de protección, objeto maravilloso raro…). Al subir de nivel puedes cambiar un plano. Tras un descanso largo, con herramientas de manitas, creas uno o dos objetos (cada uno de un plano distinto) y puedes sintonizarte al instante; no puedes tener más que la columna Objetos mágicos (si te pasas, desaparece el más antiguo). Si mueres, desaparecen en 1d4 días; si cambias un plano, su objeto desaparece. Las varitas y armas así creadas sirven de canalizador.","subclase de artífice":"Eliges subclase: Alquimista, Armero, Artillero, Herrero de batalla o Cartógrafo. Ganas sus rasgos en los niveles 3, 5, 9 y 15.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de artífice.","manitas de objetos mágicos":"Nuevas opciones de Replicar objeto mágico. Cargar: acción adicional, tocas un objeto con cargas creado por ti a 1,5 m y gastas un espacio de nivel 1+: recupera tantas cargas como el nivel del espacio. Drenar: acción adicional, haces desaparecer un objeto creado por ti y obtienes un espacio de nivel 1 (común) o 2 (infrecuente o raro), que se pierde con el descanso largo; una vez por descanso largo. Transmutar: acción de magia, conviertes un objeto creado por ti en otro de un plano que conozcas; una vez por descanso largo.","destello de genio":"Reacción cuando tú o una criatura que veas a 9 m o menos falla una prueba de característica o una salvación: suma tu mod. Int (mín. +1) a la tirada. Usos: mod. Int (mín. 1) por descanso largo.","versado en objetos mágicos":"Puedes estar sintonizado con hasta cuatro objetos mágicos a la vez.","objeto guardaconjuros":"Tras un descanso largo tocas un arma sencilla o marcial o un canalizador y guardas en él un conjuro de artífice de nivel 1-3 de una acción y sin componente material consumible (no hace falta tenerlo preparado). Quien lo sostenga puede, con una acción de magia, producir su efecto usando tu modificador de aptitud mágica (con concentración si la requiere); como máximo una vez por turno de esa criatura. Funciona 2 × mod. Int veces (mín. 2) o hasta que guardes otro.","artificio avanzado":"Hasta cinco objetos sintonizados a la vez. Al terminar un descanso corto recuperas un uso de Destello de genio.","maestro de los objetos mágicos":"Hasta seis objetos sintonizados a la vez.","don épico":"Ganas una dote de Don épico u otra para la que cumplas los requisitos. Se recomienda Don de la resistencia a energías.","alma de artífice":"Burlar a la muerte: si caes a 0 PG sin morir en el acto, puedes desintegrar cualquier número de objetos infrecuentes o raros creados con Replicar objeto mágico y quedarte con 20 PG por objeto. Guía mágica: al terminar un descanso corto, si estás sintonizado con al menos un objeto mágico, recuperas todos los usos de Destello de genio."}},"sub":{"✦ Senda del Árbol del Mundo":{"vitalidad del árbol":"Al enfurecerte ganas PG temporales iguales a tu nivel de bárbaro. Además, al inicio de cada uno de tus turnos en furia puedes dar PG temporales a otra criatura a 3 m o menos: tira tantos d6 como tu bonificación de daño por furia. Esos PG temporales desaparecen cuando acaba tu furia.","ramas del árbol":"Reacción, en furia: cuando una criatura que veas empiece su turno a 9 m o menos, unas ramas espectrales la rodean. Si falla una salvación de Fuerza (CD 8 + mod. Fue + competencia) la teletransportas a un espacio libre a 1,5 m de ti (o el más cercano que veas) y puedes dejar su velocidad en 0 hasta el final de ese turno.","raíces apaleadoras":"En tu turno, tu alcance aumenta 3 m con armas cuerpo a cuerpo pesadas o versátiles. Al acertar con ellas puedes aplicar la maestría Derribar o Empujar además de la maestría propia del arma.","viajar por el árbol":"Al enfurecerte, y como acción adicional mientras dure la furia, te teletransportas hasta 18 m a un espacio libre que veas. Una vez por furia el alcance sube a 45 m y puedes llevar contigo hasta seis criaturas voluntarias a 3 m o menos, que aparecen a 3 m o menos de tu destino."},"✦ Senda del Berserker":{"frenesí":"Si usas Ataque temerario enfurecido, el primer objetivo que aciertes en el turno con un ataque de Fuerza recibe tantos d6 extra como tu bonificador de daño por furia (del tipo del arma).","furia irracional":"Enfurecido, inmunidad a asustado y hechizado; si ya lo estabas al enfurecerte, termina.","represalia":"Reacción cuando te daña una criatura a 1,5 m: le haces un ataque cuerpo a cuerpo.","presencia intimidante":"Acción adicional: las criaturas que elijas en 9 m hacen salvación de Sab (CD 8 + mod. Fue + competencia) o quedan asustadas 1 minuto (repiten al final de cada turno). Una vez por descanso largo, o gastando un uso de furia."},"✦ Senda del Corazón Salvaje":{"furia de lo salvaje":"Cada vez que te enfureces eliges un animal: Águila (como parte de la acción adicional de enfurecerte usas Destrabarse y Correr, y durante la furia puedes hacer ambas con una acción adicional); Lobo (tus aliados tienen ventaja al atacar a enemigos a 1,5 m o menos de ti); Oso (resistencia a todo el daño salvo fuerza, necrótico, psíquico y radiante).","portavoz de los animales":"Puedes lanzar hablar con los animales y sentidos de la bestia, solo como rituales. Tu aptitud mágica para ellos es la Sabiduría.","aspecto de lo salvaje":"Eliges una opción (puedes cambiarla tras un descanso largo): Búho (visión en la oscuridad 18 m, o +18 m si ya la tenías); Pantera (velocidad trepando igual a tu velocidad); Salmón (velocidad nadando igual a tu velocidad).","hablante de la naturaleza":"Puedes lanzar comunión con la naturaleza, solo como ritual. Aptitud mágica: Sabiduría.","poder de lo salvaje":"Al enfurecerte eliges: Carnero (al acertar cuerpo a cuerpo puedes derribar a una criatura Grande o menor); Halcón (velocidad volando igual a tu velocidad si no llevas armadura); León (los enemigos a 1,5 m o menos tienen desventaja al atacar a cualquiera que no seas tú u otro bárbaro con esta opción)."},"✦ Senda del Fanático":{"furia divina":"Mientras estés en furia, la primera criatura que aciertes en cada uno de tus turnos con un arma o ataque sin armas recibe 1d6 + la mitad de tu nivel de bárbaro de daño extra, necrótico o radiante (a tu elección cada vez).","guerrero de los dioses":"Tienes una reserva de d12 para curarte (4 dados; 5 en nivel 6, 6 en nivel 12, 7 en nivel 17). Como acción adicional gastas los dados que quieras, los tiras y recuperas esos PG. La reserva se llena tras un descanso largo.","foco fanático":"Una vez por furia, si fallas una tirada de salvación puedes repetirla sumando tu bonificación de daño por furia; usas el nuevo resultado.","presencia ferviente":"Acción adicional: grito de guerra; hasta diez criaturas que elijas a 18 m o menos tienen ventaja en ataques y tiradas de salvación hasta el inicio de tu siguiente turno. Una vez por descanso largo, o gastando un uso de Furia (sin acción) para recuperarlo.","furia de los dioses":"Al enfurecerte puedes adoptar forma de guerrero divino durante 1 minuto o hasta quedar a 0 PG (una vez por descanso largo): resistencia a necrótico, psíquico y radiante; velocidad volando igual a tu velocidad (puedes levitar); y, como reacción, gastando un uso de Furia, cuando una criatura a 9 m o menos fuera a caer a 0 PG la dejas en tantos PG como tu nivel de bárbaro."},"✦ Colegio de la Danza":{"juego de pies deslumbrante":"Sin armadura ni escudo: ventaja en Carisma (Interpretación) para bailar; CA base 10 + mod. Des + mod. Car; cuando gastes un uso de Inspiración bárdica como parte de una acción, acción adicional o reacción, puedes hacer además un ataque sin armas; y tus ataques sin armas usan Destreza y pueden causar daño contundente igual a una tirada de tu dado de Inspiración bárdica + mod. Des, en vez del daño normal.","juego de pies conjunto":"Al tirar iniciativa (si no estás incapacitado) puedes gastar un uso de Inspiración bárdica: tira el dado y tú y los aliados a 9 m o menos que te vean u oigan sumáis el resultado a la iniciativa.","movimiento inspirador":"Reacción, gastando un uso de Inspiración bárdica, cuando un enemigo que veas termina su turno a 1,5 m o menos: te mueves hasta la mitad de tu velocidad y un aliado a 9 m o menos puede usar su reacción para moverse también hasta la mitad de la suya. Estos movimientos no provocan ataques de oportunidad.","evasión dirigida":"En tiradas de salvación de Destreza para recibir la mitad de daño: si superas no recibes daño y si fallas recibes la mitad. Puedes compartirlo con criaturas a 1,5 m o menos que hagan la misma salvación. No funciona si estás incapacitado."},"✦ Colegio del Conocimiento":{"competencias adicionales":"Competencia en tres habilidades.","palabras cortantes":"Reacción cuando una criatura que ves a 18 m tira daño o tiene éxito en una prueba de característica o ataque: gastas una Inspiración bárdica y restas su dado al resultado.","descubrimientos mágicos":"Aprendes dos conjuros de clérigo, druida o mago (trucos o de niveles para los que tengas espacios), siempre preparados; al subir de nivel puedes cambiar uno.","habilidad sin parangón":"Si fallas una prueba de característica o un ataque, gastas una Inspiración bárdica y sumas su dado; si aun así fallas, no se gasta."},"✦ Colegio del Glamour":{"magia cautivadora":"Siempre tienes preparados hechizar persona e imagen múltiple. Justo después de lanzar un conjuro de encantamiento o ilusionismo con un espacio, una criatura que veas a 18 m o menos hace salvación de Sabiduría contra tu CD: si falla queda asustada o hechizada (eliges) 1 minuto, repitiendo la salvación al final de cada turno. Una vez por descanso largo, o gastando un uso de Inspiración bárdica (sin acción) para recuperarlo.","manto de inspiración":"Acción adicional, gastando un uso de Inspiración bárdica: tira el dado; hasta tantas criaturas como tu mod. Car (mín. 1) a 18 m o menos ganan PG temporales iguales al doble del resultado y pueden usar su reacción para moverse hasta su velocidad sin provocar ataques de oportunidad.","manto de majestad":"Siempre tienes orden imperiosa preparada. Acción adicional: la lanzas sin gastar espacio y adoptas un aspecto sobrenatural durante 1 minuto (concentración); mientras dure puedes lanzarla como acción adicional sin espacio, y las criaturas hechizadas por ti fallan automáticamente la salvación. Una vez por descanso largo, o gastando un espacio de nivel 3+ (sin acción).","majestad inquebrantable":"Acción adicional: aspecto majestuoso durante 1 minuto o hasta quedar incapacitado. La primera vez en cada turno que una criatura te acierte, debe superar una salvación de Carisma contra tu CD o el ataque falla. Una vez por descanso corto o largo."},"✦ Colegio del Valor":{"entrenamiento marcial":"Ganas competencia con armas marciales y entrenamiento con armaduras medias y escudos. Puedes usar un arma sencilla o marcial como canalizador mágico para tus conjuros de bardo.","inspiración en combate":"Quien tenga uno de tus dados de Inspiración bárdica puede usarlo también así: Defensa (reacción al ser acertado: suma el dado a su CA contra ese ataque) u Ofensiva (justo después de acertar: suma el dado al daño).","ataque adicional":"Cuando usas la acción de Atacar haces dos ataques. Puedes sustituir uno de ellos por un truco de tiempo de lanzamiento de una acción.","magia de batalla":"Después de lanzar un conjuro de una acción, puedes hacer un ataque con arma como acción adicional."},"✦ Patrón Celestial":{"conjuros del celestial":"Siempre tienes preparados: nivel 3 — Auxilio, curar heridas, llama sagrada, luz, restablecimiento menor, saeta guía; nivel 5 — Luz del día, revivir; nivel 7 — Guardián de la fe, muro de fuego; nivel 9 — Invocar celestial, restablecimiento mayor.","luz sanadora":"Tienes una reserva de d6 igual a 1 + tu nivel de brujo. Acción adicional: gastas hasta tantos dados como tu mod. Car (mín. 1) para curarte a ti o a una criatura que veas a 18 m o menos; recupera la suma tirada. La reserva se llena tras un descanso largo.","alma radiante":"Resistencia al daño radiante. Una vez por turno, cuando un conjuro tuyo cause daño radiante o de fuego, sumas tu mod. Car al daño contra uno de sus objetivos.","resiliencia celestial":"Al usar Astucia mágica o terminar un descanso corto o largo ganas PG temporales iguales a tu nivel de brujo + mod. Car, y hasta cinco criaturas que veas ganan la mitad de tu nivel de brujo + mod. Car.","venganza ardiente":"Cuando tú o un aliado a 18 m o menos vayáis a hacer una salvación contra muerte: esa criatura recupera la mitad de sus PG máximos y puede levantarse; las criaturas que elijas a 9 m o menos de ella sufren 2d8 + mod. Car radiante y quedan cegadas hasta el final del turno. Una vez por descanso largo."},"✦ Patrón Feérico":{"conjuros del señor feérico":"Siempre tienes preparados: nivel 3 — Calmar emociones, dormir, fuego feérico, fuerza fantasmal, paso brumoso; nivel 5 — Crecimiento vegetal, desplazamiento; nivel 7 — Dominar bestia, invisibilidad mejorada; nivel 9 — Apariencia, dominar persona.","pasos feéricos":"Lanzas paso brumoso sin espacio tantas veces como tu mod. Car (mín. 1) por descanso largo. Al lanzarlo eliges un efecto extra: Paso burlón (las criaturas a 1,5 m del punto de partida hacen salvación de Sabiduría o tienen desventaja al atacar a otros que no seas tú hasta tu siguiente turno) o Paso refrescante (tú o una criatura que veas a 3 m o menos ganáis 1d10 PG temporales).","escape brumoso":"Puedes lanzar paso brumoso como reacción al recibir daño. Nuevas opciones de Pasos feéricos: Paso aterrador (criaturas a 1,5 m del origen o del destino: salvación de Sabiduría o 2d10 psíquico) y Paso desvanecedor (invisible hasta tu siguiente turno o hasta que ataques, causes daño o lances un conjuro).","defensas seductoras":"Inmune a hechizado. Reacción, justo después de que una criatura que veas te acierte: reduces el daño a la mitad y el atacante hace salvación de Sabiduría contra tu CD; si falla, recibe daño psíquico igual al que tú recibes. Una vez por descanso largo, o gastando un espacio de Magia del pacto (sin acción).","magia embrujadora":"Justo después de lanzar un conjuro de encantamiento o ilusionismo con una acción y un espacio, puedes lanzar paso brumoso como parte de esa acción sin gastar otro espacio."},"✦ Patrón Infernal":{"bendición del oscuro":"Cuando dejas a 0 PG a un enemigo (o lo hace otra criatura a 3 m de ti), ganas PG temporales iguales a mod. Car + nivel de brujo (mín. 1).","conjuros del infernal":"Siempre tienes preparados: nivel 3 — manos ardientes, orden imperiosa, rayo abrasador, sugestión; 5 — bola de fuego, nube apestosa; 7 — escudo de fuego, muro de fuego; 9 — geas, plaga de insectos.","la suerte del oscuro":"Sumas 1d10 a una prueba de característica o salvación, tras ver la tirada y antes de sus efectos. Usos: mod. Car (mín. 1) por descanso largo; una vez por tirada.","resistencia infernal":"Tras un descanso corto o largo eliges un tipo de daño (no fuerza) y tienes resistencia a él hasta que cambies.","arrastrar por el infierno":"Una vez por turno, al acertar un ataque: salvación de Car o el objetivo desaparece hasta el final de tu siguiente turno; si no es infernal sufre 8d10 psíquico y queda incapacitado, y luego vuelve. Una vez por descanso largo, o gastando un espacio de Magia del pacto."},"✦ Patrón Primigenio":{"conjuros del primigenio":"Siempre tienes preparados: nivel 3 — Detectar pensamientos, fuerza fantasmal, risa horrible de Tasha, susurros discordantes; nivel 5 — Clarividencia, hambre de Hadar; nivel 7 — Confusión, invocar aberración; nivel 9 — Alterar los recuerdos, telequinesis.","conjuros psíquicos":"Tus conjuros de brujo que causan daño pueden hacerlo de tipo psíquico. Tus conjuros de brujo de encantamiento o ilusionismo no requieren componentes verbales ni somáticos.","mente iluminada":"Acción adicional: enlace telepático con una criatura que veas a 9 m o menos. Podéis comunicaros a 1,5 km × tu mod. Car (mín. 1,5 km) en un idioma común, durante tantos minutos como tu nivel de brujo (acaba si enlazas con otra).","combatiente clarividente":"Al crear el enlace de Mente iluminada, la criatura hace salvación de Sabiduría contra tu CD; si falla, tiene desventaja al atacarte y tú ventaja al atacarla mientras dure el enlace. Una vez por descanso corto o largo, o gastando un espacio de Magia del pacto.","escudo mental":"Nadie puede leer tus pensamientos sin tu permiso. Resistencia al daño psíquico, y quien te cause daño psíquico recibe la misma cantidad.","maleficio sobrenatural":"Siempre tienes maleficio preparado. Cuando lo lanzas, el objetivo también tiene desventaja en las tiradas de salvación de la característica elegida mientras dure.","crear siervo":"Puedes lanzar invocar aberración sin concentración (duración 1 minuto); la aberración aparece con PG temporales iguales a tu nivel de brujo + mod. Car, y la primera vez en cada turno que acierte a una criatura afectada por tu maleficio le causa daño psíquico extra igual al daño adicional del maleficio."},"✦ Dominio de la Guerra":{"conjuros del dominio de la guerra":"Siempre tienes preparados: nivel 3 — Arma espiritual, arma mágica, escudo de fe, saeta guía; nivel 5 — Espíritus guardianes, manto del cruzado; nivel 7 — Escudo de fuego, libertad de movimiento; nivel 9 — Golpe de viento acerado, inmovilizar monstruo.","golpe guiado":"Cuando tú o una criatura a 9 m o menos fallas una tirada de ataque, gastas un uso de Canalizar divinidad para darle +10 a esa tirada (puede convertirla en acierto). Si es para otra criatura, usa tu reacción.","sacerdote guerrero":"Acción adicional: un ataque con arma o sin armas. Tantos usos como tu mod. Sab (mín. 1); los recuperas tras un descanso corto o largo.","bendición del dios de la guerra":"Puedes gastar un uso de Canalizar divinidad para lanzar arma espiritual o escudo de fe sin espacio. Así lanzados no requieren concentración: duran 1 minuto y acaban si vuelves a lanzarlos, quedas incapacitado o mueres.","avatar de la batalla":"Resistencia al daño contundente, cortante y perforante."},"✦ Dominio de la Luz":{"conjuros del dominio de la luz":"Siempre tienes preparados: nivel 3 — Fuego feérico, manos ardientes, rayo abrasador, ver invisibilidad; nivel 5 — Bola de fuego, luz del día; nivel 7 — Muro de fuego, ojo arcano; nivel 9 — Escudriñar, golpe flamígero.","fulgor protector":"Reacción: cuando una criatura que veas a 9 m o menos hace una tirada de ataque, le impones desventaja (antes de saber si acierta). Usos: tu mod. Sab (mín. 1) por descanso largo.","resplandor del amanecer":"Acción de magia, gastando un uso de Canalizar divinidad: emanación de 9 m que disipa la oscuridad mágica; las criaturas que elijas hacen salvación de Constitución y sufren 2d10 + tu nivel de clérigo de daño radiante (mitad si superan).","fulgor protector mejorado":"Recuperas los usos de Fulgor protector tras un descanso corto o largo, y al usarlo puedes dar al objetivo del ataque 2d6 + mod. Sab PG temporales.","halo de luz":"Acción de magia: aura de luz solar durante 1 minuto (luz brillante 18 m y tenue 9 m más). Los enemigos en la luz brillante tienen desventaja en las tiradas de salvación contra Resplandor del amanecer y contra tus conjuros de fuego o radiantes. Usos: mod. Sab (mín. 1) por descanso largo."},"✦ Dominio de la Vida":{"conjuros del dominio de la vida":"Siempre tienes preparados: nivel 3 — auxilio, bendición, curar heridas, restablecimiento menor; 5 — palabra de curación en masa, revivir; 7 — aura de vida, guarda contra la muerte; 9 — curar heridas en masa, restablecimiento mayor.","discípulo de la vida":"Tus conjuros de curación lanzados con espacio curan además 2 + nivel del espacio.","preservar vida":"Acción de magia, gastando un uso de Canalizar divinidad: repartes 5 × tu nivel de clérigo PG entre criaturas maltrechas a 9 m (sin pasar de la mitad de sus PG máximos).","sanador bendito":"Justo después de curar a otra criatura con un conjuro lanzado con espacio, recuperas 2 + nivel del espacio.","sanación suprema":"En la curación de conjuros y Canalizar divinidad usas el máximo de cada dado."},"✦ Dominio del Engaño":{"bendición del embaucador":"Acción de magia: tú o una criatura voluntaria a 9 m o menos tenéis ventaja en Destreza (Sigilo) hasta tu siguiente descanso largo o hasta que vuelvas a usarla.","conjuros del dominio del engaño":"Siempre tienes preparados: nivel 3 — Disfrazarse, hechizar persona, invisibilidad, pasar sin rastro; nivel 5 — Indetectable, patrón hipnótico; nivel 7 — Confusión, puerta dimensional; nivel 9 — Alterar los recuerdos, dominar persona.","invocar duplicidad":"Acción adicional, gastando un uso de Canalizar divinidad: creas un duplicado ilusorio de ti en un espacio libre a 9 m o menos (1 minuto; acaba si lo disipas o quedas incapacitado). Mientras exista: ventaja al atacar a criaturas a 1,5 m o menos de ti y de la ilusión que puedan verla; puedes lanzar conjuros desde su espacio (usando tus sentidos); y como acción adicional la mueves hasta 9 m a un espacio que veas a 36 m o menos.","transposición del embaucador":"Cada vez que uses una acción adicional para crear o mover la ilusión, puedes teletransportarte intercambiando tu posición con ella.","duplicidad mejorada":"Tú y tus aliados tenéis ventaja al atacar a criaturas a 1,5 m o menos de la ilusión. Cuando la ilusión desaparece, tú o una criatura a 1,5 m o menos de ella recuperáis PG iguales a tu nivel de clérigo."},"✦ Círculo de la Luna":{"conjuros del círculo de la luna":"Siempre tienes preparados: nivel 3 — Curar heridas, rayo de luna, voluta estelar; nivel 5 — Conjurar animales; nivel 7 — Fuente de luz lunar; nivel 9 — Curar heridas en masa. Puedes lanzar estos conjuros incluso con Forma salvaje.","formas del círculo":"Con Forma salvaje: VD máximo = nivel de druida ÷ 3; tu CA es 13 + mod. Sab si supera la de la bestia; y ganas PG temporales iguales al triple de tu nivel de druida.","formas del círculo mejoradas":"En Forma salvaje tus ataques pueden causar su daño normal o radiante (eliges al acertar) y sumas tu mod. Sab a las tiradas de salvación de Constitución.","paso de la luz lunar":"Acción adicional: te teletransportas hasta 9 m a un espacio libre que veas y tienes ventaja en tu siguiente ataque de ese turno. Usos: mod. Sab (mín. 1) por descanso largo; puedes recuperar un uso gastando un espacio de nivel 2+.","forma lunar":"Una vez por turno, en Forma salvaje, causas 2d10 de daño radiante extra a un objetivo que aciertes. Además, con Paso de la luz lunar puedes llevar a una criatura voluntaria a 3 m o menos, que aparece a 3 m o menos de tu destino."},"✦ Círculo de la Tierra":{"ayuda de la tierra":"Acción de magia, gastando un uso de Forma salvaje: esfera de 3 m de radio a 18 m; las criaturas que elijas hacen salvación de Con o sufren 2d6 necrótico (mitad si superan), y una criatura que elijas en ella recupera 2d6 PG (3d6 en nivel 10, 4d6 en 14).","conjuros del círculo de la tierra":"Tras un descanso largo eliges terreno y tienes preparados sus conjuros de tu nivel e inferiores. Árido: 3 contorno borroso, descarga de fuego, manos ardientes; 5 bola de fuego; 7 marchitar; 9 muro de piedra. Polar: 3 inmovilizar persona, nube de oscurecimiento, rayo de escarcha; 5 tormenta de aguanieve; 7 tormenta de hielo; 9 cono de frío. Templado: 3 agarre electrizante, dormir, paso brumoso; 5 relámpago; 7 libertad de movimiento; 9 paso arbóreo. Tropical: 3 rayo nauseabundo, salpicadura ácida, telaraña; 5 nube apestosa; 7 polimorfar; 9 plaga de insectos.","recuperación natural":"Una vez por descanso largo lanzas sin espacio un conjuro de nivel 1+ de tu círculo. Además, una vez por descanso largo, tras un descanso corto recuperas espacios cuyos niveles sumen hasta la mitad de tu nivel de druida (redondeando arriba), ninguno de nivel 6+.","protección de la naturaleza":"Inmunidad a envenenado y resistencia según tu terreno: árido fuego, polar frío, templado relámpago, tropical veneno.","santuario de la naturaleza":"Acción de magia, gastando un uso de Forma salvaje: cubo de 4,5 m a 36 m durante 1 minuto; tú y tus aliados dentro tenéis cobertura media y tus aliados tu resistencia de Protección de la naturaleza. Acción adicional: lo mueves hasta 18 m."},"✦ Círculo de las Estrellas":{"forma estelar":"Acción adicional, gastando un uso de Forma salvaje: en vez de transformarte en bestia adoptas forma estelar 10 minutos (luz brillante 3 m y tenue 3 m más). Eliges constelación: Arquero (al activarla y como acción adicional en tus turnos, ataque de conjuro a distancia a 18 m: 1d8 + mod. Sab radiante); Cáliz (al gastar un espacio en un conjuro que cure, tú u otra criatura a 9 m o menos recuperáis 1d8 + mod. Sab PG); Dragón (en pruebas de Int o Sab y tiradas de salvación de Con para mantener la concentración, un 9 o menos en el d20 cuenta como 10).","mapa estelar":"Tienes un mapa estelar (objeto Diminuto, sirve de canalizador mágico). Mientras lo sostienes tienes preparados guía y saeta guía, y puedes lanzar saeta guía sin espacio tantas veces como tu mod. Sab (mín. 1) por descanso largo. Si lo pierdes, lo recreas con una ceremonia de 1 hora durante un descanso.","presagio cósmico":"Tras cada descanso largo tira un dado. Par (Fortuna): reacción para sumar 1d6 a una prueba con d20 de una criatura que veas a 9 m o menos. Impar (Desdicha): reacción para restar 1d6. Usos: mod. Sab (mín. 1) por descanso largo.","constelaciones centelleantes":"El 1d8 del Arquero y del Cáliz pasa a 2d8; con el Dragón activo tienes velocidad volando de 6 m y puedes levitar. Al inicio de cada turno en forma estelar puedes cambiar de constelación.","colmado de luz estelar":"En forma estelar tienes resistencia al daño contundente, cortante y perforante."},"✦ Círculo del Mar":{"conjuros del círculo del mar":"Siempre tienes preparados: nivel 3 — Hacer añicos, nube de oscurecimiento, ola atronadora, ráfaga de viento, rayo de escarcha; nivel 5 — Relámpago, respirar bajo el agua; nivel 7 — Controlar agua, tormenta de hielo; nivel 9 — Conjurar elemental, inmovilizar monstruo.","ira de los mares":"Acción adicional, gastando un uso de Forma salvaje: emanación de espuma de 1,5 m a tu alrededor durante 10 minutos. Al crearla y como acción adicional en tus turnos siguientes, eliges una criatura que veas dentro: salvación de Constitución contra tu CD o sufre tantos d6 de frío como tu mod. Sab (mín. 1) y, si es Grande o menor, es empujada hasta 4,5 m.","afinidad acuática":"La emanación de Ira de los mares pasa a 3 m y ganas velocidad nadando igual a tu velocidad.","nacido de la tempestad":"Mientras Ira de los mares está activa: resistencia al frío, relámpago y trueno, y velocidad volando igual a tu velocidad.","obsequio oceánico":"Puedes crear la emanación de Ira de los mares alrededor de una criatura voluntaria a 18 m o menos (usa tu CD y tu mod. Sab), o alrededor de ti y de ella gastando dos usos de Forma salvaje."},"✦ Acechador en la Penumbra":{"conjuros de acechador en la penumbra":"Siempre tienes preparados: nivel 3 — Disfrazarse; nivel 5 — Truco de la cuerda; nivel 9 — Terror; nivel 13 — Invisibilidad mejorada; nivel 17 — Apariencia.","emboscador pavoroso":"Sumas tu mod. Sab a la iniciativa. Golpe pavoroso: una vez por turno, al acertar con un arma, 2d6 de daño psíquico extra (usos: mod. Sab, mín. 1, por descanso largo). Salto emboscador: en tu primer turno de cada combate tu velocidad aumenta 3 m.","visión en la umbra":"Visión en la oscuridad 18 m (o +18 m si ya la tenías). En oscuridad total eres invisible para las criaturas que dependan de visión en la oscuridad para verte.","mente de hierro":"Competencia en tiradas de salvación de Sabiduría; si ya la tenías, en Inteligencia o Carisma (a tu elección).","oleada del acechador":"El Golpe pavoroso pasa a 2d8 y, al usarlo, añades uno de estos efectos: Ataque súbito (otro ataque con la misma arma contra una criatura distinta a 1,5 m o menos del objetivo) o Terror masivo (el objetivo y las criaturas a 3 m o menos hacen salvación de Sabiduría contra tu CD o quedan asustadas hasta el inicio de tu siguiente turno).","esquiva de las sombras":"Reacción cuando una criatura te ataca: le impones desventaja y, acierte o no, puedes teletransportarte hasta 9 m a un espacio libre que veas."},"✦ Cazador":{"el cazador y la presa":"Eliges (cambiable tras descanso corto o largo): Azote de colosos (una vez por turno, +1d8 al acertar con un arma a una criatura que no tenga todos sus PG) o Destructor de hordas (una vez por turno, al atacar con un arma, otro ataque con ella contra otra criatura a 1,5 m del objetivo).","sabiduría del cazador":"Sabes las inmunidades, resistencias y vulnerabilidades de la criatura marcada con tu marca del cazador.","tácticas defensivas":"Eliges (cambiable tras descanso corto o largo): Defensa contra ataques múltiples (quien te acierta tiene desventaja en sus demás ataques contra ti ese turno) o Escapar de la horda (los ataques de oportunidad contra ti tienen desventaja).","el cazador experto y la presa":"Una vez por turno, al dañar a la criatura marcada, aplicas también el daño extra de la marca a otra criatura que veas a 9 m de ella.","defensa de cazador experto":"Reacción al recibir daño: resistencia a ese daño y a los del mismo tipo hasta el final del turno."},"✦ Errante Feérico":{"conjuros de errante feérico":"Siempre tienes preparados: nivel 3 — hechizar persona; nivel 5 — paso brumoso; nivel 9 — invocar feérico; nivel 13 — puerta dimensional; nivel 17 — engañar.","glamur sobrenatural":"Sumas tu mod. Sab (mín. +1) a todas tus pruebas de Carisma y ganas competencia en Engaño, Interpretación o Persuasión (a elegir).","golpes pavorosos":"Al acertar con un arma causas 1d4 de daño psíquico extra (1d6 desde el nivel 11); cada objetivo solo puede sufrirlo una vez por turno.","giro seductor":"Ventaja en tiradas de salvación para evitar o terminar asustado o hechizado. Cuando tú o una criatura que veas a 36 m o menos superéis una de esas tiradas de salvación, puedes usar tu reacción para que otra criatura que veas a 36 m o menos haga salvación de Sabiduría contra tu CD o quede asustada o hechizada (eliges) 1 minuto, repitiendo la salvación al final de cada turno.","refuerzos feéricos":"Lanzas invocar feérico sin componentes materiales; una vez por descanso largo sin gastar espacio. Puedes lanzarlo sin concentración (dura entonces 1 minuto).","errante brumoso":"Lanzas paso brumoso sin espacio tantas veces como tu mod. Sab (mín. 1) por descanso largo, y al lanzarlo puedes llevar a una criatura voluntaria a 1,5 m o menos, que aparece a 1,5 m de tu destino."},"✦ Señor de las Bestias":{"compañero primigenio":"Tienes una bestia primigenia (amistosa, te obedece; desaparece si mueres). Actúa en tu turno; se mueve y reacciona sola, pero solo usa la acción de esquivar salvo que uses una acción adicional para ordenarle otra acción. También puedes sustituir uno de tus ataques de la acción de Atacar por su Golpe de bestia. Si estás incapacitado actúa libremente. Perfiles (CA 13 + tu mod. Sab; Golpe de bestia con tu modificador de ataque de conjuros): Tierra firme (PG 5 + 5 × nivel de explorador; 12 m y trepar 12 m; 1d8 + 2 + mod. Sab contundente, cortante o perforante; si recorrió 6 m en línea recta, +1d6 y derriba a Grande o menor). Mares (PG 5 + 5 × nivel; 1,5 m y nadar 18 m; anfibia; 1d6 + 2 + mod. Sab y el objetivo queda agarrado). Cielo (PG 4 + 4 × nivel; 3 m y volar 18 m; no provoca ataques de oportunidad al volar; 1d4 + 3 + mod. Sab cortante). Suma tu competencia a sus pruebas y tiradas de salvación. Si murió hace menos de 1 hora, la revives con una acción de magia y un espacio de conjuro (vuelve en 1 minuto con todos sus PG); tras un descanso largo puedes cambiarla por otra.","entrenamiento excepcional":"Cuando le das una orden con tu acción adicional, la bestia puede además Ayudar, Correr, Destrabarse o Esquivar con su acción adicional. Sus ataques pueden causar daño de fuerza o su tipo normal.","furia bestial":"Cuando le ordenas Golpe de bestia, lo hace dos veces. La primera vez en cada turno que acierta a una criatura afectada por tu marca del cazador, añade daño de fuerza igual al daño extra del conjuro.","compartir conjuros":"Cuando lanzas un conjuro que te tiene a ti como objetivo, puede afectar también a tu bestia si está a 9 m o menos."},"✦ Caballero Arcano":{"lanzamiento de conjuros":"Trucos: dos de mago (uno más en nivel 10); al subir de nivel puedes cambiar uno. Lanzas conjuros de mago con Inteligencia (canalizador arcano). Conjuros preparados por nivel de clase: 3 → 3; 4-6 → 4; 7 → 5; 8-9 → 6; 10 → 7; 11-12 → 8; 13 → 9; 14-15 → 10; 16-18 → 11; 19 → 12; 20 → 13. Espacios: nivel 3 → 2 de 1.º; 4-6 → 3 de 1.º; 7-9 → 4 de 1.º y 2 de 2.º; 10-12 → 4/3; 13-15 → 4/3/2; 16-18 → 4/3/3; 19-20 → 4/3/3/1. Recuperas espacios con un descanso largo; al subir de nivel puedes cambiar un conjuro preparado.","vínculo de guerra":"Ritual de 1 hora (puede ser en un descanso corto) para vincularte a un arma: no pueden desarmarte de ella salvo que estés incapacitado, y como acción adicional la invocas a tu mano si está en el mismo plano. Hasta dos armas vinculadas.","magia de guerra":"Al usar la acción de Atacar puedes sustituir uno de los ataques por un truco de mago de una acción.","golpe sobrenatural":"Cuando aciertas a una criatura con un arma, tiene desventaja en su siguiente salvación contra un conjuro tuyo antes del final de tu siguiente turno.","carga arcana":"Al usar Acción súbita puedes teletransportarte hasta 9 m a un espacio libre que veas, antes o después de la acción extra.","magia de guerra mejorada":"Al usar la acción de Atacar puedes sustituir dos de los ataques por un conjuro de mago de nivel 1 o 2 de una acción."},"✦ Campeón":{"atleta sobresaliente":"Ventaja en iniciativa y Atletismo. Justo después de un crítico, te mueves la mitad de tu velocidad sin provocar ataques de oportunidad.","crítico mejorado":"Crítico con 19-20 en ataques con armas y sin armas.","estilo de combate adicional":"Otra dote de estilo de combate.","guerrero heroico":"En combate, si empiezas tu turno sin inspiración heroica, la obtienes.","crítico superior":"Crítico con 18-20 en ataques con armas y sin armas.","superviviente":"Ventaja en salvaciones contra muerte y un 18-20 cuenta como 20. Al inicio de cada turno, si estás maltrecho y con al menos 1 PG, recuperas 5 + mod. Con."},"✦ Guerrero Psiónico":{"poder psiónico":"Tienes dados de energía psiónica: 4d6 (nivel 3), 6d8 (5), 8d8 (9), 8d10 (11), 10d10 (13), 12d12 (17). Recuperas uno con un descanso corto y todos con uno largo. Campo protector: reacción cuando tú o una criatura que veas a 9 m o menos recibís daño; gasta un dado y reduce el daño en el resultado + mod. Int (mín. 1). Golpe psiónico: una vez por turno, justo tras acertar con un arma a un objetivo a 9 m o menos, gasta un dado y causa el resultado + mod. Int de daño de fuerza. Movimiento telequinético: acción de magia; mueves un objeto suelto Grande o menor o una criatura voluntaria (no tú) hasta 9 m, o atraes/alejas un objeto Diminuto de tu mano; una vez por descanso corto o largo, o gastando un dado.","adepto telequinético":"Empujón telequinético: al causar daño con Golpe psiónico, el objetivo hace salvación de Fuerza (CD 8 + mod. Int + competencia) o queda derribado o lo desplazas hasta 3 m en horizontal. Salto psiónico: acción adicional, velocidad volando igual al doble de tu velocidad hasta final de turno (una vez por descanso corto o largo, o gastando un dado).","mente robusta":"Resistencia al daño psíquico. Si empiezas tu turno asustado o hechizado, puedes gastar un dado de energía psiónica para terminar esos efectos.","bastión de fuerza":"Acción adicional: hasta tantas criaturas como tu mod. Int (mín. 1), tú incluido, a 9 m o menos tienen cobertura media durante 1 minuto o hasta que quedes incapacitado. Una vez por descanso largo, o gastando un dado.","maestro telequinético":"Siempre tienes telequinesis preparada; la lanzas sin espacio ni componentes con Inteligencia (una vez por descanso largo, o gastando un dado). Mientras te concentras en ella, en cada turno puedes hacer un ataque con arma como acción adicional."},"✦ Maestro del Combate":{"estudioso de la guerra":"Competencia con un tipo de herramientas de artesano y en una habilidad de la lista de guerrero de nivel 1.","supremacía en combate":"Aprendes 3 maniobras (2 más en los niveles 7, 10 y 15; al aprender puedes cambiar una). Tienes 4 dados de supremacía d8 (5 en nivel 7, 6 en nivel 15); se recuperan con un descanso corto o largo. Una maniobra por ataque. CD de salvación: 8 + mod. Fue o Des + competencia. Maniobras: Arremetida (acción adicional: dado + Correr; si te mueves 1,5 m en línea recta y aciertas, suma el dado al daño). Ataque amenazador (+dado al daño; salvación Sab o asustado hasta el final de tu siguiente turno). Ataque de barrido (al acertar cuerpo a cuerpo, otra criatura a 1,5 m del objetivo y a tu alcance sufre el dado si el ataque la hubiera acertado). Ataque preciso (al fallar, suma el dado a la tirada). Ataque provocador (+dado; salvación Sab o desventaja al atacar a otros que no seas tú). Ataque y derribo (+dado; Grande o menor, salvación Fue o derribado). Ataque y desarme (+dado; salvación Fue o suelta un objeto). Ataque y distracción (+dado; el siguiente ataque de otro contra él tiene ventaja). Ataque y empujón (+dado; Grande o menor, salvación Fue o empujado 4,5 m). Ataque y maniobra (+dado; un aliado usa su reacción para moverse media velocidad sin provocar al objetivo). Cambio de posición ventajoso (intercambias posición con una criatura voluntaria adyacente sin provocar; tú o ella sumáis el dado a la CA). Contraataque (reacción cuando fallan un ataque cuerpo a cuerpo contra ti: atacas y sumas el dado al daño). Emboscada (+dado a Sigilo o iniciativa). Evaluación táctica (+dado a Historia, Investigación o Perspicacia). Finta (acción adicional: ventaja en tu siguiente ataque contra una criatura adyacente; si acierta, +dado al daño). Juego de pies evasivo (acción adicional: Destrabarse y +dado a la CA). Orden de ataque (renuncias a un ataque: un aliado ataca con su reacción y suma el dado al daño). Parada (reacción al recibir daño cuerpo a cuerpo: reduce el daño en el dado + mod. Fue o Des). Presencia imponente (+dado a Interpretación, Intimidación o Persuasión). Reagrupar (acción adicional: un aliado a 9 m gana PG temporales = dado + mitad de tu nivel de guerrero).","conoce a tu enemigo":"Acción adicional: sabes si una criatura que ves a 9 m o menos tiene inmunidades, resistencias o vulnerabilidades, y cuáles. Una vez por descanso largo, o gastando un dado de supremacía.","supremacía en combate mejorada":"Tus dados de supremacía pasan a d10.","incansable":"Una vez por turno, al usar una maniobra puedes tirar 1d8 y usar ese resultado en vez de gastar un dado de supremacía.","supremacía en combate definitiva":"Tus dados de supremacía pasan a d12."},"✦ Hechicería Aberrante":{"conjuros psiónicos":"Siempre tienes preparados: nivel 3 — brazos de Hadar, calmar emociones, detectar pensamientos, fragmento mental, susurros discordantes; nivel 5 — hambre de Hadar, recado; nivel 7 — invocar aberración, tentáculos negros de Evard; nivel 9 — enlace telepático de Rary, telequinesis.","habla telepática":"Acción adicional: enlace telepático con una criatura que veas a 9 m o menos; os comunicáis hasta 1,5 km × tu mod. Car (mín. 1,5 km) en un idioma común, durante tantos minutos como tu nivel de hechicero (acaba si enlazas con otra).","defensas psíquicas":"Resistencia al daño psíquico y ventaja en tiradas de salvación para evitar o terminar asustado o hechizado.","hechicería psiónica":"Puedes lanzar tus Conjuros psiónicos de nivel 1+ gastando puntos de hechicería iguales a su nivel en vez de un espacio; así no requieren componentes verbales, somáticos ni materiales (salvo los que se consumen o tienen coste).","revelación en carne":"Acción adicional: gastas 1 o más puntos de hechicería y alteras tu cuerpo 10 minutos; un beneficio por punto: Adaptación acuática (nadar al doble de tu velocidad y respirar bajo el agua); Movimiento anélido (pasas por huecos de 2,5 cm y gastas 1,5 m de movimiento para librarte de agarres o ataduras no mágicas); Ver lo invisible (ves criaturas invisibles a 18 m sin cobertura completa); Vuelo brillante (volar a tu velocidad y levitar).","implosión deformadora":"Acción de magia: te teletransportas a un espacio libre que veas a 36 m o menos; cada criatura a 9 m o menos del punto de partida hace salvación de Fuerza contra tu CD: si falla sufre 3d10 de fuerza y es arrastrada hacia ese punto; si supera, la mitad. Una vez por descanso largo, o gastando 5 puntos de hechicería."},"✦ Hechicería de Magia Salvaje":{"mareas del caos":"Te das ventaja en una prueba con d20 antes de tirar. Para volver a usarlo debes lanzar un conjuro de hechicero con un espacio (lo que provoca una tirada automática en la tabla de sobrecarga) o terminar un descanso largo.","sobrecarga de magia salvaje":"Una vez por turno, justo después de lanzar un conjuro de hechicero con un espacio, puedes tirar 1d20: con un 20 tiras en la tabla «Sobrecarga de magia salvaje» (1d100, en el capítulo del hechicero del Manual del Jugador). Si el efecto es un conjuro, no le afecta tu Metamagia.","doblegar la suerte":"Reacción, justo después de que otra criatura que veas tire una prueba con d20: gastas 1 punto de hechicería y tiras 1d4 para sumarlo o restarlo a su resultado.","caos controlado":"Cuando tiras en la tabla de sobrecarga de magia salvaje, tiras dos veces y eliges el resultado.","sobrecarga domada":"Una vez por descanso largo, justo después de lanzar un conjuro de hechicero con un espacio, eliges un efecto de la tabla de sobrecarga en vez de tirar (cualquiera salvo la última fila; si implica tirada, la haces)."},"✦ Hechicería Dracónica":{"conjuros dracónicos":"Siempre tienes preparados: nivel 3 — aliento de dragón, alterar el propio aspecto, orbe cromático, orden imperiosa; 5 — terror, volar; 7 — hechizar monstruo, ojo arcano; 9 — conocer las leyendas, invocar dragón.","resistencia dracónica":"+3 PG máximos y +1 por cada nivel de hechicero posterior. Sin armadura, tu CA base es 10 + mod. Des + mod. Car.","afinidad elemental":"Eliges ácido, frío, fuego, relámpago o veneno: resistencia a ese tipo y sumas tu mod. Car a una tirada de daño de tus conjuros de ese tipo.","alas de dragón":"Acción adicional: alas durante 1 hora, velocidad volando de 18 m. Una vez por descanso largo, o gastando 3 puntos de hechicería.","compañero dragón":"Lanzas invocar dragón sin componente material; una vez por descanso largo sin espacio; puedes lanzarlo sin concentración (dura entonces 1 minuto)."},"✦ Hechicería Mecánica":{"conjuros mecánicos":"Siempre tienes preparados: nivel 3 — alarma, auxilio, protección contra el bien y el mal, restablecimiento menor; nivel 5 — disipar magia, protección contra energía; nivel 7 — invocar autómata, libertad de movimiento; nivel 9 — muro de fuerza, restablecimiento mayor.","restablecer equilibrio":"Reacción: cuando una criatura que veas a 18 m o menos vaya a tirar un d20 con ventaja o desventaja, anulas ambas. Usos: mod. Car (mín. 1) por descanso largo.","bastión de la ley":"Acción de magia: gastas de 1 a 5 puntos de hechicería y das a ti o a una criatura que veas a 9 m o menos una protección de tantos d8 como puntos gastes. Al recibir daño, la criatura puede gastar dados, tirarlos y restar el resultado. Dura hasta tu siguiente descanso largo o hasta que vuelvas a usarlo.","trance de orden":"Acción adicional: durante 1 minuto los ataques contra ti no pueden tener ventaja y, en tus pruebas con d20, un 9 o menos cuenta como 10. Una vez por descanso largo, o gastando 5 puntos de hechicería.","cabalgata mecánica":"Acción de magia: espíritus del orden en un cubo de 9 m desde ti: repartes hasta 100 PG de curación entre las criaturas que elijas, se reparan los objetos dañados dentro y terminan los conjuros de nivel 6 o menos sobre criaturas u objetos que elijas. Una vez por descanso largo, o gastando 7 puntos de hechicería."},"✦ Abjurador":{"experto en abjuración":"Añades gratis a tu libro dos conjuros de abjuración de nivel 2 o menos, y uno más cada vez que obtienes acceso a un nuevo nivel de espacios.","salvaguarda arcana":"Al lanzar un conjuro de abjuración con un espacio puedes crear una salvaguarda sobre ti hasta tu siguiente descanso largo, con PG máximos = 2 × nivel de mago + mod. Int. Absorbe el daño que recibirías (aplica antes tus resistencias); el exceso te llega a ti. Cada conjuro de abjuración con espacio le devuelve 2 × nivel del espacio; también puedes gastar un espacio como acción adicional para lo mismo. Solo puedes crearla una vez por descanso largo.","salvaguarda proyectada":"Reacción: cuando una criatura que veas a 9 m o menos recibe daño, tu salvaguarda arcana lo absorbe por ella.","rompeconjuros":"Siempre tienes preparados contrahechizo y disipar magia. Puedes lanzar disipar magia como acción adicional sumando tu competencia a la prueba, y si cualquiera de los dos falla al neutralizar un conjuro, no gastas el espacio.","resistencia a conjuros":"Ventaja en tiradas de salvación contra conjuros y resistencia al daño de conjuros."},"✦ Adivino":{"experto en adivinación":"Añades gratis a tu libro dos conjuros de adivinación de nivel 2 o menos, y uno más cada vez que obtienes acceso a un nuevo nivel de espacios.","presagio":"Tras cada descanso largo tira 2d20 y anota los resultados. Antes de una prueba con d20 tuya o de una criatura que veas, puedes sustituir la tirada por uno de esos resultados (una vez por turno; cada resultado se usa una vez; los no usados se pierden al siguiente descanso largo).","adivino avezado":"Al lanzar un conjuro de adivinación con un espacio de nivel 2+, recuperas un espacio gastado de nivel inferior (máximo nivel 5).","el tercer ojo":"Acción adicional, hasta que empieces un descanso: eliges leer cualquier idioma, lanzar ver invisibilidad sin espacio, o visión en la oscuridad 36 m. Una vez por descanso corto o largo.","presagio mayor":"Presagio tira 3d20 en vez de 2d20."},"✦ Evocador":{"experto en evocación":"Añades gratis a tu libro dos conjuros de evocación de nivel 2 o inferior, y uno más cada vez que accedes a un nuevo nivel de espacios.","truco potente":"Si fallas el ataque de un truco de daño o el objetivo supera la salvación, recibe la mitad del daño (sin otros efectos).","esculpir conjuros":"Al lanzar un conjuro de evocación, eliges 1 + nivel del conjuro criaturas que veas: superan automáticamente la salvación y no reciben daño si superarla da mitad.","evocación potenciada":"Sumas tu mod. Int a una tirada de daño de tus conjuros de mago de evocación.","sobrecanalizar":"Al lanzar un conjuro de mago de daño con un espacio de nivel 1-5, causas el daño máximo ese turno. La primera vez por descanso largo es gratis; después sufres 2d12 necrótico por nivel del espacio (ignora resistencia e inmunidad), +1d12 por nivel en cada uso adicional."},"✦ Ilusionista":{"experto en ilusionismo":"Añades gratis a tu libro dos conjuros de ilusionismo de nivel 2 o menos, y uno más cada vez que obtienes acceso a un nuevo nivel de espacios.","ilusiones mejoradas":"Tus conjuros de ilusionismo no necesitan componentes verbales y, si tienen alcance de 3 m o más, este aumenta 18 m. Conoces ilusión menor (u otro truco de mago si ya la tenías, sin contar para el límite) y puedes lanzarla como acción adicional creando sonido e imagen a la vez.","criaturas fantasmales":"Siempre tienes preparados invocar bestia e invocar feérico y puedes lanzarlos como ilusionismo (aspecto espectral). Una vez por descanso largo cada uno, puedes lanzarlos así sin espacio; entonces la criatura tiene la mitad de PG.","yo ilusorio":"Reacción cuando te aciertan: un doble ilusorio hace que el ataque falle. Una vez por descanso corto o largo, o gastando un espacio de nivel 2+ (sin acción).","realidad ilusoria":"Al lanzar un conjuro de ilusionismo con un espacio, como acción adicional mientras dure puedes hacer real durante 1 minuto un objeto no mágico e inanimado de la ilusión (no puede causar daño ni estados)."},"✦ Guerrero de la Mano Abierta":{"técnica de la mano abierta":"Al acertar un ataque de Ráfaga de golpes, eliges: Derribar (salvación de Des o derribado), Desconcertar (sin ataques de oportunidad hasta el inicio de su siguiente turno) o Empujar (salvación de Fue o empujado hasta 4,5 m).","plenitud de cuerpo":"Acción adicional: recuperas un dado de Artes marciales + mod. Sab (mín. 1). Usos: mod. Sab (mín. 1) por descanso largo.","paso veloz":"Tras usar una acción adicional que no sea Paso del viento, puedes usar también Paso del viento.","palma estremecedora":"Al acertar un ataque sin armas, gastas 4 puntos: vibraciones durante tantos días como tu nivel de monje (una criatura a la vez). Con una acción, o renunciando a un ataque de la acción de Atacar (en el mismo plano), las activas: salvación de Con, 10d12 de fuerza (mitad si supera). Puedes terminarlas sin daño."},"✦ Guerrero de la Misericordia":{"instrumentos de misericordia":"Competencia en Medicina, Perspicacia y útiles de herborista.","mano de aflicción":"Una vez por turno, al acertar y dañar con un ataque sin armas, gastas 1 punto de concentración para causar daño necrótico extra igual a tu dado de Artes marciales + mod. Sab.","mano de curación":"Acción de magia, gastando 1 punto de concentración: tocas a una criatura y recupera tu dado de Artes marciales + mod. Sab PG. Al usar Ráfaga de golpes puedes sustituir uno de los ataques por esta curación sin gastar el punto.","toque de galeno":"Mano de aflicción también puede envenenar al objetivo hasta el final de tu siguiente turno. Mano de curación también puede terminar uno de estos estados: aturdido, cegado, ensordecido, envenenado o paralizado.","ráfaga de curación y aflicción":"Con Ráfaga de golpes puedes sustituir cada ataque por una Mano de curación sin gastar puntos, y aplicar Mano de aflicción a un ataque de la ráfaga sin gastar punto (máx. una vez por turno). Usos: mod. Sab (mín. 1) por descanso largo.","mano de misericordia suprema":"Acción de magia, gastando 5 puntos de concentración: tocas el cadáver de una criatura muerta hace menos de 24 horas y vuelve a la vida con 4d10 + mod. Sab PG, sin los estados aturdido, cegado, ensordecido, envenenado o paralizado. Una vez por descanso largo."},"✦ Guerrero de la Sombra":{"artes sombrías":"Conoces ilusión menor (Sabiduría). Gastando 1 punto de concentración lanzas oscuridad sin componentes; ves dentro de ella y, al inicio de cada uno de tus turnos, puedes mover la zona a un punto a 18 m o menos. Visión en la oscuridad 18 m (o +18 m).","paso entre sombras":"Acción adicional, estando en luz tenue u oscuridad: te teletransportas hasta 18 m a un espacio libre que veas también en luz tenue u oscuridad, y tienes ventaja en tu siguiente ataque cuerpo a cuerpo de ese turno.","paso entre sombras mejorado":"Gastando 1 punto de concentración ignoras el requisito de luz tenue u oscuridad, y como parte de esa acción adicional haces un ataque sin armas justo después de teletransportarte.","capa de sombras":"Acción de magia en luz tenue u oscuridad, gastando 3 puntos de concentración: durante 1 minuto (o hasta quedar incapacitado o terminar tu turno en luz brillante) eres invisible, atraviesas espacios ocupados como terreno difícil y usas Ráfaga de golpes sin gastar puntos."},"✦ Guerrero de los Elementos":{"armonía con los elementos":"Al inicio de tu turno gastas 1 punto de concentración: 10 minutos (o hasta quedar incapacitado) tus ataques sin armas tienen +3 m de alcance y pueden causar ácido, frío, fuego, relámpago o trueno; si lo haces, el objetivo hace salvación de Fuerza o lo mueves hasta 3 m hacia ti o lejos de ti.","manipular los elementos":"Conoces el truco elementalismo (Sabiduría).","explosión elemental":"Acción de magia, gastando 2 puntos de concentración: esfera de 6 m de radio a 36 m o menos; salvación de Destreza o daño (ácido, frío, fuego, relámpago o trueno, a elegir) igual a 3 tiradas de tu dado de Artes marciales; mitad si superan.","paso de los elementos":"Con Armonía activa tienes velocidad nadando y volando iguales a tu velocidad.","paradigma elemental":"Con Armonía activa: una vez por turno, +1 dado de Artes marciales de daño a un ataque sin armas; al usar Paso del viento ganas +6 m de velocidad y dañas (dado de Artes marciales, tipo elemental a elegir) a las criaturas que elijas al pasar a 1,5 m de ellas (una vez por criatura y turno); y resistencia a un tipo elemental, que puedes cambiar al inicio de cada turno."},"✦ Juramento de Entrega":{"arma sagrada":"Al usar la acción de Atacar, gastas un uso de Canalizar divinidad: durante 10 minutos un arma cuerpo a cuerpo que sostienes suma tu mod. Car (mín. +1) al ataque, puede causar daño radiante y da luz brillante 6 m (tenue 6 m más). Termina si sueltas el arma.","conjuros del juramento de entrega":"Siempre tienes preparados: nivel 3 — escudo de fe, protección contra el bien y el mal; nivel 5 — auxilio, zona de la verdad; nivel 9 — disipar magia, señal de esperanza; nivel 13 — guardián de la fe, libertad de movimiento; nivel 17 — comunión, golpe flamígero.","aura de entrega":"Tú y tus aliados en tu Aura de protección sois inmunes a hechizado.","castigo protector":"Al lanzar castigo divino, tú y tus aliados en tu Aura de protección tenéis cobertura media hasta el inicio de tu siguiente turno.","halo sagrado":"Acción adicional, 10 minutos: los enemigos que empiecen su turno en tu aura sufren radiante igual a mod. Car + competencia; el aura da luz solar brillante; ventaja en tus salvaciones contra infernales y muertos vivientes. Una vez por descanso largo, o gastando un espacio de nivel 5."},"✦ Juramento de Gloria":{"atleta sin parangón":"Acción adicional, gastando un uso de Canalizar divinidad: durante 1 hora tienes ventaja en Fuerza (Atletismo) y Destreza (Acrobacias) y tus saltos de longitud y altura aumentan 3 m (gastando movimiento).","castigo inspirador":"Justo después de lanzar castigo divino, gastas un uso de Canalizar divinidad y repartes 2d8 + tu nivel de paladín PG temporales entre las criaturas que elijas a 9 m o menos (tú incluido).","conjuros del juramento de gloria":"Siempre tienes preparados: nivel 3 — heroísmo, saeta guía; nivel 5 — arma mágica, potenciar característica; nivel 9 — acelerar, protección contra energía; nivel 13 — compulsión, libertad de movimiento; nivel 17 — conocer las leyendas, presencia regia de Yolande.","aura de celeridad":"Tu velocidad aumenta 3 m. Un aliado que entre por primera vez en un turno en tu Aura de protección, o empiece su turno en ella, gana +3 m de velocidad hasta el final de su siguiente turno.","defensa gloriosa":"Reacción cuando un ataque os acierta a ti o a una criatura que veas a 3 m o menos: sumas tu mod. Car (mín. +1) a su CA contra ese ataque; si falla, puedes atacar con un arma al atacante si está a tu alcance. Usos: mod. Car (mín. 1) por descanso largo.","leyenda viviente":"Acción adicional, 10 minutos: ventaja en todas las pruebas de Carisma; una vez por turno, si fallas un ataque con arma puedes hacer que acierte; y si fallas una salvación, puedes repetirla con tu reacción. Una vez por descanso largo, o gastando un espacio de nivel 5."},"✦ Juramento de los Antiguos":{"conjuros del juramento de los antiguos":"Siempre tienes preparados: nivel 3 — Golpe apresador, hablar con los animales; nivel 5 — Paso brumoso, rayo de luna; nivel 9 — Crecimiento vegetal, protección contra energía; nivel 13 — Piel pétrea, tormenta de hielo; nivel 17 — Comunión con la naturaleza, paso arbóreo.","ira de la naturaleza":"Acción de magia, gastando un uso de Canalizar divinidad: las criaturas que elijas que veas a 4,5 m o menos hacen salvación de Fuerza o quedan apresadas 1 minuto (repiten la salvación al final de cada turno).","aura de salvaguarda":"Tú y tus aliados dentro de tu Aura de protección tenéis resistencia al daño necrótico, psíquico y radiante.","centinela imperecedero":"Cuando caes a 0 PG sin morir en el acto, puedes quedarte a 1 PG y recuperar tres veces tu nivel de paladín (una vez por descanso largo). Además, no envejeces por medios mágicos y tu envejecimiento deja de notarse.","campeón ancestral":"Acción adicional, 1 minuto: puedes lanzar conjuros de una acción como acción adicional; los enemigos en tu aura tienen desventaja en tiradas de salvación contra tus conjuros y tu Canalizar divinidad; y recuperas 10 PG al inicio de cada turno. Una vez por descanso largo, o gastando un espacio de nivel 5."},"✦ Juramento de Venganza":{"conjuros del juramento de venganza":"Siempre tienes preparados: nivel 3 — Marca del cazador, perdición; nivel 5 — Inmovilizar persona, paso brumoso; nivel 9 — Acelerar, protección contra energía; nivel 13 — Destierro, puerta dimensional; nivel 17 — Escudriñar, inmovilizar monstruo.","voto de enemistad":"Al usar la acción de Atacar, gastas un uso de Canalizar divinidad contra una criatura que veas a 9 m o menos: ventaja en tus ataques contra ella durante 1 minuto o hasta que vuelvas a usarlo. Si cae a 0 PG antes, puedes trasladar el voto a otra criatura a 9 m o menos (sin acción).","vengador implacable":"Cuando aciertas un ataque de oportunidad, reduces la velocidad del objetivo a 0 hasta el final del turno y puedes moverte hasta la mitad de tu velocidad como parte de esa reacción sin provocar ataques de oportunidad.","espíritu vengativo":"Reacción, justo después de que la criatura de tu Voto de enemistad haga una tirada de ataque (acierte o falle): un ataque cuerpo a cuerpo contra ella si está a tu alcance.","ángel vengador":"Acción adicional, 10 minutos: alas espectrales (volar 18 m y levitar) y aura aterradora — los enemigos que empiecen su turno en tu Aura de protección hacen salvación de Sabiduría o quedan asustados 1 minuto o hasta recibir daño, y los ataques contra ellos tienen ventaja. Una vez por descanso largo, o gastando un espacio de nivel 5."},"✦ Asesino":{"asesinar":"Ventaja en iniciativa. En el primer asalto de cada combate tienes ventaja al atacar a criaturas que aún no hayan actuado, y si tu Ataque furtivo acierta en ese asalto el objetivo recibe daño extra (del tipo del arma) igual a tu nivel de pícaro.","herramientas de asesino":"Ganas útiles de envenenador y útiles para disfrazarse, con competencia en ambos.","pericia en infiltrarse":"Imitación magistral: tras estudiar al menos 1 hora el habla o la letra de alguien, las imitas a la perfección. Puntería ambulante: Puntería certera no reduce tu velocidad a 0.","envenenar armas":"Cuando usas la opción Veneno de Golpe astuto, si el objetivo falla la salvación también recibe 2d6 de veneno, que ignora la resistencia al veneno.","golpe mortal":"Si aciertas con Ataque furtivo en el primer asalto de un combate, el objetivo hace salvación de Constitución (CD 8 + mod. Des + competencia) o el daño de ese ataque se duplica."},"✦ Embaucador Arcano":{"lanzamiento de conjuros":"Trucos: mano de mago y otros dos de mago (uno más en nivel 10); al subir de nivel puedes cambiar uno salvo mano de mago. Lanzas conjuros de mago con Inteligencia (canalizador arcano). Conjuros preparados por nivel de clase: 3 → 3; 4-6 → 4; 7 → 5; 8-9 → 6; 10 → 7; 11-12 → 8; 13 → 9; 14-15 → 10; 16-18 → 11; 19 → 12; 20 → 13. Espacios: nivel 3 → 2 de 1.º; 4-6 → 3 de 1.º; 7-9 → 4 de 1.º y 2 de 2.º; 10-12 → 4/3; 13-15 → 4/3/2; 16-18 → 4/3/3; 19-20 → 4/3/3/1. Recuperas espacios con un descanso largo; al subir de nivel puedes cambiar un conjuro preparado.","destreza con mano de mago":"Lanzas mano de mago como acción adicional y con la mano invisible; la controlas como acción adicional y puedes hacer con ella pruebas de Destreza (Juego de manos).","emboscada mágica":"Si eres invisible al lanzar un conjuro sobre una criatura, tiene desventaja en las tiradas de salvación contra ese conjuro durante ese turno.","embaucador versátil":"Al usar la opción Tropiezo de Golpe astuto, puedes aplicarla también a otra criatura a 1,5 m o menos de tu mano de mago.","ladrón de conjuros":"Reacción, justo después de que una criatura lance un conjuro que te afecte: salvación de Inteligencia contra tu CD; si falla, anulas el efecto sobre ti y, si es de nivel 1+ y de un nivel que puedas lanzar, lo tienes preparado 8 horas y ella no puede lanzarlo durante ese tiempo. Una vez por descanso largo."},"✦ Ladrón":{"balconero":"Velocidad trepando igual a tu velocidad. Calculas tus saltos con Destreza en vez de Fuerza.","manos rápidas":"Acción adicional: prueba de Juego de manos, usar herramientas de ladrón (abrir cerradura o desarmar trampa), o usar un objeto (acción de utilizar o de magia para un objeto mágico).","sigilo supremo":"Nueva opción de Golpe astuto — Ataque sigiloso (1d6): si eres invisible por esconderte, el ataque no te revela si terminas el turno tras cobertura tres cuartos o completa.","usar objetos mágicos":"Al gastar cargas de un objeto mágico, tira 1d6: con un 6 no se gastan. Usas cualquier pergamino con Inteligencia (trucos y nivel 1 sin prueba; mayores, Conocimiento arcano CD 10 + nivel o se destruye). Hasta cuatro objetos sintonizados.","reflejos de ladrón":"En el primer asalto de cada combate juegas dos turnos: en tu iniciativa y en tu iniciativa −10."},"✦ Rebanaalmas":{"cuchillas psíquicas":"Al usar la acción de Atacar o un ataque de oportunidad puedes crear en tu mano libre una cuchilla psíquica: arma sencilla cuerpo a cuerpo, 1d6 psíquico + mod., sutil, arrojadiza (18/36 m), maestría Molestar (no cuenta para tu límite). Tras atacar con ella, puedes atacar con una segunda cuchilla como acción adicional (1d4) si tienes la otra mano libre. Desaparecen tras el ataque.","poder psiónico":"Dados de energía psiónica: 4d6 (nivel 3), 6d8 (5), 8d8 (9), 8d10 (11), 10d10 (13), 12d12 (17); recuperas uno con un descanso corto y todos con uno largo. Don psirreforzado: si fallas una prueba con habilidad o herramienta en la que eres competente, suma un dado (solo se gasta si así tienes éxito). Susurros psíquicos: acción de magia; tú y hasta tantas criaturas que veas como tu competencia os comunicáis telepáticamente (1,5 km) durante tantas horas como saques en un dado; la primera vez tras un descanso largo es gratis, después cuesta un dado.","cuchillas del alma":"Golpes teledirigidos: si fallas con la cuchilla, tira un dado de energía psiónica y súmalo (solo se gasta si acierta). Teletransporte psíquico: acción adicional, gastas un dado y te teletransportas hasta 3 × resultado metros a un espacio que veas.","velo psíquico":"Acción de magia: invisible durante 1 hora o hasta que causes daño u obligues a una salvación. Una vez por descanso largo, o gastando un dado de energía psiónica.","desgarro mental":"Al causar daño de Ataque furtivo con una cuchilla psíquica, el objetivo hace salvación de Sabiduría (CD 8 + mod. Des + competencia) o queda aturdido 1 minuto (repite al final de cada turno). Una vez por descanso largo, o gastando tres dados de energía psiónica."},"Colegio de la Luna":{"conocimientos primigenios":"Aprendes druídico y un truco de druida (cuenta como de bardo y no ocupa hueco; puedes cambiarlo al subir de nivel). Competencia en una de: Medicina, Naturaleza, Percepción, Perspicacia, Supervivencia o Trato con animales.","inspiración lunar":"Eclipse inspirado: al dar un dado de Inspiración bárdica con tu acción adicional, puedes volverte invisible y teletransportarte hasta 9 m a un espacio libre que veas (invisible hasta tu siguiente turno o hasta que ataques, causes daño o lances un conjuro). Vitalidad lunar: una vez por turno, al curar con un conjuro, gastas un dado de Inspiración bárdica para sumar su resultado a la curación, y la velocidad de la criatura aumenta 3 m hasta el final de su siguiente turno.","bendición de la luz lunar":"Siempre tienes rayo de luna preparado. Una vez por descanso largo, al lanzarlo puedes brillar (luz tenue 1,5 m) mientras dure: cada vez que una criatura falle la salvación contra ese rayo, otra criatura que elijas a 18 m o menos recupera 2d4 PG.","esplendor del ocaso":"Luna llena: al usar Vitalidad lunar puedes tirar 1d6 en lugar de gastar un dado de Inspiración. Luna nueva: al usar Eclipse inspirado, la criatura que recibe el dado también puede volverse invisible y teletransportarse hasta 9 m con su reacción (invisible hasta el inicio de su siguiente turno)."},"Dominio del Conocimiento":{"bendiciones del conocimiento":"Competencia con un tipo de herramientas de artesano y en dos de: Conocimiento arcano, Historia, Naturaleza o Religión, con pericia en esas dos.","conjuros del dominio del conocimiento":"Siempre tienes preparados: nivel 3 — clavo mental, detectar magia, detectar pensamientos, entender idiomas, identificar, orden imperiosa; nivel 5 — disipar magia, don de lenguas, indetectable; nivel 7 — confusión, destierro, ojo arcano; nivel 9 — conocer las leyendas, escudriñar, estática sináptica.","magia mental":"Acción de magia, gastando un uso de Canalizar divinidad: lanzas uno de tus conjuros de adivinación de este dominio sin espacio y sin componentes materiales.","mente ilimitada":"Telepatía hasta 18 m con tantas criaturas a la vez como tu mod. Sab (mín. 1). Competencia en tiradas de salvación de Inteligencia (o en otra que no tengas si ya la tenías).","precognición divina":"Acción adicional: durante 1 hora tienes ventaja en las pruebas con d20. Una vez por descanso largo, o gastando un espacio de nivel 6+."},"Caminante Invernal":{"conjuros de caminante invernal":"Siempre tienes preparados: nivel 3 — cuchillo de hielo; 5 — inmovilizar persona; 9 — levantar maldición; 13 — tormenta de hielo; 17 — cono de frío.","escarcha del cazador":"Al lanzar marca del cazador ganas 1d10 + tu nivel de explorador PG temporales, y la criatura marcada no puede usar la acción de Destrabarse.","explorador gélido":"Tu daño de armas, conjuros y rasgos de explorador ignora la resistencia al frío. Una vez por turno, al acertar con un arma, +1d4 de frío (1d6 desde el nivel 11). Resistencia al daño de frío.","alma fortalecedora":"Acción de magia: hasta tantas criaturas que veas como tu mod. Sab (mín. 1) recuperan 1d10 + tu nivel de explorador PG y tienen ventaja contra asustado durante 1 hora. Una vez por descanso largo.","represalia escalofriante":"Reacción cuando una criatura te acierta: salvación de Sabiduría contra tu CD o queda aturdida (con velocidad 0) hasta el final de tu siguiente turno. Usos: mod. Sab (mín. 1) por descanso largo.","espectro congelado":"Al lanzar marca del cazador puedes adoptar forma gélida mientras dure el conjuro (una vez por descanso largo, o gastando un espacio de nivel 4+): inmunidad al frío; al adoptarla y al inicio de tus turnos, las criaturas que elijas a 4,5 m sufren 2d4 de frío; inmune a agarrado, apresado y derribado; atraviesas criaturas y objetos como terreno difícil (1d10 de fuerza si acabas dentro)."},"Abanderado":{"caballero emisario":"Puedes lanzar entender idiomas como ritual (Carisma). Competencia en Interpretación, Intimidación, Perspicacia o Persuasión. Aprendes un idioma, que puedes cambiar tras un descanso largo por otro que hayas oído, leído o visto signado en las últimas 24 horas.","recuperación grupal":"Al usar Tomar aliento, hasta tantos aliados como tu mod. Car (mín. 1) en una emanación de 9 m recuperan 1d4 + tu nivel de guerrero PG. Una vez por descanso corto o largo.","tácticas de equipo":"Los aliados que elijas con Recuperación grupal tienen ventaja en las pruebas con d20 hasta el inicio de tu siguiente turno.","arenga súbita":"Al usar Acción súbita, hasta tantos aliados como tu mod. Car (mín. 1) en una emanación de 9 m pueden usar su reacción para atacar con un arma o sin armas, o para moverse hasta la mitad de su velocidad sin provocar ataques de oportunidad.","resistencia compartida":"Reacción cuando un aliado que veas a 18 m o menos falla una salvación: gastas un uso de Indómito y la repite con un bonificador igual a tu nivel de guerrero.","comandante inspirador":"Recuperación grupal y Arenga súbita alcanzan 18 m. Inmunidad a asustado y hechizado."},"Hechicería del Fuego Mágico":{"conjuros del fuego mágico":"Siempre tienes preparados: nivel 3 — curar heridas, rayo abrasador, restablecimiento menor, saeta guía; 5 — aura de vitalidad, disipar magia; 7 — escudo de fuego, muro de fuego; 9 — golpe flamígero, restablecimiento mayor.","ráfaga de fuego mágico":"Una vez por turno, cuando gastes al menos 1 punto de hechicería como parte de una acción de magia o acción adicional: Fuego radiante (una criatura que veas a 9 m sufre 1d4 de fuego o radiante) o Llamas estimulantes (tú o una criatura que veas a 9 m ganáis 1d4 + mod. Car PG temporales).","absorber conjuros":"Siempre tienes contrahechizo preparado; cuando el objetivo falla la salvación contra tu contrahechizo, recuperas 1d4 puntos de hechicería.","fuego mágico perfeccionado":"Fuego radiante pasa a 1d8 y Llamas estimulantes suma además tu nivel de hechicero.","corona de fuego mágico":"Al usar Hechicería innata puedes potenciarla (una vez por descanso largo, o gastando 5 puntos): evasión ante conjuros y efectos mágicos de salvación para mitad de daño (salvo incapacitado); una vez por turno, al ser acertado, gastas hasta tantos dados de golpe como tu mod. Car y reduces el daño en lo que saques; y volar 18 m levitando."},"Hojacantante":{"canción de la hoja":"Acción adicional, sin armadura ni escudo: 1 minuto (termina si quedas incapacitado, te pones armadura o escudo o atacas a dos manos). Mientras dure: +mod. Int a la CA (mín. +1), +3 m de velocidad y ventaja en Destreza (Acrobacias); sumas tu mod. Int a las tiradas de salvación de Constitución para mantener la concentración; y puedes usar Inteligencia para atacar y dañar con armas con las que seas competente. Usos: mod. Int (mín. 1) por descanso largo, y recuperas uno al usar Recuperación arcana.","entrenarse en la guerra y la canción":"Competencia con armas marciales cuerpo a cuerpo que no sean a dos manos ni pesadas; puedes usar un arma cuerpo a cuerpo como canalizador arcano. Competencia en Acrobacias, Atletismo, Interpretación o Persuasión.","ataque adicional":"Dos ataques al usar la acción de Atacar; puedes sustituir uno por un truco de mago de una acción.","canción de defensa":"Con Canción de la hoja activa, reacción al recibir daño: gastas un espacio y reduces el daño en 5 × el nivel del espacio.","canción de la victoria":"Tras lanzar un conjuro de una acción, puedes atacar con un arma como acción adicional."},"Juramento de los genios nobles":{"castigo elemental":"Justo después de lanzar castigo divino, gastas un uso de Canalizar divinidad para un efecto: Aplastamiento del dao (el objetivo queda agarrado —CD tu CD de conjuros— y apresado mientras dure); Furia del ifrit (2d4 de fuego extra al objetivo y 2d4 a otra criatura que veas a 9 m); Huida del djinn (te teletransportas hasta 9 m y hasta el final de tu siguiente turno tienes resistencia a contundente, cortante y perforante e inmunidad a agarrado, apresado y derribado); Ímpetu del marid (el objetivo y las criaturas que elijas a 3 m de ti: salvación de Fuerza o empujadas 4,5 m y derribadas).","conjuros de genio":"Siempre tienes preparados: nivel 3 — castigo atronador, elementalismo, orbe cromático; 5 — fuerza fantasmal, imagen múltiple; 9 — forma gaseosa, volar; 13 — conjurar elementales menores, invocar elemental; 17 — castigo desterrador, contactar con otro plano.","esplendor del genio":"Sin armadura (aunque lleves escudo), tu CA base es 10 + mod. Des + mod. Con. Competencia en Acrobacias, Interpretación, Intimidación o Persuasión.","aura de escudo elemental":"Tú y tus aliados en tu Aura de protección tenéis resistencia a ácido, frío, fuego, relámpago o trueno (eliges; puedes cambiarlo al inicio de cada turno).","represalia elemental":"Reacción cuando te aciertan: reduces el daño a la mitad y el atacante hace salvación de Destreza contra tu CD: 2d10 + mod. Car de ácido, frío, fuego, relámpago o trueno (mitad si supera). Usos: mod. Car (mín. 1) por descanso largo.","vástago noble":"Acción adicional, 10 minutos: volar 18 m levitando, y como reacción, cuando tú o un aliado en tu aura falláis una prueba con d20, la convertís en éxito. Una vez por descanso largo, o gastando un espacio de nivel 5."},"Vástago de los Tres":{"lealtad aterradora":"Eliges a uno de los Tres Muertos (cambiable tras un descanso largo): Bhaal (resistencia al veneno, truco guardia de cuchillas), Myrkul (resistencia necrótica, toque helado) o Perdición (resistencia psíquica, ilusión menor). Inteligencia es tu aptitud mágica para el truco.","sed de sangre":"Reacción cuando un enemigo que veas a 9 m o menos recibe daño y queda maltrecho sin morir: te teletransportas a 1,5 m de él y haces un ataque cuerpo a cuerpo. Usos: mod. Int (mín. 1) por descanso largo.","golpe terrorífico":"Nueva opción de Golpe astuto — Aterrorizar (coste 1d6): salvación de Sabiduría o asustado 1 minuto (repite al final de cada turno); tienes ventaja al atacarlo mientras lo esté.","aura de maldad":"Cuando te teletransportas con Sed de sangre, las criaturas que elijas a 3 m del punto de partida o del destino sufren daño igual a tu mod. Int, del tipo de tu Lealtad aterradora, ignorando resistencias.","encarnación del terror":"Recuperas un uso de Sed de sangre con cada descanso corto, y en el daño de Ataque furtivo puedes tratar los 1 y 2 de los dados como 3."},"Alquimista":{"competencia con herramientas":"Competencia con suministros de alquimista y útiles de herborista (si ya la tienes, con otro tipo de herramientas de artesano). Fabricar pociones con las reglas de la Guía del Dungeon Master te lleva la mitad de tiempo.","conjuros de alquimista":"Siempre tienes preparados: nivel 3 — palabra de curación, rayo nauseabundo; 5 — esfera de llamas, flecha ácida de Melf; 9 — forma gaseosa, palabra de curación en masa; 13 — guarda contra la muerte, esfera vitriólica; 17 — nube aniquiladora, alzar a los muertos.","elixir experimental":"Tras un descanso largo con suministros de alquimista creas 2 elixires (3 en nivel 5, 4 en 9, 5 en 15) con efecto al azar (1d6); duran hasta el siguiente descanso largo. Beberlo o administrarlo a 1,5 m es una acción adicional. Con una acción de magia y un espacio de conjuro creas otro eligiendo el efecto. Efectos: 1 Curación (2d8 + mod. Int PG; 3d8 en nivel 9, 4d8 en 15); 2 Celeridad (+3 m de velocidad 1 hora; +4,5 m en 9, +6 m en 15); 3 Resistencia (+1 CA 10 minutos; 1 hora en 9, 8 horas en 15); 4 Osadía (+1d4 a ataques y tiradas de salvación 1 minuto; 10 minutos en 9, 1 hora en 15); 5 Vuelo (volar 3 m 10 minutos; 6 m en 9, 9 m en 15); 6 eliges otro.","experto en alquimia":"Al lanzar un conjuro usando suministros de alquimista como canalizador, sumas tu mod. Int (mín. +1) a una tirada de curación o de daño de ácido, fuego o veneno.","reactivos restablecedores":"Lanzas restablecimiento menor sin espacio ni prepararlo, usando suministros de alquimista como canalizador. Usos: mod. Int (mín. 1) por descanso largo.","dominio de la química":"Erupción alquímica: una vez por turno, al causar daño de ácido, fuego o veneno con un conjuro de artífice, +2d8 de fuerza a ese objetivo. Resistencia al ácido y al veneno e inmunidad a envenenado. Una vez por descanso largo lanzas caldero burbujeante de Tasha sin espacio, sin prepararlo y sin componentes materiales (con suministros de alquimista)."},"Armero":{"competencia con herramientas":"Entrenamiento con armadura pesada. Competencia con herramientas de herrero (si ya la tienes, con otro tipo de herramientas de artesano). Fabricar armaduras, mágicas o no, te lleva la mitad de tiempo.","conjuros de armero":"Siempre tienes preparados: nivel 3 — proyectil mágico, ola atronadora; 5 — imagen múltiple, hacer añicos; 9 — patrón hipnótico, relámpago; 13 — escudo de fuego, invisibilidad mejorada; 17 — pasamuros, muro de fuerza.","armadura arcana":"Acción de magia con herramientas de herrero: la armadura que llevas se vuelve Armadura arcana hasta que te pongas otra o mueras. Sin requisito de Fuerza; ponértela o quitártela es una acción de utilizar y no te la pueden quitar contra tu voluntad; sirve de canalizador.","modelos de armadura":"Eliges modelo (cambiable tras un descanso corto o largo con herramientas de herrero); su arma especial usa Inteligencia para atacar y dañar. Acorazado: demoledor de fuerza (arma sencilla cuerpo a cuerpo con alcance, 1d10 de fuerza; a criaturas al menos un tamaño menores puedes empujarlas o atraerlas 3 m) y estatura gigante (acción adicional, 1 minuto: +1,5 m de alcance y tamaño Grande; usos: mod. Int por descanso largo). Guardián: pulso atronador (arma sencilla cuerpo a cuerpo, 1d8 de trueno; el objetivo tiene desventaja al atacar a otros que no seas tú hasta tu siguiente turno) y campo defensivo (maltrecho, acción adicional: PG temporales iguales a tu nivel de artífice). Infiltrador: lanzador de relámpagos (arma sencilla a distancia 27/90 m, 1d6 de relámpago; una vez por turno +1d6 al acertar), pasos potenciados (+1,5 m de velocidad) y campo amortiguador (ventaja en Sigilo; se anula con la desventaja de la armadura).","ataque adicional":"Dos ataques al usar la acción de Atacar.","armero mejorado":"Aprendes un plano adicional de Replicar objeto mágico, de la categoría armadura, y puedes crear un objeto más (también armadura). +1 al ataque y daño con el arma especial de tu modelo.","armadura perfeccionada":"Acorazado: demoledor 2d6; estatura gigante da +3 m de alcance, tamaño Grande o Enorme y ventaja en pruebas y tiradas de salvación de Fuerza. Guardián: pulso 1d10; reacción cuando una criatura Enorme o menor que veas termina su turno a 9 m: salvación de Fuerza o la atraes 7,5 m, y si queda a 1,5 m puedes atacarla cuerpo a cuerpo (usos: mod. Int por descanso largo). Infiltrador: lanzador 2d6; quien reciba su daño brilla (luz tenue 1,5 m) y tiene desventaja al atacarte hasta tu siguiente turno; acción adicional: velocidad volando igual al doble de tu velocidad hasta el final del turno (usos: mod. Int por descanso largo)."},"Artillero":{"competencia con herramientas":"Competencia con armas marciales a distancia. Competencia con herramientas de ebanista (si ya la tienes, con otro tipo de herramientas de artesano). Fabricar varitas mágicas te lleva la mitad de tiempo.","conjuros de artillero":"Siempre tienes preparados: nivel 3 — escudo, ola atronadora; 5 — rayo abrasador, hacer añicos; 9 — bola de fuego, muro de viento; 13 — tormenta de hielo, muro de fuego; 17 — cono de frío, muro de fuerza.","cañón sobrenatural":"Acción de magia con herramientas de herrero o de ebanista: creas a 1,5 m un cañón Pequeño o Diminuto (CA 18, PG 5 × nivel de artífice, inmune a veneno y psíquico; reparar le devuelve 2d6). Dura 1 hora o hasta 0 PG; lo despides con una acción de magia. Una vez por descanso largo, o gastando un espacio. Solo uno a la vez. Con una acción adicional, estando a 18 m, lo mueves hasta 4,5 m y usas: Lanzallamas (cono de 4,5 m, salv. Des, 2d8 de fuego, mitad si supera; prende objetos inflamables), Balista de fuerza (ataque de conjuro a 36 m, 2d8 de fuerza y empuja 1,5 m) o Protector (él y las criaturas que elijas a 3 m ganan 1d8 + mod. Int PG temporales).","arma de fuego arcana":"Tras un descanso largo tallas sigilos en una vara, bastón, varita o arma marcial a distancia: es tu canalizador y, al lanzar a través de ella un conjuro de artífice, sumas 1d8 a una tirada de daño.","cañón explosivo":"Detonar: reacción cuando el cañón recibe daño, estando a 18 m: se destruye y las criaturas a 6 m hacen salvación de Destreza: 3d10 de fuerza, mitad si superan. Potencia de fuego: el daño del cañón y los PG temporales del Protector aumentan 1d8.","posición fortificada":"Puedes tener dos cañones a la vez y crearlos con la misma acción (si gastas un espacio para el primero, otro para el segundo); los activas con la misma acción adicional. Tú y tus aliados a 3 m de un cañón tenéis cobertura media."},"Herrero de Batalla":{"competencia con herramientas":"Competencia con herramientas de herrero (si ya la tienes, con otro tipo de herramientas de artesano). Fabricar armas, mágicas o no, te lleva la mitad de tiempo.","conjuros de herrero de batalla":"Siempre tienes preparados: nivel 3 — heroísmo, escudo; 5 — castigo brillante, vínculo protector; 9 — aura de vitalidad, conjurar descarga de proyectiles; 13 — aura de pureza, escudo de fuego; 17 — castigo desterrador, curar heridas en masa.","listo para el combate":"Con armas mágicas puedes usar Inteligencia para atacar y dañar. Competencia con armas marciales, y puedes usar como canalizador un arma con la que seas competente.","defensor de acero":"Te acompaña un defensor de acero (autómata Mediano): CA 12 + mod. Int, PG 5 + 5 × nivel de artífice (dados d8 = nivel), velocidad 12 m; Fue 14, Des 12, Con 14, Int 4, Sab 10, Car 6; inmune a veneno, hechizado, cansancio y envenenado; visión en la oscuridad 18 m; suma tu competencia a sus pruebas y tiradas de salvación. Desgarro de fuerza: ataque cuerpo a cuerpo con tu bonificador de ataque de conjuros, 1d8 + 2 + mod. Int de fuerza. Reparar (3/día): él o un autómata u objeto a 1,5 m recupera 2d8 + mod. Int PG. Desviar ataque (reacción): una criatura a 1,5 m que ataque a otro que no sea él lo hace con desventaja. Actúa en tu turno; solo usa la acción de esquivar salvo que le ordenes con tu acción adicional. Si ha muerto en la última hora, acción de magia y un espacio: revive en 1 minuto con todos sus PG. Tras un descanso largo puedes crear uno nuevo.","ataque adicional":"Dos ataques al usar la acción de Atacar; puedes sustituir uno por ordenar al defensor su Desgarro de fuerza.","descarga arcana":"Cuando aciertas con un arma mágica o tu defensor acierta, una vez por turno: +2d6 de fuerza al objetivo, o una criatura u objeto que veas a 9 m del objetivo recupera 2d6 PG. Usos: mod. Int (mín. 1) por descanso largo.","defensor mejorado":"Descarga arcana pasa a 4d6 (daño y curación). Cuando el defensor usa Desviar ataque, el atacante sufre 1d4 + mod. Int de fuerza."},"Cartógrafo":{"competencia con herramientas":"Competencia con suministros de calígrafo y herramientas de cartógrafo (si ya la tienes, con otro tipo de herramientas de artesano). Escribir pergaminos de conjuro te lleva la mitad de tiempo.","conjuros de cartógrafo":"Siempre tienes preparados: nivel 3 — fuego feérico, saeta guía, palabra de curación; 5 — localizar objeto, clavo mental; 9 — llamar al relámpago, clarividencia; 13 — destierro, localizar criatura; 17 — escudriñar, círculo de teletransportación.","atlas del aventurero":"Tras un descanso largo con herramientas de cartógrafo, creas mapas mágicos para 2 a 1 + mod. Int criaturas (tú puedes ser una). Duran hasta que mueras o vuelvas a usar el rasgo. Cada portador suma 1d4 a la iniciativa, sabe dónde están los demás portadores en su plano y puede afectar a otro portador con conjuros o efectos que requieran verlo aunque no lo vea ni tenga línea, si está dentro del alcance.","magia cartográfica":"Cartografía iluminada: lanzas fuego feérico sin espacio tantas veces como tu mod. Int (mín. 1) por descanso largo. Salto de portal: en tu turno, gastando la mitad de tu velocidad, te teletransportas a un espacio que veas a 3 m o a 1,5 m de un portador de tus mapas que esté a 9 m (no si tu velocidad es 0).","precisión guiada":"Una vez por turno, al lanzar un conjuro de cartógrafo o acertar a una criatura afectada por tu fuego feérico, sumas tu mod. Int a una tirada de daño. Recibir daño no rompe tu concentración en fuego feérico.","movimiento ingenioso":"Al usar Destello de genio, tú o una criatura voluntaria que veas a 9 m os teletransportáis hasta 9 m a un espacio libre que veas con esa misma reacción.","atlas superior":"Refugio seguro: cuando un portador va a caer a 0 PG sin morir, puede destruir su mapa: se queda con el doble de tu nivel de artífice en PG y se teletransporta a 1,5 m de ti o de otro portador. Camino infalible: si eres portador, lanzas encontrar el camino sin espacio, sin prepararlo y sin componentes, una vez por descanso largo."},"Dominio Arcano":{"conjuros del dominio arcano":"Siempre tienes preparados: nivel 3 — detectar magia, proyectil mágico, arma mágica, aura mágica de Nystul; 5 — contrahechizo, disipar magia; 7 — ojo arcano, cofre oculto de Leomund; 9 — mano de Bigby, círculo de teletransportación.","modificar magia":"Al lanzar un conjuro gastas un uso de Canalizar divinidad (sin acción) para: Conjuro fortificante (un objetivo gana 2d8 + tu nivel de clérigo PG temporales) o Conjuro tenaz (si una criatura que veas supera la salvación, tira 1d6 y réstalo de su primera salvación contra el efecto del conjuro).","estudiante de lo arcano":"Competencia en Conocimiento arcano (u otra habilidad de clérigo de nivel 1). Aprendes dos trucos de mago (puedes cambiar uno al subir de nivel).","recuperación disipadora":"Justo después de lanzar con un espacio un conjuro que cure PG o termine un estado, puedes lanzar disipar magia sin espacio como parte de esa acción, como acción adicional o como reacción. Una vez por descanso corto o largo, o gastando un uso de Canalizar divinidad.","maestría mágica":"Aprendes cuatro conjuros de mago, uno de cada nivel 6, 7, 8 y 9, y los tienes siempre preparados (al subir de nivel puedes cambiar uno por otro de mago del mismo nivel)."},"Arquero Arcano":{"saber del arquero arcano":"Truco saber druídico o prestidigitación (Inteligencia). Competencia en Conocimiento arcano y Naturaleza (si ya la tienes, otra habilidad de guerrero).","disparo arcano":"Conoces dos opciones (una más en los niveles 7, 10, 15 y 18; al aprender una puedes cambiar otra). Una vez por turno, al acertar y dañar con un ataque a distancia con arma de munición, aplicas una opción. Usos: mod. Int (mín. 1) por descanso corto o largo. Dado: d6 (d8 en nivel 10, d10 en 15, d12 en 18). CD = 8 + mod. Int + competencia. Opciones: Desterrador (+1 dado psíquico; salv. Car o desterrado —incapacitado, velocidad 0— hasta el final de su siguiente turno); Embelesador (+2 dados psíquicos; salv. Sab o hechizado por ti o un aliado a 9 m hasta tu siguiente turno); Estallido (el objetivo y las criaturas a 3 m sufren 2 dados de fuerza); Debilitador (+2 dados necróticos; salv. Con o envenenado hasta el final de su siguiente turno, restando un dado al daño de sus ataques); Atrapador (+1 dado cortante; salv. Fue o apresado 1 minuto, se libera con Atletismo contra tu CD); Perforante (sin tirada: línea de 9 m × 30 cm que ignora cobertura; salv. Des: daño del arma + 2 dados perforantes, mitad si supera); Buscador (sin tirada: elige una criatura vista en el último minuto dentro del alcance largo; ignora cobertura media y cobertura tres cuartos; salv. Des: daño + 2 dados de fuerza y sabes dónde está, mitad si supera); Sombrío (+1 dado psíquico; salv. Sab o cegado hasta el final de su siguiente turno).","disparo curvo":"Si fallas un ataque a distancia con arma de munición, como acción adicional el disparo rebota contra otra criatura que veas dentro del alcance y a 18 m o menos del objetivo original: nueva tirada de ataque.","munición mágica":"Acción de magia: disparas munición no mágica contra una superficie sólida; se queda clavada mientras dura el efecto. Oscurecedora (sombras en 4,5 m durante 1 minuto: apaga llamas no mágicas, −5 a Percepción y Percepción pasiva); Abridora (abre una cerradura, atasco o tranca no mágicos por objeto en 4,5 m; golpe audible a 90 m); Enredadera (liana trepable de 36 m que dura 10 minutos). Una vez por descanso corto o largo, o gastando un uso de Tomar aliento.","disparo siempre listo":"Al tirar iniciativa recuperas un uso de Disparo arcano.","teletransporte indómito":"Cuando usas Indómito y superas la salvación, puedes teletransportarte hasta 18 m a un espacio libre que veas.","disparos magistrales":"Reacción cuando una criatura que ves falla un ataque contra ti: te alejas hasta la mitad de tu velocidad sin provocar ataques de oportunidad y luego puedes hacerle un ataque a distancia si está a tu alcance."},"Guerrero de las Artes Místicas":{"lanzamiento de conjuros":"Lanzas conjuros de hechicero con Sabiduría (canalizador arcano). Trucos: dos de hechicero (uno más en nivel 10; puedes cambiar uno al subir de nivel). Conjuros preparados y espacios como el tercio de lanzador (3 → 3 conjuros, 2 espacios de 1.º; 4-6 → 4, 3 de 1.º; 7-9 → 5/6, 4 y 2; 10-12 → 7/8, 4 y 3; 13-15 → 9/10, 4/3/2; 16-18 → 11, 4/3/3; 19-20 → 12/13, 4/3/3/1). En multiclase cuenta un tercio de tus niveles de monje.","estilo de combate místico":"Al usar la acción de Atacar, puedes sustituir un ataque sin armas por un truco de hechicero de una acción.","enfoque místico":"Puedes gastar un espacio de conjuro para recuperar tantos puntos de concentración como su nivel (sin acción). Al terminar un descanso corto o usar Metabolismo asombroso, puedes convertir puntos de concentración en un espacio: nivel 1 = 2 puntos (monje 6), nivel 2 = 3 (monje 7), nivel 3 = 5 (monje 13), nivel 4 = 6 (monje 19).","golpe concentrado":"Cuando usas Golpe aturdidor, supere o no la salvación, el objetivo tiene desventaja en las tiradas de salvación contra tus conjuros hasta el inicio de tu siguiente turno.","estilo de combate místico mejorado":"Con Ráfaga de golpes puedes sustituir dos ataques sin armas por un conjuro de hechicero de nivel 1 o 2 de una acción, lanzado con esa misma acción adicional."},"Patrón Vestigio":{"compañero vestigio":"Se manifiesta un vestigio (celestial, infernal o muerto viviente; puedes cambiarlo tras un descanso largo). Pequeño, CA 13 + mod. Car, PG 4 + 4 × nivel de brujo (dados d6 = nivel de brujo), velocidad 1,5 m y volar 9 m levitando; Fue 1, Des 14, Con 10, Int 15, Sab 15, Car 16; resistencia a fuego/necrótico/radiante según tipo; inmune a hechizado, asustado y derribado; suma tu competencia a sus pruebas y tiradas de salvación. Golpe del vestigio: ataque cuerpo a cuerpo o a distancia (1,5 m / 18 m) con tu bonificador de ataque de conjuros, 1d6 + 3 + mod. Car del tipo de su naturaleza. Poder divino (1/día, acción adicional): maldición (desventaja al atacaros a ti y al vestigio, 1 minuto), intercambio infernal (os teletransportáis intercambiando sitio a 18 m) o toque sanador (2d8 + mod. Car PG y quita cegado, ensordecido o envenenado). Actúa en tu turno; solo usa la acción de esquivar salvo que le ordenes con tu acción adicional o sacrifiques uno de tus ataques para su Golpe. Si cae a 0 PG desaparece; vuelve con un ritual de 1 minuto. Puedes despedirlo y traerlo con acciones de magia.","conjuros de vestigio":"Eliges un dominio de clérigo (Vida, Luz, Engaño o Guerra): sus conjuros de dominio son de brujo para ti y los tienes siempre preparados al alcanzar el nivel de brujo correspondiente.","poder del vestigio":"El vestigio recupera Poder divino con cada descanso corto o largo o al usar Astucia mágica. A 9 m o menos de él, tienes sus mismas resistencias.","recuperación del vestigio":"Reacción cuando el vestigio va a caer a 0 PG: gastas un espacio de Magia del pacto y recupera todos sus PG, teletransportándose hasta 9 m. Una vez por descanso largo.","apariencia de vida":"Acción de magia, con el vestigio a 27 m o menos: durante 1 hora adopta la forma de espíritu de invocar celestial, invocar infernal o invocar muerto viviente (según su tipo; nivel del conjuro = mitad de tu nivel de brujo). Conserva personalidad, Poder divino, PG y dados, y gana PG temporales iguales a los de la forma; si se le acaban, la forma termina. Una vez por descanso largo."},"Conjurador":{"transposición benigna":"Acción adicional: te teletransportas hasta 9 m a un espacio libre que veas, o intercambias el sitio con una criatura Mediana o menor que acepte. Usos: mod. Int (mín. 1) por descanso largo.","experto en conjuración":"Añades gratis a tu libro dos conjuros de mago de conjuración de nivel 2 o inferior, y uno más cada vez que accedes a un nuevo nivel de espacios.","transposición lejana":"Transposición benigna alcanza 18 m, y puedes recuperar un uso gastando un espacio de nivel 3+.","invocaciones duraderas":"Las criaturas que invocas o creas con un conjuro de conjuración (con espacio) aparecen con PG temporales iguales al doble de tu nivel de mago; mientras los tengan, resisten todo daño salvo fuerza, necrótico, psíquico y radiante.","conjuración concentrada":"Recibir daño no rompe tu concentración en conjuros de conjuración.","invocaciones fragmentadas":"Al lanzar con espacio un conjuro de invocación de espíritu con perfil propio (p. ej. invocar aberración), puedes invocar dos criaturas en vez de una, cada una con la mitad de PG. Una vez por descanso largo, o gastando un espacio de nivel 5+."},"Encantador":{"conversador encantador":"Competencia en Engaño, Intimidación o Persuasión, y en las pruebas con esa habilidad sumas tu mod. Int (mín. +1).","experto en encantamiento":"Añades gratis a tu libro dos conjuros de mago de encantamiento de nivel 2 o inferior, y uno más cada vez que accedes a un nuevo nivel de espacios.","presencia hipnótica":"Acción de magia contra una criatura a 3 m que te vea u oiga: salvación de Sabiduría o queda hechizada (incapacitada y con velocidad 0) 1 minuto, o hasta que se aleje más de 3 m, deje de verte y oírte o reciba daño. Usos: mod. Int (mín. 1) por descanso largo.","encantamiento dividido":"Al lanzar con espacio un conjuro de encantamiento que gana objetivos a mayor nivel (p. ej. hechizar persona), aumentas su nivel efectivo en 1. Usos: mod. Int por descanso largo.","hechizo instintivo":"Reacción cuando una criatura que ves a 9 m te acierta: salvación de Sabiduría o falla, y si hay otra criatura a su alcance el ataque va contra ella con la misma tirada (eliges cuál). Una vez por descanso largo, o al lanzar con espacio un conjuro de encantamiento.","alterar recuerdos":"Al lanzar con espacio un encantamiento que hechiza, una de las víctimas no sabe que está hechizada. Una vez antes de que termine el conjuro, acción de magia: salvación de Inteligencia o olvida hasta 1 + mod. Int horas (sin exceder la duración del conjuro)."},"Nigromante":{"experto en nigromancia":"Añades gratis a tu libro dos conjuros de mago de nigromancia de nivel 2 o inferior, y uno más cada vez que accedes a un nuevo nivel de espacios.","libro de conjuros nigromántico":"Resistencia al daño necrótico. Tu libro incluye encontrar familiar: puede ser esqueleto o zombi, o de tipo muerto viviente; al usar la acción de Atacar puedes ceder uno de tus ataques para que el familiar ataque con su reacción. Al lanzar con espacio un conjuro de nigromancia, un muerto viviente que veas a 18 m recupera PG igual al nivel del espacio + tu nivel de mago.","poder de la tumba":"Con el libro en la mano: al usar Recuperación arcana reduces 1 nivel de cansancio, y el daño de tus conjuros y rasgos de mago ignora la resistencia necrótica.","siervos muertos vivientes":"Siempre tienes animar a los muertos preparado; puedes lanzarlo una vez por descanso largo sin espacio, y siempre con +1 nivel efectivo. Con el libro en la mano: tus muertos vivientes creados o invocados ganan PG (máximo y actuales) iguales a mod. Int + mitad de tu nivel de mago, y los que controlas a 18 m o menos causan daño necrótico extra igual a tu mod. Int (mín. 1) al acertar.","cosechar muertos vivientes":"Reacción justo cuando quedas maltrecho sin caer a 0 PG: reduces a 0 PG a un muerto viviente que controles y veas, y recuperas PG iguales a tu nivel de mago.","señor de la muerte":"Con el libro en la mano: acción adicional, una vez por descanso largo, tus muertos vivientes de nigromancia a 18 m ganan PG temporales iguales a tu nivel de mago. Además, cuando un muerto viviente que ves cae a 0 PG puedes hacerlo explotar: tantos d6 como la mitad de sus dados de golpe sin gastar (mín. 1d6) de daño necrótico en 3 m (salv. Des, mitad; si falla, sin reacciones hasta su siguiente turno). Si no lo controlas, cuesta tu reacción y un espacio de nivel 5+."},"Transmutador":{"experto en transmutación":"Añades gratis a tu libro dos conjuros de mago de transmutación de nivel 2 o inferior, y uno más cada vez que accedes a un nuevo nivel de espacios.","piedra del transmutador":"Tras un descanso largo creas una piedra (canalizador arcano) que da a su portador competencia en tiradas de salvación de Constitución y un beneficio: visión en la oscuridad 18 m (o +18 m), resistencia a ácido, frío, fuego, relámpago, veneno o trueno, o +3 m de velocidad. Puedes cambiarlo al lanzar con espacio un conjuro de transmutación.","alteración prodigiosa":"Siempre tienes alterar el propio aspecto preparado y lo lanzas una vez por descanso largo sin espacio. Bajo sus efectos: adaptación acuática (Correr como acción adicional bajo el agua), cambiar apariencia (ventaja en Engaño) o armas naturales (2d6 y ventaja en tiradas de salvación de Constitución para mantener la concentración).","transmutación potenciada":"Al lanzar con espacio un conjuro de transmutación sin tirada de ataque ni salvación (p. ej. volar, arma mágica), aumentas su nivel efectivo en 1. Usos: mod. Int (mín. 1) por descanso largo.","piedra potente":"Tu piedra tiene hasta dos beneficios (resistencia puede repetirse con tipos distintos). Nuevas opciones: complexión poderosa (ventaja en tiradas de salvación de Fuerza y cuenta como un tamaño más para la carga) y sentir vibraciones 9 m.","cambiaformas":"Siempre tienes polimorfar preparado y lo lanzas una vez por descanso largo sin espacio. Una vez por descanso largo, al lanzarlo sobre ti conservas recuerdos, habla, Int, Sab, Car, competencias, rasgos y dotes, y puedes lanzar conjuros de transmutación sin componentes con coste o que se consuman.","maestro transmutador":"Acción de magia: consumes la piedra (se deshace salvo que gastes un espacio de nivel 7+) para: transformación mayor (un objeto no mágico de hasta un cubo de 3 m en otro de tamaño, masa y valor similar o menor, con 10 minutos de manipulación); panacea (al tocar: recupera la mitad de sus PG máximos y se curan contagios mágicos, maldiciones, envenenado y petrificado); devolver la vida (alzar a los muertos sin espacio ni componentes); o restaurar juventud (cansancio a 0 y aparenta 3d10 años menos)."},"Reanimador":{"conjuros del reanimador":"[Trad. no oficial] Siempre tienes preparados estos conjuros: nv. 3 Falsa vida, Piedad con los moribundos, Rayo de hechicería; nv. 5 Sordera/ceguera, Potenciar característica; nv. 9 Animar a los muertos, Relámpago; nv. 13 Marchitar, Guarda contra la muerte; nv. 17 Caparazón antivida, Alzar a los muertos.","compañero reanimado":"[Trad. no oficial] Con herramientas de manitas u otras de artesano con las que tengas competencia, usas la acción de magia para crear un Compañero reanimado en un espacio libre a 1,5 m (tú decides su aspecto). Es amistoso, te obedece y dura hasta que acabes un descanso largo o lo despidas con la acción de magia; si mueres, cae a 0 PG y muere (Explosión mortal). No puedes crear otro hasta un descanso largo o gastar un espacio de conjuro; solo uno a la vez. En combate actúa en tu turno: se mueve y usa su reacción solo, pero su única acción es Esquivar, salvo que uses una acción adicional para ordenarle otra. Si estás incapacitado, actúa solo. Ficha: Muerto viviente Mediano, neutral; CA 10 + mod. Int; PG 5 + 5 × nivel de artífice; vel. 9 m; resistencia a necrótico y veneno; inmune a rayo, hechizado, agotamiento y envenenado; visión ciega 18 m. Explosión mortal: al morir, salvación de Destreza (tu CD) a quienes estén en 3 m: 2d4 necrótico (mitad si la supera). Absorción de rayo: el daño de rayo que recibe lo cura en esa cantidad. Golpe espantoso: ataque cuerpo a cuerpo con tu bonificador de ataque de conjuro, 1,5 m, 1d4 + mod. Int necrótico y el objetivo no puede hacer ataques de oportunidad hasta el inicio de su próximo turno.","modificaciones extrañas":"[Trad. no oficial] Al crear el compañero, elige una: Conducto arcano (lanzas conjuros como si estuvieras en su espacio, usando tus sentidos; una vez por turno, al lanzar un conjuro de artífice de evocación o nigromancia que cause daño con el compañero a 36 m o menos, sumas tu mod. de Int. a una tirada de daño) o Ferocidad (el dado de Golpe espantoso pasa a 1d6).","reanimación mejorada":"[Trad. no oficial] El daño de la Explosión mortal pasa a 4d4. Tu compañero ignora la resistencia al daño necrótico que cause.","modificaciones macabras":"[Trad. no oficial] El compañero obtiene dos Modificaciones extrañas en vez de una, y puedes elegir también entre estas: Hinchado (pasa a Grande; al golpear con Golpe espantoso a una criatura Grande o menor, la empuja hasta 3 m; suma tu mod. de Int. al daño de la Explosión mortal), Demacrado (vel. 13,5 m y velocidad trepando igual; trepa superficies difíciles, techos incluidos; las criaturas que elijas que empiecen el turno en 3 m de él hacen salvación de Sabiduría contra tu CD o quedan asustadas hasta el inicio de su siguiente turno) o Húmedo (velocidad nadando igual a su velocidad; cabe por espacios de 2,5 cm sin gastar movimiento extra; quien lo acierte con un ataque a 3 m o menos sufre daño de ácido igual a tu mod. de Int.).","reanimación refinada":"[Trad. no oficial] Eliges una: Revivir facilitado (lanzas Alzar a los muertos una vez sin espacio ni componentes materiales, si usas como foco herramientas de manitas u otras de artesano con las que tengas competencia; no puedes volver a usarlo hasta un descanso largo), Transferencia de vida (cuando tú o tu compañero recibís daño, usas una reacción para ganar PG iguales a los PG actuales del compañero, que cae a 0 PG y muere activando su Explosión mortal) o Modificaciones superiores (el compañero obtiene tres Modificaciones extrañas).","habilidades del reanimador":"[Trad. no oficial] Descarga vital: al lanzar Piedad con los moribundos puedes hacer que una descarga eléctrica reviva al objetivo: recupera PG iguales a tu nivel de artífice, y cada criatura que elijas en una emanación de 3 m desde el objetivo hace una salvación de Destreza contra tu CD de conjuros y sufre 2d4 de daño de rayo (la mitad si la supera). Puedes hacerlo tantas veces como tu mod. de Inteligencia (recuperas todos los usos con un descanso largo). El daño sube a 3d4 en el nivel 11 y a 4d4 en el 17. Herramientas del reanimador: competencia con suministros de alquimista (si ya la tienes, con otro tipo de herramientas de artesano a tu elección)."},"Colegio de los Espíritus":{"canalizador":"[Trad. no oficial] Susurros guía: conoces el truco Guía, con alcance de 18 m. Foco espiritual: ganas un juego de mesa (cartas) y competencia con él; puedes usarlo, o un canalizador arcano (cristal u orbe), una vela o una pluma con tinta, como foco de lanzamiento de tus conjuros de bardo.","espíritus del más allá":"[Trad. no oficial] Al usar la acción adicional para dar un dado de Inspiración de bardo, puedes invocar a un espíritu aleatorio: tira ese dado y consulta la tabla; el espíritu queda canalizado hasta que lo liberes o acabes un descanso corto o largo. Canalización controlada: como acción adicional, gastas un uso de Inspiración de bardo y eliges el espíritu (su número no puede superar el mayor valor de tu dado). Liberar un espíritu: con la acción de magia, eliges una criatura a 9 m que veas como objetivo; si el efecto pide salvación, la CD es la de tus conjuros de bardo. Tabla (dado de Inspiración): 1 Amado: el objetivo recupera PG = tirada del dado + mod. Car. 2 Francotirador: daño de fuerza = tirada + mod. Car. 3 Vengador: hasta el final de tu próximo turno, quien golpee al objetivo cuerpo a cuerpo sufre daño de fuerza = tirada del dado. 4 Renegado: el objetivo usa su reacción para teletransportarse hasta 9 m a un espacio libre que vea. 5 Adivino: ventaja en pruebas de d20 hasta el inicio de tu próximo turno. 6 Viandante: PG temporales = tirada + tu nivel de bardo; su velocidad aumenta 3 m mientras los tenga. 7 Embaucador: salvación de Sabiduría; si falla, daño psíquico = 2 tiradas del dado y hechizado hasta el inicio de su próximo turno (mitad si la supera). 8 Sombra: invisible hasta el final de su próximo turno o hasta que ataque, cause daño o lance un conjuro; al acabar la invisibilidad, las criaturas en 1,5 m hacen salvación de Constitución o sufren daño necrótico = 2 tiradas del dado. 9 Pirómano: salvación de Destreza; daño de fuego = 4 tiradas del dado (mitad si la supera). 10 Cobarde: el objetivo y las criaturas que elijas en 9 m hacen salvación de Sabiduría o quedan asustadas hasta el inicio de tu próximo turno (asustado: velocidad a la mitad y solo acción o acción adicional). 11 Bruto: las criaturas que elijas en 9 m del objetivo hacen salvación de Fuerza; si fallan, daño de trueno = 3 tiradas del dado y derribadas (mitad si la superan). 12 Sacerdote: el objetivo recupera PG = 2 tiradas del dado y termina una condición: cegado, hechizado, ensordecido, paralizado, envenenado o aturdido.","canalización potenciada":"[Trad. no oficial] Poder del más allá: una vez por turno, al lanzar con espacio un conjuro de bardo que cause daño o restaure PG, tira 1d6 y suma el resultado a una tirada de daño o al total de PG restaurados. Manifestación espiritual: siempre tienes preparado Espíritus guardianes, y puedes lanzarlo una vez sin espacio (recuperas el uso con un descanso largo). Al lanzarlo así puedes modificarlo para que los espíritus también protejan de amenazas terrenales: tú y tus aliados en la emanación tenéis cobertura media (una vez modificado, no puedes repetirlo hasta un descanso corto o largo).","conexión mística":"[Trad. no oficial] Cada vez que tiras en la tabla de Espíritus del más allá, puedes tirar el dado dos veces y elegir cuál de los dos efectos aplicar. Si sacas el mismo número en ambos, puedes elegir cualquier efecto de la tabla."},"Dominio de la Tumba":{"conjuros del dominio de la tumba":"[Trad. no oficial] Siempre tienes preparados: nv. 3 Detectar el bien y el mal, Falsa vida, Dulce descanso, Rayo debilitador, Piedad con los moribundos; nv. 5 Revivir, Toque vampírico; nv. 7 Marchitar, Guarda contra la muerte; nv. 9 Disipar el bien y el mal, Alzar a los muertos.","círculo de mortalidad":"[Trad. no oficial] Atracción de la muerte: una vez por turno, al causar daño con un conjuro o un ataque a una criatura a la que le falten PG, le causas 1d4 de daño necrótico extra (1d6 desde el nivel 11 de clérigo). Regreso a la vida: puedes lanzar Piedad con los moribundos como acción adicional. Además, al tirar dados para devolver PG con un conjuro o Canalizar divinidad a una criatura a 0 PG, no los tiras: usas el valor máximo de cada dado (por ejemplo, 2d4 curan 8).","camino a la tumba":"[Trad. no oficial] Con una acción adicional, presentas tu símbolo sagrado y gastas un uso de Canalizar divinidad para maldecir a una criatura que veas a 9 m hasta el inicio de tu próximo turno: tiene desventaja en tiradas de ataque y salvaciones. Cuando tú o un aliado que veas acertéis con un ataque a la criatura maldita, puedes terminar la maldición antes (sin acción) para que ese ataque cause daño necrótico o radiante extra (a tu elección) igual a tu nivel de clérigo.","centinela a las puertas de la muerte":"[Trad. no oficial] Cuando un ataque acierta a ti o a una criatura ensangrentada (con la mitad de sus PG máximos o menos) que veas a 18 m, puedes usar tu reacción para reducir a la mitad el daño de ese ataque (redondeando hacia abajo). Si la tirada era un crítico, se anulan los efectos del crítico. Lo usas tantas veces como tu mod. de Sabiduría (mínimo una) y recuperas todos los usos con un descanso largo.","segador divino":"[Trad. no oficial] Necromancia potenciada: al lanzar un conjuro de nivel 5 o menor de la escuela de nigromancia que tenga una sola criatura como objetivo, o un conjuro de la tabla del dominio, puedes gastar un uso de Canalizar divinidad para afectar a una segunda criatura dentro del alcance (si el conjuro exige componentes materiales costosos o que se consumen, debes aportarlos para cada objetivo). Guardián de almas: cuando un enemigo muere a 18 m de ti, tú u otra criatura que veas a 18 m recupera PG iguales al doble de tu nivel de clérigo. No puedes usarlo incapacitado. Tras usarlo, no puedes volver a hacerlo hasta un descanso corto o largo, salvo que gastes (sin acción) un espacio de conjuro de nivel 6 o superior."},"Guardián Hueco":{"conjuros del guardián hueco":"[Trad. no oficial] Siempre tienes preparado: nv. 3 Castigo furioso; nv. 5 Alterar el propio aspecto; nv. 9 Corcel fantasma; nv. 13 Dominar bestia; nv. 17 Golpe de viento acerado.","cólera de lo salvaje":"[Trad. no oficial] Con una acción adicional gastas un uso de Enemigo predilecto y te transformas durante 1 minuto (o hasta que quedes incapacitado, mueras o lo termines sin acción): Armadura ancestral: +1 a la CA (+2 desde el nivel 11 de explorador). Represalia acechante: justo después de que una criatura que veas a 1,5 m cause daño a ti o a un aliado, puedes hacerle un ataque de oportunidad. Aura inquietante: al transformarte y al inicio de cada uno de tus turnos, las criaturas que elijas en una emanación de 3 m hacen una salvación de Sabiduría contra tu CD de conjuros o quedan asustadas hasta el inicio de tu próximo turno.","poder famélico":"[Trad. no oficial] Bonificador a las salvaciones de Constitución igual a tu mod. de Sabiduría (mínimo +1). Además, una vez por turno, al acertar con un ataque mientras estás transformado con Cólera de lo salvaje, recuperas 1d10 + tu mod. de Sabiduría PG si estás ensangrentado (con la mitad de tus PG máximos o menos) al golpear.","podredumbre y violencia":"[Trad. no oficial] Transformado con Cólera de lo salvaje: Aura amenazante: si una criatura falla su salvación contra tu Aura inquietante, tampoco puede recuperar PG ni usar reacciones hasta el inicio de su próximo turno. Raíces estranguladoras: al acertar con un ataque con arma, puedes activar la propiedad de maestría Debilitar o Ralentizar además de otra propiedad de maestría que uses con esa arma.","poder ancestral":"[Trad. no oficial] Golpes ominosos: al acertar a una criatura asustada con un ataque, causa daño extra igual a tu mod. de Sabiduría. Ira persistente: si caes a 0 PG sin morir en el acto mientras estás transformado con Cólera de lo salvaje, puedes alzarte con poder salvaje: tus PG pasan a ser el doble de tu nivel de explorador; no puedes volver a hacerlo hasta un descanso largo, salvo que gastes (sin acción) un espacio de conjuro de nivel 4 o superior. Atemporal: tienes inmunidad al agotamiento."},"Fantasma":{"lamentos de la tumba":"[Trad. no oficial] Justo después de causar daño con Ataque furtivo en tu turno, puedes elegir una segunda criatura que veas a 9 m de la primera: tira la mitad (redondeando hacia arriba) de los dados de Ataque furtivo de tu nivel y la segunda criatura sufre esa cantidad de daño necrótico. Lo usas tantas veces como tu mod. de Destreza (mínimo una) y recuperas todos los usos con un descanso largo.","susurros de los muertos":"[Trad. no oficial] Cada vez que acabas un descanso corto o largo, puedes elegir una competencia en una habilidad o herramienta que no tengas y obtenerla: una presencia fantasmal comparte su saber contigo. La pierdes cuando vuelves a usar este rasgo para elegir otra.","fichas de los difuntos":"[Trad. no oficial] Ganas dos fichas de alma: objetos Diminutos (los define el DM o se tiran en la tabla de baratijas del PHB). Si te alejas más de 9 m de una, se teletransporta a ti y aparece en algún lugar de tu persona. Usos: Toque de difuntos: al causar daño con Ataque furtivo, destruyes una ficha y usas Lamentos de la tumba sin gastar uso. Esencia vital: mientras tengas al menos una ficha, tienes ventaja en las salvaciones de muerte y de Constitución. Consulta espiritual: con la acción de magia, destruyes una ficha y lanzas Augurio sin componentes y con Constitución como característica de lanzamiento; si conoces a la criatura asociada a la ficha, puedes en cambio hacer una pregunta a su espíritu, que aparece y responde lo más brevemente posible en un idioma que conociera en vida. Más fichas: cuando una criatura que veas a 9 m muere, puedes usar tu reacción para ganar otra ficha. Máximo: dos fichas (tres en el nivel 13 y cuatro en el 17). Si ganas una estando en el máximo, destruyes una de las existentes. Al acabar un descanso largo con menos de dos fichas, recuperas hasta tener dos.","voz de la muerte":"[Trad. no oficial] Puedes lanzar Hablar con los muertos una vez sin espacio de conjuro ni componentes, con Destreza como característica de lanzamiento (recuperas el uso con un descanso corto o largo). Puedes elegir como objetivo una de tus fichas de alma en lugar de un cadáver, y así responde el espíritu de la criatura asociada.","paseo fantasmal":"[Trad. no oficial] Con una acción adicional adoptas una forma espectral durante 10 minutos (o hasta que la termines sin acción): Vuelo: velocidad de vuelo de 3 m y puedes levitar. Forma brumosa: las tiradas de ataque contra ti tienen desventaja. Movimiento incorpóreo: atraviesas criaturas y objetos como si fueran terreno difícil, pero sufres 1d10 de daño de fuerza si acabas tu turno dentro de uno. No puedes volver a usarlo hasta un descanso largo, salvo que destruyas (sin acción) una ficha de alma para recuperar el uso.","amigo de la muerte":"[Trad. no oficial] Lamento de la muerte: al usar Lamentos de la tumba, el daño necrótico se aplica tanto a la primera como a la segunda criatura. Atracción de la muerte: al tirar iniciativa, ganas una ficha de alma si no tienes ninguna."},"Hechicería de las Sombras":{"conjuros de las sombras":"[Trad. no oficial] Siempre tienes preparados: nv. 3 Perdición, Oscuridad, Infligir heridas, Pasar sin rastro; nv. 5 Hambre de Hadar, Indetectable; nv. 7 Invisibilidad mejorada, Asesino fantasmal; nv. 9 Contagio, Creación.","poder de la sombra":"[Trad. no oficial] Ojos de la oscuridad: visión en la oscuridad de 36 m y visión ciega de 3 m; además ves con normalidad a través de la oscuridad de tus propios conjuros. Fuerza de la tumba: si cayeras a 0 PG sin morir en el acto, puedes hacer una salvación de Carisma (CD 5 + el daño recibido); si la superas, tus PG pasan a ser tu nivel de hechicero + tu mod. de Carisma. Tras superarla, no puedes volver a usarlo hasta un descanso largo.","bestias de mal agüero":"[Trad. no oficial] Puedes gastar 3 puntos de hechicería para lanzar Invocar bestia como acción adicional, sin espacio de conjuro, sin prepararlo y sin componentes materiales. La criatura aparece como una bestia hecha de sombra y los enemigos a 1,5 m de ella tienen desventaja en las salvaciones contra tus conjuros. Si lo lanzas así, puedes modificarlo para que no requiera concentración: la duración pasa a 1 minuto y el conjuro termina antes si lo vuelves a lanzar.","paso de sombra":"[Trad. no oficial] Mientras estés en luz tenue u oscuridad, puedes usar una acción adicional para teletransportarte hasta 36 m a un espacio libre que veas que también esté en luz tenue u oscuridad.","forma umbral":"[Trad. no oficial] Al usar Hechicería innata, puedes adoptar una forma sombría mientras dure (o hasta que la termines sin acción): Movimiento incorpóreo: atraviesas criaturas y objetos como terreno difícil, pero sufres 1d10 de daño de fuerza si acabas tu turno dentro de uno. Resistencia sombría: resistencia a todo el daño excepto fuerza y radiante. No puedes volver a usarlo hasta un descanso largo, salvo que gastes 6 puntos de hechicería (sin acción)."},"Patrón No Muerto":{"forma de pavor":"[Trad. no oficial] Con una acción adicional te transformas en un avatar del poder aterrador de tu patrón durante 1 minuto (o hasta quedar incapacitado, morir o terminarlo sin acción). Puedes hacerlo tantas veces como tu mod. de Carisma (mínimo una) y recuperas todos los usos con un descanso largo. Fuente de vida: PG temporales iguales a 1d10 + tu nivel de brujo. Forma sin miedo: inmunidad a la condición de asustado; si lo estás al transformarte, termina. Avatar espantoso: una vez por turno, al acertar a una criatura con un ataque, puedes obligarla a hacer una salvación de Sabiduría contra tu CD de conjuros; si falla, queda asustada hasta el final de tu próximo turno.","conjuros no muertos":"[Trad. no oficial] Siempre tienes preparados: nv. 3 Perdición, Sordera/ceguera, Fuerza fantasmal, Rayo nauseabundo; nv. 5 Hablar con los muertos, Invocar muerto viviente; nv. 7 Invisibilidad mejorada, Asesino fantasmal; nv. 9 Caparazón antivida, Nube aniquiladora.","tocado por la tumba":"[Trad. no oficial] Necrosis arcana: el daño necrótico de tus ataques, conjuros de brujo y rasgos de brujo ignora la resistencia al daño necrótico; además, una vez por turno, al lanzar un conjuro que cause daño, puedes cambiar su tipo de daño a necrótico. Necrosis espantosa: al acertar con un ataque y causar daño necrótico mientras usas Forma de pavor, puedes tirar un dado de daño adicional al determinar el daño necrótico (solo una vez por turno). Resistencia no muerta: no ganas niveles de agotamiento por deshidratación, desnutrición ni asfixia; no necesitas dormir y la magia no puede dormirte.","cáscara necrótica":"[Trad. no oficial] Resistencia necrótica: resistencia al daño necrótico; mientras usas Forma de pavor, inmunidad. Resucitación impía: si caes a 0 PG sin morir en el acto, tu cuerpo puede estallar con energía mortal: cada criatura que elijas en una emanación de 9 m hace una salvación de Constitución contra tu CD de conjuros y sufre 2d10 + tu mod. de Carisma de daño necrótico (la mitad si la supera). Tus PG pasan a ser el doble de tu nivel de brujo y ganas 1 nivel de agotamiento. No puedes volver a usarlo hasta un descanso corto o largo.","pavor superior":"[Trad. no oficial] Mientras usas Forma de pavor: Resistencia espantosa: resistencia al daño contundente, perforante y cortante. Vuelo fantasmal: velocidad de vuelo igual a tu velocidad y puedes levitar; atraviesas criaturas y objetos como terreno difícil, pero sufres 1d10 de daño de fuerza si acabas tu turno dentro de uno. Lanzamiento profano: lanzas los conjuros de brujo de conjuración o nigromancia sin componentes verbales, somáticos ni materiales (salvo los materiales costosos o que se consumen)."}},"esp":{"Aasimar":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Manos curativas","Acción de magia: tocas a una criatura y recupera tantos d4 como tu bonificador por competencia. Una vez por descanso largo."],["Portador de luz","Conoces el truco luz (Carisma)."],["Resistencia celestial","Resistencia al daño necrótico y radiante."],["Visión en la oscuridad","18 m."],["Revelación celestial","Desde nivel 3, acción adicional, 1 minuto, una vez por descanso largo. Una vez por turno añades daño extra igual a tu competencia (radiante, o necrótico con Mortaja). Alas celestiales: volar a tu velocidad. Fulgor interior: luz brillante 3 m y, al final de cada turno tuyo, las criaturas a 3 m sufren radiante igual a tu competencia. Mortaja necrótica: los no aliados a 3 m hacen salvación de Carisma (CD 8 + mod. Car + competencia) o quedan asustados hasta el final de tu siguiente turno."]],"Dracónido":[["Tipo y tamaño","Humanoide; Mediano; velocidad 9 m."],["Linaje dracónico","Tu dragón fija el tipo de daño: azul y bronce relámpago; blanco y plata frío; cobre y negro ácido; oro, oropel y rojo fuego; verde veneno."],["Ataque de aliento","Al usar la acción de Atacar, sustituyes un ataque por un cono de 4,5 m o una línea de 9 × 1,5 m: salvación de Destreza (CD 8 + mod. Con + competencia), 1d10 del tipo de tu linaje, mitad si supera (2d10 en nivel 5, 3d10 en 11, 4d10 en 17). Usos: competencia por descanso largo."],["Resistencia al daño","Al tipo de tu linaje."],["Visión en la oscuridad","18 m."],["Vuelo dracónico","Desde nivel 5, acción adicional: alas espectrales 10 minutos (o hasta replegarlas o quedar incapacitado), volar a tu velocidad. Una vez por descanso largo."]],"Elfo":[["Tipo y tamaño","Humanoide; Mediano; velocidad 9 m (10,5 m el elfo de los bosques)."],["Linaje élfico","Beneficio de nivel 1 y conjuros a niveles 3 y 5 (siempre preparados; uno gratis por descanso largo, o con espacios; aptitud Int, Sab o Car). Alto elfo: prestidigitación (cambiable por otro truco de mago tras un descanso largo); detectar magia; paso brumoso. Drow: visión en la oscuridad 36 m y luces danzantes; fuego feérico; oscuridad. Elfo de los bosques: velocidad 10,5 m y saber druídico; zancada prodigiosa; pasar sin rastro."],["Linaje feérico","Ventaja en tiradas de salvación para evitar o terminar hechizado."],["Sentidos agudos","Competencia en Percepción, Perspicacia o Supervivencia."],["Trance","No necesitas dormir ni la magia te duerme; terminas un descanso largo en 4 horas de meditación consciente."],["Visión en la oscuridad","18 m."]],"Enano":[["Tipo y tamaño","Humanoide; Mediano; velocidad 9 m."],["Afinidad con la piedra","Acción adicional: sentir vibraciones 18 m durante 10 minutos, tocando piedra. Usos: competencia por descanso largo."],["Aguante enano","+1 PG máximos y +1 por cada nivel."],["Resistencia enana","Resistencia al veneno y ventaja contra envenenado."],["Visión en la oscuridad","36 m."]],"Gnomo":[["Tipo y tamaño","Humanoide; Pequeño; velocidad 9 m."],["Astucia gnoma","Ventaja en tiradas de salvación de Inteligencia, Sabiduría y Carisma."],["Linaje gnomo","Aptitud Int, Sab o Car. Gnomo de las rocas: prestidigitación y reparar; con 10 minutos creas un dispositivo Diminuto (CA 5, 1 PG) que reproduce un efecto de prestidigitación al activarlo con una acción adicional; hasta tres a la vez, duran 8 horas. Gnomo de los bosques: ilusión menor y siempre preparado hablar con los animales, gratis tantas veces como tu competencia por descanso largo."],["Visión en la oscuridad","18 m."]],"Goliat":[["Tipo y tamaño","Humanoide; Mediano; velocidad 10,5 m."],["Constitución poderosa","Ventaja en pruebas para escapar de agarrado; cuentas un tamaño más para la carga."],["Forma grande","Desde nivel 5, acción adicional: tamaño Grande 10 minutos, ventaja en pruebas de Fuerza y +3 m de velocidad. Una vez por descanso largo."],["Linaje gigante","Usos: competencia por descanso largo. Fuego: +1d10 de fuego al acertar y dañar. Colinas: al acertar y dañar a una criatura Grande o menor, la derribas. Nubes: acción adicional, te teletransportas 9 m. Escarcha: +1d6 de frío y −3 m de velocidad al objetivo hasta tu siguiente turno. Piedra: reacción al recibir daño, lo reduces 1d12 + mod. Con. Tormentas: reacción cuando una criatura a 18 m te daña, sufre 1d8 de trueno."]],"Humano":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Diestro","Competencia en una habilidad."],["Ingenioso","Obtienes inspiración heroica tras cada descanso largo."],["Versátil","Una dote de origen (se recomienda Habilidoso)."]],"Mediano":[["Tipo y tamaño","Humanoide; Pequeño; velocidad 9 m."],["Agilidad de mediano","Atraviesas el espacio de criaturas más grandes (sin detenerte en él)."],["Fortuna","Si sacas un 1 en una prueba con d20, repites y usas el nuevo resultado."],["Sigiloso por naturaleza","Puedes esconderte tras una criatura al menos un tamaño mayor."],["Valiente","Ventaja en tiradas de salvación para evitar o terminar asustado."]],"Orco":[["Tipo y tamaño","Humanoide; Mediano; velocidad 9 m."],["Aguante incansable","Al caer a 0 PG sin morir, te quedas a 1 PG. Una vez por descanso largo."],["Descarga de adrenalina","Correr como acción adicional, ganando PG temporales iguales a tu competencia. Usos: competencia por descanso corto o largo."],["Visión en la oscuridad","36 m."]],"Tiefling":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Legado infernal","Beneficio de nivel 1 y conjuros a niveles 3 y 5 (siempre preparados; uno gratis por descanso largo, o con espacios; aptitud Int, Sab o Car). Abisal: resistencia al veneno y rociada venenosa; rayo nauseabundo; inmovilizar persona. Ctónico: resistencia necrótica y toque helado; falsa vida; rayo debilitador. Infernal: resistencia al fuego y descarga de fuego; reprensión infernal; oscuridad."],["Presencia sobrenatural","Conoces taumaturgia, con la aptitud de tu Legado infernal."],["Visión en la oscuridad","18 m."]],"Cambiante":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Instintos bestiales","Competencia en Acrobacias, Atletismo, Intimidación o Supervivencia."],["Visión en la oscuridad","18 m."],["Cambio","Acción adicional: forma bestial 1 minuto (terminas con otra acción adicional) y ganas 2 × competencia PG temporales. Usos: competencia por descanso largo. Opción elegida al crear el personaje — Piel de bestia: +1d6 PG temporales y +1 CA. Colmillo largo: al cambiar y como acción adicional mientras dure, ataque sin armas con mordisco de 1d6 + mod. Fue perforante. Paso veloz: +3 m de velocidad y, como reacción cuando una criatura termina su turno a 1,5 m, te mueves 3 m sin provocar. Cazador salvaje: ventaja en pruebas de Sabiduría y nadie a 9 m tiene ventaja al atacarte (salvo que estés incapacitado)."]],"Forjado":[["Tipo y tamaño","Autómata; Mediano o Pequeño; velocidad 9 m."],["Resiliencia de constructo","Resistencia al veneno y ventaja contra envenenado."],["Protección integrada","+1 CA; mientras vivas no te pueden quitar la armadura contra tu voluntad."],["Descanso de centinela","No duermes ni la magia te duerme; descanso largo en 6 horas inmóvil y consciente."],["Diseño especializado","Competencia en una habilidad y con una herramienta."],["Incansable","No sufres cansancio por deshidratación, desnutrición ni asfixia."]],"Kalashtar":[["Tipo y tamaño","Aberración; Mediano; velocidad 9 m."],["Mente dual","Ventaja en tiradas de salvación de Sabiduría y Carisma."],["Disciplina mental","Resistencia al daño psíquico."],["Vínculo mental","Telepatía a 3 m × tu nivel; con una acción de magia permites a la criatura responderte telepáticamente 1 hora."],["Separado de los sueños","No puedes ser objetivo de ensueño. Tras cada descanso largo ganas competencia en una habilidad hasta el siguiente."]],"Khoravar":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Visión en la oscuridad","18 m."],["Ascendencia feérica","Ventaja en tiradas de salvación para evitar o terminar hechizado."],["Don feérico","Conoces amistad (cambiable tras un descanso largo por otro truco de clérigo, druida o mago); aptitud Int, Sab o Car."],["Resiliencia al letargo","Si fallas una salvación contra inconsciente, la superas; recuperas el uso tras 1d4 descansos largos."],["Versatilidad","Competencia en una habilidad o herramienta, cambiable tras cada descanso largo."]],"Replicante":[["Tipo y tamaño","Feérico; Mediano o Pequeño; velocidad 9 m."],["Instintos de replicante","Competencia en dos de: Engaño, Perspicacia, Intimidación, Interpretación o Persuasión."],["Cambiaformas","Con una acción cambias aspecto y voz (color, pelo, sexo, altura, peso, tamaño Mediano/Pequeño, aspecto de otra especie jugable) sin cambiar estadísticas ni equipo; no puedes copiar a alguien que no hayas visto. Mientras dure, ventaja en pruebas de Carisma; vuelves con otra acción."]],"Dhampiro":[["Tipo, tamaño y velocidad","[Trad. no oficial] Humanoide. Tamaño Mediano (1,2-2,1 m) o Pequeño (0,6-1,2 m), a elegir. Velocidad 10,5 m."],["Visión en la oscuridad","[Trad. no oficial] Alcance de 18 m."],["Trepar como araña","[Trad. no oficial] Velocidad de trepar igual a tu velocidad. Desde el nivel 3 de personaje puedes moverte hacia arriba, abajo y a lo largo de superficies verticales y techos con las manos libres."],["Rastro de no muerte","[Trad. no oficial] Resistencia al daño necrótico."],["Mordisco vampírico","[Trad. no oficial] Al usar tu Ataque sin armas, puedes morder con los colmillos y causar daño perforante igual a 1d4 + tu mod. de Constitución en vez del daño normal. Si causas este daño a una criatura que no sea Constructo, puedes fortalecerte: Drenar (recuperas PG iguales al daño perforante causado) o Reforzar (bonificador a tu próxima prueba de característica o tirada de ataque del siguiente minuto, igual al daño perforante causado). Usos: tu bonificador de competencia; los recuperas con un descanso largo."]],"Sangre bruja":[["Tipo, tamaño y velocidad","[Trad. no oficial] Feérico. Tamaño Mediano (1,2-2,1 m) o Pequeño (0,6-1,2 m), a elegir. Velocidad 9 m."],["Visión en la oscuridad","[Trad. no oficial] Alcance de 18 m."],["Ficha extraña","[Trad. no oficial] Con una acción adicional creas una ficha mágica (un mechón de pelo, una uña u otro método inofensivo). Mientras exista obtienes: Mensaje a distancia: con la acción de magia, envías un mensaje telepático de 25 palabras o menos a una criatura que sostenga o lleve la ficha, si estás a 16 km o menos de ella. Visión remota: si estás a 16 km o menos de la ficha, con la acción de magia extiendes tus sentidos a través de ella durante 1 minuto (o hasta quedar incapacitado o terminarlo sin acción): ves y oyes desde la ficha; al acabar, la ficha se destruye sin daño. Salvo que se destruya antes, dura hasta que acabes un descanso largo; no puedes crear otra hasta entonces."],["Magia de maleficio","[Trad. no oficial] Siempre tienes preparados Disfrazarse y Maleficio. Puedes lanzar cada uno una vez sin espacio de conjuro (recuperas ese uso con un descanso largo) o con tus espacios del nivel adecuado. Inteligencia, Sabiduría o Carisma es tu aptitud mágica para estos conjuros (a elegir al escoger la especie)."]],"Lupino":[["Tipo, tamaño y velocidad","[Trad. no oficial] Humanoide. Tamaño Mediano (1,2-2,1 m) o Pequeño (0,6-1,2 m), a elegir. Velocidad 9 m."],["Visión en la oscuridad","[Trad. no oficial] Alcance de 18 m."],["Salto feroz","[Trad. no oficial] Tus Ataques sin armas causan daño cortante en vez de contundente. Además, al acertar con un Ataque sin armas como parte de la acción de Atacar en tu turno, puedes usar a la vez las opciones de Daño y Empujar. Solo una vez por turno."],["Aullido","[Trad. no oficial] Con una acción adicional lanzas un aullido sobrenatural: cada criatura que elijas a 4,5 m o menos hace una salvación de Sabiduría (CD 8 + mod. de Constitución + bonificador de competencia) o tiene desventaja en tiradas de ataque y salvaciones hasta el inicio de tu próximo turno. Usos: tu bonificador de competencia; los recuperas con un descanso largo."],["Instintos de licántropo","[Trad. no oficial] Competencia en Percepción, Sigilo o Supervivencia (a elegir)."]],"Renacido":[["Tipo, tamaño y velocidad","[Trad. no oficial] Humanoide. Tamaño Mediano (1,2-2,1 m) o Pequeño (0,6-1,2 m), a elegir. Velocidad 9 m."],["Escapó de la muerte","[Trad. no oficial] Ventaja en las salvaciones de muerte."],["Eterno","[Trad. no oficial] No ganas niveles de agotamiento por deshidratación, desnutrición ni asfixia. No necesitas dormir y la magia no puede dormirte. Puedes terminar un descanso largo en 4 horas si las pasas inactivo e inmóvil, conservando la consciencia."],["Saber de una vida pasada","[Trad. no oficial] Competencia en una habilidad a tu elección. Además, al fallar una prueba de característica, puedes tirar 1d6 y sumarlo al d20, pudiendo convertir el fallo en éxito. Usos: tu bonificador de competencia; los recuperas con un descanso largo."],["Resistencia extraña","[Trad. no oficial] Resistencia a un tipo de daño a tu elección: frío, necrótico o veneno."]]}};
const normRasgo = r => r.normalize("NFC").replace(/[✦*]/g,"").replace(/\(.*?\)/g,"").replace(/\s+/g," ").trim().toLowerCase();


const mkHabMap = () => Object.fromEntries(HABS.map(h => [h.id, false]));

const mkChar = () => ({
  nombre: "", jugador: "", especie: "",
  progresion: [{ clase: "", subclase: "", niveles: 1 }],
  trasfondo: "", xp: 0, alineamiento: "", divinidad: "", inspiracion: false,
  trasfondoAplicado: "", asiAplicado: {}, profClases: {}, pericClases: {}, espaciosAuto: "",
  asiElegido: { dos: "", uno: "" },   // característica elegida para +2 y +1 del trasfondo
  fue: 10, des: 10, con: 10, int: 10, sab: 10, car: 10,   // puntuación final (se recalcula, ver recalcCaracteristicas)
  metodoCar: "libre",                      // libre | estandar | tiradas | puntos
  base: { fue: 10, des: 10, con: 10, int: 10, sab: 10, car: 10 },
  compra: { fue: 8, des: 8, con: 8, int: 8, sab: 8, car: 8 },   // sistema de puntos
  tiradas: [],                             // [{ dados: [n,n,n,n], total }]
  asignacion: {},                          // matriz estándar / tiradas: { fue: índice, ... }
  otrosMod: {},                            // otros modificadores (objetos mágicos, etc.)
  salv: Object.fromEntries(ATTRS.map(a => [a, false])),
  hab:  mkHabMap(),
  exp:  mkHabMap(),
  ca: "", velocidad: "9 m",
  pvMax: 0, pvActuales: 0, pvTemp: 0,
  dadoGolpeUsado: 0,
  muerteExito: 0, muerteFallo: 0,
  ataques: [],
  monedas: { pp: 0, po: 0, pe: 0, pa: 0, pc: 0 },
  armas: [], armaduras: [],
  equipo: "", proficiencias: "", lenguas: "", rasgosEspeciales: "", herrElegidas: {}, idiomasElegidos: {},
  conjAttr: "", cdConjuro: "", bonusAtaqueConjuro: "", conjAuto: "",
  conjuros: [],
  ranuras: Object.fromEntries([1,2,3,4,5,6,7,8,9].map(n => [n, { max: 0, usadas: 0 }])),
  rasgoPersonalidad: "", ideal: "", vinculo: "", defecto: "",
  edad: "", altura: "", peso: "", ojos: "", cabello: "", piel: "",
  apariencia: "", historia: "",
  dotes: [],
});

// Herramientas que dan la clase inicial, las de multiclase, las subclases y el trasfondo (PHB 2024 / Forja)
const HERR_ARTESANO = ["Herramientas de albañil","Herramientas de alfarero","Herramientas de carpintero","Herramientas de cartógrafo",
  "Herramientas de curtidor","Herramientas de ebanista","Herramientas de herrero","Herramientas de joyero","Herramientas de manitas",
  "Herramientas de soplador de vidrio","Herramientas de tejedor","Herramientas de zapatero","Suministros de alquimista",
  "Suministros de calígrafo","Suministros de cervecero","Suministros de pintor","Útiles de cocinero"];
const HERR_INSTRUMENTO = ["Chirimía","Cuerno","Dulcémele","Flauta","Flauta de pan","Gaita","Laúd","Lira","Tambor","Viola"];
const HERR_JUEGO = ["Ajedrez dragón","Apuesta de los tres dragones","Dados","Naipes"];
const HERR_OPCIONES = { instrumento: HERR_INSTRUMENTO, artesano: HERR_ARTESANO, artesanoOInstrumento: [...HERR_ARTESANO, ...HERR_INSTRUMENTO], juego: HERR_JUEGO };
const HERR_TIPO_TXT = { instrumento: "Instrumento musical", artesano: "Herramientas de artesano", artesanoOInstrumento: "Herramientas de artesano o instrumento musical", juego: "Juego" };
const HERR_CLASE_INI = { Druida: "Útiles de herborista", Pícaro: "Herramientas de ladrón", Artífice: "Herramientas de ladrón y herramientas de manitas" };
const HERR_CLASE_MUL = { Pícaro: "Herramientas de ladrón", Artífice: "Herramientas de manitas" };
const HERR_ELIGE_INI = { Bardo: [3, "instrumento"], Monje: [1, "artesanoOInstrumento"], Artífice: [1, "artesano"] };
const HERR_ELIGE_MUL = { Bardo: [1, "instrumento"] };
const HERR_SUBCLASE = { Alquimista: "Suministros de alquimista y útiles de herborista", Armero: "Herramientas de herrero",
  Artillero: "Herramientas de ebanista", "Herrero de Batalla": "Herramientas de herrero", Cartógrafo: "Suministros de calígrafo y herramientas de cartógrafo" };
const tipoHerrTrasfondo = h => /elige/i.test(h||"") ? (/instrumento/i.test(h) ? "instrumento" : /juego/i.test(h) ? "juego" : /artesano/i.test(h) ? "artesano" : null) : null;
// Huecos de herramienta a elegir: { id, origen, tipo }
const herrHuecos = c => {
  const h = [];
  const tb = tipoHerrTrasfondo(DATOS_TRASFONDO[c.trasfondo]?.herramienta);
  if (tb) h.push({ id: "trasfondo", origen: "trasfondo", tipo: tb });
  c.progresion.filter(p => p.clase).forEach((p, i) => {
    const e = (i === 0 ? HERR_ELIGE_INI : HERR_ELIGE_MUL)[p.clase];
    if (e) for (let k = 0; k < e[0]; k++) h.push({ id: `${p.clase}-${i === 0 ? "ini" : "mul"}-${k}`, origen: p.clase, tipo: e[1] });
  });
  return h;
};
// Idiomas (PHB 2024): común + 2 estándar a elegir; Pícaro (jerga de ladrones + 1), Druida (druídico), Explorador nivel 2+ (2 más)
const IDIOMAS_ESTANDAR = ["Dracónico", "Elfo", "Enano", "Gigante", "Gnomo", "Goblin", "Lenguaje de signos común", "Mediano", "Orco"];
const IDIOMAS_INUSUALES = ["Abisal", "Celestial", "Druídico", "Habla de las profundidades", "Infernal", "Infracomún", "Jerga de ladrones", "Primordial", "Silvano"];
const idiomasInfo = c => {
  const fijos = ["Común"], huecos = [{ id: "base-0", origen: "origen", est: true }, { id: "base-1", origen: "origen", est: true }];
  c.progresion.filter(p => p.clase).forEach((p, i) => {
    if (p.clase === "Druida" && i === 0) fijos.push("Druídico");
    if (p.clase === "Pícaro" && i === 0) { fijos.push("Jerga de ladrones"); huecos.push({ id: "pic-0", origen: "Pícaro", est: false }); }
    if (p.clase === "Explorador" && p.niveles >= 2) for (let k = 0; k < 2; k++) huecos.push({ id: `exp-${k}`, origen: "Explorador", est: false });
  });
  const eleg = c.idiomasElegidos || {};
  const elegidos = huecos.map(h => eleg[h.id]).filter(Boolean);
  return { fijos, huecos, eleg, lista: [...new Set([...fijos, ...elegidos])] };
};
const herramientasAuto = c => {
  const cl = c.progresion.filter(p => p.clase);
  const hb = DATOS_TRASFONDO[c.trasfondo]?.herramienta;
  const eleg = c.herrElegidas || {};
  return [hb && !tipoHerrTrasfondo(hb) ? `${hb} (trasfondo)` : null,
    ...cl.map((p, i) => (i === 0 ? HERR_CLASE_INI : HERR_CLASE_MUL)[p.clase] ? `${(i === 0 ? HERR_CLASE_INI : HERR_CLASE_MUL)[p.clase]} (${p.clase})` : null),
    ...cl.map(p => p.niveles >= 3 && HERR_SUBCLASE[(p.subclase||"").replace(/^✦\s*/,"")] ? `${HERR_SUBCLASE[p.subclase.replace(/^✦\s*/,"")]} (${p.subclase.replace(/^✦\s*/,"")})` : null),
    ...herrHuecos(c).map(x => `${eleg[x.id] || HERR_TIPO_TXT[x.tipo] + ", sin elegir"} (${x.origen})`),
  ].filter(Boolean);
};

// Nivel total = suma de niveles en todas las clases
const nivelTotal = prog => prog.reduce((s, c) => s + (c.niveles || 0), 0);

// Resumen de dados de golpe: [{ dado, cantidad, clase }]
const dadosGolpePool = prog =>
  prog.filter(c => c.clase).map(c => ({
    dado: DADO_CLASE[c.clase] || "d8",
    cantidad: c.niveles || 0,
    clase: c.clase,
  }));

// Texto resumen: "5d10 (Guerrero) + 3d8 (Pícaro)"
const dadosGolpeTexto = prog => {
  const pool = dadosGolpePool(prog);
  if (!pool.length) return "—";
  return pool.map(p => `${p.cantidad}${p.dado} (${p.clase})`).join(" + ");
};

const P = {
  bg:        "#0c0905",
  surface:   "#161009",
  card:      "#1e1509",
  border:    "#5a3a18",
  borderDim: "#3a2510",
  crimson:   "#8b1515",
  crimsonLt: "#b03030",
  gold:      "#c8922a",
  goldLt:    "#e0b050",
  text:      "#e8d5a3",
  textDim:   "#8a7040",
  input:     "#140f07",
  green:     "#4a7c4a",
};

// ─── Primitivas de UI ─────────────────────────────────────────────────────────

const baseInput = {
  background: P.input, border: `1px solid ${P.border}`, color: P.text,
  borderRadius: 4, padding: "4px 8px", fontFamily: "inherit",
  fontSize: 14, width: "100%", outline: "none", boxSizing: "border-box",
};

const Lbl = ({ children }) => (
  <div style={{ color: P.textDim, fontSize: 10, textTransform: "uppercase",
    letterSpacing: "0.1em", marginBottom: 3, fontFamily: "Cinzel, serif" }}>
    {children}
  </div>
);

const Field = ({ label, children, style }) => (
  <div style={{ ...style }}>
    {label && <Lbl>{label}</Lbl>}
    {children}
  </div>
);

const Card = ({ children, style }) => (
  <div style={{ background: P.card, border: `1px solid ${P.border}`,
    borderRadius: 6, padding: 14, ...style }}>
    {children}
  </div>
);

const SecTitle = ({ children }) => (
  <div style={{ color: P.gold, fontFamily: "Cinzel, serif", fontSize: 12,
    fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em",
    borderBottom: `1px solid ${P.gold}40`, paddingBottom: 5, marginBottom: 10 }}>
    {children}
  </div>
);

const Inp = ({ value, onChange, placeholder, style }) => (
  <input value={value} onChange={e => onChange(e.target.value)}
    placeholder={placeholder} style={{ ...baseInput, ...style }} />
);

const Num = ({ value, onChange, min = 0, max, style }) => (
  <input type="number" value={value}
    onChange={e => onChange(Number(e.target.value))}
    min={min} max={max}
    style={{ ...baseInput, textAlign: "center", ...style }} />
);

const Sel = ({ value, onChange, options, placeholder }) => (
  <select value={value} onChange={e => onChange(e.target.value)}
    style={{ ...baseInput, cursor: "pointer" }}>
    {placeholder && <option value="">{placeholder}</option>}
    {options.map(o => <option key={o} value={o}>{o}</option>)}
  </select>
);

const Ta = ({ value, onChange, placeholder, rows = 4 }) => (
  <textarea value={value} onChange={e => onChange(e.target.value)}
    placeholder={placeholder} rows={rows}
    style={{ ...baseInput, resize: "vertical", lineHeight: 1.5 }} />
);

const Btn = ({ onClick, children, variant = "default" }) => {
  const variants = {
    default: { background: "transparent", border: `1px solid ${P.border}`, color: P.textDim },
    gold:    { background: "transparent", border: `1px solid ${P.gold}`, color: P.gold },
    crimson: { background: P.crimson, border: "none", color: "#fff" },
    ghost:   { background: "transparent", border: "none", color: P.crimsonLt },
    green:   { background: "transparent", border: `1px solid ${P.green}`, color: "#7fc47f" },
  };
  return (
    <button onClick={onClick} style={{
      ...variants[variant], borderRadius: 4, padding: "6px 14px",
      cursor: "pointer", fontSize: 12, fontFamily: "Cinzel, serif",
      letterSpacing: "0.05em",
    }}>{children}</button>
  );
};

// Círculo de competencia: click cicla entre ninguna → competencia → maestría
const CompCircle = ({ comp, exp, onCycle }) => (
  <button onClick={onCycle} title={exp ? "Maestría" : comp ? "Competencia" : "Sin competencia"}
    style={{
      width: 14, height: 14, borderRadius: "50%", flexShrink: 0,
      border: `2px solid ${comp ? P.gold : P.border}`,
      background: comp ? (exp ? P.gold : P.crimson) : "transparent",
      cursor: "pointer", padding: 0, fontSize: 7, color: P.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
    {exp ? "✦" : ""}
  </button>
);

// ─── Cálculos ─────────────────────────────────────────────────────────────────

const calcMod  = s => Math.floor((s - 10) / 2);
const fmtBono  = n => (n >= 0 ? `+${n}` : `${n}`);
const calcProf = nivel => 2 + Math.floor((nivel - 1) / 4);

// Detecta si el personaje tiene "Acción Ingeniosa" (Bardo N2 = Jack of All Trades PHB 2024):
// +½ bono de comp. a habilidades sin competencia y a Iniciativa
const tieneAccionIngeniosa = char => {
  const nTotal = nivelTotal(char.progresion);
  return char.progresion.some(p => p.clase === "Bardo" && (p.niveles || 0) >= 2)
    && nTotal >= 2;
};

const habValor = (char, h) => {
  const nTotal = nivelTotal(char.progresion);
  const base = calcMod(char[h.attr]);
  const prof = calcProf(nTotal);
  if (char.hab[h.id]) {
    // Con competencia (o maestría)
    return base + (char.exp[h.id] ? prof * 2 : prof);
  }
  // Sin competencia: Acción Ingeniosa añade ½ prof (redondeado hacia abajo)
  if (tieneAccionIngeniosa(char)) {
    return base + Math.floor(prof / 2);
  }
  return base;
};

// CA: la escrita a mano manda; si no, se calcula con la armadura y el escudo equipados (PHB 2024)
// Conjuros ordenados por nivel (trucos primero) y, dentro de cada nivel, alfabéticamente
const ordenarConjuros = lista => [...(lista || [])].sort((a, b) =>
  (a.v ?? 0) - (b.v ?? 0) || String(a.nombre).localeCompare(String(b.nombre), "es", { sensitivity: "base" }));
const calcCAAuto = char => {
  const mDes = calcMod(char.des), arms = (char.armaduras || []).filter(a => a.equipada);
  const arm = arms.find(a => a.tipo !== "Escudo"), esc = arms.find(a => a.tipo === "Escudo");
  const clases = char.progresion.map(p => p.clase), subs = char.progresion.map(p => p.subclase);
  const bEsc = esc ? 2 + (Number(esc.bonus) || 0) : 0;
  if (arm) {
    const n = parseInt(String(arm.caBase), 10) || 10;
    const dexo = arm.tipo === "Ligera" ? mDes : arm.tipo === "Media" ? Math.min(mDes, 2) : 0;
    return n + dexo + (Number(arm.bonus) || 0) + bEsc;
  }
  let b = 10 + mDes;
  if (clases.includes("Monje") && !esc) b = 10 + mDes + calcMod(char.sab);
  else if (clases.includes("Bárbaro")) b = 10 + mDes + calcMod(char.con);
  else if (clases.includes("Hechicero") && subs.includes("✦ Hechicería Dracónica")) b = 13 + mDes;
  return b + bEsc;
};
const calcCA = char => (char.ca !== "" && char.ca != null && !isNaN(Number(char.ca))) ? Number(char.ca) : calcCAAuto(char);
// Iniciativa: Des + (Alerta: competencia) o (Acción ingeniosa: ½ competencia)
const calcIniciativa = char => {
  const prof = calcProf(nivelTotal(char.progresion));
  const extra = tieneDote(char, "✦ Alerta") ? prof : tieneAccionIngeniosa(char) ? Math.floor(prof / 2) : 0;
  return calcMod(char.des) + extra;
};
const salvValor = (char, a) =>
  calcMod(char[a]) + (char.salv[a] ? calcProf(nivelTotal(char.progresion)) : 0);

// ─── Pestaña: Básico ─────────────────────────────────────────────────────────

const btnTexto = {
  borderRadius: 4, border: `1px solid ${P?.border || "#5a3a18"}`, background: "transparent",
  cursor: "pointer", fontSize: 11, padding: "4px 10px", color: P?.goldLt || "#e8c87a", fontFamily: "inherit",
};
const btnSmall = {
  width: 26, height: 26, borderRadius: 4, border: `1px solid ${P?.border || "#5a3a18"}`,
  background: "transparent", cursor: "pointer", fontSize: 16, lineHeight: 1,
  display: "flex", alignItems: "center", justifyContent: "center", padding: 0,
  flexShrink: 0,
};

function TabBasico({ char, u, un, handleTrasfondo, handleAsiTrasfondo, handleProgClase, handleProgHab, handlePericia }) {
  const datosT = DATOS_TRASFONDO[char.trasfondo];
  const nTotal = nivelTotal(char.progresion);
  const prof   = calcProf(nTotal);

  const updProg = (i, campo, valor) =>
    u("progresion", char.progresion.map((p, idx) =>
      idx === i ? { ...p, [campo]: valor } : p
    ));

  const addClase = () =>
    u("progresion", [...char.progresion, { clase: "", subclase: "", niveles: 1 }]);

  const delClase = i =>
    u("progresion", char.progresion.filter((_, idx) => idx !== i));

  return (
    <div style={{ display: "grid", gap: 12 }}>

      {/* Nombre e inspiración */}
      <Card>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <Field label="Nombre del Personaje" style={{ flex: 1 }}>
            <Inp value={char.nombre} onChange={v => u("nombre", v)}
              placeholder="Thorin el Valiente..."
              style={{ fontSize: 20, fontFamily: "Cinzel, serif", padding: "6px 10px" }} />
          </Field>
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            <Lbl>Inspiración heroica</Lbl>
            <button onClick={() => u("inspiracion", !char.inspiracion)} style={{
              width: 46, height: 46, borderRadius: "50%",
              background: char.inspiracion ? P.gold : "transparent",
              border: `2px solid ${P.gold}`,
              color: char.inspiracion ? P.bg : P.gold,
              fontSize: 22, cursor: "pointer", display: "flex",
              alignItems: "center", justifyContent: "center",
            }}>✦</button>
          </div>
        </div>
      </Card>

      {/* Progresión de clase */}
      <Card>
        <SecTitle>Progresión de Clase</SecTitle>
        <div style={{ display: "grid",
          gridTemplateColumns: "1fr 1fr 88px auto", gap: 6, marginBottom: 4 }}>
          <Lbl>Clase</Lbl><Lbl>Subclase</Lbl><Lbl>Niveles</Lbl><span/>
        </div>

        {char.progresion.map((p, i) => {
          const profData  = PROF_CLASE[p.clase];
          const habEleg   = char.profClases[p.clase]?.hab || [];
          const opciones  = profData ? (profData.ops || HABS.map(h => h.id)) : [];

          return (
            <div key={i} style={{ marginBottom: 10 }}>
              {/* Fila principal */}
              <div style={{ display: "grid",
                gridTemplateColumns: "1fr 1fr 88px auto", gap: 6, marginBottom: 4,
                alignItems: "center" }}>

                <select value={p.clase}
                  onChange={e => handleProgClase(i, e.target.value)}
                  style={{ ...baseInput, cursor: "pointer" }}>
                  <option value="">— elige —</option>
                  {CLASES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                <div>
                  <input value={p.subclase}
                    onChange={e => updProg(i, "subclase", e.target.value)}
                    list={`sc-${i}`}
                    placeholder={p.clase ? "Subclase…" : "—"}
                    disabled={!p.clase}
                    style={{ ...baseInput, color: p.clase ? P.text : P.textDim }} />
                  <datalist id={`sc-${i}`}>
                    {(SUBCLASES[p.clase] || []).map(s => <option key={s} value={s} />)}
                  </datalist>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <button onClick={() => updProg(i, "niveles", Math.max(1, p.niveles - 1))}
                    style={{ ...btnSmall, color: P.crimsonLt, border: `1px solid ${P.border}` }}>−</button>
                  <div style={{ flex: 1, textAlign: "center", fontWeight: 700,
                    color: P.gold, fontSize: 16 }}>{p.niveles}</div>
                  <button onClick={() => {
                      const resto = 20 - nTotal + p.niveles;
                      updProg(i, "niveles", Math.min(resto, p.niveles + 1));
                    }}
                    style={{ ...btnSmall, color: P.goldLt, border: `1px solid ${P.border}` }}>+</button>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 10, color: P.textDim, minWidth: 22 }}>
                    {p.clase ? DADO_CLASE[p.clase] : ""}
                  </span>
                  {char.progresion.length > 1 && (
                    <button onClick={() => delClase(i)}
                      style={{ background: "transparent", border: "none",
                        color: P.crimsonLt, cursor: "pointer", fontSize: 15, padding: 0 }}>✕</button>
                  )}
                </div>
              </div>

              {/* Panel de proficiencias de la clase */}
              {profData && (
                <div style={{
                  background: P.surface, border: `1px solid ${P.borderDim}`,
                  borderRadius: 4, padding: "8px 10px", fontSize: 12,
                }}>
                  <div style={{ marginBottom: 6, color: P.textDim }}>
                    <span style={{ color: P.gold }}>✦ Salvaciones auto-aplicadas: </span>
                    {profData.salv.map(s => ATTR_NOMBRE[s]).join(", ")}
                    <span style={{ marginLeft: 10, color: habEleg.length >= profData.n ? "#7fc47f" : P.textDim }}>
                      · Habilidades: {habEleg.length}/{profData.n}
                      {habEleg.length >= profData.n ? " ✓" : " (elige)"}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px" }}>
                    {opciones.map(habId => {
                      const hab = HABS.find(h => h.id === habId);
                      if (!hab) return null;
                      const checked   = habEleg.includes(habId);
                      const bloqueado = !checked && habEleg.length >= profData.n;
                      return (
                        <label key={habId} style={{
                          display: "flex", alignItems: "center", gap: 5,
                          cursor: bloqueado ? "not-allowed" : "pointer",
                          opacity: bloqueado ? 0.35 : 1, color: checked ? P.goldLt : P.text,
                        }}>
                          <input type="checkbox" checked={checked}
                            disabled={bloqueado}
                            onChange={e => handleProgHab(p.clase, habId, e.target.checked)}
                            style={{ accentColor: P.gold, cursor: "pointer" }} />
                          {hab.nombre}
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Pericia concedida por la clase */}
              {p.clase && hueco_pericias(p.clase, p.niveles) > 0 && (() => {
                const cupo = hueco_pericias(p.clase, p.niveles);
                const elegidas = (char.pericClases || {})[p.clase] || [];
                const permitidas = PERICIA_RESTRINGIDA[p.clase];
                const cand = HABS.filter(h => (!permitidas || permitidas.includes(h.id)) && (char.hab[h.id] || elegidas.includes(h.id)));
                return (
                  <div style={{ background: P.surface, border: `1px solid ${P.borderDim}`, borderRadius: 4,
                    padding: "8px 10px", fontSize: 12, marginTop: 6 }}>
                    <div style={{ marginBottom: 6, color: P.textDim }}>
                      <span style={{ color: P.gold }}>✦ Pericia de {p.clase.toLowerCase()}: </span>
                      <span style={{ color: elegidas.length >= cupo ? "#7fc47f" : P.textDim }}>
                        {elegidas.length}/{cupo}{elegidas.length >= cupo ? " ✓" : " (elige entre tus competencias)"}
                      </span>
                    </div>
                    {cand.length === 0 && <div style={{ color: P.textDim }}>Elige antes las competencias en habilidades.</div>}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px" }}>
                      {cand.map(h => {
                        const checked = elegidas.includes(h.id);
                        const otra = !checked && char.exp[h.id];
                        const bloqueado = otra || (!checked && elegidas.length >= cupo);
                        return (
                          <label key={h.id} style={{ display: "flex", alignItems: "center", gap: 5,
                            cursor: bloqueado ? "not-allowed" : "pointer", opacity: bloqueado ? 0.35 : 1,
                            color: checked ? P.goldLt : P.text }}>
                            <input type="checkbox" checked={checked} disabled={bloqueado}
                              onChange={e => handlePericia(p.clase, h.id, e.target.checked)}
                              style={{ accentColor: P.gold, cursor: "pointer" }} />
                            {h.nombre}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Herramientas concedidas por la clase */}
              {p.clase && (() => {
                const ie = char.progresion.filter(q => q.clase).indexOf(p);
                const fija = (ie === 0 ? HERR_CLASE_INI : HERR_CLASE_MUL)[p.clase];
                const huecos = herrHuecos(char).filter(x => x.origen === p.clase);
                if (!fija && huecos.length === 0) return null;
                const eleg = char.herrElegidas || {};
                const hechas = huecos.filter(x => eleg[x.id]).length;
                return (
                  <div style={{ background: P.surface, border: `1px solid ${P.borderDim}`, borderRadius: 4,
                    padding: "8px 10px", fontSize: 12, marginTop: 6 }}>
                    <div style={{ marginBottom: huecos.length ? 6 : 0, color: P.textDim }}>
                      <span style={{ color: P.gold }}>✦ Herramientas de {p.clase.toLowerCase()}: </span>
                      {fija && <span>{fija} (automático)</span>}
                      {huecos.length > 0 && (
                        <span style={{ marginLeft: fija ? 10 : 0, color: hechas >= huecos.length ? "#7fc47f" : P.textDim }}>
                          {hechas}/{huecos.length}{hechas >= huecos.length ? " ✓" : " (elige)"}
                        </span>
                      )}
                    </div>
                    {huecos.map(x => {
                      const usadas = Object.entries(eleg).filter(([k]) => k !== x.id).map(([, v]) => v);
                      return (
                        <Field key={x.id} label={HERR_TIPO_TXT[x.tipo]}>
                          <Sel value={eleg[x.id] || ""} placeholder="— elige —"
                            options={HERR_OPCIONES[x.tipo].filter(o => !usadas.includes(o))}
                            onChange={v => u("herrElegidas", { ...eleg, [x.id]: v })} />
                        </Field>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          );
        })}

        <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 4, flexWrap: "wrap" }}>
          {nTotal < 20 && <Btn onClick={addClase} variant="gold">+ Multiclase</Btn>}
          <div style={{ fontSize: 13, color: P.textDim }}>
            Niv. total <span style={{ color: P.gold, fontWeight: 700 }}>{nTotal}/20</span>
            {" · "}Competencia <span style={{ color: P.gold, fontWeight: 700 }}>{fmtBono(prof)}</span>
            {" · "}Dados: <span style={{ color: P.goldLt }}>{dadosGolpeTexto(char.progresion)}</span>
          </div>
        </div>
      </Card>

      {/* Especie, Trasfondo */}
      <Card>
        <SecTitle>Origen</SecTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
          <Field label="Especie">
            <Sel value={char.especie} onChange={v => u("especie", v)} options={ESPECIES} placeholder="— elige —" />
          </Field>
          <Field label="Alineamiento">
            <Sel value={char.alineamiento} onChange={v => u("alineamiento", v)} options={ALINEAMIENTOS} placeholder="— elige —" />
          </Field>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          <Field label="Trasfondo">
            <select value={char.trasfondo} onChange={e => handleTrasfondo(e.target.value)}
              style={{ ...baseInput, cursor: "pointer" }}>
              <option value="">— elige —</option>
              {TRASFONDOS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Divinidad Patrona">
            <Inp value={char.divinidad} onChange={v => u("divinidad", v)} placeholder="Ej. Tyr, Lolth…" />
          </Field>
          <Field label="Puntos de experiencia">
            <Num value={char.xp} onChange={v => u("xp", Math.max(0, v))} min={0} />
          </Field>
        </div>
        {datosT && (
          <div style={{ marginTop: 10, background: `${P.gold}12`, border: `1px solid ${P.gold}45`,
            borderRadius: 5, padding: "10px 12px", fontSize: 12 }}>
            <div style={{ color: P.gold, fontFamily: "Cinzel, serif",
              fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
              ✦ Incremento de puntuación de característica
            </div>
            {/* Reparto: +2 y +1 a dos características distintas, o +1 a las tres del trasfondo */}
            <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
              {[["21", "+2 / +1"], ["111", "+1 / +1 / +1"]].map(([m, et]) => (
                <button key={m} onClick={() => handleAsiTrasfondo("modo", m)}
                  style={{ ...btnTexto, background: (char.asiElegido?.modo || "21") === m ? `${P.gold}35` : "transparent" }}>
                  {et}
                </button>
              ))}
              {(char.asiElegido?.modo === "111") && (
                <span style={{ fontSize: 11, color: P.textDim, alignSelf: "center" }}>
                  {(datosT.elegibles || []).map(a => `${ATTR_CORTO[a]} +1`).join(" · ")}
                </span>
              )}
            </div>
            {(char.asiElegido?.modo || "21") === "21" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
              {[["dos", "+2"], ["uno", "+1"]].map(([campo, etiq]) => (
                <div key={campo}>
                  <Lbl style={{ fontSize: 10, marginBottom: 3 }}>
                    {etiq} · <span style={{ color: P.textDim }}>Sugerido: {ATTR_NOMBRE[Object.entries(datosT.asi).find(([,v]) => v === (campo==="dos"?2:1))?.[0]] || "—"}</span>
                  </Lbl>
                  <select value={char.asiElegido?.[campo] || ""}
                    onChange={e => handleAsiTrasfondo(campo, e.target.value)}
                    style={{ ...baseInput, cursor: "pointer", fontSize: 11 }}>
                    <option value="">— elige —</option>
                    {(datosT.elegibles || ATTRS).filter(a => a !== char.asiElegido?.[campo === "dos" ? "uno" : "dos"]).map(a => <option key={a} value={a}>{ATTR_NOMBRE[a]}</option>)}
                  </select>
                </div>
              ))}
            </div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 16px", fontSize: 11 }}>
              <div><span style={{ color: P.textDim }}>Competencias: </span>
                <span>{datosT.habilidades.map(id => HABS.find(h => h.id === id)?.nombre).join(", ")}</span>
              </div>
              <div><span style={{ color: P.textDim }}>Herramienta: </span><span>{datosT.herramienta}</span></div>
              <div style={{ gridColumn: "1/-1" }}><span style={{ color: P.textDim }}>Dote de origen: </span>
                <span style={{ color: P.goldLt }}>{datosT.dote}</span>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Idiomas */}
      {(() => {
        const info = idiomasInfo(char);
        const hechos = info.huecos.filter(h => info.eleg[h.id]).length;
        return (
          <Card>
            <SecTitle>Idiomas</SecTitle>
            <div style={{ fontSize: 12, color: P.textDim, marginBottom: 6 }}>
              Automáticos: <span style={{ color: P.goldLt }}>{info.fijos.join(", ")}</span>
              <span style={{ marginLeft: 10, color: hechos >= info.huecos.length ? "#7fc47f" : P.textDim }}>
                · A elegir: {hechos}/{info.huecos.length}{hechos >= info.huecos.length ? " ✓" : ""}
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {info.huecos.map(h => {
                const usados = [...info.fijos, ...Object.entries(info.eleg).filter(([k]) => k !== h.id).map(([, v]) => v)];
                const ops = (h.est ? IDIOMAS_ESTANDAR : [...IDIOMAS_ESTANDAR, ...IDIOMAS_INUSUALES]).filter(o => !usados.includes(o));
                return (
                  <Field key={h.id} label={`Idioma (${h.origen})`}>
                    <Sel value={info.eleg[h.id] || ""} placeholder="— elige —" options={ops}
                      onChange={v => u("idiomasElegidos", { ...info.eleg, [h.id]: v })} />
                  </Field>
                );
              })}
            </div>
          </Card>
        );
      })()}

      <Card>
        <SecTitle>Información del Jugador</SecTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Field label="Nombre del Jugador">
            <Inp value={char.jugador} onChange={v => u("jugador", v)} />
          </Field>
          <Field label="Divinidad Patrona" style={{ display: "none" }}><span/></Field>
        </div>
      </Card>

      <div style={{ background: `${P.crimson}18`, border: `1px solid ${P.crimson}55`,
        borderRadius: 6, padding: "10px 14px", fontSize: 12, color: P.textDim, lineHeight: 1.6 }}>
        <span style={{ color: P.crimsonLt, fontWeight: 700, fontFamily: "Cinzel, serif" }}>✦ Reglas 2024 — </span>
        Los <strong style={{ color: P.text }}>trasfondos</strong> otorgan bonificaciones a características (+2/+1) y una <strong style={{ color: P.text }}>dote de nivel 1</strong>.
        Las <strong style={{ color: P.text }}>especies</strong> ya no otorgan bonos de característica.
        El multiclase tiene requisitos mínimos de característica según las clases combinadas.
      </div>
    </div>
  );
}

// ─── Pestaña: Atributos ───────────────────────────────────────────────────────

// ─── Generación de características (PHB 2024, cap. 2, paso 3) ───────────────
function GeneracionCaracteristicas({ char, u }) {
  const metodo = char.metodoCar || "libre";
  const { tras, dotes, otros } = modsCaracteristica(char);
  const base = baseSegunMetodo(char);
  const gastados = ATTRS.reduce((t, a) => t + (COSTE_PUNTOS[char.compra?.[a]] ?? 0), 0);
  const valores = metodo === "estandar" ? MATRIZ_ESTANDAR : (char.tiradas || []).map(t => t.total);
  const usados = Object.values(char.asignacion || {}).filter(v => v !== "" && v !== undefined).map(Number);
  const tieneDon = (char.dotes || []).some(d => d.nombre.startsWith("★"));
  const METODOS = [["libre", "Asignación libre"], ["estandar", "Matriz estándar"], ["tiradas", "Tiradas de dados"], ["puntos", "Sistema de puntos"]];
  const th = { fontSize: 10, color: P.textDim, fontWeight: 400, padding: "2px 6px", textAlign: "center" };
  const td = { padding: "3px 6px", textAlign: "center", fontSize: 13 };
  const cambiarMetodo = m => u("metodoCar", m);
  return (
    <Card>
      <SecTitle>Generación de características</SecTitle>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {METODOS.map(([m, et]) => (
          <button key={m} onClick={() => cambiarMetodo(m)}
            style={{ ...btnTexto, background: metodo === m ? `${P.gold}35` : "transparent" }}>{et}</button>
        ))}
      </div>
      <div style={{ fontSize: 11, color: P.textDim, marginBottom: 8, lineHeight: 1.5 }}>
        {metodo === "libre"    && "Escribe directamente la puntuación base de cada característica."}
        {metodo === "estandar" && "Asigna 15, 14, 13, 12, 10 y 8, cada valor a una característica."}
        {metodo === "tiradas"  && "Tira 4d6 seis veces (se descarta el dado menor) y asigna cada resultado a una característica."}
        {metodo === "puntos"   && <>Tienes {PUNTOS_TOTALES} puntos; cada característica va de 8 a 15. Gastados: <b style={{ color: gastados > PUNTOS_TOTALES ? P.crimsonLt : P.goldLt }}>{gastados}</b> · Quedan: <b style={{ color: gastados > PUNTOS_TOTALES ? P.crimsonLt : P.goldLt }}>{PUNTOS_TOTALES - gastados}</b></>}
      </div>
      {metodo === "tiradas" && (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
          <button style={btnTexto} onClick={() => { u("tiradas", Array.from({ length: 6 }, tirar4d6)); u("asignacion", {}); }}>
            🎲 {(char.tiradas || []).length ? "Volver a tirar" : "Tirar 6 × 4d6"}
          </button>
          {(char.tiradas || []).map((t, i) => (
            <span key={i} title={`Dados: ${t.dados.join(", ")}`} style={{ fontSize: 12, padding: "2px 6px", borderRadius: 4,
              border: `1px solid ${P.border}`, opacity: usados.includes(i) ? 0.4 : 1 }}>
              <b style={{ color: P.gold }}>{t.total}</b> <span style={{ color: P.textDim, fontSize: 10 }}>({t.dados.join("·")})</span>
            </span>
          ))}
        </div>
      )}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr>
          <th style={{ ...th, textAlign: "left" }}>Característica</th><th style={th}>Base</th><th style={th}>Trasfondo</th>
          <th style={th}>Dotes</th><th style={th}>Otros</th><th style={th}>Total</th><th style={th}>Mod.</th>
        </tr></thead>
        <tbody>
          {ATTRS.map(a => {
            const total = char[a];
            const pasa = total > (tieneDon ? 30 : 20);
            return (
              <tr key={a} style={{ borderTop: `1px solid ${P.borderDim}` }}>
                <td style={{ ...td, textAlign: "left", fontSize: 12 }}>{ATTR_NOMBRE[a]}</td>
                <td style={td}>
                  {metodo === "libre" && (
                    <input type="number" value={char.base?.[a] ?? 10} min={1} max={30}
                      onChange={e => u("base", { ...char.base, [a]: Math.max(1, Math.min(30, Number(e.target.value) || 1)) })}
                      style={{ ...baseInput, width: 52, textAlign: "center", padding: "2px 4px" }} />
                  )}
                  {metodo === "puntos" && (
                    <div style={{ display: "flex", gap: 4, alignItems: "center", justifyContent: "center" }}>
                      <button style={btnSmall} disabled={(char.compra?.[a] ?? 8) <= 8}
                        onClick={() => u("compra", { ...char.compra, [a]: (char.compra?.[a] ?? 8) - 1 })}>−</button>
                      <b style={{ minWidth: 20 }}>{char.compra?.[a] ?? 8}</b>
                      <button style={btnSmall}
                        disabled={(char.compra?.[a] ?? 8) >= 15 || gastados + (COSTE_PUNTOS[(char.compra?.[a] ?? 8) + 1] - COSTE_PUNTOS[char.compra?.[a] ?? 8]) > PUNTOS_TOTALES}
                        onClick={() => u("compra", { ...char.compra, [a]: (char.compra?.[a] ?? 8) + 1 })}>+</button>
                    </div>
                  )}
                  {(metodo === "estandar" || metodo === "tiradas") && (
                    <select value={char.asignacion?.[a] ?? ""}
                      onChange={e => u("asignacion", { ...char.asignacion, [a]: e.target.value === "" ? "" : Number(e.target.value) })}
                      style={{ ...baseInput, width: 64, padding: "2px 4px", cursor: "pointer" }}>
                      <option value="">—</option>
                      {valores.map((v, i) => (usados.includes(i) && char.asignacion?.[a] !== i) ? null :
                        <option key={i} value={i}>{v}</option>)}
                    </select>
                  )}
                </td>
                <td style={{ ...td, color: P.textDim }}>{tras[a] ? `+${tras[a]}` : "—"}</td>
                <td style={{ ...td, color: P.textDim }}>{dotes[a] ? `+${dotes[a]}` : "—"}</td>
                <td style={td}>
                  <input type="number" value={otros[a] ?? 0}
                    onChange={e => u("otrosMod", { ...char.otrosMod, [a]: Number(e.target.value) || 0 })}
                    style={{ ...baseInput, width: 46, textAlign: "center", padding: "2px 4px" }} />
                </td>
                <td style={{ ...td, fontWeight: 700, color: pasa ? P.crimsonLt : P.gold }} title={pasa ? "Supera el máximo de 20 (30 con un don épico)" : ""}>
                  {total}{pasa ? " ⚠" : ""}
                </td>
                <td style={{ ...td, color: P.goldLt }}>{fmtBono(calcMod(total))}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div style={{ fontSize: 10, color: P.textDim, marginTop: 6, lineHeight: 1.5 }}>
        Trasfondo: se elige en «Básico». Dotes: elige la característica en cada dote («Combate»). Otros: objetos mágicos u otros efectos.
        {(metodo === "estandar" || metodo === "tiradas") && " Las características sin asignar cuentan como 10."}
      </div>
    </Card>
  );
}

function TabAtributos({ char, u, un }) {
  const prof = calcProf(nivelTotal(char.progresion));
  const percPasiva = 10 + habValor(char, HABS.find(h => h.id === "percepcion"));

  return (
    <div style={{ display: "grid", gap: 12 }}>
    <GeneracionCaracteristicas char={char} u={u} />
    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 12 }}>

      {/* Columna izquierda: puntuaciones + salvaciones */}
      <div style={{ display: "grid", gap: 12, alignContent: "start" }}>

        {/* Info rápida */}
        <Card style={{ textAlign: "center" }}>
          <div style={{ fontSize: 11, color: P.textDim, marginBottom: 4 }}>Bonificador de competencia</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: P.gold, fontFamily: "Cinzel, serif" }}>
            {fmtBono(prof)}
          </div>
          <div style={{ marginTop: 8, fontSize: 11, color: P.textDim }}>Percepción Pasiva</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: P.goldLt }}>{percPasiva}</div>
        </Card>

        {/* Puntuaciones de característica */}
        <Card>
          <SecTitle>Características</SecTitle>
          <div style={{ display: "grid", gap: 6 }}>
            {ATTRS.map(a => {
              const mod = calcMod(char[a]);
              return (
                <div key={a} style={{
                  background: P.surface, border: `1px solid ${P.border}`,
                  borderRadius: 6, padding: "6px 8px", textAlign: "center",
                }}>
                  <div style={{ fontSize: 9, color: P.textDim, textTransform: "uppercase",
                    letterSpacing: "0.1em", fontFamily: "Cinzel, serif" }}>
                    {ATTR_NOMBRE[a]}
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: P.gold, lineHeight: 1.1 }}>
                    {fmtBono(mod)}
                  </div>
                  <div style={{ fontSize: 13, color: P.text, marginTop: 2 }}>{char[a]}</div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Tiradas de salvación */}
        <Card>
          <SecTitle>Tiradas de Salvación</SecTitle>
          {ATTRS.map(a => (
            <div key={a} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <CompCircle comp={char.salv[a]} exp={false}
                onCycle={() => un("salv", a, !char.salv[a])} />
              <span style={{ fontWeight: 700, color: P.goldLt, minWidth: 26, fontSize: 13, textAlign: "right" }}>
                {fmtBono(salvValor(char, a))}
              </span>
              <span style={{ fontSize: 12, color: P.text }}>{ATTR_NOMBRE[a]}</span>
            </div>
          ))}
        </Card>
      </div>

      {/* Columna derecha: habilidades */}
      <Card>
        <SecTitle>Habilidades</SecTitle>
        <div style={{ fontSize: 11, color: P.textDim, marginBottom: 10, lineHeight: 1.6 }}>
          Clic para ciclar: Sin competencia → <span style={{ color: P.crimson }}>● Competencia</span> → <span style={{ color: P.gold }}>✦ Maestría</span> (doble bono, nuevo en 2024)
        </div>
        <div style={{ display: "grid", gap: 3 }}>
          {HABS.map(h => {
            const val = habValor(char, h);
            const comp = char.hab[h.id];
            const exp  = char.exp[h.id];
            const onCycle = () => {
              if (!comp)     { un("hab", h.id, true); un("exp", h.id, false); }
              else if (!exp) { un("exp", h.id, true); }
              else           { un("hab", h.id, false); un("exp", h.id, false); }
            };
            return (
              <div key={h.id} style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "3px 6px", borderRadius: 4,
                background: comp ? `${P.crimson}15` : "transparent",
              }}>
                <CompCircle comp={comp} exp={exp} onCycle={onCycle} />
                <span style={{ fontWeight: 700, color: P.goldLt, minWidth: 28,
                  fontSize: 13, textAlign: "right" }}>
                  {fmtBono(val)}
                </span>
                <span style={{ fontSize: 13, color: P.text, flex: 1 }}>{h.nombre}</span>
                <span style={{ fontSize: 9, color: P.textDim }}>{ATTR_CORTO[h.attr]}</span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
    </div>
  );
}

// ─── Pestaña: Combate ─────────────────────────────────────────────────────────

function TabCombate({ char, u }) {
  const modDes = calcMod(char.des);
  const modCon = calcMod(char.con);
  const modSab = calcMod(char.sab);
  const mod = modDes; // alias para Iniciativa y otros usos previos

  // Defensa sin armadura según clase (PHB 2024)
  // Monje: 10+DES+SAB solo sin armadura NI escudo
  // Bárbaro: 10+DES+CON sin armadura (escudo OK)
  const tieneArmaEquipada  = (char.armaduras || []).some(a => a.equipada && a.tipo !== "Escudo");
  const tieneEscudoEquipado = (char.armaduras || []).some(a => a.equipada && a.tipo === "Escudo");
  const clases   = char.progresion.map(p => p.clase);
  const subclases = char.progresion.map(p => p.subclase);
  const esMonje    = clases.includes("Monje");
  const esBarbaro  = clases.includes("Bárbaro");
  const esDraconico = clases.includes("Hechicero") && subclases.includes("✦ Hechicería Dracónica");

  const calcCADefecto = () => {
    if (tieneArmaEquipada) return 10 + modDes; // armadura equipada manda
    if (esMonje && !tieneEscudoEquipado) return 10 + modDes + modSab;
    if (esBarbaro)  return 10 + modDes + modCon;
    if (esDraconico) return 13 + modDes;
    return 10 + modDes;
  };
  const caDefecto = calcCAAuto(char);
  const caHint = (() => {
    if (tieneArmaEquipada) return null;
    if (esMonje && !tieneEscudoEquipado) return `10+DES+SAB (Monje)`;
    if (esMonje && tieneEscudoEquipado)  return `10+DES (Monje+escudo)`;
    if (esBarbaro)  return `10+DES+CON (Bárbaro)`;
    if (esDraconico) return `13+DES (Dracónico)`;
    return null;
  })();
  const caDisplay = char.ca !== "" ? char.ca : caDefecto;

  const addAtaque = (tipoAtk = "manual") => u("ataques", [
    ...char.ataques,
    { nombre: "", bono: "", dano: "", tipo: "", maestria: "—", tipoAtk,
      ...(tipoAtk === "arma" ? { arma: (char.armas || [])[0]?.nombre || "", magico: (char.armas || [])[0]?.bonus || 0 } : {}) },
  ]);
  const delAtaque = i => u("ataques", char.ataques.filter((_, idx) => idx !== i));
  const updAtaque = (i, k, v) =>
    u("ataques", char.ataques.map((a, idx) => (idx === i ? { ...a, [k]: v } : a)));

  return (
    <div style={{ display: "grid", gap: 12 }}>

      {/* Estadísticas principales */}
      <Card>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {[
            { label: "Clase de armadura", content: (
              <div>
                <input type="number" value={char.ca}
                  onChange={e => u("ca", e.target.value)}
                  placeholder={`${caDisplay}`}
                  style={{ ...baseInput, fontSize: 30, fontWeight: 700, textAlign: "center",
                    color: P.gold, background: "transparent", border: "none",
                    padding: 0, width: "100%" }} />
                {caHint && (
                  <div style={{ fontSize: 10, color: P.textDim, textAlign: "center", marginTop: 2 }}>
                    {caHint}
                  </div>
                )}
              </div>
            )},
            { label: "Iniciativa", content: (() => {
              const nTotal = nivelTotal(char.progresion);
              const prof   = calcProf(nTotal);
              const iniciativa = calcIniciativa(char), bonusAI = iniciativa - mod;
              return (
                <div>
                  <div style={{ fontSize: 30, fontWeight: 700, color: P.gold,
                    textAlign: "center", fontFamily: "Cinzel, serif" }}>
                    {fmtBono(iniciativa)}
                  </div>
                  <div style={{ fontSize: 10, color: P.textDim, textAlign: "center" }}>
                    {bonusAI ? `DES${fmtBono(mod)}${tieneDote(char, "✦ Alerta") ? "+Prof" : "+½Prof"}` : `DES ${fmtBono(mod)}`}
                  </div>
                </div>
              );
            })()},
            { label: "Velocidad", content: (() => {
              const vel = calcVelocidad(char);
              return (
                <div title={vel.notas.join("\n")}>
                  <div style={{ fontSize: 30, fontWeight: 700, color: P.gold, textAlign: "center", fontFamily: "Cinzel, serif" }}>
                    {vel.texto}
                  </div>
                  {vel.extra.length > 0 && <div style={{ fontSize: 11, color: P.goldLt, textAlign: "center" }}>{vel.extra.join(" · ")}</div>}
                  <div style={{ fontSize: 10, color: P.textDim, textAlign: "center", lineHeight: 1.4 }}>{vel.notas.join(" · ")}</div>
                  {vel.temp.length > 0 && <div style={{ fontSize: 10, color: P.textDim, textAlign: "center" }}>{vel.temp.join(" · ")}</div>}
                  <div style={{ display: "flex", gap: 4, justifyContent: "center", alignItems: "center", fontSize: 10, color: P.textDim, marginTop: 3 }}>
                    Otros (m) <Num value={char.velOtros || 0} onChange={v => u("velOtros", v)} min={-30} max={30} style={{ width: 52, padding: "1px 4px", fontSize: 11 }} />
                  </div>
                </div>
              );
            })()},
          ].map(({ label, content }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <Lbl>{label}</Lbl>
              {content}
            </div>
          ))}
        </div>
      </Card>

      {/* Puntos de golpe */}
      <Card>
        <SecTitle>Puntos de Golpe</SecTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 14 }}>
          <div>
            <Lbl>Máximo</Lbl>
            <Num value={char.pvMax} onChange={v => u("pvMax", v)}
              style={{ fontSize: 22, textAlign: "center", color: P.gold }} />
          </div>
          <div>
            <Lbl>Actuales</Lbl>
            <Num value={char.pvActuales} onChange={v => u("pvActuales", v)}
              style={{ fontSize: 22, textAlign: "center",
                color: char.pvActuales <= 0 ? P.crimsonLt : P.text }} />
          </div>
          <div>
            <Lbl>Temporales</Lbl>
            <Num value={char.pvTemp} onChange={v => u("pvTemp", v)}
              style={{ fontSize: 22, textAlign: "center", color: "#6fa8dc" }} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <Lbl>Dados de golpe</Lbl>
            <div style={{ fontSize: 13, color: P.goldLt, padding: "6px 0", lineHeight: 1.6 }}>
              {dadosGolpeTexto(char.progresion)}
            </div>
          </div>
          <div>
            <Lbl>Usados / Total</Lbl>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Num value={char.dadoGolpeUsado}
                onChange={v => u("dadoGolpeUsado", Math.max(0, v))} min={0}
                style={{ color: P.textDim }} />
              <span style={{ color: P.textDim }}>/</span>
              <div style={{ fontSize: 20, fontWeight: 700,
                color: nivelTotal(char.progresion) - char.dadoGolpeUsado > 0 ? P.gold : P.crimsonLt }}>
                {Math.max(0, nivelTotal(char.progresion) - char.dadoGolpeUsado)}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tiradas de muerte */}
      <Card>
        <SecTitle>Salvaciones contra la muerte</SecTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {[
            { key: "muerteExito", label: "✓ Éxitos",  color: "#4a9c4a" },
            { key: "muerteFallo", label: "✗ Fallos",  color: P.crimsonLt },
          ].map(({ key, label, color }) => (
            <div key={key}>
              <Lbl>{label}</Lbl>
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                {[1, 2, 3].map(i => (
                  <button key={i}
                    onClick={() => u(key, char[key] === i ? i - 1 : i)}
                    style={{
                      width: 32, height: 32, borderRadius: "50%",
                      background: i <= char[key] ? color : "transparent",
                      border: `2px solid ${color}`, cursor: "pointer",
                    }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Ataques */}
      <Card>
        <SecTitle>Ataques y Acciones de Combate</SecTitle>
        {nivelEn(char, "Bárbaro") > 0 && (
          <label style={{ fontSize: 12, display: "flex", gap: 6, alignItems: "center", marginBottom: 8, cursor: "pointer" }}>
            <input type="checkbox" checked={!!char.enFuria} onChange={e => u("enFuria", e.target.checked)} />
            Enfurecido (suma el daño por furia a los ataques con Fuerza)
          </label>
        )}
        <div style={{ display: "grid", gap: 8 }}>
          {char.ataques.map((a, i) => {
            const auto = a.tipoAtk && a.tipoAtk !== "manual";
            const r = auto ? calcAtaque(char, a) : null;
            const w = ARMAS_DB.find(x => x.nombre === a.arma);
            const props = (w?.props || "").toLowerCase();
            const sel = { ...baseInput, padding: "3px 6px", fontSize: 12, width: "auto", cursor: "pointer" };
            const chk = (k, txt) => (
              <label key={k} style={{ fontSize: 11, display: "flex", gap: 4, alignItems: "center", cursor: "pointer" }}>
                <input type="checkbox" checked={!!a[k]} onChange={e => updAtaque(i, k, e.target.checked)} />{txt}
              </label>);
            return (
              <div key={i} style={{ background: P.surface, border: `1px solid ${P.border}`, borderRadius: 5, padding: 8, display: "grid", gap: 6 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.6fr 0.7fr 1.4fr 1fr auto", gap: 6, alignItems: "center" }}>
                  <input value={a.nombre} placeholder={a.arma || "Nombre"} onChange={e => updAtaque(i, "nombre", e.target.value)}
                    style={{ ...baseInput, padding: "3px 6px", fontSize: 12, fontWeight: 700, color: P.goldLt }} />
                  {auto
                    ? <div style={{ fontSize: 15, fontWeight: 700, color: P.gold, textAlign: "center" }}>{r.bono}</div>
                    : <input value={a.bono} placeholder="+0" onChange={e => updAtaque(i, "bono", e.target.value)} style={{ ...baseInput, padding: "3px 6px", fontSize: 12 }} />}
                  {auto && a.tipoAtk === "arma"
                    ? <div style={{ fontSize: 13, color: P.text }}>{r.dano}</div>
                    : <input value={a.dano} placeholder="Daño y tipo" onChange={e => updAtaque(i, "dano", e.target.value)} style={{ ...baseInput, padding: "3px 6px", fontSize: 12 }} />}
                  <select value={a.maestria && a.maestria !== "—" ? a.maestria : (w?.maestria || "—")} onChange={e => updAtaque(i, "maestria", e.target.value)}
                    title="Maestría (solo si puedes usar la maestría de esta arma)" style={sel}>
                    {MAESTRIAS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <button onClick={() => delAtaque(i)}
                    style={{ background: "transparent", border: "none", color: P.crimsonLt, cursor: "pointer", fontSize: 16 }}>✕</button>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", fontSize: 11, color: P.textDim }}>
                  <select value={a.tipoAtk || "manual"} onChange={e => updAtaque(i, "tipoAtk", e.target.value)} style={sel}>
                    <option value="arma">Arma</option><option value="conjuro">Ataque de conjuro</option><option value="manual">Manual</option>
                  </select>
                  {a.tipoAtk === "arma" && <>
                    <select value={a.arma || ""} onChange={e => updAtaque(i, "arma", e.target.value)} style={sel}>
                      <option value="">— arma —</option>
                      <option value={ATAQUE_SIN_ARMAS.nombre}>{ATAQUE_SIN_ARMAS.nombre}</option>
                      {(char.armas || []).length > 0 && <optgroup label="Equipo">
                        {[...new Set((char.armas || []).map(x => x.nombre))].map(n => <option key={"e" + n} value={n}>{n}</option>)}
                      </optgroup>}
                      <optgroup label="Todas las armas">
                        {ARMAS_DB.map(x => <option key={x.nombre} value={x.nombre}>{x.nombre}</option>)}
                      </optgroup>
                    </select>
                    <select value={a.caract || "auto"} onChange={e => updAtaque(i, "caract", e.target.value)} style={sel} title="Característica del ataque">
                      <option value="auto">Caract.: auto</option>
                      {ATTRS.map(x => <option key={x} value={x}>{ATTR_CORTO[x]}</option>)}
                    </select>
                    <select value={a.comp || "auto"} onChange={e => updAtaque(i, "comp", e.target.value)} style={sel} title="Competencia con el arma">
                      <option value="auto">Competencia: auto</option><option value="si">Competente</option><option value="no">No competente</option>
                    </select>
                    {(/versátil/.test(props) || a.arma === ATAQUE_SIN_ARMAS.nombre) && chk("dosManos", a.arma === ATAQUE_SIN_ARMAS.nombre ? "Manos libres" : "A dos manos")}
                    {/arrojadiz/.test(props) && w?.tipo === "melee" && chk("lanzada", "Lanzada")}
                    <span>Mágica</span><Num value={a.magico || 0} onChange={v => updAtaque(i, "magico", v)} min={0} max={3} style={{ width: 44 }} />
                  </>}
                  {auto && <><span>Otros: ataque</span><Num value={a.extraAtk || 0} onChange={v => updAtaque(i, "extraAtk", v)} min={-10} max={10} style={{ width: 44 }} /></>}
                  {a.tipoAtk === "arma" && <><span>daño</span><Num value={a.extraDano || 0} onChange={v => updAtaque(i, "extraDano", v)} min={-10} max={20} style={{ width: 44 }} /></>}
                </div>
                {auto && r.notas.length > 0 && (
                  <div style={{ fontSize: 11, color: r.notas.includes("Sin competencia") ? P.crimsonLt : P.textDim }}>{r.notas.join(" · ")}</div>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Btn onClick={() => addAtaque("arma")} variant="gold">+ Ataque con arma</Btn>
          <Btn onClick={() => addAtaque("conjuro")} variant="gold">+ Ataque de conjuro</Btn>
          <Btn onClick={() => addAtaque("manual")}>+ Manual</Btn>
        </div>
        <div style={{ marginTop: 8, fontSize: 11, color: P.textDim, lineHeight: 1.5 }}>
          Se calculan solos con tus características, tu competencia, la bonificación mágica y los estilos de combate (Tiro con arco, Duelo,
          Armas arrojadizas, Combate sin armas). Combate con dos armas y Armas a dos manos no cambian el número: aplícalos al tirar.
        </div>
      </Card>

      {/* Dotes */}
      <Card>
        <SecTitle>Dotes</SecTitle>
        {(() => {
          const ranuras = ranurasDotes(char);
          const idx = char.dotes.map((d, i) => [d, i]);
          const enRanura = id => idx.find(([d]) => d.ranura === id);
          const sinAsignar = idx.filter(([d]) => !d.ranura || (d.ranura !== "extra" && !ranuras.some(r => r.id === d.ranura)));
          const extras = idx.filter(([d]) => d.ranura === "extra");
          const ocupadas = ranuras.filter(r => enRanura(r.id)).length;
          const libres = ranuras.filter(r => !enRanura(r.id));
          const filaDote = (d, i, tipos) => {
            const dataDote = DATOS_DOTE[d.nombre] || null;
            const descAuto = dataDote ? dataDote.desc : "";
            const asiInfo  = dataDote ? dataDote.asi : null;
            return (
              <div key={i} style={{
                background: P.surface, border: `1px solid ${P.border}`,
                borderRadius: 5, padding: 10, display: "grid",
                gridTemplateColumns: "1fr auto", gap: 8, alignItems: "start",
              }}>
                <div style={{ display: "grid", gap: 6 }}>
                  <input value={d.nombre}
                    onChange={e => {
                      const nombre = e.target.value;
                      const datos = DATOS_DOTE[nombre];
                      u("dotes", char.dotes.map((x, j) => j === i ? { ...x, nombre, desc: datos ? datos.desc : x.desc } : x));
                    }}
                    placeholder="Nombre de la dote"
                    list={tipos ? lista(tipos) : "dotes-list"}
                    style={{ ...baseInput, fontWeight: 700, color: P.goldLt }} />
                  {descAuto && (
                    <div style={{ fontSize: 12, color: P.textDim, lineHeight: 1.5,
                      background: P.card, borderRadius: 4, padding: "6px 8px",
                      border: `1px solid ${P.borderDim}` }}>
                      {descAuto}
                    </div>
                  )}
                  {asiInfo && (
                    <div style={{ fontSize: 11, color: P.gold, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                      <span style={{ fontWeight: 700 }}>ASI:</span>
                      {asiInfo.elige ? (
                        <span>+1 a {asiInfo.elige === 2 ? "dos características (o +2 a una: elige la misma dos veces)" : "una característica"}
                          {asiInfo.opciones ? ` (${asiInfo.opciones.map(a => ATTR_CORTO[a]).join("/")})` : ""}
                        </span>
                      ) : (
                        Object.entries(asiInfo).map(([a, v]) =>
                          <span key={a}>{ATTR_NOMBRE[a] || a} +{v}</span>
                        )
                      )}
                      {asiInfo.elige ? Array.from({ length: asiInfo.elige }, (_, k) => (
                        <select key={k} value={d.asiSel?.[k] || ""}
                          onChange={e => {
                            const sel = [...(d.asiSel || [])]; sel[k] = e.target.value;
                            u("dotes", char.dotes.map((x, j) => j === i ? { ...x, asiSel: sel } : x));
                          }}
                          style={{ ...baseInput, width: "auto", padding: "2px 6px", fontSize: 11, cursor: "pointer" }}>
                          <option value="">+1 a…</option>
                          {(asiInfo.opciones || ATTRS).map(a => <option key={a} value={a}>{ATTR_NOMBRE[a]}</option>)}
                        </select>
                      )) : <span style={{ color: P.textDim }}>(aplicado)</span>}
                    </div>
                  )}
                  <textarea value={d.desc}
                    onChange={e => u("dotes", char.dotes.map((x, j) => j === i ? { ...x, desc: e.target.value } : x))}
                    placeholder={descAuto ? "Notas adicionales..." : "Descripción del beneficio..."}
                    rows={descAuto ? 1 : 2}
                    style={{ ...baseInput, resize: "vertical", lineHeight: 1.5, fontSize: 12,
                      color: P.textDim }} />
                </div>
                <button
                  onClick={() => u("dotes", char.dotes.filter((_, j) => j !== i))}
                  style={{ background: "transparent", border: "none",
                    color: P.crimsonLt, cursor: "pointer", fontSize: 18, lineHeight: 1, padding: 0 }}>
                  ✕
                </button>
              </div>
            );

          };
          const avisos = (d, tipos) => {
            const out = [];
            const cat = catDote(d.nombre);
            if (d.nombre && DATOS_DOTE[d.nombre] && tipos && !tipos.includes(cat))
              out.push(`Esta ranura admite dotes de ${tipos.map(t => CAT_NOMBRE[t]).join(", ")}; ${d.nombre} es de ${CAT_NOMBRE[cat]}.`);
            const rep = char.dotes.filter(x => x.nombre === d.nombre).length;
            if (d.nombre && rep > 1 && !/Repetible/.test(DATOS_DOTE[d.nombre]?.desc || ""))
              out.push("Esta dote no es repetible y ya la tienes.");
            return out;
          };
          const caja = { background: P.card, border: `1px dashed ${P.border}`, borderRadius: 5, padding: 8 };
          const lista = tipos => "dotes-" + [...tipos].sort().join("-");
          const listas = [...new Set(ranuras.map(r => lista(r.tipos)))];
          return (<>
            <div style={{ fontSize: 12, marginBottom: 8, color: P.text }}>
              Dotes por reglas: <b style={{ color: ocupadas > ranuras.length ? P.crimsonLt : P.gold }}>{ocupadas} de {ranuras.length}</b>
              {extras.length > 0 && <span style={{ color: P.textDim }}> · {extras.length} adicional{extras.length > 1 ? "es" : ""} fuera del total</span>}
            </div>
            <div style={{ fontSize: 11, color: P.textDim, marginBottom: 10, lineHeight: 1.5 }}>
              Nivel 1: la dote de origen del trasfondo (y otra si eres Humano). Cada «Mejora de característica» de clase: esa dote u otra
              para la que cumplas los requisitos (general u origen; de estilo de combate solo si tienes ese rasgo). Nivel 19: un don épico u otra dote.
              El rasgo Estilo de combate da una dote de estilo de combate.
            </div>
            <div style={{ display: "grid", gap: 10, marginBottom: 10 }}>
              {ranuras.map(r => {
                const hit = enRanura(r.id);
                return (
                  <div key={r.id}>
                    <div style={{ fontSize: 11, color: P.gold, marginBottom: 4, fontFamily: "Cinzel, serif" }}>
                      {r.etiqueta} <span style={{ color: P.textDim, fontFamily: "inherit" }}>— {r.fija ? `dote fija: ${r.fija}` : r.tipos.map(t => CAT_NOMBRE[t]).join(" / ")}</span>
                    </div>
                    {hit ? <>
                        {filaDote(hit[0], hit[1], r.tipos)}
                        {avisos(hit[0], r.tipos).map((t, k) => <div key={k} style={{ fontSize: 11, color: P.crimsonLt, marginTop: 3 }}>⚠ {t}</div>)}
                      </> : (
                      <div style={caja}>
                        <button style={btnTexto} onClick={() => u("dotes", [...char.dotes, { nombre: r.fija || "", desc: "", ranura: r.id }])}>
                          + Elegir dote
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
              {ranuras.length === 0 && <div style={{ fontSize: 12, color: P.textDim }}>Elige trasfondo y clase para ver las dotes que te corresponden.</div>}
            </div>
            {sinAsignar.length > 0 && (
              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 11, color: P.crimsonLt, marginBottom: 4 }}>Dotes sin asignar (no corresponden a ninguna ranura libre)</div>
                {sinAsignar.map(([d, i]) => (
                  <div key={i} style={{ display: "grid", gap: 4, marginBottom: 6 }}>
                    {filaDote(d, i, null)}
                    <select value="" onChange={e => u("dotes", char.dotes.map((x, j) => j === i ? { ...x, ranura: e.target.value } : x))}
                      style={{ ...baseInput, fontSize: 11, cursor: "pointer" }}>
                      <option value="">Mover a…</option>
                      {libres.map(r => <option key={r.id} value={r.id}>{r.etiqueta}</option>)}
                      <option value="extra">Dotes adicionales (fuera del total)</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
            <div style={{ borderTop: `1px solid ${P.borderDim}`, paddingTop: 8 }}>
              <div style={{ fontSize: 11, color: P.gold, marginBottom: 4, fontFamily: "Cinzel, serif" }}>Dotes adicionales (fuera del total)</div>
              <div style={{ fontSize: 11, color: P.textDim, marginBottom: 6 }}>Concedidas por el DM, objetos, recompensas u otras fuentes. No cuentan para el máximo.</div>
              <div style={{ display: "grid", gap: 8, marginBottom: 8 }}>
                {extras.map(([d, i]) => <div key={i}>
                  {filaDote(d, i, null)}
                  {avisos(d, null).map((t, k) => <div key={k} style={{ fontSize: 11, color: P.crimsonLt, marginTop: 3 }}>⚠ {t}</div>)}
                </div>)}
              </div>
              <Btn onClick={() => u("dotes", [...char.dotes, { nombre: "", desc: "", ranura: "extra" }])} variant="gold">
                + Añadir dote adicional
              </Btn>
            </div>
            <datalist id="dotes-list">
              {DOTES_PHB.map(d => <option key={d} value={d} />)}
            </datalist>
            {listas.map(id => (
              <datalist key={id} id={id}>
                {DOTES_PHB.filter(d => id.split("-").slice(1).includes(catDote(d))).map(d => <option key={d} value={d} />)}
              </datalist>
            ))}
            <div style={{ marginTop: 10, fontSize: 11, color: P.textDim }}>
              ✦ Origen · sin marca = General · dotes de estilo de combate = Estilo de combate · ★ Don épico (niv. 19+)
            </div>
          </>);
        })()}
      </Card>

      {/* Rasgos de Clase (automáticos) */}
      <Card>
        <SecTitle>Rasgos de Clase y Subclase</SecTitle>
        {char.progresion.filter(p => p.clase).length === 0 ? (
          <div style={{ fontSize: 12, color: P.textDim }}>Añade clases en la pestaña Personaje para ver los rasgos automáticamente.</div>
        ) : (
          char.progresion.filter(p => p.clase).map((prog, pi) => {
            const claseFeat = RASGOS_CLASE[prog.clase] || {};
            const subFeat   = prog.subclase ? (RASGOS_SUBCLASE[prog.subclase] || {}) : {};
            // Reunir todos los niveles del 1 al nivel actual de esta clase
            const filas = [];
            for (let nv = 1; nv <= (prog.niveles || 1); nv++) {
              const cRasgos = claseFeat[nv] || [];
              const sRasgos = subFeat[nv]   || [];
              if (cRasgos.length || sRasgos.length) {
                filas.push({ nv, cRasgos, sRasgos });
              }
            }
            return (
              <div key={pi} style={{ marginBottom: pi < char.progresion.filter(p=>p.clase).length-1 ? 14 : 0 }}>
                <div style={{ fontSize: 13, fontFamily: "Cinzel, serif", color: P.gold,
                  fontWeight: 700, marginBottom: 6, borderBottom: `1px solid ${P.borderDim}`, paddingBottom: 4 }}>
                  {prog.clase} (Nv. {prog.niveles || 1})
                  {prog.subclase ? <span style={{ color: P.goldLt, fontWeight: 400, fontSize: 12 }}> · {prog.subclase}</span> : null}
                </div>
                <div style={{ display: "grid", gap: 4 }}>
                  {filas.map(({ nv, cRasgos, sRasgos }) => (
                    <div key={nv} style={{ display: "grid", gridTemplateColumns: "32px 1fr", gap: 6, alignItems: "start" }}>
                      <div style={{ fontSize: 10, color: P.textDim, fontFamily: "Cinzel, serif",
                        background: P.surface, borderRadius: 3, textAlign: "center", padding: "2px 0", marginTop: 2 }}>
                        {nv}
                      </div>
                      <div style={{ fontSize: 12, lineHeight: 1.6 }}>
                        {cRasgos.map((r, ri) => (
                          <span key={ri} style={{ color: P.text }}>
                            {ri > 0 && <span style={{ color: P.textDim }}> · </span>}{r}
                          </span>
                        ))}
                        {sRasgos.map((r, ri) => (
                          <span key={"s"+ri} style={{ color: P.goldLt }}>
                            {(cRasgos.length > 0 || ri > 0) && <span style={{ color: P.textDim }}> · </span>}{r}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                  {filas.length === 0 && (
                    <div style={{ fontSize: 12, color: P.textDim }}>Sin rasgos registrados para estos niveles.</div>
                  )}
                </div>
              </div>
            );
          })
        )}
        <div style={{ marginTop: 10, borderTop: `1px solid ${P.borderDim}`, paddingTop: 8 }}>
          <div style={{ fontSize: 11, color: P.textDim, marginBottom: 4 }}>Rasgos de especie y notas adicionales:</div>
          <Ta value={char.rasgosEspeciales}
            onChange={v => u("rasgosEspeciales", v)}
            placeholder="Rasgos de especie, habilidades especiales, notas..." rows={3} />
        </div>
      </Card>
    </div>
  );
}

// ─── Pestaña: Conjuros ────────────────────────────────────────────────────────

const NIVEL_LABEL = ["Truco","1","2","3","4","5","6","7","8","9"];

function TabConjuros({ char, u }) {
  const [busq, setBusq]   = useState("");
  const [fNivel, setFNiv] = useState("todos");
  const [fEsc, setFEsc]   = useState("todas");
  const [mostrarBuscador, setMostrarBuscador] = useState(false);
  const [formPers, setFormPers] = useState(false);
  const [nuevo, setNuevo] = useState({ nombre:"", v:0, esc:"Evocación", t:"", alc:"", c:"", dur:"", d:"" });

  // Clases del personaje para filtrar por defecto
  // Listas de conjuros: la de la clase o, en subclases lanzadoras, la que indica la subclase
  const LISTA_SUBCLASE = { "✦ Caballero Arcano": "Mago", "✦ Embaucador Arcano": "Mago", "Guerrero de las Artes Místicas": "Hechicero" };
  const clasesPj = [...new Set(char.progresion.filter(p => p.clase).flatMap(p => {
    const extra = LISTA_SUBCLASE[p.subclase];
    return extra && (p.niveles || 0) >= 3 ? [p.clase, extra] : [p.clase];
  }))];

  // Conjuros ya en la hoja
  const yaEnHoja = new Set(char.conjuros.map(c => c.nombre));

  // Filtrado del catálogo
  const conjFiltrados = CONJUROS_DB.filter(c => {
    if (fNivel !== "todos" && c.v !== Number(fNivel)) return false;
    if (fEsc !== "todas" && c.esc !== fEsc) return false;
    if (clasesPj.length && !clasesPj.some(cl => c.cls.includes(cl))) return false;
    if (busq && !c.nombre.toLowerCase().includes(busq.toLowerCase())) return false;
    return true;
  });

  const addConjuro = (c) => {
    if (yaEnHoja.has(c.nombre)) return;
    u("conjuros", [...char.conjuros, { ...c, preparado: true, custom: false }]);
  };

  const addPersonalizado = () => {
    if (!nuevo.nombre.trim()) return;
    u("conjuros", [...char.conjuros, { ...nuevo, preparado: true, custom: true }]);
    setNuevo({ nombre:"", v:0, esc:"Evocación", t:"", alc:"", c:"", dur:"", d:"" });
    setFormPers(false);
  };

  const delConjuro = (i) => u("conjuros", char.conjuros.filter((_, j) => j !== i));
  const togPrep = (i) => u("conjuros", char.conjuros.map((c, j) =>
    j === i ? { ...c, preparado: !c.preparado } : c
  ));

  // Cálculo de trucos, conjuros y espacios según clases y niveles
  const calc = calcularLanzamiento(char);
  const espaciosCalc = (() => {
    const m = {}; calc.espacios.forEach((n, i) => { m[i + 1] = n; });
    if (calc.pacto) m[calc.pacto.nivel] = (m[calc.pacto.nivel] || 0) + calc.pacto.n;
    return m;
  })();
  const sigEsp = JSON.stringify(espaciosCalc);
  useEffect(() => {
    if (Object.keys(espaciosCalc).length === 0 || char.espaciosAuto === sigEsp) return;
    const nuevas = {};
    for (let n = 1; n <= 9; n++) {
      const max = espaciosCalc[n] || 0, ant = char.ranuras[n] || { max: 0, usadas: 0 };
      nuevas[n] = { max, usadas: Math.min(ant.usadas, max) };
    }
    u("ranuras", nuevas); u("espaciosAuto", sigEsp);
  }, [sigEsp]);
  const valFilas = calc.filas.map(f => valoresLanzamiento(char, f));
  const vPrin = valFilas.find(Boolean);
  const sigConj = vPrin ? `${vPrin.nombre}|${vPrin.cd}|${vPrin.ataque}` : "";
  useEffect(() => {
    if (!vPrin || char.conjAuto === sigConj) return;
    u("conjAttr", vPrin.nombre); u("cdConjuro", vPrin.cd); u("bonusAtaqueConjuro", fmtBono(vPrin.ataque)); u("conjAuto", sigConj);
  }, [sigConj]);
  const totTrucos = calc.filas.reduce((t, f) => t + f.trucos, 0);
  const totPrep   = calc.filas.reduce((t, f) => t + f.preparados, 0);
  const enHojaTrucos = char.conjuros.filter(c => c.v === 0).length;
  const enHojaConj   = char.conjuros.filter(c => c.v > 0).length;
  const colorCont = (tengo, deberia) => tengo === deberia ? "#7fc47f" : tengo > deberia ? P.crimsonLt : P.goldLt;

  // Agrupar por nivel para mostrar
  const porNivel = Array.from({ length: 10 }, (_, n) =>
    ordenarConjuros(char.conjuros).filter(c => c.v === n)
  );

  const setR = (n, k, v) => u("ranuras", {
    ...char.ranuras, [n]: { ...char.ranuras[n], [k]: Math.max(0, v) }
  });

  return (
    <div style={{ display: "grid", gap: 12 }}>

      {/* ── Lanzamiento de conjuros calculado ── */}
      {calc.filas.length > 0 && (
        <Card>
          <SecTitle>Lanzamiento de conjuros</SecTitle>
          <div style={{ display: "grid", gap: 8, fontSize: 13 }}>
            {calc.filas.map((f, i) => (
              <div key={i} style={{ background: P.surface, border: `1px solid ${P.borderDim}`, borderRadius: 4, padding: "8px 10px" }}>
                <div style={{ color: P.gold, fontFamily: "Cinzel, serif", fontSize: 12, marginBottom: 4 }}>
                  {f.clase}{f.subclase && f.tipo === "tercio" ? ` (${f.subclase.replace("✦ ", "")})` : ""} · nivel {f.niveles} · lista de {f.lista.toLowerCase()}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 18px" }}>
                  <span>Trucos conocidos: <b style={{ color: P.goldLt }}>{f.trucos}</b>{f.nuevosTrucos > 0 && <span style={{ color: "#7fc47f" }}> (+{f.nuevosTrucos} este nivel)</span>}</span>
                  <span>Conjuros preparados: <b style={{ color: P.goldLt }}>{f.preparados}</b>{f.nuevosPrep > 0 && <span style={{ color: "#7fc47f" }}> (+{f.nuevosPrep} este nivel)</span>}</span>
                  {f.libro > 0 && <span>Libro de conjuros: <b style={{ color: P.goldLt }}>{f.libro}</b> (6 + 2 por nivel)</span>}
                  {f.invocaciones > 0 && <span>Invocaciones: <b style={{ color: P.goldLt }}>{f.invocaciones}</b></span>}
                  {f.pacto && f.pacto.n > 0 && <span>Espacios de pacto: <b style={{ color: P.goldLt }}>{f.pacto.n}</b> de nivel {f.pacto.nivel}</span>}
                  {CANALIZADOR_CLASE[f.clase] && <span>Canalizador: <b style={{ color: P.goldLt }}>{CANALIZADOR_CLASE[f.clase]}</b></span>}
                  {valFilas[i] && <span>{valFilas[i].nombre}: CD <b style={{ color: P.goldLt }}>{valFilas[i].cd}</b> · ataque <b style={{ color: P.goldLt }}>{fmtBono(valFilas[i].ataque)}</b></span>}
                </div>
              </div>
            ))}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 18px", color: P.textDim }}>
              <span>En la hoja: trucos <b style={{ color: colorCont(enHojaTrucos, totTrucos) }}>{enHojaTrucos}/{totTrucos}</b></span>
              <span>conjuros <b style={{ color: colorCont(enHojaConj, totPrep) }}>{enHojaConj}/{totPrep}</b></span>
              {calc.nl > 0 && <span>Nivel de lanzador (multiclase): <b style={{ color: P.goldLt }}>{calc.nl}</b></span>}
            </div>
            <div style={{ color: P.textDim }}>
              Espacios por nivel: {Object.keys(espaciosCalc).length
                ? Object.entries(espaciosCalc).map(([n, k]) => `${n}.º ×${k}`).join(" · ") : "—"}
              {calc.pacto && calc.espacios.length > 0 ? " (incluye los de pacto)" : ""}
            </div>
            <div style={{ fontSize: 11, color: P.textDim }}>
              Los espacios se actualizan solos al cambiar de nivel o clase; puedes ajustarlos a mano abajo, y añadir conjuros extra (dotes, objetos, especie…) sin límite.
            </div>
          </div>
        </Card>
      )}

      {/* ── Aptitud de conjuración ── */}
      <Card>
        <SecTitle>Aptitud mágica</SecTitle>
        {vPrin && <div style={{ fontSize: 11, color: P.textDim, marginBottom: 6 }}>
          Calculado: {vPrin.nombre} ({fmtBono(vPrin.mod)}) · CD = 8 + mod. + competencia · ataque = mod. + competencia. Se actualiza solo al cambiar características, nivel o clase; con varias clases lanzadoras usa la primera (cada una se detalla arriba). Puedes ajustarlo a mano.
        </div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          <Field label="Característica de conjuración">
            <Sel value={char.conjAttr} onChange={v => u("conjAttr", v)}
              options={ATTRS.map(a => ATTR_NOMBRE[a])} placeholder="— elige —" />
          </Field>
          <Field label="CD de Conjuro">
            <Num value={char.cdConjuro} onChange={v => u("cdConjuro", v)} />
          </Field>
          <Field label="Bonificador de ataque">
            <Inp value={char.bonusAtaqueConjuro} onChange={v => u("bonusAtaqueConjuro", v)} placeholder="+0" />
          </Field>
        </div>
      </Card>

      {/* ── Ranuras ── */}
      <Card>
        <SecTitle>Espacios de conjuro</SecTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {[1,2,3,4,5,6,7,8,9].map(n => {
            const r = char.ranuras[n];
            const disp = Math.max(0, r.max - r.usadas);
            return (
              <div key={n} style={{ background: P.surface, border: `1px solid ${P.border}`,
                borderRadius: 6, padding: 8 }}>
                <div style={{ fontSize: 10, color: P.textDim, fontFamily: "Cinzel, serif",
                  textTransform: "uppercase", marginBottom: 6 }}>Nivel {n}</div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 9, color: P.textDim, marginBottom: 2 }}>Máx</div>
                    <Num value={r.max} onChange={v => setR(n, "max", v)} min={0} max={9}
                      style={{ padding: "2px 4px", fontSize: 13 }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 9, color: P.textDim, marginBottom: 2 }}>Usadas</div>
                    <Num value={r.usadas} onChange={v => setR(n, "usadas", v)} min={0} max={9}
                      style={{ padding: "2px 4px", fontSize: 13, color: P.textDim }} />
                  </div>
                  <div style={{ textAlign: "center", minWidth: 28 }}>
                    <div style={{ fontSize: 9, color: P.textDim, marginBottom: 2 }}>Disp.</div>
                    <div style={{ fontSize: 18, fontWeight: 700,
                      color: disp > 0 ? P.gold : P.crimsonLt }}>{disp}</div>
                  </div>
                </div>
                {r.max > 0 && (
                  <div style={{ display: "flex", gap: 3, marginTop: 6, flexWrap: "wrap" }}>
                    {Array.from({ length: r.max }).map((_, i) => (
                      <div key={i} style={{ width: 10, height: 10, borderRadius: "50%",
                        background: i < r.usadas ? P.borderDim : P.gold,
                        border: `1px solid ${i < r.usadas ? P.border : P.gold}` }} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* ── Buscador de conjuros ── */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: mostrarBuscador ? 12 : 0 }}>
          <SecTitle style={{ marginBottom: 0 }}>Añadir Conjuro del Catálogo</SecTitle>
          <button onClick={() => setMostrarBuscador(b => !b)} style={{
            background: "transparent", border: `1px solid ${P.gold}`, color: P.gold,
            borderRadius: 4, padding: "3px 10px", cursor: "pointer", fontSize: 12,
            fontFamily: "Cinzel, serif",
          }}>{mostrarBuscador ? "▲ Cerrar" : "▼ Abrir"}</button>
        </div>

        {mostrarBuscador && (
          <>
            {/* Filtros */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 100px 130px", gap: 8, marginBottom: 10 }}>
              <input value={busq} onChange={e => setBusq(e.target.value)}
                placeholder="Buscar por nombre…"
                style={{ ...baseInput }} />
              <select value={fNivel} onChange={e => setFNiv(e.target.value)}
                style={{ ...baseInput, cursor: "pointer" }}>
                <option value="todos">Todos los niveles</option>
                {[0,1,2,3,4,5,6,7,8,9].map(n =>
                  <option key={n} value={n}>{n === 0 ? "Truco" : `Nivel ${n}`}</option>
                )}
              </select>
              <select value={fEsc} onChange={e => setFEsc(e.target.value)}
                style={{ ...baseInput, cursor: "pointer" }}>
                <option value="todas">Todas las escuelas</option>
                {ESCUELAS.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>

            {clasesPj.length > 0 && (
              <div style={{ fontSize: 11, color: P.textDim, marginBottom: 8 }}>
                Mostrando conjuros de: <span style={{ color: P.goldLt }}>{clasesPj.join(", ")}</span>
                {" · "}{conjFiltrados.length} resultado{conjFiltrados.length !== 1 ? "s" : ""}
              </div>
            )}

            {/* Lista de resultados */}
            <div style={{ maxHeight: 320, overflowY: "auto", display: "grid", gap: 4 }}>
              {conjFiltrados.length === 0 && (
                <div style={{ color: P.textDim, fontSize: 13, textAlign: "center", padding: 16 }}>
                  Sin resultados. Prueba a cambiar los filtros o usar el modo personalizado.
                </div>
              )}
              {conjFiltrados.map((c, i) => {
                const enHoja = yaEnHoja.has(c.nombre);
                return (
                  <div key={i} style={{
                    display: "grid", gridTemplateColumns: "28px 1fr auto",
                    gap: 8, alignItems: "start",
                    background: enHoja ? `${P.green}15` : P.surface,
                    border: `1px solid ${enHoja ? P.green : P.borderDim}`,
                    borderRadius: 5, padding: "6px 10px",
                  }}>
                    {/* Nivel badge */}
                    <div style={{ textAlign: "center", paddingTop: 2 }}>
                      <div style={{ fontSize: 9, color: P.gold, fontFamily: "Cinzel, serif",
                        textTransform: "uppercase" }}>{c.v === 0 ? "T" : `N${c.v}`}</div>
                    </div>
                    {/* Info */}
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: P.text }}>{c.nombre}</div>
                      <div style={{ fontSize: 10, color: P.textDim, marginTop: 1 }}>
                        {c.esc} · {c.t} · {c.alc} · {compC(c)} · {c.dur}
                      </div>
                      <div style={{ fontSize: 11, color: P.textDim, marginTop: 2, fontStyle: "italic" }}>
                        {c.d}
                      </div>
                    </div>
                    {/* Botón */}
                    <button
                      onClick={() => !enHoja && addConjuro(c)}
                      style={{
                        background: enHoja ? "transparent" : P.crimson,
                        border: `1px solid ${enHoja ? P.green : P.crimson}`,
                        color: enHoja ? "#7fc47f" : "#fff",
                        borderRadius: 4, padding: "3px 8px", cursor: enHoja ? "default" : "pointer",
                        fontSize: 11, whiteSpace: "nowrap", flexShrink: 0,
                      }}>
                      {enHoja ? "✓ En hoja" : "+ Añadir"}
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </Card>

      {/* ── Conjuro personalizado ── */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: formPers ? 12 : 0 }}>
          <SecTitle style={{ marginBottom: 0 }}>Conjuro Personalizado</SecTitle>
          <Btn onClick={() => setFormPers(f => !f)} variant="gold">
            {formPers ? "▲ Cancelar" : "+ Personalizado"}
          </Btn>
        </div>
        {formPers && (
          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 130px", gap: 8 }}>
              <Field label="Nombre">
                <Inp value={nuevo.nombre} onChange={v => setNuevo(n => ({...n, nombre:v}))} placeholder="Nombre del conjuro" />
              </Field>
              <Field label="Nivel">
                <select value={nuevo.v} onChange={e => setNuevo(n => ({...n, v:Number(e.target.value)}))}
                  style={{ ...baseInput, cursor: "pointer" }}>
                  {[0,1,2,3,4,5,6,7,8,9].map(n => <option key={n} value={n}>{n === 0 ? "Truco" : n}</option>)}
                </select>
              </Field>
              <Field label="Escuela">
                <Sel value={nuevo.esc} onChange={v => setNuevo(n => ({...n, esc:v}))} options={ESCUELAS} />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
              <Field label="Tiempo"><Inp value={nuevo.t} onChange={v => setNuevo(n => ({...n, t:v}))} placeholder="1 acción" /></Field>
              <Field label="Alcance"><Inp value={nuevo.alc} onChange={v => setNuevo(n => ({...n, alc:v}))} placeholder="18 m" /></Field>
              <Field label="Componentes"><Inp value={nuevo.c} onChange={v => setNuevo(n => ({...n, c:v}))} placeholder="V, S, M" /></Field>
              <Field label="Duración"><Inp value={nuevo.dur} onChange={v => setNuevo(n => ({...n, dur:v}))} placeholder="Instantáneo" /></Field>
            </div>
            <Field label="Descripción breve">
              <Inp value={nuevo.d} onChange={v => setNuevo(n => ({...n, d:v}))} placeholder="Efecto mecánico del conjuro…" />
            </Field>
            <div>
              <Btn onClick={addPersonalizado} variant="crimson">+ Añadir a la hoja</Btn>
            </div>
          </div>
        )}
      </Card>

      {/* ── Lista de conjuros del personaje ── */}
      {char.conjuros.length > 0 && (
        <Card>
          <SecTitle>
            Conjuros en la Hoja ({char.conjuros.length})
          </SecTitle>
          <div style={{ fontSize: 11, color: P.textDim, marginBottom: 10 }}>
            ✦ = preparado · ○ = no preparado. Las descripciones son referencia rápida; consulta el PHB para reglas completas.
          </div>
          {porNivel.map((grupo, nivel) => {
            if (!grupo.length) return null;
            return (
              <div key={nivel} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, color: P.gold, fontFamily: "Cinzel, serif",
                  textTransform: "uppercase", letterSpacing: "0.12em",
                  borderBottom: `1px solid ${P.gold}40`, paddingBottom: 3, marginBottom: 6 }}>
                  {nivel === 0 ? "Trucos (Nivel 0)" : `Nivel ${nivel}`}
                </div>
                <div style={{ display: "grid", gap: 4 }}>
                  {grupo.map((c, idx) => {
                    const realIdx = char.conjuros.indexOf(c);
                    return (
                      <div key={idx} style={{
                        display: "grid", gridTemplateColumns: "24px 1fr auto",
                        gap: 8, alignItems: "start",
                        background: c.preparado ? `${P.crimson}10` : "transparent",
                        border: `1px solid ${c.preparado ? P.border : P.borderDim}`,
                        borderRadius: 4, padding: "5px 8px",
                      }}>
                        {/* Preparado toggle */}
                        <button onClick={() => togPrep(realIdx)} title={c.preparado ? "Preparado" : "No preparado"}
                          style={{ background: "transparent", border: "none", cursor: "pointer",
                            fontSize: 14, color: c.preparado ? P.gold : P.border, padding: 0 }}>
                          {c.preparado ? "✦" : "○"}
                        </button>
                        {/* Datos */}
                        <div>
                          <div style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}>
                            <span style={{ fontWeight: 700, fontSize: 13 }}>{c.nombre}</span>
                            {c.custom && <span style={{ fontSize: 9, color: P.textDim, border: `1px solid ${P.border}`, padding: "1px 4px", borderRadius: 3 }}>personalizado</span>}
                            <span style={{ fontSize: 10, color: P.textDim }}>{c.esc}</span>
                          </div>
                          <div style={{ fontSize: 10, color: P.textDim, marginTop: 1 }}>
                            {[c.t, c.alc, compC(c), c.dur].filter(Boolean).join(" · ")}
                          </div>
                          {MATERIALES[c.nombre] && /\bM\b/.test(c.c || "") && <div style={{ fontSize: 10, color: materialConCoste(c.nombre) ? P.goldLt : P.textDim, marginTop: 1 }}>
                            {materialConCoste(c.nombre) ? "Requiere el material indicado (no lo sustituye un canalizador)." : "Un canalizador puede sustituir al material."}</div>}
                          {c.d && <div style={{ fontSize: 11, color: P.textDim, marginTop: 2, fontStyle: "italic" }}>{c.d}</div>}
                        </div>
                        {/* Eliminar */}
                        <button onClick={() => delConjuro(realIdx)}
                          style={{ background: "transparent", border: "none",
                            color: P.crimsonLt, cursor: "pointer", fontSize: 15, padding: 0 }}>✕</button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </Card>
      )}
    </div>
  );
}

// ─── Pestaña: Equipo ──────────────────────────────────────────────────────────

function TabEquipo({ char, u, un }) {
  const [nuevoArma, setNuevoArma] = useState("");
  const [nuevaArmadura, setNuevaArmadura] = useState("");

  const monedas = [
    { k: "pp", label: "Platino",  color: "#d0d8e8" },
    { k: "po", label: "Oro",      color: P.gold },
    { k: "pe", label: "Electro",  color: "#8ab8c8" },
    { k: "pa", label: "Plata",    color: "#c0c0c0" },
    { k: "pc", label: "Cobre",    color: "#c87838" },
  ];

  const addArma = () => {
    const base = ARMAS_DB.find(a => a.nombre === nuevoArma);
    if (!base) return;
    u("armas", [...(char.armas || []), { ...base, bonus: 0, notas: "" }]);
    setNuevoArma("");
  };

  const addArmadura = () => {
    const base = ARMADURAS_DB.find(a => a.nombre === nuevaArmadura);
    if (!base) return;
    u("armaduras", [...(char.armaduras || []), { ...base, bonus: 0, equipada: false }]);
    setNuevaArmadura("");
  };

  const thStyle = { fontSize: 10, color: P.textDim, fontFamily: "Cinzel, serif",
    textTransform: "uppercase", letterSpacing: "0.06em", padding: "4px 6px",
    borderBottom: `1px solid ${P.borderDim}`, textAlign: "left" };
  const tdStyle = { fontSize: 12, padding: "5px 6px", borderBottom: `1px solid ${P.borderDim}` };

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Card>
        <SecTitle>Monedas</SecTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
          {monedas.map(({ k, label, color }) => (
            <div key={k} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, marginBottom: 2 }}>🪙</div>
              <div style={{ fontSize: 9, color: color, fontFamily: "Cinzel, serif",
                textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>
                {label}
              </div>
              <Num value={char.monedas[k]} onChange={v => un("monedas", k, Math.max(0, v))} min={0}
                style={{ textAlign: "center", fontSize: 16, color }} />
            </div>
          ))}
        </div>
      </Card>

      {/* Armas */}
      <Card>
        <SecTitle>Armas</SecTitle>
        {(char.armas || []).length > 0 && (
          <div style={{ overflowX: "auto", marginBottom: 10 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={thStyle}>Arma</th>
                  <th style={thStyle}>Daño</th>
                  <th style={thStyle}>Tipo</th>
                  <th style={thStyle}>Propiedades</th>
                  <th style={thStyle}>Maestría</th>
                  <th style={{ ...thStyle, width: 60 }}>Bon. mág.</th>
                  <th style={{ ...thStyle, width: 30 }}></th>
                </tr>
              </thead>
              <tbody>
                {(char.armas || []).map((a, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? P.surface : "transparent" }}>
                    <td style={{ ...tdStyle, fontWeight: 700, color: P.goldLt }}>{a.nombre}</td>
                    <td style={tdStyle}>{a.dano}</td>
                    <td style={{ ...tdStyle, fontSize: 10, color: P.textDim }}>
                      {a.cat === "marcial" ? "Marcial" : "Simple"} {a.tipo === "melee" ? "CaC" : "Dist."}
                    </td>
                    <td style={{ ...tdStyle, fontSize: 11, color: P.textDim }}>{a.props}</td>
                    <td style={{ ...tdStyle, fontSize: 11, color: P.gold }}>{a.maestria}</td>
                    <td style={tdStyle}>
                      <Num value={a.bonus || 0}
                        onChange={v => u("armas", (char.armas||[]).map((x,j) => j===i ? {...x, bonus:v} : x))}
                        min={0} max={3}
                        style={{ width: 50, textAlign: "center" }} />
                    </td>
                    <td style={tdStyle}>
                      <button onClick={() => u("armas", (char.armas||[]).filter((_,j) => j!==i))}
                        style={{ background: "transparent", border: "none", color: P.crimsonLt,
                          cursor: "pointer", fontSize: 16, lineHeight: 1, padding: 0 }}>✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <select value={nuevoArma} onChange={e => setNuevoArma(e.target.value)}
            style={{ ...baseInput, flex: 1 }}>
            <option value="">— Seleccionar arma —</option>
            <optgroup label="Simples">
              {ARMAS_DB.filter(a => a.cat === "simple").map(a => (
                <option key={a.nombre} value={a.nombre}>{a.nombre} ({a.dano})</option>
              ))}
            </optgroup>
            <optgroup label="Marciales">
              {ARMAS_DB.filter(a => a.cat === "marcial").map(a => (
                <option key={a.nombre} value={a.nombre}>{a.nombre} ({a.dano})</option>
              ))}
            </optgroup>
          </select>
          <Btn onClick={addArma} variant="gold" disabled={!nuevoArma}>+ Añadir</Btn>
        </div>
      </Card>

      {/* Armaduras */}
      <Card>
        <SecTitle>Armaduras y Escudos</SecTitle>
        {(char.armaduras || []).length > 0 && (
          <div style={{ overflowX: "auto", marginBottom: 10 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={thStyle}>Armadura</th>
                  <th style={thStyle}>Tipo</th>
                  <th style={thStyle}>CA base</th>
                  <th style={{ ...thStyle, width: 60 }}>Bon. mág.</th>
                  <th style={{ ...thStyle, width: 70 }}>Equipada</th>
                  <th style={{ ...thStyle, width: 30 }}></th>
                </tr>
              </thead>
              <tbody>
                {(char.armaduras || []).map((arm, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? P.surface : "transparent" }}>
                    <td style={{ ...tdStyle, fontWeight: 700, color: P.goldLt }}>{arm.nombre}</td>
                    <td style={{ ...tdStyle, fontSize: 11, color: P.textDim }}>{arm.tipo}</td>
                    <td style={tdStyle}>{arm.caBase}{arm.bonus > 0 ? ` +${arm.bonus}` : ""}</td>
                    <td style={tdStyle}>
                      <Num value={arm.bonus || 0}
                        onChange={v => u("armaduras", (char.armaduras||[]).map((x,j) => j===i ? {...x, bonus:v} : x))}
                        min={0} max={3}
                        style={{ width: 50, textAlign: "center" }} />
                    </td>
                    <td style={{ ...tdStyle, textAlign: "center" }}>
                      <input type="checkbox" checked={arm.equipada || false}
                        onChange={e => u("armaduras", (char.armaduras||[]).map((x,j) => j===i ? {...x, equipada:e.target.checked} : x))}
                        style={{ accentColor: P.gold, width: 16, height: 16 }} />
                    </td>
                    <td style={tdStyle}>
                      <button onClick={() => u("armaduras", (char.armaduras||[]).filter((_,j) => j!==i))}
                        style={{ background: "transparent", border: "none", color: P.crimsonLt,
                          cursor: "pointer", fontSize: 16, lineHeight: 1, padding: 0 }}>✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {(char.armaduras||[]).some(a => a.equipada && a.tipo !== "Escudo") && (
              <div style={{ fontSize: 11, color: P.gold, marginTop: 4 }}>
                CA activa: {(() => {
                  const equipadas = (char.armaduras||[]).filter(a => a.equipada);
                  const arm = equipadas.find(a => a.tipo !== "Escudo");
                  const escudo = equipadas.find(a => a.tipo === "Escudo");
                  if (!arm) return char.ca || "—";
                  return `${arm.caBase}${arm.bonus > 0 ? ` +${arm.bonus} mág.` : ""}${escudo ? ` + escudo (+2${escudo.bonus > 0 ? ` +${escudo.bonus}` : ""})` : ""}`;
                })()}
              </div>
            )}
          </div>
        )}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <select value={nuevaArmadura} onChange={e => setNuevaArmadura(e.target.value)}
            style={{ ...baseInput, flex: 1 }}>
            <option value="">— Seleccionar armadura —</option>
            {["Ligera","Media","Pesada","Escudo"].map(tipo => (
              <optgroup key={tipo} label={tipo}>
                {ARMADURAS_DB.filter(a => a.tipo === tipo).map(a => (
                  <option key={a.nombre} value={a.nombre}>{a.nombre} ({a.caBase})</option>
                ))}
              </optgroup>
            ))}
          </select>
          <Btn onClick={addArmadura} variant="gold" disabled={!nuevaArmadura}>+ Añadir</Btn>
        </div>
      </Card>

      <Card>
        <SecTitle>Equipo y Objetos</SecTitle>
        <Ta value={char.equipo} onChange={v => u("equipo", v)}
          placeholder={"Pack de aventurero\nCuerda de cáñamo (15 m)\nAntorcha × 10\nRaciones × 5 días\n..."}
          rows={8} />
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Card>
          <SecTitle>Competencias con herramientas</SecTitle>
          {herrHuecos(char).map(x => {
            const eleg = char.herrElegidas || {};
            const usadas = Object.entries(eleg).filter(([k]) => k !== x.id).map(([, v]) => v);
            return (
              <Field key={x.id} label={`${HERR_TIPO_TXT[x.tipo]} (${x.origen})`}>
                <Sel value={eleg[x.id] || ""} placeholder="— elige —"
                  options={HERR_OPCIONES[x.tipo].filter(o => !usadas.includes(o))}
                  onChange={v => u("herrElegidas", { ...eleg, [x.id]: v })} />
              </Field>
            );
          })}
          {herramientasAuto(char).length > 0 && (
            <div style={{ fontSize: 11, color: P.textDim, margin: "6px 0" }}>
              Por clase, subclase y trasfondo: {herramientasAuto(char).join(" · ")}. Añade abajo cualquier otra (dotes, etc.).
            </div>
          )}
          <Ta value={char.proficiencias} onChange={v => u("proficiencias", v)}
            placeholder={"Armaduras: Ligera, Media\nArmas: Marciales, Simples\nHerramientas: Instrumentos de cuerda"}
            rows={6} />
        </Card>
        <Card>
          <SecTitle>Lenguas</SecTitle>
          <Ta value={char.lenguas} onChange={v => u("lenguas", v)}
            placeholder={"Común\nElfo\nEnano\n..."} rows={6} />
        </Card>
      </div>
    </div>
  );
}

// ─── Pestaña: Trasfondo ───────────────────────────────────────────────────────

function TabTrasfondo({ char, u }) {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Card>
        <SecTitle>Rasgos de Personalidad</SecTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Rasgo de Personalidad">
            <Ta value={char.rasgoPersonalidad} onChange={v => u("rasgoPersonalidad", v)}
              placeholder="¿Cómo se comporta tu personaje? Sus manías, costumbres..." rows={3} />
          </Field>
          <Field label="Ideal">
            <Ta value={char.ideal} onChange={v => u("ideal", v)}
              placeholder="¿Qué principio o creencia lo motiva?" rows={3} />
          </Field>
          <Field label="Vínculo">
            <Ta value={char.vinculo} onChange={v => u("vinculo", v)}
              placeholder="¿Qué personas, lugares u objetivos le importan más?" rows={3} />
          </Field>
          <Field label="Defecto">
            <Ta value={char.defecto} onChange={v => u("defecto", v)}
              placeholder="Su debilidad, vicio o secreto comprometedor..." rows={3} />
          </Field>
        </div>
      </Card>

      <Card>
        <SecTitle>Apariencia Física</SecTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 10 }}>
          {[
            ["edad", "Edad"], ["altura", "Altura"], ["peso", "Peso"],
            ["ojos", "Color de Ojos"], ["cabello", "Color de Cabello"], ["piel", "Color de Piel"],
          ].map(([k, label]) => (
            <Field key={k} label={label}>
              <Inp value={char[k]} onChange={v => u(k, v)} />
            </Field>
          ))}
        </div>
        <Field label="Descripción adicional (marcas, cicatrices, vestimenta...)">
          <Ta value={char.apariencia} onChange={v => u("apariencia", v)} rows={3} />
        </Field>
      </Card>

      <Card>
        <SecTitle>Historia Personal</SecTitle>
        <Ta value={char.historia} onChange={v => u("historia", v)}
          placeholder="El origen de tu personaje, sus motivaciones, lo que le trajo a esta vida de aventuras..."
          rows={10} />
      </Card>
    </div>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────

const TABS = [
  { id: "basico",     label: "Básico" },
  { id: "atributos",  label: "Características" },
  { id: "combate",    label: "Combate" },
  { id: "conjuros",   label: "Conjuros" },
  { id: "equipo",     label: "Equipo" },
  { id: "trasfondo",  label: "Trasfondo" },
];

export default function DnDCreator() {
  const [tab, setTab]   = useState("basico");
  const [char, setCharRaw] = useState(mkChar());
  // Toda actualización recalcula las puntuaciones finales (base + trasfondo + dotes + otros)
  const setChar = f => setCharRaw(c => recalcCaracteristicas(typeof f === "function" ? f(c) : f));

  // Helpers de actualización
  const u  = (k, v)          => setChar(c => ({ ...c, [k]: v }));
  const un = (k, sk, v)      => setChar(c => ({ ...c, [k]: { ...c[k], [sk]: v } }));

  // Cambio de clase en una fila de progresión:
  // deshace salvaciones/habilidades de la clase anterior y aplica las de la nueva
  const handleProgClase = (i, nuevaClase) => {
    setChar(c => {
      const viejaClase = c.progresion[i]?.clase;
      const next = {
        ...c,
        salv: { ...c.salv },
        hab:  { ...c.hab  },
        profClases: { ...c.profClases },
      };

      // Deshacer proficiencias de la clase anterior
      if (viejaClase && next.profClases[viejaClase]) {
        const prev = next.profClases[viejaClase];
        for (const s of (prev.salv || [])) {
          const otraLaDa = c.progresion.some(
            (p, idx) => idx !== i && PROF_CLASE[p.clase]?.salv.includes(s)
          );
          if (!otraLaDa) next.salv[s] = false;
        }
        const habTrasfondo = DATOS_TRASFONDO[c.trasfondo]?.habilidades || [];
        for (const h of (prev.hab || [])) {
          if (!habTrasfondo.includes(h)) next.hab[h] = false;
        }
        delete next.profClases[viejaClase];
      }
      if (viejaClase && (c.pericClases || {})[viejaClase]) {
        next.exp = { ...c.exp };
        for (const h of c.pericClases[viejaClase]) next.exp[h] = false;
        next.pericClases = { ...c.pericClases }; delete next.pericClases[viejaClase];
      }

      next.progresion = c.progresion.map((p, idx) =>
        idx === i ? { ...p, clase: nuevaClase, subclase: "" } : p
      );

      if (nuevaClase && PROF_CLASE[nuevaClase]) {
        const prof = PROF_CLASE[nuevaClase];
        for (const s of prof.salv) next.salv[s] = true;
        next.profClases[nuevaClase] = { salv: prof.salv, hab: [] };
      }

      return next;
    });
  };

  // Selección de habilidades de clase (con límite n)
  const handleProgHab = (clase, habId, checked) => {
    const prof = PROF_CLASE[clase];
    if (!prof) return;
    setChar(c => {
      const actual = c.profClases[clase]?.hab || [];
      if (checked && actual.length >= prof.n && !actual.includes(habId)) return c;
      const nuevaHab = checked
        ? [...actual.filter(h => h !== habId), habId]
        : actual.filter(h => h !== habId);
      return {
        ...c,
        hab: { ...c.hab, [habId]: checked },
        profClases: {
          ...c.profClases,
          [clase]: { ...(c.profClases[clase] || {}), hab: nuevaHab },
        },
      };
    });
  };

  // Pericia (expertise) concedida por la clase: se elige entre habilidades con competencia
  const handlePericia = (clase, habId, checked) => {
    const nivel = char.progresion.filter(p => p.clase === clase).reduce((t, p) => t + p.niveles, 0);
    const cupo = hueco_pericias(clase, nivel);
    setChar(c => {
      const actual = (c.pericClases || {})[clase] || [];
      if (checked && actual.length >= cupo && !actual.includes(habId)) return c;
      return {
        ...c,
        exp: { ...c.exp, [habId]: checked },
        pericClases: { ...(c.pericClases || {}), [clase]: checked ? [...actual.filter(h => h !== habId), habId] : actual.filter(h => h !== habId) },
      };
    });
  };

  // Cambio de trasfondo: deshace el anterior y aplica el nuevo
  const handleTrasfondo = (nuevo) => {
    setChar(c => {
      let next = { ...c, hab: { ...c.hab } };

      // 1. Deshacer ASI del trasfondo anterior (según lo que el jugador había elegido)
      // (las puntuaciones se recalculan solas a partir de asiAplicado)

      // 2. Quitar competencias y dote del trasfondo anterior
      const dataAnterior = DATOS_TRASFONDO[c.trasfondoAplicado];
      if (dataAnterior) {
        for (const skill of dataAnterior.habilidades) {
          next.hab[skill] = false;
        }
        next.dotes = next.dotes.filter(d => d.ranura !== "trasfondo" && !(d.nombre === dataAnterior.dote && !d.ranura));
      }

      // 3. Registrar nuevo trasfondo sin aplicar ASI todavía
      next.trasfondo = nuevo;
      next.trasfondoAplicado = nuevo;
      next.asiAplicado = {};
      next.asiElegido = { dos: "", uno: "" };

      const data = DATOS_TRASFONDO[nuevo];
      if (data) {
        // 3a. Pre-rellenar con la sugerencia del trasfondo para comodidad
        const sugeridos = Object.entries(data.asi); // [[attr, bonus], ...]
        const sugerDos = sugeridos.find(([,b]) => b === 2)?.[0] || "";
        const sugerUno = sugeridos.find(([,b]) => b === 1)?.[0] || "";
        next.asiElegido = { dos: sugerDos, uno: sugerUno };

        // 3b. Registrar ASI según lo elegido
        next.asiAplicado = {
          ...(sugerDos ? { [sugerDos]: 2 } : {}),
          ...(sugerUno ? { [sugerUno]: 1 } : {}),
        };

        // 3c. Competencias de habilidad
        for (const skill of data.habilidades) {
          next.hab[skill] = true;
        }

        // 3d. Dote de origen
        next.dotes = [...next.dotes.filter(d => d.ranura !== "trasfondo"), { nombre: data.dote, desc: "", ranura: "trasfondo" }];
      }

      return next;
    });
  };

  // Cuando el jugador cambia manualmente qué característica recibe +2 o +1
  const handleAsiTrasfondo = (campo, nuevoAttr) => {
    // campo = "dos" | "uno" | "modo" — nuevoAttr = "fue"|…|"car"|"" (o "21"|"111" si campo es "modo")
    setChar(c => {
      let next = { ...c };
      // Actualizar asiElegido y asiAplicado
      const nuevoElegido = { ...c.asiElegido, [campo]: nuevoAttr };
      next.asiElegido = nuevoElegido;

      // Reconstruir asiAplicado: +2/+1 a dos características distintas, o +1 a las tres del trasfondo
      const aplicado = {};
      if (nuevoElegido.modo === "111") {
        for (const a of (DATOS_TRASFONDO[c.trasfondo]?.elegibles || [])) aplicado[a] = 1;
      } else {
        if (nuevoElegido.dos) aplicado[nuevoElegido.dos] = (aplicado[nuevoElegido.dos] || 0) + 2;
        if (nuevoElegido.uno && nuevoElegido.uno !== nuevoElegido.dos) aplicado[nuevoElegido.uno] = (aplicado[nuevoElegido.uno] || 0) + 1;
      }
      next.asiAplicado = aplicado;

      return next;
    });
  };

  const nTotal = nivelTotal(char.progresion);
  const prof = calcProf(nTotal);

  // Import / Export
  const doExport = () => {
    const blob = new Blob([JSON.stringify(char, null, 2)], { type: "application/json" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = `${char.nombre || "personaje"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const doImport = e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        // Merge with default to handle missing keys from older exports
        setChar(autoAsignarDotes({ ...mkChar(), ...migrarPersonaje(migrarCaracteristicas(data)) }));
      } catch {
        alert("Error al leer el archivo JSON. ¿Es un personaje válido?");
      }
    };
    r.readAsText(f);
    e.target.value = "";
  };

  const doNuevo = () => {
    if (confirm("¿Crear nuevo personaje? Se perderán los cambios no exportados.")) {
      setChar(mkChar());
      setTab("basico");
    }
  };

  // ── Exportar a PDF ──────────────────────────────────────────────────────────
  const exportToPDF = () => {
    const nT    = nivelTotal(char.progresion);
    const profV = calcProf(nT);
    const md    = s => Math.floor((s - 10) / 2);
    const fm    = n => n >= 0 ? `+${n}` : `${n}`;
    const esc   = s => (s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

    const claseStr = char.progresion
      .filter(p => p.clase)
      .map(p => `${p.clase}${p.subclase ? ` (${p.subclase})` : ""} ${p.niveles}`)
      .join(" / ") || "—";

    // CA por defecto según clase (defensa sin armadura)
    const clasesExport   = char.progresion.map(p => p.clase);
    const subclasesExport = char.progresion.map(p => p.subclase);
    const tieneArmaExport    = (char.armaduras || []).some(a => a.equipada && a.tipo !== "Escudo");
    const tieneEscudoExport  = (char.armaduras || []).some(a => a.equipada && a.tipo === "Escudo");
    const caDefectoExport = (() => {
      if (tieneArmaExport) return 10 + md(char.des);
      if (clasesExport.includes("Monje") && !tieneEscudoExport) return 10 + md(char.des) + md(char.sab);
      if (clasesExport.includes("Bárbaro")) return 10 + md(char.des) + md(char.con);
      if (clasesExport.includes("Hechicero") && subclasesExport.includes("✦ Hechicería Dracónica"))
        return 13 + md(char.des);
      return 10 + md(char.des);
    })();

    const hv = h => habValor(char, h);
    const sv = a => salvValor(char, a);
    const percPas = 10 + hv(HABS.find(h => h.id === "percepcion"));
    const dadosTxt = dadosGolpeTexto(char.progresion);

    // ── Helpers de habilidades por atributo ─────────────────────────────────
    const habsDeAttr = attr => HABS.filter(h => h.attr === attr && h.id !== "percepcion" || h.attr === attr);
    const rowHab = h => {
      const exp = char.exp[h.id]; const comp = char.hab[h.id];
      const dot = exp ? "◆" : comp ? "●" : "○";
      const cls = exp ? "exp" : comp ? "comp" : "";
      return `<div class="hrow"><span class="hdot ${cls}">${dot}</span><span class="hval">${fm(hv(h))}</span><span class="hnm">${h.nombre}</span></div>`;
    };
    const rowSalv = attr => {
      const comp = char.salv[attr];
      return `<div class="hrow"><span class="hdot ${comp?"comp":""}">${comp?"●":"○"}</span><span class="hval">${fm(sv(attr))}</span><span class="hnm">Tirada de salvación</span></div>`;
    };
    const attrBlock = (attr, label, hids) => {
      const hlist = HABS.filter(h => hids.includes(h.id));
      return `<div class="attrblk">
        <div class="attrname">${label}</div>
        <div class="attrrow">
          <div class="attrmod">${fm(md(char[attr]))}</div>
          <div class="attrscore"><div class="ascl">Puntuación</div><div class="ascv">${char[attr]}</div><div class="ascl">Modificador</div></div>
        </div>
        ${rowSalv(attr)}
        ${hlist.map(rowHab).join("")}
      </div>`;
    };

    // ── Ataques ───────────────────────────────────────────────────────────────
    const maxAtk = Math.max(char.ataques.length, 5);
    const atkRows = Array.from({length: maxAtk}, (_, i) => {
      const a = char.ataques[i] && vistaAtaque(char, char.ataques[i]);
      return `<tr><td>${esc(a?.nombre||"")}</td><td>${esc(a?.bono||"")}</td><td>${esc(a?.dano||"")}</td><td>${esc(a?.tipo||"")}</td><td>${esc(a?.maestria||"")}</td></tr>`;
    }).join("");

    // ── Rasgos de clase (texto para col3 pg1) ────────────────────────────────
    const rasgosClaseTexto = char.progresion.filter(p=>p.clase).map(p => {
      const rasgos = RASGOS_CLASE[p.clase] || {};
      const sub    = p.subclase ? (RASGOS_SUBCLASE[p.subclase] || {}) : {};
      const lineas = [];
      for (let n = 1; n <= (p.niveles||0); n++) {
        (rasgos[n]||[]).forEach(r => lineas.push(r));
        (sub[n]||[]).forEach(r => lineas.push(r));
      }
      return `<div style="margin-bottom:1.5mm"><strong style="color:#7b0000;font-size:6pt;text-transform:uppercase">${esc(p.clase)}${p.subclase?` — ${esc(p.subclase)}`:""} (Niv.${p.niveles||0})</strong><br>${lineas.map(l=>`• ${esc(l)}`).join("<br>")}</div>`;
    }).join("");

    // ── Espacios de conjuro (pg2) ─────────────────────────────────────────────
    const slotRows = [1,2,3,4,5,6,7,8,9].map(n => {
      const r = char.ranuras[n]; if (!r.max) return "";
      const gems = t => Array.from({length:t},()=>"◇").join(" ");
      const used = Array.from({length:r.usadas},()=>'<span class="gem used">◆</span>').join("");
      const free = Array.from({length:r.max - r.usadas},()=>'<span class="gem">◇</span>').join("");
      return `<tr><td class="sln">Nivel ${n}</td><td class="slv">${r.max}</td><td class="slg">${used}${free}</td><td class="slv">${r.usadas}</td></tr>`;
    }).filter(Boolean).join("") || `<tr><td colspan="4" style="color:#aaa;font-style:italic;text-align:center">Sin espacios de conjuro</td></tr>`;

    // ── Lista de conjuros (pg2) ───────────────────────────────────────────────
    const todosConj = ordenarConjuros(char.conjuros); // {v, nombre, preparado}
    const conjFilas = todosConj.map(c => {
      const datos = CONJUROS_DB.find(x => x.nombre === c.nombre) || {};
      const conc = (datos.dur||"").includes("Conc") ? "◆" : "◇";
      const ritu = datos.ritual ? "◆" : "◇";
      const mate = (datos.c||"").includes("M") ? "◆" : "◇";
      return `<tr>
        <td class="cn">${c.v === 0 ? "T" : c.v}</td>
        <td class="cname">${c.preparado ? "◆" : "○"} ${esc(c.nombre)}</td>
        <td class="ctime">${esc(datos.t||"")}</td>
        <td class="calc">${esc(datos.alc||"")}</td>
        <td class="ccrm">${conc}C ${ritu}R ${mate}M</td>
        <td class="cnotes"></td>
      </tr>`;
    }).join("") || `<tr><td colspan="6" style="color:#aaa;font-style:italic;text-align:center">Sin conjuros registrados</td></tr>`;

    // ── Página 3: textos de dotes ─────────────────────────────────────────────
    const dotesTxt = char.dotes.length ? char.dotes.map(d => {
      const datos = DATOS_DOTE[d.nombre] || {};
      const desc  = datos.desc || d.desc || "Sin descripción.";
      return `<div class="txt-blk"><div class="txt-tit">${esc(d.nombre)}</div><div class="txt-bod">${esc(desc)}</div></div>`;
    }).join("") : "";

    // ── Página 3: rasgos de clase (con texto completo de RASGOS_CLASE) ────────
    // Valores de la tabla de clase al nivel actual (última fila ≤ nivel, arrastrando columnas)
    const normT = x => (x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const valoresTabla = (rasgos, nivel) => {
      const cols = {};
      for (let n = 1; n <= nivel; n++) {
        for (const r of (rasgos[n] || [])) {
          if (!r.startsWith("Tabla — ")) continue;
          for (const parte of r.slice(8).split(" | ")) {
            const m = parte.match(/^(.+?): (.+)$/) || parte.match(/^(Espacios) (.+)$/);
            if (m) cols[m[1] === "Espacios" ? "Espacios de conjuro" : m[1]] = m[2];
          }
        }
      }
      return cols;
    };
    // Si el rasgo remite a "la tabla", se indican los valores concretos de su nivel
    const valorActual = (cols, nivel, nombre, desc) => {
      if (!desc || !/tabla/i.test(desc)) return "";
      const N = normT(nombre);
      const magia = /lanzamiento|magia del pacto/.test(N);
      const ALIAS = { "fuente de magia": "puntos de hechiceria" };
      const rel = Object.entries(cols).filter(([c]) => {
        const k = normT(c);
        if (magia) return /^(trucos|conjuros preparados|espacios|nivel de los espacios)/.test(k);
        if (ALIAS[N] === k) return true;
        return N.includes(k) || k.includes(N) || N.split(" ").some(w => w.length >= 8 && k.includes(w));
      });
      return rel.length ? ` <span class="txt-val">▸ Nivel ${nivel}: ${rel.map(([c, v]) => `${esc(c)} ${esc(v)}`).join(" · ")}</span>` : "";
    };
    const rasgosTextoLargo = char.progresion.filter(p=>p.clase).map(p => {
      const rasgos = RASGOS_CLASE[p.clase] || {};
      const sub    = p.subclase ? (RASGOS_SUBCLASE[p.subclase] || {}) : {};
      const tabNivel = valoresTabla(rasgos, p.niveles || 0);
      const bloques = [];
      const vistos = new Set();
      for (let n = 1; n <= (p.niveles||0); n++) {
        const rs = [...(rasgos[n]||[]), ...(sub[n]||[])];
        const items = rs.filter(r => r !== "Rasgo de subclase").map(r => {
          if (r.startsWith("Tabla")) return `<div class="txt-rasgo txt-muted">${esc(r)}</div>`;
          const k = normRasgo(r);
          const desc = (sub[n]||[]).includes(r) ? DESC_RASGOS.sub[p.subclase]?.[k] : DESC_RASGOS.clase[p.clase]?.[k];
          const rep = vistos.has(p.clase+"|"+k);
          vistos.add(p.clase+"|"+k);
          return `<div class="txt-rasgo"><b>${esc(r)}.</b> ${rep ? `<span class="txt-muted">(ver nivel anterior)</span>` : esc(desc || "") + valorActual(tabNivel, p.niveles, r, desc)}</div>`;
        });
        if (items.length) bloques.push(`<div class="txt-niv">Nivel ${n}</div>${items.join("")}`);
      }
      return `<div class="txt-clase"><div class="txt-tit">${esc(p.clase)}${p.subclase?` — ${esc(p.subclase)}`:""}</div>${bloques.join("")}</div>`;
    }).join("");

    // ── Página 3: rasgos de especie ───────────────────────────────────────────
    const espBase = (char.especie||"").split(" (")[0];
    // Linajes con varias opciones (gigante, élfico, gnomo, infernal, dracónico): solo se muestra la del personaje
    const filtraLinaje = (n, t) => {
      const sub = ((char.especie||"").match(/\((.*)\)/)||[])[1]?.toLowerCase();
      if (!sub) return t;
      if (n === "Linaje dracónico") {
        const i = t.indexOf(": ");
        const cl = t.slice(i + 2).replace(/\.$/, "").split("; ").find(c => new RegExp(`\\b${sub}\\b`).test(c));
        return cl ? `${t.slice(0, i + 2)}${cl}.` : t;
      }
      const etq = { "Linaje gigante": ["Fuego","Colinas","Nubes","Escarcha","Piedra","Tormentas"],
        "Linaje élfico": ["Alto elfo","Drow","Elfo de los bosques"], "Linaje gnomo": ["Gnomo de las rocas","Gnomo de los bosques"],
        "Legado infernal": ["Abisal","Ctónico","Infernal"] }[n];
      const el = etq?.find(e => sub.includes(e.toLowerCase()));
      if (!el) return t;
      const ini = e => { const k = t.indexOf(e + ": "); return k === 0 || (k > 1 && t.slice(k - 2, k) === ". ") ? k : -1; };
      const pos = etq.map(ini).filter(k => k >= 0).sort((a, b) => a - b);
      const a = ini(el); if (a < 0) return t;
      const b = pos.find(k => k > a);
      return (t.slice(0, pos[0]) + t.slice(a, b ?? t.length)).trim();
    };
    const especieTxt = (DESC_RASGOS.esp[espBase]||[]).map(([n,t]) => `<div class="txt-rasgo"><b>${esc(n)}.</b> ${esc(filtraLinaje(n, t))}</div>`).join("");
    const especieBlk = especieTxt ? `<div class="txt-clase"><div class="txt-tit">${esc(char.especie)}</div>${especieTxt}</div>` : "";

    // ── Página 3: conjuros (textos completos) ─────────────────────────────────
    const conjurosTxt = todosConj.map(c => {
      const d = CONJUROS_DB.find(x => x.nombre === c.nombre);
      if (!d) return `<div class="txt-blk"><div class="txt-tit">${esc(c.nombre)}</div><div class="txt-bod txt-muted">Sin datos en la base de conjuros.</div></div>`;
      const tags = [d.v===0?"Truco":`Niv.${d.v}`, d.esc, d.t, `Alcance: ${d.alc}`, d.dur].filter(Boolean).join(" · ");
      const flags = [(d.dur||"").includes("Conc")?"Concentración":null, d.ritual?"Ritual":null].filter(Boolean).join(", ");
      return `<div class="txt-blk">
        <div class="txt-tit">${esc(d.nombre)}${c.preparado?" ◆":""}</div>
        <div class="txt-tags">${esc(tags)}${flags?` · <em>${esc(flags)}</em>`:""} · Comp.: ${esc(compC(d)||"—")}</div>
        <div class="txt-bod">${esc(d.d||"—")}</div>
      </div>`;
    }).join("");

    const hayPg3 = dotesTxt || rasgosTextoLargo || conjurosTxt || especieBlk;

    // ── URL base de los assets (funciona en dev y en GitHub Pages) ─────────────
    const baseURL = window.location.href.replace(/\/[^/]*$/, "");

    // ── Helpers de posicionamiento overlay ──────────────────────────────────────
    // "ab" = elemento position:absolute con coords calibradas al container 603×774
    const ab = (txt, l, t, opts={}) => {
      const { w, bold=false, color="#111", align="left", lh="1", fit=false } = opts;
      let { fs=8 } = opts;
      if (fit && w) { const n = String(txt).replace(/<[^>]*>/g,"").replace(/&[a-z#0-9]+;/gi,"x").length; if (n*fs*0.5 > w) fs = Math.max(4.5, +(w/(n*0.5)).toFixed(2)); }
      const fw = bold ? "bold" : "normal";
      const ta = align === "center" ? "center" : align === "right" ? "right" : "left";
      const wPx = w ? `width:${w}px;` : "";
      return `<div style="position:absolute;left:${l}px;top:${t}px;${wPx}font-size:${fs}px;font-weight:${fw};color:${color};line-height:${lh};text-align:${ta};white-space:nowrap">${txt}</div>`;
    };
    // "abC" = texto centrado en el punto (cx, cy) del contenedor 603×774
    const abC = (txt, cx, cy, opts={}) => {
      const { fs=8, bold=false, color="#111" } = opts;
      return `<div style="position:absolute;left:${cx}px;top:${cy}px;transform:translate(-50%,-50%);font-size:${fs}px;font-weight:${bold?"bold":"normal"};color:${color};line-height:1;white-space:nowrap">${txt}</div>`;
    };
    // "abBox" = recuadro de texto con saltos de línea; un script reduce la letra hasta que quepa
    const abBox = (inner, l, t, w, h, fs=7) => inner ? `<div class="fitbox" style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px;overflow:hidden;font-size:${fs}px;line-height:1.25;white-space:pre-line">${inner}</div>` : "";
    const dot = cond => cond ? "●" : "○";
    const dotE = cond => cond ? "◆" : "○";   // ◆ = maestría
    const habDot = h => { const e=char.exp[h.id]; const c=char.hab[h.id]; return e?"◆":c?"●":"○"; };

    // Filas de habilidades (punto + valor) en el overlay
    // x_dot = posición del símbolo, x_val = alineación derecha del número, y = top
    // x_dot = centro del círculo impreso, x_val = centro de la raya, cy = centro de la fila
    const habRow = (h, x_dot, x_val, cy) => {
      const d = habDot(h);
      return (d !== "○" ? abC(d, x_dot, cy, {fs:7.5}) : "") + abC(fm(hv(h)), x_val, cy, {fs:7.5});
    };
    const salvRow = (attr, x_dot, x_val, cy) =>
      (char.salv[attr] ? abC("●", x_dot, cy, {fs:7.5}) : "") + abC(fm(sv(attr)), x_val, cy, {fs:7.5});

    // ── Rasgos de clase (texto corto para col-3 pág 1) ──────────────────────────
    const rasgosClaseLineas = char.progresion.filter(p=>p.clase).flatMap(p => {
      const rasgos = RASGOS_CLASE[p.clase] || {};
      const sub    = p.subclase ? (RASGOS_SUBCLASE[p.subclase] || {}) : {};
      const lineas = [];
      for (let n = 1; n <= (p.niveles||0); n++) {
        (rasgos[n]||[]).forEach(r => lineas.push(r));
        (sub[n]||[]).forEach(r => lineas.push(r));
      }
      return lineas;
    });

    // ── Overlay página 1 ─────────────────────────────────────────────────────────
    const profStr = fm(profV);
    const nT2 = nivelTotal(char.progresion);

    // Clase / subclase resumida
    const claseResumen = char.progresion.filter(p=>p.clase)
      .map(p => `${p.clase}${p.subclase?` (${p.subclase})`:""} ${p.niveles}`).join(" / ") || "—";

    // CA efectiva
    const caEfectiva = calcCA(char);

    // Dados de golpe gastados
    const dadosGastadosTxt = (() => {
      const g = char.dadoGolpeUsado || 0;
      return g > 0 ? `${g} gast.` : "0 gast.";
    })();

    // Velocidad
    const velStr = calcVelocidad(char).texto.replace(" ", "");

    // Tamaño
    const tamStr = char.tamano || "M";

    // Rasgos de especie (campo de texto libre)
    const especieRasgos = char.rasgosEspeciales || "";

    // Dotes nombres cortos
    const dotesNombres = char.dotes.map(d=>d.nombre||d).join("\n");

    // Conjuros: se usan los valores de la hoja (calculados o ajustados a mano); sin lanzamiento, quedan en blanco
    const vAuto = calcularLanzamiento(char).filas.map(f => valoresLanzamiento(char, f)).find(Boolean);
    const attrConj = ATTRS.find(k => ATTR_NOMBRE[k] === char.conjAttr || k === char.conjAttr) || (vAuto ? ATTRS.find(k => ATTR_NOMBRE[k] === vAuto.nombre) : "") || "";
    const hayConj  = !!attrConj;
    const numHoja  = v => { const n = parseInt(String(v ?? "").replace(/[^\d+-]/g, ""), 10); return Number.isFinite(n) ? n : null; };
    const dcConj   = hayConj ? (numHoja(char.cdConjuro) ?? 8 + profV + md(char[attrConj])) : "";
    const bonConj  = hayConj ? (numHoja(char.bonusAtaqueConjuro) ?? profV + md(char[attrConj])) : 0;

    // Muertes
    const mExitos = (char.muerteExito||0);
    const mFallos = (char.muerteFallo||0);

    // Inspiración
    const insStr = char.inspiracion ? "★" : "☆";

    // ── Entrenamiento y competencias (PHB 2024: clase inicial completa; multiclase, lo reducido) ──
    const clasesP = char.progresion.filter(p=>p.clase);
    const ARM_INI = {Bárbaro:"LME",Bardo:"L",Brujo:"L",Clérigo:"LME",Druida:"LE",Explorador:"LME",Guerrero:"LMPE",Paladín:"LMPE",Pícaro:"L",Artífice:"LME"};
    const ARM_MUL = {Bárbaro:"E",Bardo:"L",Brujo:"L",Clérigo:"LME",Druida:"LE",Explorador:"LME",Guerrero:"LME",Paladín:"LME",Pícaro:"L",Artífice:"LME"};
    const ARMAS_INI = {Bárbaro:"Sencillas y marciales",Bardo:"Sencillas",Brujo:"Sencillas",Clérigo:"Sencillas",Druida:"Sencillas",Explorador:"Sencillas y marciales",Guerrero:"Sencillas y marciales",Hechicero:"Sencillas",Mago:"Sencillas",Monje:"Sencillas y marciales con la propiedad Ligera",Paladín:"Sencillas y marciales",Pícaro:"Sencillas y marciales con la propiedad Sutil o Ligera",Artífice:"Sencillas"};
    const ARMAS_MUL = {Bárbaro:"Marciales",Explorador:"Marciales",Guerrero:"Marciales",Paladín:"Marciales"};
    const nomDotes = char.dotes.map(d=>d.nombre||d);
    const lineasProf = (char.proficiencias||"").split(/\n/).map(l=>l.trim()).filter(Boolean);
    const entrArm = clasesP.map((p,i) => (i===0?ARM_INI:ARM_MUL)[p.clase]||"").join("")
      + (nomDotes.some(n=>/Ligeramente acorazado/.test(n))?"LE":"")
      + (nomDotes.some(n=>/Moderadamente acorazado/.test(n))?"M":"")
      + (nomDotes.some(n=>/Muy acorazado/.test(n))?"P":"")
      + lineasProf.filter(l=>/^armaduras?\b/i.test(l)).map(l=>(/ligera/i.test(l)?"L":"")+(/media/i.test(l)?"M":"")+(/pesada/i.test(l)?"P":"")+(/escudo/i.test(l)?"E":"")).join("");
    const armasTxt = [...new Set(clasesP.map((p,i)=>(i===0?ARMAS_INI:ARMAS_MUL)[p.clase]).filter(Boolean))].join("; ")
      + lineasProf.filter(l=>/^armas?\s*:/i.test(l)).map(l=>"\n"+l.replace(/^armas?\s*:\s*/i,"")).join("");
    const herrTxt = [...herramientasAuto(char), ...lineasProf.filter(l=>!/^armas?\s*:|^armaduras?\b/i.test(l)).map(l=>l.replace(/^herramientas?\s*:\s*/i,""))]
      .filter(Boolean).join(" · ");
    const espRasgosNombres = (DESC_RASGOS.esp[(char.especie||"").split(" (")[0]]||[]).map(([n])=>n);

    // ── Ataques overlay ──────────────────────────────────────────────────────────
    const atkOverlay = char.ataques.slice(0,6).map(x => vistaAtaque(char, x)).map((a,i) => {
      const y = [206,226,245,265,284,303][i];
      return ab(esc(a.nombre||""), 230, y-4, {fs:7, w:102, fit:true}) +
             abC(esc(a.bono||""), 358, y, {fs:7}) +
             ab(esc(a.dano||""), 385, y-4, {fs:7, w:72, fit:true}) +
             ab(esc((a.tipo||"")+(a.maestria?` · ${a.maestria}`:"")), 463, y-4, {fs:6.5, w:124, fit:true});
    }).join("");

    // Rasgos de clase (multilínea dentro del área)
    const rasgosClaseOverlay = (() => {
      const ls = rasgosClaseLineas.filter(l => !/^Tabla\b/.test(l));
      const porCol = 23, cab = ls.length > porCol*2 ? ls.slice(0, porCol*2-1).concat(["…"]) : ls;
      return cab.map((l,i) => ab((l==="…"?"":"• ")+esc(l), i<porCol?231:411, 354 + (i%porCol)*8.4, {fs:6.5, w:174, fit:true})).join("");
    })();

    // Rasgos de especie (texto libre, partido por saltos de línea)
    const especieOverlay = (() => {
      let html = ""; let y = 598;
      const lineas = [...espRasgosNombres.map(n=>"• "+n), ...(char.rasgosEspeciales||"").split(/\n/).filter(Boolean)];
      lineas.forEach(l => {
        if (y > 752) return;
        html += ab(esc(l), 231, y, {fs:7, w:163, fit:true});
        y += 11;
      });
      return html;
    })();

    // Dotes (multilínea)
    const dotesOverlay = (() => {
      let html = ""; let y = 598;
      char.dotes.forEach(d => {
        if (y > 750) return;
        html += ab("◆ "+esc(d.nombre||d), 412, y, {fs:7, w:175, fit:true});
        y += 11;
      });
      return html;
    })();

    // Habilidades col1 (FUE / DES / CON)
    const ordenHoja = ids => ids.map(id => HABS.find(h=>h.id===id));
    const habsFue  = ordenHoja(["atletismo"]);
    const habsDes  = ordenHoja(["acrobacia","juego_manos","sigilo"]);
    const habsInt  = ordenHoja(["arcanos","historia","investigacion","naturaleza","religion"]);
    const habsSab  = ordenHoja(["medicina","percepcion","perspicacia","supervivencia","trato_animales"]);
    const habsCar  = ordenHoja(["engano","actuacion","intimidacion","persuasion"]);

    // Salvaciones pg2 (espacios de conjuro y conjuros)
    const slotOverlay = [1,2,3,4,5,6,7,8,9].map(n => {
      const r = char.ranuras[n]; if (!r?.max) return "";
      const col = Math.floor((n-1)/3), y = [90,103.5,117][(n-1)%3];
      const gemas = [[207.5,217.5,226.5,235.5],[292.5,302.5,312.5],[371.5,380.5]][col];
      return abC(`${r.max}`, [188,276,356][col], y, {fs:8, bold:true}) +
             gemas.slice(0, r.usadas||0).map(x => abC("◆", x, y+0.5, {fs:9})).join("");
    }).join("");

    // Conjuros tabla pg2
    const conjOverlay = ordenarConjuros(char.conjuros).slice(0,30).map((c,i) => {
      const y = 185.2 + i*19.43;
      const datos = CONJUROS_DB.find(x=>x.nombre===c.nombre)||{};
      const v = c.v ?? datos.v;
      const marcas = [(datos.dur||"").includes("Conc"), !!datos.ritual, (datos.c||"").includes("M")]
        .map((m,k) => m ? abC("◆", [245.5,266.5,286.5][k], y+0.5, {fs:9}) : "").join("");
      return abC(v===0?"T":String(v??""), 28, y, {fs:7.5}) +
             ab((c.preparado?"◆ ":"")+esc(c.nombre), 44, y-4, {fs:7, w:106, fit:true}) +
             ab(esc(datos.t||""), 156, y-3.5, {fs:6.5, w:34, fit:true}) +
             ab(esc(datos.alc||""), 195, y-3.5, {fs:6.5, w:33, fit:true}) + marcas +
             (MATERIALES[c.nombre] && (datos.c||"").includes("M")
               ? ab(esc(datos.esc||""), 306, y-7.5, {fs:6, w:84, fit:true}) + ab(esc("M: " + (MATERIALES[c.nombre].length > 62 ? MATERIALES[c.nombre].slice(0, 60).trimEnd() + "… (ver pág. 3)" : MATERIALES[c.nombre])), 306, y-1, {fs:5, w:84, fit:true})
               : ab(esc(datos.esc||""), 306, y-3.5, {fs:6.5, w:84, fit:true}));
    }).join("");

    // Diamantes de salvaciones muerte
    const salvMuerteOverlay = (() => {
      let o = "";
      [545.5,556.5,567.5].forEach((x,i) => { if (i < mExitos) o += abC("◆", x, 44.5, {fs:9}); if (i < mFallos) o += abC("◆", x, 66, {fs:9}); });
      return o;
    })();

    // ── Hoja adicional: ataques y conjuros que no caben en la ficha ─────────────
    const hojaExtra = (() => {
      const ats = char.ataques.slice(6).map(x => vistaAtaque(char, x));
      const cjs = ordenarConjuros(char.conjuros).slice(30);
      if (!ats.length && !cjs.length) return "";
      const td = 'style="border-bottom:.5pt solid #bbb;padding:1.2mm 1.5mm;vertical-align:top"';
      const th = 'style="border-bottom:1pt solid #7b0000;padding:1mm 1.5mm;text-align:left;font-size:6.5pt;color:#555;text-transform:uppercase"';
      const tabla = (cab, filas) => `<table style="width:100%;border-collapse:collapse;font-size:7.5pt;margin-bottom:5mm"><tr>${cab.map(c=>`<th ${th}>${c}</th>`).join("")}</tr>${filas.map(f=>`<tr>${f.map(c=>`<td ${td}>${c}</td>`).join("")}</tr>`).join("")}</table>`;
      return `<div class="txt-page">
${ats.length ? `<div class="txt-h1">Armas y trucos de daño (continuación)</div>` + tabla(["Nombre","Bonif. atq./CD","Daño y tipo","Notas"],
  ats.map(a => [esc(a.nombre||""), esc(a.bono||""), esc(a.dano||""), esc((a.tipo||"")+(a.maestria?` · ${a.maestria}`:""))])) : ""}
${cjs.length ? `<div class="txt-h1">Trucos y conjuros preparados (continuación)</div>` + tabla(["Nivel","Nombre","Tiempo","Alcance","C · R · M","Notas"],
  cjs.map(c => { const d = CONJUROS_DB.find(x=>x.nombre===c.nombre)||{}; const v = c.v ?? d.v;
    return [v===0?"T":String(v??""), (c.preparado?"◆ ":"")+esc(c.nombre), esc(d.t||""), esc(d.alc||""),
      [(d.dur||"").includes("Conc")?"C":"", d.ritual?"R":"", (d.c||"").includes("M")?"M":""].filter(Boolean).join(" · "), esc(d.esc||"")]; })) : ""}
</div>`;
    })();

    const esIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const html = `<!DOCTYPE html>
<html lang="es"${esIOS ? ' class="ios"' : ""}><head><meta charset="UTF-8">
<meta name="viewport" content="width=720">
<title>${esc(char.nombre||"Personaje")} — D&amp;D 2024</title>
<style>
  @page { size: A4; margin: 20mm 5mm; }
  @page txt { size: A4; margin: 12mm 12mm 10mm; }
  html, body { height: auto; }
  /* Ancho de maquetación mayor que la hoja: iOS escala al ancho y, si la hoja lo llenaba, se desbordaba por abajo */
  body { width: 720px; margin: 0 auto; }
  .sheet-page { margin: 0 auto; }
  /* iOS/iPadOS imprime con un margen inferior grande y ampliado: se reduce la hoja para que quepa en una página */
  .ios .sheet-page { zoom: .86; }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { background:#fff; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  .sheet-page {
    position: relative;
    width: 603px; height: 774px;
    overflow: hidden;
    break-inside: avoid; page-break-inside: avoid;
  }
  .sheet-page + .sheet-page { break-before: page; page-break-before: always; }
  .sheet-page img.bg {
    position:absolute; left:0; top:0; width:603px; height:774px;
  }
  /* página de texto extra (pg3) */
  .txt-page {
    page: txt; page-break-before: always;
    font-family: 'Book Antiqua', Palatino, Georgia, serif;
    font-size: 7pt; color: #111;
  }
  .txt-h1 { font-size:9.5pt; font-weight:bold; color:#7b0000;
            border-bottom:1pt solid #7b0000; margin-bottom:2mm; margin-top:4mm; text-transform:uppercase; letter-spacing:.08em; }
  .txt-blk { margin-bottom:2mm; }
  .txt-tit { font-size:8pt; font-weight:bold; color:#333; margin-bottom:1mm; }
  .txt-tags { font-size:6.5pt; color:#555; margin-bottom:1mm; }
  .txt-bod  { font-size:7pt; line-height:1.3; }
  .txt-niv  { font-size:6.5pt; font-weight:bold; color:#7b0000; margin:.5mm 0; text-transform:uppercase; }
  .txt-rasgo{ font-size:7pt; margin-left:3mm; margin-bottom:.8mm; line-height:1.3; }
  .txt-clase{ margin-bottom:3mm; }
  .txt-muted{ color:#888; font-style:italic; }
  .txt-val{ font-weight:700; }
  @media print { .sheet-page { zoom: 1.25; margin: 0 auto; } }
  @media screen {
    body { background:#ccc; }
    .sheet-page { margin:10px auto; box-shadow:0 2px 8px rgba(0,0,0,.4); }
    .txt-page { padding:12mm; background:#fff; max-width:794px; margin:10px auto; box-shadow:0 2px 8px rgba(0,0,0,.4); }
  }
</style>
</head><body>

<!-- ═══════════════════ PÁGINA 1 ═══════════════════ -->
<div class="sheet-page">
  <img class="bg" src="${baseURL}/sheet_p1.jpg" alt="">

  <!-- CABECERA: nombre, trasfondo, clase, especie, subclase, nivel, PX -->
  ${ab(esc(char.nombre||""), 26, 19, {fs:10, bold:true, w:220, fit:true})}
  ${ab(esc(char.trasfondo||""), 26, 42, {fs:8, w:116, fit:true})}
  ${ab(esc(char.progresion.filter(p=>p.clase).map(p=>`${p.clase} ${p.niveles}`).join(" / ")), 150, 42, {fs:8, w:98, fit:true})}
  ${abC(String(nT2), 277, 33, {fs:16, bold:true})}
  ${abC(esc(char.px||"0"), 277, 60, {fs:7.5})}
  ${ab(esc(char.especie||""), 26, 64, {fs:8, w:116, fit:true})}
  ${ab(esc(char.progresion.filter(p=>p.subclase).map(p=>p.subclase).join(" / ")), 150, 64, {fs:8, w:98, fit:true})}

  <!-- CA, PG, dados de golpe, salvaciones contra muerte -->
  ${abC(String(caEfectiva), 338, 47, {fs:18, bold:true})}
  ${abC(String(char.pvTemp||0), 459, 41, {fs:11, bold:true})}
  ${abC(String(char.pvActuales ?? (char.pvMax||"?")), 403, 62, {fs:12, bold:true})}
  ${abC(String(char.pvMax||"?"), 460, 62, {fs:12, bold:true})}
  ${abC(String(char.dadoGolpeUsado||0), 511, 41, {fs:9})}
  ${ab(dadosGolpePool(char.progresion).map(p=>`${p.cantidad}${p.dado}`).join(" + ") || "—", 491, 58, {fs:8, w:40, fit:true, align:"center"})}
  ${salvMuerteOverlay}

  <!-- BONIFICADOR, INICIATIVA, VELOCIDAD, TAMAÑO, PERCEPCIÓN PASIVA -->
  ${abC(profStr, 56, 148, {fs:18, bold:true})}
  ${abC(fm(calcIniciativa(char)), 262, 140, {fs:16, bold:true})}
  ${abC(velStr, 357, 140, {fs:11, bold:true})}
  ${abC(tamStr, 451, 140, {fs:12, bold:true})}
  ${abC(String(percPas), 547, 140, {fs:14, bold:true})}

  <!-- FUERZA / DESTREZA / CONSTITUCIÓN (col. 1) -->
  ${abC(fm(md(char.fue)), 43, 222, {fs:18, bold:true})}
  ${abC(String(char.fue), 76, 223, {fs:10, bold:true})}
  ${salvRow("fue", 21, 35.5, 266)}
  ${habsFue.map((h,i) => habRow(h, 21, 35.5, [285][i])).join("")}
  ${abC(fm(md(char.des)), 43, 337, {fs:18, bold:true})}
  ${abC(String(char.des), 76, 338, {fs:10, bold:true})}
  ${salvRow("des", 21, 35.5, 383)}
  ${habsDes.map((h,i) => habRow(h, 21, 35.5, [402.5,417,431][i])).join("")}
  ${abC(fm(md(char.con)), 43, 487, {fs:18, bold:true})}
  ${abC(String(char.con), 76, 488, {fs:10, bold:true})}
  ${salvRow("con", 21, 35.5, 528.5)}

  <!-- INSPIRACIÓN HEROICA -->
  ${char.inspiracion ? abC("★", 57, 592, {fs:13}) : ""}

  <!-- INTELIGENCIA / SABIDURÍA / CARISMA (col. 2) -->
  ${abC(fm(md(char.int)), 143, 143, {fs:18, bold:true})}
  ${abC(String(char.int), 184, 147, {fs:10, bold:true})}
  ${salvRow("int", 128, 141.5, 188)}
  ${habsInt.map((h,i) => habRow(h, 128, 141.5, [207.5,222,235.5,249.5,263.5][i])).join("")}
  ${abC(fm(md(char.sab)), 143, 319, {fs:18, bold:true})}
  ${abC(String(char.sab), 184, 323, {fs:10, bold:true})}
  ${salvRow("sab", 128, 141.5, 362.5)}
  ${habsSab.map((h,i) => habRow(h, 128, 141.5, [382,396,409.5,423.5,437.5][i])).join("")}
  ${abC(fm(md(char.car)), 143, 492, {fs:18, bold:true})}
  ${abC(String(char.car), 184, 496, {fs:10, bold:true})}
  ${salvRow("car", 128, 141.5, 536)}
  ${habsCar.map((h,i) => habRow(h, 128, 141.5, [555,569,583.5,597.5][i])).join("")}

  <!-- ENTRENAMIENTO CON ARMADURAS, ARMAS Y HERRAMIENTAS -->
  ${[["L",69.5],["M",104.4],["P",139.9],["E",177.7]].map(([k,x]) => entrArm.includes(k) ? abC("◆", x, 647.5, {fs:9}) : "").join("")}
  ${abBox(esc(armasTxt), 16, 668, 180, 47)}
  ${abBox(esc(herrTxt), 24, 726, 172, 29)}

  <!-- ATAQUES -->
  ${atkOverlay}

  <!-- RASGOS DE CLASE -->
  ${rasgosClaseOverlay}

  <!-- ATRIBUTOS ESPECIE -->
  ${especieOverlay}

  <!-- DOTES -->
  ${dotesOverlay}
</div>

<!-- ═══════════════════ PÁGINA 2 ═══════════════════ -->
<div class="sheet-page">
  <img class="bg" src="${baseURL}/sheet_p2.jpg" alt="">

  <!-- Aptitud mágica, modificador, CD y bonificador de ataque -->
  ${hayConj ? ab(esc(ATTR_NOMBRE[attrConj]||""), 26, 24, {fs:8, w:105, fit:true}) + abC(fm(md(char[attrConj])), 30, 59, {fs:13, bold:true}) + abC(String(dcConj), 30, 86, {fs:13, bold:true}) + abC(fm(bonConj), 30, 114, {fs:13, bold:true}) : ""}

  <!-- ESPACIOS DE CONJURO (col izquierda pg2) -->
  ${slotOverlay}

  <!-- CONJUROS (col derecha pg2) -->
  ${conjOverlay}

  <!-- ALINEAMIENTO -->
  ${ab(esc(char.alineamiento||""), 458, 279, {fs:8, w:128, fit:true})}

  <!-- ASPECTO, HISTORIA, IDIOMAS, EQUIPO, MONEDAS -->
  ${abBox(esc([[["Edad",char.edad],["Altura",char.altura],["Peso",char.peso],["Ojos",char.ojos],["Cabello",char.cabello],["Piel",char.piel]].filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join(" · "), char.apariencia].filter(Boolean).join("\n")), 414, 34, 172, 63)}
  ${abBox([["Rasgo de personalidad",char.rasgoPersonalidad],["Ideal",char.ideal],["Vínculo",char.vinculo],["Defecto",char.defecto]].filter(([,v])=>v).map(([k,v])=>`<b>${k}.</b> ${esc(v)}`).concat(char.historia?[esc(char.historia)]:[]).join("\n"), 414, 140, 172, 136)}
  ${abBox(esc([...idiomasInfo(char).lista, ...(char.lenguas||"").split(/\n/).map(l=>l.trim()).filter(Boolean)].join(" · ")), 414, 343, 172, 31)}
  ${abBox(esc([...(char.armas||[]).map(a=>a.nombre||a.arma||""), ...(char.armaduras||[]).map(a=>(a.nombre||"")+(a.equipada?" (equipada)":"")), ...(char.equipo||"").split(/\n/)].map(l=>l.trim()).filter(Boolean).join("\n")), 414, 411, 172, 175)}
  ${[["pc",428],["pa",464],["pe",499.5],["po",535],["pp",570]].map(([k,x]) => char.monedas?.[k] ? abC(String(char.monedas[k]), x, 713.5, {fs:9, bold:true}) : "").join("")}
</div>

${hojaExtra}

<!-- ═══════════════════ PÁGINA 3 (si hay contenido) ═══════════════════ -->
${hayPg3 ? `<div class="txt-page">

${especieBlk ? `<div class="txt-h1">Rasgos de especie</div>${especieBlk}` : ""}

${rasgosTextoLargo ? `<div class="txt-h1">Rasgos de clase</div>${rasgosTextoLargo}` : ""}

${dotesTxt ? `<div class="txt-h1" style="margin-top:3mm">Dotes</div>${dotesTxt}` : ""}

${conjurosTxt ? `<div class="txt-h1" style="margin-top:3mm">Conjuros</div>${conjurosTxt}` : ""}
<div class="txt-muted" style="font-size:6pt;margin-top:4mm">Resúmenes basados en el SRD 5.2.1 (CC BY 4.0, Wizards of the Coast) y en los libros oficiales; * = traducción no oficial.</div>
</div>` : ""}

<script>document.querySelectorAll(".fitbox").forEach(b=>{let f=parseFloat(b.style.fontSize);while(b.scrollHeight>b.clientHeight+0.5&&f>4.5){f-=0.25;b.style.fontSize=f+"px";}});</script>
</body></html>`;

    // Se genera el PDF directamente (sin diálogo de impresión); si falla, se recurre a imprimir.
    const archivo = `${(char.nombre || "Personaje").replace(/[^\p{L}\p{N} ._-]/gu, "").trim() || "Personaje"} - DD 2024.pdf`;
    generarPDFDirecto(html.replace(' class="ios"', ""), archivo).catch(err => {
      console.error("PDF directo falló, se usa impresión:", err);
      const win = window.open("", "_blank", "width=860,height=1100");
      if (!win) { alert("No se pudo generar el PDF. Permite ventanas emergentes para imprimir."); return; }
      win.document.write(html);
      win.document.close();
      setTimeout(() => { win.focus(); win.print(); }, 600);
    });
  };

  const tabProps = { char, u, un, handleTrasfondo, handleAsiTrasfondo, handleProgClase, handleProgHab, handlePericia };

  return (
    <div style={{ background: P.bg, minHeight: "100vh", color: P.text,
      fontFamily: "Crimson Pro, Georgia, serif" }}>

      {/* Fuentes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        input[type=number]::-webkit-inner-spin-button { opacity: 0.4; }
        select option { background: #140f07; color: #e8d5a3; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #161009; }
        ::-webkit-scrollbar-thumb { background: #5a3a18; border-radius: 3px; }
        textarea:focus, input:focus, select:focus {
          border-color: #c8922a !important; outline: none;
          box-shadow: 0 0 0 1px #c8922a40;
        }
        button:focus { outline: 1px dashed #c8922a; outline-offset: 2px; }
      `}</style>

      {/* ── Cabecera ── */}
      <header style={{ background: P.surface, borderBottom: `2px solid ${P.gold}60`,
        padding: "12px 20px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 960, margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div>
            <div style={{ fontFamily: "Cinzel, serif", fontSize: 18, color: P.gold,
              letterSpacing: "0.08em" }}>
              ⚔ Hoja de Personaje
            </div>
            <div style={{ fontSize: 10, color: P.textDim, letterSpacing: "0.18em",
              textTransform: "uppercase" }}>
              Dungeons & Dragons · Edición 2024
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <Btn onClick={doNuevo} variant="default">+ Nuevo</Btn>
            <label style={{
              background: "transparent", border: `1px solid ${P.gold}`,
              color: P.gold, borderRadius: 4, padding: "6px 14px",
              cursor: "pointer", fontSize: 12, fontFamily: "Cinzel, serif",
              letterSpacing: "0.05em",
            }}>
              ↑ Importar
              <input type="file" accept=".json" onChange={doImport}
                style={{ display: "none" }} />
            </label>
            <Btn onClick={doExport} variant="crimson">↓ JSON</Btn>
            <Btn onClick={exportToPDF} variant="crimson">📄 PDF</Btn>
          </div>
        </div>
      </header>

      {/* ── Barra de resumen ── */}
      {char.nombre && (
        <div style={{ background: `${P.crimson}20`, borderBottom: `1px solid ${P.crimson}35`,
          padding: "6px 20px" }}>
          <div style={{ maxWidth: 960, margin: "0 auto", fontSize: 13,
            display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ color: P.gold, fontWeight: 700, fontFamily: "Cinzel, serif" }}>
              {char.nombre}
            </span>
            {char.especie && <span style={{ color: P.textDim }}>{char.especie}</span>}
            {char.progresion.filter(p => p.clase).map((p, i) => (
              <span key={i}>
                {p.clase}{p.subclase ? ` (${p.subclase})` : ""} {p.niveles}
              </span>
            ))}
            {nTotal > 0 && (
              <span style={{ color: P.textDim }}>· Niv. {nTotal}</span>
            )}
            {char.trasfondo && <span style={{ color: P.textDim }}>· {char.trasfondo}</span>}
            <span style={{ marginLeft: "auto", color: P.textDim }}>
              Competencia <span style={{ color: P.gold }}>{fmtBono(prof)}</span>
              {char.pvMax > 0 && (
                <span style={{ marginLeft: 12 }}>
                  PG <span style={{ color: char.pvActuales <= 0 ? P.crimsonLt : P.text }}>
                    {char.pvActuales}
                  </span>/{char.pvMax}
                </span>
              )}
            </span>
          </div>
        </div>
      )}

      {/* ── Barra de pestañas ── */}
      <nav style={{ background: P.surface, borderBottom: `1px solid ${P.border}`,
        position: "sticky", top: 57, zIndex: 99 }}>
        <div style={{ maxWidth: 960, margin: "0 auto",
          display: "flex", overflowX: "auto" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: "transparent", border: "none",
              padding: "10px 18px",
              fontFamily: "Cinzel, serif", fontSize: 11,
              letterSpacing: "0.1em", textTransform: "uppercase",
              color: tab === t.id ? P.gold : P.textDim,
              borderBottom: tab === t.id
                ? `2px solid ${P.gold}`
                : "2px solid transparent",
              cursor: "pointer", whiteSpace: "nowrap",
              transition: "color 0.15s",
            }}>{t.label}</button>
          ))}
        </div>
      </nav>

      {/* ── Contenido ── */}
      <main style={{ maxWidth: 960, margin: "0 auto", padding: "16px 16px 60px" }}>
        {tab === "basico"    && <TabBasico    {...tabProps} />}
        {tab === "atributos" && <TabAtributos {...tabProps} />}
        {tab === "combate"   && <TabCombate   {...tabProps} />}
        {tab === "conjuros"  && <TabConjuros  {...tabProps} />}
        {tab === "equipo"    && <TabEquipo    {...tabProps} />}
        {tab === "trasfondo" && <TabTrasfondo {...tabProps} />}
      </main>
    </div>
  );
}
