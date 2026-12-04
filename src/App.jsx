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

// PHB 2024 + suplementos (Tasha's, Fizban's, Monsters of the Multiverse, Spelljammer, SCAG, Eberron...)
const ESPECIES = [
  // ── PHB 2024 ──────────────────────────────────────────
  "Aasimar",
  "Dracónido",
  "Elfo",
  "Enano",
  "Gnomo",
  "Goliat",
  "Mediano",
  "Humano",
  "Orco",
  "Tiefling",
  // ── Subespecies de PHB ────────────────────────────────
  "Dracónido Cromático",
  "Dracónido de Gema",
  "Dracónido Metálico",
  "Elfo del Amanecer (Eladrin)",
  "Elfo de los Bosques",
  "Elfo del Mar",
  "Elfo de las Sombras (Shadar-kai)",
  "Elfo Drow",
  "Elfo Astral",
  "Enano de las Colinas",
  "Enano de las Montañas",
  "Enano Gris (Duergar)",
  "Gnomo de las Profundidades",
  "Gnomo de las Rocas",
  "Gnomo de los Bosques",
  "Mediano Apacible",
  "Mediano Fornido",
  "Tiefling de Asmodeo",
  "Tiefling de Baalzebul",
  "Tiefling de Dispater",
  "Tiefling de Fierna",
  "Tiefling de Glasya",
  "Tiefling de Levistus",
  "Tiefling de Mammon",
  "Tiefling de Mephistófeles",
  "Tiefling de Zariel",
  // ── Tasha's / MotM ────────────────────────────────────
  "Aarakocra",
  "Bugbear",
  "Cambiante (Changeling)",
  "Centauro",
  "Fauno (Sátiro)",
  "Firbolg",
  "Genasi de Agua",
  "Genasi de Aire",
  "Genasi de Fuego",
  "Genasi de Tierra",
  "Goblin",
  "Goliat (Gigante de las Nubes)",
  "Goliat (Gigante de Escarcha)",
  "Goliat (Gigante de Fuego)",
  "Goliat (Gigante de Piedra)",
  "Goliat (Gigante de las Colinas)",
  "Goliat (Gigante de las Tormentas)",
  "Harengon",
  "Hobgoblin",
  "Kenku",
  "Kobold",
  "Lagartija (Lizardfolk)",
  "Leonino",
  "Loxodón",
  "Minotauro",
  "Simic Híbrido",
  "Tabaxi",
  "Tortle",
  "Tritón",
  "Vedalken",
  "Yuan-ti",
  // ── Eberron ───────────────────────────────────────────
  "Cambiante de Eberron",
  "Kalashtar",
  "Linaje Artificial (Warforged)",
  "Mutante (Shifter)",
  // ── Spelljammer ───────────────────────────────────────
  "Autognomo",
  "Giff",
  "Hadozee",
  "Plasmoide",
  "Thri-kreen",
  // ── Otro ──────────────────────────────────────────────
  "Linaje Personalizado",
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
  "Artificiero",
];

const TRASFONDOS = [
  // ── PHB 2024 ──────────────────────────────────────────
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
  // ── Sword Coast Adventurer's Guide ────────────────────
  "Artesano del Clan",
  "Ciudad Vigilante",
  "Contrabandista",
  "Faccioso de la Ciudad",
  "Heredero",
  "Iniciado de Harpers",
  "Investigador",
  "Mercenario Veterano",
  "Navegante",
  "Orfebre",
  "Pirata",
  "Viajero Lejano",
  // ── Xanathar's Guide to Everything ───────────────────
  "Secuaz del Crimen Organizado",
];
const ALINEAMIENTOS = ["Legal Bueno","Neutral Bueno","Caótico Bueno","Legal Neutral","Neutral Verdadero","Caótico Neutral","Legal Malvado","Neutral Malvado","Caótico Malvado"];
const DADO_CLASE = {
  "Bárbaro": "d12", "Bardo": "d8", "Brujo": "d8", "Clérigo": "d8",
  "Druida": "d8", "Explorador": "d10", "Guerrero": "d10", "Hechicero": "d6",
  "Mago": "d6", "Monje": "d10", "Paladín": "d10", "Pícaro": "d8",
  "Artificiero": "d8",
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
  "Artificiero":{ salv:["con","int"], ops:["arcanos","historia","investigacion","medicina","naturaleza","percepcion","juego_manos"], n:2 },
};
const MAESTRIAS    = ["—","Debilitar","Derribar","Empujar","Hender","Mellar","Molestar","Ralentizar","Rozar"];

// Subclases por clase (PHB 2024 marcadas con ✦, suplementos sin marca)
const SUBCLASES = {
  "Bárbaro": [
    "✦ Senda del Berserker",
    "✦ Senda del Corazón Salvaje",
    "✦ Senda del Árbol del Mundo",
    "✦ Senda del Fanático",
    "Senda del Espíritu Ancestral",
    "Senda del Abolidor de Magia",
    "Senda de la Bestia",
    "Senda de la Tormenta",
    "Senda de la Fuerza Primordial",
  ],
  "Bardo": [
    "✦ Colegio de la Danza",
    "✦ Colegio del Glamour",
    "✦ Colegio del Conocimiento",
    "✦ Colegio del Valor",
    "Colegio de la Creación",
    "Colegio de la Elocuencia",
    "Colegio de las Espadas",
    "Colegio de los Susurros",
  ],
  "Brujo": [
    "✦ Patrón Primigenio",
    "✦ Patrón Celestial",
    "✦ Patrón Feérico",
    "✦ Patrón Infernal",
    "Patrón de la Hoja de la Estrella",
    "Patrón del Genio",
    "Patrón del Hundido",
    "Patrón de la Entidad del Más Allá",
  ],
  "Clérigo": [
    "✦ Dominio de la Vida",
    "✦ Dominio de la Luz",
    "✦ Dominio del Engaño",
    "✦ Dominio de la Guerra",
    "Dominio Arcano",
    "Dominio de la Forja",
    "Dominio de la Tumba",
    "Dominio del Conocimiento",
    "Dominio de la Muerte",
    "Dominio de la Naturaleza",
    "Dominio del Orden",
    "Dominio de la Paz",
    "Dominio de la Tempestad",
    "Dominio del Crepúsculo",
  ],
  "Druida": [
    "✦ Círculo de la Tierra",
    "✦ Círculo de la Luna",
    "✦ Círculo del Mar",
    "✦ Círculo de las Estrellas",
    "Círculo de las Esporas",
    "Círculo del Pastor",
    "Círculo de los Sueños",
    "Círculo del Fuego Salvaje",
  ],
  "Explorador": [
    "✦ Señor de las Bestias",
    "✦ Cazador",
    "✦ Errante Feérico",
    "✦ Acechador en la Penumbra",
    "Conclave del Explorador del Horizonte",
    "Conclave del Navegante Místico",
  ],
  "Guerrero": [
    "✦ Maestro del Combate",
    "✦ Campeón",
    "✦ Caballero Arcano",
    "✦ Guerrero Psiónico",
    "Guerrero Arcano Rúnico",
    "Caballero del Eco",
    "Caballero Púrpura",
    "Samurái",
  ],
  "Hechicero": [
    "✦ Hechicería Dracónica",
    "✦ Hechicería de Magia Salvaje",
    "✦ Hechicería Aberrante",
    "✦ Hechicería Mecánica",
    "Magia de Tormenta",
    "Alma del Crepúsculo",
    "Corazón de Fuego",
    "Magia Divina",
  ],
  "Mago": [
    "✦ Abjurador",
    "✦ Adivino",
    "Escuela de Conjuración",
    "Escuela de Encantamiento",
    "✦ Evocador",
    "✦ Ilusionista",
    "Escuela de Nigromancia",
    "Escuela de Transmutación",
    "Tradición de la Hoja de Guerra",
    "Tradición del Orden de los Escribas",
    "Cronurgia",
    "Graviturgia",
  ],
  "Monje": [
    "✦ Guerrero de la Mano Abierta",
    "✦ Guerrero de la Sombra",
    "✦ Guerrero de los Elementos",
    "✦ Guerrero de la Misericordia",
    "Tradición del Alma Kensai",
    "Tradición del Alma Ebria",
    "Tradición del Sol",
    "Tradición del Puño Largo",
  ],
  "Paladín": [
    "✦ Juramento de Entrega",
    "✦ Juramento de los Antiguos",
    "✦ Juramento de Venganza",
    "✦ Juramento de Gloria",
    "Juramento del Conquistador",
    "Juramento de la Corona",
    "Juramento de Redención",
    "Juramento de los Centinelas",
    "Ruptura de Juramento",
  ],
  "Pícaro": [
    "✦ Embaucador Arcano",
    "✦ Asesino",
    "✦ Ladrón",
    "✦ Rebanaalmas",
    "Explorador Inquisidor",
    "Fantasma",
    "Maestro de los Cuchillos",
    "Mensajero",
  ],
  "Artificiero": [
    "Alquimista",
    "Artillero",
    "Armero",
    "Herrero de Batalla",
  ],
};

// Dotes PHB 2024 (✦ = Origen | ★ = Don Épico | sin marca = General)
const DOTES_PHB = [
  // ── Origen (nivel 1) ───────────────────────────────────
  "✦ Alerta",
  "✦ Fabricante",
  "✦ Afortunado",
  "✦ Atacante Salvaje",
  "✦ Habilidoso",
  "✦ Iniciado en la Magia (Clérigo)",
  "✦ Iniciado en la Magia (Druida)",
  "✦ Iniciado en la Magia (Mago)",
  "✦ Músico",
  "✦ Matón de Taberna",
  "✦ Duro",
  "✦ Sanador",
  // ── Generales (nivel 4+) ───────────────────────────────
  "Actor",
  "Versado en un Elemento",
  "Triturador",
  "Atleta",
  "Atacante a la Carga",
  "Centinela",
  "Combatiente Montado",
  "Rebanador",
  "Duelista Defensivo",
  "Durable",
  "Experto en Ballestas",
  "Experto en Habilidades",
  "Exploradora de Mazmorras",
  "Golpeador",
  "Maestro en Armas Pesadas",
  "Lanzador en Combate",
  "Lanzador Ritual",
  "Líder Inspirador",
  "Combatiente con Dos Armas",
  "Maestro en Armaduras Pesadas",
  "Maestro en Armas de Asta",
  "Maestro en Escudos",
  "Mejora de Característica",
  "Acechador",
  "Observador",
  "Perforador",
  "Resiliente",
  "Lanzador Preciso",
  "Telequinético",
  "Telepático",
  "Tirador de Primera",
  "Influencia Feérica",
  "Influencia Sombría",
  "Veloz",
  // ── Estilos de Combate (dotes en 2024) ────────────────
  "Estilo: Tiro con Arco",
  "Estilo: Lucha a Ciegas",
  "Estilo: Defensa",
  "Estilo: Duelo",
  "Estilo: Combate con Armas a Dos Manos",
  "Estilo: Intercepción",
  "Estilo: Protección",
  "Estilo: Combate con Armas Arrojadizas",
  "Estilo: Combate con Dos Armas",
  "Estilo: Combate sin Armas",
  // ── Dones Épicos (nivel 19+) ──────────────────────────
  "★ Don de la Pericia en Combate",
  "★ Don del Viaje Dimensional",
  "★ Don de la Resistencia a Energías",
  "★ Don del Destino",
  "★ Don de la Fortaleza",
  "★ Don del Ataque Imparable",
  "★ Don de la Recuperación",
  "★ Don de la Habilidad",
  "★ Don de la Velocidad",
  "★ Don del Recuerdo de Conjuros",
  "★ Don del Espíritu de la Noche",
  "★ Don de la Visión Verdadera",
];

