import { useState } from "react";

// ─── Datos del sistema ────────────────────────────────────────────────────────

const HABS = [
  { id: "acrobacia",      nombre: "Acrobacias",           attr: "des" },
  { id: "trato_animales", nombre: "Trato con Animales",  attr: "sab" },
  { id: "arcanos",        nombre: "Conocimiento Arcano",             attr: "int" },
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
  { id: "juego_manos",    nombre: "Juego de Manos",      attr: "des" },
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
  "Errante Rashemí",
  "Escudero del Dragón Púrpura",
  "Expulsado de los Amos de las Sombras",
  "Filibustero Chondathano",
  "Guardián de los Mythales",
  "Iniciado en el Fuego Mágico",
  "Ladrón de Tumbas Mulhorandín",
  "Mercenario de los Zhentarim",
  "Mercenario del Puño Ardiente",
  "Morador de Tierras sin Magia",
  "Peregrino de los Manantiales Lunares",
  "Pescador en Hielo",
  "Sectario del Dragón",
  "Tocado por un Genio",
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
];
const ALINEAMIENTOS = ["Legal Bueno","Neutral Bueno","Caótico Bueno","Legal Neutral","Neutral Verdadero","Caótico Neutral","Legal Malvado","Neutral Malvado","Caótico Malvado"];
const DADO_CLASE = {
  "Bárbaro": "d12", "Bardo": "d8", "Brujo": "d8", "Clérigo": "d8",
  "Druida": "d8", "Explorador": "d10", "Guerrero": "d10", "Hechicero": "d6",
  "Mago": "d6", "Monje": "d10", "Paladín": "d10", "Pícaro": "d8",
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
  ],
  "Brujo": [
    "✦ Patrón Celestial",
    "✦ Patrón Feérico",
    "✦ Patrón Infernal",
    "✦ Patrón Primigenio",
    "Patrón Vestigio",
  ],
  "Clérigo": [
    "✦ Dominio de la Guerra",
    "✦ Dominio de la Luz",
    "✦ Dominio de la Vida",
    "✦ Dominio del Engaño",
    "Dominio del Conocimiento",
    "Dominio Arcano",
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
    "Juramento de los Genios Nobles",
  ],
  "Pícaro": [
    "✦ Asesino",
    "✦ Embaucador Arcano",
    "✦ Ladrón",
    "✦ Rebanaalmas",
    "Vástago de los Tres",
  ],
  "Artífice": [
    "Alquimista",
    "Armero",
    "Artillero",
    "Herrero de Batalla",
    "Cartógrafo",
  ],
};



// Dotes de las reglas de 2024 (✦ = Origen | ★ = Don épico | «Estilo:» = Estilo de combate | sin marca = General)
// Fuentes: PHB 2024, Héroes de Faerûn, Arcana Unleashed y Eberron: Forja del Artificiero
const DOTES_PHB = [
  // ══ Origen (nivel 1, por trasfondo) ══════════════════
  // PHB 2024
  "✦ Afortunado",
  "✦ Alerta",
  "✦ Atacante Salvaje",
  "✦ Duro",
  "✦ Fabricante",
  "✦ Habilidoso",
  "✦ Iniciado en la Magia (Clérigo)",
  "✦ Iniciado en la Magia (Druida)",
  "✦ Iniciado en la Magia (Mago)",
  "✦ Matón de Taberna",
  "✦ Músico",
  "✦ Sanador",
  // Héroes de Faerûn
  "✦ Agente de la Alianza de los Lores",
  "✦ Agente de los Arpistas",
  "✦ Aprendiz del Dragón Púrpura",
  "✦ Chispa del Fuego Mágico",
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
  "Atacante a la Carga",
  "Atleta",
  "Azote de Magos",
  "Centinela",
  "Chef",
  "Combatiente con Dos Armas",
  "Combatiente Montado",
  "Duelista Defensivo",
  "Entrenamiento con Armas Marciales",
  "Envenenador",
  "Experto en Ballestas",
  "Experto en Habilidades",
  "Influencia Feérica",
  "Influencia Sombría",
  "Lanzador en Combate",
  "Lanzador Preciso",
  "Lanzador Ritual",
  "Líder Inspirador",
  "Ligeramente Acorazado",
  "Maestro de Armas",
  "Maestro en Armaduras Medias",
  "Maestro en Armaduras Pesadas",
  "Maestro en Armas de Asta",
  "Maestro en Armas Pesadas",
  "Maestro en Escudos",
  "Mejora de Característica",
  "Mente Aguda",
  "Moderadamente Acorazado",
  "Muy Acorazado",
  "Observador",
  "Perforador",
  "Rebanador",
  "Resiliente",
  "Resistente",
  "Telepático",
  "Telequinético",
  "Tirador de Primera",
  "Triturador",
  "Veloz",
  "Versado en un Elemento",
  // Héroes de Faerûn
  "Colaboración de los Arpistas",
  "Comandante del Dragón Púrpura",
  "Conjurador de Frío",
  "Determinación Señorial",
  "Dracoseñalado",
  "Embaucador Feérico",
  "Justicia Callejera",
  "Magia de Genio",
  "Magia del Enclave",
  "Resistencia de la Orden",
  "Tácticas de los Zhentarim",
  "Tocado por los Mythales",
  "Versado en el Fuego Mágico",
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
  "Estilo: Combate con Armas a Dos Manos",
  "Estilo: Combate con Armas Arrojadizas",
  "Estilo: Combate con Dos Armas",
  "Estilo: Combate sin Armas",
  "Estilo: Defensa",
  "Estilo: Duelo",
  "Estilo: Intercepción",
  "Estilo: Lucha a Ciegas",
  "Estilo: Protección",
  "Estilo: Tiro con Arco",
  // Arcana Unleashed (trad. no oficial)
  "Estilo: Guerrero Arcano",
  // ══ Dones épicos (nivel 19+) ═════════════════════════
  // PHB 2024
  "★ Don de la Fortaleza",
  "★ Don de la Habilidad",
  "★ Don de la Pericia en Combate",
  "★ Don de la Recuperación",
  "★ Don de la Resistencia a Energías",
  "★ Don de la Velocidad",
  "★ Don de la Visión Verdadera",
  "★ Don del Ataque Imparable",
  "★ Don del Destino",
  "★ Don del Espíritu de la Noche",
  "★ Don del Recuerdo de Conjuros",
  "★ Don del Viaje Dimensional",
  // Héroes de Faerûn
  "★ Don de la Absorción de Almas",
  "★ Don de la Comunicación",
  "★ Don de la Furia de la Tormenta",
  "★ Don de la Resistencia Desesperada",
  "★ Don de la Salud Plena",
  "★ Don de las Formas Fluidas",
  "★ Don del Derramamiento de Sangre",
  "★ Don del Dominio de los Venenos",
  "★ Don del Favor de la Fortuna",
  "★ Don del Fulgor Exquisito",
  "★ Don del Jolgorio",
  "★ Don del Sol Brillante",
  "★ Don del Terror",
  // Arcana Unleashed (trad. no oficial)
  "★ Don del Poder Mágico Desbordante",
  "★ Don de la Maestría en una Escuela de Magia",
  "★ Don de la Mente de Hierro",
  // Eberron: Forja del Artificiero (trad. no oficial)
  "★ Don de Siberys",
];

// Beneficios (nombres oficiales de cada libro) y mejora de característica de cada dote
const DATOS_DOTE = {
  "✦ Afortunado": { desc: "Tienes tantos puntos de suerte como tu bonificador por competencia (se recuperan con un descanso largo). Gasta 1 para tener ventaja en una prueba con d20 tuya, o para imponer desventaja a una tirada de ataque contra ti.", asi: null },
  "✦ Alerta": { desc: "Sumas tu bonificador por competencia a la iniciativa. Justo después de tirarla, puedes intercambiar tu iniciativa con un aliado voluntario (ninguno de los dos incapacitado).", asi: null },
  "✦ Atacante Salvaje": { desc: "Una vez por turno, al acertar con un arma, tira dos veces los dados de daño del arma y usa el resultado que prefieras.", asi: null },
  "✦ Duro": { desc: "Tus PG máximos aumentan el doble de tu nivel de personaje al obtenerla, y +2 cada vez que subes de nivel.", asi: null },
  "✦ Fabricante": { desc: "Competencia con tres herramientas de artesano de la tabla de Fabricación rápida. 20 % de descuento al comprar objetos no mágicos. Tras un descanso largo, con las herramientas adecuadas, fabricas un objeto que dura hasta el siguiente descanso largo: albañil (polipasto), alfarero (jarro, lámpara), carpintero (antorcha, escalera), curtidor (bolsa, estuche), ebanista (bastón, garrote, garrote grande), herrero (abrojos, bolas de metal, cubo, garfio de escalada, olla de hierro), manitas (campana, pala, yesquero), tejedor (cesta, cuerda, red, tienda).", asi: null },
  "✦ Habilidoso": { desc: "Competencia en tres habilidades o herramientas, en cualquier combinación. Repetible.", asi: null },
  "✦ Iniciado en la Magia (Clérigo)": { desc: "Aprendes dos trucos y un conjuro de nivel 1 de clérigo (aptitud: Int, Sab o Car). El conjuro está siempre preparado; lo lanzas una vez gratis por descanso largo y también con espacios. Al subir de nivel puedes cambiar uno por otro de la misma lista y nivel. Repetible con otra lista.", asi: null },
  "✦ Iniciado en la Magia (Druida)": { desc: "Aprendes dos trucos y un conjuro de nivel 1 de druida (aptitud: Int, Sab o Car). El conjuro está siempre preparado; lo lanzas una vez gratis por descanso largo y también con espacios. Al subir de nivel puedes cambiar uno por otro de la misma lista y nivel. Repetible con otra lista.", asi: null },
  "✦ Iniciado en la Magia (Mago)": { desc: "Aprendes dos trucos y un conjuro de nivel 1 de mago (aptitud: Int, Sab o Car). El conjuro está siempre preparado; lo lanzas una vez gratis por descanso largo y también con espacios. Al subir de nivel puedes cambiar uno por otro de la misma lista y nivel. Repetible con otra lista.", asi: null },
  "✦ Matón de Taberna": { desc: "Tu ataque sin armas causa 1d4 + mod. Fue contundente y repites los 1 en sus dados de daño. Competencia con armas improvisadas. Una vez por turno, al acertar un ataque sin armas con la acción de Atacar, además de dañar puedes empujar al objetivo 1,5 m.", asi: null },
  "✦ Músico": { desc: "Competencia con tres instrumentos. Al terminar un descanso corto o largo, tocando un instrumento que domines, das inspiración heroica a tantos aliados que te oigan como tu bonificador por competencia.", asi: null },
  "✦ Sanador": { desc: "Con útiles de sanador, como acción de utilizar gastas un uso y tratas a una criatura a 1,5 m: gasta un dado de golpe, lo tiras y recupera el resultado + tu competencia. Repites los 1 en los dados de curación de conjuros y de este rasgo.", asi: null },
  "✦ Agente de la Alianza de los Lores": { desc: "Una vez por turno, al hacer un crítico, un aliado a 9 m que te vea u oiga y no tenga inspiración heroica la gana. Cuando un enemigo que ves daña a un aliado a 1,5 m de ti, tienes ventaja en tu siguiente ataque contra él antes del final de tu siguiente turno.", asi: null },
  "✦ Agente de los Arpistas": { desc: "Conoces la jerga de ladrones. Competencia con un instrumento. Al usar la acción de ayudar en un ataque, el enemigo distraído puede estar a 9 m (en vez de 1,5 m) si te ve u oye.", asi: null },
  "✦ Aprendiz del Dragón Púrpura": { desc: "Competencia en Interpretación, Perspicacia o Persuasión. Al tirar iniciativa (sin estar incapacitado), tantas criaturas que veas a 9 m como tu competencia ganan inspiración heroica; una vez por descanso largo.", asi: null },
  "✦ Chispa del Fuego Mágico": { desc: "Una vez por turno, el daño que recibas de un conjuro o efecto mágico se reduce 1d4 (no si estás incapacitado). Aprendes llama sagrada (Int, Sab o Car) y puedes lanzarla como acción adicional tantas veces como tu competencia por descanso largo.", asi: null },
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
  "Atacante a la Carga": { desc: "+1 Fue o Des. Al Correr, +3 m de velocidad. Una vez por turno, si te mueves 3 m en línea recta y aciertas cuerpo a cuerpo con la acción de Atacar: +1d8 al daño o empujas 3 m al objetivo (como mucho un tamaño mayor que tú).", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Atleta": { desc: "+1 Fue o Des. Velocidad trepando igual a tu velocidad. Levantarte de derribado cuesta 1,5 m. Saltos con carrerilla tras moverte solo 1,5 m.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Azote de Magos": { desc: "+1 Fue o Des. Quien se concentra y recibe tu daño tiene desventaja en la salvación de concentración. Una vez por descanso corto o largo, si fallas una salvación de Int, Sab o Car, la superas.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Centinela": { desc: "+1 Fue o Des. Ataque de oportunidad contra una criatura a 1,5 m que use Destrabarse o acierte a otro que no seas tú. Si aciertas un ataque de oportunidad, su velocidad pasa a 0 el resto del turno.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Chef": { desc: "+1 Con o Sab. Competencia con útiles de cocinero. En un descanso corto cocinas para 4 + competencia criaturas: quien gaste dados de golpe recupera +1d8. Con 1 hora o tras un descanso largo preparas tantos tentempiés como tu competencia (duran 8 h): comer uno (acción adicional) da PG temporales iguales a tu competencia.", asi: { elige: 1, opciones: ["con", "sab"] } },
  "Combatiente con Dos Armas": { desc: "+1 Fue o Des. Al atacar con un arma ligera en la acción de Atacar, puedes hacer un ataque extra como acción adicional con otra arma cuerpo a cuerpo que no sea a dos manos (aunque no sea ligera), sin sumar el modificador al daño salvo si es negativo. Desenvainas o envainas dos armas a la vez.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Combatiente Montado": { desc: "+1 Fue, Des o Sab. Montado, ventaja contra criaturas no montadas a 1,5 m de tu montura y al menos un tamaño menores que ella. Tu montura usa evasión en salvaciones de Destreza (ninguno incapacitado). Puedes hacer que un ataque que acierta a tu montura te acierte a ti.", asi: { elige: 1, opciones: ["fue", "des", "sab"] } },
  "Duelista Defensivo": { desc: "+1 Des. Empuñando un arma sutil, reacción cuando te acierta un ataque cuerpo a cuerpo: +competencia a la CA contra ataques cuerpo a cuerpo hasta el inicio de tu siguiente turno (puede hacer fallar ese ataque).", asi: { des: 1 } },
  "Entrenamiento con Armas Marciales": { desc: "+1 Fue o Des. Competencia con armas marciales.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Envenenador": { desc: "+1 Des o Int. Tu daño de veneno ignora la resistencia. Competencia con útiles de envenenador: con 1 hora y 50 po creas tantas dosis como tu competencia. Aplicarla a un arma o munición es una acción adicional; dura 1 minuto o hasta dañar: salvación de Con (CD 8 + mod. de la característica aumentada + competencia) o 2d8 de veneno y envenenado hasta el final de tu siguiente turno.", asi: { elige: 1, opciones: ["des", "int"] } },
  "Experto en Ballestas": { desc: "+1 Des. Ignoras la propiedad de recarga de las ballestas y puedes cargarlas sin mano libre. No tienes desventaja por disparar con un enemigo a 1,5 m. En el ataque extra de la propiedad ligera con una ballesta ligera, sumas el modificador al daño.", asi: { des: 1 } },
  "Experto en Habilidades": { desc: "+1 a una característica. Competencia en una habilidad y pericia en otra en la que ya seas competente.", asi: { elige: 1 } },
  "Influencia Feérica": { desc: "+1 Int, Sab o Car. Siempre tienes preparados paso brumoso y un conjuro de nivel 1 de adivinación o encantamiento; cada uno se lanza una vez gratis por descanso largo, o con espacios. Aptitud: la característica aumentada.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Influencia Sombría": { desc: "+1 Int, Sab o Car. Siempre tienes preparados invisibilidad y un conjuro de nivel 1 de ilusionismo o nigromancia; cada uno se lanza una vez gratis por descanso largo, o con espacios. Aptitud: la característica aumentada.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Lanzador en Combate": { desc: "+1 Int, Sab o Car. Ventaja en las salvaciones de Con para mantener la concentración. Cuando una criatura provoca un ataque de oportunidad al salir de tu alcance, puedes lanzarle un conjuro de una acción (solo a ella) en su lugar. Haces los componentes somáticos con armas o escudo en las manos.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Lanzador Preciso": { desc: "+1 Int, Sab o Car. Tus ataques de conjuro ignoran la cobertura media y tres cuartos y no sufren desventaja con un enemigo a 1,5 m. Los conjuros con ataque y alcance de 3 m o más ganan +18 m de alcance.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Lanzador Ritual": { desc: "+1 Int, Sab o Car. Siempre tienes preparados tantos conjuros rituales de nivel 1 como tu competencia (uno más cada vez que aumenta). Una vez por descanso largo lanzas un ritual preparado en su tiempo normal y sin gastar espacio.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Líder Inspirador": { desc: "+1 Sab o Car. Tras un descanso corto o largo, con un discurso, canción o baile, hasta seis aliados a 9 m (tú incluido) ganan PG temporales iguales a tu nivel + el mod. de la característica aumentada.", asi: { elige: 1, opciones: ["sab", "car"] } },
  "Ligeramente Acorazado": { desc: "+1 Fue o Des. Entrenamiento con armadura ligera y escudos.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Maestro de Armas": { desc: "+1 Fue o Des. Usas la propiedad de maestría de un tipo de arma sencilla o marcial con la que seas competente (cambiable tras un descanso largo).", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Maestro en Armaduras Medias": { desc: "+1 Fue o Des. Con armadura media sumas hasta +3 de Destreza a la CA (en vez de +2) si tienes Des 16 o más.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Maestro en Armaduras Pesadas": { desc: "+1 Con o Fue. Con armadura pesada, cuando te acierta un ataque reduces el daño contundente, cortante y perforante en tu bonificador por competencia.", asi: { elige: 1, opciones: ["con", "fue"] } },
  "Maestro en Armas de Asta": { desc: "+1 Fue o Des. Tras la acción de Atacar con bastón, lanza o arma pesada con gran alcance, acción adicional: golpe con el otro extremo (1d4 contundente). Con esas armas, reacción para atacar cuerpo a cuerpo a una criatura que entra en tu alcance.", asi: { elige: 1, opciones: ["des", "fue"] } },
  "Maestro en Armas Pesadas": { desc: "+1 Fue. Al acertar con un arma pesada en la acción de Atacar, +daño igual a tu competencia. Tras un crítico o dejar a 0 PG a una criatura con un arma cuerpo a cuerpo, atacas con esa arma como acción adicional.", asi: { fue: 1 } },
  "Maestro en Escudos": { desc: "+1 Fue. Una vez por turno, al acertar cuerpo a cuerpo con la acción de Atacar a una criatura a 1,5 m, golpe de escudo: salvación de Fue (CD 8 + mod. Fue + competencia) o la empujas 1,5 m o la derribas. Con escudo, reacción en salvaciones de Destreza de mitad de daño: si la superas, no recibes daño.", asi: { fue: 1 } },
  "Mejora de Característica": { desc: "+2 a una característica o +1 a dos (máximo 20). Repetible.", asi: { elige: 2 } },
  "Mente Aguda": { desc: "+1 Int. Competencia (o pericia si ya la tenías) en Conocimiento arcano, Historia, Investigación, Naturaleza o Religión. Usas la acción de estudiar como acción adicional.", asi: { int: 1 } },
  "Moderadamente Acorazado": { desc: "+1 Fue o Des. Entrenamiento con armadura media.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Muy Acorazado": { desc: "+1 Con o Fue. Entrenamiento con armadura pesada.", asi: { elige: 1, opciones: ["con", "fue"] } },
  "Observador": { desc: "+1 Int o Sab. Competencia (o pericia si ya la tenías) en Investigación, Percepción o Perspicacia. Usas la acción de buscar como acción adicional.", asi: { elige: 1, opciones: ["int", "sab"] } },
  "Perforador": { desc: "+1 Fue o Des. Una vez por turno, al acertar con daño perforante, repites un dado de daño (usas el nuevo). En un crítico perforante, tiras un dado de daño adicional.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Rebanador": { desc: "+1 Fue o Des. Una vez por turno, al acertar con daño cortante, reduces 3 m la velocidad del objetivo hasta el inicio de tu siguiente turno. En un crítico cortante, el objetivo tiene desventaja en sus ataques hasta el inicio de tu siguiente turno.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Resiliente": { desc: "+1 a una característica en cuya salvación no seas competente, y ganas competencia en esa salvación.", asi: { elige: 1 } },
  "Resistente": { desc: "+1 Con. Ventaja en las tiradas de salvación contra muerte. Acción adicional: gastas un dado de golpe y recuperas lo que saques.", asi: { con: 1 } },
  "Telepático": { desc: "+1 Int, Sab o Car. Hablas telepáticamente a una criatura que veas a 18 m (solo te entiende si conoce tu idioma; no puede responder). Siempre tienes preparado detectar pensamientos: una vez gratis y sin componentes por descanso largo, o con espacios.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Telequinético": { desc: "+1 Int, Sab o Car. Aprendes mano de mago: sin componentes V ni S, puede ser invisible y su alcance aumenta 9 m. Acción adicional: una criatura que veas a 9 m hace salvación de Fue (CD 8 + mod. aumentado + competencia) o la mueves 1,5 m hacia ti o lejos de ti.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Tirador de Primera": { desc: "+1 Des. Tus ataques con armas a distancia ignoran la cobertura media y tres cuartos, no sufren desventaja con un enemigo a 1,5 m ni por atacar a alcance largo.", asi: { des: 1 } },
  "Triturador": { desc: "+1 Fue o Con. Una vez por turno, al acertar con daño contundente, mueves 1,5 m al objetivo (como mucho un tamaño mayor que tú) a un espacio libre. En un crítico contundente, los ataques contra el objetivo tienen ventaja hasta el inicio de tu siguiente turno.", asi: { elige: 1, opciones: ["fue", "con"] } },
  "Veloz": { desc: "+1 Des o Con. +3 m de velocidad. Si usas Correr, el terreno difícil no te cuesta movimiento extra ese turno. Los ataques de oportunidad contra ti tienen desventaja.", asi: { elige: 1, opciones: ["des", "con"] } },
  "Versado en un Elemento": { desc: "+1 Int, Sab o Car. Elige ácido, frío, fuego, relámpago o trueno: tus conjuros ignoran la resistencia a ese daño y tratas los 1 en sus dados de daño como 2. Repetible con otro tipo.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Colaboración de los Arpistas": { desc: "Requiere Agente de los Arpistas. +1 Des o Car. Cuando usas ayudar en un ataque contra un enemigo, este tiene además desventaja en su primera salvación antes de tu siguiente turno. Si superas una salvación para terminar asustado o paralizado, ese estado termina también para un aliado que veas a 9 m.", asi: { elige: 1, opciones: ["des", "car"] } },
  "Comandante del Dragón Púrpura": { desc: "Requiere Aprendiz del Dragón Púrpura o competencia con armas marciales. +1 Fue o Des. Acción adicional: un aliado que veas a 9 m gana 2d6 + mod. aumentado PG temporales (usos: competencia por descanso largo). Ventaja en tus ataques mientras estés maltrecho.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Conjurador de Frío": { desc: "+1 Int, Sab o Car. Aprendes rayo de escarcha (u otro truco de mago si ya lo tenías). Una vez por turno, al dañar con frío con un ataque, el objetivo resta 1d4 a su siguiente salvación antes del final de tu siguiente turno.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Determinación Señorial": { desc: "Requiere Agente de la Alianza de los Lores. +1 Fue o Car. Una vez por descanso largo, acción adicional: hasta tres criaturas a 18 m que te vean pueden levantarse con su reacción y, durante 1 minuto, no pueden ser poseídas, asustadas ni hechizadas (ventaja en nuevas salvaciones si ya lo están).", asi: { elige: 1, opciones: ["fue", "car"] } },
  "Dracoseñalado": { desc: "Requiere Iniciado del Culto del Dragón. +1 Con o Car. Resistencia a ácido, frío, fuego, relámpago o veneno (a elegir). Si dañas a una criatura con la acción de Atacar o de magia, puedes usar Terror del dragón como acción adicional ese turno.", asi: { elige: 1, opciones: ["con", "car"] } },
  "Embaucador Feérico": { desc: "+1 Des o Car. Tras Destrabarse, el terreno difícil no te cuesta movimiento extra ese turno. Al acertar un ataque: salvación de Sab (CD 8 + mod. aumentado + competencia) o desventaja en sus salvaciones hasta el final de tu siguiente turno; usos: competencia por descanso largo.", asi: { elige: 1, opciones: ["des", "car"] } },
  "Justicia Callejera": { desc: "+1 Fue o Des. Tus aliados tienen ventaja al atacar a quien agarras. Al atar con cadena, cuerda o esposas, sumas tu competencia a la CD para escapar o romperlas. La actitud hostil no te da desventaja en Intimidación.", asi: { elige: 1, opciones: ["fue", "des"] } },
  "Magia de Genio": { desc: "+1 Int, Sab o Car. Una vez por descanso largo, acción de magia: lanzas un conjuro de hechicero de nivel 1 de una acción (como de nivel 2 desde el nivel 11 y de nivel 3 desde el 17).", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Magia del Enclave": { desc: "Requiere Principiante del Enclave Esmeralda. +1 Int, Sab o Car. Ventaja en las pruebas para influir en bestias. Siempre tienes preparado sentidos de la bestia: una vez gratis por descanso largo y sin concentración, o con espacios.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Resistencia de la Orden": { desc: "Requiere Novato del Guantelete. +1 Fue, Sab o Car. Levantarte de derribado cuesta 1,5 m. A 1,5 m de un aliado no incapacitado, ambos tenéis ventaja en salvaciones de Fuerza.", asi: { elige: 1, opciones: ["fue", "sab", "car"] } },
  "Tácticas de los Zhentarim": { desc: "Requiere Rufián de los Zhentarim. +1 Des o Car. Justo después de que una criatura a 1,5 m te acierte cuerpo a cuerpo, le haces un ataque de oportunidad. Tras un descanso largo, ganas pericia en una habilidad competente hasta el siguiente.", asi: { elige: 1, opciones: ["des", "car"] } },
  "Tocado por los Mythales": { desc: "+1 Int, Sab o Car. Reacción cuando te acierta un ataque de conjuro o fallas una salvación contra un conjuro: tiras 1d20 en la tabla Magia de los mythales (CD 8 + mod. aumentado + competencia). 1-2: tú y las criaturas a 4,5 m, salvación de Des o 1d8 × nivel del conjuro de fuerza (mitad si supera); 3-7: vínculo telepático 1 h con el lanzador; 8-10: invertir la gravedad centrado en ti 1 minuto; 11-13: tú y el lanzador, salvación de Con o aturdidos hasta el final de vuestro siguiente turno; 14-17: +2 CA 1 minuto (puede hacer fallar el ataque); 18-19: objetos inflamables no llevados a 3 m del lanzador arden (1d4 de fuego); 20: el conjuro se disipa sin efecto y no se gasta el espacio. Usos: competencia por descanso largo.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Versado en el Fuego Mágico": { desc: "Requiere Chispa del Fuego Mágico o Magia del pacto. +1 Int, Sab o Car. Una vez por turno, al causar daño radiante con un conjuro, gastas hasta dos dados de golpe y sumas lo que saques. Tu daño radiante ignora la resistencia.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Abjuración": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 escudo; 2 restablecimiento menor; 3 protección contra energía; 4 destierro; 5 curar heridas en masa. Al lanzar con espacio un conjuro de abjuración, tú o una criatura que veas a 9 m ganáis PG temporales iguales al doble del nivel del espacio.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Conjuración": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 enmarañar; 2 paso brumoso; 3 conjurar animales; 4 puerta dimensional; 5 conjurar elemental. Mientras te concentres en un conjuro de conjuración, sumas el mod. de la característica aumentada a las salvaciones de Con para mantener la concentración.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Adivinación": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 detectar el bien y el mal; 2 clavo mental; 3 clarividencia; 4 adivinación; 5 escudriñar. Reacción cuando una criatura que ves a 18 m hace una prueba con d20: le das ventaja o desventaja. Una vez por descanso largo; se recupera al lanzar con espacio un conjuro de adivinación.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Encantamiento": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 susurros discordantes; 2 embelesar; 3 inmovilizar persona; 4 dominar bestia; 5 alterar los recuerdos. Al lanzar con espacio un conjuro de encantamiento, puedes hacerlo sin componentes (salvo materiales con coste o que se consuman).", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Evocación": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 orbe cromático; 2 hacer añicos; 3 bola de fuego; 4 esfera vitriólica; 5 muro de fuerza. Una vez por turno, al dañar con un conjuro de evocación, gastas hasta dos dados de golpe y sumas lo que saques a una tirada de daño.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Ilusionismo": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 imagen silenciosa; 2 fuerza fantasmal; 3 imagen mayor; 4 terreno alucinatorio; 5 apariencia. Al lanzar con espacio un conjuro de ilusionismo, puedes hacerlo sin componentes (salvo materiales con coste o que se consuman). Las criaturas tienen desventaja en Investigación para descubrir tus ilusiones.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Nigromancia": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 infligir heridas; 2 rayo debilitador; 3 toque vampírico; 4 marchitar; 5 alzar a los muertos. Al lanzar con espacio un conjuro de nigromancia, gastas hasta dos dados de golpe y recuperas lo que saques + el nivel del espacio.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Adepto en Transmutación": { desc: "[Trad. no oficial] +1 Int, Sab o Car. Requiere Lanzamiento de conjuros o Magia del pacto. Cuando tienes espacios de un nivel, siempre tienes preparados los conjuros de ese nivel y los inferiores de esta lista: 1 salto; 2 trepar cual arácnido; 3 ralentizar; 4 polimorfar; 5 animar objetos. En tu turno, al lanzar con espacio un conjuro de transmutación, tu velocidad aumenta 1,5 m × nivel del espacio hasta el final del turno.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "Conocedor de la Magia": { desc: "[Trad. no oficial] Requiere Iniciado en la Magia. +1 Int, Sab o Car. Siempre tienes preparados un conjuro de nivel 1 y otro de nivel 2 de la lista de tu Iniciado en la Magia: cada uno una vez gratis por descanso largo, o con espacios. Al subir de nivel puedes cambiar uno.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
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
  "Estilo: Combate con Armas a Dos Manos": { desc: "Con un arma cuerpo a cuerpo a dos manos o versátil empuñada con ambas manos, tratas los 1 y 2 de los dados de daño como 3.", asi: null },
  "Estilo: Combate con Armas Arrojadizas": { desc: "+2 al daño al acertar un ataque a distancia con un arma arrojadiza.", asi: null },
  "Estilo: Combate con Dos Armas": { desc: "En el ataque extra de la propiedad ligera, sumas tu modificador de característica al daño.", asi: null },
  "Estilo: Combate sin Armas": { desc: "Tu ataque sin armas causa 1d6 + mod. Fue contundente (1d8 si no empuñas armas ni escudo). Al inicio de cada turno tuyo, 1d4 contundente a una criatura que tengas agarrada.", asi: null },
  "Estilo: Defensa": { desc: "+1 a la CA mientras lleves armadura ligera, media o pesada.", asi: null },
  "Estilo: Duelo": { desc: "+2 al daño con un arma cuerpo a cuerpo empuñada en una mano sin otra arma en la otra.", asi: null },
  "Estilo: Intercepción": { desc: "Con escudo o arma sencilla o marcial, reacción cuando una criatura que ves acierta a otra a 1,5 m de ti: reduces ese daño 1d10 + tu competencia.", asi: null },
  "Estilo: Lucha a Ciegas": { desc: "Visión ciega 3 m.", asi: null },
  "Estilo: Protección": { desc: "Con escudo, reacción cuando una criatura que ves ataca a otro objetivo a 1,5 m de ti: ese ataque y los demás contra el objetivo tienen desventaja hasta el inicio de tu siguiente turno, mientras sigas a 1,5 m.", asi: null },
  "Estilo: Tiro con Arco": { desc: "+2 a las tiradas de ataque con armas a distancia.", asi: null },
  "Estilo: Guerrero Arcano": { desc: "[Trad. no oficial] Aprendes dos trucos de mago (Int, Sab o Car); al subir de nivel puedes cambiar uno.", asi: null },
  "★ Don de la Fortaleza": { desc: "+1 a una característica (máx. 30). +40 PG máximos. Una vez por turno, al recuperar PG, recuperas además tu mod. Con.", asi: { elige: 1 } },
  "★ Don de la Habilidad": { desc: "+1 a una característica (máx. 30). Competencia en todas las habilidades y pericia en una.", asi: { elige: 1 } },
  "★ Don de la Pericia en Combate": { desc: "+1 a una característica (máx. 30). Si fallas una tirada de ataque, puedes convertirla en acierto (una vez por turno).", asi: { elige: 1 } },
  "★ Don de la Recuperación": { desc: "+1 a una característica (máx. 30). Una vez por descanso largo, al ir a caer a 0 PG te quedas a 1 y recuperas la mitad de tus PG máximos. Reserva de 10d10 (se recupera con un descanso largo): acción adicional, gastas los dados que quieras y recuperas lo que saques.", asi: { elige: 1 } },
  "★ Don de la Resistencia a Energías": { desc: "+1 a una característica (máx. 30). Resistencia a dos tipos entre ácido, frío, fuego, necrótico, psíquico, radiante, relámpago, trueno o veneno (cambiables tras un descanso largo). Reacción al recibir daño de uno de ellos: una criatura que veas a 18 m sin cobertura completa hace salvación de Des (CD 8 + mod. Con + competencia) o recibe 2d12 + mod. Con de ese tipo.", asi: { elige: 1 } },
  "★ Don de la Velocidad": { desc: "+1 a una característica (máx. 30). +9 m de velocidad. Acción adicional: Destrabarse, que además termina el estado de agarrado.", asi: { elige: 1 } },
  "★ Don de la Visión Verdadera": { desc: "+1 a una característica (máx. 30). Visión verdadera 18 m.", asi: { elige: 1 } },
  "★ Don del Ataque Imparable": { desc: "+1 Fue o Des (máx. 30). Tu daño contundente, cortante y perforante ignora la resistencia. Con un 20 natural en un ataque, daño extra igual a la puntuación aumentada (del mismo tipo).", asi: { elige: 1, opciones: ["fue", "des"] } },
  "★ Don del Destino": { desc: "+1 a una característica (máx. 30). Cuando tú u otra criatura a 18 m superáis o falláis una prueba con d20, tiras 2d4 y lo sumas o restas. Se recupera al tirar iniciativa o con un descanso corto o largo.", asi: { elige: 1 } },
  "★ Don del Espíritu de la Noche": { desc: "+1 a una característica (máx. 30). En luz tenue u oscuridad: acción adicional para volverte invisible (termina al usar acción, acción adicional o reacción) y resistencia a todo daño salvo psíquico y radiante.", asi: { elige: 1 } },
  "★ Don del Recuerdo de Conjuros": { desc: "+1 Int, Sab o Car (máx. 30). Al lanzar con un espacio de nivel 1-4, tira 1d4: si sale el nivel del espacio, no lo gastas.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don del Viaje Dimensional": { desc: "+1 a una característica (máx. 30). Justo después de usar la acción de Atacar o de magia, te teletransportas hasta 9 m a un espacio libre que veas.", asi: { elige: 1 } },
  "★ Don de la Absorción de Almas": { desc: "+1 a una característica (máx. 30). Resistencia al frío y necrótico. Reacción cuando un enemigo a 36 m cae a 0 PG: recuperas 50 PG (una vez por descanso corto o largo).", asi: { elige: 1 } },
  "★ Don de la Comunicación": { desc: "+1 Int, Sab o Car (máx. 30). Sin desventaja al influir en criaturas hostiles. Entiendes el significado literal de cualquier idioma hablado, escrito o signado. Telepatía 36 m.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don de la Furia de la Tormenta": { desc: "+1 Int, Sab o Car (máx. 30). Resistencia a relámpago y trueno (inmunidad mientras estés maltrecho). Desventaja en las salvaciones contra tus conjuros de relámpago o trueno.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don de la Resistencia Desesperada": { desc: "+1 Fue o Con (máx. 30). Mientras estés maltrecho, resistencia a todo daño salvo fuerza.", asi: { elige: 1, opciones: ["fue", "con"] } },
  "★ Don de la Salud Plena": { desc: "+1 a una característica (máx. 30). Ganas +5 en cada obtención de PG temporales. Al gastar dados de golpe, puedes usar el máximo de cada dado.", asi: { elige: 1 } },
  "★ Don de las Formas Fluidas": { desc: "+1 Int, Sab o Car (máx. 30). Una vez por descanso largo, acción de magia: adoptas la forma de una bestia, humanoide o monstruosidad de VD 10 o menos durante 1 hora, con PG temporales iguales a los PG de la forma + 20 (termina si se agotan o con otra acción de magia). Usas su perfil pero conservas tipo, Int, Sab, Car, PG, dados de golpe, competencias, comunicación y lanzamiento de conjuros.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don del Derramamiento de Sangre": { desc: "+1 a una característica (máx. 30). Cuando un enemigo que ves cae a 0 PG, ventaja en tu siguiente ataque antes del final de tu siguiente turno. Una vez por turno, estando maltrecho, +competencia al daño de un ataque.", asi: { elige: 1 } },
  "★ Don del Dominio de los Venenos": { desc: "+1 a una característica (máx. 30). Inmunidad al daño de veneno y a envenenado. Una vez por turno, puedes usar el máximo de los dados de daño de veneno que causes.", asi: { elige: 1 } },
  "★ Don del Favor de la Fortuna": { desc: "+1 a una característica (máx. 30). Si fallas una salvación, la repites (una vez hasta el inicio de tu siguiente turno).", asi: { elige: 1 } },
  "★ Don del Fulgor Exquisito": { desc: "+1 a una característica (máx. 30). Quien dejes a 0 PG no puede convertirse en muerto viviente. Una vez por descanso largo, usas el máximo de los dados en una tirada de daño radiante.", asi: { elige: 1 } },
  "★ Don del Jolgorio": { desc: "+1 Int, Sab o Car (máx. 30). Siempre tienes preparado baile irresistible de Otto: una vez gratis por descanso largo, o con espacios; sin componentes y el daño no rompe tu concentración. Las criaturas hechizadas por él no pueden lanzar conjuros con componente verbal.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don del Sol Brillante": { desc: "+1 Con, Sab o Car (máx. 30). Acción adicional: emanación de 9 m de luz brillante que es luz solar y disipa la oscuridad de conjuros que solape; dura hasta que la termines, mueras o quedes incapacitado. Mientras dure, al inicio de cada turno tuyo, tú y los aliados que veas en ella ganáis 10 PG temporales.", asi: { elige: 1, opciones: ["con", "sab", "car"] } },
  "★ Don del Terror": { desc: "+1 Car (máx. 30). Inmunidad a asustado. Competencia y pericia en Intimidación. Reacción cuando una criatura asustada que ves a 18 m sin cobertura completa empieza su turno: salvación de Sab (CD 8 + mod. Car + competencia) o dedica el turno a huir de ti; una vez por descanso corto o largo.", asi: { car: 1 } },
  "★ Don del Poder Mágico Desbordante": { desc: "[Trad. no oficial] +1 Int, Sab o Car (máx. 30). Al lanzar con espacio un conjuro de daño, tratas los 1 y 2 de sus dados de daño como 3 y las criaturas dañadas quedan derribadas. Se recupera al tirar iniciativa o con un descanso corto o largo.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don de la Maestría en una Escuela de Magia": { desc: "[Trad. no oficial] +1 Int, Sab o Car (máx. 30). Eliges una escuela: siempre tienes preparado un conjuro de nivel 1 de ella de tu lista de clase, que lanzas sin espacio ni componentes, y otro de nivel 7 o inferior que lanzas gratis una vez por descanso largo (ambos también con espacios). Repetible con otra escuela.", asi: { elige: 1, opciones: ["int", "sab", "car"] } },
  "★ Don de la Mente de Hierro": { desc: "[Trad. no oficial] +1 a una característica (máx. 30). Solo pierdes la concentración si lanzas otro conjuro o activas otro efecto de concentración, quedas petrificado o inconsciente, o mueres.", asi: { elige: 1 } },
  "★ Don de Siberys": { desc: "[Trad. no oficial] Requiere campaña de Eberron. +1 a una característica (máx. 30). Siempre tienes preparado un conjuro de hechicero de nivel 8 o inferior, o uno de la tabla de marcas de Siberys (aspectos animales, controlar el clima, semiplano, festín de héroes, laberinto, mente en blanco, desplazamiento entre planos, proyectar imagen, regenerar, símbolo, teletransporte, visión veraz): una vez gratis y sin componentes por descanso corto o largo, o con espacios (Int, Sab o Car).", asi: { elige: 1 } },
};

// Datos mecánicos de los trasfondos (reglas de 2024)
// asi: sugerencia (+2/+1) | elegibles: las tres características del trasfondo | habilidades: IDs | dote: dote de origen
const DATOS_TRASFONDO = {
  // PHB 2024
  "Acólito": { asi: { sab: 2, int: 1 }, elegibles: ["sab", "int", "car"], habilidades: ["perspicacia", "religion"], herramienta: "Suministros de calígrafo", dote: "✦ Iniciado en la Magia (Clérigo)" },
  "Animador": { asi: { car: 2, des: 1 }, elegibles: ["car", "des", "fue"], habilidades: ["acrobacia", "actuacion"], herramienta: "Instrumento musical (elige uno)", dote: "✦ Músico" },
  "Artesano": { asi: { int: 2, des: 1 }, elegibles: ["int", "des", "fue"], habilidades: ["investigacion", "persuasion"], herramienta: "Herramientas de artesano (elige un tipo)", dote: "✦ Fabricante" },
  "Campesino": { asi: { con: 2, sab: 1 }, elegibles: ["con", "sab", "fue"], habilidades: ["naturaleza", "trato_animales"], herramienta: "Herramientas de carpintero", dote: "✦ Duro" },
  "Charlatán": { asi: { car: 2, des: 1 }, elegibles: ["car", "des", "con"], habilidades: ["engano", "juego_manos"], herramienta: "Útiles para falsificar", dote: "✦ Habilidoso" },
  "Comerciante": { asi: { car: 2, int: 1 }, elegibles: ["car", "int", "con"], habilidades: ["persuasion", "trato_animales"], herramienta: "Herramientas de navegante", dote: "✦ Afortunado" },
  "Criminal": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "con"], habilidades: ["juego_manos", "sigilo"], herramienta: "Herramientas de ladrón", dote: "✦ Alerta" },
  "Ermitaño": { asi: { sab: 2, con: 1 }, elegibles: ["sab", "con", "car"], habilidades: ["medicina", "religion"], herramienta: "Útiles de herborista", dote: "✦ Sanador" },
  "Erudito": { asi: { int: 2, sab: 1 }, elegibles: ["int", "sab", "con"], habilidades: ["arcanos", "historia"], herramienta: "Suministros de calígrafo", dote: "✦ Iniciado en la Magia (Mago)" },
  "Escriba": { asi: { int: 2, sab: 1 }, elegibles: ["int", "sab", "des"], habilidades: ["investigacion", "percepcion"], herramienta: "Suministros de calígrafo", dote: "✦ Habilidoso" },
  "Guardia": { asi: { fue: 2, int: 1 }, elegibles: ["fue", "int", "sab"], habilidades: ["atletismo", "percepcion"], herramienta: "Juego (elige un tipo)", dote: "✦ Alerta" },
  "Guía": { asi: { sab: 2, des: 1 }, elegibles: ["sab", "des", "con"], habilidades: ["sigilo", "supervivencia"], herramienta: "Herramientas de cartógrafo", dote: "✦ Iniciado en la Magia (Druida)" },
  "Marinero": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "sab"], habilidades: ["acrobacia", "percepcion"], herramienta: "Herramientas de navegante", dote: "✦ Matón de Taberna" },
  "Noble": { asi: { car: 2, int: 1 }, elegibles: ["car", "int", "fue"], habilidades: ["historia", "persuasion"], herramienta: "Juego (elige un tipo)", dote: "✦ Habilidoso" },
  "Soldado": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "des"], habilidades: ["atletismo", "intimidacion"], herramienta: "Juego (elige un tipo)", dote: "✦ Atacante Salvaje" },
  "Vagabundo": { asi: { des: 2, sab: 1 }, elegibles: ["des", "sab", "car"], habilidades: ["perspicacia", "sigilo"], herramienta: "Herramientas de ladrón", dote: "✦ Afortunado" },
  // Héroes de Faerûn
  "Arpista": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "car"], habilidades: ["actuacion", "juego_manos"], herramienta: "Útiles para disfrazarse", dote: "✦ Agente de los Arpistas" },
  "Caballero del Guantelete": { asi: { fue: 2, int: 1 }, elegibles: ["fue", "int", "sab"], habilidades: ["atletismo", "medicina"], herramienta: "Herramientas de herrero", dote: "✦ Novato del Guantelete" },
  "Cuidador del Enclave Esmeralda": { asi: { con: 2, int: 1 }, elegibles: ["con", "int", "sab"], habilidades: ["naturaleza", "supervivencia"], herramienta: "Útiles de herborista", dote: "✦ Principiante del Enclave Esmeralda" },
  "Errante Rashemí": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "car"], habilidades: ["intimidacion", "percepcion"], herramienta: "Herramientas de cartógrafo", dote: "✦ Duro" },
  "Escudero del Dragón Púrpura": { asi: { fue: 2, sab: 1 }, elegibles: ["fue", "sab", "car"], habilidades: ["perspicacia", "trato_animales"], herramienta: "Herramientas de navegante", dote: "✦ Aprendiz del Dragón Púrpura" },
  "Expulsado de los Amos de las Sombras": { asi: { des: 2, int: 1 }, elegibles: ["des", "int", "car"], habilidades: ["acrobacia", "sigilo"], herramienta: "Herramientas de ladrón", dote: "✦ Atacante Salvaje" },
  "Filibustero Chondathano": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "sab"], habilidades: ["atletismo", "juego_manos"], herramienta: "Herramientas de tejedor", dote: "✦ Habilidoso" },
  "Guardián de los Mythales": { asi: { int: 2, sab: 1 }, elegibles: ["int", "sab", "car"], habilidades: ["arcanos", "historia"], herramienta: "Herramientas de joyero", dote: "✦ Fabricante" },
  "Iniciado en el Fuego Mágico": { asi: { con: 2, int: 1 }, elegibles: ["con", "int", "car"], habilidades: ["arcanos", "percepcion"], herramienta: "Juego (elige un tipo)", dote: "✦ Chispa del Fuego Mágico" },
  "Ladrón de Tumbas Mulhorandín": { asi: { des: 2, con: 1 }, elegibles: ["des", "con", "int"], habilidades: ["investigacion", "religion"], herramienta: "Herramientas de albañil", dote: "✦ Afortunado" },
  "Mercenario de los Zhentarim": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "car"], habilidades: ["intimidacion", "percepcion"], herramienta: "Útiles para falsificar", dote: "✦ Rufián de los Zhentarim" },
  "Mercenario del Puño Ardiente": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "car"], habilidades: ["intimidacion", "percepcion"], herramienta: "Herramientas de herrero", dote: "✦ Duro" },
  "Morador de Tierras sin Magia": { asi: { fue: 2, con: 1 }, elegibles: ["fue", "con", "sab"], habilidades: ["medicina", "supervivencia"], herramienta: "Herramientas de curtidor", dote: "✦ Sanador" },
  "Peregrino de los Manantiales Lunares": { asi: { con: 2, sab: 1 }, elegibles: ["con", "sab", "car"], habilidades: ["naturaleza", "actuacion"], herramienta: "Suministros de pintor", dote: "✦ Iniciado en la Magia (Druida)" },
  "Pescador en Hielo": { asi: { fue: 2, des: 1 }, elegibles: ["fue", "des", "con"], habilidades: ["atletismo", "trato_animales"], herramienta: "Herramientas de ebanista", dote: "✦ Alerta" },
  "Sectario del Dragón": { asi: { des: 2, con: 1 }, elegibles: ["des", "con", "int"], habilidades: ["engano", "sigilo"], herramienta: "Suministros de calígrafo", dote: "✦ Iniciado del Culto del Dragón" },
  "Tocado por un Genio": { asi: { des: 2, sab: 1 }, elegibles: ["des", "sab", "car"], habilidades: ["percepcion", "persuasion"], herramienta: "Herramientas de soplador de vidrio", dote: "✦ Iniciado en la Magia (Mago)" },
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
};

// Nombres antiguos → terminología oficial PHB 2024 ES (para personajes exportados antes del cambio)
const RENOMBRES = {
  "Oleadas de Agotamiento": "Oleadas de Cansancio",
  "✦ Artesano": "✦ Fabricante",
  "✦ Iniciado en Magia: Clérigo": "✦ Iniciado en la Magia (Clérigo)",
  "✦ Iniciado en Magia: Druida": "✦ Iniciado en la Magia (Druida)",
  "✦ Iniciado en Magia: Mago": "✦ Iniciado en la Magia (Mago)",
  "✦ Pendenciero de Taberna": "✦ Matón de Taberna",
  "✦ Robusto": "✦ Duro",
  "Adepto Elemental": "Versado en un Elemento",
  "Aplastador": "Triturador",
  "Cargador": "Atacante a la Carga",
  "Cortador": "Rebanador",
  "Experto con Ballesta": "Experto en Ballestas",
  "Gran Maestro de Armas": "Maestro en Armas Pesadas",
  "Hechicero en Combate": "Lanzador en Combate",
  "Iniciado Ritual": "Lanzador Ritual",
  "Inspirador": "Líder Inspirador",
  "Luchador con Dos Armas": "Combatiente con Dos Armas",
  "Maestro de Armadura Pesada": "Maestro en Armaduras Pesadas",
  "Maestro de Armas de Asta": "Maestro en Armas de Asta",
  "Maestro del Escudo": "Maestro en Escudos",
  "Merodeador": "Acechador",
  "Sniper de Conjuros": "Lanzador Preciso",
  "Tirador Certero": "Tirador de Primera",
  "Tocado por el Feérico": "Influencia Feérica",
  "Tocado por las Sombras": "Influencia Sombría",
  "Velocista": "Veloz",
  "Estilo: Arquería": "Estilo: Tiro con Arco",
  "Estilo: Combate a Ciegas": "Estilo: Lucha a Ciegas",
  "Estilo: Lucha con Armas Grandes": "Estilo: Combate con Armas a Dos Manos",
  "Estilo: Armas Arrojadizas": "Estilo: Combate con Armas Arrojadizas",
  "Estilo: Lucha con Dos Armas": "Estilo: Combate con Dos Armas",
  "★ Don: Valor en Combate": "★ Don de la Pericia en Combate",
  "★ Don: Viaje Dimensional": "★ Don del Viaje Dimensional",
  "★ Don: Resistencia a Energía": "★ Don de la Resistencia a Energías",
  "★ Don: Destino": "★ Don del Destino",
  "★ Don: Fortaleza": "★ Don de la Fortaleza",
  "★ Don: Ataque Irresistible": "★ Don del Ataque Imparable",
  "★ Don: Recuperación": "★ Don de la Recuperación",
  "★ Don: Habilidades": "★ Don de la Habilidad",
  "★ Don: Velocidad": "★ Don de la Velocidad",
  "★ Don: Recuerdo de Conjuros": "★ Don del Recuerdo de Conjuros",
  "★ Don: Espíritu Nocturno": "★ Don del Espíritu de la Noche",
  "★ Don: Visión Verdadera": "★ Don de la Visión Verdadera",
  "Mejora de Puntuación de Característica": "Mejora de Característica",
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
  if (tieneDote(c, "Entrenamiento con Armas Marciales")) return true;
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
  if (distancia && tieneDote(c, "Estilo: Tiro con Arco")) { bono += 2; notas.push("Tiro con arco +2"); }
  // Dado de daño
  let [dado, ...tipoD] = (w.dano || "").split(" ");
  const versatil = /versátil \((\d+d\d+)\)/.exec(props);
  if (versatil && a.dosManos) dado = versatil[1];
  if (w === ATAQUE_SIN_ARMAS && tieneDote(c, "Estilo: Combate sin Armas")) { dado = a.dosManos ? "1d8" : "1d6"; notas.push("Combate sin armas"); }
  if (armaMonje) {
    const da = nvMonje >= 17 ? "1d12" : nvMonje >= 11 ? "1d10" : nvMonje >= 5 ? "1d8" : "1d6";
    if (dadoMedia(da) > dadoMedia(dado)) { dado = da; notas.push("Artes marciales"); }
  }
  let dmod = mod + magia + (Number(a.extraDano) || 0);
  if (!distancia && !lanzada && !/a dos manos/.test(props) && !a.dosManos && w !== ATAQUE_SIN_ARMAS && tieneDote(c, "Estilo: Duelo")) { dmod += 2; notas.push("Duelo +2"); }
  if (lanzada && tieneDote(c, "Estilo: Combate con Armas Arrojadizas")) { dmod += 2; notas.push("Armas arrojadizas +2"); }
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
  if (tieneDote(c, "★ Don de la Velocidad")) sumar(9, "Don de la velocidad");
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

// ─── Dotes: cuántas y de qué categoría según las reglas de 2024 ──────────────
// Origen: trasfondo (nivel 1) y Humano (Versátil). Mejora de característica (niveles de clase):
// esa dote u otra para la que cumplas los requisitos. Don épico (nivel 19): un don épico u otra dote.
// Estilo de combate (Guerrero 1, Paladín 2, Explorador 2; Campeón 7): una dote de estilo de combate.
const catDote = n => !n ? "" : n.startsWith("✦") ? "origen" : n.startsWith("★") ? "don" : n.startsWith("Estilo:") ? "estilo" : "general";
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
      if (rasgos.some(x => /^Estilo de Combate/.test(x)))
        estilos.push({ id: `${p.clase}-${lv}-estilo`, etiqueta: `${p.clase} nv. ${lv} · Estilo de combate`, tipos: ["estilo"] });
      if (rasgos.includes("Mejora de Característica"))
        r.push({ id: `${p.clase}-${lv}-mejora`, etiqueta: `${p.clase} nv. ${lv} · Mejora de característica`, tipos: ["general", "origen"] });
      if (rasgos.includes("Don Épico"))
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
// PHB 2024 (391), Héroes de Faerûn (16), Arcana Unleashed (33) y Eberron: Forja del Artificiero (1).
// v=nivel, esc=escuela, t=tiempo, alc=alcance, c=componentes, dur=duración, cls=clases, d=descripción breve.
// Las descripciones de los conjuros del SRD proceden del «Documento de referencia del sistema 5.2.1»
// de Wizards of the Coast LLC, disponible bajo licencia CC BY 4.0
// (https://creativecommons.org/licenses/by/4.0/legalcode.es). El resto son resúmenes propios.
// La lista del Artífice sigue la Forja del Artificiero. [Trad. no oficial] = nombre traducido sin edición española.

const ESCUELAS = ["Abjuración","Adivinación","Conjuración","Encantamiento","Evocación","Ilusionismo","Nigromancia","Transmutación"];

const CONJUROS_DB = [
  // ── Trucos ─────────────────────────────────────────────
  {nombre:"Agarre electrizante", v:0, esc:"Evocación", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Una descarga eléctrica surge de tu mano hacia una criatura que intentas tocar. Haz un ataque de conjuro cuerpo a cuerpo contra el objetivo. Si acierta, el objetivo recibirá 1d8 de daño de relámpago y no podrá realizar ataques de oportunidad hasta el principio de su siguiente turno. Mejora de truco. El daño aumenta en 1d8 cuando alcanzas los niveles 5 (2d8), 11 (3d8) y 17 (4d8)."},
  {nombre:"Amistad", v:0, esc:"Encantamiento", t:"Acción", alc:"3 m", c:"S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Una criatura que veas queda hechizada si falla una salvación de Sabiduría."},
  {nombre:"Burla dañina", v:0, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo"], d:"Profieres una sarta de improperios mezclados con encantamientos sutiles hacia una criatura que puedas ver u oír dentro del alcance. El objetivo deberá superar una tirada de salvación de Sabiduría o recibirá 1d6 de daño psíquico y tendrá desventaja en la próxima tirada de ataque que realice antes de que acabe su siguiente turno. Mejora de truco."},
  {nombre:"Crear llama", v:0, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"10 minutos", cls:["Druida"], d:"En tu mano aparece una llama titilante, que permanece hasta que termine el conjuro. En tu mano, la llama no genera calor, no puede quemar nada y emite una luz brillante en un radio de 6 m y luz tenue 6 m más allá. El conjuro termina si lo vuelves a lanzar. Hasta que el conjuro termine, puedes usar una acción de magia para arrojar la llama a una criatura u objeto a 18 m o menos de ti."},
  {nombre:"Descarga de fuego", v:0, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Arrojas una mota de fuego a una criatura u objeto dentro del alcance. Haz un ataque de conjuro a distancia contra el objetivo. Si acierta, el objetivo recibe 1d10 de daño de fuego. Los objetos inflamables a los que acierte el conjuro empezarán a arder si nadie los lleva o viste. Mejora de truco. El daño aumenta en 1d10 cuando alcanzas los niveles 5 (2d10), 11 (3d10) y 17 (4d10)."},
  {nombre:"Descarga sobrenatural", v:0, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Brujo"], d:"Lanzas un rayo de energía chisporroteante. Haz un ataque de conjuro a distancia contra una criatura u objeto dentro del alcance. Si acierta, el objetivo recibe 1d10 de daño de fuerza. Mejora de truco. El conjuro crea dos rayos a nivel 5, tres rayos a nivel 11 y cuatro rayos a nivel 17. Puedes dirigir los rayos al mismo objetivo o a objetivos distintos. Realiza una tirada de ataque por separado para cada rayo."},
  {nombre:"Elementalismo", v:0, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago", "Artífice"], d:"Controlas los elementos y creas uno de los siguientes efectos dentro del alcance: Esculpir los elementos. Haces que la tierra, arena, fuego, humo, niebla o agua que quepan en un cubo de 30 cm de lado adopten una forma tosca (como la de una criatura) durante 1 hora. Invocar el agua. Creas un rocío de fría niebla que humedece ligeramente a las criaturas y objetos en un cubo de 1,5 m de lado. Como alternativa, creas…"},
  {nombre:"Estallido mágico", v:0, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero"], d:"Lanzas energía mágica contra una criatura u objeto dentro del alcance. Haz un ataque de conjuro a distancia contra el objetivo."},
  {nombre:"Fragmento mental", v:0, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"1 asalto", cls:["Brujo", "Hechicero", "Mago"], d:"1d6 psíquico (Inteligencia) y resta 1d4 a su siguiente salvación."},
  {nombre:"Guardia de cuchillas", v:0, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Hasta que termine, quien te ataque resta 1d4 a la tirada."},
  {nombre:"Guía", v:0, esc:"Adivinación", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Artífice"], d:"Tocas a una criatura voluntaria y eliges una habilidad. Hasta que el conjuro termine, la criatura añade 1d4 a una prueba de característica con la habilidad elegida."},
  {nombre:"Ilusión menor", v:0, esc:"Ilusionismo", t:"Acción", alc:"9 m", c:"S, M", dur:"1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Creas un sonido o una imagen de un objeto situado dentro del alcance que permanecerá hasta que termine el conjuro. Consulta las descripciones a continuación para conocer sus efectos. La ilusión termina si lanzas el conjuro de nuevo."},
  {nombre:"Impacto certero", v:0, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"S, M", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago", "Artífice"], d:"Un destello de perspicacia mágica te guía y haces un ataque con el arma empleada para lanzar el conjuro. El ataque usa tu aptitud mágica para las tiradas de ataque y de daño en lugar de la Fuerza o la Destreza. Si el ataque inflige daño, puede ser radiante o del tipo de daño normal del arma (a tu elección). Mejora de truco."},
  {nombre:"Llama sagrada", v:0, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"Un fulgor de llamas desciende sobre una criatura que puedas ver dentro del alcance. El objetivo deberá superar una tirada de salvación de Destreza o sufrirá 1d8 de daño radiante. No podrá beneficiarse de la cobertura media o tres cuartos en esta tirada. Mejora de truco. El daño aumenta en 1d8 cuando alcanzas los niveles 5 (2d8), 11 (3d8) y 17 (4d8)."},
  {nombre:"Luces danzantes", v:0, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Creas hasta cuatro luces del tamaño de antorchas dentro del alcance. Puedes darles la apariencia de antorchas, linternas u orbes luminosos, y levitarán hasta que el conjuro termine. Como alternativa, combinas las cuatro luces en una sola de tamaño Mediano y aspecto vagamente humanoide. En ambos casos, cada luz proyecta una luz tenue en un radio de 3 m."},
  {nombre:"Luz", v:0, esc:"Evocación", t:"Acción", alc:"Toque", c:"V, M", dur:"1 hora", cls:["Bardo", "Clérigo", "Hechicero", "Mago", "Artífice"], d:"Tocas un objeto Grande o más pequeño que nadie lleve o vista. Hasta que el conjuro termine, el objeto emitirá luz brillante en un radio de 6 m y luz tenue otros 6 m más allá. La luz puede tener el color que desees. Tapar completamente el objeto con un material opaco bloqueará la luz. El conjuro termina si lo vuelves a lanzar."},
  {nombre:"Látigo de espinas", v:0, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Instantáneo", cls:["Druida", "Artífice"], d:"Ataque de conjuro cuerpo a cuerpo: 1d6 perforante y acercas al objetivo hasta 3 m."},
  {nombre:"Mano de mago", v:0, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V, S", dur:"1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago", "Artífice"], d:"Conjuras una mano espectral flotante en un punto de tu elección dentro del alcance. La mano dura hasta que el conjuro termine. Además, desaparecerá si en algún momento está a más de 9 m de ti o si vuelves a lanzar este conjuro."},
  {nombre:"Mensaje", v:0, esc:"Transmutación", t:"Acción", alc:"36 m", c:"S, M", dur:"1 asalto", cls:["Bardo", "Druida", "Hechicero", "Mago", "Artífice"], d:"Señalas a una criatura dentro del alcance y susurras un mensaje. El objetivo (y únicamente el objetivo) escucha el mensaje y puede responder con un susurro que solamente tú puedes oír. Puedes lanzar este conjuro a través de objetos físicos si conoces al objetivo y sabes que está detrás de la barrera. El silencio mágico, 30 cm de piedra, metal o madera o una lámina fina de plomo bloquean el conjuro."},
  {nombre:"Palabra de resplandor", v:0, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, M", dur:"Instantáneo", cls:["Clérigo"], d:"Emanación de 1,5 m: 1d6 radiante a criaturas elegidas (Constitución)."},
  {nombre:"Piedad con los moribundos", v:0, esc:"Nigromancia", t:"Acción", alc:"4,5 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida", "Artífice"], d:"Elige a una criatura dentro del alcance que tenga 0 puntos de golpe y no esté muerta. La criatura pasa a estar estable. Mejora de truco. El alcance se duplica cuando alcanzas los niveles 5 (9 m), 11 (18 m) y 17 (36 m)."},
  {nombre:"Prestidigitación", v:0, esc:"Transmutación", t:"Acción", alc:"3 m", c:"V, S", dur:"Hasta 1 hora", cls:["Bardo", "Brujo", "Hechicero", "Mago", "Artífice"], d:"Creas un efecto mágico dentro del alcance, elegido de entre las opciones a continuación. Si lanzas este conjuro varias veces, puedes mantener activos a la vez hasta tres de sus efectos no instantáneos. Creación menor. Creas un abalorio no mágico o una imagen ilusoria que te cabe en la mano y dura hasta el final de tu siguiente turno. El abalorio no inflige daño y no tiene valor monetario. Efecto sensorial."},
  {nombre:"Rayo de escarcha", v:0, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Lanzas un rayo helado de luz blanquiazul hacia una criatura dentro del alcance. Haz un ataque de conjuro a distancia contra el objetivo. Si acierta, el objetivo recibe 1d8 de daño de frío y su velocidad se reduce en 3 m hasta el principio de tu siguiente turno. Mejora de truco. El daño aumenta en 1d8 cuando alcanzas los niveles 5 (2d8), 11 (3d8) y 17 (4d8)."},
  {nombre:"Reparar", v:0, esc:"Transmutación", t:"1 minuto", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida", "Hechicero", "Mago"], d:"Este conjuro repara una sola grieta o desgarrón en un objeto que toques, como un eslabón roto en una cadena, las dos mitades de una llave partida, una capa rasgada o una fuga en una bota de vino. Mientras la grieta o el desgarrón no tenga más de 30 cm de tamaño en ninguna de sus dimensiones, lo arreglarás sin dejar rastro del daño."},
  {nombre:"Resistencia", v:0, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Artífice"], d:"Tocas a una criatura voluntaria y eliges un tipo de daño: ácido, contundente, cortante, frío, fuego, necrótico, perforante, radiante, relámpago, trueno o veneno. Cuando la criatura sufra daño del tipo elegido antes de que termine el conjuro, reduce el daño total recibido en 1d4. Una criatura solo puede beneficiarse de este conjuro una vez por…"},
  {nombre:"Rociada venenosa", v:0, esc:"Nigromancia", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Druida", "Hechicero", "Mago", "Artífice"], d:"Rocías a una criatura dentro del alcance con una niebla tóxica. Haz un ataque de conjuro a distancia contra el objetivo. Si acierta, el objetivo recibe 1d12 de daño de veneno. Mejora de truco. El daño aumenta en 1d12 cuando alcanzas los niveles 5 (2d12), 11 (3d12) y 17 (4d12)."},
  {nombre:"Saber druídico", v:0, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Druida"], d:"Susurras a los espíritus de la naturaleza y produces uno de los siguientes efectos dentro del alcance. Efecto sensorial. Creas un efecto sensorial inofensivo, como hojas cayendo, hadas espectrales bailando, una suave brisa, el sonido de un animal o un leve olor a mofeta. El efecto debe caber en un cubo de 1,5 m de lado. Florecer."},
  {nombre:"Salpicadura ácida", v:0, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Creas una burbuja ácida en un punto dentro del alcance, donde explotará en una esfera de 1,5 m de radio. Todas las criaturas situadas en la e sfera deberán superar una tirada de salvación de Destreza o sufrirán 1d6 de daño de ácido. Mejora de truco. El daño aumenta en 1d6 cuando alcanzas los niveles 5 (2d6), 11 (3d6) y 17 (4d6)."},
  {nombre:"Shillelagh", v:0, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"1 minuto", cls:["Druida"], d:"Un bastón o un garrote que sostengas se ve impregnado del poder de la naturaleza. Hasta que termine el conjuro, puedes usar tu aptitud mágica en lugar de tu Fuerza para las tiradas de ataque y de daño de tus ataques cuerpo a cuerpo usando esa arma y el dado de daño pasa a ser un d8. Si el ataque inflige daño, puede ser de fuerza o del tipo de daño normal del arma (a tu elección)."},
  {nombre:"Taumaturgia", v:0, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V", dur:"Hasta 1 minuto", cls:["Clérigo"], d:"Manifiestas un pequeño milagro dentro del alcance y produces uno de los siguientes efectos mágicos. Si lanzas este conjuro varias veces, puedes mantener activos a la vez hasta tres de sus efectos de 1 minuto. Jugar con fuego. Haces que las llamas parpadeen, brillen más, se atenúen o cambien de color durante 1 minuto. Mano invisible. Abres o cierras de golpe una puerta o ventana que no esté cerrada con llave."},
  {nombre:"Tañido por los muertos", v:0, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Clérigo", "Mago"], d:"1d8 necrótico (1d12 si ya está herido) si falla Sabiduría."},
  {nombre:"Toque helado", v:0, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Canalizas un frío sepulcral y haces un ataque de conjuro cuerpo a cuerpo contra un objetivo dentro del alcance. Si acierta, el objetivo recibirá 1d10 de daño necrótico y no podrá recuperar puntos de golpe hasta el final de tu siguiente turno. Mejora de truco. El daño aumenta en 1d10 cuando alcanzas los niveles 5 (2d10), 11 (3d10) y 17 (4d10)."},
  {nombre:"Tronar", v:0, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"S", dur:"Instantáneo", cls:["Bardo", "Brujo", "Druida", "Hechicero", "Mago", "Artífice"], d:"Emanación de 1,5 m: 1d6 de trueno (Constitución)."},
  {nombre:"Voluta estelar", v:0, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Druida"], d:"Lanzas una mota de luz contra una criatura u objeto dentro del alcance. Haz un ataque de conjuro a distancia contra el objetivo. Si acierta, el objetivo recibirá 1d8 de daño radiante y, hasta el final de tu siguiente turno, emitirá luz tenue en un radio de 3 m y no podrá beneficiarse del estado de invisible. Mejora de truco. El daño aumenta en 1d8 cuando alcanzas los niveles 5 (2d8), 11 (3d8) y 17 (4d8)."},
  // ── Nivel 1 ────────────────────────────────────────────
  {nombre:"Alarma", v:1, esc:"Abjuración", t:"1 minuto o un ritual", alc:"9 m", c:"V, S, M", dur:"8 horas", cls:["Explorador", "Mago", "Artífice"], ritual:true, d:"Preparas una alarma contra los intrusos. Elige una puerta, una ventana o una zona dentro del alcance que no sea mayor que un cubo de 6 m de lado. Hasta que el conjuro termine, una alarma te alertará siempre que una criatura toque la zona vigilada o entre en ella."},
  {nombre:"Armadura de Agathys", v:1, esc:"Abjuración", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"1 hora", cls:["Brujo"], d:"Obtienes 5 PG temporales; quien te acierte cuerpo a cuerpo mientras los tengas sufre 5 de daño de frío."},
  {nombre:"Armadura de mago", v:1, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Hechicero", "Mago"], d:"Tocas a una criatura voluntaria que no lleve armadura. Hasta que el conjuro termine, la CA base del objetivo pasa a ser de 13 más su modificador por Destreza. El conjuro termina antes si el objetivo se pone una armadura."},
  {nombre:"Bendición", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Paladín"], d:"Bendices hasta tres criaturas dentro del alcance. Siempre que un objetivo haga una tirada de ataque o de salvación antes de que termine el conjuro, sumará 1d4 al resultado de dicha tirada. Con un espacio de conjuro de nivel superior. Puedes hacer objetivo a una criatura adicional por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Brazos de Hadar", v:1, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Brujo"], d:"Tentáculos en una emanación de 3 m: 2d6 necrótico (salvación de Fuerza) y sin reacciones."},
  {nombre:"Buenas bayas", v:1, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"24 horas", cls:["Druida", "Explorador"], d:"En tu mano aparecen diez bayas, que estarán impregnadas de magia hasta que termine el conjuro. Una criatura puede usar una acción adicional para comerse una, lo que le permite recuperar 1 punto de golpe. Además, la baya proporciona alimento suficiente como para mantener a una criatura durante 1 día. Las bayas que no se consuman desaparecerán cuando el conjuro termine."},
  {nombre:"Castigo abrasador", v:1, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"1 minuto", cls:["Paladín"], d:"Al golpear al objetivo, sufre 1d6 de daño de fuego adicional del ataque. Al principio de cada uno de sus turnos hasta que el conjuro termine, el objetivo sufrirá 1d6 de daño de fuego y luego hará una tirada de salvación de Constitución. Si la falla, el conjuro seguirá activo. Si la supera, el conjuro terminará. Con un espacio de conjuro de nivel superior."},
  {nombre:"Castigo atronador", v:1, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Paladín"], d:"Tras acertar: 2d6 de trueno extra; el objetivo es empujado y derribado si falla Fuerza."},
  {nombre:"Castigo divino", v:1, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Paladín"], d:"El objetivo sufre 2d8 de daño radiante adicional del ataque. Este daño aumenta en 1d8 si el objetivo es un infernal o un muerto viviente. Con un espacio de conjuro de nivel superior. El daño aumenta en 1d8 por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Castigo furioso", v:1, esc:"Nigromancia", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"1 minuto", cls:["Paladín"], d:"Tras acertar: 1d6 necrótico extra y asustado si falla Sabiduría."},
  {nombre:"Caída de pluma", v:1, esc:"Transmutación", t:"Reacción", alc:"18 m", c:"V, M", dur:"1 minuto", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Elige hasta cinco criaturas dentro del alcance que estén cayendo. La velocidad de descenso de cada objetivo se reduce a 18 m por asalto hasta que el conjuro termine. Si una criatura aterriza antes de que el conjuro termine, no sufrirá daño de la caída y el conjuro terminará para esa criatura."},
  {nombre:"Crear o destruir agua", v:1, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida"], d:"Produces uno de estos efectos: Crear agua. Creas hasta 40 l de agua limpia dentro del alcance en un recipiente abierto. Como alternativa, el agua cae en forma de lluvia en un cubo de 9 m de lado dentro del alcance y apaga las llamas desprotegidas de la zona. Destruir agua. Destruyes hasta 40 l de agua dentro del alcance en un recipiente abierto. Como alternativa, puedes destruir niebla en un cubo de 9 m de lado…"},
  {nombre:"Cuchillo de hielo", v:1, esc:"Conjuración", t:"Acción", alc:"18 m", c:"S, M", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago"], d:"Creas una esquirla de hielo y se la lanzas a una criatura dentro del alcance. Haz un ataque de conjuro a distancia contra el objetivo. Si acierta, el objetivo recibe 1d10 de daño perforante. Acierte o falle, el fragmento explotará. El objetivo y todas las criaturas a 1,5 m menos de él deberán superar una tirada de salvación de Destreza o recibirán 2d6 de daño de frío. Con un espacio de conjuro de nivel superior."},
  {nombre:"Curar heridas", v:1, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Una criatura a la que toques recupera una cantidad de puntos de golpe igual a 2d8 más tu modificador por aptitud mágica. Con un espacio de conjuro de nivel superior. La curación aumenta en 2d8 por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Detectar el bien y el mal", v:1, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Paladín"], d:"Hasta que el conjuro termine, percibes la ubicación de cualquier aberración, celestial, elemental, feérico, infernal o muerto viviente a 9 m o menos de ti. También percibes si hay un conjuro consagrar activo en el espacio y su ubicación. El conjuro no puede atravesar 30 cm de piedra, tierra o madera, 2,5 cm de metal o una lámina fina de plomo."},
  {nombre:"Detectar magia", v:1, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Explorador", "Hechicero", "Mago", "Paladín", "Artífice"], ritual:true, d:"Hasta que el conjuro termine, podrás percibir la presencia de efectos mágicos a 9 m o menos de ti. Si percibes alguno, puedes usar una acción de magia para ver una débil aura alrededor de cualquier o bjeto o criatura visible dentro de la zona que esté afectada por la magia y, si el efecto lo creó un conjuro, distingues a qué escuela mágica pertenece."},
  {nombre:"Detectar venenos y enfermedades", v:1, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Druida", "Explorador", "Paladín"], ritual:true, d:"Hasta que el conjuro termine, percibes la ubicación de venenos, criaturas venenosas y enfermedades mágicas a 9 m o menos de ti, e identificas el tipo de veneno, criatura o enfermedad en cada caso. El conjuro no puede atravesar 30 cm de piedra, tierra o madera, 2,5 cm de metal o una lámina fina de plomo."},
  {nombre:"Disco flotante de Tenser", v:1, esc:"Conjuración", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"1 hora", cls:["Mago"], ritual:true, d:"Este conjuro crea un plano de fuerza horizontal de 90 cm de diámetro y 2,5 cm de grosor que flota 90 cm por encima del suelo en un espacio sin ocupar de tu elección que puedas ver dentro del alcance. El disco dura hasta que termina el conjuro y puede soportar un peso de hasta 250 kg. Si se pone más peso sobre él, el conjuro termina y todo lo que hay en el disco cae al suelo."},
  {nombre:"Disfrazarse", v:1, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V, S", dur:"1 hora", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Haces que tu aspecto (incluyendo tu vestimenta, armadura, armas y otras posesiones que lleves contigo) parezca diferente hasta que el conjuro termine. Puedes aparentar tener una altura 30 cm mayor o menor y una complexión más pesada o ligera. Debes adoptar una forma que tenga la misma configuración de miembros que tú. Por lo demás, la ilusión puede modificar todo lo que quieras de tu aspecto."},
  {nombre:"Dormir", v:1, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Todas las criaturas de tu elección en una esfera de 1,5 m de radio centrada en un punto dentro del alcance deben superar una tirada de salvación de Sabiduría o tendrán el estado de incapacitadas hasta el final de su siguiente turno, momento en el que deberán repetir la tirada de salvación. Si un objetivo falla la segunda tirada, tendrá el estado de inconsciente hasta que termine el conjuro."},
  {nombre:"Duelo forzado", v:1, esc:"Encantamiento", t:"Acción adicional", alc:"9 m", c:"V", dur:"Conc., hasta 1 minuto", cls:["Paladín"], d:"El objetivo tiene desventaja contra otros que no seas tú y le cuesta alejarse de ti (Sabiduría)."},
  {nombre:"Encantar animal", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Druida", "Explorador"], d:"Haces objetivo a una bestia que puedas ver dentro del alcance. El objetivo deberá superar una tirada de salvación de Sabiduría o tendrá el estado de hechizado hasta que termine el conjuro. Si alguno de tus aliados o tú dañáis al objetivo, el conjuro termina. Con un espacio de conjuro de nivel superior. Puedes hacer objetivo a una bestia adicional por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Encontrar familiar", v:1, esc:"Conjuración", t:"1 hora o un ritual", alc:"3 m", c:"V, S, M", dur:"Instantáneo", cls:["Mago"], ritual:true, d:"Obtienes los servicios de un familiar, un espíritu que adopta una forma animal de tu elección: araña, búho, comadreja, cuervo, gato, halcón, lagarto, murciélago, pulpo, rana, rata u otra bestia con un valor de desafío de 0. El familiar, que aparecerá en un espacio sin ocupar dentro del alcance, tiene el perfil de la forma elegida (consulta el capítulo “Monstruos”), aunque es un celestial, un feérico o un infernal (a…"},
  {nombre:"Enmarañar", v:1, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador"], d:"Unas plantas apresadoras surgen del suelo en un cuadrado de 6 m de lado dentro del alcance. Hasta que termine el conjuro, estas plantas convertirán la zona en terreno difícil y desaparecerán cuando el conjuro termine. Cada criatura (excepto tú) que esté en la zona cuando lances el conjuro deberá superar una tirada de salvación de Fuerza o tendrá el estado de apresada hasta que el conjuro termine."},
  {nombre:"Entender idiomas", v:1, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Brujo", "Hechicero", "Mago"], ritual:true, d:"Hasta que el conjuro termine, entiendes el significado literal de las palabras que escuches o veas signadas en cualquier idioma. También comprendes todas las palabras escritas que ves, independientemente del idioma en el que estén, pero debes tocar la superficie en la que estén inscritas. Tardas aproximadamente 1 minuto en leer una página. Este conjuro no descifra mensajes secretos ni símbolos."},
  {nombre:"Escudo", v:1, esc:"Abjuración", t:"Reacción", alc:"Lanzador", c:"V, S", dur:"1 asalto", cls:["Hechicero", "Mago"], d:"Una barrera imperceptible de fuerza mágica te protege. Hasta el principio de tu siguiente turno, tienes un bonificador de +5 a la CA, incluido contra el ataque al que reacciona, y no recibes ningún daño del conjuro proyectil mágico."},
  {nombre:"Escudo de fe", v:1, esc:"Abjuración", t:"Acción adicional", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Paladín"], d:"Un campo titilante envuelve a una criatura de tu elección dentro del alcance y le otorga un bonificador de +2 a la CA hasta que el conjuro termine."},
  {nombre:"Falsa vida", v:1, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Obtienes 2d4 + 4 puntos de golpe temporales. Con un espacio de conjuro de nivel superior. Obtienes 5 puntos de golpe temporales adicionales por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Favor divino", v:1, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"1 minuto", cls:["Paladín"], d:"Hasta que el conjuro termine, tus ataques con armas infligen 1d4 de daño radiante adicional si aciertan."},
  {nombre:"Fuego feérico", v:1, esc:"Evocación", t:"Acción", alc:"18 m", c:"V", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Artífice"], d:"El conjuro ilumina con luz azul, verde o violeta, a tu elección, el contorno de los objetos en un cubo de 6 m de lado dentro del alcance. También se ilumina el contorno de cualquier criatura dentro del cubo que falle una tirada de salvación de Destreza. Hasta que termine el conjuro, los objetos y criaturas afectados emitirán luz tenue en un radio de 3 m y no podrán beneficiarse del estado de invisibles."},
  {nombre:"Fulgor de fuego mágico", v:1, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Ataque de conjuro que ignora cobertura media y tres cuartos: 2d10 radiante."},
  {nombre:"Golpe apresador", v:1, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Explorador"], d:"Al acertar al objetivo, unas enredaderas aparecerán sobre él y deberá hacer una tirada de salvación de Fuerza. Las criaturas Grandes o de mayor tamaño tienen ventaja en esta tirada. Si la falla, tendrá el estado de apresado hasta que el conjuro termine. Si la supera, las enredaderas se marchitan y el conjuro termina."},
  {nombre:"Grasa", v:1, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Una grasa no inflamable cubre una zona cuadrada del suelo de 3 m de lado centrada en un punto dentro del alcance y que la convierte en terreno difícil hasta que termina el conjuro. Cuando aparezca la grasa, las criaturas que haya en esa zona deberán superar una tirada de salvación de Destreza o tendrán el estado de derribadas."},
  {nombre:"Hablar con los animales", v:1, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S", dur:"10 minutos", cls:["Bardo", "Brujo", "Druida", "Explorador"], ritual:true, d:"Hasta que termine el conjuro, puedes comprender y comunicarte verbalmente con bestias y usar con ellas cualquiera de las opciones de la acción de influir. La mayoría de bestias tienen poco que decir en cuestiones que no tengan que ver con la supervivencia o la compañía, pero como mínimo podrán proporcionarte información sobre los lugares y monstruos cercanos, incluyendo lo que hayan percibido en el último día."},
  {nombre:"Hechizar persona", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S", dur:"1 hora", cls:["Bardo", "Brujo", "Druida", "Hechicero", "Mago"], d:"Un humanoide que puedas ver dentro del alcance realiza una tirada de salvación de Sabiduría. La hace con ventaja si está luchando contra ti o tus aliados. Si la falla, tendrá el estado de hechizado hasta que el conjuro termine o hasta que tus aliados o tú le hagáis daño. La criatura hechizada es amistosa contigo, pero cuando el conjuro termine, sabrá que la hechizaste. Con un espacio de conjuro de nivel superior."},
  {nombre:"Heroísmo", v:1, esc:"Encantamiento", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Paladín"], d:"Insuflas valor a una criatura voluntaria a la que toques. Hasta que el conjuro termine, la criatura es inmune al estado de asustada y obtiene una cantidad de puntos de golpe temporales igual a tu modificador por aptitud mágica al principio de cada uno de sus turnos. Con un espacio de conjuro de nivel superior. Puedes hacer objetivo a una criatura adicional por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Identificar", v:1, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Mago", "Artífice"], ritual:true, d:"Tocas un objeto durante el lanzamiento del conjuro. Si se trata de un objeto mágico de un objeto imbuido de magia, averiguarás sus propiedades y cómo usarlas, si hace falta sintonizarse con él y cuántas cargas tiene, si corresponde. Si hay conjuros activos que afecten al objeto, sabrás cuáles son. Si el objeto se creó mediante un conjuro, averiguarás su nombre."},
  {nombre:"Imagen silenciosa", v:1, esc:"Ilusionismo", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Hechicero", "Mago"], d:"Creas una imagen de un objeto, una criatura u otro tipo de fenómeno visible cuyas dimensiones no excedan las de un cubo de 4,5 m de lado. La imagen aparece en un sitio dentro del alcance y se mantiene hasta el final del conjuro. La imagen es solamente visual; no está acompañada de sonido, olor u otros efectos sensoriales. Como acción de magia, puedes mover la imagen a cualquier sitio dentro del alcance."},
  {nombre:"Infligir heridas", v:1, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"Una criatura a la que toques hace una tirada de salvación de Constitución; sufrirá 2d10 de daño necrótico si la falla o la mitad del daño si la supera. Con un espacio de conjuro de nivel superior. El daño aumenta en 1d10 por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Maleficio", v:1, esc:"Encantamiento", t:"Acción adicional", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo"], d:"Impones una maldición a una criatura que puedas ver dentro del alcance. Hasta que el conjuro termine, infliges 1d6 de daño necrótico adicional al objetivo siempre que le aciertes con una tirada de ataque. Además, elige una característica cuando lances el conjuro. El objetivo tendrá desventaja en las pruebas que haga con la característica elegida."},
  {nombre:"Manos ardientes", v:1, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Una fina capa de llamas se proyecta desde ti. Todas las criaturas situadas en un cono de 4,5 m hacen una tirada de salvación de Destreza; sufrirán 3d6 de daño de fuego si la fallan o la mitad del daño si la superan. Los objetos inflamables dentro del cono que no lleve o vista nadie empezarán a arder. Con un espacio de conjuro de nivel superior."},
  {nombre:"Marca del cazador", v:1, esc:"Adivinación", t:"Acción adicional", alc:"27 m", c:"V", dur:"Conc., hasta 1 hora", cls:["Explorador"], d:"Marcas mágicamente a una criatura que puedas ver dentro del alcance como tu presa. Hasta que el conjuro termine, infliges 1d6 de daño de fuerza adicional al objetivo siempre que le aciertes con una tirada de ataque. También tendrás ventaja en cualquier prueba de Sabiduría (Percepción o Supervivencia) que realices para buscarlo."},
  {nombre:"Nube de oscurecimiento", v:1, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador", "Hechicero", "Mago"], d:"Creas una esfera de niebla de 6 m de radio centrada en un punto dentro del alcance. La esfera está muy oscura y dura hasta que el conjuro termine o hasta que la disperse un viento fuerte (por ejemplo, el que crea ráfaga de viento). Con un espacio de conjuro de nivel superior. El radio de la niebla aumenta en 6 m por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Ola atronadora", v:1, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Druida", "Hechicero", "Mago"], d:"Desatas una ola de energía atronadora. Todas las criaturas situadas en un cubo de 4,5 m de lado adyacente a ti harán una tirada de salvación de Constitución. Si la fallan, recibirán 2d8 de daño de trueno y serán empujadas 3 m respecto a ti. Si la superan, solo sufrirán la mitad de ese daño."},
  {nombre:"Orbe cromático", v:1, esc:"Evocación", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Lanzas un orbe de energía a un objetivo dentro del alcance. Elige entre ácido, frío, fuego, relámpago, trueno o veneno para el tipo de orbe creado y después haz un ataque de conjuro a distancia contra el objetivo. Si acierta, el objetivo recibe 3d8 de daño del tipo elegido. Si sacas el mismo número en dos o más de los d8, el orbe salta a otro objetivo distinto de tu elección que esté a 9 m o menos del objetivo."},
  {nombre:"Orden imperiosa", v:1, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Paladín"], d:"Das una orden de una sola palabra a una criatura que puedas ver dentro del alcance. El objetivo debe superar una tirada de salvación de Sabiduría o verse obligado a obedecer la orden en su próximo turno."},
  {nombre:"Palabra de curación", v:1, esc:"Abjuración", t:"Acción adicional", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida"], d:"Una criatura de tu elección que puedas ver dentro del alcance recupera una cantidad de puntos de golpe igual a 2d4 más tu modificador por aptitud mágica. Con un espacio de conjuro de nivel superior. La curación aumenta en 2d4 por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Perdición", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Clérigo"], d:"Hasta tres criaturas de tu elección a las que puedas ver dentro del alcance deberán hacer una tirada de salvación de Carisma cada una. Siempre que un objetivo que haya fallado esta tirada de salvación haga una tirada de ataque o de salvación antes de que termine el conjuro, deberá restar 1d4 al resultado de dicha tirada. Con un espacio de conjuro de nivel superior."},
  {nombre:"Protección contra el bien y el mal", v:1, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Clérigo", "Druida", "Mago", "Paladín"], d:"Hasta que el conjuro termine, una criatura voluntaria a la que toques estará protegida contra aberraciones, celestiales, elementales, feéricos, infernales o muertos vivientes. La protección concede varios beneficios. Las criaturas de esos tipos tendrán desventaja en las tiradas de ataque contra el objetivo."},
  {nombre:"Proyectil mágico", v:1, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Creas tres dardos brillantes de fuerza mágica y cada uno de ellos golpea a una criatura de tu elección a la que puedas ver dentro del alcance. Cada dardo inflige 1d4 + 1 de daño de fuerza al objetivo. Todos los dardos aciertan a la vez y puedes dirigirlos para que acierten a una sola criatura o a varias. Con un espacio de conjuro de nivel superior."},
  {nombre:"Purificar comida y bebida", v:1, esc:"Transmutación", t:"Acción o ritual", alc:"3 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida", "Paladín", "Artífice"], ritual:true, d:"Eliminas el veneno y la podredumbre de la comida y bebida no mágicas en una esfera de 1,5 m de radio centrada en un punto dentro del alcance."},
  {nombre:"Rayo de hechicería", v:1, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Hechicero", "Mago"], d:"Ataque de conjuro: 2d12 de relámpago y puedes repetir 1d12 cada turno como acción adicional."},
  {nombre:"Rayo nauseabundo", v:1, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Disparas un rayo verduzco hacia una criatura dentro del alcance. Haz un ataque de conjuro a distancia contra el objetivo. Si acierta, el objetivo sufrirá 2d8 de daño de veneno y tendrá el estado de envenenado hasta el final de tu siguiente turno. Con un espacio de conjuro de nivel superior. El daño aumenta en 1d8 por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Reprensión infernal", v:1, esc:"Evocación", t:"Reacción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Brujo"], d:"La criatura que te ha dañado se ve rodeada momentáneamente por unas llamas verdes y hará una tirada de salvación de Destreza; sufrirá 2d10 de daño de fuego si la falla o la mitad del daño si la supera. Con un espacio de conjuro de nivel superior. El daño aumenta en 1d10 por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Retirada expeditiva", v:1, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Hechicero", "Mago", "Artífice"], d:"Realizas la acción de correr y, hasta que el conjuro termine, puedes volver a hacerla como acción adicional."},
  {nombre:"Risa horrible de Tasha", v:1, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Mago"], d:"Una criatura de tu elección que puedas ver dentro del alcance realiza una tirada de salvación de Sabiduría. Si la falla, tendrá los estados de derribada e incapacitada hasta que el conjuro termine. Durante ese tiempo, se reirá de forma incontrolable si tiene la capacidad de reírse y no podrá poner fin a su estado de derribada."},
  {nombre:"Rociada de color", v:1, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Emites una ráfaga de luces brillantes y parpa deantes de múltiples colores. Todas las criaturas situadas en un cono de 4,5 m que se origina en ti deberán superar una tirada de salvación de Constitución o tendrán el estado de cegadas hasta el final de tu siguiente turno."},
  {nombre:"Saeta guía", v:1, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"1 asalto", cls:["Clérigo"], d:"Lanzas un rayo de luz hacia una criatura dentro del alcance. Haz un ataque de conjuro a distancia contra el objetivo. Si acierta, el objetivo recibirá 4d6 de daño radiante y la siguiente tirada de ataque contra él antes del final de tu siguiente turno tendrá ventaja. Con un espacio de conjuro de nivel superior. El daño aumenta en 1d6 por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Salto", v:1, esc:"Transmutación", t:"Acción adicional", alc:"Toque", c:"V, S, M", dur:"1 minuto", cls:["Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Tocas a una criatura voluntaria. Una vez en cada uno de sus turnos hasta que el conjuro termine, la criatura puede saltar hasta 9 m usando 3 m de movimiento. Con un espacio de conjuro de nivel superior. Puedes hacer objetivo a una criatura adicional por cada nivel por encima de 1 que tenga el espacio."},
  {nombre:"Santuario", v:1, esc:"Abjuración", t:"Acción adicional", alc:"9 m", c:"V, S, M", dur:"1 minuto", cls:["Clérigo", "Artífice"], d:"Proteges a una criatura que esté dentro del alcance. Hasta que el conjuro termine, cualquier criatura que haga objetivo a la criatura protegida con un ataque o un conjuro que inflija daño deberá superar primero una tirada de salvación de Sabiduría; de lo contrario, elegirá un nuevo objetivo o perderá el ataque o conjuro. Este conjuro no protege a la criatura contra los efectos de área."},
  {nombre:"Sirviente invisible", v:1, esc:"Conjuración", t:"Acción o ritual", alc:"18 m", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Brujo", "Mago"], ritual:true, d:"Este conjuro crea una fuerza invisible de tamaño Mediano, sin mente y sin forma, que realiza las tareas sencillas que le ordenes hasta que el conjuro termine. El sirviente surge en un espacio sin ocupar en el suelo dentro del alcance. Tiene una CA de 10, 1 punto de golpe, una Fuerza de 2 y no puede atacar. Si sus puntos de golpe se reducen a 0, el conjuro termina."},
  {nombre:"Susurros discordantes", v:1, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo"], d:"Una criatura de tu elección que puedas ver d entro del alcance oye una melodía discordante en su mente. El objetivo hace una tirada de salvación de Sabiduría. Si la falla, recibirá 3d6 de daño psíquico y deberá utilizar su reacción inmediatamente, si es posible, para alejarse de ti tanto como pueda por la ruta más segura. Si supera la tirada, solo sufrirá la mitad de ese daño."},
  {nombre:"Texto ilusorio", v:1, esc:"Ilusionismo", t:"1 minuto o un ritual", alc:"Toque", c:"S, M", dur:"10 días", cls:["Bardo", "Brujo", "Mago"], ritual:true, d:"Escribes en pergamino, papel u otro material adecuado y lo impregnas con una ilusión hasta que termine el conjuro. Para ti y las demás criaturas que designes cuando lanzas el conjuro, el texto parece normal, escrito con tu letra, y transmite el significado que pretendieras al escribirlo. Para los demás, el texto parece escrito en letra mágica o desconocida y es ininteligible."},
  {nombre:"Tormenta de espinas", v:1, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Explorador"], d:"Tras acertar a distancia: lluvia de espinas, 1d10 perforante en 1,5 m (Destreza, mitad)."},
  {nombre:"Zancada prodigiosa", v:1, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Druida", "Explorador", "Mago", "Artífice"], d:"Tocas a una criatura y su velocidad aumenta en 3 m hasta que el conjuro termine. Con un espacio de conjuro de nivel superior. Puedes hacer objetivo a una criatura adicional por cada nivel por encima de 1 que tenga el espacio."},
  // ── Nivel 2 ────────────────────────────────────────────
  {nombre:"Abrir", v:2, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Elige un objeto que puedas ver dentro del alcance. Puede ser una puerta, una caja, un cofre, unas esposas, un candado o cualquier otro objeto que posea alguna manera mágica o mundana de impedir el acceso. Un objetivo que esté cerrado mediante una cerradura normal o que esté atascado o atrancado se abre, desatasca o desatranca. Si el objeto tiene varios cerrojos, solo se desbloquea uno de ellos."},
  {nombre:"Agrandar/reducir", v:2, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Hechicero", "Mago", "Artífice"], d:"Hasta que el conjuro termine, aumenta o reduce el tamaño de una criatura u objeto que puedas ver dentro del alcance (consulta el efecto elegido a continuación). Si el objetivo es un objeto, no puede estar llevándolo ni vistiéndolo nadie. Si es una criatura no voluntaria, puede hacer una tirada de salvación de Constitución y, si la supera, el conjuro no tiene efecto."},
  {nombre:"Aliento de dragón", v:2, esc:"Transmutación", t:"Acción adicional", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Tocas a una criatura voluntaria y eliges ácido, frío, fuego, relámpago o veneno. Hasta que el conjuro termine, el objetivo puede usar una acción de magia para exhalar en un cono de 4,5 m. Todas las criaturas situadas en la zona hacen una tirada de salvación de Destreza; sufrirán 3d6 de daño del tipo elegido si la fallan o la mitad del daño si la superan. Con un espacio de conjuro de nivel superior."},
  {nombre:"Alterar el propio aspecto", v:2, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Hechicero", "Mago", "Artífice"], d:"Modificas tu forma física. Elige una de las siguientes opciones. Los efectos duran hasta que el conjuro termine; entretanto, puedes usar una acción de magia para sustituir la opción elegida por otra distinta. Adaptación acuática. Te salen branquias y te crecen membranas entre los dedos. Puedes respirar bajo el agua y obtienes una velocidad nadando igual a tu velocidad. Armas naturales."},
  {nombre:"Arma espiritual", v:2, esc:"Evocación", t:"Acción adicional", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Clérigo"], d:"Creas una fuerza espectral flotante con el aspecto de un arma de tu elección que permanece hasta que termine el conjuro. La fuerza aparece dentro del alcance en un espacio de tu elección y puedes hacer inmediatamente un ataque de conjuro cuerpo a cuerpo contra una criatura que esté a 1,5 m o menos de ella. Si acierta, el objetivo recibe una cantidad de daño de fuerza igual a 1d8 más tu modificador por aptitud mágica."},
  {nombre:"Arma mágica", v:2, esc:"Transmutación", t:"Acción adicional", alc:"Toque", c:"V, S", dur:"1 hora", cls:["Explorador", "Hechicero", "Mago", "Paladín", "Artífice"], d:"Tocas un arma no mágica. Hasta que el conjuro termine, esa arma se convierte en un arma mágica con un bonificador de +1 a las tiradas de ataque y de daño. El conjuro termina antes si lo vuelves a lanzar. Con un espacio de conjuro de nivel superior. El bonificador aumenta a +2 si utilizas un espacio de niveles 3 a 5. El bonificador aumenta a +3 si utilizas un espacio de nivel 6 o superior."},
  {nombre:"Armadura de muerte", v:2, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Hechicero", "Mago"], d:"Aura oscura: ventaja en salvaciones contra muerte y 2d4 necrótico a quien acierte cuerpo a cuerpo."},
  {nombre:"Augurio", v:2, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Mago"], ritual:true, d:"Obtienes un presagio de una entidad de otro mundo sobre los resultados de un curso de acción que planees llevar a cabo en los próximos 30 minutos. Tu GM elige el presagio de la siguiente tabla. Presagios Presagio Para los resultados que sean..."},
  {nombre:"Aura mágica de Nystul", v:2, esc:"Ilusionismo", t:"Acción", alc:"Toque", c:"V, S, M", dur:"24 horas", cls:["Mago"], d:"Con un toque, aplicas una ilusión a una criatura voluntaria o un objeto que no lleve ni vista nadie. Las criaturas obtienen el efecto de enmascarar y los objetos, el efecto de aura falsa, ambos descritos a continuación. El efecto durará hasta que termine el conjuro. Si lanzas el conjuro a diario sobre el mismo objetivo durante 30 días, la ilusión permanece hasta que sea disipada. Enmascarar (criaturas)."},
  {nombre:"Auxilio", v:2, esc:"Abjuración", t:"Acción", alc:"9 m", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Elige hasta tres criaturas dentro del alcance. Los puntos de golpe máximos y actuales de cada objetivo aumentan en 5 hasta que termine el conjuro. Con un espacio de conjuro de nivel superior. Los puntos de golpe de cada objetivo aumentan en 5 adicionales por cada nivel por encima de 2 que tenga el espacio."},
  {nombre:"Boca mágica", v:2, esc:"Ilusionismo", t:"1 minuto o un ritual", alc:"9 m", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Bardo", "Mago", "Artífice"], ritual:true, d:"Implantas un mensaje en un objeto dentro del alcance que se pronunciará en voz alta cuando se cumpla la condición de activación. Elige un objeto que puedas ver y que no lleve ni vista nadie. Luego, di el mensaje, que debe tener 25 palabras o menos, aunque puede transmitirse en un intervalo de hasta 10 minutos. Por último, determina la circunstancia que activará el conjuro para que transmita tu mensaje."},
  {nombre:"Calentar metal", v:2, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Artífice"], d:"Elige un objeto metálico fabricado que puedas ver dentro del alcance, como un arma de metal o una armadura metálica media o pesada. Haces que el objeto se ponga al rojo vivo. Cualquier criatura que esté en contacto físico con el objeto recibirá 2d8 de daño de fuego cuando lances el conjuro."},
  {nombre:"Calmar emociones", v:2, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Clérigo"], d:"Cada humanoide en una esfera de 6 m de radio centrada en un punto que elijas dentro del alcance deberá superar una tirada de salvación de Carisma o se verá afectado por uno de los siguientes efectos (elige uno por cada criatura): • La criatura tiene inmunidad a los estados de asustada y hechizada hasta que el conjuro termine. Si la criatura ya estaba asustada o hechizada, se suprimen esos estados hasta que el…"},
  {nombre:"Campo de Duelo", v:2, esc:"Abjuración", t:"10 minutos o ritual", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Artífice", "Bardo", "Clérigo", "Druida", "Paladín", "Explorador", "Hechicero", "Brujo", "Mago"], ritual:true, d:"[Trad. no oficial] Círculo de duelo mágico para dos criaturas voluntarias."},
  {nombre:"Castigo brillante", v:2, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Paladín"], d:"El objetivo del golpe recibe 2d6 de daño radiante adicional del ataque. Hasta que el conjuro termine, el objetivo emitirá luz brillante en un radio de 1,5 m, las tiradas de ataque contra él tendrán ventaja y no podrá beneficiarse del estado de invisible. Con un espacio de conjuro de nivel superior. El daño aumenta en 1d6 por cada nivel por encima de 2 que tenga el espacio."},
  {nombre:"Cerradura arcana", v:2, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago", "Artífice"], d:"Tocas una puerta, ventana, portón, recipiente o trampilla cerrados y se cierra mágicamente como con llave hasta que el conjuro termine. Esta cerradura no puede abrirse por medios no mágicos, pero tú y las criaturas que designes cuando lanzas el conjuro podéis abrir y cerrar el objeto a pesar de esta cerradura."},
  {nombre:"Clavo mental", v:2, esc:"Adivinación", t:"Acción", alc:"36 m", c:"S", dur:"Conc., hasta 1 hora", cls:["Brujo", "Hechicero", "Mago"], d:"Introduces una púa de energía psiónica en la mente de una criatura que puedas ver dentro del alcance. El objetivo hace una tirada de salvación de Sabiduría; sufrirá 3d8 de daño psíquico si la falla o la mitad del daño si la supera. Además, si falla la tirada, conocerás en todo momento la ubicación del objetivo hasta que el conjuro termine, pero solo mientras los dos estéis en el mismo plano de existencia."},
  {nombre:"Contorno borroso", v:2, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Tu cuerpo se vuelve borroso. Hasta que termine el conjuro, todas las criaturas tendrán desventaja en las tiradas de ataque contra ti. Un atacante es inmune a este efecto si te percibe mediante visión ciega o visión verdadera."},
  {nombre:"Cordón de flechas", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Explorador"], d:"Clavas munición en el suelo; atacan a criaturas que se acerquen (1d6 perforante, Destreza)."},
  {nombre:"Corona de la locura", v:2, esc:"Encantamiento", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Un humanoide hechizado (Sabiduría) ataca a quien elijas al principio de su turno."},
  {nombre:"Crecimiento espinoso", v:2, esc:"Transmutación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida", "Explorador"], d:"Del suelo en una esfera de 6 m de radio centrada en un punto dentro del alcance brotan espinas y pinchos. La zona se vuelve terreno difícil hasta que termine el conjuro. Cuando una criatura entra en la zona o se desplaza por ella, recibe 2d4 de daño perforante por cada 1,5 m que avanza. La transformación del suelo se camufla, de forma que parece natural."},
  {nombre:"Detectar pensamientos", v:2, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Activas uno de los siguientes efectos. Hasta que el conjuro termine, puedes activar cualquiera de ellos como acción de magia en tus siguientes turnos. Sentir pensamientos. Percibes la presencia de pensamientos que pertenecen a criaturas que conozcan idiomas o sean telepáticas a 9 m o menos de ti. No lees sus pensamientos, pero sabes que hay una criatura pensante cerca."},
  {nombre:"Detectar trampas", v:2, esc:"Adivinación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida", "Explorador"], d:"Detectas cualquier trampa dentro del alcance que esté en tu línea de visión. En lo que a este conjuro respecta, una trampa incluye cualquier objeto o mecanismo que fuese creado para causar un daño u otro peligro. Por tanto, el conjuro detectaría los conjuros alarma y glifo custodio o una trampa de pozo mecánica, pero no revelaría una debilidad natural del suelo, un techo inestable o un socavón oculto."},
  {nombre:"Dulce descanso", v:2, esc:"Nigromancia", t:"Acción o ritual", alc:"Toque", c:"V, S, M", dur:"10 días", cls:["Clérigo", "Mago", "Paladín"], ritual:true, d:"Tocas un cadáver u otro tipo de restos mortales. Hasta que termine el conjuro, el objetivo está protegido de la descomposición y no se puede convertir en un muerto viviente. El conjuro también amplía el tiempo máximo para resucitar al objetivo, ya que los días que pasa bajo su influencia no cuentan para el límite de tiempo de conjuros como alzar a los muertos."},
  {nombre:"Elusión de Elminster", v:2, esc:"Abjuración", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Ventaja contra conjuros y efectos mágicos; al superar una salvación puedes teletransportarte."},
  {nombre:"Embelesar", v:2, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo"], d:"Creas una serie de palabras encantadoras que provocan que una o más criaturas de tu elección a las que puedas ver dentro del alcance deban hacer una tirada de salvación de Sabiduría. Cualquier c riatura contra la que luchéis tus aliados o tú superará automáticamente esta tirada."},
  {nombre:"Esfera de llamas", v:2, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Creas una esfera de fuego de 1,5 m de diámetro en un espacio sin ocupar del suelo dentro del alcance, y durará hasta que termine el conjuro. Cualquier criatura que termine su turno a 1,5 m o menos de ella hará una tirada de salvación de Destreza; sufrirá 2d6 de daño de fuego si la falla o la mitad de daño si la supera. Como acción adicional, puedes mover la esfera hasta 9 m haciéndola rodar."},
  {nombre:"Familiar de Batalla", v:2, esc:"Conjuración", t:"Acción", alc:"3 m", c:"V, S, M", dur:"1 hora", cls:["Druida", "Brujo", "Mago"], d:"[Trad. no oficial] Conjuras un familiar combativo (celestial, feérico o infernal)."},
  {nombre:"Flecha ácida de Melf", v:2, esc:"Evocación", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Instantáneo", cls:["Mago"], d:"Una brillante flecha verde sale disparada hacia un objetivo dentro del alcance y estalla en una lluvia de ácido. Haz un ataque de conjuro a distancia contra el objetivo. Si acierta, el objetivo recibe 4d4 de daño de ácido y 2d4 de daño de ácido al final de su siguiente turno. Si falla, la flecha salpica al objetivo con ácido y solo le causa la mitad del daño inicial. Con un espacio de conjuro de nivel superior."},
  {nombre:"Fuerza fantasmal", v:2, esc:"Ilusionismo", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Intentas crear una ilusión en la mente de una criatura que puedas ver dentro del alcance. El objetivo hace una tirada de salvación de Inteligencia. Si la falla, creas un objeto o una criatura fantasmal u otro fenómeno cuyas dimensiones no excedan las de un cubo de 3 m de lado y que solo puede percibir el objetivo hasta que el conjuro termine."},
  {nombre:"Hacer añicos", v:2, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Un fuerte ruido surge de un punto de tu elección dentro del alcance. Todas las criaturas situadas en una esfera de 3 m de radio centrada en ese punto hacen una tirada de salvación de Constitución; sufrirán 3d8 de daño de trueno si la fallan o la mitad del daño si la superan. Los autómatas tienen desventaja en esta tirada."},
  {nombre:"Hallar corcel", v:2, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Paladín"], d:"Invocas un ser sobrenatural que asume la forma de un corcel fiel en un espacio sin ocupar de tu elección dentro del alcance. La criatura utiliza el perfil del corcel sobrenatural. Si ya tienes un corcel gracias a este conjuro, se sustituirá por el nuevo. El corcel se parece a un animal Grande que puedas montar de tu elección, como un caballo, un alce, un camello o un lobo terrible."},
  {nombre:"Hoja de fuego", v:2, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida", "Hechicero"], d:"Haces aparecer una hoja ardiente en tu mano libre que es similar en tamaño y forma a una cimitarra y que durará hasta que termine el conjuro. Si sueltas la hoja, desaparece, pero puedes volver a invocarla como acción adicional. Como acción de magia, puedes hacer un ataque de conjuro cuerpo a cuerpo con la hoja ardiente."},
  {nombre:"Homúnculos serviciales de Deryan", v:2, esc:"Conjuración", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"8 horas", cls:["Clérigo", "Mago"], ritual:true, d:"Espíritus serviciales que ayudan en tareas y fabricación."},
  {nombre:"Imagen múltiple", v:2, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V, S", dur:"1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"En tu espacio aparecen tres duplicados ilusorios de ti. Hasta que el conjuro termine, estos duplicados se mueven a la vez que tú e imitan tus acciones cambiando de posición, por lo que es imposible saber cuál es la imagen real. Cada vez que una criatura te acierte con una tirada de ataque mientras dure el conjuro, tira 1d6 por cada uno de tus duplicados restantes."},
  {nombre:"Inmovilizar persona", v:2, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Hechicero", "Mago"], d:"Elige a un humanoide que puedas ver dentro del alcance. El objetivo deberá superar una tirada de salvación de Sabiduría o tendrá el estado de paralizado hasta que termine el conjuro. Al final de cada uno de sus turnos, el objetivo repite la tirada de salvación y, si tiene éxito, se librará del conjuro. Con un espacio de conjuro de nivel superior."},
  {nombre:"Invisibilidad", v:2, esc:"Ilusionismo", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Hechicero", "Mago", "Artífice"], d:"Una criatura a la que tocas tiene el estado de invisible hasta que el conjuro termine. El conjuro terminará inmediatamente después de que el objetivo haga una tirada de ataque, cause daño o lance un conjuro. Con un espacio de conjuro de nivel superior. Puedes hacer objetivo a una criatura adicional por cada nivel por encima de 2 que tenga el espacio."},
  {nombre:"Invocar bestia", v:2, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador"], d:"Invocas un espíritu bestial (tierra, mar o aire) que lucha a tu lado."},
  {nombre:"Levitar", v:2, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Hechicero", "Mago", "Artífice"], d:"Una criatura o un objeto suelto de tu elección que puedas ver dentro del alcance se eleva verticalmente hasta 6 m y se mantiene suspendido hasta que el conjuro termine. El conjuro puede hacer levitar un objeto que pese hasta 250 kg y no afecta a una criatura no voluntaria que supere una tirada de salvación de Constitución."},
  {nombre:"Llama permanente", v:2, esc:"Evocación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Clérigo", "Druida", "Mago", "Artífice"], d:"Una llama surge de un objeto que toques. El efecto emite una luz brillante en un radio de 6 m y una luz tenue 6 m más allá. Parece una llama normal, pero no genera calor ni consume combustible. La llama se puede tapar u ocultar, pero no se puede apagar ni extinguir."},
  {nombre:"Localizar animales o plantas", v:2, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Druida", "Explorador"], ritual:true, d:"Describe o nombra un tipo concreto de bestia, criatura de tipo “planta” o planta no mágica. Descubres la dirección y la distancia hasta la criatura o la planta de ese tipo más cercana que esté a 7,5 km o menos, siempre y cuando haya alguna."},
  {nombre:"Localizar objeto", v:2, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Mago", "Paladín"], d:"Describe o nombra un objeto que conozcas. Presientes la dirección en la que se encuentra dicho objeto si está a 300 m o menos de ti. Si el objeto se está moviendo, conoces la dirección de su movimiento. El conjuro puede localizar un objeto específico que conozcas si lo has visto de cerca (a 9 m o menos) al menos una vez."},
  {nombre:"Marchitar y Florecer", v:2, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago"], d:"[Trad. no oficial] Esfera de 3 m: 3d6 necrótico (Constitución) y curas a una criatura."},
  {nombre:"Melodía Disruptiva", v:2, esc:"Abjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"[Trad. no oficial] Esfera de 6 m: pierden la concentración y tienen desventaja (Constitución)."},
  {nombre:"Mensajero animal", v:2, esc:"Encantamiento", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Druida", "Explorador"], ritual:true, d:"Una bestia Diminuta de tu elección que puedas ver dentro del alcance deberá superar una tirada de salvación de Carisma o intentará enviar un mensaje por ti (si el valor de desafío del objetivo no es 0, la supera automáticamente)."},
  {nombre:"Nube de dagas", v:2, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Cubo de 1,5 m de dagas giratorias: 4d4 cortante a quien esté o entre."},
  {nombre:"Oscuridad", v:2, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, M", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Hechicero", "Mago"], d:"Hasta que el conjuro termine, una oscuridad mágica se propaga desde un punto dentro del alcance y llena una esfera de 4,5 m de radio. La visión en la oscuridad no puede ver a través de ella y la luz no mágica no puede alumbrarla. Como alternativa, lanzas el conjuro sobre un objeto que no lleve o vista nadie, lo que hará que la oscuridad llene una emanación de 4,5 m que se origina en él."},
  {nombre:"Pasar sin rastro", v:2, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador"], d:"Hasta que el conjuro termine, irradias un aura de ocultación en una emanación de 9 m. Mientras permanezcáis dentro, las criaturas que elijas y tú tendréis un bonificador de +10 a las pruebas de Destreza (Sigilo) y no dejaréis huellas."},
  {nombre:"Paso brumoso", v:2, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Una niebla plateada te rodea brevemente y te teletransportas hasta 9 m a un espacio sin ocupar que puedas ver."},
  {nombre:"Paso Incierto", v:2, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Artífice", "Bardo", "Brujo", "Mago"], d:"[Trad. no oficial] Hasta tres criaturas ven obstáculos ilusorios que entorpecen su movimiento (Inteligencia)."},
  {nombre:"Piel robliza", v:2, esc:"Transmutación", t:"Acción adicional", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Druida", "Explorador"], d:"Tocas a una criatura voluntaria. Hasta que el conjuro termine, la piel del objetivo adopta una apariencia de corteza y su clase de armadura no podrá ser inferior a 17."},
  {nombre:"Plegaria de curación", v:2, esc:"Abjuración", t:"10 minutos", alc:"9 m", c:"V", dur:"Instantáneo", cls:["Clérigo", "Paladín"], d:"Hasta cinco criaturas de tu elección que permanezcan dentro del alcance del conjuro durante todo su lanzamiento obtienen los beneficios de un descanso corto y también recuperan 2d8 puntos de golpe. Las criaturas no pueden volver a beneficiarse de este conjuro hasta que finalicen un descanso largo. Con un espacio de conjuro de nivel superior."},
  {nombre:"Potenciar característica", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Tocas a una criatura y eliges Fuerza, Destreza, Inteligencia, Sabiduría o Carisma. Hasta que termine el conjuro, el objetivo tiene ventaja en las pruebas con la característica elegida. Con un espacio de conjuro de nivel superior. Puedes hacer objetivo a una criatura adicional por cada nivel por encima de 2 que tenga el espacio. Puedes elegir una característica distinta para cada objetivo."},
  {nombre:"Protección contra veneno", v:2, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"1 hora", cls:["Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Tocas a una criatura y pones fin al estado de envenenada si lo sufre. Hasta que termine el conjuro, el objetivo tiene ventaja en las tiradas de salvación para evitar o poner fin al estado de envenenado y resistencia al daño de veneno."},
  {nombre:"Rayo abrasador", v:2, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Lanzas tres rayos ardientes y los arrojas contra uno o varios objetivos dentro del alcance. Haz un ataque de conjuro a distancia por cada rayo. Si acierta, el objetivo recibe 2d6 de daño de fuego. Con un espacio de conjuro de nivel superior. Creas un rayo adicional por cada nivel por encima de 2 que tenga el espacio."},
  {nombre:"Rayo de luna", v:2, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida"], d:"Un rayo de luz pálida y plateada brilla en un cilindro de 1,5 m de radio y 12 m de alto centrado en un punto dentro del alcance. Hasta que el conjuro termine, una luz tenue llena el cilindro y puedes emplear una acción de magia en turnos posteriores para mover el cilindro hasta 18 m. Cuando el cilindro aparezca, todas las criaturas que haya en él realizan una tirada de salvación de Constitución."},
  {nombre:"Rayo debilitador", v:2, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Mago"], d:"Un haz de energía debilitadora surge de ti hacia una criatura dentro del alcance. El objetivo deberá hacer una tirada de salvación de Constitución. Si la supera, tendrá desventaja en la siguiente tirada de ataque que haga hasta el principio de tu siguiente turno. Si la falla, tendrá desventaja en las pruebas con d20 basadas en la Fuerza hasta que termine el conjuro."},
  {nombre:"Restablecimiento menor", v:2, esc:"Abjuración", t:"Acción adicional", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Tocas a una criatura y le pones fin a un estado que tenga: cegada, ensordecida, envenenada o…"},
  {nombre:"Ráfaga de viento", v:2, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador", "Hechicero", "Mago"], d:"De ti surge una ráfaga de viento fuerte en una línea recta de 18 m de largo y 3 m de ancho en la dirección que elijas hasta que termine el conjuro. Todas las criaturas en esa línea deberán superar una tirada de salvación de Fuerza o serán empujadas 4,5 m en la dirección de la línea. Las criaturas que terminen su turno en ella también deberán hacer la tirada de salvación."},
  {nombre:"Sentidos de la bestia", v:2, esc:"Adivinación", t:"Acción o ritual", alc:"Toque", c:"S", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador"], ritual:true, d:"Percibes a través de los sentidos de una bestia voluntaria."},
  {nombre:"Silencio", v:2, esc:"Ilusionismo", t:"Acción o ritual", alc:"36 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Clérigo", "Explorador"], ritual:true, d:"Hasta que termine el conjuro, creas una esfera de 6 m de radio centrada en un punto de tu elección dentro del alcance. Ningún sonido podrá atravesarla ni originarse en su interior. Toda criatura u objeto tiene inmunidad al daño de trueno si se halla completamente dentro de la esfera, y las criaturas t ienen el estado de ensordecidas en su interior."},
  {nombre:"Sirviente Homúnculo", v:2, esc:"Conjuración", t:"1 hora o ritual", alc:"3 m", c:"V, S, M", dur:"Instantáneo", cls:["Artífice"], ritual:true, d:"[Trad. no oficial] Invocas un homúnculo especial que te sirve y actúa tras tu turno."},
  {nombre:"Sordera/ceguera", v:2, esc:"Transmutación", t:"Acción", alc:"36 m", c:"V", dur:"1 minuto", cls:["Bardo", "Clérigo", "Hechicero", "Mago"], d:"Una criatura que puedas ver dentro del alcance deberá superar una tirada de salvación de Constitución o tendrá el estado de cegada o ensordecida (a tu elección) hasta que el conjuro termine. Al final de cada uno de sus turnos, el objetivo repite la tirada de salvación y, si tiene éxito, se librará del conjuro. Con un espacio de conjuro de nivel superior."},
  {nombre:"Sugestión", v:2, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, M", dur:"Conc., hasta 8 horas", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Sugieres un curso de acción (de no más de 25 palabras) a una criatura que puedas ver dentro del alcance y que te pueda oír y entender. La sugerencia tiene que parecer factible y no ser claramente dañina para el objetivo o sus aliados."},
  {nombre:"Telaraña", v:2, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Hechicero", "Mago", "Artífice"], d:"Conjuras una masa de telarañas pegajosas en un punto dentro del alcance. Las telarañas ocupan un cubo de 6 m de lado en ese espacio hasta que el conjuro termine. Las telarañas son terreno difícil y su interior se considera ligeramente oscuro."},
  {nombre:"Trepar cual arácnido", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Hechicero", "Mago", "Artífice"], d:"Hasta que el conjuro termine, una criatura voluntaria a la que toques gana la capacidad de moverse hacia arriba, hacia abajo y de lado por superficies verticales, así como por techos. Esta manera de moverse no requiere del uso de las manos, que quedan libres. Además, el objetivo obtiene una velocidad trepando igual a su velocidad. Con un espacio de conjuro de nivel superior."},
  {nombre:"Truco de la cuerda", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Mago", "Artífice"], d:"Tocas una cuerda, lo que hace que uno de sus extremos flote hacia arriba hasta que la cuerda se ponga perpendicular al suelo o toque un techo. En el extremo superior de la cuerda se abre un portal invisible de 0,9 m por 1,5 m, el cual conduce a un espacio extradimensional que dura hasta que el conjuro termine. Este espacio puede alcanzarse trepando por la cuerda, que puede recogerse o soltarse desde el interior."},
  {nombre:"Ver invisibilidad", v:2, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Hasta que termine el conjuro, ves a las criaturas y objetos que tengan el estado de invisibles como si fueran visibles y puedes ver en el Plano Etéreo. Las criaturas y objetos que haya en él tendrán un aspecto fantasmal."},
  {nombre:"Vigor arcano", v:2, esc:"Abjuración", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago", "Artífice"], d:"Gastas dados de PG para curarte, sumando tu modificador por aptitud mágica."},
  {nombre:"Visión en la oscuridad", v:2, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Hasta que el conjuro termine, una criatura voluntaria a la que toques tendrá visión en la oscuridad hasta 45 m."},
  {nombre:"Vínculo protector", v:2, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Clérigo", "Paladín"], d:"Tocas a otra criatura voluntaria y creas una conexión mística entre ella y tú hasta que el conjuro termine. Mientras el objetivo esté a 18 m o menos de ti, obtiene un bonificador de +1 a la CA y a las tiradas de salvación, así como resistencia a todo el daño. Sin embargo, cada vez que reciba daño, tú sufrirás la misma cantidad de daño."},
  {nombre:"Zona de la verdad", v:2, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"10 minutos", cls:["Bardo", "Clérigo", "Paladín"], d:"Creas una zona mágica que protege contra el engaño en una esfera de 4,5 m de radio centrada en un punto dentro del alcance. Hasta que el conjuro termine, una criatura que entre en la zona del conjuro por primera vez en un turno o comience su turno allí realizará una tirada de salvación de Carisma. Si la falla, no podrá decir una mentira voluntariamente mientras esté en el radio del conjuro."},
  // ── Nivel 3 ────────────────────────────────────────────
  {nombre:"Acelerar", v:3, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Elige a una criatura voluntaria que puedas ver dentro del alcance. Hasta que el conjuro termine, la velocidad del objetivo se duplica, gana un bonificador de +2 a su clase de armadura, tiene ventaja en tiradas de salvación de Destreza y consigue una segunda acción en cada uno de sus turnos."},
  {nombre:"Animar a los muertos", v:3, esc:"Nigromancia", t:"1 minuto", alc:"3 m", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Mago"], d:"Elige un montón de huesos o un cadáver de un humanoide Mediano o Pequeño dentro del alcance."},
  {nombre:"Arma elemental", v:3, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador", "Paladín", "Artífice"], d:"Un arma no mágica pasa a ser mágica: +1 al ataque y 1d4 extra de un tipo de daño elemental elegido."},
  {nombre:"Aura de vitalidad", v:3, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Paladín"], d:"Emanación de 9 m: cada turno puedes curar 2d6 PG a una criatura dentro."},
  {nombre:"Bola de fuego", v:3, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Una ráfaga brillante surge de ti hacia un punto de tu elección dentro del alcance y luego estalla con un rugido sordo en una explosión ardiente. Todas las criaturas situadas en una esfera de 6 m de radio centrada en ese punto harán una tirada de salvación de Destreza; sufrirán 8d6 de daño de fuego si la fallan o la mitad del daño si la superan."},
  {nombre:"Caminar sobre el agua", v:3, esc:"Transmutación", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"1 hora", cls:["Clérigo", "Druida", "Explorador", "Hechicero", "Artífice"], ritual:true, d:"Este conjuro concede la capacidad de moverse por encima de cualquier superficie líquida, como agua, ácido, barro, nieve, arenas movedizas o lava, como si se tratara de un suelo sólido inofensivo (aunque las criaturas que crucen lava derretida pueden seguir sufriendo daño por el calor). Hasta diez criaturas voluntarias que elijas dentro del alcance obtienen esta capacidad hasta que termine el conjuro."},
  {nombre:"Castigo cegador", v:3, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"1 minuto", cls:["Paladín"], d:"Tras acertar: 3d8 radiante extra y cegado (salvación de Constitución al final de sus turnos)."},
  {nombre:"Clarividencia", v:3, esc:"Adivinación", t:"10 minutos", alc:"1,5 km", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Clérigo", "Hechicero", "Mago"], d:"Creas un sensor invisible dentro del alcance en un lugar que conozcas (que hayas visitado o visto antes) o en un lugar obvio, aunque no lo conozcas (por ejemplo, tras una puerta, al girar una esquina o en una arboleda). Este sensor intangible e invulnerable permanecerá allí hasta que el conjuro termine. Cuando lances el conjuro, elige la vista o el oído."},
  {nombre:"Conjurar animales", v:3, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida", "Explorador"], d:"Conjuras espíritus de la naturaleza que aparecen como una manada Grande de animales espectrales e intangibles en un espacio sin ocupar que puedas ver dentro del alcance. La manada permanecerá hasta que el conjuro termine y puedes elegir la forma animal de los espíritus, como lobos, serpientes o aves. Tienes ventaja en las tiradas de salvación de Fuerza mientras estés a 1,5 m o menos de la manada."},
  {nombre:"Conjurar autómatas", v:3, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Espíritus autómatas que atacan a criaturas cercanas cada turno."},
  {nombre:"Conjurar descarga de proyectiles", v:3, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Explorador"], d:"Cono de armas espectrales: 5d8 del tipo del arma (salvación de Destreza, mitad)."},
  {nombre:"Contrahechizo", v:3, esc:"Abjuración", t:"Reacción", alc:"18 m", c:"S", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Intentas interrumpir a una criatura que esté lanzando un conjuro. La criatura hace una tirada de salvación de Constitución. Si la falla, el conjuro se disipa sin causar efecto alguno y la acción, acción adicional o reacción empleada para lanzarlo se desperdiciará. Si ese conjuro se lanzó con un espacio de conjuro, dicho espacio no se gastará."},
  {nombre:"Corcel fantasma", v:3, esc:"Ilusionismo", t:"1 minuto o un ritual", alc:"9 m", c:"V, S", dur:"1 hora", cls:["Mago"], ritual:true, d:"Una criatura equina cuasi real de tamaño Grande aparece en un espacio sin ocupar de tu elección dentro del alcance. Tú decides su aspecto y estará equipada con una silla, bocado y bridas. Cualquier equipo creado por el conjuro se desvanecerá en una bocanada de humo si se lleva a más de 3 m de la montura. Hasta que termine el conjuro, tú o una criatura de tu elección podéis montar el corcel."},
  {nombre:"Crear comida y agua", v:3, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Paladín", "Artífice"], d:"Creas 22,5 kg de comida y 120 l de agua potable en el suelo o en recipientes dentro del alcance, ideales para evitar los peligros de la desnutrición y la deshidratación. La comida es sosa pero nutritiva y tiene el aspecto de una comida de tu elección, mientras que el agua está limpia. La comida se estropea si no se consume en 24 horas."},
  {nombre:"Crecimiento vegetal", v:3, esc:"Transmutación", t:"Acción (sobrecrecimiento) u 8 horas (fertilización)", alc:"45 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Druida", "Explorador"], d:"Este conjuro infunde vitalidad en las plantas. El tiempo de lanzamiento que uses determina si el conjuro tiene un efecto de sobrecrecimiento o de enriquecimiento, descritos a continuación. Sobrecrecimiento. Elige un punto dentro del alcance. Todas las plantas en una esfera de 30 m de radio centrada en ese punto se volverán gruesas y frondosas."},
  {nombre:"Círculo mágico", v:3, esc:"Abjuración", t:"1 minuto", alc:"3 m", c:"V, S, M", dur:"1 hora", cls:["Brujo", "Clérigo", "Mago", "Paladín"], d:"Creas un cilindro de energía mágica de 3 m de radio y 6 m de altura centrado en un punto del suelo que puedas ver dentro del alcance. En los puntos de intersección entre el cilindro y el suelo o cualquier otra superficie aparecerán unas runas brillantes."},
  {nombre:"Desplazamiento", v:3, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Tira 1d6 al final de cada uno de tus turnos hasta que el conjuro termine. Si el resultado es 4–6, desapareces de tu plano de existencia actual y apareces en el Plano Etéreo (el conjuro termina al instante si ya estabas en ese plano). Mientras estás en el Plano Etéreo, puedes percibir lo que sucede en el plano del que procedes, que se muestra en distintos tonos de gris, pero no puedes ver nada que esté a más de 18 m."},
  {nombre:"Disipar magia", v:3, esc:"Abjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Explorador", "Hechicero", "Mago", "Paladín", "Artífice"], d:"Elige una criatura, un objeto o un efecto mágico dentro del alcance. Cualquier conjuro activo de nivel 3 o inferior presente en el objetivo termina. Para cada conjuro activo de nivel 4 o superior, haz una prueba de característica usando tu aptitud mágica (CD 10 más el nivel de ese conjuro). Si superas la tirada, el conjuro termina. Con un espacio de conjuro de nivel superior."},
  {nombre:"Don de lenguas", v:3, esc:"Adivinación", t:"Acción", alc:"Toque", c:"V, M", dur:"1 hora", cls:["Bardo", "Brujo", "Clérigo", "Hechicero", "Mago"], d:"Este conjuro permite a la criatura que toques comprender cualquier idioma hablado que oiga o lengua de signos que vea. Asimismo, cuando el objetivo se comunica oralmente o mediante signos, cualquier criatura que conozca al menos un idioma podrá entenderlo si lo escucha hablar o lo ve signar."},
  {nombre:"Escudo de cacofonía", v:3, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Hechicero", "Mago"], d:"Emanación de 3 m de trueno que daña a quien entre en ella."},
  {nombre:"Espíritus guardianes", v:3, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo"], d:"Unos espíritus protectores revolotean a tu alrededor en una emanación de 4,5 m hasta que el conjuro termine. Si tu alineamiento es bueno o neutral, su forma espectral parece angelical o feérica (a tu elección). Si es malvado, su forma es infernal. Cuando lanzas este conjuro, puedes elegir criaturas para que no les afecte. La velocidad de las demás criaturas se reducirá a la mitad en la emanación."},
  {nombre:"Fingir muerte", v:3, esc:"Nigromancia", t:"Acción o ritual", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Clérigo", "Druida", "Mago"], ritual:true, d:"Una criatura voluntaria parece muerta y gana resistencia a casi todo el daño."},
  {nombre:"Flecha de relámpago", v:3, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Explorador"], d:"Tu ataque con arma a distancia se vuelve un rayo: 4d8 de relámpago y 2d8 en área."},
  {nombre:"Forma gaseosa", v:3, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Hechicero", "Mago"], d:"Una criatura voluntaria a la que toques cambia de forma, junto con todo lo que lleve o vista, y se convierte en una niebla fina hasta que termine el conjuro. El conjuro termina para el objetivo si sus puntos de golpe se reducen a 0 o si emplea una acción de magia para ponerle fin."},
  {nombre:"Fundirse con la piedra", v:3, esc:"Transmutación", t:"Acción o ritual", alc:"Toque", c:"V, S", dur:"8 horas", cls:["Clérigo", "Druida", "Explorador"], ritual:true, d:"Entras en un objeto o una superficie de piedra lo suficientemente grande como para que tu cuerpo quepa dentro y tanto tú como tu equipo os fundís con la piedra hasta que termine el conjuro. Para ello, debes tocar la piedra. No queda nada de tu presencia visible ni que se pueda detectar mediante sentidos que no sean mágicos."},
  {nombre:"Glifo custodio", v:3, esc:"Abjuración", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado o se active", cls:["Bardo", "Clérigo", "Mago", "Artífice"], d:"Inscribes un glifo que liberará posteriormente un efecto mágico. Puedes hacerlo en una superficie (como una mesa o un trozo de un suelo) o en un objeto que se pueda cerrar (como un libro o un cofre) para ocultar dicho glifo. Este puede abarcar una zona de hasta 3 m de diámetro."},
  {nombre:"Hablar con las plantas", v:3, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"10 minutos", cls:["Bardo", "Druida", "Explorador"], d:"Insuflas una consciencia y una animación limitadas a las plantas en una emanación inmóvil de 9 m, lo que les otorga la capacidad de comunicarse contigo y obedecer órdenes sencillas que les des. Puedes preguntar a las plantas acerca de sucesos que hayan ocurrido en la zona del conjuro durante el último día y conseguir información sobre qué criaturas han pasado por allí, el clima y otras circunstancias."},
  {nombre:"Hablar con los muertos", v:3, esc:"Nigromancia", t:"Acción", alc:"3 m", c:"V, S, M", dur:"10 minutos", cls:["Bardo", "Clérigo", "Mago"], d:"Otorgas una apariencia de vida a un cadáver de tu elección dentro del alcance para que pueda responder a tus preguntas. El cadáver debe tener boca y el conjuro falla si la criatura difunta era un muerto viviente cuando falleció. El conjuro también falla si el cadáver ya ha sido el objetivo de este conjuro en los últimos 10 días. Hasta que el conjuro termine, puedes hacerle al cadáver hasta cinco preguntas."},
  {nombre:"Hambre de Hadar", v:3, esc:"Conjuración", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo"], d:"Esfera de oscuridad mágica y frío: 2d6 de frío al empezar turno y 2d6 ácido al terminarlo."},
  {nombre:"Imagen mayor", v:3, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Creas una imagen de un objeto, una criatura u otro tipo de fenómeno visible cuyas dimensiones no excedan las de un cubo de 6 m de lado. La imagen aparece en un sitio que puedas ver dentro del alcance y se mantiene hasta que termine el conjuro. Parece real e incluye sonidos, olores y temperatura apropiados para lo que se representa, pero no puede hacer daño ni provocar estados."},
  {nombre:"Imponer maldición", v:3, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Clérigo", "Mago"], d:"Tocas a una criatura, que deberá superar una tirada de salvación de Sabiduría o quedará maldecida hasta que el conjuro termine."},
  {nombre:"Indetectable", v:3, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Explorador", "Mago"], d:"Hasta que termine el conjuro, escondes a un objetivo que toques ante los conjuros de adivinación. Este puede ser una criatura voluntaria, o un lugar o un objeto que no midan más de 3 m en ninguna de sus dimensiones. El objetivo no podrá ser el objetivo de conjuros de adivinación ni podrá ser percibido mediante sensores mágicos de escudriñamiento."},
  {nombre:"Infundir Duda", v:3, esc:"Encantamiento", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Desventaja en las pruebas con d20 (Sabiduría)."},
  {nombre:"Invocar feérico", v:3, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Druida", "Explorador", "Mago"], d:"Invocas un espíritu feérico (alegre, burlón o enfurecido) que lucha a tu lado."},
  {nombre:"Invocar muerto viviente", v:3, esc:"Nigromancia", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Mago"], d:"Invocas un espíritu muerto viviente (esquelético, fantasmal o pútrido) que lucha a tu lado."},
  {nombre:"Lanza de plata de Laeral", v:3, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Hechicero", "Mago"], d:"Línea de 36 m: 3d10 de fuerza (Fuerza, mitad)."},
  {nombre:"Levantar maldición", v:3, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Clérigo", "Mago", "Paladín"], d:"Con tan solo tocar a una criatura o un objeto, eliminarás todas las maldiciones que le afecten. Si el objetivo es un objeto mágico maldito, la maldición permanecerá, pero este conjuro romperá la sintonización del objeto con el dueño, lo que le permitirá quitárselo o deshacerse de él."},
  {nombre:"Llamar al relámpago", v:3, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida"], d:"Una nube de tormenta aparece en un punto dentro del alcance que puedas ver por encima de ti. La nube adopta la forma de un cilindro de 3 m de altura y 18 m de radio. Cuando lances el conjuro, elige un punto que puedas ver bajo la nube y de ella caerá un relámpago hacia ese punto."},
  {nombre:"Luz DEL DÍA", v:3, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"1 hora", cls:["Clérigo", "Druida", "Explorador", "Hechicero", "Paladín"], d:"Hasta que el conjuro termine, una luz solar se extiende desde un punto dentro del alcance y llena una esfera de 18 m de radio. La zona que cubre es de luz brillante y emite una luz tenue 18 m más allá. Como alternativa, lanzas el conjuro sobre un objeto que no lleve o vista nadie, lo que hará que la luz solar llene una emanación de 18 m metros que se origina en él."},
  {nombre:"Manto del cruzado", v:3, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Paladín"], d:"Emanación de 9 m: aliados causan 1d4 radiante extra al acertar con armas o sin armas."},
  {nombre:"Muro de viento", v:3, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador"], d:"Un muro conformado por un intenso viento surge del suelo en un punto de tu elección dentro del alcance. Puedes formar un muro de hasta 15 m de longitud, 4,5 m de altura y 30 cm de grosor. Puedes darle a ese muro la forma que quieras, siempre que trace una ruta continua por el suelo, y durará hasta que termine el conjuro."},
  {nombre:"Nube apestosa", v:3, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Creas una esfera de gas nauseabundo y amarillento de 6 m de radio centrada en un punto dentro del alcance. La nube está muy oscura y permanece en el aire hasta que el conjuro termine o hasta que la disperse un viento fuerte (por ejemplo, el que crea ráfaga de viento)."},
  {nombre:"Palabra de curación en masa", v:3, esc:"Abjuración", t:"Acción adicional", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo"], d:"Hasta seis criaturas de tu elección que puedas ver dentro del alcance recuperan una cantidad de puntos de golpe igual a 2d4 más tu modificador por aptitud mágica. Con un espacio de conjuro de nivel superior. La curación aumenta en 1d4 por cada nivel por encima de 3 que tenga el espacio."},
  {nombre:"Patrón hipnótico", v:3, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Creas un patrón de colores que se retuercen en un cubo de 9 m de lado dentro del alcance. El patrón aparece un instante y se desvanece. Todas las criaturas de la zona que puedan ver el patrón deberán superar una tirada de salvación de Sabiduría o tendrán el estado de hechizadas hasta que termine el conjuro. Mientras estén hechizadas, las criaturas tendrán una velocidad de 0 y el estado de incapacitadas."},
  {nombre:"Pequeña choza de Leomund", v:3, esc:"Evocación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Mago"], ritual:true, d:"Una emanación de 3 m surge a tu alrededor y permanece estática hasta que termine el conjuro. El conjuro fallará al lanzarlo si la emanación no es lo bastante grande como para cubrir a todas las criaturas en su área. Las criaturas y los objetos que haya en la emanación cuando lances el conjuro pueden moverse por ella libremente. El resto de criaturas y objetos no pueden atravesarla."},
  {nombre:"Protección contra energía", v:3, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Clérigo", "Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Hasta que termine el conjuro, una criatura voluntaria a la que toques tendrá resistencia a un tipo de daño de tu elección: ácido, frío, fuego, relámpago o…"},
  {nombre:"Ralentizar", v:3, esc:"Transmutación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Alteras el tiempo alrededor de hasta seis criaturas de tu elección en un cubo de 12 m de lado dentro del alcance. Cada objetivo deberá superar una tirada de salvación de Sabiduría o se verá afectado hasta que termine el conjuro. Un objetivo afectado ve cómo su velocidad se reduce a la mitad, sufre un penalizador de −2 a la CA y a las tiradas de salvación de Destreza y no puede llevar a cabo reacciones."},
  {nombre:"Recado", v:3, esc:"Adivinación", t:"Acción", alc:"Ilimitado", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Mago"], d:"Envías un mensaje corto de 25 palabras o menos a una criatura que conozcas o a una criatura que te haya descrito alguien que la conozca. El objetivo escucha el mensaje en su mente, te reconoce como emisor si sabe quién eres y puede responder de manera similar inmediatamente. El conjuro permite que los objetivos comprendan el significado del mensaje."},
  {nombre:"Relámpago", v:3, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Un relámpago que forma una línea de 30 m de largo y 1,5 m de ancho surge de ti en la dirección que elijas. Todas las criaturas situadas en esa línea deberán hacer una tirada de salvación de Destreza; sufrirán 8d6 de daño de relámpago si la fallan o la mitad del daño si la superan. Con un espacio de conjuro de nivel superior. El daño aumenta en 1d6 por cada nivel por encima de 3 que tenga el espacio."},
  {nombre:"Respirar bajo el agua", v:3, esc:"Transmutación", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"24 horas", cls:["Druida", "Explorador", "Hechicero", "Mago", "Artífice"], ritual:true, d:"Este conjuro concede a hasta diez criaturas voluntarias que elijas dentro del alcance la capacidad de respirar bajo el agua hasta que el conjuro termine. Las criaturas afectadas también conservan su modo de respiración normal."},
  {nombre:"Revivir", v:3, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Tocas a una criatura que haya muerto en el último minuto. La criatura revive con 1 punto de golpe. Este conjuro no puede revivir a una criatura que haya muerto de vieja ni devolverle las partes del cuerpo que haya perdido."},
  {nombre:"Señal de esperanza", v:3, esc:"Abjuración", t:"Acción", alc:"9 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Clérigo"], d:"Elige cualquier cantidad de criaturas dentro del alcance. Hasta que el conjuro termine, todos los objetivos tienen ventaja en sus tiradas de salvación de Sabiduría y sus tiradas de salvación contra muerte, y también recuperan la cantidad máxima posible de puntos de golpe en cualquier curación."},
  {nombre:"Siesta", v:3, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"S, M", dur:"10 minutos", cls:["Artífice", "Bardo", "Hechicero", "Mago"], d:"[Trad. no oficial] Hasta tres criaturas voluntarias quedan inconscientes y descansan."},
  {nombre:"Terror", v:3, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Todas las criaturas situadas en un cono de 9 m deberán superar una tirada de salvación de Sabiduría o soltarán cualquier cosa que tengan agarrada y tendrán el estado de asustadas hasta que termine el conjuro. Una criatura asustada realizará la acción de correr en todos sus turnos para alejarse de ti por la ruta más segura, a menos que no haya por dónde huir."},
  {nombre:"Toque vampírico", v:3, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Hechicero", "Mago"], d:"El toque de tu mano envuelta en sombras puede absorber la fuerza vital de otros para curar tus heridas. Haz un ataque de conjuro cuerpo a cuerpo contra una criatura dentro del alcance. Si acierta, el objetivo sufrirá 3d6 de daño necrótico y tú recuperarás una cantidad de puntos de golpe igual a la mitad del daño necrótico infligido."},
  {nombre:"Tormenta de aguanieve", v:3, esc:"Conjuración", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Hasta que el conjuro termine, caerá aguanieve en un cilindro de 12 m de alto y 6 m de radio centrado en un punto que elijas dentro del alcance. La zona está muy oscura y las llamas desprotegidas que haya en ella se apagan. El suelo abarcado en el cilindro es terreno difícil."},
  {nombre:"Volar", v:3, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Hechicero", "Mago", "Artífice"], d:"Tocas a una criatura voluntaria. Hasta que el conjuro termine, el objetivo consigue una velocidad volando de 18 m y puede levitar. Cuando el conjuro termine, el objetivo caerá si aún está en el aire, excepto si puede detener la caída. Con un espacio de conjuro de nivel superior. Puedes hacer objetivo a una criatura adicional por cada nivel por encima de 3 que tenga el espacio."},
  // ── Nivel 4 ────────────────────────────────────────────
  {nombre:"Adivinación", v:4, esc:"Adivinación", t:"Acción o ritual", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Mago"], ritual:true, d:"Este conjuro te pone en contacto con un dios o sus sirvientes. Puedes hacer una pregunta sobre un objetivo, un suceso o una actividad específicos que ocurrirán en los próximos 7 días. Tu GM te dará una respuesta verdadera, que puede ser una frase corta o una rima críptica. El conjuro no tiene en cuenta ninguna circunstancia que pueda alterar la respuesta, como por ejemplo el lanzamiento de otros conjuros."},
  {nombre:"Asesino fantasmal", v:4, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Accedes a las pesadillas de una criatura a la que puedas ver dentro del alcance y creas una ilusión de sus miedos más profundos que solo ella puede ver. El objetivo hace una tirada de salvación de Sabiduría. Si la falla, sufrirá 4d10 de daño psíquico y tendrá desventaja en las pruebas de característica y en las tiradas de ataque hasta que termine el conjuro."},
  {nombre:"Aura de pureza", v:4, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Paladín"], d:"Emanación de 9 m: aliados con resistencia a veneno y ventaja contra varios estados."},
  {nombre:"Aura de vida", v:4, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Paladín"], d:"Un aura surge de ti en una emanación de 9 m hasta que el conjuro termine. Mientras permanezcáis dentro, tus aliados y tú tenéis resistencia al daño necrótico y no se podrán reducir vuestros puntos de golpe máximos. Si un aliado con 0 puntos de golpe comienza su turno en el aura, recupera 1 punto de golpe."},
  {nombre:"Castigo abrumador", v:4, esc:"Encantamiento", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Paladín"], d:"Tras acertar: 4d6 psíquico extra y aturdido hasta tu siguiente turno si falla Sabiduría."},
  {nombre:"Cofre oculto de Leomund", v:4, esc:"Conjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago", "Artífice"], d:"Ocultas un cofre y todo su contenido en el Plano Etéreo. Debes tocar el cofre y la réplica en miniatura que sirve como componente material del conjuro. El cofre puede contener hasta 0,34 m3 de material inerte (90 cm por 60 cm por 60 cm)."},
  {nombre:"Compulsión", v:4, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo"], d:"Todas las criaturas de tu elección que puedas ver dentro del alcance deberán superar una tirada de salvación de Sabiduría o tendrán el estado de hechizadas hasta que el conjuro termine. Mientras dure, puedes usar una acción adicional para designar una dirección horizontal respecto a ti."},
  {nombre:"Confusión", v:4, esc:"Encantamiento", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Hechicero", "Mago"], d:"Todas las criaturas situadas en una esfera de 3 m de radio centrada en un punto que elijas dentro del alcance deberán superar una tirada de salvación de Sabiduría o no podrán usar acciones adicionales ni reacciones y deberán tirar 1d10 al principio de cada uno de sus turnos para determinar su comportamiento ese turno. Para ello, consulta la tabla que se muestra a continuación."},
  {nombre:"Conjurar elementales menores", v:4, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida", "Mago"], d:"Conjuras espíritus de los Planos Elementales que revolotean a tu alrededor en una emanación de 4,5 m mientras dure el conjuro. Hasta que el conjuro termine, cualquier ataque que hagas causará 2d8 de daño adicional cuando aciertes a una criatura dentro de la emanación. Ese daño será de ácido, frío, fuego o relámpago (a tu elección cuando ataques)."},
  {nombre:"Conjurar seres del bosque", v:4, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida", "Explorador"], d:"Conjuras espíritus de la naturaleza que revolotean a tu alrededor en una emanación de 3 m hasta que el conjuro termine. Siempre que la emanación entre en el espacio de una criatura que puedas ver y siempre que una criatura que puedas ver entre en la emanación o termine su turno allí, puedes obligar a la criatura a hacer una tirada de salvación de Sabiduría."},
  {nombre:"Contragolpe", v:4, esc:"Abjuración", t:"Reacción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Reacción: reduces el daño sufrido y puedes devolverlo al atacante."},
  {nombre:"Controlar agua", v:4, esc:"Transmutación", t:"Acción", alc:"90 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Druida", "Mago"], d:"Hasta que el conjuro termine, controlas cualquier masa de agua que esté en un área de tu elección y con forma de cubo de hasta 30 m de lado, y usas uno de los siguientes efectos. Como acción de magia en tus siguientes turnos, puedes repetir el mismo efecto o elegir uno distinto. Abrir las aguas."},
  {nombre:"Destierro", v:4, esc:"Abjuración", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Clérigo", "Hechicero", "Mago", "Paladín"], d:"Una criatura que puedas ver dentro del alcance deberá superar una tirada de salvación de Carisma o se teletransportará a un semiplano inofensivo hasta que termine el conjuro. Mientras permanezca allí, tendrá el estado de incapacitada. Cuando el conjuro termine, el objetivo reaparecerá en el espacio que abandonó o en el espacio sin ocupar más c ercano si dicho espacio está ocupado."},
  {nombre:"Distancia Distorsionada", v:4, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Artífice", "Bardo", "Brujo", "Mago"], d:"[Trad. no oficial] Esfera ilusoria de 18 m que altera el movimiento de las criaturas."},
  {nombre:"Dominar bestia", v:4, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador", "Hechicero"], d:"Una bestia que puedas ver dentro del alcance deberá superar una tirada de salvación de Sabiduría o tendrá el estado de hechizada hasta que termine el conjuro. El objetivo tiene ventaja en la tirada si está luchando contra ti o tus aliados. Siempre que reciba daño, repetirá la tirada de salvación y, si tiene éxito, se librará del conjuro."},
  {nombre:"Enredadera", v:4, esc:"Conjuración", t:"Acción adicional", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador"], d:"Una enredadera ataca cuerpo a cuerpo, causa 4d8 contundente y arrastra o agarra al objetivo."},
  {nombre:"Escudo de fuego", v:4, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"10 minutos", cls:["Druida", "Hechicero", "Mago"], d:"Unas llamas tenues envuelven tu cuerpo hasta que termine el conjuro y emiten luz brillante en un radio de 3 m y luz tenue 3 m más allá. Las llamas te proporcionan un escudo cálido o un escudo frío, a tu elección. El escudo cálido te proporciona resistencia al daño de frío, mientras que el escudo frío te concede resistencia al daño de fuego."},
  {nombre:"Esfera elástica de Otiluke", v:4, esc:"Abjuración", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Mago", "Artífice"], d:"Una esfera destellante encierra a una criatura u objeto Grande o más pequeño dentro del alcance. Una criatura no voluntaria deberá superar una tirada de salvación de Destreza o quedará encerrada hasta que el conjuro termine."},
  {nombre:"Esfera vitriólica", v:4, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Señalas un lugar dentro del alcance y una bola resplandeciente de ácido de 30 cm de diámetro vuela hacia el punto escogido y explota en una esfera de 6 m de radio. Todas las criaturas situadas en esa zona realizan una tirada de salvación de Destreza. Si la fallan, recibirán 10d4 de daño de ácido y otros 5d4 de daño de ácido al final de su siguiente turno. Si la superan, solo sufren la mitad del daño inicial."},
  {nombre:"Estallido Purulento", v:4, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S", dur:"1 minuto", cls:["Druida", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Línea de 18 m: 4d10 necrótico y envenenado (Constitución)."},
  {nombre:"Fabricar", v:4, esc:"Transmutación", t:"10 minutos", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Mago", "Artífice"], d:"Conviertes materias primas en productos del mismo material. Por ejemplo, puedes fabricar un puente de madera a partir de unos árboles, una cuerda con un trozo de cáñamo o prendas usando lino o lana. Elige materias primas que puedas ver dentro del alcance."},
  {nombre:"Fuente de luz lunar", v:4, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Druida"], d:"Emites luz, tienes resistencia radiante y tus ataques causan 2d6 radiante extra; reacción para cegar."},
  {nombre:"Guarda contra la muerte", v:4, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"8 horas", cls:["Clérigo", "Paladín"], d:"Tocas a una criatura y le concedes cierta protección frente a la muerte. La primera vez que los puntos de golpe del objetivo fueran a reducirse a 0 antes de que el conjuro termine, en lugar de eso, se reducen a 1 y el conjuro termina. Si el conjuro sigue activo cuando el objetivo sufre un efecto que fuera a matarlo al instante sin c ausarle daño, se niega ese efecto y el conjuro termina."},
  {nombre:"Guardián de la fe", v:4, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V", dur:"8 horas", cls:["Clérigo"], d:"Un guardián espectral Grande aparece en un espacio sin ocupar que puedas ver dentro del alcance y levita sobre él hasta que termine el conjuro. El guardián ocupa ese espacio, es invulnerable y se muestra en una forma adecuada para tu deidad o panteón."},
  {nombre:"Hechizar monstruo", v:4, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S", dur:"1 hora", cls:["Bardo", "Brujo", "Druida", "Hechicero", "Mago"], d:"Una criatura que puedas ver dentro del alcance realiza una tirada de salvación de Sabiduría. La hace con ventaja si está luchando contra ti o tus aliados. Si la falla, tendrá el estado de hechizado hasta que el conjuro termine o hasta que tus aliados o tú le hagáis daño. La criatura hechizada es amistosa contigo, pero cuando el conjuro termine, sabrá que la hechizaste. Con un espacio de conjuro de nivel superior."},
  {nombre:"Insecto gigante", v:4, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida"], d:"Invocas una araña, una avispa o un ciempiés g igante (a tu elección cuando lanzas el conjuro). Se manifiesta en un espacio sin ocupar que puedas ver dentro del alcance y utiliza el perfil del insecto g igante. La forma que elijas determina ciertos aspectos de su perfil. La criatura desaparecerá si sus puntos de golpe se reducen a 0 o si el conjuro termina. La criatura se considera un aliado para tus aliados y para ti."},
  {nombre:"Invisibilidad mejorada", v:4, esc:"Ilusionismo", t:"Acción", alc:"Toque", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Una criatura a la que tocas tiene el estado de invisible hasta que el conjuro termine."},
  {nombre:"Invocar aberración", v:4, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Mago"], d:"Invocas un espíritu aberrante (azotamentes, contemplador o slaad) que lucha a tu lado."},
  {nombre:"Invocar autómata", v:4, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago", "Artífice"], d:"Invocas un espíritu autómata (arcilla, metal o piedra) que lucha a tu lado."},
  {nombre:"Invocar elemental", v:4, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador", "Mago"], d:"Invocas un espíritu elemental (agua, aire, fuego o tierra) que lucha a tu lado."},
  {nombre:"Libertad de movimiento", v:4, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Artífice"], d:"Tocas a una criatura voluntaria. Hasta que termine el conjuro, el movimiento del objetivo no se ve afectado por el terreno difícil y los conjuros y otros efectos mágicos no pueden reducir su velocidad ni hacer que tenga los estados de apresado o p aralizado. Además, el objetivo tiene una velocidad nadando igual a su velocidad."},
  {nombre:"Localizar criatura", v:4, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Mago", "Paladín"], d:"Describe o nombra una criatura que conozcas. Presientes la dirección en la que se encuentra dicha criatura si está a 300 m o menos de ti. Si la criatura se está moviendo, conoces la dirección de su movimiento."},
  {nombre:"Marchitar", v:4, esc:"Nigromancia", t:"Acción", alc:"9 m", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Druida", "Hechicero", "Mago"], d:"Una criatura a la que puedas ver dentro del alcance deberá hacer una tirada de salvación de Constitución; sufrirá 8d8 de daño necrótico si la falla o la mitad del daño si la supera. Las criaturas de tipo “planta” fallan automáticamente la tirada. Como alternativa, haz objetivo a una planta no mágica que no sea una criatura, como un árbol o un arbusto."},
  {nombre:"Marea de perdición", v:4, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Clérigo"], d:"Esfera de 6 m de niebla de oscuridad mágica que daña a quien esté dentro."},
  {nombre:"Mastín fiel de Mordenkainen", v:4, esc:"Conjuración", t:"Acción", alc:"9 m", c:"V, S, M", dur:"8 horas", cls:["Mago", "Artífice"], d:"Conjuras un perro guardián en un espacio sin ocupar que puedas ver dentro del alcance. El perro permanece hasta que el conjuro termine o hasta que os alejéis a más de 90 m. Solo tú puedes verlo y es intangible e invulnerable. Cuando una criatura Pequeña o de mayor tamaño se acerque a 9 m o menos de él sin decir la contraseña que especifiques al lanzar el conjuro, el mastín empezará a ladrar ruidosamente."},
  {nombre:"Moldear la piedra", v:4, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Mago", "Artífice"], d:"Tocas un objeto de piedra de tamaño Mediano o más pequeño, o una sección de piedra que no mida más de 1,5 m en cualquier dimensión, y lo moldeas como desees. Por ejemplo, podrías convertir una piedra grande en un arma, una estatua o un cofre, o crear un pasaje pequeño a través de una pared con un grosor de 1,5 m. También podrías transformar una puerta de piedra o su marco para dejarla sellada."},
  {nombre:"Muro de fuego", v:4, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Creas un muro de fuego en una superficie sólida dentro del alcance. Puedes formar un muro recto de hasta 18 m de longitud, 6 m de altura y 30 cm de grosor o un muro circular de hasta 6 m de diámetro, 6 m de altura y 30 cm de grosor. El muro es opaco y durará hasta que termine el conjuro."},
  {nombre:"Ojo arcano", v:4, esc:"Adivinación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago", "Artífice"], d:"Creas un ojo invisible e invulnerable dentro del alcance que levita hasta que el conjuro termine. Recibes mentalmente información visual desde el ojo, que puede mirar en cualquier dirección y tiene visión en la oscuridad hasta 9 m. Como acción adicional, puedes mover el ojo hasta 9 m en cualquier dirección."},
  {nombre:"Piel pétrea", v:4, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador", "Hechicero", "Mago", "Artífice"], d:"Hasta que el conjuro termine, una criatura voluntaria a la que toques tiene resistencia al daño contundente, cortante y perforante."},
  {nombre:"Polimorfar", v:4, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Druida", "Hechicero", "Mago"], d:"Intentas transformar en una bestia a una c riatura que puedas ver dentro del alcance. El objetivo debe superar una tirada de salvación de Sabiduría o adoptará la forma de una bestia hasta que t ermine el conjuro. Esa forma puede ser la de cualquier bestia que elijas y cuyo valor de desafío sea igual o menor que el del objetivo (o que el nivel del objetivo si este no tiene un valor de desafío)."},
  {nombre:"Puerta dimensional", v:4, esc:"Conjuración", t:"Acción", alc:"150 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Te teletransportas a una ubicación dentro del alcance y llegas exactamente al sitio deseado. Puede ser un lugar que tengas a la vista, uno que logres visualizar o uno que puedas describir indicando la distancia y la dirección, como “60 m en línea recta hacia abajo” o “90 m hacia arriba y hacia el noroeste en un ángulo de 45 grados”. También puedes teletransportar contigo a una criatura voluntaria."},
  {nombre:"Sanctasanctórum privado de Mordenkainen", v:4, esc:"Abjuración", t:"10 minutos", alc:"36 m", c:"V, S, M", dur:"24 horas", cls:["Mago", "Artífice"], d:"Haces que una zona dentro del alcance sea mágicamente segura. Esta zona es un cubo que puede tener un tamaño desde tan solo 1,5 m de lado a hasta 30 m y permanecerá hasta que el conjuro termine."},
  {nombre:"Tentáculos negros de Evard", v:4, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Mago"], d:"Unos tentáculos color ébano que se retuercen llenan un cuadrado en el suelo de 6 m de lado que puedas ver dentro del alcance. Hasta que termine el conjuro, estos tentáculos convertirán la zona en terreno difícil. Todas las criaturas situadas en esa zona hacen una tirada de salvación de Fuerza. Si la fallan, sufrirán 3d6 de daño contundente y tendrán el estado de apresadas hasta que el conjuro termine."},
  {nombre:"Terreno alucinatorio", v:4, esc:"Ilusionismo", t:"10 minutos", alc:"90 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Brujo", "Druida", "Mago"], d:"Haces que un terreno natural en un cubo de 45 m de lado dentro del alcance tenga el aspecto, los sonidos y los olores de otro tipo de terreno natural. Por ejemplo, puedes hacer que un campo abierto o una carretera se parezcan a un pantano, una colina, una grieta u otro tipo de terreno difícil o infranqueable."},
  {nombre:"Tormenta de fuego mágico", v:4, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago"], d:"Pilar de fuego mágico en un cilindro de 6 m que daña a quien esté en él."},
  {nombre:"Tormenta de hielo", v:4, esc:"Evocación", t:"Acción", alc:"90 m", c:"V, S, M", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago"], d:"Una granizada cae en un cilindro de 6 m de radio y 12 m de altura centrado en un punto dentro del alcance. Todas las criaturas situadas en el cilindro hacen una tirada de salvación de Destreza; sufrirán 2d10 de daño contundente y 4d6 de daño de frío si la fallan o la mitad del daño si la superan. Las bolas de granizo convierten el suelo del cilindro en terreno difícil hasta el final de tu siguiente turno."},
  {nombre:"Zona de Amistad", v:4, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V, S", dur:"10 minutos", cls:["Bardo", "Brujo"], d:"[Trad. no oficial] Emanación de 18 m: al influir en criaturas, tratas un 9 o menos en el d20 como 10."},
  // ── Nivel 5 ────────────────────────────────────────────
  {nombre:"Alterar los recuerdos", v:5, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Intentas modificar los recuerdos de otra criatura. Una criatura que puedas ver dentro del alcance realiza una tirada de salvación de Sabiduría. Si estás luchando contra ella, tendrá ventaja en la tirada. Si la falla, tendrá el estado de hechizada hasta que termine el conjuro."},
  {nombre:"Alzar a los muertos", v:5, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Paladín"], d:"Con un toque, revives a una criatura que no lleve más de 10 días muerta y que no fuera un muerto viviente cuando falleció. La criatura vuelve a la vida con 1 punto de golpe. El conjuro también neutraliza cualquier veneno que afectase a la criatura en el momento de su muerte. Este conjuro cierra todas las heridas mortales, pero no devuelve las partes del cuerpo que faltan."},
  {nombre:"Animar objetos", v:5, esc:"Transmutación", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago", "Artífice"], d:"Tus órdenes hacen que los objetos cobren vida. Elige una cantidad de objetos no mágicos dentro del alcance que no vista ni lleve nadie, que no estén fijos en una superficie y que no sean Gargantuescos. La cantidad máxima de objetos es igual a tu modificador por aptitud mágica."},
  {nombre:"Apariencia", v:5, esc:"Ilusionismo", t:"Acción", alc:"9 m", c:"V, S", dur:"8 horas", cls:["Bardo", "Hechicero", "Mago"], d:"Le das una apariencia ilusoria a cada criatura de tu elección que puedas ver dentro del alcance. Un objetivo no voluntario puede hacer una tirada de salvación de Carisma y, si la supera, el conjuro no le afectará. Puedes dar la misma apariencia o una distinta a cada objetivo, así como cambiar el aspecto de sus cuerpos y equipo."},
  {nombre:"Atadura planar", v:5, esc:"Abjuración", t:"1 hora", alc:"18 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Mago"], d:"Intentas obligar a un celestial, un elemental, un feérico o un infernal a servirte. La criatura debe estar dentro del alcance durante todo el tiempo de lanzamiento del conjuro (por lo general, primero se invoca a la criatura en el centro de un conjuro círculo mágico invertido para atraparla mientras se lanza el conjuro)."},
  {nombre:"Avalancha de Energía Negativa", v:5, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, M", dur:"Instantáneo", cls:["Brujo", "Mago"], d:"[Trad. no oficial] 3d10 + 25 necrótico (Constitución, mitad); a los muertos vivientes los cura."},
  {nombre:"Capa lunar de Alustriel", v:5, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Druida", "Explorador", "Mago"], d:"Emanación de 6 m: cobertura media y resistencias; puedes ponerle fin para curar o liberar."},
  {nombre:"Caparazón antivida", v:5, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Druida"], d:"Un aura se extiende alrededor de ti en una emanación de 3 m hasta que el conjuro termine. El aura impide que las criaturas que no sean autómatas o muertos vivientes penetren total o parcialmente en ella, pero sí que pueden lanzar conjuros o realizar ataques con armas a distancia o de gran alcance a través de la barrera. Si tu movimiento obliga a que una criatura afectada atraviese la barrera, el conjuro termina."},
  {nombre:"Carcaj veloz", v:5, esc:"Transmutación", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Explorador"], d:"Como acción adicional, dos ataques con arma de flechas o virotes; la munición se crea sola."},
  {nombre:"Castigo desterrador", v:5, esc:"Conjuración", t:"Acción adicional", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Paladín"], d:"Tras acertar: 5d10 de fuerza extra; si queda con 50 PG o menos, puede ser desterrado (Carisma)."},
  {nombre:"Comunión", v:5, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V, S, M", dur:"1 minuto", cls:["Clérigo"], ritual:true, d:"Te pones en contacto con una deidad o con un representante divino y le haces hasta tres preguntas que se puedan responder con sí o no. Tienes que realizar las preguntas antes de que el conjuro termine y recibirás una respuesta correcta a cada una de ellas. Los seres divinos no tienen por qué ser omniscientes, por lo que si la deidad no tiene i nformación sobre lo que le preguntas, puede responderte “ambiguo”."},
  {nombre:"Comunión con la naturaleza", v:5, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Druida", "Explorador"], ritual:true, d:"Comulgas con espíritus de la naturaleza y obtienes información sobre la zona circundante. En exteriores, el conjuro te proporciona información de la zona a 4,5 km a tu alrededor. En cavernas y otros entornos naturales subterráneos, el radio se ve limitado a 90 m. El conjuro no funciona en lugares en los que la naturaleza ha sido sustituida por construcciones, como castillos y asentamientos."},
  {nombre:"Conjurar elemental", v:5, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida", "Mago"], d:"Invocas un espíritu Grande e intangible de los Planos Elementales, que aparece en un espacio sin ocupar dentro del alcance."},
  {nombre:"Conjurar lluvia de flechas", v:5, esc:"Conjuración", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Explorador"], d:"Lluvia de armas espectrales en un cilindro: 8d8 del tipo del arma (Destreza, mitad)."},
  {nombre:"Cono de frío", v:5, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Druida", "Hechicero", "Mago"], d:"Emites una ráfaga de aire helado. Todas las criaturas situadas en un cono de 18 m que se origina en ti hacen una tirada de salvación de Constitución; sufrirán 8d8 de daño de frío si la fallan o la mitad de daño si la superan. Si una criatura muere a causa de este conjuro, se convertirá en una estatua congelada hasta que se descongele. Con un espacio de conjuro de nivel superior."},
  {nombre:"Conocer las leyendas", v:5, esc:"Adivinación", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Mago"], d:"Nombra o describe a una persona, un lugar o un objeto famosos. El conjuro traerá a tu mente un breve resumen de la información relevante sobre lo nombrado, que describe tu GM. Esta información pueden ser detalles importantes, revelaciones simpáticas o incluso conocimiento secreto que no es de dominio público. Cuanta más información tengas ya sobre esa cosa, más precisa y detallada será la que consigas."},
  {nombre:"Consagrar", v:5, esc:"Abjuración", t:"24 horas", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Clérigo"], d:"Tocas un punto e impregnas una zona a su alrededor con poder sagrado o impío. El área puede tener un radio de hasta 18 m y el conjuro falla si el radio incluye cualquier zona que ya esté bajo el efecto de consagrar. La zona afectada tiene los siguientes efectos. Protección sagrada."},
  {nombre:"Contactar con otro plano", v:5, esc:"Adivinación", t:"1 minuto o un ritual", alc:"Lanzador", c:"V", dur:"1 minuto", cls:["Brujo", "Mago"], ritual:true, d:"Contactas mentalmente con un semidiós, el espíritu de un erudito muerto hace tiempo o cualquier otra entidad ilustrada de otro plano. Contactar con esta inteligencia sobrenatural puede hacer añicos tu mente. Cuando lances este conjuro, haz una tirada de salvación de Inteligencia con CD 15. Si superas la tirada, puedes hacerle a la entidad hasta cinco preguntas, que debes realizar antes de que el conjuro termine."},
  {nombre:"Contagio", v:5, esc:"Nigromancia", t:"Acción", alc:"Toque", c:"V, S", dur:"7 días", cls:["Clérigo", "Druida"], d:"Tu toque causa un contagio mágico. El objetivo debe superar una tirada de salvación de Constitución o sufrirá 11d8 de daño necrótico y tendrá el estado de envenenado. Además, elige una característica cuando lances el conjuro. Mientras esté envenenado, el objetivo tendrá desventaja en las tiradas de salvación que haga con la característica elegida."},
  {nombre:"Creación", v:5, esc:"Ilusionismo", t:"1 minuto", alc:"9 m", c:"V, S, M", dur:"Especial", cls:["Hechicero", "Mago", "Artífice"], d:"Tomas hebras de sombra del Páramo Sombrío para crear un objeto dentro del alcance. Puede ser un objeto de materia vegetal (tela, cuerda, madera o algo similar) o mineral (piedra, cristal, metal o algo similar). El objeto no puede ser mayor que un cubo de 1,5 m de lado y debe tener una forma y un material que hayas visto. La duración del conjuro depende del material del objeto, como se muestra en la tabla “Materiales”."},
  {nombre:"Curar heridas en masa", v:5, esc:"Abjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida"], d:"Una ola de energía curativa brota de un punto que puedas ver dentro del alcance. Elige a hasta seis criaturas en una esfera de 9 m de radio centrada en ese punto. Cada objetivo recupera una cantidad de puntos de golpe igual a 5d8 más tu modificador por aptitud mágica. Con un espacio de conjuro de nivel superior. La curación aumenta en 1d8 por cada nivel por encima de 5 que tenga el espacio."},
  {nombre:"Círculo de poder", v:5, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Mago", "Paladín", "Artífice"], d:"Emanación de 9 m: ventaja contra conjuros y efectos mágicos; con éxito en salvación de mitad de daño, no sufre daño."},
  {nombre:"Círculo de teletransportación", v:5, esc:"Conjuración", t:"1 minuto", alc:"3 m", c:"V, M", dur:"1 asalto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Mientras lanzas el conjuro, trazas en el suelo un círculo de 1,5 m de radio en el cual inscribes sellos que vinculan tu ubicación con un círculo de teletransportación permanente de tu elección cuya secuencia de sellos conozcas y que esté en el mismo plano de existencia que tú. En el círculo dibujado aparecerá un portal brillante que permanecerá abierto hasta el final de tu siguiente turno."},
  {nombre:"Despertar", v:5, esc:"Transmutación", t:"8 horas", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Druida"], d:"Dedicas el tiempo de lanzamiento a trazar surcos mágicos dentro de una piedra preciosa y luego tocas al objetivo, que debe ser una criatura de tipo “bestia” o “planta” con una puntuación de Inteligencia de 3 o menos o una planta natural que no sea una criatura. El objetivo obtiene una Inteligencia de 10 y la capacidad de hablar un idioma que conoces."},
  {nombre:"Disipar el bien y el mal", v:5, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Paladín"], d:"Hasta que termine el conjuro, celestiales, elementales, feéricos, infernales y muertos vivientes tendrán desventaja en las tiradas de ataque contra ti. Puedes poner fin al conjuro anticipadamente si usas cualquiera de las siguientes funciones especiales. Despido. Como acción de magia, haces objetivo a una criatura que puedas ver a 1,5 m o menos de ti que tenga uno de los tipos de criatura anteriores."},
  {nombre:"Dominar persona", v:5, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Mago"], d:"Un humanoide que puedas ver dentro del alcance deberá superar una tirada de salvación de Sabiduría o tendrá el estado de hechizado hasta que termine el conjuro. El objetivo tiene ventaja en la tirada si está luchando contra ti o tus aliados. Siempre que reciba daño, repetirá la tirada de salvación y, si tiene éxito, se librará del conjuro."},
  {nombre:"Emanación elemental de Songal", v:5, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Te impregnas de poder de los genios: resistencia elemental y otros beneficios."},
  {nombre:"Enervación", v:5, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] 6d8 necrótico (Destreza) y sigue drenando cada turno."},
  {nombre:"Engañar", v:5, esc:"Ilusionismo", t:"Acción", alc:"Lanzador", c:"S", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Mago"], d:"Obtienes el estado de invisible al mismo tiempo que un doble ilusorio de ti aparece en tu sitio. El doble permanece hasta que termine el conjuro, pero la invisibilidad acaba de inmediato después de que hagas una tirada de ataque, causes daño o lances un conjuro."},
  {nombre:"Enlace telepático de Rary", v:5, esc:"Adivinación", t:"Acción o ritual", alc:"9 m", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Mago"], ritual:true, d:"Forjas un enlace telepático entre hasta ocho criaturas voluntarias de tu elección dentro del alcance y las vinculas psíquicamente unas con otras hasta que termine el conjuro. Las criaturas que no pueden comunicarse mediante idiomas no se ven afectadas. Hasta que el conjuro termine, los objetivos se pueden comunicar telepáticamente usando el enlace, tanto si comparten idioma como si no."},
  {nombre:"Ensueño", v:5, esc:"Ilusionismo", t:"1 minuto", alc:"Especial", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Brujo", "Mago"], d:"Elige como objetivo a una criatura que conozcas en el mismo plano de existencia. Una criatura voluntaria a la que toques o tú entraréis en un estado de trance y serviréis de mensajero onírico. Mientras esté en el trance, el mensajero tendrá el estado de incapacitado y una velocidad de 0."},
  {nombre:"Escudriñar", v:5, esc:"Adivinación", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Bardo", "Brujo", "Clérigo", "Druida", "Mago"], d:"Puedes ver y oír a una criatura de tu elección que esté en el mismo plano de existencia que tú. El objetivo hace una tirada de salvación de Sabiduría, modificada en función de lo bien que conozcas al objetivo y el tipo de conexión física que tengas con él (consulta las tablas más adelante). El objetivo desconoce contra qué hace la tirada de salvación; solo sabe que siente intranquilidad."},
  {nombre:"Estática sináptica", v:5, esc:"Encantamiento", t:"Acción", alc:"36 m", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Esfera de 6 m: 8d6 psíquico (Inteligencia, mitad) y penalizador de 1d6 a ataques y pruebas."},
  {nombre:"Geas", v:5, esc:"Encantamiento", t:"1 minuto", alc:"18 m", c:"V", dur:"30 días", cls:["Bardo", "Clérigo", "Druida", "Mago", "Paladín"], d:"Das una orden verbal a una criatura que puedas ver dentro del alcance y la obligas a llevar a cabo un cometido o le impides realizar una acción o actividad, según desees. El objetivo deberá superar una tirada de salvación de Sabiduría o tendrá el estado de hechizado hasta que termine el conjuro. El objetivo la superará automáticamente si no entiende la orden."},
  {nombre:"Golpe de viento acerado", v:5, esc:"Conjuración", t:"Acción", alc:"9 m", c:"S, M", dur:"Instantáneo", cls:["Explorador", "Mago"], d:"Ataques de conjuro contra hasta cinco criaturas: 6d10 de fuerza cada uno; luego te teletransportas."},
  {nombre:"Golpe flamígero", v:5, esc:"Evocación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo"], d:"Una columna de fuego brillante ruge desde el cielo. Todas las criaturas en un cilindro de 3 m de radio y 12 m de altura centrado en un punto dentro del alcance realizan una tirada de salvación de Destreza; sufrirán 5d6 de daño de fuego y 5d6 de daño radiante si la fallan o la mitad de daño si la superan. Con un espacio de conjuro de nivel superior."},
  {nombre:"Inmovilizar monstruo", v:5, esc:"Encantamiento", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Elige a una criatura que puedas ver dentro del alcance. El objetivo deberá superar una tirada de salvación de Sabiduría o tendrá el estado de paralizado hasta que termine el conjuro. Al final de cada uno de sus turnos, el objetivo repite la tirada de salvación y, si tiene éxito, se librará del conjuro. Con un espacio de conjuro de nivel superior."},
  {nombre:"Invocar celestial", v:5, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Clérigo", "Paladín"], d:"Invocas un espíritu celestial (defensor o vengador) que lucha a tu lado."},
  {nombre:"Invocar dragón", v:5, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago"], d:"Invocas el espíritu de un dragón, que se manifiesta en un espacio sin ocupar que puedas ver dentro del alcance y usa el perfil del espíritu dracónico. La criatura desaparecerá si sus puntos de golpe se reducen a 0 o si el conjuro termina. La criatura se considera un aliado para tus aliados y para ti."},
  {nombre:"Invocar Planta", v:5, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Explorador"], d:"[Trad. no oficial] Invocas un espíritu vegetal (hongo, árbol o enredadera)."},
  {nombre:"Linterna Espiritual", v:5, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"10 minutos", cls:["Artífice", "Clérigo", "Brujo", "Mago"], d:"[Trad. no oficial] Linterna que atrapa fragmentos de alma de los enemigos que mueren."},
  {nombre:"Lucubración de Mordenkainen", v:5, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Mago"], d:"[Trad. no oficial] Recuperas hasta dos espacios de conjuro gastados de nivel 2 o inferior."},
  {nombre:"Mano de Bigby", v:5, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago", "Artífice"], d:"Creas una mano de energía mágica brillante de tamaño Grande en un espacio sin ocupar que puedas ver dentro del alcance. Esta mano durará hasta que el conjuro termine y estará bajo tus órdenes, imitando los movimientos de tu propia mano. La mano es un objeto con una CA de 20 y una cantidad de puntos de golpe igual a tus puntos de golpe máximos. Si sus puntos de golpe se reducen a 0, el conjuro termina."},
  {nombre:"Muro de fuerza", v:5, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Un muro de fuerza invisible surge de la nada en un punto de tu elección dentro del alcance. Este muro adopta la orientación que tú elijas y puede ser tanto una barrera horizontal o vertical como estar situado en ángulo. También puede flotar o estar apoyado en una superficie sólida."},
  {nombre:"Muro de piedra", v:5, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida", "Hechicero", "Mago", "Artífice"], d:"Un muro no mágico de piedra sólida brota en un punto de tu elección dentro del alcance. Tiene 15 cm de grosor y está compuesto de 10 paneles de 3 m por 3 m. Cada panel debe estar adyacente a otro panel. Como alternativa, puedes crear paneles de 3 m por 6 m cuyo grosor sea solo de 7,5 cm. Al aparecer, si el muro atraviesa el espacio de una criatura, esta es empujada hacia un lado del muro (tú eliges cuál)."},
  {nombre:"Nube aniquiladora", v:5, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Hechicero", "Mago"], d:"Creas una esfera de una niebla amarillo-verdosa de 6 m de radio centrada en un punto dentro del alcance. La niebla dura hasta que el conjuro termine o hasta que la disperse un viento intenso (por ejemplo, el que crea ráfaga de viento), lo que pondrá fin al conjuro. La zona que ocupa está muy oscura."},
  {nombre:"Ola destructora", v:5, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Paladín"], d:"Emanación de 9 m: 5d6 trueno y 5d6 radiante o necrótico, y derribo (Constitución)."},
  {nombre:"Oleadas de Cansancio", v:5, esc:"Nigromancia", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Cono de 18 m de luz gris que provoca cansancio (Constitución)."},
  {nombre:"Pasamuros", v:5, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"1 hora", cls:["Mago"], d:"Aparece un pasaje en un punto que puedas ver en una superficie de madera, yeso o piedra (como una pared, un techo o un suelo) dentro del alcance y se mantiene hasta que termine el conjuro."},
  {nombre:"Paso arbóreo", v:5, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Explorador"], d:"Obtienes la capacidad de entrar en un árbol y moverte desde dentro al interior de otro árbol del mismo tipo que esté a 150 m o menos. Ambos árboles tienen que estar vivos y ser al menos del mismo tamaño que tú. Para entrar en un árbol debes gastar 1,5 m de movimiento."},
  {nombre:"Plaga de insectos", v:5, esc:"Conjuración", t:"Acción", alc:"90 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Clérigo", "Druida", "Hechicero"], d:"Un enjambre de langostas llena una esfera de 6 m de radio centrada en un punto de tu elección dentro del alcance. Permanece hasta que termine el conjuro y la zona se considera ligeramente oscura y terreno difícil. Cuando aparezca el enjambre, todas las criaturas dentro de él harán una tirada de salvación de Constitución; sufrirán 4d10 de daño perforante si la fallan o la mitad del daño si la superan."},
  {nombre:"Presencia regia de Yolande", v:5, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Emanación de 3 m: 4d6 psíquico (Sabiduría) y empuje a quien entre o termine el turno en ella."},
  {nombre:"Reencarnar", v:5, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Druida"], d:"Tocas a un humanoide muerto o una parte de sus restos. Siempre que la criatura no lleve muerta más de 10 días, el conjuro forma un nuevo c uerpo y llama al alma para que entre en él. Tira 1d10 y consulta la tabla a continuación para determinar la especie del cuerpo, o bien tu GM elige otra especie jugable."},
  {nombre:"Restablecimiento mayor", v:5, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida", "Explorador", "Paladín", "Artífice"], d:"Tocas a una criatura y eliminas mágicamente uno de los siguientes efectos de ella: • 1 nivel de cansancio. • Los estados de hechizado o petrificado. • Una maldición, incluida la sintonización del objetivo con un objeto mágico maldito. • Cualquier reducción de una de las puntuaciones de característica del objetivo. • Cualquier reducción de los puntos de golpe máximos del…"},
  {nombre:"Suelo Sepulcral", v:5, esc:"Nigromancia", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Brujo", "Mago"], d:"[Trad. no oficial] Manos esqueléticas: terreno difícil y daño en la zona."},
  {nombre:"Telequinesis", v:5, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Hechicero", "Mago"], d:"Obtienes la capacidad de mover o manipular criaturas u objetos con la mente. Cuando lanzas este conjuro y como acción de magia en tus siguientes hasta que termine el conjuro, puedes imponer tu voluntad sobre una criatura o un objeto que puedas ver dentro del alcance y provocar el efecto correspondiente de los indicados debajo. Puedes afectar al mismo objetivo cada asalto o elegir uno nuevo cada vez."},
  {nombre:"Tormenta resplandeciente de Jallarzi", v:5, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Mago"], d:"Cilindro de luz y truenos: cegados y ensordecidos, 2d10 radiante y 2d10 de trueno por turno."},
  // ── Nivel 6 ────────────────────────────────────────────
  {nombre:"Aliado planar", v:6, esc:"Conjuración", t:"10 minutos", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"Suplicas la ayuda de una entidad de otro mundo, la cual debe resultarte conocida: un dios, un príncipe demonio u otro ser con poder cósmico. Esa entidad enviará a un celestial, un elemental o un infernal que le sea leal para ayudarte, criatura que aparecerá en un espacio sin ocupar dentro del alcance. Si sabes el nombre de una criatura específica, puedes pronunciarlo cuando lances el conjuro para solicitar a esa…"},
  {nombre:"Baile irresistible de Otto", v:6, esc:"Encantamiento", t:"Acción", alc:"9 m", c:"V", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Una criatura que puedas ver dentro del alcance debe hacer una tirada de salvación de Sabiduría. Si la supera, el objetivo bailará de forma cómica hasta el final de su siguiente turno y utilizará todo su movimiento para bailar en el sitio. Si la falla, tendrá el estado de hechizado hasta que termine el conjuro."},
  {nombre:"Barrera de cuchillas", v:6, esc:"Evocación", t:"Acción", alc:"27 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Clérigo"], d:"Creas un muro de cuchillas giratorias hechas de energía mágica, que aparecerá dentro del alcance y durará hasta que termine el conjuro. Creas un muro recto de hasta 30 m de longitud, 6 m de altura y 1,5 m de grosor o un muro circular de hasta 18 m de diámetro, 6 m de altura y 1,5 m de grosor. El muro proporciona cobertura tres cuartos y su espacio es terreno difícil."},
  {nombre:"Caldero burbujeante de Tasha", v:6, esc:"Conjuración", t:"Acción", alc:"1,5 m", c:"V, S, M", dur:"10 minutos", cls:["Brujo", "Mago"], d:"Creas un caldero del que se sacan copias de una poción común que poseas."},
  {nombre:"Conjurar feérico", v:6, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Druida"], d:"Conjuras un espíritu Mediano de los Parajes Feéricos en un espacio sin ocupar que puedas ver dentro del alcance. El espíritu dura hasta que termine el conjuro y toma la forma de una criatura feérica de tu elección. Cuando aparezca, puedes hacer un ataque de conjuro cuerpo a cuerpo contra una criatura a 1,5 m o menos de él."},
  {nombre:"Contingencia", v:6, esc:"Abjuración", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"10 días", cls:["Mago"], d:"Elige un conjuro de nivel 5 o inferior que puedas lanzar, que tenga un tiempo de lanzamiento de una acción y que te permita elegirte como objetivo. Lanzas el conjuro (llamado “conjuro c ontingente”) como parte del lanzamiento de contingencia y gastas los espacios de conjuro de ambos, pero el conjuro contingente no tiene efecto en ese momento, sino que se activa cuando se produce una condición determinada."},
  {nombre:"Crear muerto viviente", v:6, esc:"Nigromancia", t:"1 minuto", alc:"3 m", c:"V, S, M", dur:"Instantáneo", cls:["Brujo", "Clérigo", "Mago"], d:"Solo puedes lanzar este conjuro por la noche. Elige hasta tres cadáveres de humanoides de tamaño Mediano o Pequeño dentro del alcance. Cada uno se convierte en un gul bajo tu control (consulta el capítulo “Monstruos” para ver su perfil)."},
  {nombre:"Curar", v:6, esc:"Abjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida"], d:"Elige a una criatura que puedas ver dentro del alcance. Una energía positiva la recorre y hace que recupere 70 puntos de golpe. El conjuro también elimina los estados de cegado, ensordecido y envenenado del objetivo. Con un espacio de conjuro de nivel superior. La curación aumenta en 10 por cada nivel por encima de 6 que tenga el espacio."},
  {nombre:"Círculo de muerte", v:6, esc:"Nigromancia", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Una energía negativa se propaga en un radio de 18 m desde un punto que elijas dentro del alcance. Todas las criaturas situadas en la zona realizan una tirada de salvación de Constitución; sufrirán 8d8 de daño necrótico si la fallan o la mitad del daño si la superan. Con un espacio de conjuro de nivel superior. El daño aumenta en 2d8 por cada nivel por encima de 6 que tenga el espacio."},
  {nombre:"Dañar", v:6, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"Desatas una magia virulenta sobre una criatura que puedas ver dentro del alcance. El objetivo hace una tirada de salvación de Constitución. Si la falla, sufre 14d6 de daño necrótico y sus puntos de golpe máximos se reducen en una cantidad igual al daño necrótico recibido. Si la supera, recibirá solo la mitad de daño. Este conjuro no puede reducir los puntos de golpe máximos del objetivo a menos de 1."},
  {nombre:"De la carne a la piedra", v:6, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Intentas convertir en piedra a una criatura que puedas ver dentro del alcance. El objetivo hace una t irada de salvación de Constitución. Si la falla, tendrá el estado de apresado hasta que el conjuro termine. Si la supera, su velocidad será 0 hasta el principio de tu siguiente turno. Los autómatas superan automáticamente la tirada de salvación."},
  {nombre:"Desintegrar", v:6, esc:"Transmutación", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Lanzas un rayo verde hacia un objetivo que puedas ver dentro del alcance. El objetivo puede ser una criatura, un objeto no mágico o una creación de fuerza mágica, como una pared creada por muro de fuerza. Una criatura que sea objetivo de este conjuro deberá hacer una tirada de salvación de Destreza. Si la falla, recibirá 10d6 + 40 de daño de fuerza."},
  {nombre:"Encontrar el camino", v:6, esc:"Adivinación", t:"1 minuto", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 día", cls:["Bardo", "Clérigo", "Druida"], d:"Percibes mágicamente el camino físico más corto hacia un lugar que nombres. Debes estar familiarizado con él, y el conjuro fallará si nombras un destino en otro plano de existencia, un destino que se mueva (como una fortaleza ambulante) o un destino inespecífico (como “la guarida de un dragón verde”)."},
  {nombre:"Endecha", v:6, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Clérigo"], d:"Emanación de 18 m de energía letal que impide curarse a las criaturas no elegidas."},
  {nombre:"Esfera congelante de Otiluke", v:6, esc:"Evocación", t:"Acción", alc:"90 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Un globo glacial surge de ti y golpea un punto de tu elección dentro del alcance, donde explota en una esfera de 18 m de radio. Todas las criaturas situadas en la zona realizan una tirada de salvación de Constitución; sufrirán 10d6 de daño de frío si la fallan o la mitad del daño si la superan. Si el globo golpea una masa de agua, la congelará hasta una profundidad de 15 cm en un área cuadrada de 9 m de lado."},
  {nombre:"Esferas brillantes de Elminster", v:6, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"1 hora", cls:["Druida", "Hechicero", "Mago"], d:"Seis esferas orbitan a tu alrededor; las gastas para distintos efectos."},
  {nombre:"Festín de héroes", v:6, esc:"Conjuración", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Druida"], d:"Conjuras un festín que aparece sobre una superficie en un cubo de 3 m de lado sin ocupar junto a ti. Se tarda 1 hora en consumirlo, desaparece al final de ese tiempo y sus efectos beneficiosos no se aplican hasta que concluye dicha hora. En el festín pueden participar hasta doce criaturas. Una criatura que participe obtiene varios beneficios que durarán 24 horas."},
  {nombre:"Globo de invulnerabilidad", v:6, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago"], d:"Una barrera inmóvil y brillante surge en una emanación de 3 m alrededor de ti y permanece hasta que el conjuro termine. Cualquier conjuro de nivel 5 o inferior que se l ance desde fuera de la barrera no puede afectar a nada dentro de ella. Tales conjuros pueden hacer objetivo a criaturas y objetos que estén dentro de la barrera, pero no tendrán ningún efecto sobre ellos."},
  {nombre:"Guardas y guardias", v:6, esc:"Abjuración", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Mago"], d:"Creas una protección que cubre hasta 250 m2 de espacio en el suelo. La zona protegida puede tener hasta 6 m de altura y le das la forma de una zona cuadrada de 15 m de lado, cien cuadrados contiguos de 1,5 m de lado o veinticinco cuadrados contiguos de 3 m de lado. Cuando lances el conjuro, puedes especificar criaturas individuales que no se verán afectadas por los efectos del conjuro."},
  {nombre:"Ilusión programada", v:6, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Bardo", "Mago"], d:"Creas una ilusión de un objeto, una criatura u otro tipo de fenómeno visible dentro del alcance que se activa cuando se produce una condición específica. Hasta entonces, la ilusión es imperceptible. No puede tener un tamaño mayor que un cubo de 9 m de lado y, cuando lanzas el conjuro, tú decides cómo se comporta y el sonido que emite. Esta actuación programada puede durar hasta 5 minutos."},
  {nombre:"Invocación instantánea de Drawmij", v:6, esc:"Conjuración", t:"1 minuto o un ritual", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago"], ritual:true, d:"Tocas el zafiro empleado en el lanzamiento y un objeto que pese 5 kg o menos y cuya dimensión más grande sea de 1,8 m o menos. El conjuro deja una marca invisible en su superficie y graba de la misma forma el nombre del objeto en el zafiro. Cada vez que lances este conjuro, deberás usar un zafiro distinto. A partir de entonces, podrás emplear una acción de magia para decir el nombre del objeto y aplastar el zafiro."},
  {nombre:"Invocar Dinosaurio", v:6, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida"], d:"[Trad. no oficial] Invocas un espíritu de dinosaurio (anquilosaurio, tricerátops o tiranosaurio)."},
  {nombre:"Invocar infernal", v:6, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Brujo", "Mago"], d:"Invocas un espíritu infernal (demonio, diablo o yugoloth) que lucha a tu lado."},
  {nombre:"Mal de ojo", v:6, esc:"Nigromancia", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Hasta que el conjuro termine, tus ojos se convierten en un vacío oscuro. Una criatura de tu elección que puedas ver a 18 m o menos de ti deberá superar una tirada de salvación de Sabiduría o se verá afectada por uno de los efectos descritos debajo, a tu elección, hasta que termine el conjuro."},
  {nombre:"Mover la tierra", v:6, esc:"Transmutación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 2 horas", cls:["Druida", "Hechicero", "Mago"], d:"Elige una zona de terreno que no tenga más de 12 m de lado dentro del alcance. Puedes cambiar como quieras la forma de la tierra, la arena o la arcilla del área hasta que termine el conjuro. Puedes aumentar o reducir la elevación de la zona, crear o llenar una zanja, levantar o derribar una pared o formar una columna."},
  {nombre:"Muro de espinas", v:6, esc:"Conjuración", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida"], d:"Creas un muro de maleza enmarañada que está repleta de espinas puntiagudas como agujas. Este muro aparecerá dentro del alcance sobre una superficie sólida y durará hasta que termine el conjuro. Eliges si crear un muro recto de hasta 18 m de longitud, 3 m de altura y 1,5 m de grosor o un círculo de arbustos de hasta 6 m de diámetro, 6 m de altura y 1,5 m de grosor. El muro bloquea la línea de visión."},
  {nombre:"Muro de hielo", v:6, esc:"Evocación", t:"Acción", alc:"36 m", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Creas un muro de hielo en una superficie sólida dentro del alcance. Puedes darle forma de cúpula semiesférica o de globo con un radio de hasta 3 m o puedes hacer que sea una superficie plana compuesta por hasta 10 paneles cuadrados de 3 m de lado. Cada panel debe estar adyacente a otro panel. En cualquiera de las formas, el muro tiene un grosor de 30 cm y durará hasta que termine el conjuro."},
  {nombre:"Palabra de regreso", v:6, esc:"Conjuración", t:"Acción", alc:"1,5 m", c:"V", dur:"Instantáneo", cls:["Clérigo"], d:"Tú y hasta cinco criaturas voluntarias a 1,5 m o menos de ti os teletransportáis al instante a un santuario designado previamente. Tú y cualquier criatura que se teletransporte contigo a pareceréis en el espacio sin ocupar más cercano al punto designado al preparar el santuario (consulta más adelante). Si lanzas este conjuro sin preparar antes un santuario, no tiene ningún efecto."},
  {nombre:"Prohibición", v:6, esc:"Abjuración", t:"10 minutos o un ritual", alc:"Toque", c:"V, S, M", dur:"1 día", cls:["Clérigo"], ritual:true, d:"Creas una protección contra los viajes mágicos que cubre una zona del suelo de 4000 m2 hasta una altura de 9 m. Hasta que termine el conjuro, ninguna criatura podrá teletransportarse a esa zona ni entrar en ella usando portales, como los creados por el conjuro portal."},
  {nombre:"Puerta arcana", v:6, esc:"Conjuración", t:"Acción", alc:"150 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Brujo", "Hechicero", "Mago"], d:"Abres dos portales enlazados por los que se puede pasar."},
  {nombre:"Rayo solar", v:6, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Hechicero", "Mago"], d:"Lanzas un rayo solar en una línea de 1,5 m de ancho y 18 m de largo. Todas las criaturas situadas en esa línea harán una tirada de salvación de Constitución. Si la fallan, recibirán 6d8 de daño radiante y tendrán el estado de cegadas hasta el principio de tu siguiente turno. Si la superan, recibirán solo la mitad de daño."},
  {nombre:"Relámpago en cadena", v:6, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Lanzas un relámpago hacia un objetivo que puedas ver dentro del alcance. A continuación, de ese objetivo surgirán otros tres relámpagos dirigidos a otros tantos objetivos de tu elección, cada uno de los cuales deberá estar a 9 m o menos del primero. Un objetivo puede ser una criatura o un objeto y solo puede ser objetivo de uno de los relámpagos."},
  {nombre:"Sugestión en masa", v:6, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, M", dur:"24 horas", cls:["Bardo", "Hechicero", "Mago"], d:"Sugieres un curso de acción (de no más de 25 palabras) a doce o menos criaturas que puedas ver dentro del alcance y que te puedan oír y entender. La sugerencia tiene que parecer factible y no ser claramente dañina para cualquiera de los objetivos o sus aliados."},
  {nombre:"Urna mágica", v:6, esc:"Nigromancia", t:"1 minuto", alc:"Lanzador", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago"], d:"Tu cuerpo entra en estado catatónico y tu alma lo abandona y entra en el recipiente que has usado como componente material del conjuro. Mientras tu alma esté dentro del recipiente, serás consciente de lo que te rodea, igual que si estuvieras en el espacio de dicho recipiente. No podrás moverte ni llevar a cabo reacciones."},
  {nombre:"Viajar con el viento", v:6, esc:"Transmutación", t:"1 minuto", alc:"9 m", c:"V, S, M", dur:"8 horas", cls:["Druida"], d:"Tú y hasta diez criaturas voluntarias que elijas dentro del alcance asumís formas gaseosas hasta que termine el conjuro y tenéis la apariencia de jirones de nubes. En esta forma de nube, un objetivo tiene una velocidad volando de 90 m, puede levitar, tiene inmunidad al estado de derribado y resistencia al daño contundente, cortante y perforante."},
  {nombre:"Viajar mediante plantas", v:6, esc:"Conjuración", t:"Acción", alc:"3 m", c:"V, S", dur:"1 minuto", cls:["Druida"], d:"Este conjuro crea un vínculo mágico entre una planta inanimada de tamaño Grande o mayor dentro del alcance y otra planta a cualquier distancia en el mismo plano de existencia. Tienes que haber visto o tocado la planta de destino al menos una vez antes. Hasta que termine el conjuro, cualquier criatura puede entrar en la planta objetivo y salir por la de destino gastando 1,5 m de movimiento."},
  {nombre:"Visión veraz", v:6, esc:"Adivinación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Brujo", "Clérigo", "Hechicero", "Mago"], d:"Hasta que el conjuro termine, la criatura voluntaria a la que toques tendrá visión verdadera hasta 36 m."},
  // ── Nivel 7 ────────────────────────────────────────────
  {nombre:"Aura de Evasión", v:7, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Emanación de 9 m: ventaja en salvaciones de Destreza y evasión para los aliados."},
  {nombre:"Bola de fuego de explosión retardada", v:7, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Hechicero", "Mago"], d:"Un rayo de luz amarilla surge de ti y se condensa en un punto elegido dentro del alcance en forma de una cuenta brillante hasta que termine el conjuro. Cuando el conjuro termina, la cuenta explota y todas las criaturas en una esfera de 6 m de radio centrada en ese punto hacen una tirada de salvación de Destreza."},
  {nombre:"Conjurar celestial", v:7, esc:"Conjuración", t:"Acción", alc:"27 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Clérigo"], d:"Conjuras un espíritu de los Planos Superiores, que se manifiesta como un pilar de luz de 3 m de radio y 12 m de alto centrado en un punto dentro del alcance."},
  {nombre:"Consciencia Fracturada", v:7, esc:"Adivinación", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] 12d10 psíquico (Inteligencia) por visiones de futuros contradictorios."},
  {nombre:"Dedo de la muerte", v:7, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Brujo", "Hechicero", "Mago"], d:"Desatas una energía negativa hacia una criatura que puedas ver dentro del alcance. El objetivo hace una tirada de salvación de Constitución; sufrirá 7d8 + 30 de daño necrótico si la falla o la mitad del daño si la supera. Si un humanoide muere a causa de este conjuro, se alzará al principio de tu siguiente turno como un zombi (consulta el capítulo “Monstruos”) y seguirá tus órdenes verbales."},
  {nombre:"Desplazamiento entre planos", v:7, esc:"Conjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Brujo", "Clérigo", "Druida", "Hechicero", "Mago"], d:"Tú y hasta ocho criaturas voluntarias que unan sus manos formando un círculo sois transportadas a un plano de existencia distinto. Puedes especificar un destino en términos generales, como una ciudad concreta del Plano Elemental del Fuego o un palacio en el segundo nivel de los Nueve Infiernos, y apareceréis en ese destino o cerca de él, según decida tu GM."},
  {nombre:"Espada de Mordenkainen", v:7, esc:"Evocación", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Mago"], d:"Creas una espada espectral que levitará dentro del alcance y durará hasta que termine el conjuro. Cuando aparezca la espada, puedes realizar un ataque de conjuro cuerpo a cuerpo contra un objetivo que se encuentre a 1,5 m o menos de ella. Si acierta, el objetivo recibe una cantidad de daño de fuerza igual a 4d12 más tu modificador por aptitud mágica."},
  {nombre:"Espejismo arcano", v:7, esc:"Ilusionismo", t:"10 minutos", alc:"Vista", c:"V, S", dur:"10 días", cls:["Bardo", "Druida", "Mago"], d:"Haces que el terreno de una zona cuadrada de hasta 1,5 km de lado tenga el aspecto, los sonidos, los olores e incluso las sensaciones de otro tipo de terreno. Podrías hacer que un campo abierto o una carretera se parezcan a un pantano, una colina, una grieta u otro tipo de terreno difícil o infranqueable."},
  {nombre:"Excursión etérea", v:7, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Hasta 8 horas", cls:["Bardo", "Brujo", "Clérigo", "Hechicero", "Mago"], d:"Entras en las regiones fronterizas del Plano Etéreo, donde se superpone con tu plano actual. Permaneces en la Frontera Etérea hasta que termine el conjuro. Durante este tiempo, puedes moverte en cualquier dirección. Si te mueves hacia arriba o hacia abajo, cada metro de movimiento te cuesta 1 m adicional. Puedes percibir el plano del que vienes, que se mostrará gris, y no puedes ver más allá de 18 m."},
  {nombre:"Fascinar", v:7, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Brujo", "Mago"], d:"[Trad. no oficial] Una criatura queda hechizada por tu aspecto (Carisma)."},
  {nombre:"Invertir la gravedad", v:7, esc:"Transmutación", t:"Acción", alc:"30 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Este conjuro invierte la gravedad en un cilindro de 15 m de radio y 30 m de alto centrado en un punto dentro del alcance. Todas las criaturas y objetos dentro de la zona que no estén fijados al suelo caerán hacia arriba y llegarán a la parte superior del cilindro. Una criatura puede hacer una tirada de salvación de Destreza para agarrarse a un objeto fijo a su alcance y así evitar la caída hacia arriba."},
  {nombre:"Jaula de fuerza", v:7, esc:"Evocación", t:"Acción", alc:"30 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Mago"], d:"Una prisión inmóvil e invisible con forma de cubo y compuesta de fuerza mágica surge en una zona de tu elección dentro del alcance. Puede ser una jaula o una caja de paredes sólidas, según desees. Una prisión con forma de jaula puede tener hasta 6 m de lado y estar hecha de barrotes de 1,25 cm de diámetro separados 1,25 cm entre sí. Una prisión con forma de caja puede tener hasta 3 m de lado."},
  {nombre:"Mansión magnífica de Mordenkainen", v:7, esc:"Conjuración", t:"1 minuto", alc:"90 m", c:"V, S, M", dur:"24 horas", cls:["Bardo", "Mago"], d:"Conjuras una puerta brillante dentro del alcance que permanece hasta que el conjuro termine. La puerta mide 1,5 m de ancho y 3 m de alto y lleva a una morada extradimensional. Tú y cualquier criatura que designes cuando lances el conjuro podréis entrar en la morada extradimensional mientras la puerta permanezca abierta. Puedes abrirla o cerrarla (no requiere acción) si estás a 9 m o menos de ella."},
  {nombre:"Palabra de Poder: Dolor", v:7, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Si tiene 100 PG o menos: 6d8 de fuerza y hechizado."},
  {nombre:"Palabra de poder: fortalecer", v:7, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo"], d:"Repartes 120 PG temporales entre hasta seis criaturas."},
  {nombre:"Palabra divina", v:7, esc:"Evocación", t:"Acción adicional", alc:"9 m", c:"V", dur:"Instantáneo", cls:["Clérigo"], d:"Susurras una palabra imbuida con el poder de los Planos Superiores. Todas las criaturas de tu elección dentro del alcance realizan una tirada de salvación de Carisma. Si la fallan, los objetivos que tengan 50 puntos de golpe o menos sufrirán un efecto en función de sus puntos de golpe actuales, como se muestra en la tabla “Efectos de palabra divina”."},
  {nombre:"Proyectar imagen", v:7, esc:"Ilusionismo", t:"Acción", alc:"750 km", c:"V, S, M", dur:"Conc., hasta 1 día", cls:["Bardo", "Mago"], d:"Creas una copia ilusoria de ti que dura hasta que termine el conjuro. La copia puede aparecer en cualquier lugar dentro del alcance que hayas visto antes, sin importar que haya obstáculos que se interpongan. La ilusión tiene tu aspecto y suena como tú, pero es intangible. Si recibe cualquier daño, desaparecerá y el conjuro terminará. Puedes ver a través de sus ojos y oír con sus oídos como si estuvieras en su espacio."},
  {nombre:"Recluir", v:7, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago"], d:"Con un toque, recluyes mágicamente un objeto o a una criatura voluntaria. Hasta que el conjuro termine, el objetivo tiene el estado de invisible y no puede ser objetivo de conjuros de adivinación, detectado con magia ni observado desde lejos mediante magia."},
  {nombre:"Regenerar", v:7, esc:"Transmutación", t:"1 minuto", alc:"Toque", c:"V, S, M", dur:"1 hora", cls:["Bardo", "Clérigo", "Druida"], d:"Una criatura a la que toques recupera 4d8 + 15 puntos de golpe. Hasta que el conjuro termine, el objetivo recupera 1 punto de golpe al principio de cada uno de sus turnos y los miembros cercenados crecen de nuevo al cabo de 2 minutos."},
  {nombre:"Resurrección", v:7, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Clérigo"], d:"Con un toque, revives a una criatura que no lleve más de un siglo muerta, que no muriera de vieja y que no fuera un muerto viviente cuando falleció. La criatura vuelve a la vida con todos sus puntos de golpe. El conjuro también neutraliza cualquier veneno que afectase a la criatura en el momento de su muerte. Este conjuro cierra todas las h eridas mortales y devuelve las partes del cuerpo que falten."},
  {nombre:"Retejer el Destino", v:7, esc:"Adivinación", t:"Reacción", alc:"18 m", c:"S", dur:"Instantáneo", cls:["Bardo", "Clérigo", "Brujo", "Mago"], d:"[Trad. no oficial] Reacción: repite con ventaja una prueba con d20 fallida."},
  {nombre:"Rociada prismática", v:7, esc:"Evocación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Ocho rayos de luz surgen de tu mano en un cono de 18 m. Todas las criaturas situadas en el cono hacen una tirada de salvación de Destreza. Por cada objetivo, tira 1d8 para determinar qué rayo de color le afecta y consulta la tabla “Rayos prismáticos”. Rayos prismáticos 1d8 Rayo 1 Rojo."},
  {nombre:"Simulacro", v:7, esc:"Ilusionismo", t:"12 horas", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Mago"], d:"Creas un simulacro de una bestia o humanoide que permanezca a 3 m o menos de ti durante todo el tiempo de lanzamiento del conjuro. Para finalizar el lanzamiento, tocas a la criatura y una pila de hielo o nieve de su mismo tamaño, de modo que la pila se transformará en un simulacro y será una criatura."},
  {nombre:"Sinosteficio de la Simbul", v:7, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S", dur:"1 hora", cls:["Hechicero", "Mago"], d:"Al lanzar conjuros con espacio, el objetivo se cura tirando dados."},
  {nombre:"Símbolo", v:7, esc:"Abjuración", t:"1 minuto", alc:"Toque", c:"V, S, M", dur:"Hasta que sea disipado o se active", cls:["Bardo", "Clérigo", "Druida", "Mago"], d:"Inscribes un glifo dañino bien en una superficie (como un trozo de un suelo o una pared) o bien en un objeto que se pueda cerrar (como un libro o un cofre). Este puede abarcar una zona de hasta 3 m de diámetro. Si eliges un objeto, este debe permanecer en su sitio; si se mueve más de 3 m respecto al lugar donde lanzaste el conjuro, el glifo se romperá y el conjuro terminará sin activarse."},
  {nombre:"Teletransporte", v:7, esc:"Conjuración", t:"Acción", alc:"3 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Hechicero", "Mago"], d:"Este conjuro os transporta a un destino que elijas a ti y a hasta ocho criaturas voluntarias que puedas ver o a un solo objeto que puedas ver dentro del alcance. Si el objetivo es un objeto, debe ser Grande o más pequeño y no puede llevarlo o vestirlo una criatura no voluntaria. Debes conocer el destino que elijas y también debe estar en el mismo plano de existencia que tú."},
  {nombre:"Tormenta de fuego", v:7, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo", "Druida", "Hechicero"], d:"Una tormenta de llamas aparece dentro del alcance. El área de la tormenta consta de hasta diez cubos de 3 m de lado que puedes disponer según desees, cada uno de los cuales debe estar adyacente al menos a otro. Todas las criaturas situadas en la zona de 4,5 m deberán realizar una tirada de salvación de Destreza; sufrirán 7d10 de daño de fuego si la fallan o la mitad del daño si la superan."},
  // ── Nivel 8 ────────────────────────────────────────────
  {nombre:"Anillo de Relámpagos", v:8, esc:"Evocación", t:"Acción adicional", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 10 minutos", cls:["Druida", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Emanación de 3 m de electricidad que daña a quien entre o termine el turno en ella."},
  {nombre:"Antipatía/simpatía", v:8, esc:"Encantamiento", t:"1 hora", alc:"18 m", c:"V, S, M", dur:"10 días", cls:["Bardo", "Druida", "Mago"], d:"Mientras lanzas el conjuro, elige si crea antipatía o simpatía y haz objetivo a una criatura u objeto de tamaño Enorme o más pequeño. A continuación, selecciona un tipo de criatura, como dragones rojos, goblins o vampiros. Las criaturas del tipo elegido harán una tirada de salvación de Sabiduría cuando se acerquen a 36 m o menos del objetivo."},
  {nombre:"Aspectos animales", v:8, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S", dur:"24 horas", cls:["Druida"], d:"Elige cualquier cantidad de criaturas voluntarias que puedas ver dentro del alcance. Todos los objetivos cambian de forma y adoptan la de una bestia Grande o más pequeña con un valor de desafío de 4 o menos. Puedes elegir una forma distinta para cada objetivo. En los siguientes turnos, puedes usar una acción de magia para transformar de nuevo a los objetivos."},
  {nombre:"Aura sagrada", v:8, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo"], d:"Hasta que termine el conjuro, emites un aura en una emanación de 9 m. Mientras permanezcan dentro, las criaturas de tu elección tienen ventaja en todas las tiradas de salvación y otras criaturas tienen desventaja en las tiradas de ataque contra ellas."},
  {nombre:"Campo antimagia", v:8, esc:"Abjuración", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Clérigo", "Mago"], d:"Un aura de antimagia te envuelve en una emanación de 3 m. Dentro de ella nadie puede lanzar conjuros, emplear acciones de magia o crear otros efectos mágicos, y estos efectos no pueden hacer objetivo o afectar a nada de su interior. Las propiedades mágicas de los objetos mágicos no funcionan dentro del aura ni afectan a nada que esté en su interior."},
  {nombre:"Clon", v:8, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Mago"], d:"Tocas a una criatura o al menos un cubo de su carne de 2,5 cm. Dentro del recipiente e mpleado para lanzar el conjuro se crea un duplicado inerte de la criatura que alcanza la madurez en 120 días; tú decides si el clon terminado tiene la misma edad que la criatura o si es más joven. El clon permanecerá inerte y durará indefinidamente, siempre que su recipiente se mantenga intacto."},
  {nombre:"Controlar el clima", v:8, esc:"Transmutación", t:"10 minutos", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 8 horas", cls:["Clérigo", "Druida", "Mago"], d:"Hasta que termine el conjuro, asumes el control del clima a 7,5 km o menos de ti. Debes estar al aire libre para lanzar este conjuro y terminará antes de tiempo si entras en una zona cubierta. Cuando lanzas el conjuro, cambias las condiciones climatológicas actuales, que determinará tu GM. Puedes cambiar las precipitaciones, la temperatura y el viento."},
  {nombre:"Cuerpo de Hierro", v:8, esc:"Transmutación", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] El objetivo se vuelve metal vivo: resistencias e inmunidades."},
  {nombre:"Dominar monstruo", v:8, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Una criatura que puedas ver dentro del alcance deberá superar una tirada de salvación de Sabiduría o tendrá el estado de hechizada hasta que termine el conjuro. El objetivo tiene ventaja en la tirada si está luchando contra ti o tus aliados. Siempre que reciba daño, repetirá la tirada de salvación y, si tiene éxito, se librará del conjuro."},
  {nombre:"Dragón Ilusorio", v:8, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"S", dur:"Conc., hasta 1 minuto", cls:["Mago"], d:"[Trad. no oficial] Dragón sombrío Enorme ilusorio que aterroriza y causa daño psíquico."},
  {nombre:"Espejos Hechizantes", v:8, esc:"Ilusionismo", t:"Acción", alc:"27 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Hasta tres criaturas: 7d6 psíquico y aturdidas (Inteligencia)."},
  {nombre:"Explosión solar", v:8, esc:"Evocación", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida", "Hechicero", "Mago"], d:"Una esfera de 18 m de radio centrada en un punto de tu elección dentro del alcance resplandece con una brillante luz solar. Todas las criaturas situadas en la esfera hacen una tirada de salvación de Constitución. Si la fallan, recibirán 12d6 daño radiante y tendrán el estado de cegadas durante 1 minuto. Si la superan, recibirán solo la mitad de daño."},
  {nombre:"Laberinto", v:8, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Conc., hasta 10 minutos", cls:["Mago"], d:"Destierras a una criatura que puedas ver dentro del alcance a un semiplano laberíntico. El objetivo permanecerá allí hasta que termine el conjuro o hasta que escape del laberinto. El objetivo puede llevar a cabo una acción de estudiar para intentar escapar. Cuando lo haga, realizará una prueba de Inteligencia (Investigación) con CD 20. Si la supera, escapará y el conjuro terminará."},
  {nombre:"Labia", v:8, esc:"Encantamiento", t:"Acción", alc:"Lanzador", c:"V", dur:"1 hora", cls:["Bardo", "Brujo"], d:"Hasta que el conjuro termine, cuando hagas una prueba de Carisma, puedes sustituir el resultado de la tirada por un 15. Además, digas lo que digas, cualquier magia usada para detectar si dices la verdad indicará que la estás diciendo."},
  {nombre:"Mente en blanco", v:8, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S", dur:"24 horas", cls:["Bardo", "Mago"], d:"Hasta que el conjuro termine, una criatura voluntaria a la que toques tendrá inmunidad al daño psíquico y al estado de hechizada. Además, no se verá afectada por nada que pudiera percibir sus emociones o alineamiento, leer sus pensamientos o detectar mágicamente su ubicación, y ningún conjuro (ni siquiera deseo) puede conseguir información sobre el objetivo, observarlo desde lejos o controlar su mente."},
  {nombre:"Momento de Presciencia", v:8, esc:"Adivinación", t:"Acción", alc:"Lanzador", c:"V, S", dur:"Instantáneo", cls:["Mago"], d:"[Trad. no oficial] Conviertes una prueba con d20 fallida en un 20, o un ataque contra ti en un 1."},
  {nombre:"Nube incendiaria", v:8, esc:"Conjuración", t:"Acción", alc:"45 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida", "Hechicero", "Mago"], d:"Una nube turbulenta de humo y ascuas llena una esfera de 6 m de radio centrada en un punto dentro del alcance. La zona que ocupa la nube está muy oscura y dura hasta que el conjuro termine o hasta que la disperse un viento fuerte (por ejemplo, el que crea ráfaga de viento)."},
  {nombre:"Ofuscación", v:8, esc:"Encantamiento", t:"Acción", alc:"45 m", c:"V, S, M", dur:"Instantáneo", cls:["Bardo", "Brujo", "Druida", "Mago"], d:"Atacas la mente de una criatura que puedas ver dentro del alcance. El objetivo hace una tirada de salvación de Inteligencia. Si la falla, sufrirá 10d12 de daño psíquico y no podrá lanzar conjuros ni realizar acciones de magia. Al final de cada 30 días, el objetivo repite la tirada de salvación y, si tiene éxito, se librará del efecto."},
  {nombre:"Palabra de poder: aturdir", v:8, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Abrumas la mente de una criatura que puedas ver dentro del alcance. Si el objetivo tiene 150 puntos de golpe o menos, tendrá el estado de aturdido. De lo contrario, su velocidad será 0 hasta el principio de tu siguiente turno. El objetivo aturdido hace una tirada de salvación de Constitución al final de cada uno de sus turnos y, si tiene éxito, se librará del estado."},
  {nombre:"Semiplano", v:8, esc:"Conjuración", t:"Acción", alc:"18 m", c:"S", dur:"1 hora", cls:["Brujo", "Hechicero", "Mago"], d:"Creas una puerta de sombras Mediana en una superficie sólida plana que puedas ver dentro del alcance. Esta puerta puede abrirse y cerrarse y lleva a un semiplano que parece una habitación vacía de 9 m de lado en cada dimensión, hecha de madera o de piedra (a tu elección). Cuando el conjuro termina, la puerta se desvanecerá y todos los objetos dentro del semiplano permanecerán en él."},
  {nombre:"Telepatía", v:8, esc:"Adivinación", t:"Acción", alc:"limitado", c:"V, S, M", dur:"24 horas", cls:["Mago"], d:"Enlace telepático con una criatura conocida en el mismo plano."},
  {nombre:"Terremoto", v:8, esc:"Transmutación", t:"Acción", alc:"150 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Clérigo", "Druida", "Hechicero"], d:"Elige un punto del suelo que puedas ver dentro del alcance. Hasta que el conjuro termine, una intensa sacudida afecta al suelo en un círculo de 30 m de radio centrado en ese punto. El suelo de la zona se considera terreno difícil. Cuando lances este conjuro y al final de cada uno de tus turnos hasta que termine, todas las criaturas que haya en el suelo en la zona deberán hacer una tirada de salvación de Destreza."},
  {nombre:"Tsunami", v:8, esc:"Conjuración", t:"1 minuto", alc:"1,5 km", c:"V, S", dur:"Conc., hasta 6 asaltos", cls:["Druida"], d:"Un muro de agua surge de la nada en un punto de tu elección dentro del alcance. Puedes hacerlo de hasta 90 m de longitud, 90 m de alto y 15 m de grosor y durará hasta que termine el conjuro. Cuando aparezca el muro, todas las criaturas situadas en su área hacen una tirada de salvación de Fuerza; sufrirán 6d10 de daño contundente si la fallan o la mitad de daño si la superan."},
  // ── Nivel 9 ────────────────────────────────────────────
  {nombre:"Cambiar de forma", v:9, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Druida", "Mago"], d:"Asumes la forma de otra criatura hasta que t ermine el conjuro o hasta que uses una acción de magia para adoptar otra forma para la que cumplas los requisitos. La nueva forma debe ser la de una criatura con un valor de desafío igual o menor a tu nivel o valor de desafío. Tienes que haber visto alguna criatura de ese tipo y no puede ser un autómata ni un muerto viviente."},
  {nombre:"Cautiverio", v:9, esc:"Abjuración", t:"1 minuto", alc:"9 m", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Brujo", "Mago"], d:"Creas una restricción mágica para apresar a una criatura que puedas ver dentro del alcance. El objetivo deberá hacer una tirada de salvación de Sabiduría. Si la supera, el conjuro no le afectará y será inmune a él durante las próximas 24 horas. Si la falla, quedará aprisionado. Mientras esté aprisionado, el objetivo no necesitará respirar, comer ni beber y tampoco envejecerá."},
  {nombre:"Curar en masa", v:9, esc:"Abjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"Instantáneo", cls:["Clérigo"], d:"De ti brota una oleada de energía curativa que envuelve a las criaturas que te rodean. Haces recuperar hasta 700 puntos de golpe, repartidos como tú escojas entre cualquier cantidad de criaturas que puedas ver dentro del alcance. Las criaturas sanadas con este conjuro también se libran de los estados de cegadas, ensordecidas y envenenadas."},
  {nombre:"Deseo", v:9, esc:"Conjuración", t:"Acción", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Deseo es el conjuro más poderoso que puede lanzar un mortal. Solo con decirlo en voz alta, puedes alterar la propia realidad. El uso básico de este conjuro es duplicar cualquier otro conjuro de nivel 8 o inferior. Si lo usas de esta forma, no necesitas cumplir ningún requisito de dicho conjuro, incluido cualquier componente costoso. El conjuro simplemente surte efecto."},
  {nombre:"Detonar", v:9, esc:"Evocación", t:"Acción", alc:"150 m", c:"V, S, M", dur:"Instantáneo", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] 10d10 de fuego (Constitución, mitad) y explosión alrededor del objetivo."},
  {nombre:"Hoja de desastre", v:9, esc:"Conjuración", t:"Acción adicional", alc:"18 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Hechicero", "Mago"], d:"Grieta planar con forma de espada que ataca y causa daño de fuerza masivo."},
  {nombre:"Invulnerabilidad", v:9, esc:"Abjuración", t:"Acción", alc:"Toque", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago"], d:"[Trad. no oficial] Inmunidad a todo daño mientras dure."},
  {nombre:"Lamento de la Banshee", v:9, esc:"Nigromancia", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] Hasta diez criaturas: las de 50 PG o menos mueren; el resto, salvación de Constitución."},
  {nombre:"Muro prismático", v:9, esc:"Abjuración", t:"Acción", alc:"18 m", c:"V, S", dur:"10 minutos", cls:["Bardo", "Mago"], d:"Un plano de luz rutilante y multicolor forma un muro vertical opaco (de hasta 27 m de largo, 9 m de alto y 2,5 cm de grosor) centrado en un punto dentro del alcance. Como alternativa, le das al muro la forma de un globo de hasta 9 m de diámetro centrado en un punto dentro del alcance. El muro permanecerá allí hasta que termine el conjuro."},
  {nombre:"Palabra de poder: matar", v:9, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Brujo", "Hechicero", "Mago"], d:"Obligas a morir a una criatura que puedas ver dentro del alcance. Si el objetivo tiene 100 puntos de golpe o menos, morirá. De lo contrario, sufrirá 12d12 de daño psíquico."},
  {nombre:"Palabra de poder: sanar", v:9, esc:"Encantamiento", t:"Acción", alc:"18 m", c:"V", dur:"Instantáneo", cls:["Bardo", "Clérigo"], d:"Una criatura que puedas ver dentro del alcance se ve envuelta por una oleada de energía sanadora. El objetivo recupera todos sus puntos de golpe. Si la criatura tiene los estados de asustada, aturdida, envenenada, hechizada o paralizada, los estados terminan. Si la criatura tiene el estado de derribada, puede usar su reacción para levantarse."},
  {nombre:"Parar el tiempo", v:9, esc:"Transmutación", t:"Acción", alc:"Lanzador", c:"V", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Detienes el paso del tiempo brevemente para todo el mundo menos para ti. Para las demás criaturas, el tiempo no avanza, mientras que tú puedes llevar a cabo 1d4 + 1 turnos seguidos, durante los cuales puedes usar acciones y moverte con normalidad."},
  {nombre:"Polimorfar verdadero", v:9, esc:"Transmutación", t:"Acción", alc:"9 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Bardo", "Brujo", "Mago"], d:"Elige a una criatura o un objeto no mágico que puedas ver dentro del alcance. La criatura adopta la forma de otra criatura o la de un objeto no mágico, o el objeto se convierte en una criatura (el objeto no puede llevarse ni vestirse)."},
  {nombre:"Portal", v:9, esc:"Conjuración", t:"Acción", alc:"18 m", c:"V, S, M", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Clérigo", "Hechicero", "Mago"], d:"Conjuras un portal que enlaza un espacio sin ocupar que puedas ver dentro del alcance con una ubicación precisa situada en otro plano de existencia. El portal es una abertura circular a la que puedes dar un diámetro de entre 1,5 y 6 m, que puedes orientar en la dirección que elijas. El portal permanece hasta que el conjuro termine y puede verse su destino a través de él."},
  {nombre:"Presciencia", v:9, esc:"Adivinación", t:"1 minuto", alc:"Toque", c:"V, S, M", dur:"8 horas", cls:["Bardo", "Brujo", "Druida", "Mago"], d:"Tocas a una criatura voluntaria y la dotas de una capacidad limitada de ver el futuro inmediato. Hasta que el conjuro termine, el objetivo tendrá ventaja en las pruebas con d20 y las demás criaturas tendrán desventaja en las tiradas de ataque contra él. El conjuro termina antes si lo vuelves a lanzar."},
  {nombre:"Proyección astral", v:9, esc:"Nigromancia", t:"1 hora", alc:"3 m", c:"V, S, M", dur:"Hasta que sea disipado", cls:["Brujo", "Clérigo", "Mago"], d:"Tú y hasta ocho criaturas voluntarias dentro del alcance proyectáis vuestros cuerpos astrales al Plano Astral (si ya estáis allí, el conjuro termina al instante). El cuerpo material que deja atrás un objetivo queda en animación suspendida; tiene el estado de inconsciente, no necesita aire ni comida y no envejece."},
  {nombre:"Resurrección verdadera", v:9, esc:"Nigromancia", t:"1 hora", alc:"Toque", c:"V, S, M", dur:"Instantáneo", cls:["Clérigo", "Druida"], d:"Tocas a una criatura que no lleve más de 200 años muerta y que falleciera por cualquier motivo menos de vieja. La criatura revive con todos sus puntos de golpe. Este conjuro cierra todas las heridas, neutraliza cualquier veneno, cura todas las enfermedades mágicas y levanta las maldiciones que afectaran a la criatura cuando murió. También sustituye los órganos y las extremidades que le falten o sufrieran daños."},
  {nombre:"Retrovisión", v:9, esc:"Adivinación", t:"10 minutos", alc:"150 m", c:"V, S, M", dur:"Conc., hasta 1 hora", cls:["Mago"], d:"[Trad. no oficial] Ves los sucesos de los últimos 10 años en el lugar."},
  {nombre:"Terror abyecto", v:9, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Brujo", "Mago"], d:"Intentas crear horrores ilusorios en las mentes de otros. Todas las criaturas de tu elección situadas en una esfera de 9 m de radio centrada en un punto dentro del alcance realizan una tirada de salvación de Sabiduría. Si la fallan, los objetivos sufrirán 10d10 de daño psíquico y tendrán el estado de asustados hasta que el conjuro termine. Si la superan, solamente recibirán la mitad de ese daño."},
  {nombre:"Tormenta de la venganza", v:9, esc:"Conjuración", t:"Acción", alc:"1,5 km", c:"V, S", dur:"Conc., hasta 1 minuto", cls:["Druida"], d:"Hasta que termine el conjuro, una nube de tormenta se forma centrada en un punto dentro del alcance y se extiende hasta un radio de 90 m. Todas las criaturas que estén debajo de ella cuando aparezca deberán superar una tirada de salvación de Constitución o sufrirán 2d6 de daño de trueno y tendrán el estado de ensordecidas hasta que el conjuro termine."},
  {nombre:"Tormenta de meteoritos", v:9, esc:"Evocación", t:"Acción", alc:"1,5 km", c:"V, S", dur:"Instantáneo", cls:["Hechicero", "Mago"], d:"Unos orbes de fuego abrasador caen en picado en cuatro puntos del suelo distintos que puedas ver dentro del alcance. Todas las criaturas situadas en una esfera de 12 m de radio centrada en cada uno de esos puntos hacen una tirada de salvación de Destreza. Sufrirán 20d6 de daño de fuego y 20d6 de daño contundente si la fallan o la mitad del daño si la superan."},
  {nombre:"Visión de los Eones", v:9, esc:"Ilusionismo", t:"Acción", alc:"36 m", c:"V, S", dur:"1 minuto", cls:["Bardo", "Hechicero", "Brujo", "Mago"], d:"[Trad. no oficial] 10d12 psíquico (Inteligencia) al ver cómo el tiempo lo reduce todo a polvo."},
];

// Rasgos de clase por nivel — PHB 2024 ES; «Tabla —» = columnas oficiales cuando cambian (Artífice: Eberron: Forja del Artificiero;
// nombres del Caldero de Tasha ES cuando existen; * = sin traducción oficial)
const RASGOS_CLASE = {
  "Bárbaro": {
    1:  ["Defensa sin Armadura", "Furia", "Maestría con Armas", "Tabla — Furias: 2 | Daño por furia: +2 | Maestría con armas: 2"],
    2:  ["Ataque Temerario", "Sentir el Peligro"],
    3:  ["Conocimiento Primigenio", "Subclase de Bárbaro", "Tabla — Furias: 3 | Daño por furia: +2 | Maestría con armas: 2"],
    4:  ["Mejora de Característica", "Tabla — Furias: 3 | Daño por furia: +2 | Maestría con armas: 3"],
    5:  ["Ataque Adicional", "Movimiento Rápido"],
    6:  ["Rasgo de Subclase", "Tabla — Furias: 4 | Daño por furia: +2 | Maestría con armas: 3"],
    7:  ["Instinto Salvaje", "Salto Instintivo"],
    8:  ["Mejora de Característica"],
    9:  ["Golpe Brutal", "Tabla — Furias: 4 | Daño por furia: +3 | Maestría con armas: 3"],
    10: ["Rasgo de Subclase", "Tabla — Furias: 4 | Daño por furia: +3 | Maestría con armas: 4"],
    11: ["Furia Implacable"],
    12: ["Mejora de Característica", "Tabla — Furias: 5 | Daño por furia: +3 | Maestría con armas: 4"],
    13: ["Golpe Brutal Mejorado"],
    14: ["Rasgo de Subclase"],
    15: ["Furia Persistente"],
    16: ["Mejora de Característica", "Tabla — Furias: 5 | Daño por furia: +4 | Maestría con armas: 4"],
    17: ["Golpe Brutal Mejorado", "Tabla — Furias: 6 | Daño por furia: +4 | Maestría con armas: 4"],
    18: ["Poderío Indómito"],
    19: ["Don Épico"],
    20: ["Campeón Primordial"],
  },
  "Bardo": {
    1:  ["Inspiración Bárdica", "Lanzamiento de Conjuros", "Tabla — Dado bárdico: d6 | Trucos: 2 | Conjuros preparados: 4 | Espacios 1.º 2"],
    2:  ["Aprendiz de Mucho", "Pericia", "Tabla — Dado bárdico: d6 | Trucos: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    3:  ["Subclase de Bardo", "Tabla — Dado bárdico: d6 | Trucos: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de Característica", "Tabla — Dado bárdico: d6 | Trucos: 3 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Fuente de Inspiración", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de Subclase", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Contraencantamiento", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de Característica", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Pericia", "Tabla — Dado bárdico: d8 | Trucos: 3 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Secretos Mágicos", "Tabla — Dado bárdico: d10 | Trucos: 4 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Dado bárdico: d10 | Trucos: 4 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de Característica"],
    13: ["Tabla — Dado bárdico: d10 | Trucos: 4 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Rasgo de Subclase"],
    15: ["Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de Característica"],
    17: ["Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Inspiración Superior", "Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 20 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don Épico", "Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Palabras de Creación", "Tabla — Dado bárdico: d12 | Trucos: 4 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Brujo": {
    1:  ["Invocaciones Sobrenaturales", "Magia del Pacto", "Tabla — Invocaciones sobrenaturales: 1 | Trucos: 2 | Conjuros preparados: 2 | Espacios de conjuro: 1 | Nivel de los espacios: 1"],
    2:  ["Astucia Mágica", "Tabla — Invocaciones sobrenaturales: 3 | Trucos: 2 | Conjuros preparados: 3 | Espacios de conjuro: 2 | Nivel de los espacios: 1"],
    3:  ["Subclase de Brujo", "Tabla — Invocaciones sobrenaturales: 3 | Trucos: 2 | Conjuros preparados: 4 | Espacios de conjuro: 2 | Nivel de los espacios: 2"],
    4:  ["Mejora de Característica", "Tabla — Invocaciones sobrenaturales: 3 | Trucos: 3 | Conjuros preparados: 5 | Espacios de conjuro: 2 | Nivel de los espacios: 2"],
    5:  ["Tabla — Invocaciones sobrenaturales: 5 | Trucos: 3 | Conjuros preparados: 6 | Espacios de conjuro: 2 | Nivel de los espacios: 3"],
    6:  ["Rasgo de Subclase", "Tabla — Invocaciones sobrenaturales: 5 | Trucos: 3 | Conjuros preparados: 7 | Espacios de conjuro: 2 | Nivel de los espacios: 3"],
    7:  ["Tabla — Invocaciones sobrenaturales: 6 | Trucos: 3 | Conjuros preparados: 8 | Espacios de conjuro: 2 | Nivel de los espacios: 4"],
    8:  ["Mejora de Característica", "Tabla — Invocaciones sobrenaturales: 6 | Trucos: 3 | Conjuros preparados: 9 | Espacios de conjuro: 2 | Nivel de los espacios: 4"],
    9:  ["Contactar Patrón", "Tabla — Invocaciones sobrenaturales: 7 | Trucos: 3 | Conjuros preparados: 10 | Espacios de conjuro: 2 | Nivel de los espacios: 5"],
    10: ["Rasgo de Subclase", "Tabla — Invocaciones sobrenaturales: 7 | Trucos: 4 | Conjuros preparados: 10 | Espacios de conjuro: 2 | Nivel de los espacios: 5"],
    11: ["Arcanum Místico (conjuro de nivel 6)", "Tabla — Invocaciones sobrenaturales: 7 | Trucos: 4 | Conjuros preparados: 11 | Espacios de conjuro: 3 | Nivel de los espacios: 5"],
    12: ["Mejora de Característica", "Tabla — Invocaciones sobrenaturales: 8 | Trucos: 4 | Conjuros preparados: 11 | Espacios de conjuro: 3 | Nivel de los espacios: 5"],
    13: ["Arcanum Místico (conjuro de nivel 7)", "Tabla — Invocaciones sobrenaturales: 8 | Trucos: 4 | Conjuros preparados: 12 | Espacios de conjuro: 3 | Nivel de los espacios: 5"],
    14: ["Rasgo de Subclase"],
    15: ["Arcanum Místico (conjuro de nivel 8)", "Tabla — Invocaciones sobrenaturales: 9 | Trucos: 4 | Conjuros preparados: 13 | Espacios de conjuro: 3 | Nivel de los espacios: 5"],
    16: ["Mejora de Característica"],
    17: ["Arcanum Místico (conjuro de nivel 9)", "Tabla — Invocaciones sobrenaturales: 9 | Trucos: 4 | Conjuros preparados: 14 | Espacios de conjuro: 4 | Nivel de los espacios: 5"],
    18: ["Tabla — Invocaciones sobrenaturales: 10 | Trucos: 4 | Conjuros preparados: 14 | Espacios de conjuro: 4 | Nivel de los espacios: 5"],
    19: ["Don Épico", "Tabla — Invocaciones sobrenaturales: 10 | Trucos: 4 | Conjuros preparados: 15 | Espacios de conjuro: 4 | Nivel de los espacios: 5"],
    20: ["Maestro Sobrenatural"],
  },
  "Clérigo": {
    1:  ["Lanzamiento de Conjuros", "Orden Divina", "Tabla — Trucos: 3 | Conjuros preparados: 4 | Espacios 1.º 2"],
    2:  ["Canalizar Divinidad", "Tabla — Canalizar divinidad: 2 | Trucos: 3 | Conjuros preparados: 5 | Espacios 1.º 3"],
    3:  ["Subclase de Clérigo", "Tabla — Canalizar divinidad: 2 | Trucos: 3 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de Característica", "Tabla — Canalizar divinidad: 2 | Trucos: 4 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Abrasar Muertos Vivientes", "Tabla — Canalizar divinidad: 2 | Trucos: 4 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de Subclase", "Tabla — Canalizar divinidad: 3 | Trucos: 4 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Golpes Benditos", "Tabla — Canalizar divinidad: 3 | Trucos: 4 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de Característica", "Tabla — Canalizar divinidad: 3 | Trucos: 4 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Tabla — Canalizar divinidad: 3 | Trucos: 4 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Intercesión Divina", "Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de Característica"],
    13: ["Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Golpes Benditos Mejorados"],
    15: ["Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de Característica"],
    17: ["Rasgo de Subclase", "Tabla — Canalizar divinidad: 3 | Trucos: 5 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Tabla — Canalizar divinidad: 4 | Trucos: 5 | Conjuros preparados: 20 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don Épico", "Tabla — Canalizar divinidad: 4 | Trucos: 5 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Intercesión Divina Mayor", "Tabla — Canalizar divinidad: 4 | Trucos: 5 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Druida": {
    1:  ["Druídico", "Lanzamiento de Conjuros", "Orden Primigenia", "Tabla — Trucos: 2 | Conjuros preparados: 4 | Espacios 1.º 2"],
    2:  ["Compañero Salvaje", "Forma Salvaje", "Tabla — Forma salvaje: 2 | Trucos: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    3:  ["Subclase de Druida", "Tabla — Forma salvaje: 2 | Trucos: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de Característica", "Tabla — Forma salvaje: 2 | Trucos: 3 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Resurgimiento Salvaje", "Tabla — Forma salvaje: 2 | Trucos: 3 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de Subclase", "Tabla — Forma salvaje: 3 | Trucos: 3 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Furia Elemental", "Tabla — Forma salvaje: 3 | Trucos: 3 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de Característica", "Tabla — Forma salvaje: 3 | Trucos: 3 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Tabla — Forma salvaje: 3 | Trucos: 3 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Rasgo de Subclase", "Tabla — Forma salvaje: 3 | Trucos: 4 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Forma salvaje: 3 | Trucos: 4 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de Característica"],
    13: ["Tabla — Forma salvaje: 3 | Trucos: 4 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Rasgo de Subclase"],
    15: ["Furia Elemental Mejorada", "Tabla — Forma salvaje: 3 | Trucos: 4 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de Característica"],
    17: ["Tabla — Forma salvaje: 4 | Trucos: 4 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Conjurar Como Bestia", "Tabla — Forma salvaje: 4 | Trucos: 4 | Conjuros preparados: 20 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don Épico", "Tabla — Forma salvaje: 4 | Trucos: 4 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Archidruida", "Tabla — Forma salvaje: 4 | Trucos: 4 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Explorador": {
    1:  ["Lanzamiento de Conjuros", "Enemigo Predilecto", "Maestría con Armas", "Tabla — Enemigo predilecto: 2 | Conjuros preparados: 2 | Espacios 1.º 2"],
    2:  ["Estilo de Combate", "Explorador Hábil", "Tabla — Enemigo predilecto: 2 | Conjuros preparados: 3 | Espacios 1.º 2"],
    3:  ["Subclase de Explorador", "Tabla — Enemigo predilecto: 2 | Conjuros preparados: 4 | Espacios 1.º 3"],
    4:  ["Mejora de Característica", "Tabla — Enemigo predilecto: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    5:  ["Ataque Adicional", "Tabla — Enemigo predilecto: 3 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    6:  ["Errante"],
    7:  ["Rasgo de Subclase", "Tabla — Enemigo predilecto: 3 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    8:  ["Mejora de Característica"],
    9:  ["Pericia", "Tabla — Enemigo predilecto: 4 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    10: ["Infatigable"],
    11: ["Rasgo de Subclase", "Tabla — Enemigo predilecto: 4 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    12: ["Mejora de Característica"],
    13: ["Cazador Persistente", "Tabla — Enemigo predilecto: 5 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    14: ["Velo de la Naturaleza"],
    15: ["Rasgo de Subclase", "Tabla — Enemigo predilecto: 5 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    16: ["Mejora de Característica"],
    17: ["Cazador Preciso", "Tabla — Enemigo predilecto: 6 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    18: ["Sentidos Salvajes"],
    19: ["Don Épico", "Tabla — Enemigo predilecto: 6 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    20: ["Azote de Enemigos"],
  },
  "Guerrero": {
    1:  ["Estilo de Combate", "Maestría con Armas", "Tomar Aliento", "Tabla — Tomar aliento: 2 | Maestría con armas: 3"],
    2:  ["Acción Súbita (un uso)", "Mente Táctica"],
    3:  ["Subclase de Guerrero"],
    4:  ["Mejora de Característica", "Tabla — Tomar aliento: 3 | Maestría con armas: 4"],
    5:  ["Ataque Adicional", "Desplazamiento Táctico"],
    6:  ["Mejora de Característica"],
    7:  ["Rasgo de Subclase"],
    8:  ["Mejora de Característica"],
    9:  ["Indómito (un uso)", "Maestro Táctico"],
    10: ["Rasgo de Subclase", "Tabla — Tomar aliento: 4 | Maestría con armas: 5"],
    11: ["Dos Ataques Adicionales"],
    12: ["Mejora de Característica"],
    13: ["Indómito (dos usos)", "Ataques Estudiados"],
    14: ["Mejora de Característica"],
    15: ["Rasgo de Subclase"],
    16: ["Mejora de Característica", "Tabla — Tomar aliento: 4 | Maestría con armas: 6"],
    17: ["Acción Súbita (dos usos)", "Indómito (tres usos)"],
    18: ["Rasgo de Subclase"],
    19: ["Don Épico"],
    20: ["Tres Ataques Adicionales"],
  },
  "Hechicero": {
    1:  ["Lanzamiento de Conjuros", "Hechicería Innata", "Tabla — Trucos: 4 | Conjuros preparados: 2 | Espacios 1.º 2"],
    2:  ["Fuente de Magia", "Metamagia", "Tabla — Puntos de hechicería: 2 | Trucos: 4 | Conjuros preparados: 4 | Espacios 1.º 3"],
    3:  ["Subclase de Hechicero", "Tabla — Puntos de hechicería: 3 | Trucos: 4 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de Característica", "Tabla — Puntos de hechicería: 4 | Trucos: 5 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Recuperación Mágica", "Tabla — Puntos de hechicería: 5 | Trucos: 5 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de Subclase", "Tabla — Puntos de hechicería: 6 | Trucos: 5 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Encarnación Mágica", "Tabla — Puntos de hechicería: 7 | Trucos: 5 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de Característica", "Tabla — Puntos de hechicería: 8 | Trucos: 5 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Tabla — Puntos de hechicería: 9 | Trucos: 5 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Metamagia", "Tabla — Puntos de hechicería: 10 | Trucos: 6 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Puntos de hechicería: 11 | Trucos: 6 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de Característica", "Tabla — Puntos de hechicería: 12 | Trucos: 6 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    13: ["Tabla — Puntos de hechicería: 13 | Trucos: 6 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Rasgo de Subclase", "Tabla — Puntos de hechicería: 14 | Trucos: 6 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    15: ["Tabla — Puntos de hechicería: 15 | Trucos: 6 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de Característica", "Tabla — Puntos de hechicería: 16 | Trucos: 6 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    17: ["Metamagia", "Tabla — Puntos de hechicería: 17 | Trucos: 6 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Rasgo de Subclase", "Tabla — Puntos de hechicería: 18 | Trucos: 6 | Conjuros preparados: 20 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don Épico", "Tabla — Puntos de hechicería: 19 | Trucos: 6 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Apoteosis Arcana", "Tabla — Puntos de hechicería: 20 | Trucos: 6 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Mago": {
    1:  ["Lanzamiento de Conjuros", "Adepto en Rituales", "Recuperación Arcana", "Tabla — Trucos: 3 | Conjuros preparados: 4 | Espacios 1.º 2"],
    2:  ["Académico", "Tabla — Trucos: 3 | Conjuros preparados: 5 | Espacios 1.º 3"],
    3:  ["Subclase de Mago", "Tabla — Trucos: 3 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    4:  ["Mejora de Característica", "Tabla — Trucos: 4 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    5:  ["Memorizar Conjuro", "Tabla — Trucos: 4 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    6:  ["Rasgo de Subclase", "Tabla — Trucos: 4 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    7:  ["Tabla — Trucos: 4 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    8:  ["Mejora de Característica", "Tabla — Trucos: 4 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    9:  ["Tabla — Trucos: 4 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    10: ["Rasgo de Subclase", "Tabla — Trucos: 5 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    11: ["Tabla — Trucos: 5 | Conjuros preparados: 16 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1"],
    12: ["Mejora de Característica"],
    13: ["Tabla — Trucos: 5 | Conjuros preparados: 17 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    14: ["Rasgo de Subclase", "Tabla — Trucos: 5 | Conjuros preparados: 18 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1"],
    15: ["Tabla — Trucos: 5 | Conjuros preparados: 19 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    16: ["Mejora de Característica", "Tabla — Trucos: 5 | Conjuros preparados: 21 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1"],
    17: ["Tabla — Trucos: 5 | Conjuros preparados: 22 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    18: ["Maestría Sobre Conjuros", "Tabla — Trucos: 5 | Conjuros preparados: 23 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 1 · 7.º 1 · 8.º 1 · 9.º 1"],
    19: ["Don Épico", "Tabla — Trucos: 5 | Conjuros preparados: 24 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 1 · 8.º 1 · 9.º 1"],
    20: ["Conjuros Característicos", "Tabla — Trucos: 5 | Conjuros preparados: 25 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 3 · 6.º 2 · 7.º 2 · 8.º 1 · 9.º 1"],
  },
  "Monje": {
    1:  ["Artes Marciales", "Defensa sin Armadura", "Tabla — Artes marciales: 1d6"],
    2:  ["Concentración de Monje", "Metabolismo Asombroso", "Movimiento sin Armadura", "Tabla — Artes marciales: 1d6 | Puntos de concentración: 2 | Movimiento sin armadura: +3 m"],
    3:  ["Desviar Ataques", "Subclase de Monje", "Tabla — Artes marciales: 1d6 | Puntos de concentración: 3 | Movimiento sin armadura: +3 m"],
    4:  ["Caída Lenta", "Mejora de Característica", "Tabla — Artes marciales: 1d6 | Puntos de concentración: 4 | Movimiento sin armadura: +3 m"],
    5:  ["Ataque Adicional", "Golpe Aturdidor", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 5 | Movimiento sin armadura: +3 m"],
    6:  ["Golpes Potenciados", "Rasgo de Subclase", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 6 | Movimiento sin armadura: +4,5 m"],
    7:  ["Evasión", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 7 | Movimiento sin armadura: +4,5 m"],
    8:  ["Mejora de Característica", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 8 | Movimiento sin armadura: +4,5 m"],
    9:  ["Movimiento Acrobático", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 9 | Movimiento sin armadura: +4,5 m"],
    10: ["Autorrestablecimiento", "Concentración Agudizada", "Tabla — Artes marciales: 1d8 | Puntos de concentración: 10 | Movimiento sin armadura: +6 m"],
    11: ["Rasgo de Subclase", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 11 | Movimiento sin armadura: +6 m"],
    12: ["Mejora de Característica", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 12 | Movimiento sin armadura: +6 m"],
    13: ["Desviar Energía", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 13 | Movimiento sin armadura: +6 m"],
    14: ["Superviviente Disciplinado", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 14 | Movimiento sin armadura: +7,5 m"],
    15: ["Concentración Perfecta", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 15 | Movimiento sin armadura: +7,5 m"],
    16: ["Mejora de Característica", "Tabla — Artes marciales: 1d10 | Puntos de concentración: 16 | Movimiento sin armadura: +7,5 m"],
    17: ["Rasgo de Subclase", "Tabla — Artes marciales: 1d12 | Puntos de concentración: 17 | Movimiento sin armadura: +7,5 m"],
    18: ["Defensa Superior", "Tabla — Artes marciales: 1d12 | Puntos de concentración: 18 | Movimiento sin armadura: +9 m"],
    19: ["Don Épico", "Tabla — Artes marciales: 1d12 | Puntos de concentración: 19 | Movimiento sin armadura: +9 m"],
    20: ["Cuerpo y Mente", "Tabla — Artes marciales: 1d12 | Puntos de concentración: 20 | Movimiento sin armadura: +9 m"],
  },
  "Paladín": {
    1:  ["Imponer las Manos", "Lanzamiento de Conjuros", "Maestría con Armas", "Tabla — Conjuros preparados: 2 | Espacios 1.º 2"],
    2:  ["Castigo de Paladín", "Estilo de Combate", "Tabla — Conjuros preparados: 3 | Espacios 1.º 2"],
    3:  ["Canalizar Divinidad", "Subclase de Paladín", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 4 | Espacios 1.º 3"],
    4:  ["Mejora de Característica", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    5:  ["Ataque Adicional", "Corcel Fiel", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    6:  ["Aura de Protección"],
    7:  ["Rasgo de Subclase", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    8:  ["Mejora de Característica"],
    9:  ["Abjurar de los Enemigos", "Tabla — Canalizar divinidad: 2 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    10: ["Aura de Coraje"],
    11: ["Golpes Radiantes", "Tabla — Canalizar divinidad: 3 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    12: ["Mejora de Característica"],
    13: ["Tabla — Canalizar divinidad: 3 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    14: ["Toque Reparador"],
    15: ["Rasgo de Subclase", "Tabla — Canalizar divinidad: 3 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    16: ["Mejora de Característica"],
    17: ["Tabla — Canalizar divinidad: 3 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    18: ["Expansión de Aura"],
    19: ["Don Épico", "Tabla — Canalizar divinidad: 3 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
    20: ["Rasgo de Subclase"],
  },
  "Pícaro": {
    1:  ["Ataque Furtivo", "Jerga de Ladrones", "Maestría con Armas", "Pericia", "Tabla — Ataque furtivo: 1d6"],
    2:  ["Acción Astuta"],
    3:  ["Puntería Certera", "Subclase de Pícaro", "Tabla — Ataque furtivo: 2d6"],
    4:  ["Mejora de Característica"],
    5:  ["Esquiva Asombrosa", "Golpe Astuto", "Tabla — Ataque furtivo: 3d6"],
    6:  ["Pericia"],
    7:  ["Evasión", "Talentos Fiables", "Tabla — Ataque furtivo: 4d6"],
    8:  ["Mejora de Característica"],
    9:  ["Rasgo de Subclase", "Tabla — Ataque furtivo: 5d6"],
    10: ["Mejora de Característica"],
    11: ["Golpe Astuto Mejorado", "Tabla — Ataque furtivo: 6d6"],
    12: ["Mejora de Característica"],
    13: ["Rasgo de Subclase", "Tabla — Ataque furtivo: 7d6"],
    14: ["Golpes Taimados"],
    15: ["Mente Escurridiza", "Tabla — Ataque furtivo: 8d6"],
    16: ["Mejora de Característica"],
    17: ["Rasgo de Subclase", "Tabla — Ataque furtivo: 9d6"],
    18: ["Elusivo"],
    19: ["Don Épico", "Tabla — Ataque furtivo: 10d6"],
    20: ["Golpe de Suerte"],
  },
  "Artífice": {
    1:  ["Lanzamiento de Conjuros", "Magia de Manitas*", "Tabla — Trucos: 2 | Conjuros preparados: 2 | Espacios 1.º 2"],
    2:  ["Replicar Objeto Mágico*", "Tabla — Planos conocidos*: 4 | Objetos mágicos*: 2 | Trucos: 2 | Conjuros preparados: 3 | Espacios 1.º 2"],
    3:  ["Subclase de Artífice", "Tabla — Planos conocidos*: 4 | Objetos mágicos*: 2 | Trucos: 2 | Conjuros preparados: 4 | Espacios 1.º 3"],
    4:  ["Mejora de Característica", "Tabla — Planos conocidos*: 4 | Objetos mágicos*: 2 | Trucos: 2 | Conjuros preparados: 5 | Espacios 1.º 3"],
    5:  ["Rasgo de Subclase", "Tabla — Planos conocidos*: 4 | Objetos mágicos*: 2 | Trucos: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    6:  ["Manitas de Objetos Mágicos*", "Tabla — Planos conocidos*: 5 | Objetos mágicos*: 3 | Trucos: 2 | Conjuros preparados: 6 | Espacios 1.º 4 · 2.º 2"],
    7:  ["Destello de Genio", "Tabla — Planos conocidos*: 5 | Objetos mágicos*: 3 | Trucos: 2 | Conjuros preparados: 7 | Espacios 1.º 4 · 2.º 3"],
    8:  ["Mejora de Característica"],
    9:  ["Rasgo de Subclase", "Tabla — Planos conocidos*: 5 | Objetos mágicos*: 3 | Trucos: 2 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    10: ["Versado en Objetos Mágicos", "Tabla — Planos conocidos*: 6 | Objetos mágicos*: 4 | Trucos: 3 | Conjuros preparados: 9 | Espacios 1.º 4 · 2.º 3 · 3.º 2"],
    11: ["Objeto Guardaconjuros", "Tabla — Planos conocidos*: 6 | Objetos mágicos*: 4 | Trucos: 3 | Conjuros preparados: 10 | Espacios 1.º 4 · 2.º 3 · 3.º 3"],
    12: ["Mejora de Característica"],
    13: ["Tabla — Planos conocidos*: 6 | Objetos mágicos*: 4 | Trucos: 3 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    14: ["Artificio Avanzado*", "Tabla — Planos conocidos*: 7 | Objetos mágicos*: 5 | Trucos: 4 | Conjuros preparados: 11 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 1"],
    15: ["Rasgo de Subclase", "Tabla — Planos conocidos*: 7 | Objetos mágicos*: 5 | Trucos: 4 | Conjuros preparados: 12 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 2"],
    16: ["Mejora de Característica"],
    17: ["Tabla — Planos conocidos*: 7 | Objetos mágicos*: 5 | Trucos: 4 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    18: ["Maestro de los Objetos Mágicos", "Tabla — Planos conocidos*: 8 | Objetos mágicos*: 6 | Trucos: 4 | Conjuros preparados: 14 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 1"],
    19: ["Don Épico", "Tabla — Planos conocidos*: 8 | Objetos mágicos*: 6 | Trucos: 4 | Conjuros preparados: 15 | Espacios 1.º 4 · 2.º 3 · 3.º 3 · 4.º 3 · 5.º 2"],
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
    6:  ["Ataque Adicional"],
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
    3:  ["Bendición del Oscuro", "Conjuros del Infernal"],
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
    10: ["Protección de la Naturaleza"],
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
    3:  ["Lanzamiento de Conjuros", "Vínculo de Guerra"],
    7:  ["Magia de Guerra"],
    10: ["Golpe Sobrenatural"],
    15: ["Carga Arcana"],
    18: ["Magia de Guerra Mejorada"],
  },
  "✦ Campeón": {
    3:  ["Atleta Sobresaliente", "Crítico Mejorado"],
    7:  ["Estilo de Combate Adicional"],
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
    3:  ["Lanzamiento de Conjuros", "Destreza con Mano de Mago"],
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
    3:  ["Conjuros de Caminante Invernal", "Escarcha del Cazador", "Explorador Gélido"],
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
    3:  ["Conjuros del Fuego Mágico", "Ráfaga de Fuego Mágico"],
    6:  ["Absorber Conjuros"],
    14: ["Fuego Mágico Perfeccionado"],
    18: ["Corona de Fuego Mágico"],
  },
  "Hojacantante": {
    3:  ["Canción de la Hoja", "Entrenarse en la Guerra y la Canción"],
    6:  ["Ataque Adicional"],
    10: ["Canción de Defensa"],
    14: ["Canción de la Victoria"],
  },
  "Juramento de los Genios Nobles": {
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
    3:  ["Competencia con Herramientas", "Conjuros de Alquimista", "Elixir Experimental"],
    5:  ["Experto en Alquimia"],
    9:  ["Reactivos Restablecedores"],
    15: ["Dominio de la Química"],
  },
  "Armero": {
    3:  ["Competencia con Herramientas", "Conjuros de Armero", "Armadura Arcana", "Modelos de Armadura"],
    5:  ["Ataque Adicional"],
    9:  ["Armero Mejorado*"],
    15: ["Armadura Perfeccionada"],
  },
  "Artillero": {
    3:  ["Competencia con Herramientas", "Conjuros de Artillero", "Cañón Sobrenatural"],
    5:  ["Arma de Fuego Arcana"],
    9:  ["Cañón Explosivo"],
    15: ["Posición Fortificada"],
  },
  "Herrero de Batalla": {
    3:  ["Competencia con Herramientas", "Conjuros de Herrero de Batalla", "Listo para el Combate", "Defensor de Acero"],
    5:  ["Ataque Adicional"],
    9:  ["Descarga Arcana"],
    15: ["Defensor Mejorado"],
  },
  "Cartógrafo": {
    3:  ["Competencia con Herramientas", "Conjuros de Cartógrafo*", "Atlas del Aventurero*", "Magia Cartográfica*"],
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
    3:  ["Lanzamiento de Conjuros"],
    6:  ["Estilo de Combate Místico*", "Enfoque Místico*"],
    11: ["Golpe Concentrado*"],
    17: ["Estilo de Combate Místico Mejorado*"],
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
};

// ── Descripciones desarrolladas de rasgos (para la página de textos del PDF) ──
// Clases y subclases ✦ del SRD: texto del SRD 5.2.1 ES (CC BY 4.0, Wizards of the Coast).
// Resto (PHB no SRD, Héroes de Faerûn, Arcana Unleashed, Forja del Artífice, especies no SRD): resúmenes propios.
const DESC_RASGOS = {"clase":{"Bárbaro":{"defensa sin armadura":"Mientras no lleves armadura alguna, tu clase de armadura base será igual a 10 más tus modificadores por Destreza y Constitución. Obtienes este beneficio aunque lleves un escudo.","furia":"Puedes imbuirte de un poder primigenio llamado furia, que te otorga una fuerza y resistencia extraordinarias. Puedes dejarte llevar por ella como acción adicional si no llevas puesta una armadura pesada. Puedes dejarte llevar por la furia tantas veces como se indica para tu nivel de bárbaro en la columna “N.º de furias” de la tabla “Rasgos de bárbaro”. Recuperas uno de los usos gastados tras finalizar un descanso corto y todos tras finalizar un descanso largo. Mientras estés enfurecido, usa las siguientes reglas. Resistencia al daño. Tienes resistencia al daño contundente, cortante y perforante. Daño por furia. Cuando llevas a cabo un ataque que use la Fuerza (ya sea con un arma o un ataque sin armas) y causas daño al objetivo, obtienes un bonificador al daño que aumenta conforme subes de nivel de bárbaro, como se muestra en la columna “Daño por furia” de la tabla “Rasgos de bárbaro”. Ventaja en Fuerza. Tienes ventaja en las pruebas de Fuerza y en las tiradas de salvación de Fuerza. Sin concentración ni conjuros. No puedes mantener la concentración ni lanzar conjuros. Duración. La furia dura hasta el final de tu siguiente turno y termina antes si te pones una armadura pesada o recibes el estado de incapacitado. Si la furia sigue activa en tu siguiente turno, puedes prolongarla otro asalto de una de las siguientes formas: • Haces una tirada de ataque contra un enemigo. • Obligas a un enemigo a hacer una tirada de salva ción. • Empleas una acción adicional para prolongar tu furia. Cada vez que prolongues la furia, durará hasta el final de tu siguiente turno. Puedes mantener una furia hasta 10 minutos.","maestría con armas":"Tu entrenamiento con armas te permite utilizar las propiedades de maestría con dos tipos de armas cuerpo a cuerpo sencillas o marciales de tu elección, como las hachas a dos manos y las hachas de mano. Tras finalizar un descanso largo, puedes llevar a cabo ejercicios con armas y cambiar una de dichas elecciones. Cuando alcances ciertos niveles de bárbaro, adquirirás la capacidad de usar las propiedades de maestría con más tipos de armas, como se muestra en la columna “Maestría con armas” de la tabla “Rasgos de bárbaro”.","ataque temerario":"Puedes abandonar por completo tu defensa para atacar con una mayor fiereza. Cuando vayas a realizar la primera tirada de ataque de tu turno, puedes decidir atacar temerariamente. Si lo haces, tendrás ventaja en las tiradas de ataque que utilicen la Fuerza hasta el principio de tu siguiente turno, pero las tiradas de ataque contra ti también tendrán ventaja durante ese tiempo.","sentir el peligro":"Eres capaz de percibir de forma casi sobrenatural cuándo las cosas no son como deberían. Gracias a ello, se te da bien evitar el peligro. Tienes ventaja en las tiradas de salvación de Destreza salvo que tengas el estado de incapacitado.","conocimiento primigenio":"Ganas competencia en otra habilidad de tu elección de la lista de habilidades disponibles para los bárbaros en el nivel 1. Además, mientras estés enfurecido, puedes canalizar el poder primigenio cuando intentes determinadas tareas. Siempre que hagas una prueba de característica con una de las siguientes habilidades, podrás hacerla como una prueba de Fuerza incluso si normalmente utiliza otra característica: Acrobacias, Intimidación, Percepción, Sigilo o Supervivencia. Cuando utilizas esta capacidad, tu Fuerza representa el poder primigenio que fluye por ti y agudiza tu agilidad, porte y sentidos.","subclase de bárbaro":"Consigues una subclase de bárbaro de tu elección. La subclase de la senda del berserker se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de bárbaro. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de bárbaro e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de bárbaro.","ataque adicional":"Cuando lleves a cabo la acción de atacar en tu turno, podrás hacer dos ataques en lugar de uno.","movimiento rápido":"Tu velocidad aumenta en 3 m si no llevas armadura pesada.","instinto salvaje":"Tus instintos están tan afinados que tienes ventaja en las tiradas de iniciativa.","salto instintivo":"Como parte de la acción adicional para dejarte llevar por la furia, puedes moverte hasta la mitad de tu velocidad.","golpe brutal":"Si utilizas Ataque temerario, puedes renunciar a cualquier ventaja en una tirada de ataque de tu elección basada en la Fuerza en tu turno. La tirada de ataque elegida no debe tener desventaja. Si la tirada de ataque elegida acierta, el objetivo sufre 1d10 de daño adicional del mismo tipo que inflija el arma o el ataque sin armas y puedes causar un efecto de Golpe brutal de tu elección. Tienes las siguientes opciones de efectos. Golpe enérgico. El objetivo es empujado 4,5 m respecto a ti en línea recta. Luego puedes moverte hasta la mitad de tu velocidad directamente hacia el objetivo sin provocar ataques de oportunidad. Golpe ralentizador. La velocidad del objetivo se reduce en 4,5 m hasta el principio de tu siguiente turno. Un objetivo solo puede sufrir un golpe ralentizador cada vez: el más reciente.","furia implacable":"Tu furia te permite seguir luchando incluso tras sufrir heridas graves. Si tus puntos de golpe se reducen a 0 mientras estas enfurecido, pero no mueres inmediatamente, puedes hacer una tirada de salvación de Constitución con CD 10. Si la superas, tus puntos de golpe pasarán a ser una cantidad igual al doble de tu nivel de bárbaro. Siempre que uses este rasgo después de la primera vez, la CD aumenta en 5. Tras finalizar un descanso corto o largo, la CD vuelve a ser 10.","golpe brutal mejorado":"Has perfeccionado tus formas de atacar con fiereza. Entre las opciones de Golpe brutal se encuentran ahora los siguientes efectos: Golpe abrumador. El objetivo tiene desventaja en la siguiente tirada de salvación que haga y no puede llevar a cabo ataques de oportunidad hasta el principio de tu siguiente turno. Golpe desgarrador. Antes del principio de tu siguiente turno, la próxima tirada de ataque realizada por otra criatura contra el objetivo obtiene un bonificador de +5. Una tirada de ataque puede obtener solo un bonificador de un golpe desgarrador.","furia persistente":"Cuando tires iniciativa, puedes recuperar todos los usos gastados de la furia. Tras recuperar los usos de la furia de esta manera, no podrás volver a hacerlo hasta que finalices un descanso largo. Además, tu furia es tan intensa que ahora dura 10 minutos sin necesidad de hacer nada para prolongarla de un asalto a otro. Tu furia termina antes si recibes el estado de inconsciente (no solo el de incapacitado) o te pones una armadura pesada.","poderío indómito":"Si tu resultado en una prueba de Fuerza o una tirada de salvación de Fuerza es inferior a tu puntuación de Fuerza, puedes usar esa puntuación en lugar del resultado.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del ataque imparable.","campeón primordial":"Encarnas un poder primigenio. Tus puntuaciones de Fuerza y Constitución aumentan en 4, hasta un máximo de 25."},"Bardo":{"inspiración bárdica":"Puedes recurrir a tus palabras, música o danza para inspirar de forma sobrenatural a los demás. Esta inspiración se representa con tu dado de Inspiración bárdica, que es un d6. Utilizar la Inspiración bárdica. Como acción adicional, puedes inspirar a otra criatura que esté a 18 m o menos de ti y que te pueda ver u oír. Esa criatura obtiene uno de tus dados de Inspiración bárdica. Cada criatura no puede tener más de un dado de Inspiración bárdica. Una sola vez durante la siguiente hora, cuando la criatura falle una prueba con d20, podrá tirar el dado de Inspiración bárdica y sumar el resultado al d20, lo que podría hacerle superar la prueba. Un dado de Inspiración bárdica se gasta al tirarlo. Número de usos. Puedes conceder un dado de Inspiración bárdica una cantidad de veces igual a tu modificador por Carisma (mínimo una vez) y recuperas todos sus usos tras finalizar un descanso largo. A niveles superiores. Tu dado de inspiración bárdica cambia cuando alcanzas ciertos niveles de bardo, como se muestra en la columna “Dado bárdico” de la tabla “Rasgos de bardo”. El dado se convierte en un d8 en el nivel 5, un d10 en el nivel 10 y un d12 en el nivel 15.","lanzamiento de conjuros":"Has aprendido a lanzar conjuros mediante tus artes bárdicas. Consulta el capítulo “Conjuros” para ver las reglas sobre el lanzamiento de conjuros. La información presentada a continuación detalla cómo usar esas reglas con los conjuros de bardo, que encontrarás más adelante en la lista de conjuros de bardo de la descripción de la clase. Trucos. Conoces dos trucos de tu elección esco gidos de entre los de la lista de conjuros de bardo. Se recomiendan burla dañina y luces danzantes. Cada vez que subas un nivel de bardo, puedes sustituir uno de tus trucos por otro truco de tu elección de la lista de conjuros de bardo. Cuando alcances los niveles 4 y 10 de bardo, aprenderás otro truco de tu elección de la lista de conjuros de bardo, como se muestra en la columna “Trucos” de la tabla “Rasgos de bardo”. Espacios de conjuro. La tabla “Rasgos de bardo” muestra cuántos espacios de conjuro tienes para lanzar tus conjuros de nivel 1 y superiores. Recuperas todos los espacios utilizados tras finalizar un descanso largo. Conjuros preparados de nivel 1 y superiores. Preparas una serie de conjuros de nivel 1 y superiores, que son los que podrás lanzar con este rasgo. Para empezar, elige cuatro conjuros de nivel 1 de la lista de conjuros de bardo. Se recomiendan hechizar persona, palabra de curación, rociada de color y susurros discordantes. El número de conjuros de tu lista aumenta conforme subes de nivel de bardo, como se muestra en la columna “Conjuros preparados” de la tabla “Rasgos de bardo”. Cuando ese número aumente, elige conjuros adicionales de la lista de conjuros de bardo hasta que el número de conjuros de tu lista coincida con el número de la tabla. Estos conjuros deben ser de un nivel para el que tengas espacios de conjuro. Por ejemplo, si eres un bardo de nivel 3, podrías preparar cualquier combinación de seis conjuros de nivel 1 o 2. Si otro rasgo de bardo te proporciona conjuros que siempre tienes preparados, esos conjuros no cuentan para el total que puedes preparar con este rasgo, pero sí que cuentan como conjuros de bardo para ti. Cambiar los conjuros preparados. Cada vez que subas un nivel de bardo, puedes sustituir un conjuro de tu lista por otro conjuro de bardo para el que tengas espacios de conjuro. Aptitud mágica. El Carisma es tu aptitud mágica en lo que respecta a tus conjuros de bardo. Canalizador mágico. Puedes utilizar un instrumento musical como canalizador mágico para tus conjuros de bardo.","aprendiz de mucho":"Puedes sumar la mitad de tu bonificador por competencia (redondeando hacia abajo) a cualquier prueba de característica que hagas que utilice una habilidad en la que no seas competente y que no use de otro modo tu bonificador por competencia. Por ejemplo, si haces una prueba de Fuerza (Atletismo) y no eres competente en Atletismo, puedes sumar la mitad de tu bonificador por competencia a la prueba.","pericia":"Ganas pericia (consulta el capítulo “Glosario de reglas”) en dos de tus competencias en habilidades de tu elección. Se recomiendan Interpretación y Persuasión si eres competente en ellas. En el nivel 9 de bardo ganas pericia en otras dos competencias de tu elección.","subclase de bardo":"Consigues una subclase de bardo de tu elección. La subclase del colegio del conocimiento se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de bardo. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de bardo e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de bardo.","fuente de inspiración":"Ahora recuperas todos los usos de Inspiración bárdica tras finalizar un descanso corto o largo. Además, puedes gastar un espacio de conjuro (no requiere acción) para recuperar un uso gastado de Inspiración bárdica.","contraencantamiento":"Puedes emplear notas musicales o palabras de poder para interrumpir los efectos que afectan a la mente. Si tú o una criatura que esté a 9 m o menos de ti falláis una tirada de salvación contra un efecto que aplique el estado de asustado o hechizado, puedes llevar a cabo una reacción para que se repita la tirada de salvación, y la nueva tirada tendrá ventaja.","secretos mágicos":"Has aprendido secretos de diversas tradiciones mágicas. Cada vez que alcances un nivel de bardo (incluido este) y aumente la cantidad de conjuros preparados de la tabla “Rasgos de bardo”, podrás elegir cualquiera de los nuevos conjuros preparados de entre las listas de conjuros de bardo, clérigo, druida y mago. Los conjuros elegidos contarán como conjuros de bardo para ti (consulta las listas de conjuros en la sección de la clase correspondiente). Además, cuando sustituyas un conjuro preparado para esta clase, podrás hacerlo con un conjuro de esas listas.","inspiración superior":"Cuando tires iniciativa, recuperarás usos gastados de Inspiración bárdica hasta que tengas dos, si tuvieras menos de esta cifra.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del recuerdo de conjuros.","palabras de creación":"Ahora dominas dos de las palabras de creación: las palabras de la vida y de la muerte. Por tanto, siempre tienes preparados los conjuros palabra de poder: sanar y palabra de poder: matar. Cuando lances uno de estos conjuros, podrás hacer objetivo a una segunda criatura si esta se encuentra a 3 m o menos del primer objetivo."},"Brujo":{"invocaciones sobrenaturales":"Has desenterrado invocaciones sobrenaturales, fragmentos de conocimiento prohibido queteimbuyende una capacidad mágica perpetua o de otros saberes. Obtienes una invocación de tu elección, como Pacto del grimorio. Las invocaciones se detallan más adelante en la descripción de esta clase, en el apartado “Opciones de invocación sobrenatural”. Requisitos. Si una invocación tiene un requisito, debes cumplirlo para poder aprenderla. Por ejemplo, si una invocación te pide un nivel 5 o superior de brujo, podrás seleccionar esa invocación cuando alcances ese nivel de brujo. Sustituir y conseguir invocaciones. Cada vez que subas un nivel de brujo, puedes sustituir una de tus invocaciones por otra para la que cumplas las condiciones. No puedes sustituir una invocación si es un requisito de otra invocación que tengas. Obtienes más invocaciones de tu elección cuando alcanzas ciertos niveles de brujo, como se muestra en la columna “Invocaciones” de la tabla “Rasgos de brujo”. No puedes elegir la misma invocación más de una vez salvo que la descripción indique algo diferente.","magia del pacto":"Has sellado un pacto con una entidad misteriosa mediante una ceremonia ocultista para obtener poderes mágicos. Ese ente es una voz en las sombras y no tienes clara su identidad, pero el don que te ofrece sí que lo conoces: te ha dado la capacidad de lanzar conjuros. Consulta el capítulo “Conjuros” para ver las reglas sobre el lanzamiento de conjuros. La información presentada a continuación detalla cómo usar esas reglas con los conjuros de brujo, que encontrarás más adelante en la lista de conjuros de brujo de la descripción de la clase. Trucos. Conoces dos trucos de brujo de tu elección. Se recomiendan descarga sobrenatural y prestidigitación. Cada vez que subas un nivel de brujo, puedes sustituir uno de tus trucos de este rasgo por otro truco de brujo de tu elección. Cuando alcanzas los niveles 4 y 10 de brujo, aprendes otro truco de brujo de tu elección, como se muestra en la columna “Trucos” de la tabla “Rasgos de brujo”. Espacios de conjuro. La tabla “Rasgos de brujo” muestra cuántos espacios de conjuro tienes para lanzar tus conjuros de brujo de los niveles 1 a 5. La tabla también te indica de qué nivel son dichos espacios, todos los cuales son del mismo nivel. Recuperas todos los espacios utilizados de Magia del pacto tras finalizar un descanso corto o largo. Por ejemplo, en el nivel 5 de brujo tienes dos espacios de conjuro de nivel 3. Para lanzar el conjuro de nivel 1 hechizar persona, deberás gastar uno de esos espacios y lo lanzarás como un conjuro de nivel 3. Conjuros preparados de nivel 1 y superiores. Preparas una serie de conjuros de nivel 1 y superiores, que son los que podrás lanzar con este rasgo. Para empezar, elige dos conjuros de brujo de nivel 1. Se recomiendan hechizar persona y maleficio. El número de conjuros de tu lista aumenta conforme subes de nivel de brujo, como se muestra en la columna “Conjuros preparados” de la tabla “Rasgos de brujo”. Cuando ese número aumente, elige conjuros de brujo adicionales hasta que el número de conjuros de tu lista coincida con el número de la tabla. Los conjuros que elijas deben ser de un nivel igual o inferior al que aparece en la columna “Nivel de los espacios” para tu nivel. Cuando alcanzas el nivel 6, por ejemplo, aprendes un nuevo conjuro de brujo que puede ser de los niveles 1 a 3. Si otro rasgo de brujo te proporciona conjuros que siempre tienes preparados, esos conjuros no cuentan para el total que puedes preparar con este rasgo, pero sí que cuentan como conjuros de brujo para ti. Cambiar los conjuros preparados. Cada vez que subas un nivel de brujo, puedes sustituir un conjuro de tu lista por otro conjuro de brujo de un nivel adecuado. Aptitud mágica. El Carisma es tu aptitud mágica en lo que respecta a tus conjuros de brujo. Canalizador mágico. Puedes utilizar un canalizador arcano como canalizador mágico para tus conjuros de brujo.","astucia mágica":"Puedes llevar a cabo un rito esotérico durante 1 minuto. Al terminarlo, recuperas una cantidad de espacios de conjuro utilizados de Magia del pacto igual o inferior a la mitad de tu máximo (redondeando hacia arriba). Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso largo.","subclase de brujo":"Consigues una subclase de brujo de tu elección. La subclase de patrón infernal se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de brujo. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de brujo e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de brujo.","contactar patrón":"Antes solías ponerte en contacto con tu patrón a través de intermediarios. Ahora puedes comunicarte directamente, ya que siempre tienes el conjuro contactar con otro plano preparado. Con este rasgo, puedes lanzar el conjuro sin gastar un espacio de conjuro para contactar con tu patrón y superas automáticamente la tirada de salvación del conjuro. Cuando lances el conjuro con este rasgo, no podrás volver a hacerlo de esta forma hasta que finalices un descanso largo.","arcanum místico":"Tu patrón te recompensa con un secreto mágico denominado arcanum. Escoge uno de los conjuros de brujo de nivel 6 como este arcanum. Puedes lanzar tu conjuro de arcanum una vez sin gastar un espacio de conjuro y debes finalizar un descanso largo antes de poder volver a lanzarlo de este modo. Obtendrás más conjuros de brujo de tu elección que podrás lanzar de esta forma cuando alcances los niveles 13 (conjuro de nivel 7), 15 (conjuro de nivel 8) y 17 (conjuro de nivel 9) de brujo, como se muestra en la tabla “Rasgos de brujo”. Recuperas todos los usos de tu Arcanum místico tras finalizar un descanso largo. Siempre que subas un nivel de brujo, puedes sustituir uno de tus conjuros de arcanum por otro conjuro de brujo del mismo nivel.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del destino.","maestro sobrenatural":"Cuando empleas tu rasgo Astucia mágica, recuperas todos los espacios de conjuro utilizados de Magia del pacto."},"Clérigo":{"lanzamiento de conjuros":"Has aprendido a lanzar conjuros gracias a la oración y la meditación. Consulta el capítulo “Conjuros” para ver las reglas sobre el lanzamiento de conjuros. La información presentada a continuación detalla cómo usar esas reglas con los conjuros de clérigo, que encontrarás más adelante en la lista de conjuros de clérigo de la descripción de la clase. Trucos. Conoces tres trucos de tu elección esco gidos de entre los de la lista de conjuros de clérigo. Se recomiendan guía, llama sagrada y taumaturgia. Cada vez que subas un nivel de clérigo, puedes sustituir uno de tus trucos por otro truco de tu elección de la lista de conjuros de clérigo. Cuando alcances los niveles 4 y 10 de clérigo, aprenderás otro truco de tu elección de la lista de conjuros de clérigo, como se muestra en la columna “Trucos” de la tabla “Rasgos de clérigo”. Espacios de conjuro. La tabla “Rasgos de clérigo” muestra cuántos espacios de conjuro tienes para lanzar tus conjuros de nivel 1 y superiores. Recuperas todos los espacios utilizados tras finalizar un descanso largo. Conjuros preparados de nivel 1 y superiores. Preparas una serie de conjuros de nivel 1 y superiores, que son los que podrás lanzar con este rasgo. Para empezar, elige cuatro conjuros de nivel 1 de la lista de conjuros de clérigo. Se recomiendan bendición, curar heridas, escudo de fe y saeta guía. El número de conjuros de tu lista aumenta conforme subes de nivel de clérigo, como se muestra en la columna “Conjuros preparados” de la tabla “Rasgos de clérigo”. Cuando ese número aumente, elige conjuros adicionales de la lista de conjuros de clérigo hasta que el número de conjuros de tu lista coincida con el número de la tabla. Estos conjuros deben ser de un nivel para el que tengas espacios de conjuro. Por ejemplo, si eres una clériga de nivel 3, podrías preparar cualquier combinación de seis conjuros de nivel 1 o 2. Si otro rasgo de clérigo te proporciona conjuros que siempre tienes preparados, esos conjuros no cuentan para el total que puedes preparar con este rasgo, pero sí que cuentan como conjuros de clérigo para ti. Cambiar los conjuros preparados. Tras finalizar un descanso largo, puedes cambiar los conjuros que tienes preparados sustituyendo los que quieras por otros conjuros de clérigo para los que tengas espacios de conjuro. 48 Aptitud mágica. La Sabiduría es tu aptitud mágica en lo que respecta a tus conjuros de clérigo. Canalizador mágico. Puedes utilizar un símbolo sagrado como canalizador mágico para tus conjuros de clérigo.","orden divina":"Te has consagrado a una de las siguientes funciones sacras, a tu elección. Protector. Te has entrenado para el combate y ganas competencia con armas marciales y entrenamiento con armaduras pesadas. Taumaturgo. Conoces un truco adicional de la lista de conjuros de clérigo. Además, tu conexión mística con lo divino te proporciona un bonificador a tus pruebas de Inteligencia (Conocimiento arcano y Religión). El bonificador es igual a tu modificador por Sabiduría (mínimo de +1).","canalizar divinidad":"Puedes canalizar energía divina directamente de los Planos Exteriores para alimentar varios efectos mágicos. Empiezas con dos de estos efectos: Chispa divina y Expulsar muertos vivientes, que se describen a continuación. Cada vez que utilices el rasgo Canalizar divinidad de esta clase, elige qué efecto de esta clase creas. En niveles superiores de clérigo recibes opciones adicionales. Puedes usar el rasgo Canalizar divinidad dos veces. Recuperas uno de los usos gastados tras finalizar un descanso corto y todos tras finalizar un descanso largo. Obtienes usos adicionales cuando alcanzas ciertos niveles de clérigo, como se muestra en la columna “Canalizar divinidad” de la tabla “Rasgos de clérigo”. Si un efecto de Canalizar divinidad requiere una tirada de salvación, la CD será igual a la CD de salva ción de conjuros del rasgo Lanzamiento de conjuros de esta clase. Chispa divina. Como acción de magia, diriges tu símbolo sagrado hacia otra criatura que puedas ver a 9 m o menos de ti y concentras energía divina en ella. Tira 1d8 y suma tu modificador por Sabiduría. Puedes hacer que la criatura recupere una cantidad de puntos de golpe igual al resultado u obligar a la criatura a hacer una tirada de salvación de Constitución. Si la falla, sufrirá una cantidad de daño necrótico o radiante (a tu elección) igual a ese resultado. Si la supera, sufrirá la mitad de daño (redondeando hacia abajo). Tira 1d8 adicional cuando alcances los niveles 7 (2d8), 13 (3d8) y 18 (4d8) de clérigo. Expulsar muertos vivientes. Como acción de magia, muestras tu símbolo sagrado y rechazas a los muertos vivientes. Cada muerto viviente de tu elección a 9 m o menos de ti deberá hacer una tirada de salvación de Sabiduría. Si la falla, tendrá los estados de asustado e incapacitado durante 1 minuto. Durante ese tiempo, tratará de alejarse de ti todo lo que pueda en sus turnos. Este efecto termina antes de tiempo si la criatura sufre daño, si tienes el estado de incapacitado o si mueres.","subclase de clérigo":"Consigues una subclase de clérigo de tu elección. La subclase del dominio de la vida se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de clérigo. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de clérigo e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de clérigo.","abrasar muertos vivientes":"Cuando utilices Expulsar muertos vivientes, puedes tirar una cantidad de d8 igual a tu modificador por Sabiduría (mínimo 1d8) y sumar los resultados. Todos los muertos vivientes que fallen su tirada de salvación contra ese uso de Expulsar muertos vivientes sufrirán una cantidad de daño radiante igual al resultado total de las tiradas. Este daño no pone fin al efecto de expulsión.","golpes benditos":"Te imbuyes de poder divino en la batalla. Obtienes una de las siguientes opciones, a tu elección (si obtienes cualquiera de ellas por una subclase de clérigo de un libro antiguo, utiliza solo la opción que escojas para este rasgo). Golpe divino. Una vez en cada uno de tus turnos, cuando aciertes a una criatura con una tirada de ataque usando un arma, podrás hacer que el objetivo sufra 1d8 de daño necrótico o radiante adicional (a tu elección). Lanzamiento potente. Sumas tu modificador por Sabiduría al daño que causas con cualquier truco de clérigo.","intercesión divina":"Puedes recurrir a tu deidad o panteón para que intervenga en tu nombre. Como acción de magia, elige cualquier conjuro de clérigo de nivel 5 o inferior que no requiera una reacción para lanzarlo. Como parte de la misma acción, lanzas ese conjuro sin gastar un espacio de conjuro o sin necesidad de componentes materiales. No podrás volver a utilizar este rasgo hasta que finalices un descanso largo.","golpes benditos mejorados":"La opción elegida para Golpes benditos se vuelve más poderosa. 49 Golpe divino. El daño adicional de tu Golpe divino aumenta a 2d8. Lanzamiento potente. Cuando lances un truco de clérigo y causes daño a una criatura con él, podrás transmitir vitalidad a ti o a otra criatura que esté a 18 m o menos de ti; se concederá una cantidad de puntos de golpe temporales igual al doble de tu modificador por Sabiduría.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del destino.","intercesión divina mayor":"Puedes solicitar una intercesión divina todavía más poderosa. Cuando uses tu rasgo Intercesión divina, puedes elegir deseo al seleccionar un conjuro. Si lo haces, no podrás volver a usar Intercesión divina hasta que finalices 2d4 descansos largos."},"Druida":{"druídico":"Sabes druídico, el idioma secreto de los druidas. Mientras aprendías esta lengua antigua, accediste a la magia para comunicarte con los animales, por lo que siempre tienes el conjuro hablar con los animales preparado. Puedes utilizar el druídico para dejar mensajes ocultos. Tanto tú como cualquiera que conozca este idioma os percataréis de inmediato de la presencia de estos mensajes. Los demás deberán superar una prueba de Inteligencia (Investigación) con CD 15 para detectarlos, pero no podrán descifrarlos sin recurrir a la magia.","lanzamiento de conjuros":"Has aprendido a lanzar conjuros estudiando las fuerzas místicas de la naturaleza. Consulta el capítulo “Conjuros” para ver las reglas sobre el lanza miento de conjuros. La información presentada a continuación detalla cómo usar esas reglas con los conjuros de druida, que encontrarás más adelante en la lista de conjuros de druida de la descripción de la clase. Trucos. Conoces dos trucos de tu elección esco gidos de entre los de la lista de conjuros de druida. Se recomiendan crear llama y saber druídico. Cada vez que subas un nivel de druida, puedes sustituir uno de tus trucos por otro truco de tu elección de la lista de conjuros de druida. Cuando alcances los niveles 4 y 10 de druida, aprenderás otro truco de tu elección de la lista de conjuros de druida, como se muestra en la columna “Trucos” de la tabla “Rasgos de druida”. Espacios de conjuro. La tabla “Rasgos de druida” muestra cuántos espacios de conjuro tienes para lanzar tus conjuros de nivel 1 y superiores. Recuperas todos los espacios utilizados tras finalizar un descanso largo. Conjuros preparados de nivel 1 y superiores. Preparas una serie de conjuros de nivel 1 y superiores, que son los que podrás lanzar con este rasgo. Para empezar, elige cuatro conjuros de nivel 1 de la lista de conjuros de druida. Se recomiendan curar heridas, encantar animal, fuego feérico y ola atronadora. El número de conjuros de tu lista aumenta conforme subes de nivel de druida, como se muestra en la columna “Conjuros preparados” de la tabla “Rasgos de druida”. Cuando ese número aumente, elige conjuros adicionales de la lista de conjuros de druida hasta que el número de conjuros de tu lista coincida con el número de la tabla. Estos conjuros deben ser de un nivel para el que tengas espacios de conjuro. Por ejemplo, si eres une druida de nivel 3, podrías preparar cualquier combinación de seis conjuros de nivel 1 o 2. 53 Si otro rasgo de druida te proporciona conjuros que siempre tienes preparados, esos conjuros no cuentan para el total que puedes preparar con este rasgo, pero sí que cuentan como conjuros de druida para ti. Cambiar los conjuros preparados. Tras finalizar un descanso largo, puedes cambiar los conjuros que tienes preparados sustituyendo los que quieras por otros conjuros de druida para los que tengas espacios de conjuro. Aptitud mágica. La Sabiduría es tu aptitud mági ca en lo que respecta a tus conjuros de druida. Canalizador mágico. Puedes utilizar un canalizador druídico como canalizador mágico para los conjuros de druida.","orden primigenia":"Te has consagrado a una de las siguientes funciones sacras, a tu elección. Guardián. Te has entrenado para el combate y ganas competencia con armas marciales y entrenamiento con armaduras medias. Naturalista. Conoces un truco adicional de la lista de conjuros de druida. Además, tu conexión mística con la naturaleza te proporciona un bonificador a tus pruebas de Inteligencia (Conocimiento arcano y Naturaleza). El bonificador es igual a tu modificador por Sabiduría (mínimo de +1).","compañero salvaje":"Puedes invocar un espíritu de la naturaleza que adopta la forma de un animal para ayudarte. Como acción de magia, puedes gastar un espacio de con juro o un uso de tu rasgo Forma salvaje para lanzar el conjuro encontrar familiar sin necesidad de componentes materiales. Cuando lances el conjuro de esta forma, el familiar será un feérico y desaparecerá tras finalizar un descanso largo.","forma salvaje":"El poder de la naturaleza te permite transformarte en un animal. Como acción adicional, adoptas la forma de una bestia que hayas aprendido para este rasgo (consulta “Formas conocidas” a continuación). Conservas esa forma durante una cantidad de horas igual a la mitad de tu nivel de druida o hasta que vuelvas a utilizar Forma salvaje, tengas el estado de incapacitado o mueras. También puedes abandonar la forma antes de tiempo como acción adicional. Número de usos. Puedes utilizar el rasgo Forma salvaje dos veces. Recuperas uno de los usos gastados tras finalizar un descanso corto y todos tras finalizar un descanso largo. Obtienes usos adicionales cuando alcanzas ciertos niveles de druida, como se muestra en la columna “Forma salvaje” de la tabla “Rasgos de druida”. Formas conocidas. Conoces cuatro formasdebestiapara este rasgo, escogidas de entre los perfiles de criaturas de tipo “bestia” que tengan un valor de desafío máximo de 1/4 y que no tengan una velocidad volando (consulta las opciones de perfiles en el apartado “Animales” del capítulo “Monstruos”). Se recomiendan las siguientes bestias: araña, caballo de monta, lobo y rata. Tras finalizar un descanso largo, podrás reemplazar una de tus formas conocidas por otra que cumpla los requisitos. Cuando alcances determinados niveles de druida, la cantidad de formas conocidas y el valor de desafío máximo de estas formas aumentan, como se muestra en la tabla “Formas de bestia”. Además, a partir del nivel 8 podrás adoptar una forma que tenga una velocidad volando. Al escoger las formas conocidas, puedes consultar otras fuentes para buscar más bestias si tu Game Master te lo permite. Formas de bestia Nivel de druida Formas conocidas VD máx. Velocidad volando 2 4 1/4 No 4 6 1/2 No Reglas con forma de bestia. Mientras tengas la forma de una bestia, conservas tu personalidad, recuerdos y capacidad de hablar, y se aplican las siguientes normas: 8 8 1 Sí Puntos de golpe temporales. Cuando te transfor mas usando Forma salvaje, obtienes una cantidad de puntos de golpe temporales igual a tu nivel de druida. Perfil. Tu perfil se sustituye por el perfil de la bestia, pero conservas tu tipo de criatura, puntos de golpe, dados de puntos de golpe, puntuaciones de Inteligencia, Sabiduría y Carisma, rasgos de clase, idiomas y dotes. También conservas tus competencias en habilidades y tiradas de salva ción y utilizas tu bonificador por competencia con ellas, además de obtener las competencias de la criatura. Si el modificador de una habilidad o tira da de salvación del perfil de la bestia es superior al tuyo, usa el de la bestia. Sin lanzamiento de conjuros. No puedes lanzar conjuros, pero cambiar de forma no te hace perder la concentración ni interfiere de ningún otro modo con un conjuro que ya hayas lanzado. Objetos. Tu capacidad de manejar objetos depende de las extremidades de la bestia cuya forma hayas adoptado. Además, eliges si tu equipo cae en tu espacio, se funde con la nueva forma o lo sigues llevando puesto. El equipo que lleves puesto funcionará con normalidad, pero tu GM determinará si es factible que la nueva forma pueda llevar un objeto de equipo concreto, en función del tamaño y la forma de la criatura. Tu equipo no cambia de forma o tamaño para adaptarse a la nueva forma y cualquier objeto que esta no pueda llevar puesto deberá caer al suelo o fundirse con la nueva forma. El equipo que se funde con la forma no tendrá efecto mientras conserves esa forma.","subclase de druida":"Consigues una subclase de druida de tu elección. La subclase del círculo de la tierra se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de druida. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de druida e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de druida.","resurgimiento salvaje":"Una vez en cada uno de tus turnos, si no te quedan usos de Forma salvaje, puedes obtener un uso gastando un espacio de conjuro (no requiere acción). Además, puedes gastar un uso de tu rasgo Forma salvaje (no requiere acción) para obtener un espacio de conjuro de nivel 1, pero no podrás volver a hacerlo hasta que finalices un descanso largo.","furia elemental":"El poder de los elementos fluye por ti. Obtienes una de las siguientes opciones, a tu elección. Golpe primordial. Una vez en cada uno de tus turnos, cuando aciertes a una criatura con una tirada de ataque usando un arma o un ataque de una bestia en Forma salvaje, podrás hacer que el objetivo sufra 1d8 de daño de frío, fuego, relámpago o trueno adicional (elígelo cuando aciertes). Lanzamiento potente. Sumas tu modificador por Sabiduría al daño que causas con cualquier truco de druida.","furia elemental mejorada":"La opción elegida para Furia elemental se vuelve más poderosa, como se detalla a continuación. Golpe primordial. El daño adicional de tu Golpe primordial aumenta a 2d8. Lanzamiento potente. Cuando lances un truco de druida con un alcance de 3 m o más, el alcance del conjuro aumentará en 90 m.","conjurar como bestia":"Mientras utilices Forma salvaje, podrás lanzar conjuros en forma de bestia, salvo cualquier conjuro que tenga un componente material que tenga un coste especificado o que se consuma como parte del conjuro.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del viaje dimensional.","archidruida":"La vitalidad de la naturaleza florece en ti de manera constante, lo que te otorga los siguientes beneficios. Forma salvaje perenne. Cuando tires iniciativa y no te queden usos de Forma salvaje, recuperas uno de los usos gastados. Mago de la naturaleza. Puedes convertir los usos de Forma salvaje en un espacio de conjuro (no requiere acción). Elige una cantidad de usos no gastados de Forma salvaje para convertirlos en un único espacio de conjuro. Cada uso aporta 2 niveles de conjuro. Por ejemplo, si conviertes dos usos de Forma salvaje, produces un espacio de conjuro de nivel 4. Cuando uses este beneficio, no podrás volver a hacerlo hasta que finalices un descanso largo. Longevidad. La magia primigenia que dominas ralentiza tu envejecimiento. Por cada diez años que pasen, tu cuerpo envejece solo uno."},"Explorador":{"lanzamiento de conjuros":"Has aprendido a canalizar la esencia mágica de la naturaleza para lanzar conjuros. Consulta el capítulo “Conjuros” para ver las reglas sobre el lanzamiento de conjuros. La información presentada a continuación detalla cómo usar esas reglas con los conjuros de explorador, que encontrarás más adelante en la lista de conjuros de explorador de la descripción de la clase. Espacios de conjuro. La tabla “Rasgos de explorador” muestra cuántos espacios de conjuro tienes para lanzar tus conjuros de nivel 1 y superiores. Recuperas todos los espacios utilizados tras finalizar un descanso largo. Conjuros preparados de nivel 1 y superiores. Preparas una serie de conjuros de nivel 1 y superiores, que son los que podrás lanzar con este rasgo. Para empezar, elige dos conjuros de explorador de nivel 1. Se recomiendan curar heridas y golpe apresador. 59 El número de conjuros de tu lista aumenta conforme subes de nivel de explorador, como se muestra en la columna “Conjuros preparados” de la tabla “Rasgos de explorador”. Cuando ese número aumente, elige conjuros de explorador adicionales hasta que el número de conjuros de tu lista coincida con el número de la tabla “Rasgos de explorador”. Estos conjuros deben ser de un nivel para el que tengas espacios de conjuro. Por ejemplo, si eres une exploradore de nivel 5, podrías preparar cualquier combinación de seis conjuros de explorador de nivel 1 o 2. Si otro rasgo de explorador te proporciona conjuros que siempre tienes preparados, esos conjuros no cuentan para el total que puedes preparar con este rasgo, pero sí que cuentan como conjuros de explorador para ti. Cambiar los conjuros preparados. Tras finalizar un descanso largo, puedes sustituir un conjuro de tu lista por otro conjuro de explorador para el que tengas espacios de conjuro. Aptitud mágica. La Sabiduría es tu aptitud mági ca en lo que respecta a tus conjuros de explorador. Canalizador mágico. Puedes utilizar un canalizador druídico como canalizador mágico para los conjuros de explorador.","enemigo predilecto":"Siempre tienes el conjuro marca del cazador preparado. Puedes lanzarlo dos veces sin gastar un espacio de conjuro y recuperas todos los usos de esta capacidad tras finalizar un descanso largo. La cantidad de veces que puedes lanzar el conjuro sin gastar un espacio aumenta según alcanzas ciertos niveles de explorador, como se muestra en la columna “Enemigo predilecto” de la tabla “Rasgos de explorador”.","maestría con armas":"Tu entrenamiento con armas te permite utilizar las propiedades de maestría con dos tipos de armas de tu elección con las que tengas competencia, como arcos largos y espadas cortas. Tras finalizar un descanso largo, puedes cambiar los tipos de armas elegidas. Por ejemplo, podrías pasar a utilizar las propiedades de maestría con cimitarras y espadas largas.","estilo de combate":"Obtienes una dote de estilo de combate de tu elección (consulta el capítulo “Dotes”). En lugar de elegir una de esas dotes, puedes elegir la opción presentada a continuación. Guerrero druídico. Aprendes dos trucos de druida de tu elección (consulta la sección de la clase druida para ver la lista de conjuros de druida). Se recomiendan guía y voluta estelar. Los trucos elegidos cuentan como conjuros de explorador para ti y la Sabiduría es tu aptitud mágica para lanzarlos. Cada vez que subas un nivel de explorador, puedes sustituir uno de estos trucos por otro truco de druida.","explorador hábil":"Tus viajes te proporcionan los siguientes beneficios. Idiomas. Conoces dos idiomas de tu elección de las tablas de idiomas del capítulo “Creación de personajes”. Pericia. Escoge una de tus competencias en habilidades con las que no tengas pericia. Ganas pericia en esa habilidad.","subclase de explorador":"Consigues una subclase de explorador de tu elección. La subclase de cazador se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de explorador. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de explorador e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de explorador.","ataque adicional":"Cuando lleves a cabo la acción de atacar en tu turno, podrás hacer dos ataques en lugar de uno.","errante":"Tu velocidad aumenta en 3 m si no llevas armadura pesada. También tienes una velocidad nadando y una velocidad trepando iguales a tu velocidad.","pericia":"Escoge dos de tus competencias en habilidades con las que no tengas pericia. Ganas pericia en esas habilidades.","infatigable":"Las fuerzas primigenias te ayudan ahora en tus viajes, lo que te otorga los siguientes beneficios. Puntos de golpe temporales. Como acción de magia, puedes concederte una cantidad de puntos de golpe temporales igual a 1d8 más tu modificador por Sabiduría (mínimo de 1). Puedes usar esta acción una cantidad de veces igual a tu modificador por Sabiduría (mínimo una vez) y recuperas todos los usos tras finalizar un descanso largo. Disminuir cansancio. Tras finalizar un descanso corto, tu nivel de cansancio, si lo tienes, se reduce en 1.","cazador persistente":"Sufrir daño no rompe tu concentración de marca del cazador.","velo de la naturaleza":"Invocas espíritus de la naturaleza para esconderte mágicamente. Como acción adicional, puedes otorgarte el estado de invisible hasta el final de tu siguiente turno. 60 Puedes usar este rasgo una cantidad de veces igual a tu modificador por Sabiduría (mínimo una vez) y recuperas todos los usos tras finalizar un descanso largo.","cazador preciso":"Tienes ventaja en las tiradas de ataque contra la criatura que tenga tu marca del cazador sobre ella.","sentidos salvajes":"Tu conexión con las fuerzas de la naturaleza te otorga visión ciega hasta 9 m.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del viaje dimensional.","azote de enemigos":"El dado de daño de tu marca del cazador es un d10 en lugar de un d6."},"Guerrero":{"estilo de combate":"Has pulido tu destreza marcial y obtienes una dote de estilo de combate de tu elección (consulta el capítulo “Dotes”). Se recomienda Defensa. Tomar aliento Maestría con armas Cada vez que subas un nivel de guerrero, puedes sustituir la dote que hayas elegido por otra dote de estilo de combate.","maestría con armas":"Tu entrenamiento con armas te permite utilizar las propiedades de maestría con tres tipos de armas sencillas o marciales de tu elección. Tras finalizar un descanso largo, puedes llevar a cabo ejercicios con armas y cambiar una de dichas elecciones. Cuando alcances ciertos niveles de guerrero, adquirirás la capacidad de usar las propiedades de maestría con más tipos de armas, como se muestra en la columna “Maestría con armas” de la tabla “Rasgos de guerrero”.","tomar aliento":"Posees una pequeña reserva de resistencia física y mental a la que puedes recurrir. Como acción adicional, puedes usarla para recuperar una cantidad de puntos de golpe igual a 1d10 más tu nivel de guerrero. Puedes usar este rasgo dos veces. Recuperas uno de los usos gastados tras finalizar un descanso corto y todos tras finalizar un descanso largo. Obtienes usos adicionales cuando alcanzas ciertos niveles de guerrero, como se muestra en la columna “Tomar aliento” de la tabla “Rasgos de guerrero”.","acción súbita":"Puedes superar tus límites normales durante un instante. En tu turno, puedes llevar a cabo una acción más, salvo la acción de magia. Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso corto o largo. A partir del nivel 17, podrás usarlo dos veces antes de descansar, pero solo una vez por turno.","mente táctica":"Tienes facilidad para la estrategia dentro y fuera del campo de batalla. Cuando falles una prueba de característica, podrás gastar un uso de tu rasgo Tomar aliento para esforzarte por superarla. En vez de recuperar puntos de golpe, tiras 1d10 y sumas el resultado a la prueba de característica, lo que podría convertir el fallo en un éxito. Si sigues sin superar la prueba, este uso de Tomar aliento no se gasta.","subclase de guerrero":"Consigues una subclase de guerrero de tu elección. La subclase de campeón se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de guerrero. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de guerrero e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 6, 8, 12, 14 y 16 de guerrero.","ataque adicional":"Cuando lleves a cabo la acción de atacar en tu turno, podrás hacer dos ataques en lugar de uno.","desplazamiento táctico":"Cuando uses tu rasgo Tomar aliento con una acción adicional, podrás moverte hasta la mitad de tu velocidad sin provocar ataques de oportunidad.","indómito":"Si fallas una tirada de salvación, puedes repetirla con un bonificador igual a tu nivel de guerrero. Deberás quedarte con el nuevo resultado y no podrás volver a utilizar este rasgo hasta que finalices un descanso largo. Puedes usar este rasgo dos veces entre descansos largos a partir del nivel 13 y tres veces entre descansos largos a partir del nivel 17.","maestro táctico":"Cuando ataques usando un arma con la que puedas utilizar su propiedad de maestría, puedes sustituir la propiedad para ese ataque por la de debilitar, empujar o ralentizar.","dos ataques adicionales":"Cuando lleves a cabo la acción de atacar en tu turno, podrás hacer tres ataques en lugar de uno.","ataques estudiados":"Estudias a tus adversarios y aprendes con cada ataque que realizas. Si haces una tirada de ataque contra una criatura y fallas, tendrás ventaja en tu siguiente tirada de ataque contra esa criatura antes del final de tu siguiente turno.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don de la pericia en combate.","tres ataques adicionales":"Cuando lleves a cabo la acción de atacar en tu turno, podrás hacer cuatro ataques en lugar de uno."},"Hechicero":{"lanzamiento de conjuros":"Recurres a tu magia innata, lo que te permite lanzar conjuros. Consulta el capítulo “Conjuros” para ver las reglas sobre el lanzamiento de conjuros. La información presentada a continuación detalla cómo usar esas reglas con los conjuros de hechicero, que encontrarás más adelante en la lista de conjuros de hechicero de la descripción de la clase.","hechicería innata":"Un suceso de tu pasado dejó una marca indeleble en ti, llenándote de magia latente. Como acción adicional, puedes desatar esa magia durante 1 minuto, durante el cual obtienes los siguientes beneficios: • La CD de salvación de tus conjuros de hechicero aumenta en 1. • Tienes ventaja en las tiradas de ataque de los conjuros de hechicero que lances. Puedes usar este rasgo dos veces y recuperas todos los usos tras finalizar un descanso largo.","fuente de magia":"Puedes acceder a una abundante fuente de magia que nace de tu interior. Esta fuente se representa mediante una serie de puntos de hechicería, que te permiten crear una gran variedad de efectos mágicos. Posees 2 puntos de hechicería, pero obtendrás más conforme subas de nivel en esta clase, como se muestra en la columna “Puntos de hechicería” de la tabla “Rasgos de hechicero”. No puedes tener más puntos de hechicería que la cantidad indicada en la tabla para tu nivel. Recuperas todos los puntos de hechicería gastados tras finalizar un descanso largo. Puedes emplear tus puntos de hechicería en las opciones presentadas a continuación y en otros rasgos que usan dichos puntos, como el de Metamagia. Convertir espacios de conjuro en puntos de hechicería. Puedes gastar un espacio de conjuro para obtener tantos puntos de hechicería como el nivel del espacio (no requiere acción). Crear espacios de conjuro. Como acción adicional, puedes transformar puntos de hechicería que no hayas gastado aún en un espacio de conjuro. La tabla “Crear espacios de conjuro” indica el coste de crear un espacio de conjuro de un nivel determinado y el nivel mínimo de hechicero que debes tener para crear un espacio. Puedes crear espacios de conjuro de nivel 5 como máximo. Cualquier espacio creado mediante este rasgo se desvanece tras finalizar un descanso largo.","metamagia":"Como la magia fluye desde tu interior, puedes alterar tus conjuros y adaptarlos a conveniencia. Consigues dos de las opciones de metamagia de tu elección del apartado “Opciones de metamagia” que aparece más adelante en la descripción de esta clase. Usarás las opciones elegidas para modificar temporalmente los conjuros que lances. Para usar una, deberás gastar la cantidad de puntos de hechicería que cueste. Solo puedes usar una opción de metamagia en un conjuro cuando lo lanzas, a menos que se especifique otra cosa en las opciones. Cada vez que subas un nivel de hechicero, puedes sustituir una de las opciones de metamagia por otra que no conozcas. Obtienes dos opciones más en el nivel 10 de hechicero y otras dos más en el nivel 17.","subclase de hechicero":"Consigues una subclase de hechicero de tu elección. La subclase de hechicería dracónica se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de hechicero. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de hechicero e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de hechicero.","recuperación mágica":"Tras finalizar un descanso corto, puedes recuperar una cantidad de puntos de hechicería igual o inferior a la mitad de tu nivel de hechicero (redondeando hacia abajo). Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso largo.","encarnación mágica":"Si no te quedan usos del rasgo Hechicería innata, puedes usarlo si gastas 2 puntos de hechicería cuando empleas la acción adicional para activarlo. Además, mientras tengas activo el rasgo Hechicería innata, puedes usar hasta dos de tus opciones de metamagia en cada conjuro que lances.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del viaje dimensional.","apoteosis arcana":"Mientras tengas activo el rasgo Hechicería innata, puedes usar una opción de metamagia en cada uno de tus turnos sin gastar puntos de hechicería."},"Mago":{"lanzamiento de conjuros":"Como estudiante de magia arcana que eres, has aprendido a lanzar conjuros. Consulta el capítulo “Conjuros” para ver las reglas sobre el lanzamiento de conjuros. La información presentada a continuación detalla cómo usar esas reglas con los conjuros de mago, que encontrarás más adelante en la lista de conjuros de mago de la descripción de la clase. Trucos. Conoces tres trucos de mago de tu elección. Se recomiendan luz, mano de mago y rayo de escarcha. Tras finalizar un descanso largo, puedes sustituir uno de tus trucos de este rasgo por otro truco de mago de tu elección. Cuando alcanzas los niveles 4 y 10 de mago, aprendes otro truco de mago de tu elección, como se muestra en la columna “Trucos” de la tabla “Rasgos de mago”. Libro de conjuros. Tu aprendizaje de mago cul minó con la creación de un libro único: tu libro de conjuros. Es un objeto Diminuto que pesa 1,5 kg, contiene 100 páginas y solo podéis leerlo tú o alguien que lance identificar. Tú decides la apariencia y los materiales del libro; por ejemplo, puede ser un volumen con los cantos cubiertos de pan de oro o páginas de vitela cosidas con bramante. El libro contiene los conjuros de nivel 1 y superiores que conoces. Empiezas con seis conjuros de mago de nivel 1 de tu elección. Se recomiendan armadura de mago, caída de pluma, detectar magia, dormir, ola atronadora y proyectil mágico. Siempre que subas un nivel de mago después del 1, añade dos conjuros de mago de tu elección a tu libro de conjuros. Estos conjuros deben ser de un nivel para el que tengas espacios de conjuro, como se indica en la tabla “Rasgos de mago”. Los conjuros son el resultado de la investigación arcana que llevas a cabo de forma habitual. Espacios de conjuro. La tabla “Rasgos de mago” muestra cuántos espacios de conjuro tienes para lanzar tus conjuros de nivel 1 y superiores. Recuperas todos los espacios utilizados tras finalizar un descanso largo. Conjuros preparados de nivel 1 y superiores. Preparas una serie de conjuros de nivel 1 y superiores, que son los que podrás lanzar con este rasgo. Para ello, elige cuatro conjuros de tu libro de conjuros. Estos conjuros deben ser de un nivel para el que tengas espacios de conjuro. El número de conjuros de tu lista aumenta conforme subes de nivel de mago, como se muestra en la columna “Conjuros preparados” de la tabla “Rasgos de mago”. Cuando ese número aumente, elige conjuros de mago adicionales hasta que el número de conjuros de tu lista coincida con el número de la tabla. Estos conjuros deben ser de un nivel para el que tengas espacios de conjuro. Por ejemplo, si eres une mague de nivel 3, podrías preparar cualquier combinación de seis conjuros de nivel 1 o 2 de tu libro de conjuros. Si otro rasgo de mago te proporciona conjuros que siempre tienes preparados, esos conjuros no cuentan para el total que puedes preparar con este rasgo, pero sí que cuentan como conjuros de mago para ti. Cambiar los conjuros preparados. Tras finalizar un descanso largo, puedes cambiar los conjuros que tienes preparados sustituyendo los que quieras por otros de tu libro de conjuros. Aptitud mágica. La Inteligencia es tu aptitud mágica en lo que respecta a tus conjuros de mago. Canalizador mágico. Puedes utilizar un canalizador arcano o tu libro de conjuros como canalizador mágico para tus conjuros de mago.","adepto en rituales":"Puedes lanzar de forma ritual cualquier conjuro de mago que figure en tu libro de conjuros y esté mar cado como “ritual”. No necesitas tenerlo preparado, pero debes leerlo del libro para lanzarlo de esta forma.","recuperación arcana":"Puedes recuperar parte de tu energía mágica estudiando tu libro de conjuros. Tras finalizar un descanso corto, puedes elegir espacios de conjuro gastados y recuperarlos. La suma de niveles de estos espacios de conjuro debe ser igual o inferior a la mitad de tu nivel de mago (redondeando hacia arriba) y ninguno de los espacios puede ser de nivel 6 o más. Por ejemplo, si eres une mague de nivel 4, podrás recuperar hasta dos niveles en espacios de conjuro, ya sea un espacio de conjuro de nivel 2 o dos espacios de nivel 1. Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso largo.","académico":"Mientras estudiabas magia, también te especia lizaste en otro campo. Elige una de las siguientes habilidades en la que tengas competencia: Conocimiento arcano, Historia, Investigación, Medicina, Naturaleza o Religión. Ganas pericia en la habilidad elegida.","subclase de mago":"Consigues una subclase de mago de tu elección. La subclase de evocador se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de mago. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de mago e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de mago.","memorizar conjuro":"Tras finalizar un descanso corto, puedes estudiar tu libro de conjuros y sustituir un conjuro de mago de nivel 1 o superior que tengas preparado con tu rasgo Lanzamiento de conjuros por otro de nivel 1 o superior del libro.","maestría sobre conjuros":"Has alcanzado tal maestría sobre ciertos conjuros que puedes lanzarlos a voluntad. Elige un conjuro de nivel 1 y otro de nivel 2 de tu libro de conjuros con un tiempo de lanzamiento de una acción. Siempre tienes esos conjuros preparados y puedes lanzarlos a su nivel más bajo sin gastar un espacio de conjuro. Para lanzar cualquiera de ellos a un nivel superior, deberás gastar un espacio de conjuro. Tras finalizar un descanso largo, puedes estudiar tu libro de conjuros y sustituir uno de los conjuros por otro del libro del mismo nivel que cumpla los requisitos. Ampliar y sustituir un libro de conjuros Los conjuros que añades a tu libro conforme subes de nivel reflejan tu continua investigación mágica, aunque puede que en tus aventuras encuentres otros conjuros que añadir al libro. Por ejemplo, quizá descubras un conjuro de mago en un pergamino de conjuro y quieras copiarlo. Copiar un conjuro en tu libro. Cuando encuentres un conjuro de mago de nivel 1 o superior, podrás añadirlo a tu libro de conjuros si es de un nivel que puedas preparar y dispones del tiempo suficiente para copiarlo. La transcripción exige 2 horas y 50 po por cada nivel del conjuro. Después, podrás preparar el conjuro como cualquier otro de tu libro. Copiar el libro. Puedes copiar un conjuro de tu libro de conjuros en otro libro. Este proceso es el mismo que cuando copias un conjuro en tu libro, pero más rápido, pues ya sabes cómo lanzarlo. Solo necesitas dedicar 1 hora e invertir 10 po por cada nivel del conjuro copiado. Si perdieras tu libro de conjuros, podrías recurrir al mismo procedimiento para transcribir los conjuros de mago que tengas preparados en ese momento en un nuevo libro. Para seguir llenándolo, tendrás que volver a encontrar conjuros nuevos. Por este motivo, muchos magos tienen un libro de conjuros de reserva.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del recuerdo de conjuros.","conjuros característicos":"Escoge dos conjuros de nivel 3 que figuren en tu libro de conjuros como conjuros característicos. Siempre tienes esos conjuros preparados y puedes lanzar cada uno de ellos una vez a nivel 3 sin gastar un espacio de conjuro. Una vez que los lances, no podrás volver a hacerlo de este modo hasta que finalices un descanso corto o largo. Para lanzar cualquiera de ellos a un nivel superior, deberás gastar un espacio de conjuro."},"Monje":{"artes marciales":"La práctica de las artes marciales te ha otorgado un dominio de los estilos de combate que emplean ataques sin armas y armas de monje, que son las siguientes: • armas cuerpo a cuerpo sencillas; • armas cuerpo a cuerpo marciales que tengan la propiedad “ligera”. Obtienes los siguientes beneficios mientras no lleves armadura ni portes un escudo y estés desar mado o empuñes únicamente armas de monje: Ataque sin armas adicional. Puedes hacer un ata que sin armas como acción adicional. Dado de Artes marciales. Puedes tirar 1d6 en lugar del daño normal de tus ataques sin armas o tus armas de monje. Este dado cambia según subes niveles como monje, como se muestra en la columna “Artes marciales” de la tabla “Rasgos de monje”. Ataques diestros. Puedes usar tu modificador por Destreza en lugar de tu modificador por Fuerza para las tiradas de ataque y de daño de tus ataques sin armas y tus armas de monje. Además, cuando uses las opciones de agarre o empujón de tu ataque sin armas, puedes usar tu modificador por Destreza en lugar de tu modificador por Fuerza para determinar la CD de salvación.","defensa sin armadura":"Mientras no lleves armadura ni portes un escudo, tu clase de armadura base será igual a 10 más tus modificadores por Destreza y Sabiduría.","concentración de monje":"Tu concentración y tu entrenamiento marcial te permiten utilizar una reserva interna de energía extraordinaria. Esta energía se representa mediante los puntos de concentración. Tu nivel de monje determina cuántos de estos puntos posees, como se muestra en la columna “Puntos de concentración” de la tabla “Rasgos de monje”. Puedes gastar estos puntos para mejorar o ali mentar determinados rasgos de monje. Empiezas con tres de estos rasgos: Defensa paciente, Paso del viento y Ráfaga de golpes, que se detallan a continuación. Cuando gastes un punto de concentración, no estará disponible hasta que finalices un descanso corto o largo, tras el cual recuperarás todos los puntos gastados. Algunos rasgos que usan puntos de concentración requieren que tu objetivo haga una tirada de salvación. La CD de salvación es igual a 8 más tu modificador por Sabiduría y tu bonificador por competencia. Defensa paciente. Puedes llevar a cabo la acción de destrabarse como acción adicional. De manera alternativa, puedes gastar 1 punto de concentración para llevar a cabo tanto la acción de destrabarse como la de esquivar como acción adicional. Paso del viento. Puedes llevar a cabo la acción de correr como acción adicional. De manera alternativa, puedes gastar 1 punto de concentración para llevar a cabo tanto la acción de destrabarse como la de correr como acción adicional, y tu distancia de salto se duplicará durante el turno. Ráfaga de golpes. Puedes gastar 1 punto de concentración para hacer dos ataques sin armas como acción adicional.","metabolismo asombroso":"Cuando tires iniciativa, puedes recuperar todos los puntos de concentración gastados. Cuando lo hagas, tira tu dado de Artes marciales y recupera una cantidad de puntos de golpe igual a tu nivel de monje más el resultado obtenido. Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso largo.","movimiento sin armadura":"Tu velocidad aumenta en 3 m si no llevas armadura ni portas un escudo. Esta bonificación aumenta cuando alcanzas ciertos niveles de monje, como se muestra en la tabla “Rasgos de monje”.","desviar ataques":"Cuando una tirada de ataque te acierte y su daño incluya los tipos contundente, cortante o perforante, puedes llevar a cabo una reacción para reducir el daño total que sufras del ataque. Se reducirá en 1d10 más tu modificador por Destreza y nivel de monje. Si reduces el daño a 0, puedes gastar 1 punto de concentración para redirigir una parte de la fuerza del ataque. Si lo haces, elige una criatura que puedas ver a 1,5 m o menos de ti si el ataque fue cuerpo a cuerpo o una criatura que puedas ver a 18 m o me nos de ti que no esté tras cobertura completa si el ataque fue a distancia. La criatura deberá superar una tirada de salvación de Destreza o sufrirá una cantidad de daño igual al resultado de dos tiradas de tu dado de Artes marciales más tu modificador por Destreza. El daño será del mismo tipo que inflija el ataque.","subclase de monje":"Consigues una subclase de monje de tu elección. La subclase del guerrero de la mano abierta se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de monje. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de monje e inferiores.","caída lenta":"Puedes llevar a cabo una reacción cuando caigas para reducir cualquier daño que sufras de la caída en una cantidad igual a cinco veces tu nivel de monje.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de monje.","ataque adicional":"Cuando lleves a cabo la acción de atacar en tu turno, podrás hacer dos ataques en lugar de uno.","golpe aturdidor":"Una vez por turno cuando aciertes a una criatura con un arma de monje o un ataque sin armas, pue des gastar 1 punto de concentración para intentar propinar un golpe aturdidor. El objetivo deberá hacer una tirada de salvación de Constitución. Si la falla, tendrá el estado de aturdido hasta el principio de tu siguiente turno. Si la supera, su velocidad se reducirá a la mitad hasta el principio de tu siguiente turno y la siguiente tirada de ataque realizada contra él antes de ese momento tendrá ventaja.","golpes potenciados":"Siempre que inflijas daño con tu ataque sin armas, puedes elegir entre causar daño de fuerza o su tipo de daño normal.","evasión":"Cuando sufras un efecto que te permita hacer una tirada de salvación de Destreza para sufrir solo la mitad de daño, no recibes daño alguno si la superas y solo sufres la mitad si la fallas. No te beneficias de este rasgo si tienes el estado de incapacitado.","movimiento acrobático":"Mientras no lleves armadura ni portes un escudo, obtienes la capacidad de moverte por superficies verticales y sobre líquidos sin caer durante el movimiento.","autorrestablecimiento":"Por pura fuerza de voluntad, puedes eliminar uno de los siguientes estados que te afecten al final de cada uno de tus turnos: asustado, envenenado o hechizado. Además, privarte de comida y bebida no te aplica niveles de cansancio.","concentración agudizada":"Tus rasgos Defensa paciente, Paso del viento y Ráfaga de golpes obtienen los siguientes beneficios: Defensa paciente. Cuando gastes un punto de concentración para usar Defensa paciente, obtienes una cantidad de puntos de golpe temporales igual al resultado de dos tiradas de tu dado de Artes marciales. Paso del viento. Cuando gastes un punto de concentración para usar Paso del viento, puedes elegir una criatura voluntaria Grande o más pequeña que esté a 1,5 m o menos de ti. Moverás a la criatura contigo hasta el final de tu turno. El movimiento de la criatura no provoca ataques de oportunidad. Ráfaga de golpes. Puedes gastar 1 punto de concentración para usar Ráfaga de golpes y hacer tres ataques sin armas en lugar de dos.","desviar energía":"Ahora puedes usar tu rasgo Desviar ataques contra ataques que causen cualquier tipo de daño, no solo contundente, cortante o perforante.","superviviente disciplinado":"Tu disciplina física y mental te otorga competencia en todas las tiradas de salvación. Además, cuando hagas una tirada de salvación y falles, puedes gastar 1 punto de concentración para repetirla, pero deberás utilizar el nuevo resultado.","concentración perfecta":"Cuando tires iniciativa y no utilices Metabolismo asombroso, recuperas los puntos de concentración gastados hasta que tengas 4 si te quedan 3 o menos.","defensa superior":"Al principio de tu turno, puedes gastar 3 puntos de concentración para protegerte del daño durante 1 minuto o hasta que tengas el estado de incapacitado. Durante ese tiempo, tendrás resistencia a todo el daño excepto al de fuerza.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del ataque imparable.","cuerpo y mente":"Has llevado tu cuerpo y mente a otro nivel. Tus puntuaciones de Destreza y Sabiduría aumentan en 4, hasta un máximo de 25."},"Paladín":{"imponer las manos":"Tu toque bendito puede curar heridas. Tienes una reserva de poder de curación que se rellena tras finalizar un descanso largo. Puedes recurrir a esta reserva para restaurar tantos puntos de golpe como cinco veces tu nivel de paladín. Como acción adicional, puedes tocar a una criatura (que puedes ser tú) y extraer energía de la reserva de curación para hacer que esa criatura recupere una cantidad de puntos de golpe, que como máximo será la cantidad que te quede en dicha reserva. También puedes gastar 5 puntos de golpe de la reserva para eliminar el estado de envenenada de la criatura, pero esos puntos gastados no restaurarán puntos de golpe.","lanzamiento de conjuros":"Has aprendido a lanzar conjuros gracias a la oración y la meditación. Consulta el capítulo “Conjuros” para ver las reglas sobre el lanzamiento de conjuros. La información presentada a continuación detalla cómo usar esas reglas con los conjuros de paladín, que encontrarás más adelante en la lista de conjuros de paladín de la descripción de la clase. Espacios de conjuro. La tabla “Rasgos de paladín” muestra cuántos espacios de conjuro tienes para lanzar tus conjuros de nivel 1 y superiores. Recuperas todos los espacios utilizados tras finalizar un descanso largo. Conjuros preparados de nivel 1 y superiores. Preparas una serie de conjuros de nivel 1 y superiores, que son los que podrás lanzar con este rasgo. Para empezar, elige dos conjuros de paladín de nivel 1. Se recomiendan castigo abrasador y heroísmo. El número de conjuros de tu lista aumenta conforme subes de nivel de paladín, como se muestra en la columna “Conjuros preparados” de la tabla “Rasgos de paladín”. Cuando ese número aumente, elige conjuros de paladín adicionales hasta que el número de conjuros de tu lista coincida con el número de la tabla “Rasgos de paladín”. Estos conjuros deben ser de un nivel para el que tengas espacios de conjuro. Por ejemplo, si eres un paladín de nivel 5, podrías preparar cualquier combinación de seis conjuros de paladín de nivel 1 o 2. Si otro rasgo de paladín te proporciona conjuros que siempre tienes preparados, esos conjuros no cuentan para el total que puedes preparar con este rasgo, pero sí que cuentan como conjuros de paladín para ti. Cambiar los conjuros preparados. Tras finalizar un descanso largo, puedes sustituir un conjuro de tu lista por otro conjuro de paladín para el que tengas espacios de conjuro. Aptitud mágica. El Carisma es tu aptitud mágica en lo que respecta a tus conjuros de paladín. Canalizador mágico. Puedes utilizar un símbolo sagrado como canalizador mágico para tus conjuros de paladín.","maestría con armas":"Tu entrenamiento con armas te permite utilizar las propiedades de maestría con dos tipos de armas de tu elección con las que tengas competencia, como espadas largas y jabalinas. Tras finalizar un descanso largo, puedes cambiar los tipos de armas elegidas. Por ejemplo, podrías pasar a utilizar las propiedades de maestría con alabardas y manguales.","castigo de paladín":"Siempre tienes el conjuro castigo divino preparado. Además, puedes lanzarlo sin gastar un espacio de conjuro, pero debes finalizar un descanso largo antes de poder volver a lanzarlo de este modo.","estilo de combate":"Obtienes una dote de estilo de combate de tu elección (consulta las dotes en el capítulo “Dotes”). En lugar de elegir una de esas dotes, puedes elegir la opción presentada a continuación. Guerrero bendito. Aprendes dos trucos de clérigo de tu elección (consulta la sección de la clase clérigo para ver la lista de conjuros de clérigo). Se recomiendan guía y llama sagrada. Los trucos elegidos cuentan como conjuros de paladín para ti y el Carisma es tu aptitud mágica para lanzarlos. Cada vez que subas un nivel de paladín, puedes sustituir uno de estos trucos por otro truco de clérigo. Romper tu juramento Los paladines siempre intentan alcanzar los más altos estándares de conducta, pero incluso los más entre gados pueden fallar. A veces, un paladín quebranta su juramento. Un paladín que rompe sus votos tiende a buscar la absolución. Para ello, y en señal de penitencia, pasa la noche en vela o lleva a cabo un ayuno. Tras finalizar el rito del perdón, el paladín puede hacer borrón y cuenta nueva. Si tu paladín rompe su juramento y no se arre piente, habla con tu GM. Tu paladín probablemente debería buscar una subclase más apropiada o incluso abandonar la clase y adoptar otra.","canalizar divinidad":"Puedes canalizar energía divina directamente de los Planos Exteriores para alimentar varios efectos mágicos. Empiezas con uno de esos efectos: Sentidos divinos, que se describe a continuación. Otros rasgos de paladín ofrecen opciones adicionales como efectos de Canalizar divinidad. Cada vez que utilices el rasgo Canalizar divinidad de esta clase, elige qué efecto de esta clase creas. Puedes usar el rasgo Canalizar divinidad dos veces. Recuperas uno de los usos gastados tras finalizar un descanso corto y todos tras finalizar un descanso largo. Obtienes un uso adicional cuando alcances el nivel 11 de paladín. Si un efecto de Canalizar divinidad requiere una tirada de salvación, la CD será igual a la CD de salva ción de conjuros del rasgo Lanzamiento de conjuros de esta clase. Sentidos divinos. Como acción adicional, puedes expandir tu percepción para detectar celestiales, infernales y muertos vivientes. Durante los siguientes 10 minutos o hasta que tengas el estado de incapacitado, conoces la ubicación de cualquier criatura de esos tipos que se encuentre a 18 m o menos de ti y su tipo de criatura. En el mismo radio, también detectarás la presencia de cualquier lugar u objeto que haya sido consagrado o profanado, como con el conjuro consagrar.","subclase de paladín":"Consigues una subclase de paladín de tu elección. La subclase del juramento de entrega se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de paladín. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de paladín e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de paladín.","ataque adicional":"Cuando lleves a cabo la acción de atacar en tu turno, podrás hacer dos ataques en lugar de uno.","corcel fiel":"Puedes invocar la ayuda de un corcel sobrenatural. Siempre tienes el conjuro hallar corcel preparado. También puedes lanzarlo una vez sin gastar un espacio de conjuro y recuperas la capacidad de hacerlo tras finalizar un descanso largo.","aura de protección":"Irradias un aura protectora e invisible en una emanación de 3 m que se origina de ti. El aura estará inactiva mientras tengas el estado de incapacitado. Tus aliados dentro del aura y tú obtenéis un bonificador a las tiradas de salvación igual a tu modificador por Carisma (mínimo de +1). Si hay otro paladín presente, una criatura solo puede beneficiarse de un Aura de protección a la vez; esa criatura elegirá cuál de ellas mientras esté dentro de ambas.","abjurar de los enemigos":"Como acción de magia, puedes gastar uno de los usos de Canalizar divinidad de esta clase para sobrecoger a tus enemigos. Mientras muestras tu símbolo sagrado o arma, puedes hacer objetivo a una cantidad de criaturas que puedas ver a 18 m o menos de ti igual a tu modificador por Carisma (mínimo una criatura). Cada objetivo deberá superar una tirada de salvación de Sabiduría o tendrá el estado de asustado durante 1 minuto o hasta recibir daño. Mientras esté asustado de esta forma, un objetivo solo podrá hacer una de estas opciones en sus turnos: moverse, realizar una acción o realizar una acción adicional.","aura de coraje":"Tus aliados y tú tenéis inmunidad al estado de asustados mientras estéis dentro de tu Aura de protección. Si un aliado asustado entra en el aura, ese estado no tendrá efecto en él mientras esté dentro.","golpes radiantes":"Ahora, tus golpes tienen un poder sobrenatural. Cuando aciertes a un objetivo con una tirada de ata que usando un arma cuerpo a cuerpo o un ataque sin armas, el objetivo recibirá 1d8 de daño radiante adicional.","toque reparador":"Cuando uses Imponer las manos sobre una cria tura, también podrás eliminar uno o más de los siguientes estados que la afecten: asustado, aturdido, cegado, ensordecido, hechizado o paralizado. Deberás gastar 5 puntos de golpe de la reserva de curación de Imponer las manos por cada uno de los estados que elimines, pero esos puntos gastados no restaurarán puntos de golpe.","expansión de aura":"Tu Aura de protección ahora es una emanación de 9 m.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don de la visión verdadera. Esta sección presenta la lista de conjuros de paladín. Los conjuros se organizan por su nivel y por orden alfabético y se indica la escuela mágica de cada uno de ellos. En la columna “Especial”, C significa que el conjuro requiere concentración, R significa que es un ritual y M significa que requiere un componente material específico."},"Pícaro":{"ataque furtivo":"Sabes cómo atacar sutilmente y aprovecharte de un enemigo distraído. Una vez por turno, puedes infligir 1d6 de daño adicional a una criatura a la que aciertes con una tirada de ataque si tienes ventaja en la tirada y si ha sido utilizando un arma sutil o a distancia. El daño adicional es del mismo tipo que el del arma. No necesitas tener ventaja en la tirada de ataque si al menos uno de tus aliados está a 1,5 m o menos del objetivo, dicho aliado no tiene el estado de incapacitado y no sufres desventaja en la tirada de ataque. El daño adicional aumenta conforme subes de nivel de pícaro, como se muestra en la columna “Ataque furtivo” de la tabla “Rasgos de pícaro”.","jerga de ladrones":"Has aprendido varios idiomas en las comunidades donde empleabas tus talentos de pícaro. Conoces la jerga de ladrones y otro idioma de tu elección de las tablas de idiomas del capítulo “Creación de personajes”.","maestría con armas":"Tu entrenamiento con armas te permite utilizar las propiedades de maestría con dos tipos de armas de tu elección con las que tengas competencia, como dagas y arcos cortos. Tras finalizar un descanso largo, puedes cambiar los tipos de armas elegidas. Por ejemplo, podrías pasar a utilizar las propiedades de maestría con cimitarras y espadas cortas.","pericia":"Ganas pericia en dos de tus competencias en habilidades de tu elección. Se recomiendan Juego de manos y Sigilo si eres competente en ellas. En el nivel 6 de pícaro ganas pericia en otras dos competencias en habilidades de tu elección.","acción astuta":"Tu agilidad mental y tu rapidez te permiten moverte y actuar con presteza. En tu turno, puedes llevar a cabo una de las siguientes acciones como acción adicional: correr, destrabarse o esconderse.","puntería certera":"Como acción adicional, te concedes ventaja en tu siguiente tirada de ataque del turno actual. Solo puedes usar este rasgo si no te has movido durante este turno y, después de usarlo, tu velocidad es 0 hasta el final del turno.","subclase de pícaro":"Consigues una subclase de pícaro de tu elección. La subclase de ladrón se detalla tras la descripción de esta clase. Una subclase es una especialización que te proporciona rasgos cuando alcanzas ciertos niveles de pícaro. De aquí en adelante, obtienes todos los rasgos de tu subclase que sean de tu nivel de pícaro e inferiores.","mejora de característica":"Obtienes la dote Mejora de característica (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Vuelves a obtener este rasgo en los niveles 8, 10, 12 y 16 de pícaro.","esquiva asombrosa":"Cuando un atacante que puedas ver te acierte con una tirada de ataque, puedes usar una reacción para reducir a la mitad el daño que te causa dicho ataque (redondeando hacia abajo).","golpe astuto":"Has desarrollado formas astutas de usar tu Ataque furtivo. Cuando infliges daño de Ataque furtivo, puedes añadir uno de los siguientes efectos de Golpe astuto. Cada uno tiene un coste en dados que es la cantidad de dados de daño de Ataque furtivo a los que debes renunciar para añadir el efecto. Retiras la cantidad de dados antes de tirar y el efecto se produce inmediatamente después de que se cause el daño del ataque. Por ejemplo, si añades el efecto de veneno, quita 1d6 del daño de Ataque furtivo antes de tirar. Si un efecto de Golpe astuto requiere una tirada de salvación, la CD es igual a 8 más tu modificador por Destreza y tu bonificador por competencia. Para usar este efecto, debes llevar contigo unos útiles de envenenador. Retirada (coste: 1d6). Justo después del ataque, te mueves hasta la mitad de tu velocidad sin provocar ataques de oportunidad. Tropiezo (coste: 1d6). Si el objetivo es Grande o más pequeño, deberá superar una tirada de salva ción de Destreza o tendrá el estado de derribado. Veneno (coste: 1d6). Añades una toxina a tu golpe, lo que obliga al objetivo a hacer una tirada de sal vación de Constitución. Si la falla, tendrá el estado de envenenado durante 1 minuto. Al final de cada uno de sus turnos, el objetivo envenenado repetirá la tirada de salvación y, si tiene éxito, se librará del efecto.","evasión":"Puedes esquivar con agilidad ciertos peligros. Cuando sufras un efecto que te permita hacer una tirada de salvación de Destreza para sufrir solo la mitad de daño, no recibes daño alguno si la superas y solo sufres la mitad si la fallas. No puedes usar este rasgo si tienes el estado de incapacitado.","talentos fiables":"Cuando hagas una prueba de característica que utilice una de tus competencias en habilidades o con herramientas, puedes sustituir un resultado de 9 o menos en el d20 por un 10","golpe astuto mejorado":"Puedes usar hasta dos efectos de Golpe astuto cuando inflijas daño de Ataque furtivo pagando el coste en dados por cada efecto.","golpes taimados":"Has practicado nuevas formas de usar tu Ataque furtivo de forma artera. Entre las opciones de Golpe astuto se encuentran ahora los siguientes efectos. Confundir (coste: 2d6). El objetivo deberá superar una tirada de salvación de Constitución. Si no lo hace, en su próximo turno solo podrá moverse, realizar una acción o realizar una acción adicional. Noquear (coste: 6d6). El objetivo deberá superar una tirada de salvación de Constitución o tendrá el estado de inconsciente durante 1 minuto o hasta recibir daño. El objetivo inconsciente repetirá la tirada de salvación al final de cada uno de sus turnos y, si tiene éxito, se librará del efecto. Ofuscar (coste: 3d6). El objetivo deberá superar una tirada de salvación de Destreza o tendrá el estado de cegado hasta el final de su siguiente turno.","mente escurridiza":"Tu mente astuta es excepcionalmente difícil de controlar. Ganas competencia en las tiradas de salvación de Sabiduría y Carisma.","elusivo":"Eres tan escurridizo que será raro que un atacante pueda golpearte con facilidad. Ninguna tirada de ataque contra ti tendrá ventaja a menos que tengas el estado de incapacitado.","don épico":"Obtienes una dote de don épico (consulta el capítulo “Dotes”) u otra dote de tu elección para la que cumplas las condiciones. Se recomienda Don del espíritu de la noche.","golpe de suerte":"Has desarrollado una capacidad asombrosa para tener éxito justo cuando lo necesitas. Si fallas una prueba con d20, puedes convertir el resultado de la tirada en un 20. Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso corto o largo."},"Artífice":{"lanzamiento de conjuros":"Lanzas conjuros de artífice con Inteligencia a través de herramientas: necesitas en la mano herramientas de ladrón, de manitas u otras de artesano con las que seas competente (el conjuro siempre tiene componente M). Trucos: 2 (3 en nivel 10, 4 en 14); puedes cambiar uno tras un descanso largo. Conjuros preparados según la tabla; puedes cambiar cualquiera tras un descanso largo. Los conjuros que te den siempre preparados otros rasgos no cuentan para el límite. Recuperas los espacios con un descanso largo.","magia de manitas":"Conoces el truco reparar. Acción de magia con herramientas de manitas: creas a 1,5 m un objeto de la lista (abrojos, aceite, antorcha, bolas de metal, bolsa, botella de cristal, campana, cesta, cordel, cubo, cuerda, esposas, frasco, garfio de escalada, jarro, lámpara, manta, palanqueta, pala, papel, pergamino, petate, polipasto, puntas de hierro, red, saco, trampa para cazar, vara, vela, vial o yesquero). Dura hasta tu siguiente descanso largo. Usos: mod. Int (mín. 1) por descanso largo.","replicar objeto mágico":"Conoces planos de objetos mágicos (4 al empezar; más según la columna Planos conocidos) elegidos de las tablas de planos por nivel de artífice (nivel 2+: p. ej. bolsa de contención, gorro de respiración acuática*, piedras mensajeras, varita del mago de guerra +1, arma +1, escudo +1, objeto común que no sea poción ni pergamino; nivel 6+: armadura +1, botas y capa élficas, anillo de natación…; 10+: armadura de resistencia, arma +2, objeto maravilloso infrecuente…; 14+: armadura +2, lengua de fuego, anillo de protección, objeto maravilloso raro…). Al subir de nivel puedes cambiar un plano. Tras un descanso largo, con herramientas de manitas, creas uno o dos objetos (cada uno de un plano distinto) y puedes sintonizarte al instante; no puedes tener más que la columna Objetos mágicos (si te pasas, desaparece el más antiguo). Si mueres, desaparecen en 1d4 días; si cambias un plano, su objeto desaparece. Las varitas y armas así creadas sirven de canalizador.","subclase de artífice":"Eliges subclase: Alquimista, Armero, Artillero, Herrero de batalla o Cartógrafo. Ganas sus rasgos en los niveles 3, 5, 9 y 15.","mejora de característica":"Obtienes la dote Mejora de característica u otra dote para la que cumplas los requisitos. Vuelves a obtener este rasgo en los niveles 8, 12 y 16 de artífice.","manitas de objetos mágicos":"Nuevas opciones de Replicar objeto mágico. Cargar: acción adicional, tocas un objeto con cargas creado por ti a 1,5 m y gastas un espacio de nivel 1+: recupera tantas cargas como el nivel del espacio. Drenar: acción adicional, haces desaparecer un objeto creado por ti y obtienes un espacio de nivel 1 (común) o 2 (infrecuente o raro), que se pierde con el descanso largo; una vez por descanso largo. Transmutar: acción de magia, conviertes un objeto creado por ti en otro de un plano que conozcas; una vez por descanso largo.","destello de genio":"Reacción cuando tú o una criatura que veas a 9 m o menos falla una prueba de característica o una salvación: suma tu mod. Int (mín. +1) a la tirada. Usos: mod. Int (mín. 1) por descanso largo.","versado en objetos mágicos":"Puedes estar sintonizado con hasta cuatro objetos mágicos a la vez.","objeto guardaconjuros":"Tras un descanso largo tocas un arma sencilla o marcial o un canalizador y guardas en él un conjuro de artífice de nivel 1-3 de una acción y sin componente material consumible (no hace falta tenerlo preparado). Quien lo sostenga puede, con una acción de magia, producir su efecto usando tu modificador de aptitud mágica (con concentración si la requiere); como máximo una vez por turno de esa criatura. Funciona 2 × mod. Int veces (mín. 2) o hasta que guardes otro.","artificio avanzado":"Hasta cinco objetos sintonizados a la vez. Al terminar un descanso corto recuperas un uso de Destello de genio.","maestro de los objetos mágicos":"Hasta seis objetos sintonizados a la vez.","don épico":"Ganas una dote de Don épico u otra para la que cumplas los requisitos. Se recomienda Don de la resistencia a energías.","alma de artífice":"Burlar a la muerte: si caes a 0 PG sin morir en el acto, puedes desintegrar cualquier número de objetos infrecuentes o raros creados con Replicar objeto mágico y quedarte con 20 PG por objeto. Guía mágica: al terminar un descanso corto, si estás sintonizado con al menos un objeto mágico, recuperas todos los usos de Destello de genio."}},"sub":{"✦ Senda del Árbol del Mundo":{"vitalidad del árbol":"Al enfurecerte ganas PG temporales iguales a tu nivel de bárbaro. Además, al inicio de cada uno de tus turnos en furia puedes dar PG temporales a otra criatura a 3 m o menos: tira tantos d6 como tu bonificación de daño por furia. Esos PG temporales desaparecen cuando acaba tu furia.","ramas del árbol":"Reacción, en furia: cuando una criatura que veas empiece su turno a 9 m o menos, unas ramas espectrales la rodean. Si falla una salvación de Fuerza (CD 8 + mod. Fue + competencia) la teletransportas a un espacio libre a 1,5 m de ti (o el más cercano que veas) y puedes dejar su velocidad en 0 hasta el final de ese turno.","raíces apaleadoras":"En tu turno, tu alcance aumenta 3 m con armas cuerpo a cuerpo pesadas o versátiles. Al acertar con ellas puedes aplicar la maestría Derribar o Empujar además de la maestría propia del arma.","viajar por el árbol":"Al enfurecerte, y como acción adicional mientras dure la furia, te teletransportas hasta 18 m a un espacio libre que veas. Una vez por furia el alcance sube a 45 m y puedes llevar contigo hasta seis criaturas voluntarias a 3 m o menos, que aparecen a 3 m o menos de tu destino."},"✦ Senda del Berserker":{"frenesí":"Si utilizas Ataque temerario mientras estás enfurecido, causarás daño adicional al primer objetivo al que aciertes en tu turno con un ataque basado en la Fuerza. Para determinar el daño adicional, tira una cantidad de d6 igual a tu bonificación de daño por furia y suma los resultados. El daño será del mismo tipo que el del arma o ataque sin armas utilizado para el ataque.","furia irracional":"Tienes inmunidad a los estados de asustado y hechizado mientras estés enfurecido. Si estás asustado o hechizado cuando te dejes llevar por la furia, el estado terminará para ti.","represalia":"Cuando recibas daño de una criatura que esté a 1,5 m o menos de ti, puedes llevar a cabo una reacción para hacer un ataque cuerpo a cuerpo contra esa criatura usando un arma o un ataque sin armas.","presencia intimidante":"Como acción adicional, puedes sembrar el terror en los demás con tu mera presencia amenazadora y tu poder primigenio. Cuando lo hagas, todas las criaturas de tu elección situadas en una emanación de 9 m originada en ti deberán hacer una tirada de salvación de Sabiduría (CD 8 más tu modificador por Fuerza y tu bonificador por competencia). Si la fallan, tendrán el estado de asustadas durante 1 minuto. Al final de cada uno de sus turnos, las criaturas asustadas repiten la tirada de salvación y, si tienen éxito, se librarán del efecto. Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso largo, a menos que gastes un uso de tu furia (no requiere acción) para restablecer su uso."},"✦ Senda del Corazón Salvaje":{"furia de lo salvaje":"Cada vez que te enfureces eliges un animal: Águila (como parte de la acción adicional de enfurecerte usas Destrabarse y Correr, y durante la furia puedes hacer ambas con una acción adicional); Lobo (tus aliados tienen ventaja al atacar a enemigos a 1,5 m o menos de ti); Oso (resistencia a todo el daño salvo fuerza, necrótico, psíquico y radiante).","portavoz de los animales":"Puedes lanzar hablar con los animales y sentidos de la bestia, solo como rituales. Tu aptitud mágica para ellos es la Sabiduría.","aspecto de lo salvaje":"Eliges una opción (puedes cambiarla tras un descanso largo): Búho (visión en la oscuridad 18 m, o +18 m si ya la tenías); Pantera (velocidad trepando igual a tu velocidad); Salmón (velocidad nadando igual a tu velocidad).","hablante de la naturaleza":"Puedes lanzar comunión con la naturaleza, solo como ritual. Aptitud mágica: Sabiduría.","poder de lo salvaje":"Al enfurecerte eliges: Carnero (al acertar cuerpo a cuerpo puedes derribar a una criatura Grande o menor); Halcón (velocidad volando igual a tu velocidad si no llevas armadura); León (los enemigos a 1,5 m o menos tienen desventaja al atacar a cualquiera que no seas tú u otro bárbaro con esta opción)."},"✦ Senda del Fanático":{"furia divina":"Mientras estés en furia, la primera criatura que aciertes en cada uno de tus turnos con un arma o ataque sin armas recibe 1d6 + la mitad de tu nivel de bárbaro de daño extra, necrótico o radiante (a tu elección cada vez).","guerrero de los dioses":"Tienes una reserva de d12 para curarte (4 dados; 5 en nivel 6, 6 en nivel 12, 7 en nivel 17). Como acción adicional gastas los dados que quieras, los tiras y recuperas esos PG. La reserva se llena tras un descanso largo.","foco fanático":"Una vez por furia, si fallas una tirada de salvación puedes repetirla sumando tu bonificación de daño por furia; usas el nuevo resultado.","presencia ferviente":"Acción adicional: grito de guerra; hasta diez criaturas que elijas a 18 m o menos tienen ventaja en ataques y tiradas de salvación hasta el inicio de tu siguiente turno. Una vez por descanso largo, o gastando un uso de Furia (sin acción) para recuperarlo.","furia de los dioses":"Al enfurecerte puedes adoptar forma de guerrero divino durante 1 minuto o hasta quedar a 0 PG (una vez por descanso largo): resistencia a necrótico, psíquico y radiante; velocidad volando igual a tu velocidad (puedes levitar); y, como reacción, gastando un uso de Furia, cuando una criatura a 9 m o menos fuera a caer a 0 PG la dejas en tantos PG como tu nivel de bárbaro."},"✦ Colegio de la Danza":{"juego de pies deslumbrante":"Sin armadura ni escudo: ventaja en Carisma (Interpretación) para bailar; CA base 10 + mod. Des + mod. Car; cuando gastes un uso de Inspiración bárdica como parte de una acción, acción adicional o reacción, puedes hacer además un ataque sin armas; y tus ataques sin armas usan Destreza y pueden causar daño contundente igual a una tirada de tu dado de Inspiración bárdica + mod. Des, en vez del daño normal.","juego de pies conjunto":"Al tirar iniciativa (si no estás incapacitado) puedes gastar un uso de Inspiración bárdica: tira el dado y tú y los aliados a 9 m o menos que te vean u oigan sumáis el resultado a la iniciativa.","movimiento inspirador":"Reacción, gastando un uso de Inspiración bárdica, cuando un enemigo que veas termina su turno a 1,5 m o menos: te mueves hasta la mitad de tu velocidad y un aliado a 9 m o menos puede usar su reacción para moverse también hasta la mitad de la suya. Estos movimientos no provocan ataques de oportunidad.","evasión dirigida":"En tiradas de salvación de Destreza para recibir la mitad de daño: si superas no recibes daño y si fallas recibes la mitad. Puedes compartirlo con criaturas a 1,5 m o menos que hagan la misma salvación. No funciona si estás incapacitado."},"✦ Colegio del Conocimiento":{"competencias adicionales":"Ganas competencia en tres habilidades de tu elección.","palabras cortantes":"Aprendes a usar tu astucia para distraer, confundir y minar la confianza y las aptitudes de los demás de manera sobrenatural. Cuando una criatura que puedas ver a 18 m o menos de ti haga una tirada de daño o tenga éxito en una prueba de característica o una tirada de ataque, puedes llevar a cabo una reacción para gastar un uso de tu Inspiración bárdica; tira tu dado de Inspiración bárdica y resta el número obtenido al resultado de la tirada de la criatura, lo que reducirá el daño o quizá convierta el éxito en un fallo.","descubrimientos mágicos":"Aprendes dos conjuros de tu elección. Estos conjuros pueden proceder de las listas de conjuros de clérigo, druida o mago, o de cualquier combinación de estas (consulta la lista de conjuros en la sección de la clase). Los conjuros que elijas deben ser trucos o conjuros para los que tengas espacios de conjuro, como se muestra en la tabla “Rasgos de bardo”. Siempre tienes preparados los conjuros elegidos y, cada vez que subas un nivel de bardo, podrás reemplazar uno de los conjuros por otro conjuro que cumpla estos requisitos.","habilidad sin parangón":"Cuando hagas una prueba de característica o una tirada de ataque y falles, podrás gastar un uso de Inspiración bárdica; tira el dado de Inspiración bárdica y suma el resultado al d20, lo que podría convertir un fallo en un éxito. Si fallas la tirada, la Inspiración bárdica no se gasta."},"✦ Colegio del Glamour":{"magia cautivadora":"Siempre tienes preparados hechizar persona e imagen múltiple. Justo después de lanzar un conjuro de encantamiento o ilusionismo con un espacio, una criatura que veas a 18 m o menos hace salvación de Sabiduría contra tu CD: si falla queda asustada o hechizada (eliges) 1 minuto, repitiendo la salvación al final de cada turno. Una vez por descanso largo, o gastando un uso de Inspiración bárdica (sin acción) para recuperarlo.","manto de inspiración":"Acción adicional, gastando un uso de Inspiración bárdica: tira el dado; hasta tantas criaturas como tu mod. Car (mín. 1) a 18 m o menos ganan PG temporales iguales al doble del resultado y pueden usar su reacción para moverse hasta su velocidad sin provocar ataques de oportunidad.","manto de majestad":"Siempre tienes orden imperiosa preparada. Acción adicional: la lanzas sin gastar espacio y adoptas un aspecto sobrenatural durante 1 minuto (concentración); mientras dure puedes lanzarla como acción adicional sin espacio, y las criaturas hechizadas por ti fallan automáticamente la salvación. Una vez por descanso largo, o gastando un espacio de nivel 3+ (sin acción).","majestad inquebrantable":"Acción adicional: aspecto majestuoso durante 1 minuto o hasta quedar incapacitado. La primera vez en cada turno que una criatura te acierte, debe superar una salvación de Carisma contra tu CD o el ataque falla. Una vez por descanso corto o largo."},"✦ Colegio del Valor":{"entrenamiento marcial":"Ganas competencia con armas marciales y entrenamiento con armaduras medias y escudos. Puedes usar un arma sencilla o marcial como canalizador mágico para tus conjuros de bardo.","inspiración en combate":"Quien tenga uno de tus dados de Inspiración bárdica puede usarlo también así: Defensa (reacción al ser acertado: suma el dado a su CA contra ese ataque) u Ofensiva (justo después de acertar: suma el dado al daño).","ataque adicional":"Cuando usas la acción de Atacar haces dos ataques. Puedes sustituir uno de ellos por un truco de tiempo de lanzamiento de una acción.","magia de batalla":"Después de lanzar un conjuro de una acción, puedes hacer un ataque con arma como acción adicional."},"✦ Patrón Celestial":{"conjuros del celestial":"Siempre tienes preparados: nivel 3 — Auxilio, curar heridas, llama sagrada, luz, restablecimiento menor, saeta guía; nivel 5 — Luz del día, revivir; nivel 7 — Guardián de la fe, muro de fuego; nivel 9 — Invocar celestial, restablecimiento mayor.","luz sanadora":"Tienes una reserva de d6 igual a 1 + tu nivel de brujo. Acción adicional: gastas hasta tantos dados como tu mod. Car (mín. 1) para curarte a ti o a una criatura que veas a 18 m o menos; recupera la suma tirada. La reserva se llena tras un descanso largo.","alma radiante":"Resistencia al daño radiante. Una vez por turno, cuando un conjuro tuyo cause daño radiante o de fuego, sumas tu mod. Car al daño contra uno de sus objetivos.","resiliencia celestial":"Al usar Astucia mágica o terminar un descanso corto o largo ganas PG temporales iguales a tu nivel de brujo + mod. Car, y hasta cinco criaturas que veas ganan la mitad de tu nivel de brujo + mod. Car.","venganza ardiente":"Cuando tú o un aliado a 18 m o menos vayáis a hacer una salvación contra muerte: esa criatura recupera la mitad de sus PG máximos y puede levantarse; las criaturas que elijas a 9 m o menos de ella sufren 2d8 + mod. Car radiante y quedan cegadas hasta el final del turno. Una vez por descanso largo."},"✦ Patrón Feérico":{"conjuros del señor feérico":"Siempre tienes preparados: nivel 3 — Calmar emociones, dormir, fuego feérico, fuerza fantasmal, paso brumoso; nivel 5 — Crecimiento vegetal, desplazamiento; nivel 7 — Dominar bestia, invisibilidad mejorada; nivel 9 — Apariencia, dominar persona.","pasos feéricos":"Lanzas paso brumoso sin espacio tantas veces como tu mod. Car (mín. 1) por descanso largo. Al lanzarlo eliges un efecto extra: Paso burlón (las criaturas a 1,5 m del punto de partida hacen salvación de Sabiduría o tienen desventaja al atacar a otros que no seas tú hasta tu siguiente turno) o Paso refrescante (tú o una criatura que veas a 3 m o menos ganáis 1d10 PG temporales).","escape brumoso":"Puedes lanzar paso brumoso como reacción al recibir daño. Nuevas opciones de Pasos feéricos: Paso aterrador (criaturas a 1,5 m del origen o del destino: salvación de Sabiduría o 2d10 psíquico) y Paso desvanecedor (invisible hasta tu siguiente turno o hasta que ataques, causes daño o lances un conjuro).","defensas seductoras":"Inmune a hechizado. Reacción, justo después de que una criatura que veas te acierte: reduces el daño a la mitad y el atacante hace salvación de Sabiduría contra tu CD; si falla, recibe daño psíquico igual al que tú recibes. Una vez por descanso largo, o gastando un espacio de Magia del pacto (sin acción).","magia embrujadora":"Justo después de lanzar un conjuro de encantamiento o ilusionismo con una acción y un espacio, puedes lanzar paso brumoso como parte de esa acción sin gastar otro espacio."},"✦ Patrón Infernal":{"bendición del oscuro":"Cuando reduzcas a 0 los puntos de golpe de un enemigo, obtienes una cantidad de puntos de golpe temporales igual a tu modificador por Carisma más tu nivel de brujo (mínimo de 1 punto de golpe temporal). También obtienes este beneficio si otra cria tura reduce a 0 los puntos de golpe de un enemigo a 3 m o menos de ti.","conjuros del infernal":"La magia de tu patrón garantiza que siempre tengas ciertos conjuros preparados. Cuando alcances un nivel de brujo especificado en la tabla “Conjuros del infernal”, a partir de entonces siempre tendrás preparados los conjuros que se indican.","la suerte del oscuro":"Puedes invocar a tu patrón infernal para alterar el destino a tu favor. Cuando hagas una prueba de característica o una tirada de salvación, puedes utilizar este rasgo para sumar 1d10 a tu tirada. Puedes hacerlo después de ver el resultado de la tirada, pero antes de que ocurran sus efectos. Puedes usar este rasgo una cantidad de veces igual a tu modificador por Carisma (mínimo una vez), pero no más de una vez por tirada. Recuperas todos los usos tras finalizar un descanso largo.","resistencia infernal":"Tras finalizar un descanso corto o largo, elige un tipo de daño que no sea el de fuerza. Tienes resistencia a ese tipo de daño hasta que elijas uno distinto con este rasgo.","arrastrar por el infierno":"Una vez por turno, cuando aciertas a una criatura con una tirada de ataque, puedes intentar teletrans portar instantáneamente al objetivo a los Planos Inferiores. El objetivo deberá superar una tirada de salvación de Carisma contra tu CD de salvación de conjuros o desaparecerá y se precipitará a través de un paisaje de pesadilla. Si el objetivo no es un infernal, sufrirá 8d10 de daño psíquico y tendrá el estado de incapacitado hasta el final de tu siguiente turno, momento en el que volverá al espacio que ocupaba anteriormente o al espacio sin ocupar más cercano. Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso largo, a me nos que gastes un espacio de conjuro de Magia del pacto (no requiere acción) para restablecer su uso."},"✦ Patrón Primigenio":{"conjuros del primigenio":"Siempre tienes preparados: nivel 3 — Detectar pensamientos, fuerza fantasmal, risa horrible de Tasha, susurros discordantes; nivel 5 — Clarividencia, hambre de Hadar; nivel 7 — Confusión, invocar aberración; nivel 9 — Alterar los recuerdos, telequinesis.","conjuros psíquicos":"Tus conjuros de brujo que causan daño pueden hacerlo de tipo psíquico. Tus conjuros de brujo de encantamiento o ilusionismo no requieren componentes verbales ni somáticos.","mente iluminada":"Acción adicional: enlace telepático con una criatura que veas a 9 m o menos. Podéis comunicaros a 1,5 km × tu mod. Car (mín. 1,5 km) en un idioma común, durante tantos minutos como tu nivel de brujo (acaba si enlazas con otra).","combatiente clarividente":"Al crear el enlace de Mente iluminada, la criatura hace salvación de Sabiduría contra tu CD; si falla, tiene desventaja al atacarte y tú ventaja al atacarla mientras dure el enlace. Una vez por descanso corto o largo, o gastando un espacio de Magia del pacto.","escudo mental":"Nadie puede leer tus pensamientos sin tu permiso. Resistencia al daño psíquico, y quien te cause daño psíquico recibe la misma cantidad.","maleficio sobrenatural":"Siempre tienes maleficio preparado. Cuando lo lanzas, el objetivo también tiene desventaja en las tiradas de salvación de la característica elegida mientras dure.","crear siervo":"Puedes lanzar invocar aberración sin concentración (duración 1 minuto); la aberración aparece con PG temporales iguales a tu nivel de brujo + mod. Car, y la primera vez en cada turno que acierte a una criatura afectada por tu maleficio le causa daño psíquico extra igual al daño adicional del maleficio."},"✦ Dominio de la Guerra":{"conjuros del dominio de la guerra":"Siempre tienes preparados: nivel 3 — Arma espiritual, arma mágica, escudo de fe, saeta guía; nivel 5 — Espíritus guardianes, manto del cruzado; nivel 7 — Escudo de fuego, libertad de movimiento; nivel 9 — Golpe de viento acerado, inmovilizar monstruo.","golpe guiado":"Cuando tú o una criatura a 9 m o menos fallas una tirada de ataque, gastas un uso de Canalizar divinidad para darle +10 a esa tirada (puede convertirla en acierto). Si es para otra criatura, usa tu reacción.","sacerdote guerrero":"Acción adicional: un ataque con arma o sin armas. Tantos usos como tu mod. Sab (mín. 1); los recuperas tras un descanso corto o largo.","bendición del dios de la guerra":"Puedes gastar un uso de Canalizar divinidad para lanzar arma espiritual o escudo de fe sin espacio. Así lanzados no requieren concentración: duran 1 minuto y acaban si vuelves a lanzarlos, quedas incapacitado o mueres.","avatar de la batalla":"Resistencia al daño contundente, cortante y perforante."},"✦ Dominio de la Luz":{"conjuros del dominio de la luz":"Siempre tienes preparados: nivel 3 — Fuego feérico, manos ardientes, rayo abrasador, ver invisibilidad; nivel 5 — Bola de fuego, luz del día; nivel 7 — Muro de fuego, ojo arcano; nivel 9 — Escudriñar, golpe flamígero.","fulgor protector":"Reacción: cuando una criatura que veas a 9 m o menos hace una tirada de ataque, le impones desventaja (antes de saber si acierta). Usos: tu mod. Sab (mín. 1) por descanso largo.","resplandor del amanecer":"Acción de magia, gastando un uso de Canalizar divinidad: emanación de 9 m que disipa la oscuridad mágica; las criaturas que elijas hacen salvación de Constitución y sufren 2d10 + tu nivel de clérigo de daño radiante (mitad si superan).","fulgor protector mejorado":"Recuperas los usos de Fulgor protector tras un descanso corto o largo, y al usarlo puedes dar al objetivo del ataque 2d6 + mod. Sab PG temporales.","halo de luz":"Acción de magia: aura de luz solar durante 1 minuto (luz brillante 18 m y tenue 9 m más). Los enemigos en la luz brillante tienen desventaja en las tiradas de salvación contra Resplandor del amanecer y contra tus conjuros de fuego o radiantes. Usos: mod. Sab (mín. 1) por descanso largo."},"✦ Dominio de la Vida":{"conjuros del dominio de la vida":"Tu conexión con este dominio divino garantiza que siempre tengas ciertos conjuros preparados. Cuando alcances un nivel de clérigo especificado en la tabla “Conjuros del dominio de la vida”, a partir de entonces siempre tendrás preparados los conjuros que se indican.","discípulo de la vida":"Cuando uses un espacio de conjuro para lanzar un conjuro que haga recuperar puntos de golpe a una criatura, esa criatura recuperará puntos de golpe adicionales en el turno en que lances el conjuro. La cantidad de puntos de golpe adicionales es igual a 2 más el nivel del espacio de conjuro.","preservar vida":"Como acción de magia, muestras tu símbolo sagrado y gastas un uso de Canalizar divinidad para generar una energía curativa capaz de restaurar una cantidad de puntos de golpe igual a cinco veces tu nivel de clérigo. Elige criaturas maltrechas a 9 m o menos de ti (lo que puede incluirte a ti) y divide estos puntos de golpe entre ellas. Este rasgo no puede hacer que una criatura pase a tener más de la mitad de sus puntos de golpe máximos.","sanador bendito":"Los conjuros de curación que lances sobre otros también te sanan a ti. Inmediatamente después de usar un espacio de conjuro para lanzar un conjuro que haga recuperar puntos de golpe a una o varias criaturas que no seas tú, recuperarás una cantidad de puntos de golpe igual a 2 más el nivel del espacio de conjuro.","sanación suprema":"En vez de tirar uno o más dados para hacer que una criatura recupere puntos de golpe con un conjuro o con Canalizar divinidad, no tirarás estos dados para la curación, sino que utilizarás el número más alto de cada dado. Por ejemplo, en lugar de hacer que una criatura recupere 2d6 puntos de golpe, harás que recupere 12."},"✦ Dominio del Engaño":{"bendición del embaucador":"Acción de magia: tú o una criatura voluntaria a 9 m o menos tenéis ventaja en Destreza (Sigilo) hasta tu siguiente descanso largo o hasta que vuelvas a usarla.","conjuros del dominio del engaño":"Siempre tienes preparados: nivel 3 — Disfrazarse, hechizar persona, invisibilidad, pasar sin rastro; nivel 5 — Indetectable, patrón hipnótico; nivel 7 — Confusión, puerta dimensional; nivel 9 — Alterar los recuerdos, dominar persona.","invocar duplicidad":"Acción adicional, gastando un uso de Canalizar divinidad: creas un duplicado ilusorio de ti en un espacio libre a 9 m o menos (1 minuto; acaba si lo disipas o quedas incapacitado). Mientras exista: ventaja al atacar a criaturas a 1,5 m o menos de ti y de la ilusión que puedan verla; puedes lanzar conjuros desde su espacio (usando tus sentidos); y como acción adicional la mueves hasta 9 m a un espacio que veas a 36 m o menos.","transposición del embaucador":"Cada vez que uses una acción adicional para crear o mover la ilusión, puedes teletransportarte intercambiando tu posición con ella.","duplicidad mejorada":"Tú y tus aliados tenéis ventaja al atacar a criaturas a 1,5 m o menos de la ilusión. Cuando la ilusión desaparece, tú o una criatura a 1,5 m o menos de ella recuperáis PG iguales a tu nivel de clérigo."},"✦ Círculo de la Luna":{"conjuros del círculo de la luna":"Siempre tienes preparados: nivel 3 — Curar heridas, rayo de luna, voluta estelar; nivel 5 — Conjurar animales; nivel 7 — Fuente de luz lunar; nivel 9 — Curar heridas en masa. Puedes lanzar estos conjuros incluso con Forma salvaje.","formas del círculo":"Con Forma salvaje: VD máximo = nivel de druida ÷ 3; tu CA es 13 + mod. Sab si supera la de la bestia; y ganas PG temporales iguales al triple de tu nivel de druida.","formas del círculo mejoradas":"En Forma salvaje tus ataques pueden causar su daño normal o radiante (eliges al acertar) y sumas tu mod. Sab a las tiradas de salvación de Constitución.","paso de la luz lunar":"Acción adicional: te teletransportas hasta 9 m a un espacio libre que veas y tienes ventaja en tu siguiente ataque de ese turno. Usos: mod. Sab (mín. 1) por descanso largo; puedes recuperar un uso gastando un espacio de nivel 2+.","forma lunar":"Una vez por turno, en Forma salvaje, causas 2d10 de daño radiante extra a un objetivo que aciertes. Además, con Paso de la luz lunar puedes llevar a una criatura voluntaria a 3 m o menos, que aparece a 3 m o menos de tu destino."},"✦ Círculo de la Tierra":{"ayuda de la tierra":"Como acción de magia, puedes gastar un uso de tu rasgo Forma salvaje y elegir un punto a 18 m o menos de ti. Unas flores que otorgan vitalidad y espinas que la absorben aparecen por un instante en una esfera de 3 m de radio centrada en ese punto. Todas las criaturas de tu elección situadas en la esfera deberán hacer una tirada de salvación de Constitución contra tu CD de salvación de conjuros; sufrirán 2d6 de daño necrótico si la fallan o la mitad del daño si la superan. Además, una criatura de tu elección situada en esa zona recuperará 2d6 puntos de golpe. El daño y la curación aumentan en 1d6 cuando alcances los niveles 10 (3d6) y 14 (4d6) de druida.","conjuros del círculo de la tierra":"Tras finalizar un descanso largo, elige un tipo de terreno: árido, polar, templado o tropical. Consulta a continuación la tabla que se corresponda con el tipo elegido. Tendrás preparados los conjuros que se mencionan para tu nivel de druida e inferiores. Terreno árido Nivel de druida Conjuros de círculo 3 Contorno borroso, descarga de fuego, manos ardientes 5 Bola de fuego 7 Marchitar 9 Muro de piedra","recuperación natural":"Puedes lanzar un conjuro de nivel 1 o superior que tengas preparado por el rasgo Conjuros de círculo sin gastar un espacio de conjuro. Deberás finalizar un descanso largo antes de volver a hacerlo. Además, tras finalizar un descanso corto, puedes elegir espacios de conjuro gastados y recuperarlos. La suma de niveles de estos espacios de conjuro debe ser igual o inferior a la mitad de tu nivel de druida (redondeando hacia arriba) y ninguno de los espacios puede ser de nivel 6 o más. Por ejemplo, si eres une druida de nivel 6, puedes recuperar hasta tres niveles en espacios de conjuro: puedes recuperar un espacio de conjuro de nivel 3, un espacio de nivel 2 y otro de nivel 1 o tres espacios de nivel 1. Cuando recuperes espacios de conjuro con este rasgo, no podrás volver a hacerlo hasta que finalices un descanso largo.","protección de la naturaleza":"Eres inmune al estado de envenenado y tienes resistencia a un tipo de daño asociado con tu elección de terreno actual del rasgo Conjuros de círculo, como se muestra en la tabla “Protección de la naturaleza”.","santuario de la naturaleza":"Como acción de magia, puedes gastar un uso de tu rasgo Forma salvaje y hacer que aparezcan árboles y enredaderas espectrales en un cubo de 4,5 m de lado sobre el suelo a 36 m o menos de ti. Permanecerán ahí 1 minuto o hasta que tengas el estado de incapacitado o mueras. Tus aliados y tú tendréis cobertura media mientras estéis en esa zona y tus aliados obtendrán la resistencia actual de tu Protección de la naturaleza mientras estén ahí. Como acción adicional, puedes mover el cubo hasta 18 m a una parte del suelo que esté a 36 m o menos de ti."},"✦ Círculo de las Estrellas":{"forma estelar":"Acción adicional, gastando un uso de Forma salvaje: en vez de transformarte en bestia adoptas forma estelar 10 minutos (luz brillante 3 m y tenue 3 m más). Eliges constelación: Arquero (al activarla y como acción adicional en tus turnos, ataque de conjuro a distancia a 18 m: 1d8 + mod. Sab radiante); Cáliz (al gastar un espacio en un conjuro que cure, tú u otra criatura a 9 m o menos recuperáis 1d8 + mod. Sab PG); Dragón (en pruebas de Int o Sab y tiradas de salvación de Con para mantener la concentración, un 9 o menos en el d20 cuenta como 10).","mapa estelar":"Tienes un mapa estelar (objeto Diminuto, sirve de canalizador mágico). Mientras lo sostienes tienes preparados guía y saeta guía, y puedes lanzar saeta guía sin espacio tantas veces como tu mod. Sab (mín. 1) por descanso largo. Si lo pierdes, lo recreas con una ceremonia de 1 hora durante un descanso.","presagio cósmico":"Tras cada descanso largo tira un dado. Par (Fortuna): reacción para sumar 1d6 a una prueba con d20 de una criatura que veas a 9 m o menos. Impar (Desdicha): reacción para restar 1d6. Usos: mod. Sab (mín. 1) por descanso largo.","constelaciones centelleantes":"El 1d8 del Arquero y del Cáliz pasa a 2d8; con el Dragón activo tienes velocidad volando de 6 m y puedes levitar. Al inicio de cada turno en forma estelar puedes cambiar de constelación.","colmado de luz estelar":"En forma estelar tienes resistencia al daño contundente, cortante y perforante."},"✦ Círculo del Mar":{"conjuros del círculo del mar":"Siempre tienes preparados: nivel 3 — Hacer añicos, nube de oscurecimiento, ola atronadora, ráfaga de viento, rayo de escarcha; nivel 5 — Relámpago, respirar bajo el agua; nivel 7 — Controlar agua, tormenta de hielo; nivel 9 — Conjurar elemental, inmovilizar monstruo.","ira de los mares":"Acción adicional, gastando un uso de Forma salvaje: emanación de espuma de 1,5 m a tu alrededor durante 10 minutos. Al crearla y como acción adicional en tus turnos siguientes, eliges una criatura que veas dentro: salvación de Constitución contra tu CD o sufre tantos d6 de frío como tu mod. Sab (mín. 1) y, si es Grande o menor, es empujada hasta 4,5 m.","afinidad acuática":"La emanación de Ira de los mares pasa a 3 m y ganas velocidad nadando igual a tu velocidad.","nacido de la tempestad":"Mientras Ira de los mares está activa: resistencia al frío, relámpago y trueno, y velocidad volando igual a tu velocidad.","obsequio oceánico":"Puedes crear la emanación de Ira de los mares alrededor de una criatura voluntaria a 18 m o menos (usa tu CD y tu mod. Sab), o alrededor de ti y de ella gastando dos usos de Forma salvaje."},"✦ Acechador en la Penumbra":{"conjuros de acechador en la penumbra":"Siempre tienes preparados: nivel 3 — Disfrazarse; nivel 5 — Truco de la cuerda; nivel 9 — Terror; nivel 13 — Invisibilidad mejorada; nivel 17 — Apariencia.","emboscador pavoroso":"Sumas tu mod. Sab a la iniciativa. Golpe pavoroso: una vez por turno, al acertar con un arma, 2d6 de daño psíquico extra (usos: mod. Sab, mín. 1, por descanso largo). Salto emboscador: en tu primer turno de cada combate tu velocidad aumenta 3 m.","visión en la umbra":"Visión en la oscuridad 18 m (o +18 m si ya la tenías). En oscuridad total eres invisible para las criaturas que dependan de visión en la oscuridad para verte.","mente de hierro":"Competencia en tiradas de salvación de Sabiduría; si ya la tenías, en Inteligencia o Carisma (a tu elección).","oleada del acechador":"El Golpe pavoroso pasa a 2d8 y, al usarlo, añades uno de estos efectos: Ataque súbito (otro ataque con la misma arma contra una criatura distinta a 1,5 m o menos del objetivo) o Terror masivo (el objetivo y las criaturas a 3 m o menos hacen salvación de Sabiduría contra tu CD o quedan asustadas hasta el inicio de tu siguiente turno).","esquiva de las sombras":"Reacción cuando una criatura te ataca: le impones desventaja y, acierte o no, puedes teletransportarte hasta 9 m a un espacio libre que veas."},"✦ Cazador":{"el cazador y la presa":"Obtienes una de las siguientes opciones de este rasgo, a tu elección. Tras finalizar un descanso corto o largo, puedes cambiar la opción elegida por la otra. Azote de colosos. Tu tenacidad puede agotar incluso a los enemigos más resistentes. Cuando aciertes a una criatura con un arma, esta inflige 1d8 de daño adicional si el objetivo no tiene todos sus puntos de golpe. Solo puedes infligir este daño adicional una vez por turno. Destructor de hordas. Una vez en cada uno de tus turnos, cuando hagas un ataque con un arma, puedes realizar otro con la misma arma contra una criatura distinta que se encuentre a 1,5 m o menos del objetivo original si no la has atacado este turno y está dentro del alcance del arma.","sabiduría del cazador":"Puedes invocar a las fuerzas de la naturaleza para mostrar ciertos puntos fuertes y débiles de tu presa. Mientras una criatura tenga tu marca del cazador sobre ella, sabrás si tiene alguna inmunidad, resistencia o vulnerabilidad y cuáles son, de ser así.","tácticas defensivas":"Obtienes una de las siguientes opciones de este rasgo, a tu elección. Tras finalizar un descanso corto o largo, puedes cambiar la opción elegida por la otra. Defensa contra ataques múltiples. Cuando una criatura te acierte con una tirada de ataque, esa criatura tendrá desventaja en todas las demás tira das de ataque contra ti este turno. Escapar de la horda. Los ataques de oportunidad tienen desventaja contra ti.","el cazador experto y la presa":"Una vez por turno, cuando inflijas daño a una criatura que tenga tu marca del cazador, también puedes hacer el daño adicional del conjuro a una criatura distinta que puedas ver a 9 m o menos de la primera criatura.","defensa de cazador experto":"Cuando recibes daño, puedes usar una reacción para concederte resistencia a ese daño y a cualquier otro daño del mismo tipo hasta el final de ese turno."},"✦ Errante Feérico":{"conjuros de errante feérico":"Siempre tienes preparados: nivel 3 — hechizar persona; nivel 5 — paso brumoso; nivel 9 — invocar feérico; nivel 13 — puerta dimensional; nivel 17 — engañar.","glamur sobrenatural":"Sumas tu mod. Sab (mín. +1) a todas tus pruebas de Carisma y ganas competencia en Engaño, Interpretación o Persuasión (a elegir).","golpes pavorosos":"Al acertar con un arma causas 1d4 de daño psíquico extra (1d6 desde el nivel 11); cada objetivo solo puede sufrirlo una vez por turno.","giro seductor":"Ventaja en tiradas de salvación para evitar o terminar asustado o hechizado. Cuando tú o una criatura que veas a 36 m o menos superéis una de esas tiradas de salvación, puedes usar tu reacción para que otra criatura que veas a 36 m o menos haga salvación de Sabiduría contra tu CD o quede asustada o hechizada (eliges) 1 minuto, repitiendo la salvación al final de cada turno.","refuerzos feéricos":"Lanzas invocar feérico sin componentes materiales; una vez por descanso largo sin gastar espacio. Puedes lanzarlo sin concentración (dura entonces 1 minuto).","errante brumoso":"Lanzas paso brumoso sin espacio tantas veces como tu mod. Sab (mín. 1) por descanso largo, y al lanzarlo puedes llevar a una criatura voluntaria a 1,5 m o menos, que aparece a 1,5 m de tu destino."},"✦ Señor de las Bestias":{"compañero primigenio":"Tienes una bestia primigenia (amistosa, te obedece; desaparece si mueres). Actúa en tu turno; se mueve y reacciona sola, pero solo usa la acción de esquivar salvo que uses una acción adicional para ordenarle otra acción. También puedes sustituir uno de tus ataques de la acción de Atacar por su Golpe de bestia. Si estás incapacitado actúa libremente. Perfiles (CA 13 + tu mod. Sab; Golpe de bestia con tu modificador de ataque de conjuros): Tierra firme (PG 5 + 5 × nivel de explorador; 12 m y trepar 12 m; 1d8 + 2 + mod. Sab contundente, cortante o perforante; si recorrió 6 m en línea recta, +1d6 y derriba a Grande o menor). Mares (PG 5 + 5 × nivel; 1,5 m y nadar 18 m; anfibia; 1d6 + 2 + mod. Sab y el objetivo queda agarrado). Cielo (PG 4 + 4 × nivel; 3 m y volar 18 m; no provoca ataques de oportunidad al volar; 1d4 + 3 + mod. Sab cortante). Suma tu competencia a sus pruebas y tiradas de salvación. Si murió hace menos de 1 hora, la revives con una acción de magia y un espacio de conjuro (vuelve en 1 minuto con todos sus PG); tras un descanso largo puedes cambiarla por otra.","entrenamiento excepcional":"Cuando le das una orden con tu acción adicional, la bestia puede además Ayudar, Correr, Destrabarse o Esquivar con su acción adicional. Sus ataques pueden causar daño de fuerza o su tipo normal.","furia bestial":"Cuando le ordenas Golpe de bestia, lo hace dos veces. La primera vez en cada turno que acierta a una criatura afectada por tu marca del cazador, añade daño de fuerza igual al daño extra del conjuro.","compartir conjuros":"Cuando lanzas un conjuro que te tiene a ti como objetivo, puede afectar también a tu bestia si está a 9 m o menos."},"✦ Caballero Arcano":{"lanzamiento de conjuros":"Trucos: dos de mago (uno más en nivel 10); al subir de nivel puedes cambiar uno. Lanzas conjuros de mago con Inteligencia (canalizador arcano). Conjuros preparados por nivel de clase: 3 → 3; 4-6 → 4; 7 → 5; 8-9 → 6; 10 → 7; 11-12 → 8; 13 → 9; 14-15 → 10; 16-18 → 11; 19 → 12; 20 → 13. Espacios: nivel 3 → 2 de 1.º; 4-6 → 3 de 1.º; 7-9 → 4 de 1.º y 2 de 2.º; 10-12 → 4/3; 13-15 → 4/3/2; 16-18 → 4/3/3; 19-20 → 4/3/3/1. Recuperas espacios con un descanso largo; al subir de nivel puedes cambiar un conjuro preparado.","vínculo de guerra":"Ritual de 1 hora (puede ser en un descanso corto) para vincularte a un arma: no pueden desarmarte de ella salvo que estés incapacitado, y como acción adicional la invocas a tu mano si está en el mismo plano. Hasta dos armas vinculadas.","magia de guerra":"Al usar la acción de Atacar puedes sustituir uno de los ataques por un truco de mago de una acción.","golpe sobrenatural":"Cuando aciertas a una criatura con un arma, tiene desventaja en su siguiente salvación contra un conjuro tuyo antes del final de tu siguiente turno.","carga arcana":"Al usar Acción súbita puedes teletransportarte hasta 9 m a un espacio libre que veas, antes o después de la acción extra.","magia de guerra mejorada":"Al usar la acción de Atacar puedes sustituir dos de los ataques por un conjuro de mago de nivel 1 o 2 de una acción."},"✦ Campeón":{"atleta sobresaliente":"Gracias a tus capacidades atléticas, tienes ventaja en las tiradas de iniciativa y las pruebas de Fuerza (Atletismo). Además, justo después de causar un crítico, puedes moverte hasta la mitad de tu velocidad sin provocar ataques de oportunidad.","crítico mejorado":"Tus tiradas de ataque con armas y tus ataques sin armas pueden causar críticos con un resultado de 19 o 20 en el d20.","estilo de combate adicional":"Obtienes otra dote de estilo de combate de tu elección.","guerrero heroico":"La emoción de la batalla te empuja hacia la victoria. Durante un combate, puedes otorgarte inspiración heroica siempre que empieces tu turno sin ella.","crítico superior":"Tus tiradas de ataque con armas y tus ataques sin armas ahora pueden causar críticos con un resultado de 18 a 20 en el d20.","superviviente":"Alcanzas la cumbre de la resistencia en batalla, lo que te otorga estos beneficios: Desafiar a la muerte. Tienes ventaja en las tira das de salvación contra muerte. Asimismo, cuando saques de 18 a 20 en una tirada de salvación contra muerte, obtendrás el beneficio de sacar un 20 en ella. Mejoría heroica. Al principio de cada uno de tus turnos, recuperas una cantidad de puntos de golpe igual a 5 más tu modificador por Constitución si estás maltrecho y tienes al menos 1 punto de golpe."},"✦ Guerrero Psiónico":{"poder psiónico":"Tienes dados de energía psiónica: 4d6 (nivel 3), 6d8 (5), 8d8 (9), 8d10 (11), 10d10 (13), 12d12 (17). Recuperas uno con un descanso corto y todos con uno largo. Campo protector: reacción cuando tú o una criatura que veas a 9 m o menos recibís daño; gasta un dado y reduce el daño en el resultado + mod. Int (mín. 1). Golpe psiónico: una vez por turno, justo tras acertar con un arma a un objetivo a 9 m o menos, gasta un dado y causa el resultado + mod. Int de daño de fuerza. Movimiento telequinético: acción de magia; mueves un objeto suelto Grande o menor o una criatura voluntaria (no tú) hasta 9 m, o atraes/alejas un objeto Diminuto de tu mano; una vez por descanso corto o largo, o gastando un dado.","adepto telequinético":"Empujón telequinético: al causar daño con Golpe psiónico, el objetivo hace salvación de Fuerza (CD 8 + mod. Int + competencia) o queda derribado o lo desplazas hasta 3 m en horizontal. Salto psiónico: acción adicional, velocidad volando igual al doble de tu velocidad hasta final de turno (una vez por descanso corto o largo, o gastando un dado).","mente robusta":"Resistencia al daño psíquico. Si empiezas tu turno asustado o hechizado, puedes gastar un dado de energía psiónica para terminar esos efectos.","bastión de fuerza":"Acción adicional: hasta tantas criaturas como tu mod. Int (mín. 1), tú incluido, a 9 m o menos tienen cobertura media durante 1 minuto o hasta que quedes incapacitado. Una vez por descanso largo, o gastando un dado.","maestro telequinético":"Siempre tienes telequinesis preparada; la lanzas sin espacio ni componentes con Inteligencia (una vez por descanso largo, o gastando un dado). Mientras te concentras en ella, en cada turno puedes hacer un ataque con arma como acción adicional."},"✦ Maestro del Combate":{"estudioso de la guerra":"Competencia con un tipo de herramientas de artesano y en una habilidad de la lista de guerrero de nivel 1.","supremacía en combate":"Aprendes 3 maniobras (2 más en los niveles 7, 10 y 15; al aprender puedes cambiar una). Tienes 4 dados de supremacía d8 (5 en nivel 7, 6 en nivel 15); se recuperan con un descanso corto o largo. Una maniobra por ataque. CD de salvación: 8 + mod. Fue o Des + competencia. Maniobras: Arremetida (acción adicional: dado + Correr; si te mueves 1,5 m en línea recta y aciertas, suma el dado al daño). Ataque amenazador (+dado al daño; salvación Sab o asustado hasta el final de tu siguiente turno). Ataque de barrido (al acertar cuerpo a cuerpo, otra criatura a 1,5 m del objetivo y a tu alcance sufre el dado si el ataque la hubiera acertado). Ataque preciso (al fallar, suma el dado a la tirada). Ataque provocador (+dado; salvación Sab o desventaja al atacar a otros que no seas tú). Ataque y derribo (+dado; Grande o menor, salvación Fue o derribado). Ataque y desarme (+dado; salvación Fue o suelta un objeto). Ataque y distracción (+dado; el siguiente ataque de otro contra él tiene ventaja). Ataque y empujón (+dado; Grande o menor, salvación Fue o empujado 4,5 m). Ataque y maniobra (+dado; un aliado usa su reacción para moverse media velocidad sin provocar al objetivo). Cambio de posición ventajoso (intercambias posición con una criatura voluntaria adyacente sin provocar; tú o ella sumáis el dado a la CA). Contraataque (reacción cuando fallan un ataque cuerpo a cuerpo contra ti: atacas y sumas el dado al daño). Emboscada (+dado a Sigilo o iniciativa). Evaluación táctica (+dado a Historia, Investigación o Perspicacia). Finta (acción adicional: ventaja en tu siguiente ataque contra una criatura adyacente; si acierta, +dado al daño). Juego de pies evasivo (acción adicional: Destrabarse y +dado a la CA). Orden de ataque (renuncias a un ataque: un aliado ataca con su reacción y suma el dado al daño). Parada (reacción al recibir daño cuerpo a cuerpo: reduce el daño en el dado + mod. Fue o Des). Presencia imponente (+dado a Interpretación, Intimidación o Persuasión). Reagrupar (acción adicional: un aliado a 9 m gana PG temporales = dado + mitad de tu nivel de guerrero).","conoce a tu enemigo":"Acción adicional: sabes si una criatura que ves a 9 m o menos tiene inmunidades, resistencias o vulnerabilidades, y cuáles. Una vez por descanso largo, o gastando un dado de supremacía.","supremacía en combate mejorada":"Tus dados de supremacía pasan a d10.","incansable":"Una vez por turno, al usar una maniobra puedes tirar 1d8 y usar ese resultado en vez de gastar un dado de supremacía.","supremacía en combate definitiva":"Tus dados de supremacía pasan a d12."},"✦ Hechicería Aberrante":{"conjuros psiónicos":"Siempre tienes preparados: nivel 3 — brazos de Hadar, calmar emociones, detectar pensamientos, fragmento mental, susurros discordantes; nivel 5 — hambre de Hadar, recado; nivel 7 — invocar aberración, tentáculos negros de Evard; nivel 9 — enlace telepático de Rary, telequinesis.","habla telepática":"Acción adicional: enlace telepático con una criatura que veas a 9 m o menos; os comunicáis hasta 1,5 km × tu mod. Car (mín. 1,5 km) en un idioma común, durante tantos minutos como tu nivel de hechicero (acaba si enlazas con otra).","defensas psíquicas":"Resistencia al daño psíquico y ventaja en tiradas de salvación para evitar o terminar asustado o hechizado.","hechicería psiónica":"Puedes lanzar tus Conjuros psiónicos de nivel 1+ gastando puntos de hechicería iguales a su nivel en vez de un espacio; así no requieren componentes verbales, somáticos ni materiales (salvo los que se consumen o tienen coste).","revelación en carne":"Acción adicional: gastas 1 o más puntos de hechicería y alteras tu cuerpo 10 minutos; un beneficio por punto: Adaptación acuática (nadar al doble de tu velocidad y respirar bajo el agua); Movimiento anélido (pasas por huecos de 2,5 cm y gastas 1,5 m de movimiento para librarte de agarres o ataduras no mágicas); Ver lo invisible (ves criaturas invisibles a 18 m sin cobertura completa); Vuelo brillante (volar a tu velocidad y levitar).","implosión deformadora":"Acción de magia: te teletransportas a un espacio libre que veas a 36 m o menos; cada criatura a 9 m o menos del punto de partida hace salvación de Fuerza contra tu CD: si falla sufre 3d10 de fuerza y es arrastrada hacia ese punto; si supera, la mitad. Una vez por descanso largo, o gastando 5 puntos de hechicería."},"✦ Hechicería de Magia Salvaje":{"mareas del caos":"Te das ventaja en una prueba con d20 antes de tirar. Para volver a usarlo debes lanzar un conjuro de hechicero con un espacio (lo que provoca una tirada automática en la tabla de sobrecarga) o terminar un descanso largo.","sobrecarga de magia salvaje":"Una vez por turno, justo después de lanzar un conjuro de hechicero con un espacio, puedes tirar 1d20: con un 20 tiras en la tabla «Sobrecarga de magia salvaje» (1d100, en el capítulo del hechicero del Manual del Jugador). Si el efecto es un conjuro, no le afecta tu Metamagia.","doblegar la suerte":"Reacción, justo después de que otra criatura que veas tire una prueba con d20: gastas 1 punto de hechicería y tiras 1d4 para sumarlo o restarlo a su resultado.","caos controlado":"Cuando tiras en la tabla de sobrecarga de magia salvaje, tiras dos veces y eliges el resultado.","sobrecarga domada":"Una vez por descanso largo, justo después de lanzar un conjuro de hechicero con un espacio, eliges un efecto de la tabla de sobrecarga en vez de tirar (cualquiera salvo la última fila; si implica tirada, la haces)."},"✦ Hechicería Dracónica":{"conjuros dracónicos":"Cuando alcances un nivel de hechicero especificado en la tabla “Conjuros dracónicos”, a partir de entonces siempre tendrás preparados los conjuros que se indican. Conjuros dracónicos Nivel de hechicero Conjuros 3 Aliento de dragón, alterar el propio aspecto, orbe cromático, orden imperiosa 5 Terror, volar 7 Hechizar monstruo, ojo arcano 9 Conocer las leyendas, invocar dragón","resistencia dracónica":"La magia de tu cuerpo manifiesta tu don dracónico de forma física. Tus puntos de golpe máximos aumentan en 3 y en 1 más por cada nivel de hechicero que subas en el futuro. Además, partes de tu cuerpo se cubren de escamas similares a las de los dragones. Mientras no lleves armadura, tu clase de armadura base será igual a 10 más tus modificadores por Destreza y Carisma.","afinidad elemental":"Tu magia dracónica tiene afinidad con un tipo de daño asociado a los dragones. Elige uno de estos tipos: ácido, frío, fuego, relámpago o veneno. Tienes resistencia a ese tipo de daño. Además, cuando lances un conjuro que inflija daño de ese tipo, puedes sumar tu modificador por Carisma a una tirada de daño del conjuro.","alas de dragón":"Como acción adicional, puedes hacer que te crezcan alas dracónicas de la espalda. Las alas permanecen 1 hora o hasta que las hagas desaparecer (no requiere acción). Mientras dure el efecto, tienes una velocidad volando de 18 m. Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso largo, a menos que gastes 3 puntos de hechicería (no requiere acción) para restablecer su uso.","compañero dragón":"Puedes lanzar invocar dragón sin ningún componente material. También puedes lanzarlo una vez sin gastar un espacio de conjuro y recuperas la capacidad de hacerlo de esta forma tras finalizar un descanso largo. Cuando empieces a lanzar el conjuro, puedes modificarlo para que no requiera concentración. Si lo haces, la duración del conjuro es de 1 minuto para ese lanzamiento."},"✦ Hechicería Mecánica":{"conjuros mecánicos":"Siempre tienes preparados: nivel 3 — alarma, auxilio, protección contra el bien y el mal, restablecimiento menor; nivel 5 — disipar magia, protección contra energía; nivel 7 — invocar autómata, libertad de movimiento; nivel 9 — muro de fuerza, restablecimiento mayor.","restablecer equilibrio":"Reacción: cuando una criatura que veas a 18 m o menos vaya a tirar un d20 con ventaja o desventaja, anulas ambas. Usos: mod. Car (mín. 1) por descanso largo.","bastión de la ley":"Acción de magia: gastas de 1 a 5 puntos de hechicería y das a ti o a una criatura que veas a 9 m o menos una protección de tantos d8 como puntos gastes. Al recibir daño, la criatura puede gastar dados, tirarlos y restar el resultado. Dura hasta tu siguiente descanso largo o hasta que vuelvas a usarlo.","trance de orden":"Acción adicional: durante 1 minuto los ataques contra ti no pueden tener ventaja y, en tus pruebas con d20, un 9 o menos cuenta como 10. Una vez por descanso largo, o gastando 5 puntos de hechicería.","cabalgata mecánica":"Acción de magia: espíritus del orden en un cubo de 9 m desde ti: repartes hasta 100 PG de curación entre las criaturas que elijas, se reparan los objetos dañados dentro y terminan los conjuros de nivel 6 o menos sobre criaturas u objetos que elijas. Una vez por descanso largo, o gastando 7 puntos de hechicería."},"✦ Abjurador":{"experto en abjuración":"Añades gratis a tu libro dos conjuros de abjuración de nivel 2 o menos, y uno más cada vez que obtienes acceso a un nuevo nivel de espacios.","salvaguarda arcana":"Al lanzar un conjuro de abjuración con un espacio puedes crear una salvaguarda sobre ti hasta tu siguiente descanso largo, con PG máximos = 2 × nivel de mago + mod. Int. Absorbe el daño que recibirías (aplica antes tus resistencias); el exceso te llega a ti. Cada conjuro de abjuración con espacio le devuelve 2 × nivel del espacio; también puedes gastar un espacio como acción adicional para lo mismo. Solo puedes crearla una vez por descanso largo.","salvaguarda proyectada":"Reacción: cuando una criatura que veas a 9 m o menos recibe daño, tu salvaguarda arcana lo absorbe por ella.","rompeconjuros":"Siempre tienes preparados contrahechizo y disipar magia. Puedes lanzar disipar magia como acción adicional sumando tu competencia a la prueba, y si cualquiera de los dos falla al neutralizar un conjuro, no gastas el espacio.","resistencia a conjuros":"Ventaja en tiradas de salvación contra conjuros y resistencia al daño de conjuros."},"✦ Adivino":{"experto en adivinación":"Añades gratis a tu libro dos conjuros de adivinación de nivel 2 o menos, y uno más cada vez que obtienes acceso a un nuevo nivel de espacios.","presagio":"Tras cada descanso largo tira 2d20 y anota los resultados. Antes de una prueba con d20 tuya o de una criatura que veas, puedes sustituir la tirada por uno de esos resultados (una vez por turno; cada resultado se usa una vez; los no usados se pierden al siguiente descanso largo).","adivino avezado":"Al lanzar un conjuro de adivinación con un espacio de nivel 2+, recuperas un espacio gastado de nivel inferior (máximo nivel 5).","el tercer ojo":"Acción adicional, hasta que empieces un descanso: eliges leer cualquier idioma, lanzar ver invisibilidad sin espacio, o visión en la oscuridad 36 m. Una vez por descanso corto o largo.","presagio mayor":"Presagio tira 3d20 en vez de 2d20."},"✦ Evocador":{"experto en evocación":"Elige dos conjuros de mago de la escuela de evocación de nivel 2 o inferior y añádelos a tu libro de conjuros sin coste. Además, siempre que consigas un nuevo nivel de espacios de conjuro de esta clase, puedes añadir un conjuro de mago de la escuela de evocación a tu libro de conjuros sin coste. El conjuro elegido debe ser de un nivel para el que tengas espacios de con juro.","truco potente":"Tus trucos que causen daño pueden afectar incluso a las criaturas que hayan evitado la peor parte del efecto. Cuando lances un truco a una criatura y falles la tirada de ataque o el objetivo supere la tirada de salvación contra el truco, el objetivo recibirá la mitad del daño del truco (si es que causa alguno), pero no sufrirá ningún otro de sus efectos adicionales.","esculpir conjuros":"Puedes crear espacios de relativa seguridad en el interior de los efectos generados por tu magia de evocación. Cuando lances un conjuro de evocación que afecte a otras criaturas que puedas ver, puedes elegir una cantidad de ellas igual a 1 más el nivel del conjuro. Las criaturas elegidas tienen éxito automáticamente en sus tiradas de salvación contra el conjuro y no reciben daño alguno si normalmente recibirían la mitad de daño del mismo al superar una tirada de salvación.","evocación potenciada":"Siempre que lances un conjuro de mago de la escuela de evocación, puedes sumar tu modificador por Inteligencia a una tirada de daño del conjuro.","sobrecanalizar":"Puedes aumentar el poder de tus conjuros. Cuando lances un conjuro de mago que cause daño usando un espacio de conjuro de niveles entre 1 y 5, puedes infligir el máximo daño posible con ese conjuro el turno en que lo lanzas. La primera vez que hagas esto no sufrirás ningún efecto negativo, pero si usas este rasgo de nuevo sin haber finalizado un descanso largo antes, recibirás 2d12 de daño necrótico por cada nivel del espacio de conjuro inmediatamente después de lanzarlo. Este daño ignora cualquier resistencia e inmunidad. Cada vez que vuelvas a utilizar este rasgo sin haber terminado un descanso largo, el daño necrótico por cada nivel del conjuro aumentará en 1d12."},"✦ Ilusionista":{"experto en ilusionismo":"Añades gratis a tu libro dos conjuros de ilusionismo de nivel 2 o menos, y uno más cada vez que obtienes acceso a un nuevo nivel de espacios.","ilusiones mejoradas":"Tus conjuros de ilusionismo no necesitan componentes verbales y, si tienen alcance de 3 m o más, este aumenta 18 m. Conoces ilusión menor (u otro truco de mago si ya la tenías, sin contar para el límite) y puedes lanzarla como acción adicional creando sonido e imagen a la vez.","criaturas fantasmales":"Siempre tienes preparados invocar bestia e invocar feérico y puedes lanzarlos como ilusionismo (aspecto espectral). Una vez por descanso largo cada uno, puedes lanzarlos así sin espacio; entonces la criatura tiene la mitad de PG.","yo ilusorio":"Reacción cuando te aciertan: un doble ilusorio hace que el ataque falle. Una vez por descanso corto o largo, o gastando un espacio de nivel 2+ (sin acción).","realidad ilusoria":"Al lanzar un conjuro de ilusionismo con un espacio, como acción adicional mientras dure puedes hacer real durante 1 minuto un objeto no mágico e inanimado de la ilusión (no puede causar daño ni estados)."},"✦ Guerrero de la Mano Abierta":{"técnica de la mano abierta":"Siempre que aciertes a una criatura con un ataque proporcionado por Ráfaga de golpes, puedes imponerle uno de los siguientes efectos: Derribar. El objetivo deberá superar una tirada de salvación de Destreza o tendrá el estado de derribado. Desconcertar. El objetivo no podrá realizar ataques de oportunidad hasta el principio de su siguiente turno. Empujar. El objetivo deberá superar una tirada de salvación de Fuerza o será empujado hasta 4,5 m respecto a ti.","plenitud de cuerpo":"Obtienes la capacidad de sanar tu propio cuerpo. Como acción adicional, puedes tirar tu dado de Artes marciales. Recuperas una cantidad de puntos de golpe igual al resultado más tu modificador por Sabiduría (recuperas 1 punto de golpe como mínimo). Puedes usar este rasgo una cantidad de veces igual a tu modificador por Sabiduría (mínimo una vez) y recuperas todos los usos tras finalizar un descanso largo.","paso veloz":"Cuando utilices una acción adicional que no sea Paso del viento, podrás usar también Paso del viento inmediatamente después de esa acción adicional.","palma estremecedora":"Consigues la capacidad de transmitir vibraciones letales al cuerpo de un oponente. Cuando aciertes a una criatura con un ataque sin armas, puedes gastar 4 puntos de concentración para iniciar estas vibraciones imperceptibles, que durarán tantos días como tu nivel de monje. Las vibraciones son inofensivas, salvo si usas tu acción para hacer que terminen. Como alternativa, cuando lleves a cabo la acción de atacar en tu turno, puedes renunciar a uno de los ataques para poner fin a las vibraciones. Para ello, el objetivo y tú debéis estar en el mismo plano de existencia. Cuando les pongas fin, el objetivo deberá realizar una tirada de salvación de Constitución; sufrirá 10d12 de daño de fuerza si la falla o la mitad del daño si la supera. Solo puedes tener a una criatura bajo el efecto de este rasgo al mismo tiempo. Puedes poner fin a las vibraciones de forma inocua (no requiere acción)."},"✦ Guerrero de la Misericordia":{"instrumentos de misericordia":"Competencia en Medicina, Perspicacia y útiles de herborista.","mano de aflicción":"Una vez por turno, al acertar y dañar con un ataque sin armas, gastas 1 punto de concentración para causar daño necrótico extra igual a tu dado de Artes marciales + mod. Sab.","mano de curación":"Acción de magia, gastando 1 punto de concentración: tocas a una criatura y recupera tu dado de Artes marciales + mod. Sab PG. Al usar Ráfaga de golpes puedes sustituir uno de los ataques por esta curación sin gastar el punto.","toque de galeno":"Mano de aflicción también puede envenenar al objetivo hasta el final de tu siguiente turno. Mano de curación también puede terminar uno de estos estados: aturdido, cegado, ensordecido, envenenado o paralizado.","ráfaga de curación y aflicción":"Con Ráfaga de golpes puedes sustituir cada ataque por una Mano de curación sin gastar puntos, y aplicar Mano de aflicción a un ataque de la ráfaga sin gastar punto (máx. una vez por turno). Usos: mod. Sab (mín. 1) por descanso largo.","mano de misericordia suprema":"Acción de magia, gastando 5 puntos de concentración: tocas el cadáver de una criatura muerta hace menos de 24 horas y vuelve a la vida con 4d10 + mod. Sab PG, sin los estados aturdido, cegado, ensordecido, envenenado o paralizado. Una vez por descanso largo."},"✦ Guerrero de la Sombra":{"artes sombrías":"Conoces ilusión menor (Sabiduría). Gastando 1 punto de concentración lanzas oscuridad sin componentes; ves dentro de ella y, al inicio de cada uno de tus turnos, puedes mover la zona a un punto a 18 m o menos. Visión en la oscuridad 18 m (o +18 m).","paso entre sombras":"Acción adicional, estando en luz tenue u oscuridad: te teletransportas hasta 18 m a un espacio libre que veas también en luz tenue u oscuridad, y tienes ventaja en tu siguiente ataque cuerpo a cuerpo de ese turno.","paso entre sombras mejorado":"Gastando 1 punto de concentración ignoras el requisito de luz tenue u oscuridad, y como parte de esa acción adicional haces un ataque sin armas justo después de teletransportarte.","capa de sombras":"Acción de magia en luz tenue u oscuridad, gastando 3 puntos de concentración: durante 1 minuto (o hasta quedar incapacitado o terminar tu turno en luz brillante) eres invisible, atraviesas espacios ocupados como terreno difícil y usas Ráfaga de golpes sin gastar puntos."},"✦ Guerrero de los Elementos":{"armonía con los elementos":"Al inicio de tu turno gastas 1 punto de concentración: 10 minutos (o hasta quedar incapacitado) tus ataques sin armas tienen +3 m de alcance y pueden causar ácido, frío, fuego, relámpago o trueno; si lo haces, el objetivo hace salvación de Fuerza o lo mueves hasta 3 m hacia ti o lejos de ti.","manipular los elementos":"Conoces el truco elementalismo (Sabiduría).","explosión elemental":"Acción de magia, gastando 2 puntos de concentración: esfera de 6 m de radio a 36 m o menos; salvación de Destreza o daño (ácido, frío, fuego, relámpago o trueno, a elegir) igual a 3 tiradas de tu dado de Artes marciales; mitad si superan.","paso de los elementos":"Con Armonía activa tienes velocidad nadando y volando iguales a tu velocidad.","paradigma elemental":"Con Armonía activa: una vez por turno, +1 dado de Artes marciales de daño a un ataque sin armas; al usar Paso del viento ganas +6 m de velocidad y dañas (dado de Artes marciales, tipo elemental a elegir) a las criaturas que elijas al pasar a 1,5 m de ellas (una vez por criatura y turno); y resistencia a un tipo elemental, que puedes cambiar al inicio de cada turno."},"✦ Juramento de Entrega":{"arma sagrada":"Cuando realizas la acción de atacar, puedes gastar uno de los usos de Canalizar divinidad para imbuir de energía positiva un arma cuerpo a cuerpo que sostengas. Durante 10 minutos o hasta que vuelvas a usar este rasgo, sumas tu modificador por Carisma a las tiradas de ataque que hagas con esa arma (mínimo de +1), y cada vez que aciertes con ella, haces que inflija su tipo de daño normal o daño radiante. El arma también emite luz brillante en un radio de 6 m y luz tenue 6 m más allá. Puedes poner fin a este efecto antes (no requiere acción). El efecto también terminará si no llevas el arma contigo.","conjuros del juramento de entrega":"Siempre tienes preparados: nivel 3 — escudo de fe, protección contra el bien y el mal; nivel 5 — auxilio, zona de la verdad; nivel 9 — disipar magia, señal de esperanza; nivel 13 — guardián de la fe, libertad de movimiento; nivel 17 — comunión, golpe flamígero.","aura de entrega":"Tus aliados y tú tenéis inmunidad al estado de hechizados mientras estéis dentro de tu Aura de protección. Si un aliado hechizado entra en el aura, ese estado no tendrá efecto en él mientras esté dentro.","castigo protector":"Tu castigo mágico ahora irradia energía protectora. Siempre que lances castigo divino, tus aliados y tú tenéis cobertura media mientras estéis dentro de tu Aura de protección. El aura tiene este beneficio hasta el principio de tu siguiente turno.","halo sagrado":"Como acción adicional, puedes imbuir de poder divino tu Aura de protección, lo que otorga los beneficios indicados a continuación durante 10 minutos o hasta que les pongas fin (no requiere acción). Cuando uses este rasgo, no podrás volver a hacerlo hasta que finalices un descanso largo. También pue des restablecer su uso gastando un espacio de con juro de nivel 5 (no requiere acción). Daño radiante. Siempre que un enemigo comience su turno dentro del aura, esa criatura recibirá una cantidad de daño radiante igual a tu modificador por Carisma más tu bonificador por competencia. Luz solar. El aura está llena de luz brillante del sol. Protección sagrada. Tienes ventaja en las tiradas de salvación que te obliguen a hacer infernales o muertos vivientes."},"✦ Juramento de Gloria":{"atleta sin parangón":"Acción adicional, gastando un uso de Canalizar divinidad: durante 1 hora tienes ventaja en Fuerza (Atletismo) y Destreza (Acrobacias) y tus saltos de longitud y altura aumentan 3 m (gastando movimiento).","castigo inspirador":"Justo después de lanzar castigo divino, gastas un uso de Canalizar divinidad y repartes 2d8 + tu nivel de paladín PG temporales entre las criaturas que elijas a 9 m o menos (tú incluido).","conjuros del juramento de gloria":"Siempre tienes preparados: nivel 3 — heroísmo, saeta guía; nivel 5 — arma mágica, potenciar característica; nivel 9 — acelerar, protección contra energía; nivel 13 — compulsión, libertad de movimiento; nivel 17 — conocer las leyendas, presencia regia de Yolande.","aura de celeridad":"Tu velocidad aumenta 3 m. Un aliado que entre por primera vez en un turno en tu Aura de protección, o empiece su turno en ella, gana +3 m de velocidad hasta el final de su siguiente turno.","defensa gloriosa":"Reacción cuando un ataque os acierta a ti o a una criatura que veas a 3 m o menos: sumas tu mod. Car (mín. +1) a su CA contra ese ataque; si falla, puedes atacar con un arma al atacante si está a tu alcance. Usos: mod. Car (mín. 1) por descanso largo.","leyenda viviente":"Acción adicional, 10 minutos: ventaja en todas las pruebas de Carisma; una vez por turno, si fallas un ataque con arma puedes hacer que acierte; y si fallas una salvación, puedes repetirla con tu reacción. Una vez por descanso largo, o gastando un espacio de nivel 5."},"✦ Juramento de los Antiguos":{"conjuros del juramento de los antiguos":"Siempre tienes preparados: nivel 3 — Golpe apresador, hablar con los animales; nivel 5 — Paso brumoso, rayo de luna; nivel 9 — Crecimiento vegetal, protección contra energía; nivel 13 — Piel pétrea, tormenta de hielo; nivel 17 — Comunión con la naturaleza, paso arbóreo.","ira de la naturaleza":"Acción de magia, gastando un uso de Canalizar divinidad: las criaturas que elijas que veas a 4,5 m o menos hacen salvación de Fuerza o quedan apresadas 1 minuto (repiten la salvación al final de cada turno).","aura de salvaguarda":"Tú y tus aliados dentro de tu Aura de protección tenéis resistencia al daño necrótico, psíquico y radiante.","centinela imperecedero":"Cuando caes a 0 PG sin morir en el acto, puedes quedarte a 1 PG y recuperar tres veces tu nivel de paladín (una vez por descanso largo). Además, no envejeces por medios mágicos y tu envejecimiento deja de notarse.","campeón ancestral":"Acción adicional, 1 minuto: puedes lanzar conjuros de una acción como acción adicional; los enemigos en tu aura tienen desventaja en tiradas de salvación contra tus conjuros y tu Canalizar divinidad; y recuperas 10 PG al inicio de cada turno. Una vez por descanso largo, o gastando un espacio de nivel 5."},"✦ Juramento de Venganza":{"conjuros del juramento de venganza":"Siempre tienes preparados: nivel 3 — Marca del cazador, perdición; nivel 5 — Inmovilizar persona, paso brumoso; nivel 9 — Acelerar, protección contra energía; nivel 13 — Destierro, puerta dimensional; nivel 17 — Escudriñar, inmovilizar monstruo.","voto de enemistad":"Al usar la acción de Atacar, gastas un uso de Canalizar divinidad contra una criatura que veas a 9 m o menos: ventaja en tus ataques contra ella durante 1 minuto o hasta que vuelvas a usarlo. Si cae a 0 PG antes, puedes trasladar el voto a otra criatura a 9 m o menos (sin acción).","vengador implacable":"Cuando aciertas un ataque de oportunidad, reduces la velocidad del objetivo a 0 hasta el final del turno y puedes moverte hasta la mitad de tu velocidad como parte de esa reacción sin provocar ataques de oportunidad.","espíritu vengativo":"Reacción, justo después de que la criatura de tu Voto de enemistad haga una tirada de ataque (acierte o falle): un ataque cuerpo a cuerpo contra ella si está a tu alcance.","ángel vengador":"Acción adicional, 10 minutos: alas espectrales (volar 18 m y levitar) y aura aterradora — los enemigos que empiecen su turno en tu Aura de protección hacen salvación de Sabiduría o quedan asustados 1 minuto o hasta recibir daño, y los ataques contra ellos tienen ventaja. Una vez por descanso largo, o gastando un espacio de nivel 5."},"✦ Asesino":{"asesinar":"Ventaja en iniciativa. En el primer asalto de cada combate tienes ventaja al atacar a criaturas que aún no hayan actuado, y si tu Ataque furtivo acierta en ese asalto el objetivo recibe daño extra (del tipo del arma) igual a tu nivel de pícaro.","herramientas de asesino":"Ganas útiles de envenenador y útiles para disfrazarse, con competencia en ambos.","pericia en infiltrarse":"Imitación magistral: tras estudiar al menos 1 hora el habla o la letra de alguien, las imitas a la perfección. Puntería ambulante: Puntería certera no reduce tu velocidad a 0.","envenenar armas":"Cuando usas la opción Veneno de Golpe astuto, si el objetivo falla la salvación también recibe 2d6 de veneno, que ignora la resistencia al veneno.","golpe mortal":"Si aciertas con Ataque furtivo en el primer asalto de un combate, el objetivo hace salvación de Constitución (CD 8 + mod. Des + competencia) o el daño de ese ataque se duplica."},"✦ Embaucador Arcano":{"lanzamiento de conjuros":"Trucos: mano de mago y otros dos de mago (uno más en nivel 10); al subir de nivel puedes cambiar uno salvo mano de mago. Lanzas conjuros de mago con Inteligencia (canalizador arcano). Conjuros preparados por nivel de clase: 3 → 3; 4-6 → 4; 7 → 5; 8-9 → 6; 10 → 7; 11-12 → 8; 13 → 9; 14-15 → 10; 16-18 → 11; 19 → 12; 20 → 13. Espacios: nivel 3 → 2 de 1.º; 4-6 → 3 de 1.º; 7-9 → 4 de 1.º y 2 de 2.º; 10-12 → 4/3; 13-15 → 4/3/2; 16-18 → 4/3/3; 19-20 → 4/3/3/1. Recuperas espacios con un descanso largo; al subir de nivel puedes cambiar un conjuro preparado.","destreza con mano de mago":"Lanzas mano de mago como acción adicional y con la mano invisible; la controlas como acción adicional y puedes hacer con ella pruebas de Destreza (Juego de manos).","emboscada mágica":"Si eres invisible al lanzar un conjuro sobre una criatura, tiene desventaja en las tiradas de salvación contra ese conjuro durante ese turno.","embaucador versátil":"Al usar la opción Tropiezo de Golpe astuto, puedes aplicarla también a otra criatura a 1,5 m o menos de tu mano de mago.","ladrón de conjuros":"Reacción, justo después de que una criatura lance un conjuro que te afecte: salvación de Inteligencia contra tu CD; si falla, anulas el efecto sobre ti y, si es de nivel 1+ y de un nivel que puedas lanzar, lo tienes preparado 8 horas y ella no puede lanzarlo durante ese tiempo. Una vez por descanso largo."},"✦ Ladrón":{"balconero":"Te has entrenado para llegar a lugares especialmente difíciles de alcanzar, lo que te otorga los siguientes beneficios. Escalador. Obtienes una velocidad trepando igual a tu velocidad. Saltador. Puedes determinar tu distancia de salto empleando tu Destreza en lugar de tu Fuerza.","manos rápidas":"Como acción adicional, puedes hacer una de las siguientes cosas: Juego de manos. Haz una prueba de Destreza (Juego de manos) para robarle a alguien o usar herramientas de ladrón para forzar una cerradura o desarmar una trampa. Usar un objeto. Emplea la acción de utilizar o la acción de magia para usar un objeto mágico que necesite una acción.","sigilo supremo":"Obtienes la siguiente opción de Golpe astuto. Ataque sigiloso (coste: 1d6). Si tienes el estado de invisible por una acción de esconderse, este ataque no pone fin a ese estado si terminas el turno tras una cobertura tres cuartos o cobertura completa.","usar objetos mágicos":"Has aprendido a sacarles el máximo provecho a los objetos mágicos, lo que te otorga los siguientes beneficios. Cargas. Siempre que uses una propiedad de objeto mágico que gaste cargas, tira 1d6. Si sacas un 6, usa la propiedad sin gastar cargas. Pergaminos. Puedes usar cualquier pergamino de conjuro empleando la Inteligencia como aptitud mágica para el conjuro. Si el conjuro es de nivel 1 o un truco, puedes lanzarlo de forma fiable. Si el pergamino contiene un conjuro de mayor nivel, primero deberás superar una prueba de Inteligencia (Conocimiento arcano) con CD 10 más el nivel conjuro. Si la superas, podrás lanzar el conjuro desde el pergamino. Si la fallas, el pergamino se desintegrará. Sintonización. Puedes sintonizarte con hasta cuatro objetos mágicos a la vez.","reflejos de ladrón":"Eres experto entender emboscadas y escapar rápidamente del peligro. Puedes actuar dos turnos durante el primer asalto de cualquier combate. Llevarás a cabo tu primer turno según tu iniciativa normal y el segundo en tu iniciativa menos 10."},"✦ Rebanaalmas":{"cuchillas psíquicas":"Al usar la acción de Atacar o un ataque de oportunidad puedes crear en tu mano libre una cuchilla psíquica: arma sencilla cuerpo a cuerpo, 1d6 psíquico + mod., sutil, arrojadiza (18/36 m), maestría Molestar (no cuenta para tu límite). Tras atacar con ella, puedes atacar con una segunda cuchilla como acción adicional (1d4) si tienes la otra mano libre. Desaparecen tras el ataque.","poder psiónico":"Dados de energía psiónica: 4d6 (nivel 3), 6d8 (5), 8d8 (9), 8d10 (11), 10d10 (13), 12d12 (17); recuperas uno con un descanso corto y todos con uno largo. Don psirreforzado: si fallas una prueba con habilidad o herramienta en la que eres competente, suma un dado (solo se gasta si así tienes éxito). Susurros psíquicos: acción de magia; tú y hasta tantas criaturas que veas como tu competencia os comunicáis telepáticamente (1,5 km) durante tantas horas como saques en un dado; la primera vez tras un descanso largo es gratis, después cuesta un dado.","cuchillas del alma":"Golpes teledirigidos: si fallas con la cuchilla, tira un dado de energía psiónica y súmalo (solo se gasta si acierta). Teletransporte psíquico: acción adicional, gastas un dado y te teletransportas hasta 3 × resultado metros a un espacio que veas.","velo psíquico":"Acción de magia: invisible durante 1 hora o hasta que causes daño u obligues a una salvación. Una vez por descanso largo, o gastando un dado de energía psiónica.","desgarro mental":"Al causar daño de Ataque furtivo con una cuchilla psíquica, el objetivo hace salvación de Sabiduría (CD 8 + mod. Des + competencia) o queda aturdido 1 minuto (repite al final de cada turno). Una vez por descanso largo, o gastando tres dados de energía psiónica."},"Colegio de la Luna":{"conocimientos primigenios":"Aprendes druídico y un truco de druida (cuenta como de bardo y no ocupa hueco; puedes cambiarlo al subir de nivel). Competencia en una de: Medicina, Naturaleza, Percepción, Perspicacia, Supervivencia o Trato con animales.","inspiración lunar":"Eclipse inspirado: al dar un dado de Inspiración bárdica con tu acción adicional, puedes volverte invisible y teletransportarte hasta 9 m a un espacio libre que veas (invisible hasta tu siguiente turno o hasta que ataques, causes daño o lances un conjuro). Vitalidad lunar: una vez por turno, al curar con un conjuro, gastas un dado de Inspiración bárdica para sumar su resultado a la curación, y la velocidad de la criatura aumenta 3 m hasta el final de su siguiente turno.","bendición de la luz lunar":"Siempre tienes rayo de luna preparado. Una vez por descanso largo, al lanzarlo puedes brillar (luz tenue 1,5 m) mientras dure: cada vez que una criatura falle la salvación contra ese rayo, otra criatura que elijas a 18 m o menos recupera 2d4 PG.","esplendor del ocaso":"Luna llena: al usar Vitalidad lunar puedes tirar 1d6 en lugar de gastar un dado de Inspiración. Luna nueva: al usar Eclipse inspirado, la criatura que recibe el dado también puede volverse invisible y teletransportarse hasta 9 m con su reacción (invisible hasta el inicio de su siguiente turno)."},"Dominio del Conocimiento":{"bendiciones del conocimiento":"Competencia con un tipo de herramientas de artesano y en dos de: Conocimiento arcano, Historia, Naturaleza o Religión, con pericia en esas dos.","conjuros del dominio del conocimiento":"Siempre tienes preparados: nivel 3 — clavo mental, detectar magia, detectar pensamientos, entender idiomas, identificar, orden imperiosa; nivel 5 — disipar magia, don de lenguas, indetectable; nivel 7 — confusión, destierro, ojo arcano; nivel 9 — conocer las leyendas, escudriñar, estática sináptica.","magia mental":"Acción de magia, gastando un uso de Canalizar divinidad: lanzas uno de tus conjuros de adivinación de este dominio sin espacio y sin componentes materiales.","mente ilimitada":"Telepatía hasta 18 m con tantas criaturas a la vez como tu mod. Sab (mín. 1). Competencia en tiradas de salvación de Inteligencia (o en otra que no tengas si ya la tenías).","precognición divina":"Acción adicional: durante 1 hora tienes ventaja en las pruebas con d20. Una vez por descanso largo, o gastando un espacio de nivel 6+."},"Caminante Invernal":{"conjuros de caminante invernal":"Siempre tienes preparados: nivel 3 — cuchillo de hielo; 5 — inmovilizar persona; 9 — levantar maldición; 13 — tormenta de hielo; 17 — cono de frío.","escarcha del cazador":"Al lanzar marca del cazador ganas 1d10 + tu nivel de explorador PG temporales, y la criatura marcada no puede usar la acción de Destrabarse.","explorador gélido":"Tu daño de armas, conjuros y rasgos de explorador ignora la resistencia al frío. Una vez por turno, al acertar con un arma, +1d4 de frío (1d6 desde el nivel 11). Resistencia al daño de frío.","alma fortalecedora":"Acción de magia: hasta tantas criaturas que veas como tu mod. Sab (mín. 1) recuperan 1d10 + tu nivel de explorador PG y tienen ventaja contra asustado durante 1 hora. Una vez por descanso largo.","represalia escalofriante":"Reacción cuando una criatura te acierta: salvación de Sabiduría contra tu CD o queda aturdida (con velocidad 0) hasta el final de tu siguiente turno. Usos: mod. Sab (mín. 1) por descanso largo.","espectro congelado":"Al lanzar marca del cazador puedes adoptar forma gélida mientras dure el conjuro (una vez por descanso largo, o gastando un espacio de nivel 4+): inmunidad al frío; al adoptarla y al inicio de tus turnos, las criaturas que elijas a 4,5 m sufren 2d4 de frío; inmune a agarrado, apresado y derribado; atraviesas criaturas y objetos como terreno difícil (1d10 de fuerza si acabas dentro)."},"Abanderado":{"caballero emisario":"Puedes lanzar entender idiomas como ritual (Carisma). Competencia en Interpretación, Intimidación, Perspicacia o Persuasión. Aprendes un idioma, que puedes cambiar tras un descanso largo por otro que hayas oído, leído o visto signado en las últimas 24 horas.","recuperación grupal":"Al usar Tomar aliento, hasta tantos aliados como tu mod. Car (mín. 1) en una emanación de 9 m recuperan 1d4 + tu nivel de guerrero PG. Una vez por descanso corto o largo.","tácticas de equipo":"Los aliados que elijas con Recuperación grupal tienen ventaja en las pruebas con d20 hasta el inicio de tu siguiente turno.","arenga súbita":"Al usar Acción súbita, hasta tantos aliados como tu mod. Car (mín. 1) en una emanación de 9 m pueden usar su reacción para atacar con un arma o sin armas, o para moverse hasta la mitad de su velocidad sin provocar ataques de oportunidad.","resistencia compartida":"Reacción cuando un aliado que veas a 18 m o menos falla una salvación: gastas un uso de Indómito y la repite con un bonificador igual a tu nivel de guerrero.","comandante inspirador":"Recuperación grupal y Arenga súbita alcanzan 18 m. Inmunidad a asustado y hechizado."},"Hechicería del Fuego Mágico":{"conjuros del fuego mágico":"Siempre tienes preparados: nivel 3 — curar heridas, rayo abrasador, restablecimiento menor, saeta guía; 5 — aura de vitalidad, disipar magia; 7 — escudo de fuego, muro de fuego; 9 — golpe flamígero, restablecimiento mayor.","ráfaga de fuego mágico":"Una vez por turno, cuando gastes al menos 1 punto de hechicería como parte de una acción de magia o acción adicional: Fuego radiante (una criatura que veas a 9 m sufre 1d4 de fuego o radiante) o Llamas estimulantes (tú o una criatura que veas a 9 m ganáis 1d4 + mod. Car PG temporales).","absorber conjuros":"Siempre tienes contrahechizo preparado; cuando el objetivo falla la salvación contra tu contrahechizo, recuperas 1d4 puntos de hechicería.","fuego mágico perfeccionado":"Fuego radiante pasa a 1d8 y Llamas estimulantes suma además tu nivel de hechicero.","corona de fuego mágico":"Al usar Hechicería innata puedes potenciarla (una vez por descanso largo, o gastando 5 puntos): evasión ante conjuros y efectos mágicos de salvación para mitad de daño (salvo incapacitado); una vez por turno, al ser acertado, gastas hasta tantos dados de golpe como tu mod. Car y reduces el daño en lo que saques; y volar 18 m levitando."},"Hojacantante":{"canción de la hoja":"Acción adicional, sin armadura ni escudo: 1 minuto (termina si quedas incapacitado, te pones armadura o escudo o atacas a dos manos). Mientras dure: +mod. Int a la CA (mín. +1), +3 m de velocidad y ventaja en Destreza (Acrobacias); sumas tu mod. Int a las tiradas de salvación de Constitución para mantener la concentración; y puedes usar Inteligencia para atacar y dañar con armas con las que seas competente. Usos: mod. Int (mín. 1) por descanso largo, y recuperas uno al usar Recuperación arcana.","entrenarse en la guerra y la canción":"Competencia con armas marciales cuerpo a cuerpo que no sean a dos manos ni pesadas; puedes usar un arma cuerpo a cuerpo como canalizador arcano. Competencia en Acrobacias, Atletismo, Interpretación o Persuasión.","ataque adicional":"Dos ataques al usar la acción de Atacar; puedes sustituir uno por un truco de mago de una acción.","canción de defensa":"Con Canción de la hoja activa, reacción al recibir daño: gastas un espacio y reduces el daño en 5 × el nivel del espacio.","canción de la victoria":"Tras lanzar un conjuro de una acción, puedes atacar con un arma como acción adicional."},"Juramento de los Genios Nobles":{"castigo elemental":"Justo después de lanzar castigo divino, gastas un uso de Canalizar divinidad para un efecto: Aplastamiento del dao (el objetivo queda agarrado —CD tu CD de conjuros— y apresado mientras dure); Furia del ifrit (2d4 de fuego extra al objetivo y 2d4 a otra criatura que veas a 9 m); Huida del djinn (te teletransportas hasta 9 m y hasta el final de tu siguiente turno tienes resistencia a contundente, cortante y perforante e inmunidad a agarrado, apresado y derribado); Ímpetu del marid (el objetivo y las criaturas que elijas a 3 m de ti: salvación de Fuerza o empujadas 4,5 m y derribadas).","conjuros de genio":"Siempre tienes preparados: nivel 3 — castigo atronador, elementalismo, orbe cromático; 5 — fuerza fantasmal, imagen múltiple; 9 — forma gaseosa, volar; 13 — conjurar elementales menores, invocar elemental; 17 — castigo desterrador, contactar con otro plano.","esplendor del genio":"Sin armadura (aunque lleves escudo), tu CA base es 10 + mod. Des + mod. Con. Competencia en Acrobacias, Interpretación, Intimidación o Persuasión.","aura de escudo elemental":"Tú y tus aliados en tu Aura de protección tenéis resistencia a ácido, frío, fuego, relámpago o trueno (eliges; puedes cambiarlo al inicio de cada turno).","represalia elemental":"Reacción cuando te aciertan: reduces el daño a la mitad y el atacante hace salvación de Destreza contra tu CD: 2d10 + mod. Car de ácido, frío, fuego, relámpago o trueno (mitad si supera). Usos: mod. Car (mín. 1) por descanso largo.","vástago noble":"Acción adicional, 10 minutos: volar 18 m levitando, y como reacción, cuando tú o un aliado en tu aura falláis una prueba con d20, la convertís en éxito. Una vez por descanso largo, o gastando un espacio de nivel 5."},"Vástago de los Tres":{"lealtad aterradora":"Eliges a uno de los Tres Muertos (cambiable tras un descanso largo): Bhaal (resistencia al veneno, truco guardia de cuchillas), Myrkul (resistencia necrótica, toque helado) o Perdición (resistencia psíquica, ilusión menor). Inteligencia es tu aptitud mágica para el truco.","sed de sangre":"Reacción cuando un enemigo que veas a 9 m o menos recibe daño y queda maltrecho sin morir: te teletransportas a 1,5 m de él y haces un ataque cuerpo a cuerpo. Usos: mod. Int (mín. 1) por descanso largo.","golpe terrorífico":"Nueva opción de Golpe astuto — Aterrorizar (coste 1d6): salvación de Sabiduría o asustado 1 minuto (repite al final de cada turno); tienes ventaja al atacarlo mientras lo esté.","aura de maldad":"Cuando te teletransportas con Sed de sangre, las criaturas que elijas a 3 m del punto de partida o del destino sufren daño igual a tu mod. Int, del tipo de tu Lealtad aterradora, ignorando resistencias.","encarnación del terror":"Recuperas un uso de Sed de sangre con cada descanso corto, y en el daño de Ataque furtivo puedes tratar los 1 y 2 de los dados como 3."},"Alquimista":{"competencia con herramientas":"Competencia con suministros de alquimista y útiles de herborista (si ya la tienes, con otro tipo de herramientas de artesano). Fabricar pociones con las reglas de la Guía del Dungeon Master te lleva la mitad de tiempo.","conjuros de alquimista":"Siempre tienes preparados: nivel 3 — palabra de curación, rayo nauseabundo; 5 — esfera de llamas, flecha ácida de Melf; 9 — forma gaseosa, palabra de curación en masa; 13 — guarda contra la muerte, esfera vitriólica; 17 — nube aniquiladora, alzar a los muertos.","elixir experimental":"Tras un descanso largo con suministros de alquimista creas 2 elixires (3 en nivel 5, 4 en 9, 5 en 15) con efecto al azar (1d6); duran hasta el siguiente descanso largo. Beberlo o administrarlo a 1,5 m es una acción adicional. Con una acción de magia y un espacio de conjuro creas otro eligiendo el efecto. Efectos: 1 Curación (2d8 + mod. Int PG; 3d8 en nivel 9, 4d8 en 15); 2 Celeridad (+3 m de velocidad 1 hora; +4,5 m en 9, +6 m en 15); 3 Resistencia (+1 CA 10 minutos; 1 hora en 9, 8 horas en 15); 4 Osadía (+1d4 a ataques y tiradas de salvación 1 minuto; 10 minutos en 9, 1 hora en 15); 5 Vuelo (volar 3 m 10 minutos; 6 m en 9, 9 m en 15); 6 eliges otro.","experto en alquimia":"Al lanzar un conjuro usando suministros de alquimista como canalizador, sumas tu mod. Int (mín. +1) a una tirada de curación o de daño de ácido, fuego o veneno.","reactivos restablecedores":"Lanzas restablecimiento menor sin espacio ni prepararlo, usando suministros de alquimista como canalizador. Usos: mod. Int (mín. 1) por descanso largo.","dominio de la química":"Erupción alquímica: una vez por turno, al causar daño de ácido, fuego o veneno con un conjuro de artífice, +2d8 de fuerza a ese objetivo. Resistencia al ácido y al veneno e inmunidad a envenenado. Una vez por descanso largo lanzas caldero burbujeante de Tasha sin espacio, sin prepararlo y sin componentes materiales (con suministros de alquimista)."},"Armero":{"competencia con herramientas":"Entrenamiento con armadura pesada. Competencia con herramientas de herrero (si ya la tienes, con otro tipo de herramientas de artesano). Fabricar armaduras, mágicas o no, te lleva la mitad de tiempo.","conjuros de armero":"Siempre tienes preparados: nivel 3 — proyectil mágico, ola atronadora; 5 — imagen múltiple, hacer añicos; 9 — patrón hipnótico, relámpago; 13 — escudo de fuego, invisibilidad mejorada; 17 — pasamuros, muro de fuerza.","armadura arcana":"Acción de magia con herramientas de herrero: la armadura que llevas se vuelve Armadura arcana hasta que te pongas otra o mueras. Sin requisito de Fuerza; ponértela o quitártela es una acción de utilizar y no te la pueden quitar contra tu voluntad; sirve de canalizador.","modelos de armadura":"Eliges modelo (cambiable tras un descanso corto o largo con herramientas de herrero); su arma especial usa Inteligencia para atacar y dañar. Acorazado: demoledor de fuerza (arma sencilla cuerpo a cuerpo con alcance, 1d10 de fuerza; a criaturas al menos un tamaño menores puedes empujarlas o atraerlas 3 m) y estatura gigante (acción adicional, 1 minuto: +1,5 m de alcance y tamaño Grande; usos: mod. Int por descanso largo). Guardián: pulso atronador (arma sencilla cuerpo a cuerpo, 1d8 de trueno; el objetivo tiene desventaja al atacar a otros que no seas tú hasta tu siguiente turno) y campo defensivo (maltrecho, acción adicional: PG temporales iguales a tu nivel de artífice). Infiltrador: lanzador de relámpagos (arma sencilla a distancia 27/90 m, 1d6 de relámpago; una vez por turno +1d6 al acertar), pasos potenciados (+1,5 m de velocidad) y campo amortiguador (ventaja en Sigilo; se anula con la desventaja de la armadura).","ataque adicional":"Dos ataques al usar la acción de Atacar.","armero mejorado":"Aprendes un plano adicional de Replicar objeto mágico, de la categoría armadura, y puedes crear un objeto más (también armadura). +1 al ataque y daño con el arma especial de tu modelo.","armadura perfeccionada":"Acorazado: demoledor 2d6; estatura gigante da +3 m de alcance, tamaño Grande o Enorme y ventaja en pruebas y tiradas de salvación de Fuerza. Guardián: pulso 1d10; reacción cuando una criatura Enorme o menor que veas termina su turno a 9 m: salvación de Fuerza o la atraes 7,5 m, y si queda a 1,5 m puedes atacarla cuerpo a cuerpo (usos: mod. Int por descanso largo). Infiltrador: lanzador 2d6; quien reciba su daño brilla (luz tenue 1,5 m) y tiene desventaja al atacarte hasta tu siguiente turno; acción adicional: velocidad volando igual al doble de tu velocidad hasta el final del turno (usos: mod. Int por descanso largo)."},"Artillero":{"competencia con herramientas":"Competencia con armas marciales a distancia. Competencia con herramientas de ebanista (si ya la tienes, con otro tipo de herramientas de artesano). Fabricar varitas mágicas te lleva la mitad de tiempo.","conjuros de artillero":"Siempre tienes preparados: nivel 3 — escudo, ola atronadora; 5 — rayo abrasador, hacer añicos; 9 — bola de fuego, muro de viento; 13 — tormenta de hielo, muro de fuego; 17 — cono de frío, muro de fuerza.","cañón sobrenatural":"Acción de magia con herramientas de herrero o de ebanista: creas a 1,5 m un cañón Pequeño o Diminuto (CA 18, PG 5 × nivel de artífice, inmune a veneno y psíquico; reparar le devuelve 2d6). Dura 1 hora o hasta 0 PG; lo despides con una acción de magia. Una vez por descanso largo, o gastando un espacio. Solo uno a la vez. Con una acción adicional, estando a 18 m, lo mueves hasta 4,5 m y usas: Lanzallamas (cono de 4,5 m, salv. Des, 2d8 de fuego, mitad si supera; prende objetos inflamables), Balista de fuerza (ataque de conjuro a 36 m, 2d8 de fuerza y empuja 1,5 m) o Protector (él y las criaturas que elijas a 3 m ganan 1d8 + mod. Int PG temporales).","arma de fuego arcana":"Tras un descanso largo tallas sigilos en una vara, bastón, varita o arma marcial a distancia: es tu canalizador y, al lanzar a través de ella un conjuro de artífice, sumas 1d8 a una tirada de daño.","cañón explosivo":"Detonar: reacción cuando el cañón recibe daño, estando a 18 m: se destruye y las criaturas a 6 m hacen salvación de Destreza: 3d10 de fuerza, mitad si superan. Potencia de fuego: el daño del cañón y los PG temporales del Protector aumentan 1d8.","posición fortificada":"Puedes tener dos cañones a la vez y crearlos con la misma acción (si gastas un espacio para el primero, otro para el segundo); los activas con la misma acción adicional. Tú y tus aliados a 3 m de un cañón tenéis cobertura media."},"Herrero de Batalla":{"competencia con herramientas":"Competencia con herramientas de herrero (si ya la tienes, con otro tipo de herramientas de artesano). Fabricar armas, mágicas o no, te lleva la mitad de tiempo.","conjuros de herrero de batalla":"Siempre tienes preparados: nivel 3 — heroísmo, escudo; 5 — castigo brillante, vínculo protector; 9 — aura de vitalidad, conjurar descarga de proyectiles; 13 — aura de pureza, escudo de fuego; 17 — castigo desterrador, curar heridas en masa.","listo para el combate":"Con armas mágicas puedes usar Inteligencia para atacar y dañar. Competencia con armas marciales, y puedes usar como canalizador un arma con la que seas competente.","defensor de acero":"Te acompaña un defensor de acero (autómata Mediano): CA 12 + mod. Int, PG 5 + 5 × nivel de artífice (dados d8 = nivel), velocidad 12 m; Fue 14, Des 12, Con 14, Int 4, Sab 10, Car 6; inmune a veneno, hechizado, cansancio y envenenado; visión en la oscuridad 18 m; suma tu competencia a sus pruebas y tiradas de salvación. Desgarro de fuerza: ataque cuerpo a cuerpo con tu bonificador de ataque de conjuros, 1d8 + 2 + mod. Int de fuerza. Reparar (3/día): él o un autómata u objeto a 1,5 m recupera 2d8 + mod. Int PG. Desviar ataque (reacción): una criatura a 1,5 m que ataque a otro que no sea él lo hace con desventaja. Actúa en tu turno; solo usa la acción de esquivar salvo que le ordenes con tu acción adicional. Si ha muerto en la última hora, acción de magia y un espacio: revive en 1 minuto con todos sus PG. Tras un descanso largo puedes crear uno nuevo.","ataque adicional":"Dos ataques al usar la acción de Atacar; puedes sustituir uno por ordenar al defensor su Desgarro de fuerza.","descarga arcana":"Cuando aciertas con un arma mágica o tu defensor acierta, una vez por turno: +2d6 de fuerza al objetivo, o una criatura u objeto que veas a 9 m del objetivo recupera 2d6 PG. Usos: mod. Int (mín. 1) por descanso largo.","defensor mejorado":"Descarga arcana pasa a 4d6 (daño y curación). Cuando el defensor usa Desviar ataque, el atacante sufre 1d4 + mod. Int de fuerza."},"Cartógrafo":{"competencia con herramientas":"Competencia con suministros de calígrafo y herramientas de cartógrafo (si ya la tienes, con otro tipo de herramientas de artesano). Escribir pergaminos de conjuro te lleva la mitad de tiempo.","conjuros de cartógrafo":"Siempre tienes preparados: nivel 3 — fuego feérico, saeta guía, palabra de curación; 5 — localizar objeto, clavo mental; 9 — llamar al relámpago, clarividencia; 13 — destierro, localizar criatura; 17 — escudriñar, círculo de teletransportación.","atlas del aventurero":"Tras un descanso largo con herramientas de cartógrafo, creas mapas mágicos para 2 a 1 + mod. Int criaturas (tú puedes ser una). Duran hasta que mueras o vuelvas a usar el rasgo. Cada portador suma 1d4 a la iniciativa, sabe dónde están los demás portadores en su plano y puede afectar a otro portador con conjuros o efectos que requieran verlo aunque no lo vea ni tenga línea, si está dentro del alcance.","magia cartográfica":"Cartografía iluminada: lanzas fuego feérico sin espacio tantas veces como tu mod. Int (mín. 1) por descanso largo. Salto de portal: en tu turno, gastando la mitad de tu velocidad, te teletransportas a un espacio que veas a 3 m o a 1,5 m de un portador de tus mapas que esté a 9 m (no si tu velocidad es 0).","precisión guiada":"Una vez por turno, al lanzar un conjuro de cartógrafo o acertar a una criatura afectada por tu fuego feérico, sumas tu mod. Int a una tirada de daño. Recibir daño no rompe tu concentración en fuego feérico.","movimiento ingenioso":"Al usar Destello de genio, tú o una criatura voluntaria que veas a 9 m os teletransportáis hasta 9 m a un espacio libre que veas con esa misma reacción.","atlas superior":"Refugio seguro: cuando un portador va a caer a 0 PG sin morir, puede destruir su mapa: se queda con el doble de tu nivel de artífice en PG y se teletransporta a 1,5 m de ti o de otro portador. Camino infalible: si eres portador, lanzas encontrar el camino sin espacio, sin prepararlo y sin componentes, una vez por descanso largo."},"Dominio Arcano":{"conjuros del dominio arcano":"Siempre tienes preparados: nivel 3 — detectar magia, proyectil mágico, arma mágica, aura mágica de Nystul; 5 — contrahechizo, disipar magia; 7 — ojo arcano, cofre oculto de Leomund; 9 — mano de Bigby, círculo de teletransportación.","modificar magia":"Al lanzar un conjuro gastas un uso de Canalizar divinidad (sin acción) para: Conjuro fortificante (un objetivo gana 2d8 + tu nivel de clérigo PG temporales) o Conjuro tenaz (si una criatura que veas supera la salvación, tira 1d6 y réstalo de su primera salvación contra el efecto del conjuro).","estudiante de lo arcano":"Competencia en Conocimiento arcano (u otra habilidad de clérigo de nivel 1). Aprendes dos trucos de mago (puedes cambiar uno al subir de nivel).","recuperación disipadora":"Justo después de lanzar con un espacio un conjuro que cure PG o termine un estado, puedes lanzar disipar magia sin espacio como parte de esa acción, como acción adicional o como reacción. Una vez por descanso corto o largo, o gastando un uso de Canalizar divinidad.","maestría mágica":"Aprendes cuatro conjuros de mago, uno de cada nivel 6, 7, 8 y 9, y los tienes siempre preparados (al subir de nivel puedes cambiar uno por otro de mago del mismo nivel)."},"Arquero Arcano":{"saber del arquero arcano":"Truco saber druídico o prestidigitación (Inteligencia). Competencia en Conocimiento arcano y Naturaleza (si ya la tienes, otra habilidad de guerrero).","disparo arcano":"Conoces dos opciones (una más en los niveles 7, 10, 15 y 18; al aprender una puedes cambiar otra). Una vez por turno, al acertar y dañar con un ataque a distancia con arma de munición, aplicas una opción. Usos: mod. Int (mín. 1) por descanso corto o largo. Dado: d6 (d8 en nivel 10, d10 en 15, d12 en 18). CD = 8 + mod. Int + competencia. Opciones: Desterrador (+1 dado psíquico; salv. Car o desterrado —incapacitado, velocidad 0— hasta el final de su siguiente turno); Embelesador (+2 dados psíquicos; salv. Sab o hechizado por ti o un aliado a 9 m hasta tu siguiente turno); Estallido (el objetivo y las criaturas a 3 m sufren 2 dados de fuerza); Debilitador (+2 dados necróticos; salv. Con o envenenado hasta el final de su siguiente turno, restando un dado al daño de sus ataques); Atrapador (+1 dado cortante; salv. Fue o apresado 1 minuto, se libera con Atletismo contra tu CD); Perforante (sin tirada: línea de 9 m × 30 cm que ignora cobertura; salv. Des: daño del arma + 2 dados perforantes, mitad si supera); Buscador (sin tirada: elige una criatura vista en el último minuto dentro del alcance largo; ignora cobertura media y cobertura tres cuartos; salv. Des: daño + 2 dados de fuerza y sabes dónde está, mitad si supera); Sombrío (+1 dado psíquico; salv. Sab o cegado hasta el final de su siguiente turno).","disparo curvo":"Si fallas un ataque a distancia con arma de munición, como acción adicional el disparo rebota contra otra criatura que veas dentro del alcance y a 18 m o menos del objetivo original: nueva tirada de ataque.","munición mágica":"Acción de magia: disparas munición no mágica contra una superficie sólida; se queda clavada mientras dura el efecto. Oscurecedora (sombras en 4,5 m durante 1 minuto: apaga llamas no mágicas, −5 a Percepción y Percepción pasiva); Abridora (abre una cerradura, atasco o tranca no mágicos por objeto en 4,5 m; golpe audible a 90 m); Enredadera (liana trepable de 36 m que dura 10 minutos). Una vez por descanso corto o largo, o gastando un uso de Tomar aliento.","disparo siempre listo":"Al tirar iniciativa recuperas un uso de Disparo arcano.","teletransporte indómito":"Cuando usas Indómito y superas la salvación, puedes teletransportarte hasta 18 m a un espacio libre que veas.","disparos magistrales":"Reacción cuando una criatura que ves falla un ataque contra ti: te alejas hasta la mitad de tu velocidad sin provocar ataques de oportunidad y luego puedes hacerle un ataque a distancia si está a tu alcance."},"Guerrero de las Artes Místicas":{"lanzamiento de conjuros":"Lanzas conjuros de hechicero con Sabiduría (canalizador arcano). Trucos: dos de hechicero (uno más en nivel 10; puedes cambiar uno al subir de nivel). Conjuros preparados y espacios como el tercio de lanzador (3 → 3 conjuros, 2 espacios de 1.º; 4-6 → 4, 3 de 1.º; 7-9 → 5/6, 4 y 2; 10-12 → 7/8, 4 y 3; 13-15 → 9/10, 4/3/2; 16-18 → 11, 4/3/3; 19-20 → 12/13, 4/3/3/1). En multiclase cuenta un tercio de tus niveles de monje.","estilo de combate místico":"Al usar la acción de Atacar, puedes sustituir un ataque sin armas por un truco de hechicero de una acción.","enfoque místico":"Puedes gastar un espacio de conjuro para recuperar tantos puntos de concentración como su nivel (sin acción). Al terminar un descanso corto o usar Metabolismo asombroso, puedes convertir puntos de concentración en un espacio: nivel 1 = 2 puntos (monje 6), nivel 2 = 3 (monje 7), nivel 3 = 5 (monje 13), nivel 4 = 6 (monje 19).","golpe concentrado":"Cuando usas Golpe aturdidor, supere o no la salvación, el objetivo tiene desventaja en las tiradas de salvación contra tus conjuros hasta el inicio de tu siguiente turno.","estilo de combate místico mejorado":"Con Ráfaga de golpes puedes sustituir dos ataques sin armas por un conjuro de hechicero de nivel 1 o 2 de una acción, lanzado con esa misma acción adicional."},"Patrón Vestigio":{"compañero vestigio":"Se manifiesta un vestigio (celestial, infernal o muerto viviente; puedes cambiarlo tras un descanso largo). Pequeño, CA 13 + mod. Car, PG 4 + 4 × nivel de brujo (dados d6 = nivel de brujo), velocidad 1,5 m y volar 9 m levitando; Fue 1, Des 14, Con 10, Int 15, Sab 15, Car 16; resistencia a fuego/necrótico/radiante según tipo; inmune a hechizado, asustado y derribado; suma tu competencia a sus pruebas y tiradas de salvación. Golpe del vestigio: ataque cuerpo a cuerpo o a distancia (1,5 m / 18 m) con tu bonificador de ataque de conjuros, 1d6 + 3 + mod. Car del tipo de su naturaleza. Poder divino (1/día, acción adicional): maldición (desventaja al atacaros a ti y al vestigio, 1 minuto), intercambio infernal (os teletransportáis intercambiando sitio a 18 m) o toque sanador (2d8 + mod. Car PG y quita cegado, ensordecido o envenenado). Actúa en tu turno; solo usa la acción de esquivar salvo que le ordenes con tu acción adicional o sacrifiques uno de tus ataques para su Golpe. Si cae a 0 PG desaparece; vuelve con un ritual de 1 minuto. Puedes despedirlo y traerlo con acciones de magia.","conjuros de vestigio":"Eliges un dominio de clérigo (Vida, Luz, Engaño o Guerra): sus conjuros de dominio son de brujo para ti y los tienes siempre preparados al alcanzar el nivel de brujo correspondiente.","poder del vestigio":"El vestigio recupera Poder divino con cada descanso corto o largo o al usar Astucia mágica. A 9 m o menos de él, tienes sus mismas resistencias.","recuperación del vestigio":"Reacción cuando el vestigio va a caer a 0 PG: gastas un espacio de Magia del pacto y recupera todos sus PG, teletransportándose hasta 9 m. Una vez por descanso largo.","apariencia de vida":"Acción de magia, con el vestigio a 27 m o menos: durante 1 hora adopta la forma de espíritu de invocar celestial, invocar infernal o invocar muerto viviente (según su tipo; nivel del conjuro = mitad de tu nivel de brujo). Conserva personalidad, Poder divino, PG y dados, y gana PG temporales iguales a los de la forma; si se le acaban, la forma termina. Una vez por descanso largo."},"Conjurador":{"transposición benigna":"Acción adicional: te teletransportas hasta 9 m a un espacio libre que veas, o intercambias el sitio con una criatura Mediana o menor que acepte. Usos: mod. Int (mín. 1) por descanso largo.","experto en conjuración":"Añades gratis a tu libro dos conjuros de mago de conjuración de nivel 2 o inferior, y uno más cada vez que accedes a un nuevo nivel de espacios.","transposición lejana":"Transposición benigna alcanza 18 m, y puedes recuperar un uso gastando un espacio de nivel 3+.","invocaciones duraderas":"Las criaturas que invocas o creas con un conjuro de conjuración (con espacio) aparecen con PG temporales iguales al doble de tu nivel de mago; mientras los tengan, resisten todo daño salvo fuerza, necrótico, psíquico y radiante.","conjuración concentrada":"Recibir daño no rompe tu concentración en conjuros de conjuración.","invocaciones fragmentadas":"Al lanzar con espacio un conjuro de invocación de espíritu con perfil propio (p. ej. invocar aberración), puedes invocar dos criaturas en vez de una, cada una con la mitad de PG. Una vez por descanso largo, o gastando un espacio de nivel 5+."},"Encantador":{"conversador encantador":"Competencia en Engaño, Intimidación o Persuasión, y en las pruebas con esa habilidad sumas tu mod. Int (mín. +1).","experto en encantamiento":"Añades gratis a tu libro dos conjuros de mago de encantamiento de nivel 2 o inferior, y uno más cada vez que accedes a un nuevo nivel de espacios.","presencia hipnótica":"Acción de magia contra una criatura a 3 m que te vea u oiga: salvación de Sabiduría o queda hechizada (incapacitada y con velocidad 0) 1 minuto, o hasta que se aleje más de 3 m, deje de verte y oírte o reciba daño. Usos: mod. Int (mín. 1) por descanso largo.","encantamiento dividido":"Al lanzar con espacio un conjuro de encantamiento que gana objetivos a mayor nivel (p. ej. hechizar persona), aumentas su nivel efectivo en 1. Usos: mod. Int por descanso largo.","hechizo instintivo":"Reacción cuando una criatura que ves a 9 m te acierta: salvación de Sabiduría o falla, y si hay otra criatura a su alcance el ataque va contra ella con la misma tirada (eliges cuál). Una vez por descanso largo, o al lanzar con espacio un conjuro de encantamiento.","alterar recuerdos":"Al lanzar con espacio un encantamiento que hechiza, una de las víctimas no sabe que está hechizada. Una vez antes de que termine el conjuro, acción de magia: salvación de Inteligencia o olvida hasta 1 + mod. Int horas (sin exceder la duración del conjuro)."},"Nigromante":{"experto en nigromancia":"Añades gratis a tu libro dos conjuros de mago de nigromancia de nivel 2 o inferior, y uno más cada vez que accedes a un nuevo nivel de espacios.","libro de conjuros nigromántico":"Resistencia al daño necrótico. Tu libro incluye encontrar familiar: puede ser esqueleto o zombi, o de tipo muerto viviente; al usar la acción de Atacar puedes ceder uno de tus ataques para que el familiar ataque con su reacción. Al lanzar con espacio un conjuro de nigromancia, un muerto viviente que veas a 18 m recupera PG igual al nivel del espacio + tu nivel de mago.","poder de la tumba":"Con el libro en la mano: al usar Recuperación arcana reduces 1 nivel de cansancio, y el daño de tus conjuros y rasgos de mago ignora la resistencia necrótica.","siervos muertos vivientes":"Siempre tienes animar a los muertos preparado; puedes lanzarlo una vez por descanso largo sin espacio, y siempre con +1 nivel efectivo. Con el libro en la mano: tus muertos vivientes creados o invocados ganan PG (máximo y actuales) iguales a mod. Int + mitad de tu nivel de mago, y los que controlas a 18 m o menos causan daño necrótico extra igual a tu mod. Int (mín. 1) al acertar.","cosechar muertos vivientes":"Reacción justo cuando quedas maltrecho sin caer a 0 PG: reduces a 0 PG a un muerto viviente que controles y veas, y recuperas PG iguales a tu nivel de mago.","señor de la muerte":"Con el libro en la mano: acción adicional, una vez por descanso largo, tus muertos vivientes de nigromancia a 18 m ganan PG temporales iguales a tu nivel de mago. Además, cuando un muerto viviente que ves cae a 0 PG puedes hacerlo explotar: tantos d6 como la mitad de sus dados de golpe sin gastar (mín. 1d6) de daño necrótico en 3 m (salv. Des, mitad; si falla, sin reacciones hasta su siguiente turno). Si no lo controlas, cuesta tu reacción y un espacio de nivel 5+."},"Transmutador":{"experto en transmutación":"Añades gratis a tu libro dos conjuros de mago de transmutación de nivel 2 o inferior, y uno más cada vez que accedes a un nuevo nivel de espacios.","piedra del transmutador":"Tras un descanso largo creas una piedra (canalizador arcano) que da a su portador competencia en tiradas de salvación de Constitución y un beneficio: visión en la oscuridad 18 m (o +18 m), resistencia a ácido, frío, fuego, relámpago, veneno o trueno, o +3 m de velocidad. Puedes cambiarlo al lanzar con espacio un conjuro de transmutación.","alteración prodigiosa":"Siempre tienes alterar el propio aspecto preparado y lo lanzas una vez por descanso largo sin espacio. Bajo sus efectos: adaptación acuática (Correr como acción adicional bajo el agua), cambiar apariencia (ventaja en Engaño) o armas naturales (2d6 y ventaja en tiradas de salvación de Constitución para mantener la concentración).","transmutación potenciada":"Al lanzar con espacio un conjuro de transmutación sin tirada de ataque ni salvación (p. ej. volar, arma mágica), aumentas su nivel efectivo en 1. Usos: mod. Int (mín. 1) por descanso largo.","piedra potente":"Tu piedra tiene hasta dos beneficios (resistencia puede repetirse con tipos distintos). Nuevas opciones: complexión poderosa (ventaja en tiradas de salvación de Fuerza y cuenta como un tamaño más para la carga) y sentir vibraciones 9 m.","cambiaformas":"Siempre tienes polimorfar preparado y lo lanzas una vez por descanso largo sin espacio. Una vez por descanso largo, al lanzarlo sobre ti conservas recuerdos, habla, Int, Sab, Car, competencias, rasgos y dotes, y puedes lanzar conjuros de transmutación sin componentes con coste o que se consuman.","maestro transmutador":"Acción de magia: consumes la piedra (se deshace salvo que gastes un espacio de nivel 7+) para: transformación mayor (un objeto no mágico de hasta un cubo de 3 m en otro de tamaño, masa y valor similar o menor, con 10 minutos de manipulación); panacea (al tocar: recupera la mitad de sus PG máximos y se curan contagios mágicos, maldiciones, envenenado y petrificado); devolver la vida (alzar a los muertos sin espacio ni componentes); o restaurar juventud (cansancio a 0 y aparenta 3d10 años menos)."}},"esp":{"Aasimar":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Manos curativas","Acción de magia: tocas a una criatura y recupera tantos d4 como tu bonificador por competencia. Una vez por descanso largo."],["Portador de luz","Conoces el truco luz (Carisma)."],["Resistencia celestial","Resistencia al daño necrótico y radiante."],["Visión en la oscuridad","18 m."],["Revelación celestial","Desde nivel 3, acción adicional, 1 minuto, una vez por descanso largo. Una vez por turno añades daño extra igual a tu competencia (radiante, o necrótico con Mortaja). Alas celestiales: volar a tu velocidad. Fulgor interior: luz brillante 3 m y, al final de cada turno tuyo, las criaturas a 3 m sufren radiante igual a tu competencia. Mortaja necrótica: los no aliados a 3 m hacen salvación de Carisma (CD 8 + mod. Car + competencia) o quedan asustados hasta el final de tu siguiente turno."]],"Dracónido":[["Tipo y tamaño","Humanoide; Mediano; velocidad 9 m."],["Linaje dracónico","Tu dragón fija el tipo de daño: azul y bronce relámpago; blanco y plata frío; cobre y negro ácido; oro, oropel y rojo fuego; verde veneno."],["Ataque de aliento","Al usar la acción de Atacar, sustituyes un ataque por un cono de 4,5 m o una línea de 9 × 1,5 m: salvación de Destreza (CD 8 + mod. Con + competencia), 1d10 del tipo de tu linaje, mitad si supera (2d10 en nivel 5, 3d10 en 11, 4d10 en 17). Usos: competencia por descanso largo."],["Resistencia al daño","Al tipo de tu linaje."],["Visión en la oscuridad","18 m."],["Vuelo dracónico","Desde nivel 5, acción adicional: alas espectrales 10 minutos (o hasta replegarlas o quedar incapacitado), volar a tu velocidad. Una vez por descanso largo."]],"Elfo":[["Tipo y tamaño","Humanoide; Mediano; velocidad 9 m (10,5 m el elfo de los bosques)."],["Linaje élfico","Beneficio de nivel 1 y conjuros a niveles 3 y 5 (siempre preparados; uno gratis por descanso largo, o con espacios; aptitud Int, Sab o Car). Alto elfo: prestidigitación (cambiable por otro truco de mago tras un descanso largo); detectar magia; paso brumoso. Drow: visión en la oscuridad 36 m y luces danzantes; fuego feérico; oscuridad. Elfo de los bosques: velocidad 10,5 m y saber druídico; zancada prodigiosa; pasar sin rastro."],["Linaje feérico","Ventaja en tiradas de salvación para evitar o terminar hechizado."],["Sentidos agudos","Competencia en Percepción, Perspicacia o Supervivencia."],["Trance","No necesitas dormir ni la magia te duerme; terminas un descanso largo en 4 horas de meditación consciente."],["Visión en la oscuridad","18 m."]],"Enano":[["Tipo y tamaño","Humanoide; Mediano; velocidad 9 m."],["Afinidad con la piedra","Acción adicional: sentir vibraciones 18 m durante 10 minutos, tocando piedra. Usos: competencia por descanso largo."],["Aguante enano","+1 PG máximos y +1 por cada nivel."],["Resistencia enana","Resistencia al veneno y ventaja contra envenenado."],["Visión en la oscuridad","36 m."]],"Gnomo":[["Tipo y tamaño","Humanoide; Pequeño; velocidad 9 m."],["Astucia gnoma","Ventaja en tiradas de salvación de Inteligencia, Sabiduría y Carisma."],["Linaje gnomo","Aptitud Int, Sab o Car. Gnomo de las rocas: prestidigitación y reparar; con 10 minutos creas un dispositivo Diminuto (CA 5, 1 PG) que reproduce un efecto de prestidigitación al activarlo con una acción adicional; hasta tres a la vez, duran 8 horas. Gnomo de los bosques: ilusión menor y siempre preparado hablar con los animales, gratis tantas veces como tu competencia por descanso largo."],["Visión en la oscuridad","18 m."]],"Goliat":[["Tipo y tamaño","Humanoide; Mediano; velocidad 10,5 m."],["Constitución poderosa","Ventaja en pruebas para escapar de agarrado; cuentas un tamaño más para la carga."],["Forma grande","Desde nivel 5, acción adicional: tamaño Grande 10 minutos, ventaja en pruebas de Fuerza y +3 m de velocidad. Una vez por descanso largo."],["Linaje gigante","Usos: competencia por descanso largo. Fuego: +1d10 de fuego al acertar y dañar. Colinas: al acertar y dañar a una criatura Grande o menor, la derribas. Nubes: acción adicional, te teletransportas 9 m. Escarcha: +1d6 de frío y −3 m de velocidad al objetivo hasta tu siguiente turno. Piedra: reacción al recibir daño, lo reduces 1d12 + mod. Con. Tormentas: reacción cuando una criatura a 18 m te daña, sufre 1d8 de trueno."]],"Humano":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Diestro","Competencia en una habilidad."],["Ingenioso","Obtienes inspiración heroica tras cada descanso largo."],["Versátil","Una dote de origen (se recomienda Habilidoso)."]],"Mediano":[["Tipo y tamaño","Humanoide; Pequeño; velocidad 9 m."],["Agilidad de mediano","Atraviesas el espacio de criaturas más grandes (sin detenerte en él)."],["Fortuna","Si sacas un 1 en una prueba con d20, repites y usas el nuevo resultado."],["Sigiloso por naturaleza","Puedes esconderte tras una criatura al menos un tamaño mayor."],["Valiente","Ventaja en tiradas de salvación para evitar o terminar asustado."]],"Orco":[["Tipo y tamaño","Humanoide; Mediano; velocidad 9 m."],["Aguante incansable","Al caer a 0 PG sin morir, te quedas a 1 PG. Una vez por descanso largo."],["Descarga de adrenalina","Correr como acción adicional, ganando PG temporales iguales a tu competencia. Usos: competencia por descanso corto o largo."],["Visión en la oscuridad","36 m."]],"Tiefling":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Legado infernal","Beneficio de nivel 1 y conjuros a niveles 3 y 5 (siempre preparados; uno gratis por descanso largo, o con espacios; aptitud Int, Sab o Car). Abisal: resistencia al veneno y rociada venenosa; rayo nauseabundo; inmovilizar persona. Ctónico: resistencia necrótica y toque helado; falsa vida; rayo debilitador. Infernal: resistencia al fuego y descarga de fuego; reprensión infernal; oscuridad."],["Presencia sobrenatural","Conoces taumaturgia, con la aptitud de tu Legado infernal."],["Visión en la oscuridad","18 m."]],"Cambiante":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Instintos bestiales","Competencia en Acrobacias, Atletismo, Intimidación o Supervivencia."],["Visión en la oscuridad","18 m."],["Cambio","Acción adicional: forma bestial 1 minuto (terminas con otra acción adicional) y ganas 2 × competencia PG temporales. Usos: competencia por descanso largo. Opción elegida al crear el personaje — Piel de bestia: +1d6 PG temporales y +1 CA. Colmillo largo: al cambiar y como acción adicional mientras dure, ataque sin armas con mordisco de 1d6 + mod. Fue perforante. Paso veloz: +3 m de velocidad y, como reacción cuando una criatura termina su turno a 1,5 m, te mueves 3 m sin provocar. Cazador salvaje: ventaja en pruebas de Sabiduría y nadie a 9 m tiene ventaja al atacarte (salvo que estés incapacitado)."]],"Forjado":[["Tipo y tamaño","Autómata; Mediano o Pequeño; velocidad 9 m."],["Resiliencia de constructo","Resistencia al veneno y ventaja contra envenenado."],["Protección integrada","+1 CA; mientras vivas no te pueden quitar la armadura contra tu voluntad."],["Descanso de centinela","No duermes ni la magia te duerme; descanso largo en 6 horas inmóvil y consciente."],["Diseño especializado","Competencia en una habilidad y con una herramienta."],["Incansable","No sufres cansancio por deshidratación, desnutrición ni asfixia."]],"Kalashtar":[["Tipo y tamaño","Aberración; Mediano; velocidad 9 m."],["Mente dual","Ventaja en tiradas de salvación de Sabiduría y Carisma."],["Disciplina mental","Resistencia al daño psíquico."],["Vínculo mental","Telepatía a 3 m × tu nivel; con una acción de magia permites a la criatura responderte telepáticamente 1 hora."],["Separado de los sueños","No puedes ser objetivo de ensueño. Tras cada descanso largo ganas competencia en una habilidad hasta el siguiente."]],"Khoravar":[["Tipo y tamaño","Humanoide; Mediano o Pequeño; velocidad 9 m."],["Visión en la oscuridad","18 m."],["Ascendencia feérica","Ventaja en tiradas de salvación para evitar o terminar hechizado."],["Don feérico","Conoces amistad (cambiable tras un descanso largo por otro truco de clérigo, druida o mago); aptitud Int, Sab o Car."],["Resiliencia al letargo","Si fallas una salvación contra inconsciente, la superas; recuperas el uso tras 1d4 descansos largos."],["Versatilidad","Competencia en una habilidad o herramienta, cambiable tras cada descanso largo."]],"Replicante":[["Tipo y tamaño","Feérico; Mediano o Pequeño; velocidad 9 m."],["Instintos de replicante","Competencia en dos de: Engaño, Perspicacia, Intimidación, Interpretación o Persuasión."],["Cambiaformas","Con una acción cambias aspecto y voz (color, pelo, sexo, altura, peso, tamaño Mediano/Pequeño, aspecto de otra especie jugable) sin cambiar estadísticas ni equipo; no puedes copiar a alguien que no hayas visto. Mientras dure, ventaja en pruebas de Carisma; vuelves con otra acción."]]}};
const normRasgo = r => r.normalize("NFC").replace(/[✦*]/g,"").replace(/\(.*?\)/g,"").replace(/\s+/g," ").trim().toLowerCase();


const mkHabMap = () => Object.fromEntries(HABS.map(h => [h.id, false]));

const mkChar = () => ({
  nombre: "", jugador: "", especie: "",
  progresion: [{ clase: "", subclase: "", niveles: 1 }],
  trasfondo: "", xp: 0, alineamiento: "", divinidad: "", inspiracion: false,
  trasfondoAplicado: "", asiAplicado: {}, profClases: {},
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
  equipo: "", proficiencias: "", lenguas: "", rasgosEspeciales: "",
  conjAttr: "", cdConjuro: "", bonusAtaqueConjuro: "",
  conjuros: [],
  ranuras: Object.fromEntries([1,2,3,4,5,6,7,8,9].map(n => [n, { max: 0, usadas: 0 }])),
  rasgoPersonalidad: "", ideal: "", vinculo: "", defecto: "",
  edad: "", altura: "", peso: "", ojos: "", cabello: "", piel: "",
  apariencia: "", historia: "",
  dotes: [],
});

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

function TabBasico({ char, u, un, handleTrasfondo, handleAsiTrasfondo, handleProgClase, handleProgHab }) {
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
          <Field label="Puntos de Experiencia">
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
  const caDefecto = calcCADefecto();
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
            { label: "Clase de Armadura", content: (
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
              const bonusAI = tieneAccionIngeniosa(char) ? Math.floor(prof / 2) : 0;
              const iniciativa = mod + bonusAI;
              return (
                <div>
                  <div style={{ fontSize: 30, fontWeight: 700, color: P.gold,
                    textAlign: "center", fontFamily: "Cinzel, serif" }}>
                    {fmtBono(iniciativa)}
                  </div>
                  <div style={{ fontSize: 10, color: P.textDim, textAlign: "center" }}>
                    {bonusAI ? `DES${fmtBono(mod)}+½Prof` : `DES ${fmtBono(mod)}`}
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
              ✦ Origen · sin marca = General · «Estilo:» = Estilo de combate · ★ Don épico (niv. 19+)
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
  const clasesPj = char.progresion.filter(p => p.clase).map(p => p.clase);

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

  // Agrupar por nivel para mostrar
  const porNivel = Array.from({ length: 10 }, (_, n) =>
    char.conjuros.filter(c => c.v === n)
  );

  const setR = (n, k, v) => u("ranuras", {
    ...char.ranuras, [n]: { ...char.ranuras[n], [k]: Math.max(0, v) }
  });

  return (
    <div style={{ display: "grid", gap: 12 }}>

      {/* ── Aptitud de conjuración ── */}
      <Card>
        <SecTitle>Aptitud mágica</SecTitle>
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
                        {c.esc} · {c.t} · {c.alc} · {c.c} · {c.dur}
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
                            {[c.t, c.alc, c.c, c.dur].filter(Boolean).join(" · ")}
                          </div>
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

    const hv = h => {
      const base = md(char[h.attr]);
      const b = char.hab[h.id] ? (char.exp[h.id] ? profV * 2 : profV) : 0;
      return base + b;
    };
    const sv = a => md(char[a]) + (char.salv[a] ? profV : 0);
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
    const todosConj = char.conjuros; // {v, nombre, preparado}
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
    const rasgosTextoLargo = char.progresion.filter(p=>p.clase).map(p => {
      const rasgos = RASGOS_CLASE[p.clase] || {};
      const sub    = p.subclase ? (RASGOS_SUBCLASE[p.subclase] || {}) : {};
      const bloques = [];
      const vistos = new Set();
      for (let n = 1; n <= (p.niveles||0); n++) {
        const rs = [...(rasgos[n]||[]), ...(sub[n]||[])];
        const items = rs.filter(r => r !== "Rasgo de Subclase").map(r => {
          if (r.startsWith("Tabla")) return `<div class="txt-rasgo txt-muted">${esc(r)}</div>`;
          const k = normRasgo(r);
          const desc = (sub[n]||[]).includes(r) ? DESC_RASGOS.sub[p.subclase]?.[k] : DESC_RASGOS.clase[p.clase]?.[k];
          const rep = vistos.has(p.clase+"|"+k);
          vistos.add(p.clase+"|"+k);
          return `<div class="txt-rasgo"><b>${esc(r)}.</b> ${rep ? `<span class="txt-muted">(ver nivel anterior)</span>` : esc(desc || "")}</div>`;
        });
        if (items.length) bloques.push(`<div class="txt-niv">Nivel ${n}</div>${items.join("")}`);
      }
      return `<div class="txt-clase"><div class="txt-tit">${esc(p.clase)}${p.subclase?` — ${esc(p.subclase)}`:""}</div>${bloques.join("")}</div>`;
    }).join("");

    // ── Página 3: rasgos de especie ───────────────────────────────────────────
    const espBase = (char.especie||"").split(" (")[0];
    const especieTxt = (DESC_RASGOS.esp[espBase]||[]).map(([n,t]) => `<div class="txt-rasgo"><b>${esc(n)}.</b> ${esc(t)}</div>`).join("");
    const especieBlk = especieTxt ? `<div class="txt-clase"><div class="txt-tit">${esc(char.especie)}</div>${especieTxt}</div>` : "";

    // ── Página 3: conjuros (textos completos) ─────────────────────────────────
    const conjurosTxt = todosConj.map(c => {
      const d = CONJUROS_DB.find(x => x.nombre === c.nombre);
      if (!d) return `<div class="txt-blk"><div class="txt-tit">${esc(c.nombre)}</div><div class="txt-bod txt-muted">Sin datos en la base de conjuros.</div></div>`;
      const tags = [d.v===0?"Truco":`Niv.${d.v}`, d.esc, d.t, `Alcance: ${d.alc}`, d.dur].filter(Boolean).join(" · ");
      const flags = [(d.dur||"").includes("Conc")?"Concentración":null, d.ritual?"Ritual":null].filter(Boolean).join(", ");
      return `<div class="txt-blk">
        <div class="txt-tit">${esc(d.nombre)}${c.preparado?" ◆":""}</div>
        <div class="txt-tags">${esc(tags)}${flags?` · <em>${esc(flags)}</em>`:""} · Comp.: ${esc(d.c||"—")}</div>
        <div class="txt-bod">${esc(d.d||"—")}</div>
      </div>`;
    }).join("");

    const hayPg3 = dotesTxt || rasgosTextoLargo || conjurosTxt || especieBlk;

    // ── URL base de los assets (funciona en dev y en GitHub Pages) ─────────────
    const baseURL = window.location.href.replace(/\/[^/]*$/, "");

    // ── Helpers de posicionamiento overlay ──────────────────────────────────────
    // "ab" = elemento position:absolute con coords calibradas al container 603×774
    const ab = (txt, l, t, opts={}) => {
      const { w, fs=8, bold=false, color="#111", align="left", lh="1" } = opts;
      const fw = bold ? "bold" : "normal";
      const ta = align === "center" ? "center" : align === "right" ? "right" : "left";
      const wPx = w ? `width:${w}px;` : "";
      return `<div style="position:absolute;left:${l}px;top:${t}px;${wPx}font-size:${fs}px;font-weight:${fw};color:${color};line-height:${lh};text-align:${ta};white-space:nowrap">${txt}</div>`;
    };
    const dot = cond => cond ? "●" : "○";
    const dotE = cond => cond ? "◆" : "○";   // ◆ = maestría
    const habDot = h => { const e=char.exp[h.id]; const c=char.hab[h.id]; return e?"◆":c?"●":"○"; };

    // Filas de habilidades (punto + valor) en el overlay
    // x_dot = posición del símbolo, x_val = alineación derecha del número, y = top
    const habRow = (h, x_dot, x_val, y_top) => {
      const v = hv(h);
      return ab(habDot(h), x_dot, y_top, {fs:7}) +
             ab(fm(v), x_val-14, y_top, {w:14, fs:7.5, align:"right"});
    };
    const salvRow = (attr, x_dot, x_val, y_top) => {
      const c = char.salv[attr];
      return ab(dot(c), x_dot, y_top, {fs:7}) +
             ab(fm(sv(attr)), x_val-14, y_top, {w:14, fs:7.5, align:"right"});
    };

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
    const caEfectiva = char.caPersonalizada ?? (() => {
      const tA = (char.armaduras||[]).some(a=>a.equipada && a.tipo!=="Escudo");
      const tE = (char.armaduras||[]).some(a=>a.equipada && a.tipo==="Escudo");
      const cls = char.progresion.map(p=>p.clase);
      const sub = char.progresion.map(p=>p.subclase);
      if (tA) return 10 + md(char.des);
      if (cls.includes("Monje") && !tE) return 10 + md(char.des) + md(char.sab);
      if (cls.includes("Bárbaro")) return 10 + md(char.des) + md(char.con);
      if (cls.includes("Hechicero") && sub.includes("✦ Hechicería Dracónica")) return 13 + md(char.des);
      return 10 + md(char.des);
    })();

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

    // Conjuros: habilidad de conjuración, DC, bonificador
    const claseMaga  = char.progresion.find(p => ["Mago","Clérigo","Druida","Paladín","Explorador","Pícaro","Hechicero","Brujo","Bardo"].includes(p.clase));
    const attrConj = {Mago:"int",Clérigo:"sab",Druida:"sab",Paladín:"car",Explorador:"sab",Pícaro:"int",Hechicero:"car",Brujo:"car",Bardo:"car"}[claseMaga?.clase] || "int";
    const dcConj   = 8 + profV + md(char[attrConj]);
    const bonConj  = profV + md(char[attrConj]);

    // Muertes
    const mExitos = (char.muerteExito||0);
    const mFallos = (char.muerteFallo||0);

    // Inspiración
    const insStr = char.inspiracion ? "★" : "☆";

    // ── Ataques overlay ──────────────────────────────────────────────────────────
    const atkOverlay = char.ataques.slice(0,10).map(x => vistaAtaque(char, x)).map((a,i) => {
      const y = 180 + i*15;
      return ab(esc(a.nombre||""), 226, y, {fs:7, w:120}) +
             ab(esc(a.bono||""), 350, y, {fs:7, w:52, align:"right"}) +
             ab(esc(a.dano||""), 408, y, {fs:7, w:60}) +
             ab(esc((a.tipo||"")+(a.maestria?` · ${a.maestria}`:"")), 470, y, {fs:6.5, w:128});
    }).join("");

    // Rasgos de clase (multilínea dentro del área)
    const rasgosClaseOverlay = (() => {
      let html = ""; let y = 365;
      rasgosClaseLineas.forEach(l => {
        if (y > 555) return;
        html += ab("• "+esc(l), 226, y, {fs:6.5, w:375});
        y += 10;
      });
      return html;
    })();

    // Rasgos de especie (texto libre, partido por saltos de línea)
    const especieOverlay = (() => {
      let html = ""; let y = 592;
      const lineas = esc(char.rasgosEspeciales||"").split(/\n/).filter(Boolean);
      lineas.forEach(l => {
        if (y > 770) return;
        html += ab(l, 228, y, {fs:6.5, w:172});
        y += 10;
      });
      return html;
    })();

    // Dotes (multilínea)
    const dotesOverlay = (() => {
      let html = ""; let y = 592;
      char.dotes.forEach(d => {
        if (y > 770) return;
        html += ab("◆ "+(d.nombre||d), 408, y, {fs:7, w:190});
        y += 12;
      });
      return html;
    })();

    // Habilidades col1 (FUE / DES / CON)
    const habsFue  = HABS.filter(h=>h.attr==="fue");
    const habsDes  = HABS.filter(h=>h.attr==="des");
    const habsInt  = HABS.filter(h=>h.attr==="int");
    const habsSab  = HABS.filter(h=>h.attr==="sab");
    const habsCar  = HABS.filter(h=>h.attr==="car");

    // Salvaciones pg2 (espacios de conjuro y conjuros)
    const slotOverlay = [1,2,3,4,5,6,7,8,9].map(n => {
      const r = char.ranuras[n]; if (!r?.max) return "";
      const y = 155 + (n-1)*18;
      const gems = Array.from({length:r.max},(_, i) =>
        `<span style="color:${i<r.usadas?"#111":"#888"}">${i<r.usadas?"◆":"◇"}</span>`).join(" ");
      return ab(`${r.max}`, 310, y, {fs:9, bold:true, w:20, align:"center"}) +
             `<div style="position:absolute;left:340px;top:${y}px;font-size:10px">${gems}</div>` +
             ab(`${r.usadas}`, 540, y, {fs:9, w:28, align:"center"});
    }).join("");

    // Conjuros tabla pg2
    const conjOverlay = (() => {
      let html = ""; let y = 350;
      (char.conjuros||[]).forEach(c => {
        if (y > 740) return;
        const datos = CONJUROS_DB.find(x=>x.nombre===c.nombre)||{};
        const conc = (datos.dur||"").includes("Conc")?"◆":"◇";
        const ritu = datos.ritual?"◆":"◇";
        const mate = (datos.c||"").includes("M")?"◆":"◇";
        html += ab(c.v===0?"T":String(c.v), 10, y, {fs:7, w:16, align:"center"}) +
                ab((c.preparado?"◆ ":"○ ")+esc(c.nombre), 28, y, {fs:7, w:200}) +
                ab(esc(datos.t||""), 230, y, {fs:6.5, w:80}) +
                ab(esc(datos.alc||""), 312, y, {fs:6.5, w:80}) +
                ab(`${conc}C ${ritu}R ${mate}M`, 420, y, {fs:6.5, w:80}) +
                ab(esc(datos.esc||""), 500, y, {fs:6.5, w:100});
        y += 11;
      });
      return html;
    })();

    // Diamantes de salvaciones muerte
    const salvMuerteOverlay = (() => {
      let o = "";
      for (let i=0;i<3;i++) o += ab(i < mExitos ? "◆" : "◇", 562+i*10, 36, {fs:8});
      for (let i=0;i<3;i++) o += ab(i < mFallos ? "◆" : "◇", 562+i*10, 60, {fs:8});
      return o;
    })();

    const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8">
<title>${esc(char.nombre||"Personaje")} — D&amp;D 2024</title>
<style>
  @page { size: 603pt 774pt; margin: 0; }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { background:#fff; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  .sheet-page {
    position: relative;
    width: 603px; height: 774px;
    page-break-after: always;
    overflow: hidden;
  }
  .sheet-page img.bg {
    position:absolute; left:0; top:0; width:603px; height:774px;
  }
  /* página de texto extra (pg3) */
  .txt-page {
    page-break-before: always;
    padding: 15mm 15mm 10mm;
    font-family: 'Book Antiqua', Palatino, Georgia, serif;
    font-size: 8pt; color: #111;
  }
  .txt-h1 { font-size:11pt; font-weight:bold; color:#7b0000;
            border-bottom:1pt solid #7b0000; margin-bottom:3mm; margin-top:5mm; text-transform:uppercase; letter-spacing:.08em; }
  .txt-blk { margin-bottom:3mm; }
  .txt-tit { font-size:9pt; font-weight:bold; color:#333; margin-bottom:1mm; }
  .txt-tags { font-size:7pt; color:#555; margin-bottom:1mm; }
  .txt-bod  { font-size:7.5pt; line-height:1.4; }
  .txt-niv  { font-size:7pt; font-weight:bold; color:#7b0000; margin:.5mm 0; text-transform:uppercase; }
  .txt-rasgo{ font-size:7.5pt; margin-left:3mm; margin-bottom:1mm; line-height:1.35; }
  .txt-clase{ margin-bottom:4mm; }
  .txt-muted{ color:#888; font-style:italic; }
  @media screen {
    body { background:#ccc; }
    .sheet-page { margin:10px auto; box-shadow:0 2px 8px rgba(0,0,0,.4); }
    .txt-page { background:#fff; max-width:603px; margin:10px auto; box-shadow:0 2px 8px rgba(0,0,0,.4); }
  }
</style>
</head><body>

<!-- ═══════════════════ PÁGINA 1 ═══════════════════ -->
<div class="sheet-page">
  <img class="bg" src="${baseURL}/sheet_p1.jpg" alt="">

  <!-- HEADER: nombre, trasfondo, clase/nivel, especie/subclase -->
  ${ab(esc(char.nombre||""), 10, 25, {fs:9, bold:true, w:238})}
  ${ab(esc(char.trasfondo||""), 10, 56, {fs:8, w:128})}
  ${ab(esc(claseResumen), 145, 56, {fs:7.5, w:112})}
  ${ab(String(nT2), 252, 36, {fs:16, bold:true, w:46, align:"center"})}
  ${ab(esc(char.px||"0"), 252, 72, {fs:7.5, w:46, align:"center"})}
  ${ab(esc(char.especie||""), 10, 72, {fs:8, w:128})}
  ${ab(char.progresion.filter(p=>p.subclase).map(p=>p.subclase).join(" / ") || "", 145, 72, {fs:7, w:112})}

  <!-- CA, PG, Dados, Muerte -->
  ${ab(String(caEfectiva), 332, 44, {fs:16, bold:true, w:68, align:"center"})}
  ${ab(String(char.pvTemp||0), 405, 59, {fs:11, bold:true, w:42, align:"center"})}
  ${ab(String(char.pvActuales ?? (char.pvMax||"?")), 405, 76, {fs:11, bold:true, w:42, align:"center"})}
  ${ab(String(char.pvMax||"?"), 452, 76, {fs:11, bold:true, w:42, align:"center"})}
  ${ab(dadosTxt, 500, 55, {fs:7.5, w:52, align:"center"})}
  ${ab(dadosGastadosTxt, 500, 71, {fs:7, w:52, align:"center"})}
  ${salvMuerteOverlay}

  <!-- POST-BANNER: bonif, iniciativa, velocidad, tamaño, perc.pasiva -->
  ${ab(profStr, 28, 124, {fs:16, bold:true, w:48, align:"center"})}
  ${ab(fm(md(char.des)), 218, 124, {fs:16, bold:true, w:58, align:"center"})}
  ${ab(velStr, 296, 124, {fs:11, bold:true, w:58, align:"center"})}
  ${ab(tamStr, 372, 124, {fs:11, bold:true, w:58, align:"center"})}
  ${ab(String(percPas), 462, 124, {fs:14, bold:true, w:60, align:"center"})}

  <!-- FUERZA (col1) -->
  ${ab(fm(md(char.fue)), 35, 211, {fs:18, bold:true, w:46, align:"center"})}
  ${ab(String(char.fue), 55, 237, {fs:9, bold:true, w:28, align:"center"})}
  ${salvRow("fue", 18, 50, 251)}
  ${habsFue.map((h,i) => habRow(h, 18, 50, 263+i*13)).join("")}

  <!-- DESTREZA (col1) -->
  ${ab(fm(md(char.des)), 35, 316, {fs:18, bold:true, w:46, align:"center"})}
  ${ab(String(char.des), 55, 338, {fs:9, bold:true, w:28, align:"center"})}
  ${salvRow("des", 18, 50, 353)}
  ${habsDes.map((h,i) => habRow(h, 18, 50, 365+i*13)).join("")}

  <!-- CONSTITUCIÓN (col1) -->
  ${ab(fm(md(char.con)), 35, 475, {fs:18, bold:true, w:46, align:"center"})}
  ${ab(String(char.con), 55, 497, {fs:9, bold:true, w:28, align:"center"})}
  ${salvRow("con", 18, 50, 512)}

  <!-- INSPIRACIÓN -->
  ${ab(char.inspiracion ? "★" : "☆", 42, 556, {fs:14, bold:true, w:30, align:"center"})}

  <!-- INTELIGENCIA (col2) -->
  ${ab(fm(md(char.int)), 135, 150, {fs:18, bold:true, w:48, align:"center"})}
  ${ab(String(char.int), 155, 173, {fs:9, bold:true, w:28, align:"center"})}
  ${salvRow("int", 118, 150, 189)}
  ${habsInt.map((h,i) => habRow(h, 118, 150, 200+i*12)).join("")}

  <!-- SABIDURÍA (col2) -->
  ${ab(fm(md(char.sab)), 135, 318, {fs:18, bold:true, w:48, align:"center"})}
  ${ab(String(char.sab), 155, 338, {fs:9, bold:true, w:28, align:"center"})}
  ${salvRow("sab", 118, 150, 352)}
  ${habsSab.map((h,i) => habRow(h, 118, 150, 363+i*13)).join("")}

  <!-- CARISMA (col2) -->
  ${ab(fm(md(char.car)), 135, 474, {fs:18, bold:true, w:48, align:"center"})}
  ${ab(String(char.car), 155, 496, {fs:9, bold:true, w:28, align:"center"})}
  ${salvRow("car", 118, 150, 510)}
  ${habsCar.map((h,i) => habRow(h, 118, 150, 521+i*12)).join("")}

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

  <!-- Habilidad conjuración / DC / Bonif. ataque -->
  ${ab(esc({int:"Inteligencia",sab:"Sabiduría",car:"Carisma"}[attrConj]||attrConj), 70, 74, {fs:7.5, w:95, align:"center"})}
  ${ab(String(dcConj), 196, 68, {fs:14, bold:true, w:48, align:"center"})}
  ${ab(fm(bonConj), 274, 68, {fs:14, bold:true, w:48, align:"center"})}

  <!-- ESPACIOS DE CONJURO (col izquierda pg2) -->
  ${slotOverlay}

  <!-- CONJUROS (col derecha pg2) -->
  ${conjOverlay}
</div>

<!-- ═══════════════════ PÁGINA 3 (si hay contenido) ═══════════════════ -->
${hayPg3 ? `<div class="txt-page">

${especieBlk ? `<div class="txt-h1">Rasgos de Especie</div>${especieBlk}` : ""}

${rasgosTextoLargo ? `<div class="txt-h1">Rasgos de Clase</div>${rasgosTextoLargo}` : ""}

${dotesTxt ? `<div class="txt-h1" style="margin-top:3mm">Dotes</div>${dotesTxt}` : ""}

${conjurosTxt ? `<div class="txt-h1" style="margin-top:3mm">Conjuros</div>${conjurosTxt}` : ""}
<div class="txt-muted" style="font-size:6pt;margin-top:4mm">Textos de clases y subclases ✦ del SRD 5.2.1 (CC BY 4.0, Wizards of the Coast). Resto: resúmenes propios; * = traducción no oficial.</div>
</div>` : ""}

</body></html>`;

    const win = window.open("", "_blank", "width=860,height=1100");
    if (!win) { alert("Permite ventanas emergentes para exportar el PDF."); return; }
    win.document.write(html);
    win.document.close();
    setTimeout(() => { win.focus(); win.print(); }, 600);
  };

  const tabProps = { char, u, un, handleTrasfondo, handleAsiTrasfondo, handleProgClase, handleProgHab };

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