// Descripciones mecánicas y ASI de las dotes PHB 2024
const DATOS_DOTE = {
  "✦ Alerta":              { desc: "Iniciativa +5. No puedes ser sorprendido mientras estés consciente. Criaturas invisibles no obtienen ventaja al atacarte.", asi: null },
  "✦ Fabricante":            { desc: "Competencia con un tipo de herramientas de artesano (elige). Puedes crearlas o repararlas en la mitad de tiempo. +2 a INT, SAB o CAR.", asi: { elige: 1 } },
  "✦ Afortunado":          { desc: "3 puntos de Suerte por descanso largo. Gasta 1 para tirar 1d20 adicional en cualquier tirada que te afecte y quedarte con el resultado que prefieras.", asi: null },
  "✦ Atacante Salvaje":    { desc: "Una vez por turno, cuando impactas con un ataque de arma, puedes tirar el dado de daño del arma una vez más y escoger el resultado mayor o menor.", asi: null },
  "✦ Habilidoso":          { desc: "Gana competencia en 3 habilidades o herramientas de tu elección.", asi: null },
  "✦ Iniciado en la Magia (Clérigo)": { desc: "Aprende 2 trucos y 1 conjuro de nivel 1 de Clérigo. Lanzas ese conjuro una vez sin ranura por descanso largo. Usa SAB como atributo. +2 a INT, SAB o CAR.", asi: { elige: 1 } },
  "✦ Iniciado en la Magia (Druida)":  { desc: "Aprende 2 trucos y 1 conjuro de nivel 1 de Druida. Lanzas ese conjuro una vez sin ranura por descanso largo. Usa SAB como atributo. +2 a INT, SAB o CAR.", asi: { elige: 1 } },
  "✦ Iniciado en la Magia (Mago)":    { desc: "Aprende 2 trucos y 1 conjuro de nivel 1 de Mago. Lanzas ese conjuro una vez sin ranura por descanso largo. Usa INT como atributo. +2 a INT, SAB o CAR.", asi: { elige: 1 } },
  "✦ Músico":              { desc: "Competencia con un instrumento musical. Puedes inspirar a aliados: toca el instrumento y otorgas 1d6 a un aliado que te oiga (máx. = bon. comp.). +2 a FUE, DES o CAR.", asi: { elige: 1 } },
  "✦ Matón de Taberna": { desc: "Competencia con armas improvisadas. +1d4 a daño con armas improvisadas. Cuando golpeas con arma improvisada puedes dar el estado Aferrado (GR Fue vs. tu ataque).", asi: null },
  "✦ Duro":             { desc: "+1 a CON. Cuando usas Dados de Golpe para recuperar PG, el mínimo de recuperación es igual a 2 × tu bon. de CON (mínimo 2 PG por dado).", asi: { con: 1 } },
  "✦ Sanador":             { desc: "Competencia con kits de curación. Puedes estabilizar a alguien como acción bonus. Con un Kit de Curación, recupera PG = 1d6 + 4 + nivel del objetivo (una vez por personaje por descanso corto).", asi: null },
  // Generales
  "Actor":                 { desc: "+1 a CAR. Ventaja en Engaño/Actuación al hacerte pasar por otra criatura. Puedes imitar la voz de alguien que hayas oído al menos 1 min.", asi: { car: 1 } },
  "Versado en un Elemento":      { desc: "Elige elemento (ácido, frío, fuego, rayo o trueno). Tus conjuros de ese tipo ignoran resistencia. Una vez por descanso largo, mínimo 1 de daño de ese tipo por dado tirado.", asi: null },
  "Triturador":            { desc: "+1 a FUE o CON. Cuando causes daño contundente, mueves al objetivo 1,5 m. Crítico: el objetivo queda Derribado.", asi: { elige: 1, opciones: ["fue","con"] } },
  "Atleta":                { desc: "+1 a FUE o CON. Levantarte solo cuesta 1,5 m de mov. (en vez de mitad). Subir a velocidad normal. Al saltar de pie, distancia +1,5 m.", asi: { elige: 1, opciones: ["fue","con"] } },
  "Atacante a la Carga":              { desc: "+1 a FUE o CON. Puedes cargar: mueve hasta velocidad en línea recta y ataca; el objetivo retrocede 3 m (salvación CON CD 8 + bon. comp. + mod. FUE o queda Derribado).", asi: { elige: 1, opciones: ["fue","con"] } },
  "Centinela":             { desc: "Cuando golpeas a criatura en AO, velocidad = 0 hasta fin de su turno. Puedes usar AO aunque la criatura use Desengancharse. AO también a criaturas que ataquen a aliados adyacentes.", asi: null },
  "Combatiente Montado":   { desc: "+1 a FUE, DES o SAB. Ventaja vs. criaturas sin montura más pequeñas que tu montura. Redirige ataques a tu montura hacia ti. La montura no hace TDE de DES si falla (1/2 con éxito).", asi: { elige: 1, opciones: ["fue","des","sab"] } },
  "Rebanador":              { desc: "+1 a FUE o DES. Daño cortante: el objetivo pierde 1d6 PG extra al inicio de su siguiente turno (no apilable, aunque sí con Perforador/Golpeador).", asi: { elige: 1, opciones: ["fue","des"] } },
  "Duelista Defensivo":    { desc: "+1 a DES. Reacción: +bon. comp. a CA contra un ataque cuerpo a cuerpo cuando empuñas esa arma.", asi: { des: 1 } },
  "Durable":               { desc: "+1 a CON. Al tirar DG en descanso corto, mínimo = 2× mod. CON (al menos 2). PG máx. al subir nivel.", asi: { con: 1 } },
  "Experto en Ballestas":  { desc: "+1 a DES. Ignora el requisito de carga de las ballestas de mano. Disparar en distancia corta sin desventaja. Ataque adicional con ballesta de mano como bonus si usas Ataque.", asi: { des: 1 } },
  "Experto en Habilidades":{ desc: "+1 a un atributo. Gana competencia en 1 habilidad y experiencia en otra habilidad en la que ya tengas competencia.", asi: { elige: 1 } },
  "Exploradora de Mazmorras":{ desc: "+1 a INT o SAB. Alerta a trampas y puertas secretas. Al buscar trampas, ventaja en Percepción/Investigación. Ventaja en JS de DES vs. efectos que percibes.", asi: { elige: 1, opciones: ["int","sab"] } },
  "Golpeador":             { desc: "+1 a FUE o CON. Con daño contundente, mueves al objetivo 1,5 m. Crítico: el objetivo queda Aturdido hasta inicio de tu siguiente turno.", asi: { elige: 1, opciones: ["fue","con"] } },
  "Maestro en Armas Pesadas": { desc: "+1 a FUE. Armas marciales de CA a CA: −5 al ataque, +10 al daño. Cuando reduces a 0 PG o crítico con arma marcial, bonus de ataque ese turno.", asi: { fue: 1 } },
  "Lanzador en Combate":  { desc: "+1 a INT, SAB o CAR. Puedes lanzar un truco como acción bonus cuando usas la acción de Ataque. Mantienes concentración con ventaja en con.", asi: { elige: 1 } },
  "Lanzador Ritual":       { desc: "Aprende 2 conjuros de ritual de cualquier clase. Puedes lanzarlos como ritual. Usa INT o SAB como atributo de lanzamiento.", asi: null },
  "Líder Inspirador":            { desc: "+1 a SAB o CAR. Cuando uses Inspiración Bárdica o similar, da 1d4 a dos aliados en vez de 1d6 a uno.", asi: { elige: 1, opciones: ["sab","car"] } },
  "Combatiente con Dos Armas":{ desc: "+1 a DES. Añades el modificador de atributo al daño del arma secundaria. Al atacar con dos armas, puedes usar la acción bonus para otro ataque adicional.", asi: { des: 1 } },
  "Maestro en Armaduras Pesadas":{ desc: "+1 a FUE. Con armadura pesada: reduce daño contundente, cortante y perforante no-mágico en 3.", asi: { fue: 1 } },
  "Maestro en Armas de Asta":{ desc: "AO con armas de asta cuando criatura entra tu alcance. Puedes usar DES en vez de FUE con armas de asta. Bonus: extremo del asta 1d4+mod FUE golpe.", asi: null },
  "Maestro en Escudos":    { desc: "+1 a FUE. Bonus: empujar 1,5 m a objetivo que atacaste. Reacción: +2 CA vs. conjuro que pide TDE de DES. Si fallas TDE de DES a la mitad, no sufres daño con éxito.", asi: { fue: 1 } },
  "Mejora de Característica": { desc: "+2 a un atributo o +1 a dos atributos diferentes (máx. 20).", asi: { elige: 2 } },
  "Acechador":            { desc: "+1 a DES o INT. Moverse a través de espacios sin penalización. Puedes ocultarte aunque estés vigilado si tienes cobertura ligera.", asi: { elige: 1, opciones: ["des","int"] } },
  "Observador":            { desc: "+1 a INT o SAB. Lees labios. +5 a Percepción pasiva e Investigación pasiva.", asi: { elige: 1, opciones: ["int","sab"] } },
  "Perforador":            { desc: "+1 a FUE o DES. Con daño perforante, vuelves a tirar un dado y usas el mayor. Crítico: un dado de daño extra.", asi: { elige: 1, opciones: ["fue","des"] } },
  "Resiliente":            { desc: "+1 a un atributo. Ganas competencia en tiradas de salvación de ese atributo.", asi: { elige: 1 } },
  "Lanzador Preciso":    { desc: "+1 a INT, SAB o CAR. El rango de tus ataques de conjuro se duplica. Ignoras cobertura media y tres cuartos. Cuando falles un ataque de conjuro, puedes volver a tirar 1/descanso largo.", asi: { elige: 1 } },
  "Telequinético":         { desc: "+1 a INT, SAB o CAR. Empuja 1,5 m con la mente (bonus, Str CD=8+prof+mod). Ventaja en Engaño/Intimidación en fuerza psíquica. +5 Percepción pasiva con sentido psíquico.", asi: { elige: 1 } },
  "Telepático":            { desc: "+1 a INT, SAB o CAR. Comunicación telepática 18 m. Leer superficie de pensamientos (acción).", asi: { elige: 1 } },
  "Tirador de Primera":       { desc: "+1 a DES. Sin penalización a distancia larga. Ignoras cobertura media y tres cuartos. −5 ataque, +10 daño con arma de rango.", asi: { des: 1 } },
  "Influencia Feérica": { desc: "+1 a INT, SAB o CAR. 1/descanso largo: lanzar Hechizar persona o Dormir (CD=8+prof+mod) sin ranura.", asi: { elige: 1 } },
  "Influencia Sombría":{ desc: "+1 a INT, SAB o CAR. 1/descanso largo: lanzar Pasos Penumbrosos o Armadura de Agathys (CD=8+prof+mod) sin ranura.", asi: { elige: 1 } },
  "Veloz":             { desc: "+1 a DES. +3 m de velocidad. Correr como acción adicional. Esquivar como acción adicional cuando usas Correr.", asi: { des: 1 } },
  // Estilos de Combate
  "Estilo: Tiro con Arco":      { desc: "+2 a las tiradas de ataque con armas a distancia.", asi: null },
  "Estilo: Lucha a Ciegas":{ desc: "Visión ciega 3 m. Puedes ver a criaturas invisibles en ese radio.", asi: null },
  "Estilo: Defensa":       { desc: "+1 a CA mientras llevas armadura.", asi: null },
  "Estilo: Duelo":         { desc: "+2 a tiradas de daño cuando empuñas un arma de cuerpo a cuerpo en una mano y ningún otro arma.", asi: null },
  "Estilo: Combate con Armas a Dos Manos":{ desc: "Al tirar 1 o 2 en dado de daño con arma versátil o a dos manos, vuelve a tirar (usa el nuevo resultado).", asi: null },
  "Estilo: Intercepción":  { desc: "Reacción: reduce 1d10 + bon. comp. el daño a criatura adyacente (no a ti mismo) atacada por otra criatura.", asi: null },
  "Estilo: Protección":    { desc: "Reacción: si llevas escudo, impones desventaja al ataque de un enemigo que veas contra aliado adyacente.", asi: null },
  "Estilo: Combate con Armas Arrojadizas":{ desc: "Sacar arma arrojadiza como parte del ataque. +2 a tiradas de daño con armas arrojadizas.", asi: null },
  "Estilo: Combate con Dos Armas":{ desc: "Añades el modificador de atributo al daño del arma secundaria con el combate con dos armas.", asi: null },
  "Estilo: Combate sin Armas":{ desc: "Tus golpes sin armas causan 1d6 + mod FUE (1d8 si las dos manos están libres). Al inicio de tu turno puedes infligir 1d4 a un objetivo al que estés aferrando.", asi: null },
  // Dones Épicos
  "★ Don de la Pericia en Combate":{ desc: "+1 a FUE. No puedes ser Asustado. +1d6 de daño de arma por turno.", asi: { fue: 1 } },
  "★ Don del Viaje Dimensional":{ desc: "+1 a INT, SAB o CAR. Teletransportarte hasta 9 m como acción bonus (CD=20 o fracasas). Llevar un aliado voluntario del mismo tamaño o menor.", asi: { elige: 1 } },
  "★ Don de la Resistencia a Energías":{ desc: "+1 a INT, SAB o CAR. Resistencia a un tipo de daño de energía elegido. Cambia el tipo con descanso largo.", asi: { elige: 1 } },
  "★ Don del Destino":        { desc: "+1 a INT, SAB o CAR. Reacción: fuerza a una criatura que veas a repetir una tirada 1/descanso largo.", asi: { elige: 1 } },
  "★ Don de la Fortaleza":      { desc: "+1 a CON. PG máx aumenta en bon. comp. al subir este nivel. Acumulable.", asi: { con: 1 } },
  "★ Don del Ataque Imparable":{ desc: "+1 a FUE o DES. Tus ataques de arma ignoran la resistencia al tipo de daño.", asi: { elige: 1, opciones: ["fue","des"] } },
  "★ Don de la Recuperación":   { desc: "+1 a CON. 1/descanso largo: curación = bon. comp. × d6 + mod CON como acción bonus.", asi: { con: 1 } },
  "★ Don de la Habilidad":    { desc: "+1 a un atributo. Gana experiencia (doble comp.) en 2 habilidades.", asi: { elige: 1 } },
  "★ Don de la Velocidad":      { desc: "+1 a DES. +9 m de velocidad. Las AO contra ti tienen desventaja.", asi: { des: 1 } },
  "★ Don del Recuerdo de Conjuros":{ desc: "+1 a INT, SAB o CAR. 1/descanso largo: recupera una ranura de conjuro de nivel ≤5.", asi: { elige: 1 } },
  "★ Don del Espíritu de la Noche":{ desc: "+1 a INT, SAB o CAR. Visión en la oscuridad 24 m. Bonus: Invisible hasta inicio de tu siguiente turno (en sombras o oscuridad).", asi: { elige: 1 } },
  "★ Don de la Visión Verdadera":{ desc: "+1 a INT, SAB o CAR. Visión verdadera 6 m (ves formas reales, ilusiones, objetos etéreos, en oscuridad mágica).", asi: { elige: 1 } },
};

// Datos mecánicos de los trasfondos PHB 2024
// ASI: qué atributos suben y cuánto | habilidades: IDs de competencias | dote: nombre de la dote de origen
const DATOS_TRASFONDO = {
  "Acólito":     { asi: { sab: 2, int: 1 }, habilidades: ["perspicacia", "religion"],       herramienta: "Suministros de calígrafo",                  dote: "✦ Iniciado en la Magia (Clérigo)" },
  "Animador":    { asi: { car: 2, des: 1 }, habilidades: ["acrobacia", "actuacion"],        herramienta: "Instrumento musical (elige uno)",           dote: "✦ Músico" },
  "Artesano":    { asi: { int: 2, des: 1 }, habilidades: ["investigacion", "persuasion"],   herramienta: "Herramientas de artesano (elige un tipo)",  dote: "✦ Fabricante" },
  "Campesino":   { asi: { con: 2, sab: 1 }, habilidades: ["naturaleza", "trato_animales"],  herramienta: "Herramientas de carpintero",                dote: "✦ Duro" },
  "Charlatán":   { asi: { car: 2, des: 1 }, habilidades: ["engano", "juego_manos"],         herramienta: "Útiles para falsificar",                    dote: "✦ Habilidoso" },
  "Comerciante": { asi: { car: 2, int: 1 }, habilidades: ["persuasion", "trato_animales"],  herramienta: "Herramientas de navegante",                 dote: "✦ Afortunado" },
  "Criminal":    { asi: { des: 2, int: 1 }, habilidades: ["juego_manos", "sigilo"],         herramienta: "Herramientas de ladrón",                    dote: "✦ Alerta" },
  "Ermitaño":    { asi: { sab: 2, con: 1 }, habilidades: ["medicina", "religion"],          herramienta: "Útiles de herborista",                      dote: "✦ Sanador" },
  "Erudito":     { asi: { int: 2, sab: 1 }, habilidades: ["arcanos", "historia"],           herramienta: "Suministros de calígrafo",                  dote: "✦ Iniciado en la Magia (Mago)" },
  "Escriba":     { asi: { int: 2, sab: 1 }, habilidades: ["investigacion", "percepcion"],   herramienta: "Suministros de calígrafo",                  dote: "✦ Habilidoso" },
  "Guardia":     { asi: { fue: 2, int: 1 }, habilidades: ["atletismo", "percepcion"],       herramienta: "Juego (elige un tipo)",                     dote: "✦ Alerta" },
  "Guía":        { asi: { sab: 2, des: 1 }, habilidades: ["sigilo", "supervivencia"],       herramienta: "Herramientas de cartógrafo",                dote: "✦ Iniciado en la Magia (Druida)" },
  "Marinero":    { asi: { fue: 2, des: 1 }, habilidades: ["acrobacia", "percepcion"],       herramienta: "Herramientas de navegante",                 dote: "✦ Matón de Taberna" },
  "Noble":       { asi: { car: 2, int: 1 }, habilidades: ["historia", "persuasion"],        herramienta: "Juego (elige un tipo)",                     dote: "✦ Habilidoso" },
  "Soldado":     { asi: { fue: 2, con: 1 }, habilidades: ["atletismo", "intimidacion"],     herramienta: "Juego (elige un tipo)",                     dote: "✦ Atacante Salvaje" },
  "Vagabundo":   { asi: { des: 2, sab: 1 }, habilidades: ["perspicacia", "sigilo"],         herramienta: "Herramientas de ladrón",                    dote: "✦ Afortunado" },
};

// Nombres antiguos → terminología oficial PHB 2024 ES (para personajes exportados antes del cambio)
const RENOMBRES = {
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
  "Camino del Espíritu Ancestral": "Senda del Espíritu Ancestral",
  "Camino del Abolidor de Magia": "Senda del Abolidor de Magia",
  "Camino de la Bestia": "Senda de la Bestia",
  "Camino de la Tormenta": "Senda de la Tormenta",
  "Camino de la Fuerza Primordial": "Senda de la Fuerza Primordial",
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
  "✦ Escuela de Conjuración": "Escuela de Conjuración",
  "✦ Escuela de Encantamiento": "Escuela de Encantamiento",
  "✦ Escuela de Nigromancia": "Escuela de Nigromancia",
  "✦ Escuela de Transmutación": "Escuela de Transmutación",
  "✦ Tradición del Puño Abierto": "✦ Guerrero de la Mano Abierta",
  "✦ Tradición de la Sombra": "✦ Guerrero de la Sombra",
  "✦ Tradición de los Cuatro Elementos": "✦ Guerrero de los Elementos",
  "✦ Tradición de la Misericordia": "✦ Guerrero de la Misericordia",
  "✦ Juramento de Devoción": "✦ Juramento de Entrega",
  "✦ Alma Afilada": "✦ Rebanaalmas",
  "Elfo del Bosque": "Elfo de los Bosques",
  "Gnomo Forestal": "Gnomo de los Bosques",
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
};
const renombrar = n => RENOMBRES[n] ?? n;
const migrarPersonaje = d => ({
  ...d,
  especie: renombrar(d.especie),
  trasfondo: renombrar(d.trasfondo),
  trasfondoAplicado: renombrar(d.trasfondoAplicado),
  ...(Array.isArray(d.progresion) && { progresion: d.progresion.map(p => ({ ...p, subclase: renombrar(p.subclase) })) }),
  ...(Array.isArray(d.dotes) && { dotes: d.dotes.map(x => ({ ...x, nombre: renombrar(x.nombre) })) }),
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

// ─── Base de datos de conjuros PHB 2024 ──────────────────────────────────────
// v=nivel, esc=escuela, t=tiempo, alc=alcance, c=componentes, dur=duración,
// cls=clases, d=descripción mecánica breve (referencia rápida; consulta el PHB para reglas completas)

const ESCUELAS = ["Abjuración","Adivinación","Conjuración","Encantamiento","Evocación","Ilusión","Nigromancia","Transmutación"];

const CONJUROS_DB = [
  // ── TRUCOS (0) ────────────────────────────────────────────────────────────
  {nombre:"Descarga sobrenatural",   v:0,esc:"Evocación",    t:"1 acción",      alc:"27 m",          c:"V, S",    dur:"Instantáneo",   cls:["Brujo"],                                                  d:"1d10 fuerza; mejora con invocaciones del patrón."},
  {nombre:"Descarga de fuego",           v:0,esc:"Evocación",    t:"1 acción",      alc:"36 m",          c:"V, S",    dur:"Instantáneo",   cls:["Artificiero","Hechicero","Mago"],                         d:"Ataque de conjuro: 1d10 fuego (2d10 vs objetos inflamables)."},
  {nombre:"Taumaturgia",             v:0,esc:"Transmutación",t:"1 acción",      alc:"9 m",           c:"V",       dur:"Hasta 1 min",   cls:["Clérigo"],                                                d:"Efecto sobrenatural menor (voz, puertas, llamas, etc.)."},
  {nombre:"Guía",             v:0,esc:"Adivinación",  t:"1 acción",      alc:"Toque",         c:"V, S",    dur:"Conc. 1 min",   cls:["Clérigo","Druida"],                                       d:"+1d4 a una tirada de habilidad del objetivo antes del fin del conjuro."},
  {nombre:"Luces danzantes",        v:0,esc:"Ilusión",      t:"1 acción",      alc:"36 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Artificiero","Bardo","Hechicero","Mago"],                  d:"Hasta 4 luces flotantes que puedes mover 18 m por acción."},
  {nombre:"Luz",                     v:0,esc:"Evocación",    t:"1 acción",      alc:"Toque",         c:"V, M",    dur:"1 hora",        cls:["Artificiero","Bardo","Clérigo","Hechicero","Mago"],        d:"Objeto tocado emite luz brillante 6 m y tenue otros 6 m."},
  {nombre:"Ilusión menor",           v:0,esc:"Ilusión",      t:"1 acción",      alc:"9 m",           c:"S, M",    dur:"1 min",         cls:["Bardo","Brujo","Hechicero","Mago"],                       d:"Sonido o imagen ilusoria en cubo de 1,5 m."},
  {nombre:"Mano de mago",            v:0,esc:"Conjuración",  t:"1 acción",      alc:"9 m",           c:"V, S",    dur:"1 min",         cls:["Artificiero","Bardo","Brujo","Hechicero","Mago"],          d:"Mano espectral que manipula objetos, abre puertas, etc."},
  {nombre:"Prestidigitación",        v:0,esc:"Transmutación",t:"1 acción",      alc:"3 m",           c:"V, S",    dur:"Hasta 1 hora",  cls:["Bardo","Brujo","Hechicero","Mago"],                       d:"Efectos mágicos menores: limpiar, enfriar, iluminar, sabor, etc."},
  {nombre:"Tañido por los muertos",      v:0,esc:"Nigromancia",  t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Instantáneo",   cls:["Brujo","Clérigo","Mago"],                                 d:"1d8 necrótico (1d12 si objetivo tiene pocos PG). No afecta a no-muertos."},
  {nombre:"Burla dañina",            v:0,esc:"Encantamiento",t:"1 acción",      alc:"18 m",          c:"V",       dur:"Instantáneo",   cls:["Bardo"],                                                  d:"1d4 psíquico; desventaja en sig. ataque (sal. SAB niega el daño)."},
  {nombre:"Rociada venenosa",        v:0,esc:"Conjuración",  t:"1 acción",      alc:"3 m",           c:"V, S",    dur:"Instantáneo",   cls:["Artificiero","Bruido","Druida","Hechicero","Mago"],        d:"1d12 veneno (sal. CON niega)."},
  {nombre:"Rayo de escarcha",        v:0,esc:"Evocación",    t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Instantáneo",   cls:["Hechicero","Mago"],                                       d:"Ataque de conjuro: 1d8 frío; velocidad -3 m hasta tu sig. turno."},
  {nombre:"Toque helado",           v:0,esc:"Nigromancia",  t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"1 asalto",      cls:["Brujo","Hechicero","Mago"],                               d:"Ataque de conjuro: 1d8 necrótico; objetivo no recupera PG este asalto."},
  {nombre:"Llama sagrada",           v:0,esc:"Evocación",    t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Instantáneo",   cls:["Clérigo"],                                                d:"1d8 radiante (sal. DES niega; sin bonificación por cobertura)."},
  {nombre:"Látigo de espinas",       v:0,esc:"Transmutación",t:"1 acción",      alc:"9 m",           c:"V, S, M", dur:"Instantáneo",   cls:["Druida"],                                                 d:"Ataque de conjuro: 1d6 perforante; acerca objetivo 3 m si impacta."},
  {nombre:"Saber druídico",         v:0,esc:"Transmutación",t:"1 acción",      alc:"9 m",           c:"V, S",    dur:"Instantáneo",   cls:["Druida"],                                                 d:"Efectos menores de la naturaleza: luz, florecer plantas, puertas, etc."},
  {nombre:"Palabra de resplandor",     v:0,esc:"Evocación",    t:"1 acción",      alc:"1,5 m",         c:"V",       dur:"Instantáneo",   cls:["Clérigo"],                                                d:"1d6 radiante a cada enemigo adyacente (sal. CON niega)."},
  {nombre:"Shillelagh",                 v:0,esc:"Transmutación",t:"Ac. adicional", alc:"Toque",         c:"V, S, M", dur:"Conc. 1 min",   cls:["Druida"],                                                 d:"Bastón mágico: usa SAB para atacar y causa 1d8 contundente."},
  {nombre:"Piedad con los moribundos",v:0,esc:"Abjuración", t:"1 acción",      alc:"Toque",         c:"V, S",    dur:"Instantáneo",   cls:["Clérigo","Druida"],                                       d:"Estabiliza una criatura con 0 PG."},
  {nombre:"Salpicadura ácida",       v:0,esc:"Conjuración",  t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Instantáneo",   cls:["Hechicero","Mago"],                                       d:"1d6 ácido a 1–2 criaturas adyacentes (sal. DES niega a cada una)."},
  {nombre:"Tronar",                  v:0,esc:"Evocación",    t:"1 acción",      alc:"Personal (5 m)",c:"S",       dur:"Instantáneo",   cls:["Bardo","Druida","Hechicero","Mago","Brujo"],               d:"2d6 trueno a criaturas adyacentes (sal. CON mitad)."},
  {nombre:"Hoja retumbante",         v:0,esc:"Evocación",    t:"1 acción",      alc:"Personal",      c:"V, S, M", dur:"1 asalto",      cls:["Artificiero","Bardo","Hechicero","Mago"],                  d:"Ataque de arma c/c +1d8 trueno; objetivo envuelto en tormenta si se mueve."},
  {nombre:"Hoja llameante verde",    v:0,esc:"Evocación",    t:"1 acción",      alc:"Personal",      c:"V, S, M", dur:"Instantáneo",   cls:["Artificiero","Bardo","Hechicero","Mago"],                  d:"Ataque de arma c/c +1d8 fuego; salpica al objetivo más cercano."},
  {nombre:"Impacto certero",           v:0,esc:"Adivinación",  t:"1 acción",      alc:"Personal",      c:"S",       dur:"Conc. 1 asalto",cls:["Bardo","Brujo","Hechicero","Mago"],                       d:"Tu siguiente ataque tiene ventaja."},
  {nombre:"Reparar",              v:0,esc:"Transmutación",t:"1 min",         alc:"Toque",         c:"V, S, M", dur:"Instantáneo",   cls:["Artificiero","Bardo","Clérigo","Druida","Mago"],           d:"Repara un objeto roto (máximo 30 cm de rotura)."},
  {nombre:"Mensaje",                 v:0,esc:"Transmutación",t:"1 acción",      alc:"36 m",          c:"V, S, M", dur:"1 asalto",      cls:["Bardo","Hechicero","Mago"],                               d:"Susurras mensaje a un objetivo; puede responderte en susurros."},
  {nombre:"Mordedura helada",        v:0,esc:"Conjuración",  t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Instantáneo",   cls:["Druida","Hechicero","Mago"],                              d:"1d6 frío (sal. CON niega); objetivo sin reacciones hasta su sig. turno."},
  // ── NIVEL 1 ───────────────────────────────────────────────────────────────
  {nombre:"Curar heridas",           v:1,esc:"Evocación",    t:"1 acción",      alc:"Toque",         c:"V, S",    dur:"Instantáneo",   cls:["Bardo","Clérigo","Druida","Explorador","Paladín"],        d:"1d8 + mod. conjuración PG recuperados."},
  {nombre:"Escudo",                  v:1,esc:"Abjuración",   t:"1 reacción",    alc:"Personal",      c:"V, S",    dur:"1 asalto",      cls:["Artificiero","Hechicero","Mago"],                         d:"+5 CA hasta inicio de tu sig. turno; inmune a Proyectil mágico."},
  {nombre:"Proyectil mágico",        v:1,esc:"Evocación",    t:"1 acción",      alc:"45 m",          c:"V, S",    dur:"Instantáneo",   cls:["Hechicero","Mago"],                                       d:"3 dardos de 1d4+1 fuerza, impacto automático."},
  {nombre:"Dormir",                   v:1,esc:"Encantamiento",t:"1 acción",      alc:"27 m",          c:"V, S, M", dur:"1 min",         cls:["Bardo","Hechicero","Mago"],                               d:"Duerme criaturas con ≤5d8 PG combinados (los de menor PG primero)."},
  {nombre:"Armadura de mago",        v:1,esc:"Abjuración",   t:"1 acción",      alc:"Toque",         c:"V, S, M", dur:"8 horas",       cls:["Hechicero","Mago"],                                       d:"CA base 13 + mod. DES si objetivo sin armadura."},
  {nombre:"Entender idiomas",  v:1,esc:"Adivinación",  t:"1 acción",      alc:"Personal",      c:"V, S, M", dur:"1 hora",        cls:["Bardo","Brujo","Hechicero","Mago"],                       d:"Entiendes cualquier idioma hablado o escrito que percibas."},
  {nombre:"Detectar magia",          v:1,esc:"Adivinación",  t:"1 acción",      alc:"Personal",      c:"V, S",    dur:"Conc. 10 min",  cls:["Bardo","Clérigo","Druida","Explorador","Hechicero","Mago","Paladín"],d:"Sientes la magia en 9 m y percibes su escuela."},
  {nombre:"Imagen silenciosa",       v:1,esc:"Ilusión",      t:"1 acción",      alc:"18 m",          c:"V, S, M", dur:"Conc. 10 min",  cls:["Bardo","Hechicero","Mago"],                               d:"Imagen ilusoria de hasta 4,5×4,5 m (sin sonido)."},
  {nombre:"Hechizar persona",        v:1,esc:"Encantamiento",t:"1 acción",      alc:"9 m",           c:"V, S",    dur:"1 hora",        cls:["Bardo","Brujo","Clérigo","Druida","Hechicero","Mago"],     d:"Objetivo humanoide te considera amigo (sal. SAB niega)."},
  {nombre:"Palabra de curación",     v:1,esc:"Evocación",    t:"Ac. adicional", alc:"18 m",          c:"V",       dur:"Instantáneo",   cls:["Bardo","Clérigo","Druida"],                               d:"1d4 + mod. conjuración PG recuperados."},
  {nombre:"Bendición",                v:1,esc:"Encantamiento",t:"1 acción",      alc:"9 m",           c:"V, S, M", dur:"Conc. 1 min",   cls:["Clérigo","Paladín"],                                      d:"Hasta 3 criaturas: +1d4 a tiradas de ataque y salvación."},
  {nombre:"Perdición",                v:1,esc:"Encantamiento",t:"1 acción",      alc:"9 m",           c:"V, S, M", dur:"Conc. 1 hora",  cls:["Brujo","Clérigo"],                                        d:"Hasta 3 criaturas: -1d4 a tiradas de ataque y salvación."},
  {nombre:"Ola atronadora",           v:1,esc:"Evocación",    t:"1 acción",      alc:"Personal (3 m)",c:"V, S",    dur:"Instantáneo",   cls:["Bardo","Clérigo","Druida","Hechicero","Mago"],             d:"2d8 trueno a criaturas en 3 m y empuja 3 m (sal. CON mitad, no empuja)."},
  {nombre:"Maleficio",     v:1,esc:"Encantamiento",t:"Ac. adicional", alc:"27 m",          c:"V, S",    dur:"Conc. 1 min",   cls:["Brujo"],                                                  d:"Objetivo con desventaja en salvaciones de una característica elegida."},
  {nombre:"Marca del cazador",       v:1,esc:"Adivinación",  t:"Ac. adicional", alc:"27 m",          c:"V",       dur:"Conc. 1 hora",  cls:["Explorador"],                                             d:"+1d6 daño al objetivo marcado en tu primer ataque de cada turno."},
  {nombre:"Identificar",             v:1,esc:"Adivinación",  t:"1 min",         alc:"Toque",         c:"V, S, M", dur:"Instantáneo",   cls:["Artificiero","Bardo","Mago"],                             d:"Conoces propiedades mágicas de un objeto y conjuros activos en él."},
  {nombre:"Caída de pluma",          v:1,esc:"Transmutación",t:"1 reacción",    alc:"18 m",          c:"V, M",    dur:"1 min",         cls:["Bardo","Hechicero","Mago"],                               d:"Hasta 5 criaturas descienden a 18 m/asalto y aterrizan sin daño."},
  {nombre:"Detectar el bien y el mal",     v:1,esc:"Adivinación",  t:"1 acción",      alc:"Personal",      c:"V, S",    dur:"Conc. 10 min",  cls:["Clérigo","Paladín"],                                      d:"Percibes aberraciones, celestiales, fiends y no-muertos en 9 m."},
  {nombre:"Arma mágica",             v:1,esc:"Transmutación",t:"Ac. adicional", alc:"Toque",         c:"V, S",    dur:"Conc. 1 hora",  cls:["Artificiero","Mago","Paladín"],                           d:"Arma mundana se convierte en +1 mágica."},
  {nombre:"Zancada prodigiosa",           v:1,esc:"Transmutación",t:"1 acción",      alc:"Toque",         c:"V, S",    dur:"1 hora",        cls:["Bardo","Druida","Explorador","Hechicero","Mago"],          d:"Velocidad del objetivo +3 m."},
  {nombre:"Gracia feérica",          v:1,esc:"Transmutación",t:"1 acción",      alc:"9 m",           c:"V, S",    dur:"Conc. 1 min",   cls:["Bardo","Druida"],                                         d:"Ventaja en tiradas de DES; no activa trampas de presión ni suelo inestable."},
  {nombre:"Alarma",                  v:1,esc:"Abjuración",   t:"1 min",         alc:"9 m",           c:"V, S, M", dur:"8 horas",       cls:["Artificiero","Explorador","Mago"],                         d:"Alerta mental o sonora si una criatura entra en un área de hasta 6×6 m."},
  {nombre:"Esfera de fuego de Melf", v:1,esc:"Conjuración",  t:"1 acción",      alc:"18 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Druida","Hechicero","Mago"],                              d:"Esfera 1,5 m: criaturas que la toquen sufren 2d6 fuego (sal. DES mitad)."},
  // ── NIVEL 2 ───────────────────────────────────────────────────────────────
  {nombre:"Invisibilidad",           v:2,esc:"Ilusión",      t:"1 acción",      alc:"Toque",         c:"V, S, M", dur:"Conc. 1 hora",  cls:["Artificiero","Bardo","Brujo","Hechicero","Mago"],          d:"Objetivo invisible hasta que ataque o lance un conjuro."},
  {nombre:"Sugestión",               v:2,esc:"Encantamiento",t:"1 acción",      alc:"9 m",           c:"V, M",    dur:"Conc. 8 horas", cls:["Bardo","Brujo","Hechicero","Mago"],                       d:"Objetivo sigue una sugestión razonable (sal. SAB niega)."},
  {nombre:"Visión en la oscuridad",  v:2,esc:"Transmutación",t:"1 acción",      alc:"Toque",         c:"V, S, M", dur:"8 horas",       cls:["Druida","Explorador","Hechicero","Mago"],                 d:"Objetivo gana visión en oscuridad hasta 18 m."},
  {nombre:"Arma espiritual",         v:2,esc:"Evocación",    t:"Ac. adicional", alc:"18 m",          c:"V, S",    dur:"1 min",         cls:["Clérigo"],                                                d:"Arma espectral que atacas como acción adicional (1d8 + mod. conj.)."},
  {nombre:"Silencio",                v:2,esc:"Ilusión",      t:"1 acción",      alc:"36 m",          c:"V, S",    dur:"Conc. 10 min",  cls:["Bardo","Clérigo","Explorador"],                           d:"Esfera 6 m sin sonido; bloquea conjuros con componente V."},
  {nombre:"Paso brumoso",            v:2,esc:"Conjuración",  t:"Ac. adicional", alc:"Personal",      c:"V",       dur:"Instantáneo",   cls:["Brujo","Hechicero","Mago"],                               d:"Teletransportación hasta 9 m a un espacio visible."},
  {nombre:"Oscuridad",               v:2,esc:"Evocación",    t:"1 acción",      alc:"18 m",          c:"V, M",    dur:"Conc. 10 min",  cls:["Brujo","Hechicero","Mago"],                               d:"Esfera 4,5 m de oscuridad mágica impenetrable para visión en la oscuridad normal."},
  {nombre:"Detectar pensamientos",   v:2,esc:"Adivinación",  t:"1 acción",      alc:"Personal",      c:"V, S, M", dur:"Conc. 1 min",   cls:["Bardo","Hechicero","Mago"],                               d:"Lees pensamientos superficiales de una criatura (sal. SAB niega)."},
  {nombre:"Imagen múltiple",        v:2,esc:"Ilusión",      t:"1 acción",      alc:"Personal",      c:"V, S",    dur:"1 min",         cls:["Brujo","Hechicero","Mago"],                               d:"3 duplicados ilusorios desvían ataques; tira 1d20 para ver si impactan."},
  {nombre:"Rayo abrasador",          v:2,esc:"Evocación",    t:"1 acción",      alc:"27 m",          c:"V, S",    dur:"Instantáneo",   cls:["Hechicero","Mago"],                                       d:"3 rayos de 2d6 fuego (cada uno es un ataque de conjuro por separado)."},
  {nombre:"Levitar",              v:2,esc:"Transmutación",t:"1 acción",      alc:"18 m",          c:"V, S, M", dur:"Conc. 10 min",  cls:["Artificiero","Hechicero","Mago"],                         d:"Objetivo sube/baja hasta 6 m por turno; no se mueve horizontalmente."},
  {nombre:"Viento cortante",         v:2,esc:"Evocación",    t:"1 acción",      alc:"Personal (18 m)",c:"V, S",   dur:"Instantáneo",   cls:["Druida","Hechicero","Mago"],                              d:"Línea 18×1,5 m: 3d8 frío y velocidad -50% (sal. CON mitad, vel. normal)."},
  {nombre:"Mantener a raya",         v:2,esc:"Encantamiento",t:"1 acción",      alc:"18 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Clérigo","Paladín"],                                      d:"Hasta 3 criaturas quedan paralizadas (sal. SAB niega; repiten cada turno)."},
  {nombre:"Flecha ácida de Melf",   v:2,esc:"Evocación",    t:"1 acción",      alc:"18 m",          c:"V, S, M", dur:"Fin sig. turno",cls:["Hechicero","Mago"],                                       d:"Ataque: 4d4 ácido inmediato + 2d4 ácido al inicio de tu sig. turno."},
  {nombre:"Calmar emociones",        v:2,esc:"Encantamiento",t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Conc. 1 min",   cls:["Bardo","Clérigo"],                                        d:"Suprime hechizo o elimina hostilidad de criaturas en esfera 6 m."},
  {nombre:"Zona de la verdad",          v:2,esc:"Encantamiento",t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"10 min",        cls:["Clérigo","Paladín"],                                      d:"Criaturas en esfera 4,5 m no pueden mentir intencionadamente."},
  {nombre:"Inmovilizar persona",     v:2,esc:"Encantamiento",t:"1 acción",      alc:"18 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Bardo","Clérigo","Druida","Hechicero","Mago"],             d:"Humanoide paralizado (sal. SAB niega; repite al final de cada turno)."},
  // ── NIVEL 3 ───────────────────────────────────────────────────────────────
  {nombre:"Bola de fuego",           v:3,esc:"Evocación",    t:"1 acción",      alc:"45 m",          c:"V, S, M", dur:"Instantáneo",   cls:["Hechicero","Mago"],                                       d:"8d6 fuego en radio de 6 m (sal. DES mitad)."},
  {nombre:"Relámpago",               v:3,esc:"Evocación",    t:"1 acción",      alc:"Personal (27 m)",c:"V, S, M",dur:"Instantáneo",   cls:["Hechicero","Mago"],                                       d:"Línea 27 m: 8d6 rayo (sal. DES mitad)."},
  {nombre:"Contrahechizo",           v:3,esc:"Abjuración",   t:"1 reacción",    alc:"18 m",          c:"S",       dur:"Instantáneo",   cls:["Brujo","Hechicero","Mago"],                               d:"Cancela conjuro de nivel ≤3. Niveles superiores: tirada con mod. conjuración."},
  {nombre:"Disipar magia",           v:3,esc:"Abjuración",   t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Instantáneo",   cls:["Bardo","Brujo","Clérigo","Druida","Hechicero","Mago","Paladín"],d:"Elimina efectos mágicos del objetivo. Vs. niveles superiores: tirada."},
  {nombre:"Volar",                   v:3,esc:"Transmutación",t:"1 acción",      alc:"Toque",         c:"V, S, M", dur:"Conc. 10 min",  cls:["Artificiero","Brujo","Hechicero","Mago"],                  d:"Objetivo gana velocidad de vuelo de 18 m."},
  {nombre:"Imagen mayor",            v:3,esc:"Ilusión",      t:"1 acción",      alc:"27 m",          c:"V, S, M", dur:"Conc. 10 min",  cls:["Bardo","Hechicero","Mago"],                               d:"Ilusión con imagen, sonido, olor y temperatura; cubo de hasta 6 m."},
  {nombre:"Tormenta de aguanieve",       v:3,esc:"Conjuración",  t:"1 acción",      alc:"45 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Druida","Hechicero","Mago"],                              d:"Cilindro 6×3 m: 3d8 frío y terreno difícil (sal. DES mitad)."},
  {nombre:"Círculo mágico",          v:3,esc:"Abjuración",   t:"1 min",         alc:"3 m",           c:"V, S, M", dur:"1 hora",        cls:["Brujo","Clérigo","Mago","Paladín"],                        d:"Círculo de protección 3 m vs. tipo elegido de criaturas."},
  {nombre:"Patrón hipnótico",        v:3,esc:"Ilusión",      t:"1 acción",      alc:"27 m",          c:"S, M",    dur:"Conc. 1 min",   cls:["Bardo","Brujo","Hechicero","Mago"],                       d:"Patrón brillante: criaturas que lo vean quedan hechizadas e incapacitadas (sal. SAB niega)."},
  {nombre:"Revivir",                 v:3,esc:"Nigromancia",  t:"1 hora",        alc:"Toque",         c:"V, S, M", dur:"Instantáneo",   cls:["Bardo","Clérigo","Druida","Paladín"],                     d:"Resucita criatura muerta hace ≤1 minuto con 1 PG."},
  {nombre:"Conjurar animales",       v:3,esc:"Conjuración",  t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Conc. 1 hora",  cls:["Druida","Explorador"],                                    d:"Conjura bestias al servicio: 1 CR2, 2 CR1, 4 CR½ u 8 CR¼."},
  {nombre:"Hablar con los muertos",  v:3,esc:"Nigromancia",  t:"1 acción",      alc:"3 m",           c:"V, S, M", dur:"10 min",        cls:["Bardo","Clérigo"],                                        d:"Un cadáver responde hasta 5 preguntas (solo sabe lo que sabía en vida)."},
  {nombre:"Aura de vitalidad",       v:3,esc:"Evocación",    t:"1 acción",      alc:"Personal",      c:"V",       dur:"Conc. 1 min",   cls:["Clérigo","Druida","Paladín"],                             d:"Como acción adicional, recupera 2d6 PG a una criatura en 9 m."},
  {nombre:"Hablar con las plantas",  v:3,esc:"Transmutación",t:"1 acción",      alc:"Personal",      c:"V, S",    dur:"10 min",        cls:["Bardo","Druida","Explorador"],                            d:"Hablas con las plantas; puedes pedirles que abran paso o te informen."},
  // ── NIVEL 4 ───────────────────────────────────────────────────────────────
  {nombre:"Puerta dimensional",      v:4,esc:"Conjuración",  t:"1 acción",      alc:"150 m",         c:"V",       dur:"Instantáneo",   cls:["Bardo","Brujo","Hechicero","Mago"],                       d:"Te teletransportas a un punto visible o bien conocido en el alcance."},
  {nombre:"Destierro",               v:4,esc:"Abjuración",   t:"1 acción",      alc:"9 m",           c:"V, S, M", dur:"Conc. 1 min",   cls:["Brujo","Clérigo","Hechicero","Mago","Paladín"],           d:"Objetivo enviado a otro plano (sal. CAR niega). Permanente si se mantiene 1 min."},
  {nombre:"Confusión",               v:4,esc:"Encantamiento",t:"1 acción",      alc:"27 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Bardo","Druida","Hechicero","Mago"],                      d:"Criaturas en esfera 3 m actúan de forma errática (sal. SAB niega)."},
  {nombre:"Polimorfar",            v:4,esc:"Transmutación",t:"1 acción",      alc:"18 m",          c:"V, S, M", dur:"Conc. 1 hora",  cls:["Bardo","Druida","Hechicero","Mago"],                      d:"Transforma objetivo en bestia (sal. SAB niega si es hostil)."},
  {nombre:"Tormenta de hielo",       v:4,esc:"Evocación",    t:"1 acción",      alc:"90 m",          c:"V, S, M", dur:"Instantáneo",   cls:["Druida","Hechicero","Mago"],                              d:"Cilindro 6×12 m: 2d8 contundente + 4d6 frío; terreno difícil hasta sig. turno."},
  {nombre:"Muro de fuego",           v:4,esc:"Evocación",    t:"1 acción",      alc:"36 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Druida","Hechicero","Mago"],                              d:"Muro 18 m: 5d8 fuego al cruzarlo o empezar turno junto a él (sal. DES mitad)."},
  {nombre:"Libertad de movimiento", v:4,esc:"Abjuración",   t:"1 acción",      alc:"Toque",         c:"V, S, M", dur:"1 hora",        cls:["Bardo","Clérigo","Druida","Explorador"],                  d:"Objetivo ignora terreno difícil y efectos que reduzcan el movimiento."},
  {nombre:"Aura de vida",            v:4,esc:"Abjuración",   t:"1 acción",      alc:"Personal (9 m)",c:"V",       dur:"Conc. 10 min",  cls:["Paladín"],                                                d:"Criaturas aliadas en 9 m recuperan 1 PG al inicio de su turno si tienen 0 o menos."},
  {nombre:"Inmovilizar monstruo",    v:4,esc:"Encantamiento",t:"1 acción",      alc:"27 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Bardo","Brujo","Hechicero","Mago"],                       d:"Cualquier criatura paralizada (sal. SAB niega; repite cada turno). No humanos."},
  // ── NIVEL 5 ───────────────────────────────────────────────────────────────
  {nombre:"Conjurar elemental",      v:5,esc:"Conjuración",  t:"1 min",         alc:"27 m",          c:"V, S, M", dur:"Conc. 1 hora",  cls:["Druida","Mago"],                                          d:"Conjura elemental de CR 5 o inferior (fuego, agua, tierra o aire)."},
  {nombre:"Desplazamiento entre planos",            v:5,esc:"Conjuración",  t:"1 acción",      alc:"Toque",         c:"V, S, M", dur:"Instantáneo",   cls:["Brujo","Clérigo","Druida","Hechicero","Mago"],             d:"Hasta 8 criaturas voluntarias viajan a otro plano de existencia."},
  {nombre:"Dominar persona",         v:5,esc:"Encantamiento",t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Conc. 1 min",   cls:["Bardo","Hechicero","Mago"],                               d:"Controlas las acciones de un humanoide (sal. SAB niega; repite al recibir daño)."},
  {nombre:"Curar heridas en masa",         v:5,esc:"Evocación",    t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Instantáneo",   cls:["Clérigo","Druida"],                                       d:"Hasta 6 criaturas recuperan 3d8 + mod. conjuración PG cada una."},
  {nombre:"Teletransporte",      v:5,esc:"Conjuración",  t:"1 acción",      alc:"3 m",           c:"V",       dur:"Instantáneo",   cls:["Bardo","Hechicero","Mago"],                               d:"Hasta 8 criaturas al mismo destino conocido en el mismo plano."},
  {nombre:"Romper encantamientos",   v:5,esc:"Abjuración",   t:"1 acción",      alc:"Toque",         c:"V, S",    dur:"Instantáneo",   cls:["Bardo","Clérigo","Druida","Mago","Paladín"],              d:"Termina todos los conjuros que afecten al objetivo."},
  {nombre:"Reencarnación",           v:5,esc:"Transmutación",t:"1 hora",        alc:"Toque",         c:"V, S, M", dur:"Instantáneo",   cls:["Druida"],                                                 d:"Resucita muerto de hace ≤10 días en un cuerpo de especie aleatoria."},
  {nombre:"Resurrección",            v:5,esc:"Nigromancia",  t:"1 hora",        alc:"Toque",         c:"V, S, M", dur:"Instantáneo",   cls:["Bardo","Clérigo","Paladín"],                              d:"Resucita criatura muerta hace ≤10 días con 1 PG, siempre que su alma no esté retenida."},
  {nombre:"Muro de piedra",          v:5,esc:"Evocación",    t:"1 acción",      alc:"36 m",          c:"V, S, M", dur:"Conc. 10 min",  cls:["Druida","Hechicero","Mago"],                              d:"Hasta 10 paneles de 3×3 m de piedra sólida no mágica."},
  // ── NIVEL 6 ───────────────────────────────────────────────────────────────
  {nombre:"Visión veraz",        v:6,esc:"Adivinación",  t:"1 acción",      alc:"Toque",         c:"V, S, M", dur:"1 hora",        cls:["Bardo","Brujo","Clérigo","Hechicero","Mago"],             d:"Objetivo ve 18 m en oscuridad, percibe lo invisible y los planos etéreos."},
  {nombre:"Sugestión en masa",        v:6,esc:"Encantamiento",t:"1 acción",      alc:"18 m",          c:"V, M",    dur:"24 horas",      cls:["Bardo","Brujo","Hechicero","Mago"],                       d:"Hasta 12 criaturas siguen una sugestión razonable (sal. SAB niega)."},
  {nombre:"Desintegrar",             v:6,esc:"Transmutación",t:"1 acción",      alc:"18 m",          c:"V, S, M", dur:"Instantáneo",   cls:["Hechicero","Mago"],                                       d:"10d6+40 fuerza (sal. DES mitad). Si cae a 0 PG queda reducido a polvo."},
  {nombre:"Círculo de muerte",    v:6,esc:"Nigromancia",  t:"1 acción",      alc:"45 m",          c:"V, S, M", dur:"Instantáneo",   cls:["Brujo","Hechicero","Mago"],                               d:"8d6 necrótico a criaturas en esfera 18 m (sal. CON mitad)."},
  {nombre:"Muro de hielo",           v:6,esc:"Evocación",    t:"1 acción",      alc:"27 m",          c:"V, S, M", dur:"Conc. 10 min",  cls:["Hechicero","Mago"],                                       d:"Hasta 10 paneles de 3×3 m de hielo o hemiesfera de 3 m de radio."},
  {nombre:"Relámpago en cadena",    v:6,esc:"Evocación",    t:"1 acción",      alc:"45 m",          c:"V, S, M", dur:"Instantáneo",   cls:["Hechicero","Mago"],                                       d:"10d8 rayo al objetivo; salta hasta 3 criaturas en 9 m (sal. DES mitad cada una)."},
  // ── NIVEL 7 ───────────────────────────────────────────────────────────────
  {nombre:"Dedo de la muerte",       v:7,esc:"Nigromancia",  t:"1 acción",      alc:"18 m",          c:"V, S",    dur:"Instantáneo",   cls:["Brujo","Hechicero","Mago"],                               d:"7d8+30 necrótico (sal. CON mitad). Si muere, se levanta como zombi."},
  {nombre:"Invertir la gravedad",       v:7,esc:"Transmutación",t:"1 acción",      alc:"27 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Druida","Hechicero","Mago"],                              d:"Gravedad invertida en cilindro 30 m; criaturas sin anclaje caen hacia arriba."},
  {nombre:"Proyección astral",       v:7,esc:"Transmutación",t:"1 hora",        alc:"3 m",           c:"V, S, M", dur:"Especial",      cls:["Brujo","Clérigo","Hechicero","Mago"],                     d:"Hasta 8 criaturas viajan al plano astral en forma de proyección."},
  {nombre:"Círculo de teletransportación",v:7,esc:"Conjuración",t:"1 min",    alc:"3 m",           c:"V, M",    dur:"1 asalto",      cls:["Bardo","Clérigo","Hechicero","Mago"],                     d:"Abre portal a un círculo de teletransportación permanente conocido."},
  // ── NIVEL 8 ───────────────────────────────────────────────────────────────
  {nombre:"Palabra de poder: aturdir",v:8,esc:"Encantamiento",t:"1 acción",    alc:"18 m",          c:"V",       dur:"Especial",      cls:["Bardo","Hechicero","Mago"],                               d:"Objetivo con ≤150 PG queda aturdido (sal. CON para terminar al fin de su turno)."},
  {nombre:"Controlar el clima",      v:8,esc:"Transmutación",t:"10 min",        alc:"Personal",      c:"V, S, M", dur:"Conc. 8 horas", cls:["Clérigo","Druida","Mago"],                                d:"Cambias el tiempo meteorológico en un radio de 8 km."},
  {nombre:"Tormenta de fuego",       v:8,esc:"Evocación",    t:"1 acción",      alc:"45 m",          c:"V, S",    dur:"Instantáneo",   cls:["Clérigo","Druida","Hechicero","Mago"],                    d:"7d10 fuego en hasta 10 cubos de 3 m conectados (sal. DES mitad)."},
  {nombre:"Mente en blanco",         v:8,esc:"Abjuración",   t:"1 acción",      alc:"Toque",         c:"V, S",    dur:"24 horas",      cls:["Bardo","Hechicero","Mago"],                               d:"Objetivo inmune a lectura de mente, adivinación y visión remota durante 24 horas."},
  // ── NIVEL 9 ───────────────────────────────────────────────────────────────
  {nombre:"Deseo",                   v:9,esc:"Conjuración",  t:"1 acción",      alc:"Personal",      c:"V",       dur:"Instantáneo",   cls:["Hechicero","Mago"],                                       d:"Duplica cualquier conjuro de nivel ≤8 o logra cualquier efecto concebible (con riesgos)."},
  {nombre:"Palabra de poder: matar", v:9,esc:"Encantamiento",t:"1 acción",      alc:"18 m",          c:"V",       dur:"Instantáneo",   cls:["Bardo","Hechicero","Mago"],                               d:"Objetivo con ≤100 PG muere instantáneamente sin tirada de salvación."},
  {nombre:"Presciencia",               v:9,esc:"Adivinación",  t:"1 min",         alc:"Toque",         c:"V, S, M", dur:"8 horas",       cls:["Bardo","Druida","Mago"],                                  d:"Ventaja en ataques, salvaciones y DES; enemigos con desventaja al atacarte."},
  {nombre:"Tormenta de la venganza",    v:9,esc:"Conjuración",  t:"1 acción",      alc:"Personal",      c:"V, S",    dur:"Conc. 1 min",   cls:["Druida"],                                                 d:"Nube de tormenta 150 m de radio; cada turno: relámpagos, viento, lluvia ácida o hielo."},
  {nombre:"Portal",                  v:9,esc:"Conjuración",  t:"1 acción",      alc:"18 m",          c:"V, S, M", dur:"Conc. 1 min",   cls:["Clérigo","Hechicero","Mago"],                             d:"Portal circular de 3 m a otro plano. Puede invocar a una criatura del plano destino."},
];

// ─── Rasgos de Clase por Nivel (PHB 2024) ────────────────────────────────────
const RASGOS_CLASE = {
  "Bárbaro": {
    1:  ["Rabia (2/descanso largo)","Defensa sin Armadura (10+mod DES+mod CON)"],
    2:  ["Ataque Desenfrenado","Sentido del Peligro"],
    3:  ["Camino del Bárbaro (subclase)","Primal Knowledge"],
    4:  ["Mejora de Característica"],
    5:  ["Ataque Extra","Movimiento Rápido (+3 m)"],
    6:  ["Rasgo de Camino del Bárbaro"],
    7:  ["Instinto de Fiera","Conocimiento Instintivo"],
    8:  ["Mejora de Característica"],
    9:  ["Rabia Brutal (1d10 extra en críticos)"],
    10: ["Rasgo de Camino del Bárbaro"],
    11: ["Rabia Implacable (PG→1 al caer a 0, 1/rabia)"],
    12: ["Mejora de Característica"],
    13: ["Rabia Brutal mejorada"],
    14: ["Rasgo de Camino del Bárbaro"],
    15: ["Rabia Persistente"],
    16: ["Mejora de Característica"],
    17: ["Rabia Brutal mejorada"],
    18: ["Poder Indomable"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Campeón Primal"],
  },
  "Bardo": {
    1:  ["Competencias de Bardo","Lanzamiento de Conjuros","Inspiración Bárdica (1d6)"],
    2:  ["Acción Ingeniosa","Canción de Descanso (1d6)"],
    3:  ["Maestría en Habilidades","Inspiración Bárdica (1d8)","Colegio de Bardo (subclase)"],
    4:  ["Mejora de Característica"],
    5:  ["Inspiración Bárdica (1d8)","Fuente de Inspiración"],
    6:  ["Contraencanto","Rasgo de Colegio de Bardo"],
    7:  ["Maestría en Habilidades (nueva)"],
    8:  ["Mejora de Característica"],
    9:  ["Inspiración Bárdica (1d10)","Secretos Mágicos (nivel 9)"],
    10: ["Genio Mágico","Inspiración Bárdica (1d10)"],
    11: ["Inspiración Bárdica (1d10)"],
    12: ["Mejora de Característica"],
    13: ["Inspiración Bárdica (1d12)","Canción de Descanso (1d10)"],
    14: ["Rasgo de Colegio de Bardo","Secretos Mágicos (nivel 14)"],
    15: ["Inspiración Bárdica (1d12)"],
    16: ["Mejora de Característica"],
    17: ["Canción de Descanso (1d12)","Secretos Mágicos (nivel 17)"],
    18: ["Magia Superior"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Inspiración de la Leyenda"],
  },
  "Clérigo": {
    1:  ["Lanzamiento de Conjuros","Dominio Divino (subclase)","Conjuros de Dominio"],
    2:  ["Canalizar Divinidad (1 uso)","Rasgo de Dominio Divino"],
    3:  ["Conjuros de Dominio de nivel 3"],
    4:  ["Mejora de Característica"],
    5:  ["Destruir Muertos Vivientes (CR ½)","Conjuros de Dominio de nivel 5"],
    6:  ["Canalizar Divinidad (2 usos)","Rasgo de Dominio Divino"],
    7:  ["Conjuros de Dominio de nivel 7"],
    8:  ["Mejora de Característica","Destruir Muertos Vivientes (CR 1)","Golpe Divino / Potencia Divina"],
    9:  ["Conjuros de Dominio de nivel 9"],
    10: ["Intervención Divina"],
    11: ["Destruir Muertos Vivientes (CR 2)"],
    12: ["Mejora de Característica"],
    13: ["Destruir Muertos Vivientes (CR 3)"],
    14: ["Rasgo de Dominio Divino"],
    15: ["Destruir Muertos Vivientes (CR 4)"],
    16: ["Mejora de Característica"],
    17: ["Destruir Muertos Vivientes (CR 4)"],
    18: ["Canalizar Divinidad (3 usos)"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Intervención Divina Mejorada"],
  },
  "Druida": {
    1:  ["Drúidico","Lanzamiento de Conjuros"],
    2:  ["Forma Salvaje (CR ¼)","Círculo Druídico (subclase)","Forma Salvaje Wildshape"],
    3:  ["Forma Salvaje (CR ½)"],
    4:  ["Mejora de Característica","Forma Salvaje mejorada"],
    5:  ["Forma Salvaje (CR 1)"],
    6:  ["Rasgo de Círculo Druídico"],
    7:  ["Forma Salvaje (CR 2)"],
    8:  ["Mejora de Característica","Forma Salvaje (CR 2 vuelo)"],
    9:  [],
    10: ["Rasgo de Círculo Druídico"],
    11: [],
    12: ["Mejora de Característica"],
    13: [],
    14: ["Rasgo de Círculo Druídico"],
    15: [],
    16: ["Mejora de Característica"],
    17: [],
    18: ["Forma Salvaje Bestial (CR 3)","Mente Intemporal (no envejecer)"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Archidruida"],
  },
  "Guerrero": {
    1:  ["Estilo de Combate","Segundo Aliento (1d10+nivel/descanso corto)"],
    2:  ["Oleada de Acción (1/descanso corto)"],
    3:  ["Arquetipo Marcial (subclase)"],
    4:  ["Mejora de Característica"],
    5:  ["Ataque Extra (2)"],
    6:  ["Mejora de Característica"],
    7:  ["Rasgo de Arquetipo Marcial"],
    8:  ["Mejora de Característica"],
    9:  ["Inamovible (ventaja en TDE FUE/CON)"],
    10: ["Rasgo de Arquetipo Marcial"],
    11: ["Ataque Extra (3)"],
    12: ["Mejora de Característica"],
    13: ["Inamovible mejorado"],
    14: ["Mejora de Característica"],
    15: ["Rasgo de Arquetipo Marcial"],
    16: ["Mejora de Característica"],
    17: ["Oleada de Acción (2/descanso corto)"],
    18: ["Rasgo de Arquetipo Marcial"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Ataque Extra (4)"],
  },
  "Monje": {
    1:  ["Artes Marciales (1d6)","Sin Armadura"],
    2:  ["Puntos de Ki (2)","Paso sin Viento","Aguacero de Golpes"],
    3:  ["Tradición Monástica (subclase)","Desviar Proyectiles"],
    4:  ["Mejora de Característica","Caída Lenta"],
    5:  ["Ataque Extra","Ataque Aturdidor (Ki)"],
    6:  ["Golpes de Ki (daño mágico)","Rasgo de Tradición Monástica"],
    7:  ["Evasión","Calma"],
    8:  ["Mejora de Característica"],
    9:  ["Artes Marciales (1d8)","Acrobacias Mejoradas"],
    10: ["Mente Pura","Rasgo de Tradición Monástica"],
    11: ["Artes Marciales (1d8)"],
    12: ["Mejora de Característica"],
    13: ["Lengua del Sol y la Luna"],
    14: ["Alma de Diamante"],
    15: ["Alma Intemporal (no envejecer)"],
    16: ["Mejora de Característica"],
    17: ["Rasgo de Tradición Monástica","Artes Marciales (1d10)"],
    18: ["Forma Vacía"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Ser Perfecto"],
  },
  "Paladín": {
    1:  ["Detección Divina","Imposición de Manos (5×nivel PG)"],
    2:  ["Estilo de Combate","Lanzamiento de Conjuros","Golpe Divino (2d8)"],
    3:  ["Sagrado Juramento (subclase)","Conjuros de Juramento"],
    4:  ["Mejora de Característica"],
    5:  ["Ataque Extra","Golpe Divino (3d8)"],
    6:  ["Aura de Protección (+bon. CAR a TDE aliados en 3 m)"],
    7:  ["Rasgo de Sagrado Juramento"],
    8:  ["Mejora de Característica"],
    9:  ["Golpe Divino (4d8)"],
    10: ["Aura de Valentía (aliados inmunes a Miedo en 3 m)"],
    11: ["Golpe Divino (5d8)"],
    12: ["Mejora de Característica"],
    13: ["Golpe Divino (6d8)"],
    14: ["Toque Purificador"],
    15: ["Rasgo de Sagrado Juramento","Golpe Divino (7d8)"],
    16: ["Mejora de Característica"],
    17: ["Golpe Divino (8d8)"],
    18: ["Aura mejorada (18 m)"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Forma Sagrada"],
  },
  "Explorador": {
    1:  ["Enemigo Favorito","Explorador Natural"],
    2:  ["Estilo de Combate","Conjuros"],
    3:  ["Arquetipo de Explorador (subclase)","Consciencia Primaria"],
    4:  ["Mejora de Característica"],
    5:  ["Ataque Extra"],
    6:  ["Enemigo Favorito mejorado","Explorador Natural mejorado"],
    7:  ["Rasgo de Arquetipo de Explorador"],
    8:  ["Mejora de Característica","Paso por la Tierra"],
    9:  [],
    10: ["Ocultación Natural","Rasgo de Arquetipo de Explorador"],
    11: ["Atacante Feroz (crítico adicional)"],
    12: ["Mejora de Característica"],
    13: [],
    14: ["Desaparecer","Rasgo de Arquetipo de Explorador"],
    15: ["Mente Salvaje"],
    16: ["Mejora de Característica"],
    17: [],
    18: ["Sentidos Férreos","Ojo Férreo"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Cazador de Asesinos"],
  },
  "Pícaro": {
    1:  ["Maestría en Competencias","Ataque Furtivo (1d6)","Jerga de Ladrones"],
    2:  ["Acción Astuta"],
    3:  ["Arquetipo de Pícaro (subclase)","Ataque Furtivo (2d6)","Reducción de Daño"],
    4:  ["Mejora de Característica"],
    5:  ["Ataque Furtivo (3d6)","Esquiva Asombrosa"],
    6:  ["Maestría en Competencias (nueva)","Ataque Furtivo (3d6)"],
    7:  ["Evasión","Ataque Furtivo (4d6)"],
    8:  ["Mejora de Característica","Ataque Furtivo (4d6)"],
    9:  ["Rasgo de Arquetipo de Pícaro","Ataque Furtivo (5d6)"],
    10: ["Mejora de Característica","Ataque Furtivo (5d6)"],
    11: ["Talento Confiable","Ataque Furtivo (6d6)"],
    12: ["Mejora de Característica","Ataque Furtivo (6d6)"],
    13: ["Rasgo de Arquetipo de Pícaro","Ataque Furtivo (7d6)"],
    14: ["Mente Deslizante","Ataque Furtivo (7d6)"],
    15: ["Inaferrable","Ataque Furtivo (8d6)"],
    16: ["Mejora de Característica","Ataque Furtivo (8d6)"],
    17: ["Rasgo de Arquetipo de Pícaro","Ataque Furtivo (9d6)"],
    18: ["Esquiva con Estilo","Ataque Furtivo (9d6)"],
    19: ["Mejora de Característica (Épica)","Ataque Furtivo (10d6)"],
    20: ["Golpe del Destino","Ataque Furtivo (10d6)"],
  },
  "Hechicero": {
    1:  ["Origen Sobrenatural (subclase)","Lanzamiento de Conjuros","Fuente Innata"],
    2:  ["Puntos de Hechicería (2)","Metamagia"],
    3:  ["Metamagia (segunda opción)"],
    4:  ["Mejora de Característica"],
    5:  [],
    6:  ["Rasgo de Origen Sobrenatural"],
    7:  [],
    8:  ["Mejora de Característica"],
    9:  [],
    10: ["Metamagia (tercera opción)"],
    11: [],
    12: ["Mejora de Característica"],
    13: [],
    14: ["Rasgo de Origen Sobrenatural"],
    15: [],
    16: ["Mejora de Característica"],
    17: ["Metamagia (cuarta opción)"],
    18: ["Rasgo de Origen Sobrenatural"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Poder Sobrenatural Épico"],
  },
  "Brujo": {
    1:  ["Patrón Extraplanar (subclase)","Magia del Patrón","Invocaciones Oscuras (1)"],
    2:  ["Invocaciones Oscuras (2)"],
    3:  ["Favor del Patrón (Pacto)","Invocaciones Oscuras (2)"],
    4:  ["Mejora de Característica"],
    5:  ["Invocaciones Oscuras (3)"],
    6:  ["Rasgo del Patrón Extraplanar"],
    7:  ["Invocaciones Oscuras (4)"],
    8:  ["Mejora de Característica"],
    9:  ["Invocaciones Oscuras (5)"],
    10: ["Rasgo del Patrón Extraplanar"],
    11: ["Conjuro Místico (nivel 6)","Invocaciones Oscuras (5)"],
    12: ["Mejora de Característica"],
    13: ["Conjuro Místico (nivel 7)","Invocaciones Oscuras (6)"],
    14: ["Rasgo del Patrón Extraplanar"],
    15: ["Conjuro Místico (nivel 8)","Invocaciones Oscuras (6)"],
    16: ["Mejora de Característica"],
    17: ["Conjuro Místico (nivel 9)","Invocaciones Oscuras (7)"],
    18: ["Invocaciones Oscuras (8)"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Magia Evocada"],
  },
  "Mago": {
    1:  ["Lanzamiento de Conjuros","Recuperación Arcana"],
    2:  ["Tradición Arcana (subclase)"],
    3:  [],
    4:  ["Mejora de Característica"],
    5:  [],
    6:  ["Rasgo de Tradición Arcana"],
    7:  [],
    8:  ["Mejora de Característica"],
    9:  [],
    10: ["Rasgo de Tradición Arcana"],
    11: [],
    12: ["Mejora de Característica"],
    13: [],
    14: ["Rasgo de Tradición Arcana"],
    15: [],
    16: ["Mejora de Característica"],
    17: [],
    18: ["Dominio de Conjuros (nivel 1 y 2 sin ranura)"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Firma de Conjuros"],
  },
  "Artificiero": {
    1:  ["Conocimiento Mágico","Concentración en Herramientas"],
    2:  ["Infusiones Arcanas (2 ítems, 4 recetas)"],
    3:  ["Especialidad de Artificiero (subclase)","El Arma Correcta"],
    4:  ["Mejora de Característica"],
    5:  ["Ataque Extra","Lanzamiento con Arma de Artificiero"],
    6:  ["Rasgo de Especialidad","Infusiones (3 ítems, 6 recetas)"],
    7:  ["Flash de Genialidad"],
    8:  ["Mejora de Característica","Infusiones (4 ítems, 6 recetas)"],
    9:  [],
    10: ["Rasgo de Especialidad","Inteligencia de Magia","Infusiones (4 ítems, 8 recetas)"],
    11: ["Almacenamiento de Conjuro"],
    12: ["Mejora de Característica"],
    13: ["Infusiones (5 ítems, 8 recetas)"],
    14: ["Rasgo de Especialidad"],
    15: ["Perfección del Alma"],
    16: ["Mejora de Característica","Infusiones (5 ítems, 10 recetas)"],
    17: [],
    18: ["Rasgo de Especialidad","Infusiones (6 ítems, 10 recetas)"],
    19: ["Mejora de Característica (Épica)"],
    20: ["Alma del Artificiero"],
  },
};

// ─── Rasgos de Subclase por Nivel (PHB 2024, selección) ──────────────────────
const RASGOS_SUBCLASE = {
  // ── Guerrero ──────────────────────────────────────────────────────────────
  "Campeón": {
    3: ["Crítico Mejorado (19-20)"],
    7: ["Atleta Extraordinario (bon. comp./2 a FUE, DES, CON sin comp.)"],
    10:["Estilo de Combate Adicional"],
    15:["Crítico Superior (18-20)"],
    18:["Superviviente (recupera 5+mod CON PG/turno cuando ≤mitad PG máx)"],
  },
  "Maestro de Batalla": {
    3: ["Maniobras de Combate (4 elegidas, CD=8+prof+FUE/DES)","Dados de Superioridad (4d8)"],
    7: ["Maniobras Adicionales","Dados de Superioridad (5d8)","Conocer el Enemigo"],
    10:["Maniobras Adicionales","Dados de Superioridad (5d10)","Versatilidad"],
    15:["Maniobras Adicionales","Dados de Superioridad (6d10)"],
    18:["Implacable (recupera 1 DS si no tienes al inicio del combate)","Dados de Superioridad (6d12)"],
  },
  "Caballero Arcano": {
    3: ["Lanzamiento de Conjuros (Abjuración+Evocación)","Vínculo con Arma"],
    7: ["Golpe de Guerra"],
    10:["Conjuro de Eldritch","Vínculo con Arma Adicional"],
    15:["Carga Arcana"],
    18:["Maestría en Conjuros Mejorada"],
  },
  // ── Pícaro ────────────────────────────────────────────────────────────────
  "Ladrón": {
    3: ["Manos Rápidas (bonus: Usar Objeto/Usar Herramientas de Ladrón)","Escalador Ágil (+3 m al trepar, ambas manos libres en pared)"],
    9: ["Influencia del Ladrón Supremo (acción bonus en turno de otro)"],
    13:["Utilizar Objetos Mágicos"],
    17:["Reflejos de Ladrón (2 reacciones/ronda)"],
  },
  "Asesino": {
    3: ["Asesino","Infiltrado"],
    9: ["Impostora"],
    13:["Matar en Silencio"],
    17:["Muerte en un Abrir y Cerrar de Ojos"],
  },
  "Embaucador Arcano": {
    3: ["Lanzamiento de Conjuros (Encantamiento+Ilusión)","Mano Tramposa del Mago","Hurto Mágico"],
    9: ["Trampas Mágicas"],
    13:["Ladrón de Versátil"],
    17:["Cuerpo y Alma"],
  },
  // ── Mago ──────────────────────────────────────────────────────────────────
  "Escuela de Evocación": {
    2: ["Magia Esculpida","Canalizador de Evocación"],
    6: ["Evocación Potenciada (relanzar daño, hasta bon. INT veces)"],
    10:["Evocación Empoderada (añade bon. INT a tiradas de daño)"],
    14:["Sobreevocación"],
  },
  "Escuela de Abjuración": {
    2: ["Magia de Abjuración","Escudo Arcano (2+nivel/2 PG temp por nivel de conjuro)"],
    6: ["Conjuración Proyectada"],
    10:["Purificación de Mejoras"],
    14:["Resistencia de Daño Mágico"],
  },
  "Escuela de Ilusión": {
    2: ["Ilusionista Mejorado","Sombras Maleables"],
    6: ["Visión Ilusoria"],
    10:["Ilusión Maleable"],
    14:["Doble Ilusorio"],
  },
  // ── Clérigo ───────────────────────────────────────────────────────────────
  "Dominio de la Vida": {
    1: ["Sanador de Armas Pesadas","Conjuros de Dominio de Vida"],
    2: ["Preservar la Vida (Canalizar Divinidad)"],
    6: ["Curación Bendita (+bon. SAB a curaciones)"],
    8: ["Golpe Divino (1d8 radiante)"],
    17:["Curación Suprema (máximo en dados de curación)"],
  },
  "Dominio de la Luz": {
    1: ["Lengua de Llamas","Conjuros de Dominio de Luz"],
    2: ["Luz Radiante (Canalizar Divinidad)"],
    6: ["Destello Mejorado"],
    8: ["Golpe Divino (1d8 fuego)"],
    17:["Corona de Luz"],
  },
  "Dominio de la Guerra": {
    1: ["Competencia con Armas y Armaduras de Guerrero","Conjuros de Dominio de Guerra"],
    2: ["Golpe Divino (Canalizar Divinidad)"],
    6: ["Dios de la Guerra (Ataque Extra)"],
    8: ["Golpe Divino (1d8 tipo daño arma)"],
    17:["Avatar de la Batalla (resistencia a contundente/cortante/perforante no mágico)"],
  },
  // ── Druida ────────────────────────────────────────────────────────────────
  "Círculo de la Luna": {
    2: ["Forma de la Luna (CR 1, acceso a elementales)","Guardianes de la Noche"],
    6: ["Forma Primaria Elemental"],
    10:["Forma de la Luna Mejorada (CR=nivel/3)"],
    14:["La Bestia en la Luna"],
  },
  "Círculo de la Tierra": {
    2: ["Recuperación Natural","Conjuros del Círculo (bioma)"],
    6: ["Paso por la Tierra"],
    10:["Mente de la Naturaleza"],
    14:["Santuario de la Tierra"],
  },
  // ── Brujo ─────────────────────────────────────────────────────────────────
  "El Gran Anciano": {
    1: ["Telepathy Expandida","Conjuros del Gran Anciano"],
    6: ["Mente Defendida"],
    10:["Telepatía Transmutadora"],
    14:["Crear Familiar Aberración"],
  },
  "El Diablo": {
    1: ["Lengua oscura del Diablo","Conjuros del Diablo"],
    6: ["Suerte del Diablo (sumar CAR a TDE 1/descanso)"],
    10:["Intimidación Infernal"],
    14:["Exigir Alma (dominar monstruo)"],
  },
  // ── Bárbaro ───────────────────────────────────────────────────────────────
  "Camino del Berserker": {
    3: ["Frenesí (rabia: bonus ataque; agotamiento 1 al acabar)"],
    6: ["Presencia Intimidante (Intimidación como bonus durante rabia)"],
    10:["Represalia (al ser dañado, bonus de ataque)"],
    14:["Matador (irrumpir en Frenesí sin agotamiento 1/descanso largo)"],
  },
  "Camino del Totem": {
    3: ["Guía de Espíritu","Tótem del Guerrero (oso/águila/lobo)"],
    6: ["Aspecto del Bestia"],
    10:["Caminante de Espíritu"],
    14:["Tótem de Ataque"],
  },
  // ── Paladín ───────────────────────────────────────────────────────────────
  "Juramento de Devoción": {
    3: ["Armas Sagradas (Canalizar Divinidad)","Arma Sagrada (Canalizar Divinidad)","Conjuros de Juramento"],
    7: ["Aura de Devoción (aliados inmunes a Encantado en 3 m durante rabia)"],
    15:["Pureza del Espíritu"],
    20:["Forma de Paladín Santo"],
  },
  "Juramento de los Vengadores": {
    3: ["Marca del Vengador (Canalizar Divinidad)","Conjuros de Juramento"],
    7: ["Aura de la Ira (aliados +bon. SAB a daño de arma)"],
    15:["Alma del Vengador"],
    20:["Ángel de la Ira"],
  },
  // ── Bardo ─────────────────────────────────────────────────────────────────
  "Colegio del Saber": {
    3: ["Palabras Cortantes (Usar Inspiración Bárdica para reducir tirada enemigo)","Habilidades Adicionales"],
    6: ["Secretos Mágicos Adicionales (nivel 6)"],
    14:["Conocimiento Peerless (añadir 1d6 a habilidades propias)"],
  },
  "Colegio del Valor": {
    3: ["Competencias de Combate","Inspiración de Combate"],
    6: ["Ataque Extra"],
    14:["Magia en Combate"],
  },
  // ── Monje ─────────────────────────────────────────────────────────────────
  "Tradición de la Mano Abierta": {
    3: ["Técnicas de la Mano Abierta (empuje, derribo o negar reacción en Aguacero)"],
    6: ["Totalidad del Cuerpo (curar bon. ki × SAB PG como acción)"],
    11:["Paz Tranquila (vacío durante movimiento, evita AO)"],
    17:["Palma de Temblor (3 ki; mata o inflige 10d10 necrótico diferido)"],
  },
  "Tradición de las Cuatro Estaciones": {
    3: ["Elemental Discipline (ki para conjuros elementales básicos)"],
    6: ["Golpes Elementales (ki extra en Aguacero para daño elemental)"],
    11:["Zancada del Viento (vuelo temporal)"],
    17:["Avatar del Elemento"],
  },
  // ── Hechicero ─────────────────────────────────────────────────────────────
  "Origen Dracónico": {
    1: ["Linaje Dracónico (tipo de daño)","Resistencia Dracónica (CA=13+DES sin armadura, PG extra)"],
    6: ["Afinidad Elemental (bono con tipo daño linaje)"],
    14:["Alas Dracónicas"],
    18:["Presencia Dracónica (Aterrar o Fascinar)"],
  },
  "Alma Silvestre": {
    1: ["Magia Salvaje Expandida","Oleada de Magia Salvaje (también en conjuros nivel 1+)"],
    6: ["Sobreimpulso Controlado"],
    14:["Magia Salvaje Controlada"],
    18:["Pozo de Poder"],
  },
  // ── Explorador ────────────────────────────────────────────────────────────
  "Cazador": {
    3: ["Presa del Cazador (Matar a Hordas / Defensa Colosal / Luchador Coloso)"],
    7: ["Tácticas Defensivas"],
    11:["Multiataque"],
    15:["Voluntad Superior"],
  },
  "Bestia del Bosque": {
    3: ["Compañero Bestia","Vínculo de Bestia"],
    7: ["Protector de la Bestia"],
    11:["Mente de Bestia"],
    15:["Compartir Conjuros"],
  },
  // ── Artificiero ───────────────────────────────────────────────────────────
  "Artillero": {
    3: ["Cañón de Eldritch","Artillería Mejorada"],
    5: ["Cañón Arcano (Ataque Extra con el cañón)"],
    9: ["Explosivo Arcano"],
    15:["Maestro de Artillería"],
  },
  "Herrero de Batalla": {
    3: ["Armadura de Batalla (con integración de arma)","Arma de Defensa"],
    5: ["Arma Adicional de Defensa"],
    9: ["Arcane Jolt"],
    15:["Maestro Mejorado"],
  },
};

const mkHabMap = () => Object.fromEntries(HABS.map(h => [h.id, false]));

const mkChar = () => ({
  nombre: "", jugador: "", especie: "",
  progresion: [{ clase: "", subclase: "", niveles: 1 }],
  trasfondo: "", xp: 0, alineamiento: "", divinidad: "", inspiracion: false,
  trasfondoAplicado: "", asiAplicado: {}, profClases: {},
  asiElegido: { dos: "", uno: "" },   // característica elegida para +2 y +1 del trasfondo
  fue: 10, des: 10, con: 10, int: 10, sab: 10, car: 10,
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
            {/* Selectores de ASI — el jugador elige dónde van el +2 y el +1 */}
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
                    {ATTRS.map(a => <option key={a} value={a}>{ATTR_NOMBRE[a]}</option>)}
                  </select>
                </div>
              ))}
            </div>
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

function TabAtributos({ char, u, un }) {
  const prof = calcProf(nivelTotal(char.progresion));
  const percPasiva = 10 + habValor(char, HABS.find(h => h.id === "percepcion"));

  return (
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
                  <input type="number" value={char[a]}
                    onChange={e => u(a, Math.max(1, Math.min(30, Number(e.target.value))))}
                    min={1} max={30}
                    style={{ ...baseInput, textAlign: "center", width: "60px",
                      fontSize: 13, padding: "2px 4px", margin: "4px auto 0" }} />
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

  const addAtaque = () => u("ataques", [
    ...char.ataques,
    { nombre: "", bono: "", dano: "", tipo: "", maestria: "—" },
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
            { label: "Velocidad", content: (
              <Inp value={char.velocidad} onChange={v => u("velocidad", v)}
                style={{ fontSize: 22, textAlign: "center", color: P.gold }} />
            )},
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
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${P.border}` }}>
                {["Nombre", "Bonificador de ataque", "Daño / Tipo", "Maestría (2024)", ""].map((h, i) => (
                  <th key={i} style={{ textAlign: "left", padding: "4px 6px",
                    color: P.textDim, fontFamily: "Cinzel, serif", fontSize: 10,
                    textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {char.ataques.map((a, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${P.borderDim}` }}>
                  {["nombre", "bono", "dano"].map(k => (
                    <td key={k} style={{ padding: "3px 4px" }}>
                      <input value={a[k]} onChange={e => updAtaque(i, k, e.target.value)}
                        style={{ ...baseInput, padding: "3px 6px", fontSize: 12 }} />
                    </td>
                  ))}
                  <td style={{ padding: "3px 4px" }}>
                    <select value={a.maestria} onChange={e => updAtaque(i, "maestria", e.target.value)}
                      style={{ ...baseInput, padding: "3px 6px", fontSize: 12 }}>
                      {MAESTRIAS.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: "3px 4px" }}>
                    <button onClick={() => delAtaque(i)}
                      style={{ background: "transparent", border: "none",
                        color: P.crimsonLt, cursor: "pointer", fontSize: 16 }}>✕</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 10 }}>
          <Btn onClick={addAtaque} variant="gold">+ Añadir ataque</Btn>
        </div>
      </Card>

      {/* Dotes */}
      <Card>
        <SecTitle>Dotes</SecTitle>
        <div style={{ fontSize: 11, color: P.textDim, marginBottom: 10 }}>
          En 2024 obtienes una dote de trasfondo al nivel 1, y más en niveles de mejora de característica.
        </div>
        <div style={{ display: "grid", gap: 8, marginBottom: 10 }}>
          {char.dotes.map((d, i) => {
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
                    list="dotes-list"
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
                        <span>+{asiInfo.elige} a característica elegida
                          {asiInfo.opciones ? ` (${asiInfo.opciones.map(a => ATTR_CORTO[a]).join("/")})` : ""}
                        </span>
                      ) : (
                        Object.entries(asiInfo).map(([a, v]) =>
                          <span key={a}>{ATTR_NOMBRE[a] || a} +{v}</span>
                        )
                      )}
                      {ATTRS.filter(a => asiInfo[a]).map(a => (
                        <div key={a} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <span>{ATTR_CORTO[a]}</span>
                          <Num value={d.asi?.[a] || 0}
                            onChange={v => {
                              const newAsi = { ...(d.asi || {}), [a]: v };
                              u("dotes", char.dotes.map((x, j) => j === i ? { ...x, asi: newAsi } : x));
                            }}
                            min={0} max={asiInfo[a]}
                            style={{ width: 50, textAlign: "center" }} />
                        </div>
                      ))}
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
          })}
        </div>
        <Btn onClick={() => u("dotes", [...char.dotes, { nombre: "", desc: "" }])} variant="gold">
          + Añadir dote
        </Btn>
        <datalist id="dotes-list">
          {DOTES_PHB.map(d => <option key={d} value={d} />)}
        </datalist>
        <div style={{ marginTop: 10, fontSize: 11, color: P.textDim }}>
          ✦ Origen · sin marca = General · ★ Don Épico (niv. 19+)
        </div>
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
  const [char, setChar] = useState(mkChar());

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
      if (c.trasfondoAplicado && c.asiAplicado) {
        for (const [attr, bonus] of Object.entries(c.asiAplicado)) {
          next[attr] = (next[attr] || 10) - bonus;
        }
      }

      // 2. Quitar competencias y dote del trasfondo anterior
      const dataAnterior = DATOS_TRASFONDO[c.trasfondoAplicado];
      if (dataAnterior) {
        for (const skill of dataAnterior.habilidades) {
          next.hab[skill] = false;
        }
        next.dotes = next.dotes.filter(d => d.nombre !== dataAnterior.dote);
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

        // 3b. Aplicar ASI según lo elegido
        if (sugerDos) { next[sugerDos] = (next[sugerDos] || 10) + 2; }
        if (sugerUno) { next[sugerUno] = (next[sugerUno] || 10) + 1; }
        next.asiAplicado = {
          ...(sugerDos ? { [sugerDos]: 2 } : {}),
          ...(sugerUno ? { [sugerUno]: 1 } : {}),
        };

        // 3c. Competencias de habilidad
        for (const skill of data.habilidades) {
          next.hab[skill] = true;
        }

        // 3d. Dote de origen
        const yaExiste = next.dotes.some(d => d.nombre === data.dote);
        if (!yaExiste) {
          next.dotes = [...next.dotes, { nombre: data.dote, desc: "" }];
        }
      }

      return next;
    });
  };

  // Cuando el jugador cambia manualmente qué característica recibe +2 o +1
  const handleAsiTrasfondo = (campo, nuevoAttr) => {
    // campo = "dos" | "uno"  — nuevoAttr = "fue"|"des"|"con"|"int"|"sab"|"car"|""
    setChar(c => {
      let next = { ...c };
      const bonus = campo === "dos" ? 2 : 1;
      const attrAnterior = c.asiElegido?.[campo] || "";

      // Deshacer el bonus anterior para ese campo
      if (attrAnterior) {
        next[attrAnterior] = (next[attrAnterior] || 10) - bonus;
      }

      // Aplicar el nuevo
      if (nuevoAttr) {
        next[nuevoAttr] = (next[nuevoAttr] || 10) + bonus;
      }

      // Actualizar asiElegido y asiAplicado
      const nuevoElegido = { ...c.asiElegido, [campo]: nuevoAttr };
      next.asiElegido = nuevoElegido;

      // Reconstruir asiAplicado
      const aplicado = {};
      if (nuevoElegido.dos) aplicado[nuevoElegido.dos] = (aplicado[nuevoElegido.dos] || 0) + 2;
      if (nuevoElegido.uno) aplicado[nuevoElegido.uno] = (aplicado[nuevoElegido.uno] || 0) + 1;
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
        setChar({ ...mkChar(), ...migrarPersonaje(data) });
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
      const a = char.ataques[i];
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
      const datos = CONJUROS.find(x => x.nombre === c.nombre) || {};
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
      for (let n = 1; n <= (p.niveles||0); n++) {
        const rs = [...(rasgos[n]||[]), ...(sub[n]||[])];
        if (rs.length) bloques.push(`<div class="txt-niv">Nivel ${n}</div>${rs.map(r=>`<div class="txt-rasgo">${esc(r)}</div>`).join("")}`);
      }
      return `<div class="txt-clase"><div class="txt-tit">${esc(p.clase)}${p.subclase?` — ${esc(p.subclase)}`:""}</div>${bloques.join("")}</div>`;
    }).join("");

    // ── Página 3: conjuros (textos completos) ─────────────────────────────────
    const conjurosTxt = todosConj.map(c => {
      const d = CONJUROS.find(x => x.nombre === c.nombre);
      if (!d) return `<div class="txt-blk"><div class="txt-tit">${esc(c.nombre)}</div><div class="txt-bod txt-muted">Sin datos en la base de conjuros.</div></div>`;
      const tags = [d.v===0?"Truco":`Niv.${d.v}`, d.esc, d.t, `Alcance: ${d.alc}`, d.dur].filter(Boolean).join(" · ");
      const flags = [(d.dur||"").includes("Conc")?"Concentración":null, d.ritual?"Ritual":null].filter(Boolean).join(", ");
      return `<div class="txt-blk">
        <div class="txt-tit">${esc(d.nombre)}${c.preparado?" ◆":""}</div>
        <div class="txt-tags">${esc(tags)}${flags?` · <em>${esc(flags)}</em>`:""} · Comp.: ${esc(d.c||"—")}</div>
        <div class="txt-bod">${esc(d.d||"—")}</div>
      </div>`;
    }).join("");

    const hayPg3 = dotesTxt || rasgosTextoLargo || conjurosTxt;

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
    const velStr = char.velocidad ? `${char.velocidad}m` : "9m";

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
    const atkOverlay = char.ataques.slice(0,10).map((a,i) => {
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
        const datos = CONJUROS.find(x=>x.nombre===c.nombre)||{};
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
  .txt-rasgo{ font-size:7.5pt; margin-left:3mm; margin-bottom:.5mm; }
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

${rasgosTextoLargo ? `<div class="txt-h1">Rasgos de Clase</div>${rasgosTextoLargo}` : ""}

${dotesTxt ? `<div class="txt-h1" style="margin-top:3mm">Dotes</div>${dotesTxt}` : ""}

${conjurosTxt ? `<div class="txt-h1" style="margin-top:3mm">Conjuros</div>${conjurosTxt}` : ""}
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
