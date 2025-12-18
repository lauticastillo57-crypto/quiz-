// ==========================
// Bloques de preguntas
// ==========================

// --- Biblia (289–305) ---
const preguntasBiblia = [
  {
    pregunta: "¿Cómo nos dio Dios la Biblia?",
    opciones: ["Por inspiración divina", "Por tradición oral", "Por sueños", "Por parábolas"],
    respuesta: "Por inspiración divina",
    explicacion: "El Espíritu Santo impulsó a hombres santos a escribir por revelación e inspiración divina (2 Timoteo 3:16; 2 Pedro 1:21)."
  },
  {
    pregunta: "¿Qué se entiende al decir que la Biblia es infalible?",
    opciones: ["Que es difícil de entender", "Que no contiene errores", "Que fue escrita por ángeles", "Que solo aplica a Israel"],
    respuesta: "Que no contiene errores",
    explicacion: "La Biblia es completamente fidedigna y no contiene errores (Salmo 119:140)."
  },
  {
    pregunta: "¿Qué damos a entender cuando decimos que la Biblia es inspirada verbalmente?",
    opciones: ["Que Dios dio las palabras exactas", "Que solo inspiró ideas", "Que fue escrita por tradición", "Que fue escrita por ángeles"],
    respuesta: "Que Dios dio las palabras exactas",
    explicacion: "Dios dio a los escritores tanto la verdad como las palabras que habían de ser escritas (2 Timoteo 3:16; 2 Pedro 1:21)."
  },
  {
    pregunta: "¿Qué damos a entender cuando decimos que la Biblia es nuestra regla de fe y conducta?",
    opciones: ["Que dicta qué debemos creer y hacer", "Que es un libro histórico", "Que es un libro poético", "Que es un libro profético"],
    respuesta: "Que dicta qué debemos creer y hacer",
    explicacion: "La Biblia tiene el derecho de dictar qué debemos creer y qué debemos hacer."
  },
  {
    pregunta: "Cita el versículo que dice el tiempo que durará la Palabra de Dios.",
    opciones: ["Mateo 24:35", "Juan 3:16", "Salmo 23:1", "Romanos 8:28"],
    respuesta: "Mateo 24:35",
    explicacion: "Mateo 24:35 — 'El cielo y la tierra pasarán, pero mis palabras no pasarán.'"
  },
  {
    pregunta: "Cita el versículo que señala la importancia de aprender de memoria versículos bíblicos.",
    opciones: ["Salmos 119:11", "Juan 1:1", "Romanos 3:23", "Hebreos 11:6"],
    respuesta: "Salmos 119:11",
    explicacion: "Salmos 119:11 — 'En mi corazón he guardado tus dichos, para no pecar contra ti.'"
  },
  {
    pregunta: "¿Cómo declara la Biblia ser inspirada por Dios?",
    opciones: ["Al usar expresiones como 'Dios dijo'", "Por tradición oral", "Por parábolas", "Por sueños"],
    respuesta: "Al usar expresiones como 'Dios dijo'",
    explicacion: "La Biblia declara ser inspirada por Dios al usar expresiones como 'Dios dijo'."
  },
  {
    pregunta: "¿A qué porción de la Biblia se la conoce como el 'capítulo del amor'?",
    opciones: ["1 Corintios 13", "Juan 3", "Salmo 23", "Romanos 8"],
    respuesta: "1 Corintios 13",
    explicacion: "1 Corintios 13 es conocido como el capítulo del amor."
  },
  {
    pregunta: "¿Quién escribió los cinco primeros libros de la Biblia?",
    opciones: ["Moisés", "Jeremías", "Isaías", "David"],
    respuesta: "Moisés",
    explicacion: "Moisés escribió el Pentateuco: Génesis, Éxodo, Levítico, Números y Deuteronomio."
  },
  {
    pregunta: "Cita los cuatro profetas mayores del Antiguo Testamento.",
    opciones: ["Isaías, Jeremías, Daniel y Ezequiel", "Moisés, Josué, Samuel y Elías", "Oseas, Joel, Amós y Abdías", "David, Salomón, Job y Ester"],
    respuesta: "Isaías, Jeremías, Daniel y Ezequiel",
    explicacion: "Los cuatro profetas mayores son Isaías, Jeremías, Daniel y Ezequiel."
  },
  {
    pregunta: "¿Qué significa primogenitura?",
    opciones: ["La bendición especial que heredaba el primer hijo", "El nacimiento de gemelos", "El derecho de ser sacerdote", "El título de rey"],
    respuesta: "La bendición especial que heredaba el primer hijo",
    explicacion: "La primogenitura era la bendición especial de Dios que heredaba el primer hijo en la familia hebrea."
  },
  {
    pregunta: "¿Qué es una parábola?",
    opciones: ["Relato de una historia terrenal con significado celestial", "Un poema", "Un canto", "Un proverbio"],
    respuesta: "Relato de una historia terrenal con significado celestial",
    explicacion: "Una parábola es un relato terrenal con un significado celestial."
  },
  {
    pregunta: "Identifica las cuatro divisiones principales del Antiguo Testamento.",
    opciones: ["La ley, históricos, poéticos y proféticos", "Pentateuco, evangelios, cartas y apocalipsis", "Torá, Mishná, Midrash y Talmud", "Profetas, salmos, proverbios y evangelios"],
    respuesta: "La ley, históricos, poéticos y proféticos",
    explicacion: "Las divisiones principales del Antiguo Testamento son: la ley, los libros históricos, los poéticos y los proféticos."
  },
  {
    pregunta: "¿Cómo se llamaba el rey que era muy sabio y escribió la mayor parte del libro de Proverbios?",
    opciones: ["Salomón", "David", "Saúl", "Josías"],
    respuesta: "Salomón",
    explicacion: "El rey Salomón escribió la mayor parte del libro de Proverbios."
  },
  {
    pregunta: "¿Cuál es el tema principal de la epístola a los Hebreos?",
    opciones: ["Jesús es mejor mediador", "La fe", "La esperanza", "La caridad"],
    respuesta: "Jesús es mejor mediador",
    explicacion: "El tema principal es que Jesús es mejor mediador entre Dios y el hombre que los sacerdotes del Antiguo Testamento."
  },
  {
    pregunta: "¿Cuál de los cuatro evangelios comprueba que Jesús es el Mesías al citar el cumplimiento de muchas profecías?",
    opciones: ["Mateo", "Marcos", "Lucas", "Juan"],
    respuesta: "Mateo",
    explicacion: "El evangelio de Mateo comprueba que Jesús es el Mesías al citar muchas profecías cumplidas."
  },
  {
    pregunta: "¿Qué dos libros del Antiguo Testamento relatan la historia del pueblo judío tras el regreso de la cautividad babilónica?",
    opciones: ["Esdras y Nehemías", "Josué y Jueces", "Samuel y Reyes", "Crónicas y Ester"],
    respuesta: "Esdras y Nehemías",
    explicacion: "Esdras y Nehemías relatan la historia del pueblo judío tras el regreso de Babilonia."
  }
];

// --- Dios (306–310) ---
const preguntasDios = [
  {
    pregunta: "¿Quiénes son las tres personas que componen la Trinidad?",
    opciones: [
      "Padre, Hijo y Espíritu Santo",
      "Ángeles, Profetas y Patriarcas",
      "Moisés, Elías y Jesús",
      "Pedro, Pablo y Juan"
    ],
    respuesta: "Padre, Hijo y Espíritu Santo",
    explicacion: "La Trinidad está compuesta por Dios Padre, Dios Hijo y Dios Espíritu Santo (Mateo 28:19)."
  },
  {
    pregunta: "¿Qué se entiende al decir que Dios es eterno?",
    opciones: [
      "Que no tiene principio ni fin",
      "Que está en todo lugar",
      "Que conoce todas las cosas",
      "Que tiene todo poder"
    ],
    respuesta: "Que no tiene principio ni fin",
    explicacion: "Dios es eterno: siempre ha sido, es y será (Apocalipsis 1:8)."
  },
  {
    pregunta: "¿Qué indica la declaración 'Dios es omnipresente'?",
    opciones: [
      "Que está presente en todo lugar al mismo tiempo",
      "Que conoce todas las cosas",
      "Que tiene todo poder",
      "Que no tiene principio ni fin"
    ],
    respuesta: "Que está presente en todo lugar al mismo tiempo",
    explicacion: "Omnipresencia significa que Dios está presente en todo lugar al mismo tiempo (Salmo 139:7-10)."
  },
  {
    pregunta: "¿Qué significa que Dios es omnipotente?",
    opciones: [
      "Que tiene todo poder y autoridad",
      "Que conoce todas las cosas",
      "Que está en todo lugar",
      "Que no tiene principio ni fin"
    ],
    respuesta: "Que tiene todo poder y autoridad",
    explicacion: "Omnipotencia significa que Dios tiene todo poder y autoridad."
  },
  {
    pregunta: "¿Qué quiere decir que Dios es omnisciente?",
    opciones: [
      "Que conoce todas las cosas",
      "Que está en todo lugar",
      "Que tiene todo poder",
      "Que no tiene principio ni fin"
    ],
    respuesta: "Que conoce todas las cosas",
    explicacion: "Omnisciencia significa que Dios tiene plena sabiduría y conocimiento de todas las cosas."
  }
];


// --- Jesucristo (311–344) ---
// --- Jesucristo (311–394) ---
const preguntasJesucristo = [
  {
    pregunta: "¿En Hebreos 11:3, cómo fue creado el mundo?",
    opciones: ["Por la palabra de Dios", "Por evolución", "Por azar", "Por ángeles"],
    respuesta: "Por la palabra de Dios",
    explicacion: "Hebreos 11:3 enseña que el mundo visible fue creado de lo invisible por la palabra de Dios."
  },
  {
    pregunta: "¿Cuál es el principio de la sabiduría?",
    opciones: ["El temor de Dios", "El conocimiento", "La obediencia", "La fe"],
    respuesta: "El temor de Dios",
    explicacion: "Proverbios 9:10 — 'El temor de Jehová es el principio de la sabiduría. '"
  },
  {
    pregunta: "Cita el versículo que explica cómo espera Dios ser adorado.",
    opciones: ["Juan 4:24", "Mateo 6:6", "Romanos 12:1", "Salmo 95:6"],
    respuesta:  "Juan 4:24",
    explicacion: "Juan 4:24 — 'Dios es Espíritu; y los que le adoran, en espíritu y en verdad es necesario que adoren.'"
  },
  {
    pregunta: "Cita el versículo que enseña que Jesús siempre ha sido Dios.",
    opciones: ["Juan 1:1", "Mateo 28:19", "Hebreos 13:8", "Romanos 3:23"],
    respuesta: "Juan 1:1",
    explicacion: "Juan 1:1 — 'En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.'"
  },
  {
    pregunta: "¿Con qué título se refiere la Biblia a la deidad de Jesús?",
    opciones: ["Hijo de Dios", "Hijo del Hombre", "Mesías", "Señor"],
    respuesta: "Hijo de Dios",
    explicacion: "El título 'Hijo de Dios' afirma la deidad de Jesús."
  },
  {
    pregunta: "¿Con qué título se refiere la Biblia a la humanidad de Jesús?",
    opciones: ["Hijo del Hombre", "Mesías", "Señor", "Rabí"],
    respuesta: "Hijo del Hombre",
    explicacion: "El título 'Hijo del Hombre' enfatiza la humanidad de Jesús."
  },
  {
    pregunta: "Cita el versículo que dice que Jesús nunca cambia.",
    opciones: ["Hebreos 13:8", "Juan 3:16", "Mateo 24:35", "Romanos 8:28"],
    respuesta: "Hebreos 13:8",
    explicacion: "Hebreos 13:8 — 'Jesucristo es el mismo ayer, y hoy, y por los siglos. '"
  },
  {
    pregunta: "Cita el versículo que señala que Jesucristo tomó parte en la creación.",
    opciones: ["Juan 1:3", "Génesis 1:1", "Colosenses 1:16", "Hebreos 1:2"],
    respuesta: "Juan 1:3",
    explicacion: "Juan 1:3 — 'Todas las cosas por él fueron hechas, y sin él nada de lo que ha sido hecho, fue hecho. '"
  },
  {
    pregunta: "¿Cuántas profecías del Antiguo Testamento se cumplieron en la vida, muerte y resurrección de Jesús?",
    opciones:  ["Más de 300", "Más de 100", "Más de 200", "Más de 400"],
    respuesta: "Más de 300",
    explicacion: "Se cumplieron más de 300 profecías en la vida, muerte y resurrección de Jesús."
  },
  {
    pregunta:  "Cita el versículo en que Dios promete por primera vez que enviaría un Salvador.",
    opciones: ["Génesis 3:15", "Isaías 7:14", "Miqueas 5:2", "Malaquías 3:1"],
    respuesta: "Génesis 3:15",
    explicacion: "Génesis 3:15 — 'Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; ésta te herirá en la cabeza, y tú le herirás en el calcañar.'"
  },
  {
    pregunta: "¿Cómo se cumplió la promesa de Génesis 3:15?",
    opciones: ["Jesucristo triunfó sobre el poder de Satanás", "Se cumplió en Abraham", "Se cumplió en Moisés", "Aún no se ha cumplido"],
    respuesta: "Jesucristo triunfó sobre el poder de Satanás",
    explicacion: "Jesucristo triunfó sobre el poder de Satanás a través de su muerte y resurrección (Colosenses 2:13-15)."
  },
  {
    pregunta: "¿Qué prometió Dios a Abram en Génesis 12:3?",
    opciones: ["Que por medio de él todas las familias serían bendecidas", "Que tendría muchos hijos", "Que sería rey", "Que sería profeta"],
    respuesta: "Que por medio de él todas las familias serían bendecidas",
    explicacion: "Génesis 12:3 — Dios prometió que todas las familias de la tierra serían bendecidas por medio de Abraham."
  },
  {
    pregunta: "¿En quién se cumplió la promesa que Dios le hizo a Abraham?",
    opciones: ["Jesucristo", "Isaac", "Jacob", "Moisés"],
    respuesta: "Jesucristo",
    explicacion:  "Gálatas 3:14 — La promesa se cumplió en Jesucristo."
  },
  {
    pregunta:  "¿Qué afirma la doctrina de la encarnación de Dios?",
    opciones:  ["Que Dios el Hijo se hizo carne", "Que Dios es espíritu", "Que Jesús fue un ángel", "Que Jesús fue un profeta"],
    respuesta: "Que Dios el Hijo se hizo carne",
    explicacion: "Juan 1:14 — 'Y aquel Verbo fue hecho carne, y habitó entre nosotros. '"
  },
  {
    pregunta: "Cita el versículo en Juan que enseña por qué vino Jesús al mundo.",
    opciones: ["Juan 10:10", "Juan 3:16", "Juan 14:6", "Juan 1:12"],
    respuesta:  "Juan 10:10",
    explicacion: "Juan 10:10 — 'Yo he venido para que tengan vida, y para que la tengan en abundancia.'"
  },
  {
    pregunta: "Cita el versículo en Lucas que enseña por qué vino Jesús al mundo.",
    opciones: ["Lucas 19:10", "Lucas 2:11", "Lucas 4:18", "Lucas 9:23"],
    respuesta: "Lucas 19:10",
    explicacion: "Lucas 19:10 — 'Porque el Hijo del Hombre vino a buscar y a salvar lo que se había perdido. '"
  },
  {
    pregunta: "¿Cómo vencía Jesús las tentaciones de Satanás?",
    opciones: ["Por medio de la Palabra de Dios", "Por su propia fuerza", "Por ayuno", "Por oración"],
    respuesta: "Por medio de la Palabra de Dios",
    explicacion: "Mateo 4:1-11 — Jesús venció las tentaciones citando la Palabra de Dios."
  },
  {
    pregunta: "¿Qué importancia tiene la doctrina del nacimiento virginal de Jesús? ",
    opciones: ["Que Jesús no tuvo padre humano", "Que fue un mito", "Que fue adoptado", "Que nació en Belén"],
    respuesta: "Que Jesús no tuvo padre humano",
    explicacion: "Jesús fue concebido sobrenaturalmente, siendo totalmente Dios y totalmente hombre (Mateo 1:23; Lucas 1:31-35)."
  },
  {
    pregunta: "¿Qué nombre debía dar José al hijo de María?",
    opciones: ["Jesús", "Emmanuel", "Cristo", "Salvador"],
    respuesta: "Jesús",
    explicacion:  "Mateo 1:21 — 'Y llamarás su nombre JESÚS, porque él salvará a su pueblo de sus pecados.'"
  },
  {
    pregunta: "¿Qué significa el nombre 'Jesús'?",
    opciones: ["El Señor salva", "El ungido", "El maestro", "El hijo del hombre"],
    respuesta:  "El Señor salva",
    explicacion: "Mateo 1:21 — Jesús significa 'El Señor salva'."
  },
  {
    pregunta: "¿Qué significa la palabra 'Cristo'?",
    opciones:  ["Mesías, el ungido de Dios", "El maestro", "El hijo del hombre", "El salvador"],
    respuesta: "Mesías, el ungido de Dios",
    explicacion:  "Cristo significa Mesías, el ungido de Dios (Juan 4:25)."
  },
  {
    pregunta: "¿Con qué ungió Dios a Jesús?",
    opciones: ["Con el Espíritu Santo y con poder", "Con agua", "Con aceite", "Con fuego"],
    respuesta: "Con el Espíritu Santo y con poder",
    explicacion:  "Hechos 10:38 — Dios ungió a Jesús con el Espíritu Santo y con poder."
  },
  {
    pregunta: "¿Qué es la blasfemia contra el Espíritu Santo?",
    opciones:  ["Atribuir las obras del Espíritu Santo a Satanás", "Negar a Dios", "No creer en Jesús", "Desobedecer la ley"],
    respuesta: "Atribuir las obras del Espíritu Santo a Satanás",
    explicacion: "Blasfemia contra el Espíritu Santo es atribuir sus obras a Satanás."
  },
  {
    pregunta: "Cita el versículo donde Jesús explica la diferencia entre su bautismo y el bautismo de Juan.",
    opciones: ["Hechos 1:5", "Mateo 3:11", "Marcos 1:8", "Lucas 3:16"],
    respuesta: "Hechos 1:5",
    explicacion: "Hechos 1:5 — 'Porque Juan ciertamente bautizó con agua, mas vosotros seréis bautizados con el Espíritu Santo dentro de no muchos días.'"
  },
  {
    pregunta: "¿Qué hace el buen pastor por sus ovejas?",
    opciones: ["Da su vida por ellas", "Las alimenta", "Las guía", "Las protege"],
    respuesta: "Da su vida por ellas",
    explicacion: "Juan 10:11 — 'El buen pastor su vida da por las ovejas. '"
  },
  {
    pregunta: "¿Por qué es imprescindible a nuestra salvación que Jesucristo vivió sin pecado?",
    opciones: ["Porque solo un sacrificio perfecto podía salvarnos", "Porque fue un ejemplo", "Porque cumplió la ley", "Porque fue profeta"],
    respuesta: "Porque solo un sacrificio perfecto podía salvarnos",
    explicacion: "Jesús vivió sin pecado para ser el sacrificio perfecto (2 Corintios 5:21; 1 Pedro 1:18-19)."
  },
  {
    pregunta: "¿Qué probó la resurrección de Cristo?",
    opciones: ["Que Él es verdaderamente Hijo de Dios y Salvador", "Que fue un profeta", "Que fue un mártir", "Que fue un maestro"],
    respuesta: "Que Él es verdaderamente Hijo de Dios y Salvador",
    explicacion: "Romanos 1:4 enseña que la resurrección probó que Jesús es Hijo de Dios."
  },
  {
    pregunta: "¿Qué tan importante es la doctrina de la resurrección para nuestra fe cristiana?",
    opciones:  ["Si Cristo no hubiera resucitado, nuestra fe sería vana", "Es opcional", "Es simbólica", "Es secundaria"],
    respuesta: "Si Cristo no hubiera resucitado, nuestra fe sería vana",
    explicacion: "1 Corintios 15:17 — 'Si Cristo no resucitó, vuestra fe es vana. '"
  },
  {
    pregunta: "¿Cuántas personas vieron a Jesús después que resucitó?",
    opciones: ["Más de 500", "12", "70", "120"],
    respuesta: "Más de 500",
    explicacion: "1 Corintios 15:6 — 'Después apareció a más de quinientos hermanos a la vez.'"
  },
  {
    pregunta: "¿Cuánto tiempo anduvo y habló Jesús con sus discípulos después de resucitar?",
    opciones: ["40 días", "7 días", "3 días", "50 días"],
    respuesta:  "40 días",
    explicacion: "Hechos 1:3 — Jesús estuvo 40 días con sus discípulos después de resucitar."
  },
  {
    pregunta: "¿Dónde está Jesús ahora y qué está haciendo?",
    opciones: ["A la diestra del Padre intercediendo", "En la tumba", "En la tierra", "En el cielo descansando"],
    respuesta: "A la diestra del Padre intercediendo",
    explicacion:  "Romanos 8:34 — Jesús está a la diestra del Padre intercediendo por los creyentes."
  },
  {
    pregunta: "Cita el versículo en Apocalipsis 22:13 que comienza con 'Yo soy'.",
    opciones: [
      "Yo soy el Alfa y la Omega",
      "Yo soy la vid verdadera",
      "Yo soy el buen pastor",
      "Yo soy la luz del mundo"
    ],
    respuesta: "Yo soy el Alfa y la Omega",
    explicacion: "Apocalipsis 22:13 — 'Yo soy el Alfa y la Omega, el principio y el fin, el primero y el último.'"
  },
  {
    pregunta:  "¿Cómo creó Dios al hombre?",
    opciones:  ["Del polvo de la tierra", "De agua", "De fuego", "De la nada"],
    respuesta: "Del polvo de la tierra",
    explicacion: "Génesis 2:7 — Dios formó al hombre del polvo de la tierra y sopló en él aliento de vida."
  },
  {
    pregunta:  "¿Cómo creó Dios a la mujer?",
    opciones: ["De una costilla de Adán", "Del polvo", "De la tierra", "De la nada"],
    respuesta:  "De una costilla de Adán",
    explicacion: "Génesis 2:21-22 — Dios creó a la mujer de una costilla de Adán."
  },
  {
    pregunta: "¿En qué sentido fue creado el hombre a imagen de Dios?",
    opciones: [
      "Con una naturaleza espiritual",
      "Con cuerpo físico",
      "Con inteligencia limitada",
      "Con poder absoluto"
    ],
    respuesta: "Con una naturaleza espiritual",
    explicacion:  "Génesis 1:27 — El hombre fue creado a imagen de Dios con capacidad de razonar, escoger y amar."
  },
  {
    pregunta: "Cuando Adán y Eva pecaron, ¿de qué vestimenta los proveyó Dios?",
    opciones: ["Túnicas de pieles", "Hojas de higuera", "Ropas de lino", "Nada"],
    respuesta: "Túnicas de pieles",
    explicacion: "Génesis 3:21 — Dios les hizo túnicas de pieles para cubrirlos."
  },
  {
    pregunta: "¿Qué significa 'pecado original'?",
    opciones: [
      "El estado de pecado en que nacen los seres humanos",
      "El primer pecado cometido por Adán",
      "La desobediencia de Eva",
      "La caída de Satanás"
    ],
    respuesta: "El estado de pecado en que nacen los seres humanos",
    explicacion:  "Romanos 5:12 — Todos nacemos en condición de pecado debido a la caída de Adán."
  },
  {
    pregunta: "¿Cuál era el ministerio principal del sacerdote en el Antiguo Testamento?",
    opciones: [
      "Interceder y ofrecer sacrificios",
      "Predicar",
      "Profetizar",
      "Cantar salmos"
    ],
    respuesta: "Interceder y ofrecer sacrificios",
    explicacion: "Hebreos 5:1 — El sacerdote ofrecía sacrificios por el pueblo para expiar los pecados."
  },
  {
    pregunta: "De acuerdo a 1 Juan 3:4, ¿qué es pecado?",
    opciones:  [
      "Infracción de la ley",
      "Ignorancia",
      "Debilidad",
      "Desobediencia parcial"
    ],
    respuesta: "Infracción de la ley",
    explicacion: "1 Juan 3:4 — 'El pecado es infracción de la ley.'"
  },
  {
    pregunta: "Según Santiago 4:17, ¿qué es pecado?",
    opciones: [
      "Saber lo bueno y no hacerlo",
      "Mentir",
      "Robar",
      "Desobedecer a los padres"
    ],
    respuesta: "Saber lo bueno y no hacerlo",
    explicacion: "Santiago 4:17 — 'Al que sabe hacer lo bueno y no lo hace, le es pecado.'"
  },
  {
    pregunta: "Cita el versículo que contesta la pregunta:  ¿Han pecado todos los hombres?",
    opciones: [
      "Romanos 3:23",
      "Juan 3:16",
      "Hebreos 9:27",
      "Mateo 24:35"
    ],
    respuesta: "Romanos 3:23",
    explicacion: "Romanos 3:23 — 'Por cuanto todos pecaron, y están destituidos de la gloria de Dios.'"
  },
  {
    pregunta:  "¿Qué quiere decir Pablo cuando proclama que todos han pecado?",
    opciones: [
      "Que todo ser humano queda separado de Dios",
      "Que todos son malos",
      "Que nadie puede salvarse",
      "Que Dios rechaza a todos"
    ],
    respuesta: "Que todo ser humano queda separado de Dios",
    explicacion: "Romanos 3:23 — El pecado separa al hombre de la gloria de Dios."
  },
  {
    pregunta:  "Según Romanos 8:31-32, ¿cómo sabemos que Dios está de nuestra parte?",
    opciones: [
      "Porque entregó a su propio Hijo por nosotros",
      "Porque nos ama",
      "Porque es bueno",
      "Porque nos perdona"
    ],
    respuesta: "Porque entregó a su propio Hijo por nosotros",
    explicacion:  "Romanos 8:31-32 — Dios no vaciló en entregar a su Hijo para salvarnos."
  },
  {
    pregunta: "Cita el versículo de Romanos 5 que indica la prueba mayor del amor de Dios.",
    opciones: ["Romanos 5:8", "Romanos 5:1", "Romanos 5:12", "Romanos 5:21"],
    respuesta: "Romanos 5:8",
    explicacion: "Romanos 5:8 — 'Mas Dios muestra su amor para con nosotros, en que siendo aún pecadores, Cristo murió por nosotros.'"
  },
  {
    pregunta: "Cita el versículo donde Jesús dice a Nicodemo qué es necesario para ver el reino de Dios.",
    opciones: ["Juan 3:3", "Juan 3:16", "Juan 1:12", "Juan 14:6"],
    respuesta:  "Juan 3:3",
    explicacion: "Juan 3:3 — 'De cierto, de cierto te digo, que el que no naciere de nuevo, no puede ver el reino de Dios.'"
  },
  {
    pregunta: "¿Qué significa 'nacer de nuevo'?",
    opciones:  [
      "Experimentar la regeneración del Espíritu",
      "Ser bautizado",
      "Ir a la iglesia",
      "Leer la Biblia"
    ],
    respuesta: "Experimentar la regeneración del Espíritu",
    explicacion:  "Juan 3:4-6; 2 Corintios 5:17 — Nacer de nuevo es ser regenerado por el Espíritu Santo."
  },
  {
    pregunta: "Cita el versículo que contrasta el resultado del pecado con la gracia de Dios.",
    opciones: ["Romanos 6:23", "Romanos 3:23", "Romanos 5:8", "Romanos 8:1"],
    respuesta: "Romanos 6:23",
    explicacion: "Romanos 6:23 — 'Porque la paga del pecado es muerte, mas la dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro.'"
  },
  {
    pregunta: "¿Cuál es la voluntad de Dios con respecto a la salvación?",
    opciones: [
      "Que todos los hombres sean salvos",
      "Que solo algunos sean salvos",
      "Que los buenos sean salvos",
      "Que los religiosos sean salvos"
    ],
    respuesta: "Que todos los hombres sean salvos",
    explicacion: "1 Timoteo 2:4 — Dios quiere que todos sean salvos y conozcan la verdad."
  },
  {
    pregunta: "¿Cuál es el único pecado que no será perdonado?",
    opciones: [
      "Blasfemar contra el Espíritu Santo",
      "Mentir",
      "Robar",
      "Matar"
    ],
    respuesta: "Blasfemar contra el Espíritu Santo",
    explicacion: "Marcos 3:29-30 — La blasfemia contra el Espíritu Santo no tiene perdón."
  },
  {
    pregunta: "¿A quién resiste Dios y a quién da gracia?",
    opciones:  [
      "Resiste a los soberbios y da gracia a los humildes",
      "Resiste a los pecadores",
      "Resiste a los incrédulos",
      "Da gracia a todos"
    ],
    respuesta: "Resiste a los soberbios y da gracia a los humildes",
    explicacion: "Santiago 4:6 — Dios resiste a los soberbios y da gracia a los humildes."
  },
  {
    pregunta: "En la parábola del fariseo y el publicano, ¿cómo oró el publicano?",
    opciones:  [
      "Dios, ten misericordia de mí, pecador",
      "Gracias por mi bondad",
      "Ayúdame a ser mejor",
      "Bendice mi vida"
    ],
    respuesta: "Dios, ten misericordia de mí, pecador",
    explicacion: "Lucas 18:13 — El publicano oró humildemente pidiendo misericordia."
  },
  {
    pregunta: "Cita las palabras del hijo pródigo a su padre al regresar.",
    opciones: [
      "Padre, he pecado contra el cielo y contra ti",
      "Padre, dame mi herencia",
      "Padre, perdóname",
      "Padre, te extrañé"
    ],
    respuesta: "Padre, he pecado contra el cielo y contra ti",
    explicacion: "Lucas 15:21 — El hijo pródigo reconoció su pecado con humildad."
  },
  {
    pregunta: "¿Qué importancia tiene la sangre de Jesucristo para nuestra salvación?",
    opciones: [
      "Sin derramamiento de sangre no hay remisión de pecados",
      "Es simbólica",
      "Es secundaria",
      "Es opcional"
    ],
    respuesta: "Sin derramamiento de sangre no hay remisión de pecados",
    explicacion: "Hebreos 9:22 — Sin derramamiento de sangre no hay perdón de pecados."
  },
  {
    pregunta: "¿Qué significa 'expiación vicaria' de Jesucristo?",
    opciones: [
      "Que Él sufrió nuestro castigo en la cruz",
      "Que fue un mártir",
      "Que fue un ejemplo",
      "Que fue un profeta"
    ],
    respuesta: "Que Él sufrió nuestro castigo en la cruz",
    explicacion: "1 Pedro 2:24 — Jesús llevó nuestros pecados en su cuerpo en la cruz."
  },
  {
    pregunta: "Cita el versículo de Romanos 1 que expresa el poder del evangelio.",
    opciones: ["Romanos 1:16", "Romanos 1:1", "Romanos 1:7", "Romanos 1:20"],
    respuesta: "Romanos 1:16",
    explicacion: "Romanos 1:16 — 'Porque no me avergüenzo del evangelio, porque es poder de Dios para salvación a todo aquel que cree.'"
  },
  {
    pregunta: "Cita el versículo de Efesios 2 que dice cómo ser salvos.",
    opciones: ["Efesios 2:8", "Efesios 2:1", "Efesios 2:10", "Efesios 2:19"],
    respuesta: "Efesios 2:8",
    explicacion: "Efesios 2:8 — 'Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios. '"
  },
  {
    pregunta: "¿Qué significa el término 'adopción' en nuestra salvación?",
    opciones: [
      "Que nos han sido restaurados los privilegios de ser hijos de Dios",
      "Que somos adoptados por la iglesia",
      "Que somos aceptados por Dios",
      "Que somos creados de nuevo"
    ],
    respuesta: "Que nos han sido restaurados los privilegios de ser hijos de Dios",
    explicacion: "Romanos 8:15-17 — La adopción nos restaura como hijos de Dios con derecho a la herencia eterna."
  },
  {
    pregunta: "Si somos salvos por gracia, ¿por qué debemos hacer buenas obras?",
    opciones: [
      "No para ser salvos, sino porque ya lo somos",
      "Para ganar la salvación",
      "Para impresionar a otros",
      "Porque es obligatorio"
    ],
    respuesta: "No para ser salvos, sino porque ya lo somos",
    explicacion: "Efesios 2:10 — Hacemos buenas obras como fruto de nuestra salvación y para mostrar amor a Dios."
  },
  {
    pregunta: "Cita el versículo que menciona las tres virtudes cristianas más importantes.",
    opciones: ["1 Corintios 13:13", "1 Corintios 13:1", "1 Corintios 13:4", "1 Corintios 13:8"],
    respuesta: "1 Corintios 13:13",
    explicacion: "1 Corintios 13:13 — 'Y ahora permanecen la fe, la esperanza y el amor, estos tres; pero el mayor de ellos es el amor. '"
  },
  {
    pregunta: "Según Hebreos 11:6, ¿qué debe creer el hombre que se acerca a Dios?",
    opciones: [
      "Que Dios existe y que recompensa a los que lo buscan",
      "Que Dios es amor",
      "Que Dios es poderoso",
      "Que Dios perdona"
    ],
    respuesta: "Que Dios existe y que recompensa a los que lo buscan",
    explicacion: "Hebreos 11:6 — Es necesario creer que Dios existe y que recompensa a quienes lo buscan."
  },
  {
    pregunta: "Cita el mandamiento que según Jesús es el más importante.",
    opciones: ["Marcos 12:30", "Marcos 12:31", "Mateo 22:37", "Juan 13:34"],
    respuesta: "Marcos 12:30",
    explicacion: "Marcos 12:30 — 'Y amarás al Señor tu Dios con todo tu corazón, y con toda tu alma, y con toda tu mente y con todas tus fuerzas. '"
  },
  {
    pregunta: "Cita el segundo mandamiento más importante según Jesús.",
    opciones: ["Marcos 12:31", "Marcos 12:30", "Mateo 22:39", "Juan 13:34"],
    respuesta: "Marcos 12:31",
    explicacion: "Marcos 12:31 — 'Amarás a tu prójimo como a ti mismo.  No hay otro mandamiento mayor que éstos.'"
  },
  {
    pregunta: "Cita el versículo donde Jesús enseña la mayor muestra de amor.",
    opciones: ["Juan 15:13", "Juan 3:16", "Juan 13:34", "Juan 14:15"],
    respuesta: "Juan 15:13",
    explicacion: "Juan 15:13 — 'Nadie tiene mayor amor que este, que uno ponga su vida por sus amigos.'"
  },
  {
    pregunta: "Cita las instrucciones de Jesús para mostrar nuestro amor por Él.",
    opciones: ["Juan 14:15", "Juan 3:16", "Juan 13:34", "Juan 15:12"],
    respuesta: "Juan 14:15",
    explicacion: "Juan 14:15 — 'Si me amáis, guardad mis mandamientos. '"
  },
  {
    pregunta: "Cita el versículo de Juan 13 que expresa la evidencia de que somos discípulos de Cristo.",
    opciones: ["Juan 13:35", "Juan 13:34", "Juan 13:15", "Juan 13:20"],
    respuesta: "Juan 13:35",
    explicacion: "Juan 13:35 — 'En esto conocerán todos que sois mis discípulos, si tuviereis amor los unos con los otros.'"
  },
  {
    pregunta: "Cita el versículo de 1 Juan que menciona la necesidad de que un creyente muestre amor.",
    opciones: ["1 Juan 4:8", "1 Juan 1:9", "1 Juan 3:16", "1 Juan 5:3"],
    respuesta:  "1 Juan 4:8",
    explicacion: "1 Juan 4:8 — 'El que no ama, no ha conocido a Dios; porque Dios es amor.'"
  },
  {
    pregunta: "¿Qué tan necesario es vivir una vida en paz y santidad?",
    opciones:  [
      "Sin santidad nadie verá al Señor",
      "Es opcional",
      "Es recomendable",
      "Es secundario"
    ],
    respuesta: "Sin santidad nadie verá al Señor",
    explicacion: "Hebreos 12:14 — A menos que vivamos en paz y santidad no podremos ver al Señor."
  },
  {
    pregunta: "¿Por qué debemos tener cuidado de lo que pensamos?",
    opciones:  [
      "Porque llegamos a ser lo que pensamos",
      "Porque Dios nos juzga",
      "Porque otros nos ven",
      "Porque es pecado"
    ],
    respuesta: "Porque llegamos a ser lo que pensamos",
    explicacion: "Proverbios 23:7 — Como piensa el hombre en su corazón, así es él."
  },
  {
    pregunta: "¿Por qué debe el creyente mantenerse puro en cuerpo y espíritu?",
    opciones: [
      "Porque nuestro cuerpo es templo del Espíritu Santo",
      "Para verse bien",
      "Para ser aceptado",
      "Porque es la ley"
    ],
    respuesta:  "Porque nuestro cuerpo es templo del Espíritu Santo",
    explicacion:  "1 Corintios 6:19-20 — Nuestro cuerpo y espíritu son templo del Espíritu Santo."
  },
  {
    pregunta:  "Cita lo que dice Santiago que debemos hacer para no engañarnos.",
    opciones: [
      "Sed hacedores de la palabra, no solo oidores",
      "Orar siempre",
      "Ayunar",
      "Dar ofrendas"
    ],
    respuesta: "Sed hacedores de la palabra, no solo oidores",
    explicacion:  "Santiago 1:22 — 'Pero sed hacedores de la palabra, y no tan solamente oidores, engañándoos a vosotros mismos.'"
  },
  {
    pregunta: "¿Por qué fueron considerados nobles los judíos en Berea?",
    opciones: [
      "Porque escudriñaban las Escrituras cada día",
      "Porque eran ricos",
      "Porque eran educados",
      "Porque eran líderes"
    ],
    respuesta: "Porque escudriñaban las Escrituras cada día",
    explicacion: "Hechos 17:10-12 — Recibieron la palabra con solicitud, escudriñando cada día las Escrituras."
  },
  {
    pregunta: "Cita el versículo de 1 Tesalonicenses 5 que explica cuándo debe el creyente dar gracias.",
    opciones: ["1 Tesalonicenses 5:18", "1 Tesalonicenses 5:16", "1 Tesalonicenses 5:17", "1 Tesalonicenses 5:19"],
    respuesta: "1 Tesalonicenses 5:18",
    explicacion: "1 Tesalonicenses 5:18 — 'Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.'"
  },
  {
    pregunta: "Según Eclesiastés 12:1, ¿cuándo debe uno empezar a buscar a Dios?",
    opciones: [
      "En los días de su juventud",
      "En la vejez",
      "En la madurez",
      "En cualquier momento"
    ],
    respuesta: "En los días de su juventud",
    explicacion: "Eclesiastés 12:1 — Debe acordarse de Dios en los días de su juventud."
  },
  {
    pregunta: "Cita el versículo con las palabras de Pablo a Timoteo acerca de la verdadera prosperidad.",
    opciones: ["1 Timoteo 6:6", "1 Timoteo 6:10", "1 Timoteo 6:17", "1 Timoteo 6:12"],
    respuesta: "1 Timoteo 6:6",
    explicacion: "1 Timoteo 6:6 — 'Pero gran ganancia es la piedad acompañada de contentamiento.'"
  },
  {
    pregunta: "Cita la 'regla de oro'.",
    opciones: ["Mateo 7:12", "Mateo 5:16", "Mateo 6:33", "Mateo 22:37"],
    respuesta:  "Mateo 7:12",
    explicacion: "Mateo 7:12 — 'Así que, todas las cosas que queráis que los hombres hagan con vosotros, así también haced vosotros con ellos. '"
  },
  {
    pregunta: "Cita el versículo de Filipenses que expresa la actitud del creyente hacia la vida y la muerte.",
    opciones: ["Filipenses 1:21", "Filipenses 4:13", "Filipenses 2:13", "Filipenses 3:14"],
    respuesta: "Filipenses 1:21",
    explicacion: "Filipenses 1:21 — 'Porque para mí el vivir es Cristo, y el morir es ganancia.'"
  },
  {
    pregunta: "Cita la regla de Proverbios para evitar problemas con los demás.",
    opciones: ["Proverbios 15:1", "Proverbios 3:5", "Proverbios 16:3", "Proverbios 22:6"],
    respuesta: "Proverbios 15:1",
    explicacion: "Proverbios 15:1 — 'La blanda respuesta quita la ira; mas la palabra áspera hace subir el furor.'"
  },
  {
    pregunta: "¿Cómo debemos considerar a los profesores, policía y funcionarios del gobierno?",
    opciones: [
      "Debemos respetarlos porque la autoridad civil fue establecida por Dios",
      "Debemos obedecerlos siempre",
      "Debemos temerles",
      "Debemos ignorarlos"
    ],
    respuesta: "Debemos respetarlos porque la autoridad civil fue establecida por Dios",
    explicacion: "Romanos 13:1-2 — La autoridad civil ha sido establecida por Dios."
  },
  {
    pregunta: "¿Cómo debemos considerar a nuestros maestros y líderes de la iglesia?",
    opciones: [
      "Debemos obedecerlos porque son responsables ante Dios por nuestras almas",
      "Debemos temerles",
      "Debemos cuestionarlos",
      "Debemos ignorarlos"
    ],
    respuesta: "Debemos obedecerlos porque son responsables ante Dios por nuestras almas",
    explicacion: "Hebreos 13:17 — Son responsables ante Dios por nuestras almas."
  },
  {
    pregunta:  "¿Qué significa interceder? ",
    opciones: [
      "Orar a Dios a favor de otros",
      "Ayudar económicamente",
      "Aconsejar",
      "Predicar"
    ],
    respuesta: "Orar a Dios a favor de otros",
    explicacion: "Interceder es orar a Dios a favor de otros."
  },
  {
    pregunta: "¿Quiénes interceden a favor del creyente?",
    opciones: [
      "El Espíritu Santo y Jesucristo",
      "Los ángeles",
      "Los santos",
      "Los pastores"
    ],
    respuesta: "El Espíritu Santo y Jesucristo",
    explicacion: "Romanos 8:26-27, 34 — El Espíritu Santo y Jesucristo interceden por nosotros."
  },
  {
    pregunta: "Según Romanos 8:26, ¿por qué el Espíritu Santo intercede por nosotros?",
    opciones: [
      "Porque no sabemos qué pedir como conviene",
      "Porque somos débiles",
      "Porque somos pecadores",
      "Porque Dios lo ordena"
    ],
    respuesta: "Porque no sabemos qué pedir como conviene",
    explicacion: "Romanos 8:26 — No sabemos qué pedir como conviene, por eso el Espíritu intercede."
  },
  {
    pregunta: "¿Por qué no debe un creyente contraer matrimonio con un incrédulo?",
    opciones: [
      "Porque no debemos unirnos en yugo desigual",
      "Porque está prohibido",
      "Porque es pecado",
      "Porque no funciona"
    ],
    respuesta: "Porque no debemos unirnos en yugo desigual",
    explicacion:  "2 Corintios 6:14-15 — No debemos unirnos en yugo desigual con un incrédulo."
  },
  {
    pregunta:  "¿Cuándo la tentación se convierte en pecado?",
    opciones: [
      "Al ceder a la tentación",
      "Al pensar en ella",
      "Al verla",
      "Al hablar de ella"
    ],
    respuesta: "Al ceder a la tentación",
    explicacion:  "Santiago 1:12-15 — La tentación se convierte en pecado cuando cedemos a ella."
  }
];

// --- Espíritu Santo (395–410) ---
// --- Espíritu Santo (395–415) ---
const preguntasEspiritu = [
  {
    pregunta: "¿Cuáles son las tres clases de tentaciones comunes a toda persona?",
    opciones:  [
      "Los deseos de la carne, los deseos de los ojos y la vanagloria de la vida",
      "Mentir, robar y matar",
      "Orgullo, avaricia y envidia",
      "Pereza, gula y soberbia"
    ],
    respuesta: "Los deseos de la carne, los deseos de los ojos y la vanagloria de la vida",
    explicacion: "1 Juan 2:16 — 'Porque todo lo que hay en el mundo, los deseos de la carne, los deseos de los ojos y la vanagloria de la vida, no proviene del Padre, sino del mundo. '"
  },
  {
    pregunta: "¿Cuáles son las tres fuentes principales de la tentación?",
    opciones: ["Satanás, el mundo y los propios malos deseos", "La carne, la ley y el pecado", "El orgullo, la avaricia y la envidia", "El hombre, la mujer y el niño"],
    respuesta: "Satanás, el mundo y los propios malos deseos",
    explicacion: "Mateo 4:1; Marcos 4:17-19; Santiago 1:14-15 — La tentación proviene de Satanás, el mundo y nuestros propios malos deseos."
  },
  {
    pregunta: "En el proceso de la creación, ¿qué se movía sobre la faz de las aguas?",
    opciones: ["El Espíritu de Dios", "Los ángeles", "El viento", "La luz"],
    respuesta: "El Espíritu de Dios",
    explicacion: "Génesis 1:2 — 'El Espíritu de Dios se movía sobre la faz de las aguas.'"
  },
  {
    pregunta:  "¿Qué tres cosas dijo Jesús que el Espíritu Santo convencería al mundo?",
    opciones:  ["Pecado, justicia y juicio", "Amor, fe y esperanza", "Verdad, gracia y misericordia", "Poder, gloria y honra"],
    respuesta: "Pecado, justicia y juicio",
    explicacion: "Juan 16:8-11 — El Espíritu Santo convencerá al mundo de pecado, justicia y juicio."
  },
  {
    pregunta:  "¿Por qué el Espíritu Santo convence al mundo de pecado? ",
    opciones: ["Porque no creen en Jesús", "Porque pecan mucho", "Porque no oran", "Porque no leen la Biblia"],
    respuesta: "Porque no creen en Jesús",
    explicacion: "Juan 16:9 — 'De pecado, por cuanto no creen en mí. '"
  },
  {
    pregunta: "¿A quién glorifica el Espíritu Santo?",
    opciones: ["A Jesús", "Al Padre", "A los creyentes", "A los ángeles"],
    respuesta: "A Jesús",
    explicacion: "Juan 16:14 — 'Él me glorificará, porque tomará de lo mío y os lo hará saber.'"
  },
  {
    pregunta: "¿A qué guía el Espíritu Santo al creyente?",
    opciones: ["A toda verdad", "A la prosperidad", "A la obediencia", "A la santidad"],
    respuesta: "A toda verdad",
    explicacion: "Juan 16:13 — 'Él os guiará a toda verdad. '"
  },
  {
    pregunta: "Cuando venga el Espíritu Santo, ¿qué nos hará saber?",
    opciones:  ["Las cosas que habrán de venir", "El futuro de Israel", "El día del rapto", "El fin del mundo"],
    respuesta:  "Las cosas que habrán de venir",
    explicacion: "Juan 16:13 — 'Y os anunciará las cosas que habrán de venir. '"
  },
  {
    pregunta: "¿Qué papel desempeña el Espíritu Santo en la salvación?",
    opciones:  ["Convence de pecado y transforma al pecador arrepentido", "Da prosperidad", "Enseña a orar", "Protege de enemigos"],
    respuesta: "Convence de pecado y transforma al pecador arrepentido",
    explicacion: "Juan 16:8; Tito 3:5 — El Espíritu Santo convence de pecado y regenera al creyente."
  },
  {
    pregunta: "¿Mora el Espíritu Santo en cada creyente?",
    opciones: ["Sí", "No", "Solo en los pastores", "Solo en los profetas"],
    respuesta: "Sí",
    explicacion: "Romanos 8:9 — 'Si alguno no tiene el Espíritu de Cristo, no es de él.'"
  },
  {
    pregunta: "¿Qué dijo Pablo a los Efesios que es las arras de nuestra herencia celestial?",
    opciones:  ["El Espíritu Santo de la promesa", "La fe", "El amor", "La esperanza"],
    respuesta: "El Espíritu Santo de la promesa",
    explicacion: "Efesios 1:13-14 — El Espíritu Santo es las arras de nuestra herencia."
  },
  {
    pregunta: "¿Por qué subrayó Jesús que era necesario que Él se fuera?",
    opciones:  ["Para que pudiera venir el Espíritu Santo", "Para cumplir la ley", "Para morir en la cruz", "Para resucitar"],
    respuesta:  "Para que pudiera venir el Espíritu Santo",
    explicacion: "Juan 16:7 — 'Os conviene que yo me vaya; porque si no me fuera, el Consolador no vendría a vosotros. '"
  },
  {
    pregunta: "Cita el versículo de Zacarías que enseña cómo Dios desea que hagamos su obra.",
    opciones: ["Zacarías 4:6", "Juan 3:16", "Mateo 28:19", "Hechos 1:8"],
    respuesta: "Zacarías 4:6",
    explicacion: "Zacarías 4:6 — 'No con ejército, ni con fuerza, sino con mi Espíritu, ha dicho Jehová de los ejércitos.'"
  },
  {
    pregunta: "¿Cuándo los creyentes recibieron por primera vez el bautismo en el Espíritu Santo?",
    opciones: ["El Día de Pentecostés", "En el monte Sinaí", "En el Jordán", "En el templo"],
    respuesta: "El Día de Pentecostés",
    explicacion: "Hechos 2:1-4 — Los discípulos fueron llenos del Espíritu Santo en Pentecostés."
  },
  {
    pregunta:  "Cita el versículo de Hechos 2 que describe lo que sucedió cuando los discípulos recibieron el bautismo en el Espíritu Santo.",
    opciones: ["Hechos 2:4", "Hechos 2:1", "Hechos 2:10", "Hechos 2:20"],
    respuesta: "Hechos 2:4",
    explicacion: "Hechos 2:4 — 'Y fueron todos llenos del Espíritu Santo, y comenzaron a hablar en otras lenguas. '"
  },
  {
    pregunta: "¿Qué estaban haciendo los discípulos de Jesús cuando fueron llenos del Espíritu Santo?",
    opciones: ["Orando unánimes", "Predicando", "Ayunando", "Cantando"],
    respuesta: "Orando unánimes",
    explicacion: "Lucas 24:53; Hechos 1:14 — Estaban unánimes en oración, alabando y bendiciendo a Dios."
  },
  {
    pregunta: "Cita las palabras de Pedro cuando le preguntaron qué debían hacer después de oír su mensaje.",
    opciones: [
      "Arrepentíos y bautícese cada uno en el nombre de Jesucristo",
      "Creed en el Señor Jesús",
      "Seguid mis enseñanzas",
      "Orad sin cesar"
    ],
    respuesta: "Arrepentíos y bautícese cada uno en el nombre de Jesucristo",
    explicacion: "Hechos 2:38 — 'Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del Espíritu Santo.'"
  },
  {
    pregunta: "¿Es la experiencia del bautismo en el Espíritu Santo la misma que la de la salvación?",
    opciones:  ["No", "Sí", "Depende", "A veces"],
    respuesta:  "No",
    explicacion: "El bautismo en el Espíritu Santo es una experiencia posterior a la salvación."
  },
  {
    pregunta:  "¿Cuál es el propósito principal del bautismo en el Espíritu Santo? ",
    opciones: [
      "Darnos poder para testificar",
      "Salvarnos",
      "Santificarnos",
      "Darnos conocimiento"
    ],
    respuesta:  "Darnos poder para testificar",
    explicacion:  "Hechos 1:8 — El bautismo en el Espíritu Santo nos da poder para ser testigos."
  },
  {
    pregunta: "¿Cuál es la evidencia física inicial del bautismo en el Espíritu Santo?",
    opciones: [
      "El hablar en otras lenguas",
      "El gozo",
      "El llanto",
      "La paz"
    ],
    respuesta: "El hablar en otras lenguas",
    explicacion: "Hechos 2:4; 10:44-46; 19:6 — La evidencia inicial es hablar en otras lenguas."
  },
  {
    pregunta: "¿Por qué creemos que hablar en lenguas es la evidencia inicial del bautismo en el Espíritu Santo?",
    opciones: [
      "Porque era la norma en la Iglesia neotestamentaria",
      "Porque es tradición",
      "Porque es obligatorio",
      "Porque lo dijo Pablo"
    ],
    respuesta: "Porque era la norma en la Iglesia neotestamentaria",
    explicacion: "Hechos 2:4; 10:44-46; 19:6 — Era la norma en la iglesia del Nuevo Testamento."
  }
];

// --- Iglesia (416–440) ---

// --- Iglesia (416–446) ---
const preguntasIglesia = [
  {
    pregunta: "¿Qué es la Iglesia universal?",
    opciones: [
      "El conjunto de los verdaderos creyentes en Cristo de todo lugar y época",
      "Un templo local",
      "Una denominación específica",
      "Una organización humana"
    ],
    respuesta: "El conjunto de los verdaderos creyentes en Cristo de todo lugar y época",
    explicacion: "Efesios 4:4-6 — La Iglesia universal es el conjunto de los verdaderos creyentes en Cristo."
  },
  {
    pregunta: "Según Pablo, ¿qué tres cosas caracterizan al reino de Dios?",
    opciones: ["Justicia, paz y gozo en el Espíritu Santo", "Fe, esperanza y amor", "Poder, gloria y honra", "Oración, ayuno y servicio"],
    respuesta: "Justicia, paz y gozo en el Espíritu Santo",
    explicacion: "Romanos 14:17 — El reino de Dios es justicia, paz y gozo en el Espíritu Santo."
  },
  {
    pregunta: "¿Quién es la cabeza de la Iglesia?",
    opciones: ["Jesucristo", "Pedro", "Pablo", "El Espíritu Santo"],
    respuesta: "Jesucristo",
    explicacion: "Efesios 5:23 — Jesucristo es la cabeza de la Iglesia."
  },
  {
    pregunta: "¿Quién es el fundamento de la Iglesia?",
    opciones: ["Jesucristo", "Pedro", "Pablo", "La fe"],
    respuesta: "Jesucristo",
    explicacion: "1 Corintios 3:11 — Jesucristo es el único fundamento de la Iglesia."
  },
  {
    pregunta: "¿Quiénes son los santos? ",
    opciones: ["Todo aquel que cree en Jesucristo", "Los apóstoles", "Los profetas", "Los mártires"],
    respuesta:  "Todo aquel que cree en Jesucristo",
    explicacion: "1 Corintios 1:2 — Los santos son todos los que creen en Jesucristo."
  },
  {
    pregunta: "Cita el versículo de Romanos 12 que compara a la Iglesia con un cuerpo.",
    opciones: ["Romanos 12:5", "Romanos 12:1", "Romanos 12:10", "Romanos 12:20"],
    respuesta: "Romanos 12:5",
    explicacion: "Romanos 12:5 — 'Así nosotros, siendo muchos, somos un cuerpo en Cristo, y todos miembros los unos de los otros.'"
  },
  {
    pregunta: "¿Quién edifica la Iglesia?",
    opciones: ["Jesucristo", "Pedro", "Pablo", "Los apóstoles"],
    respuesta: "Jesucristo",
    explicacion: "Mateo 16:18 — Jesús dijo: 'Edificaré mi Iglesia. '"
  },
  {
    pregunta: "Cita el versículo que enseña el poder de la oración unida.",
    opciones: ["Mateo 18:19", "Juan 3:16", "Hechos 2:4", "Romanos 8:28"],
    respuesta: "Mateo 18:19",
    explicacion: "Mateo 18:19 — 'Si dos de vosotros se pusieren de acuerdo en la tierra acerca de cualquiera cosa que pidieren, les será hecho. '"
  },
  {
    pregunta: "Cita el versículo que enseña la misión de la Iglesia.",
    opciones: ["Marcos 16:15", "Mateo 28:19", "Hechos 1:8", "Juan 13:35"],
    respuesta:  "Marcos 16:15",
    explicacion: "Marcos 16:15 — 'Id por todo el mundo y predicad el evangelio a toda criatura.'"
  },
  {
    pregunta: "¿A qué propósito quiere Dios que se dedique su casa?",
    opciones: ["A la oración", "A la enseñanza", "A la música", "A la convivencia"],
    respuesta:  "A la oración",
    explicacion: "Mateo 21:13 — 'Mi casa será llamada casa de oración.'"
  },
  {
    pregunta: "¿Para qué da Dios ministros a la Iglesia?",
    opciones: ["Para la edificación del Cuerpo de Cristo", "Para gobernar", "Para administrar", "Para enseñar filosofía"],
    respuesta: "Para la edificación del Cuerpo de Cristo",
    explicacion: "Efesios 4:11-12 — Dios dio ministros para edificar el cuerpo de Cristo."
  },
  {
    pregunta:  "¿Qué significa ser llamado al ministerio?",
    opciones: ["Recibir una impresión especial del Espíritu Santo", "Ser elegido por votación", "Ser descendiente de sacerdotes", "Ser designado por el pueblo"],
    respuesta: "Recibir una impresión especial del Espíritu Santo",
    explicacion: "Isaías 6:8; Efesios 4:11 — Ser llamado al ministerio es recibir un llamado del Espíritu Santo."
  },
  {
    pregunta: "¿Cómo debe sustentarse económicamente una iglesia?",
    opciones:  ["Por medio de diezmos y ofrendas", "Por donaciones externas", "Por impuestos", "Por ventas"],
    respuesta: "Por medio de diezmos y ofrendas",
    explicacion:  "Números 18:21 — La iglesia se sustenta con diezmos y ofrendas."
  },
  {
    pregunta: "¿Qué es el diezmo?",
    opciones:  ["La décima parte de nuestras ganancias", "Una ofrenda voluntaria", "Un impuesto", "Un regalo"],
    respuesta: "La décima parte de nuestras ganancias",
    explicacion: "Levítico 27:30-32 — El diezmo es la décima parte de nuestras ganancias y pertenece a Dios."
  },
  {
    pregunta: "¿Quién fue la primera persona en la Biblia que pagó diezmos y a quién se los pagó?",
    opciones: ["Abraham a Melquisedec", "Jacob a Dios", "Moisés al sacerdote Aarón", "David al templo"],
    respuesta: "Abraham a Melquisedec",
    explicacion: "Génesis 14:18-20 — Abraham dio diezmos a Melquisedec."
  },
  {
    pregunta: "¿Qué es una ofrenda? ",
    opciones: ["Algo aparte del diezmo dado voluntariamente", "La décima parte de las ganancias", "Un impuesto", "Un regalo obligatorio"],
    respuesta: "Algo aparte del diezmo dado voluntariamente",
    explicacion: "Éxodo 35:29; Romanos 15:26 — Una ofrenda es algo voluntario dado a Dios."
  },
  {
    pregunta: "¿Por qué los creyentes se reúnen el primer día de la semana en vez del séptimo?",
    opciones: ["Porque Jesús resucitó el primer día", "Porque era tradición judía", "Porque era más cómodo", "Porque lo ordenó Pablo"],
    respuesta: "Porque Jesús resucitó el primer día",
    explicacion: "Mateo 28:1-6 — Jesús resucitó el primer día de la semana."
  },
  {
    pregunta: "¿Cuáles son las dos ordenanzas de la Iglesia?",
    opciones: ["El bautismo en agua y la Santa Cena", "El diezmo y la oración", "La adoración y la alabanza", "El ayuno y la oración"],
    respuesta: "El bautismo en agua y la Santa Cena",
    explicacion: "Mateo 28:19; 1 Corintios 11:24-25 — Las ordenanzas son el bautismo en agua y la Santa Cena."
  },
  {
    pregunta:  "¿Qué simboliza el bautismo en agua?",
    opciones: ["Un testimonio público de nueva vida en Cristo", "Un rito cultural", "Una tradición judía", "Un símbolo de limpieza física"],
    respuesta: "Un testimonio público de nueva vida en Cristo",
    explicacion: "Colosenses 2:12 — El bautismo simboliza morir al pecado y resucitar con Cristo."
  },
  {
    pregunta: "¿Quién debe ser bautizado en agua?",
    opciones:  ["Cada persona que cree en Jesucristo", "Solo los niños", "Solo los pastores", "Solo los judíos"],
    respuesta:  "Cada persona que cree en Jesucristo",
    explicacion: "Hechos 8:12 — Todo el que cree en Jesucristo debe ser bautizado."
  },
  {
    pregunta: "¿Cuál es el método correcto para bautizar en agua?",
    opciones:  ["Por inmersión", "Por aspersión", "Por rociar agua", "Por palabras"],
    respuesta: "Por inmersión",
    explicacion: "Marcos 1:9-10; Hechos 8:38 — El bautismo se realiza por inmersión."
  },
  {
    pregunta: "¿En el nombre de quién dijo Jesús que debe ser bautizado el creyente?",
    opciones: [
      "En el nombre del Padre, del Hijo y del Espíritu Santo",
      "En el nombre de Jesús",
      "En el nombre del Espíritu Santo",
      "En el nombre de Dios"
    ],
    respuesta: "En el nombre del Padre, del Hijo y del Espíritu Santo",
    explicacion: "Mateo 28:19 — 'Bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo. '"
  },
  {
    pregunta: "¿Qué representan el pan y el fruto de la vid que se usan durante la Santa Cena?",
    opciones: [
      "El cuerpo y la sangre de Cristo",
      "La fe y la esperanza",
      "La vida y la muerte",
      "El amor y la obediencia"
    ],
    respuesta: "El cuerpo y la sangre de Cristo",
    explicacion: "1 Corintios 11:23-25 — El pan representa el cuerpo de Cristo y el fruto de la vid su sangre."
  },
  {
    pregunta: "Cita el versículo de 1 Corintios en el que Pablo explica cuál es el propósito de la Santa Cena.",
    opciones: ["1 Corintios 11:26", "1 Corintios 11:10", "1 Corintios 11:5", "1 Corintios 11:30"],
    respuesta: "1 Corintios 11:26",
    explicacion: "1 Corintios 11:26 — 'Todas las veces que comiereis este pan y bebiereis esta copa, la muerte del Señor anunciáis hasta que él venga.'"
  },
  {
    pregunta: "Durante la celebración de la Santa Cena, ¿qué debe hacer cada uno?",
    opciones: [
      "Examinarse a sí mismo",
      "Ayunar",
      "Dar testimonio",
      "Predicar"
    ],
    respuesta:  "Examinarse a sí mismo",
    explicacion: "1 Corintios 11:28 — 'Por tanto, pruébese cada uno a sí mismo, y coma así del pan, y beba de la copa.'"
  },
  {
    pregunta: "¿Cómo entró la muerte al mundo?",
    opciones:  ["Por el pecado", "Por la ley", "Por la ignorancia", "Por la desobediencia parcial"],
    respuesta: "Por el pecado",
    explicacion: "Romanos 5:12 — 'Por cuanto el pecado entró en el mundo por un hombre, y por el pecado la muerte. '"
  },
  {
    pregunta: "¿Qué profetizó Isaías con respecto al poder de Jesús para sanar?",
    opciones:  [
      "Que Él mismo tomó nuestras enfermedades y llevó nuestras dolencias",
      "Que sanaría a todos",
      "Que vendría un médico",
      "Que no habría más enfermedades"
    ],
    respuesta: "Que Él mismo tomó nuestras enfermedades y llevó nuestras dolencias",
    explicacion: "Isaías 53:4; Mateo 8:17 — Jesús tomó nuestras enfermedades y llevó nuestras dolencias."
  },
  {
    pregunta: "¿Con qué propósito hacía milagros Jesús?",
    opciones: [
      "Para mostrar que era aprobado por Dios",
      "Para impresionar",
      "Para ganar seguidores",
      "Para demostrar poder"
    ],
    respuesta: "Para mostrar que era aprobado por Dios",
    explicacion: "Hechos 2:22 — Los milagros mostraban que Jesús era aprobado por Dios."
  },
  {
    pregunta: "¿Qué lección nos enseña el libro de Job? ",
    opciones: [
      "Que no todas las desgracias ocurren como castigo por algún pecado",
      "Que Dios castiga a todos",
      "Que el sufrimiento es por pecado",
      "Que debemos quejarnos"
    ],
    respuesta:  "Que no todas las desgracias ocurren como castigo por algún pecado",
    explicacion: "Job 2:3 — No todas las desgracias son castigo por pecado."
  },
  {
    pregunta: "¿Qué enseña Santiago que se debe hacer si está enfermo?",
    opciones: [
      "Pedir a los líderes de la iglesia que nos unjan y oren",
      "Ir al médico solamente",
      "Ayunar",
      "Resignarse"
    ],
    respuesta: "Pedir a los líderes de la iglesia que nos unjan y oren",
    explicacion: "Santiago 5:14-16 — Debemos pedir a los ancianos que nos unjan con aceite y oren para que Dios nos sane."
  },
  {
    pregunta: "¿Cuál es la esperanza bienaventurada del creyente?",
    opciones: [
      "El regreso de Jesucristo",
      "Ir al cielo",
      "La prosperidad",
      "La paz mundial"
    ],
    respuesta: "El regreso de Jesucristo",
    explicacion: "Tito 2:13 — La esperanza bienaventurada es el regreso de Jesucristo."
  }
];

// --- Escatología (447–480) ---
// --- Escatología (447–480) ---
const preguntasEscatologia = [
  {
    pregunta: "¿Qué significa el rapto de la Iglesia?",
    opciones: [
      "Cuando Cristo regresará para llevar a todos los verdaderos creyentes",
      "Cuando los ángeles vendrán por los santos",
      "Cuando la Iglesia se oculta",
      "Cuando los creyentes mueren"
    ],
    respuesta: "Cuando Cristo regresará para llevar a todos los verdaderos creyentes",
    explicacion: "1 Tesalonicenses 4:16-17 — El rapto es cuando Cristo vendrá por los creyentes, vivos y muertos."
  },
  {
    pregunta: "¿Quién sabe cuándo ocurrirá el rapto?",
    opciones: ["Solo Dios Padre", "Jesús", "El Espíritu Santo", "Los ángeles"],
    respuesta: "Solo Dios Padre",
    explicacion: "Mateo 24:36 — 'Del día y la hora nadie sabe, ni aun los ángeles del cielo, sino solo mi Padre. '"
  },
  {
    pregunta: "¿Qué es el propósito de la literatura apocalíptica?",
    opciones: [
      "Revelar lo que ocurrirá en los postreros tiempos",
      "Contar historias",
      "Enseñar moral",
      "Dar consuelo"
    ],
    respuesta: "Revelar lo que ocurrirá en los postreros tiempos",
    explicacion: "La literatura apocalíptica revela los eventos futuros y los últimos tiempos."
  },
  {
    pregunta:  "¿Qué dos acontecimientos ocurrirán en el cielo después del rapto?",
    opciones: [
      "El tribunal de Cristo y las bodas del Cordero",
      "El juicio final y la resurrección",
      "La batalla de Armagedón y el milenio",
      "La nueva creación y el juicio"
    ],
    respuesta:  "El tribunal de Cristo y las bodas del Cordero",
    explicacion: "2 Corintios 5:10; Apocalipsis 19:7-9 — El tribunal de Cristo y las bodas del Cordero."
  },
  {
    pregunta: "¿Qué es la Gran Tribulación?",
    opciones: [
      "Un período de extrema aflicción y disturbio en la tierra",
      "La persecución de la iglesia",
      "El fin del mundo",
      "La segunda venida de Cristo"
    ],
    respuesta: "Un período de extrema aflicción y disturbio en la tierra",
    explicacion: "Mateo 24:21 — La Gran Tribulación es un período de extrema aflicción."
  },
  {
    pregunta: "¿Qué es el espíritu del Anticristo?",
    opciones: [
      "Toda doctrina que niega a Jesucristo como Hijo de Dios",
      "Un demonio específico",
      "La maldad en general",
      "La persecución religiosa"
    ],
    respuesta: "Toda doctrina que niega a Jesucristo como Hijo de Dios",
    explicacion: "El espíritu del Anticristo es toda doctrina que niega a Jesucristo como Hijo de Dios y Salvador."
  },
  {
    pregunta: "¿Qué es el milenio?",
    opciones: [
      "El reino de mil años en el que Cristo gobernará la tierra",
      "Un período de prueba",
      "Un tiempo de persecución",
      "Un símbolo espiritual"
    ],
    respuesta: "El reino de mil años en el que Cristo gobernará la tierra",
    explicacion:  "Apocalipsis 20:4 — Cristo reinará por mil años con justicia y paz."
  },
  {
    pregunta: "¿Dónde estará Satanás durante el reino milenario de Cristo?",
    opciones:  ["En el abismo", "En la tierra", "En el cielo", "En el infierno"],
    respuesta: "En el abismo",
    explicacion: "Apocalipsis 20:2-3 — Satanás será atado y encerrado en el abismo."
  },
  {
    pregunta: "Al ser librado Satanás del abismo al final del milenio, ¿qué hará?",
    opciones:  [
      "Engañará a las naciones y las reunirá contra Dios",
      "Se arrepentirá",
      "Será destruido inmediatamente",
      "Se convertirá en ángel de luz"
    ],
    respuesta: "Engañará a las naciones y las reunirá contra Dios",
    explicacion: "Apocalipsis 20:7-8 — Satanás engañará a las naciones para la batalla final."
  },
  {
    pregunta: "¿Qué dos citas son inevitables para todo hombre?",
    opciones:  ["La muerte y el juicio", "El pecado y el perdón", "El nacimiento y la vida", "El trabajo y el descanso"],
    respuesta: "La muerte y el juicio",
    explicacion: "Hebreos 9:27 — 'Está establecido para los hombres que mueran una sola vez, y después el juicio.'"
  },
  {
    pregunta: "¿Qué es el juicio del Gran Trono Blanco?",
    opciones: [
      "El juicio final donde comparecerán los incrédulos",
      "El tribunal de Cristo",
      "El juicio de las naciones",
      "El juicio de los ángeles"
    ],
    respuesta: "El juicio final donde comparecerán los incrédulos",
    explicacion:  "Apocalipsis 20:11-15 — El juicio del Gran Trono Blanco es para los incrédulos."
  },
  {
    pregunta: "¿Qué sucederá con los que no estén escritos en el libro de la vida? ",
    opciones: ["Serán lanzados al lago de fuego", "Serán perdonados", "Serán olvidados", "Serán trasladados al cielo"],
    respuesta:  "Serán lanzados al lago de fuego",
    explicacion: "Apocalipsis 20:15 — 'El que no se halló inscrito en el libro de la vida fue lanzado al lago de fuego.'"
  },
  {
    pregunta: "¿Qué es el cielo nuevo y la tierra nueva?",
    opciones: [
      "La morada eterna de los creyentes",
      "Un símbolo espiritual",
      "Un estado de paz interior",
      "Un lugar temporal"
    ],
    respuesta: "La morada eterna de los creyentes",
    explicacion: "Apocalipsis 21:1-4 — Dios creará un cielo nuevo y una tierra nueva donde no habrá muerte ni dolor."
  },
  {
    pregunta: "¿Qué significa la Nueva Jerusalén?",
    opciones: [
      "La ciudad santa preparada por Dios",
      "Una ciudad terrenal",
      "Un símbolo de Israel",
      "Un templo espiritual"
    ],
    respuesta: "La ciudad santa preparada por Dios",
    explicacion: "Apocalipsis 21:2 — La Nueva Jerusalén descenderá del cielo preparada por Dios para su pueblo."
  },
  {
    pregunta: "¿Qué dice Apocalipsis 21:4 acerca de la vida eterna?",
    opciones: [
      "Que Dios enjugará toda lágrima y no habrá más muerte ni dolor",
      "Que habrá abundancia de riquezas",
      "Que los ángeles estarán presentes",
      "Que los creyentes serán reyes"
    ],
    respuesta: "Que Dios enjugará toda lágrima y no habrá más muerte ni dolor",
    explicacion: "Apocalipsis 21:4 — 'Enjugará Dios toda lágrima de los ojos de ellos. '"
  },
  {
    pregunta: "¿Qué es el río de agua de vida mencionado en Apocalipsis 22?",
    opciones:  [
      "Símbolo de la vida eterna que fluye de Dios y del Cordero",
      "Un río terrenal",
      "Un símbolo de prosperidad",
      "Un río en Israel"
    ],
    respuesta: "Símbolo de la vida eterna que fluye de Dios y del Cordero",
    explicacion: "Apocalipsis 22:1 — El río de agua de vida simboliza la vida eterna que fluye de Dios."
  },
  {
    pregunta: "¿Qué representan las hojas del árbol de la vida? ",
    opciones: ["La sanidad de las naciones", "La prosperidad", "La paz", "La obediencia"],
    respuesta:  "La sanidad de las naciones",
    explicacion: "Apocalipsis 22:2 — Las hojas del árbol de la vida son para la sanidad de las naciones."
  },
  {
    pregunta: "¿Qué significa la expresión 'Ven, Señor Jesús'?",
    opciones: [
      "La esperanza y clamor de los creyentes por el regreso de Cristo",
      "Una oración de despedida",
      "Un saludo",
      "Un canto de adoración"
    ],
    respuesta: "La esperanza y clamor de los creyentes por el regreso de Cristo",
    explicacion: "Apocalipsis 22:20 — 'El que da testimonio de estas cosas dice:  Ciertamente vengo en breve.  Amén; sí, ven, Señor Jesús.'"
  },
  {
    pregunta: "¿Qué recompensa promete Jesús a los que permanecen fieles hasta el fin?",
    opciones: [
      "La corona de vida",
      "La corona de oro",
      "La corona de gloria",
      "La corona de justicia"
    ],
    respuesta: "La corona de vida",
    explicacion: "Apocalipsis 2:10 — Jesús promete la corona de vida a los que son fieles hasta la muerte."
  },
  {
    pregunta: "¿Qué significa la corona de justicia?",
    opciones: [
      "La recompensa para los que aman la venida de Cristo",
      "La recompensa para los justos",
      "La recompensa para los pastores",
      "La recompensa para los mártires"
    ],
    respuesta: "La recompensa para los que aman la venida de Cristo",
    explicacion:  "2 Timoteo 4:8 — La corona de justicia es para los que aman la venida de Cristo."
  },
  {
    pregunta: "¿Qué significa la corona incorruptible? ",
    opciones: [
      "La recompensa para los que viven disciplinados en la carrera cristiana",
      "La recompensa para los santos",
      "La recompensa para los apóstoles",
      "La recompensa para los profetas"
    ],
    respuesta: "La recompensa para los que viven disciplinados en la carrera cristiana",
    explicacion: "1 Corintios 9:25 — La corona incorruptible es para los que viven con disciplina."
  },
  {
    pregunta: "¿Qué significa la corona de gloria?",
    opciones: [
      "La recompensa para los pastores fieles",
      "La recompensa para los evangelistas",
      "La recompensa para los mártires",
      "La recompensa para los ancianos"
    ],
    respuesta: "La recompensa para los pastores fieles",
    explicacion: "1 Pedro 5:4 — La corona de gloria es para los pastores que apacientan el rebaño fielmente."
  },
  {
    pregunta: "¿Qué significa la corona de oro mencionada en Apocalipsis? ",
    opciones: [
      "Símbolo de victoria y autoridad dada por Dios",
      "Riqueza material",
      "Poder terrenal",
      "Gloria humana"
    ],
    respuesta: "Símbolo de victoria y autoridad dada por Dios",
    explicacion:  "Apocalipsis 4:4 — La corona de oro simboliza victoria y autoridad dada por Dios."
  },
  {
    pregunta: "¿Qué significa la corona de los vencedores?",
    opciones: [
      "La recompensa eterna para los que perseveran en la fe",
      "La recompensa para los guerreros",
      "La recompensa para los líderes",
      "La recompensa para los misioneros"
    ],
    respuesta: "La recompensa eterna para los que perseveran en la fe",
    explicacion:  "Apocalipsis 3:11 — La corona de los vencedores es para quienes perseveran hasta el final."
  },
  {
    pregunta: "¿Qué significa la segunda muerte?",
    opciones:  [
      "La condenación eterna en el lago de fuego",
      "La muerte física",
      "La muerte espiritual",
      "El purgatorio"
    ],
    respuesta: "La condenación eterna en el lago de fuego",
    explicacion: "Apocalipsis 20:14 — La segunda muerte es la condenación eterna en el lago de fuego."
  },
  {
    pregunta: "¿Qué significa el libro de la vida?",
    opciones: [
      "El registro celestial donde están escritos los nombres de los salvos",
      "La Biblia",
      "Un libro histórico",
      "Un libro de memorias"
    ],
    respuesta: "El registro celestial donde están escritos los nombres de los salvos",
    explicacion: "Apocalipsis 21:27 — El libro de la vida es el registro de los que tienen vida eterna."
  },
  {
    pregunta: "¿Qué significa la expresión 'seremos semejantes a Él'?",
    opciones:  [
      "Que los creyentes serán transformados a la imagen gloriosa de Cristo",
      "Que seremos dioses",
      "Que tendremos poderes sobrenaturales",
      "Que seremos perfectos"
    ],
    respuesta: "Que los creyentes serán transformados a la imagen gloriosa de Cristo",
    explicacion: "1 Juan 3:2 — Seremos transformados a la imagen gloriosa de Cristo cuando Él venga."
  },
  {
    pregunta: "¿Qué significa la expresión 'veremos a Dios'?",
    opciones: [
      "Que los creyentes tendrán comunión plena y eterna con Dios",
      "Que veremos visiones",
      "Que Dios se manifestará",
      "Que seremos santos"
    ],
    respuesta: "Que los creyentes tendrán comunión plena y eterna con Dios",
    explicacion: "Mateo 5:8 — Los de limpio corazón verán a Dios y tendrán comunión eterna con Él."
  },
  {
    pregunta: "¿Qué significa la expresión 'moradas celestiales'?",
    opciones: [
      "Los lugares preparados por Cristo en el cielo",
      "Mansiones terrenales",
      "Templos espirituales",
      "Ciudades celestiales"
    ],
    respuesta: "Los lugares preparados por Cristo en el cielo",
    explicacion: "Juan 14:2 — Jesús fue a preparar moradas para los creyentes en el cielo."
  },
  {
    pregunta: "¿Qué significa la expresión 'bodas del Cordero'?",
    opciones: [
      "La unión eterna de Cristo con su Iglesia",
      "Una celebración literal",
      "Un pacto terrenal",
      "Un símbolo de amor"
    ],
    respuesta: "La unión eterna de Cristo con su Iglesia",
    explicacion: "Apocalipsis 19:7-9 — Las bodas del Cordero representan la unión eterna de Cristo con su Iglesia."
  },
  {
    pregunta: "¿Qué significa la expresión 'nuevo cielo y nueva tierra'?",
    opciones: [
      "La creación renovada donde morará la justicia eternamente",
      "Un cambio de gobierno",
      "Una nueva era",
      "Un reino temporal"
    ],
    respuesta: "La creación renovada donde morará la justicia eternamente",
    explicacion: "Apocalipsis 21:1 — Dios creará un nuevo cielo y nueva tierra donde morará la justicia."
  },
  {
    pregunta: "¿Qué significa la expresión 'Dios será todo en todos'?",
    opciones: [
      "Que Dios reinará plenamente y su presencia llenará todo",
      "Que todos serán salvos",
      "Que Dios estará en todas partes",
      "Que todos conocerán a Dios"
    ],
    respuesta: "Que Dios reinará plenamente y su presencia llenará todo",
    explicacion: "1 Corintios 15:28 — Dios reinará plenamente y su presencia lo llenará todo en la eternidad."
  },
  {
    pregunta: "¿Qué significa la expresión 'ven, Señor Jesús'?",
    opciones: [
      "La oración y esperanza de los creyentes por el regreso de Cristo",
      "Un saludo de despedida",
      "Una petición de ayuda",
      "Un canto de adoración"
    ],
    respuesta: "La oración y esperanza de los creyentes por el regreso de Cristo",
    explicacion: "Apocalipsis 22:20 — Es la oración y esperanza de los creyentes por el regreso de Cristo."
  }
];

// ==========================
// Todas juntas
// ==========================
const todasPreguntas = [
  ...preguntasBiblia,
  ...preguntasDios,
  ...preguntasJesucristo,
  ...preguntasEspiritu,
  ...preguntasIglesia,
  ...preguntasEscatologia
];

// ==========================
// Lógica del cuestionario
// ==========================
let indice = 0;
let puntaje = 0;
let seleccion = [];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document. getElementById("next-btn");
const resultEl = document.getElementById("result");

// Función para actualizar la barra de progreso
function actualizarProgreso() {
  const progreso = ((indice + 1) / seleccion.length) * 100;
  document.getElementById("progress-bar").style.width = progreso + "%";
  document.getElementById("pregunta-actual").textContent = indice + 1;
  document. getElementById("total-preguntas").textContent = seleccion. length;
}

// Función para volver al menú
function volverAlMenu() {
  document.getElementById("quiz-container").style.display = "none";
  document.getElementById("menu").style.display = "block";
  document.getElementById("result").innerHTML = "";
  indice = 0;
  puntaje = 0;
}

// Iniciar cuestionario
function iniciarCuestionario(tema) {
  document.getElementById("menu").style.display = "none";
  document.getElementById("quiz-container").style.display = "block";

  if (tema === "biblia") seleccion = preguntasBiblia;
  else if (tema === "dios") seleccion = preguntasDios;
  else if (tema === "jesucristo") seleccion = preguntasJesucristo;
  else if (tema === "espiritu") seleccion = preguntasEspiritu;
  else if (tema === "iglesia") seleccion = preguntasIglesia;
  else if (tema === "escatologia") seleccion = preguntasEscatologia;
  else if (tema === "aleatorio") {
    seleccion = [... todasPreguntas];
    seleccion.sort(() => Math.random() - 0.5);
  }

  indice = 0;
  puntaje = 0;
  resultEl.innerHTML = "";
  mostrarPregunta();
  actualizarProgreso();
  nextBtn.style.display = "none";
}

// Mostrar pregunta
function mostrarPregunta() {
  feedbackEl.innerHTML = "";
  feedbackEl.classList.remove("show");
  const q = seleccion[indice];
  questionEl.textContent = q.pregunta;
  optionsEl.innerHTML = "";
  
  // 🎲 MEZCLAR LAS OPCIONES ALEATORIAMENTE
  const opcionesMezcladas = [... q.opciones].sort(() => Math.random() - 0.5);
  
  opcionesMezcladas.forEach(opcion => {
    const btn = document.createElement("button");
    btn.textContent = opcion;
    btn.classList.add("option");
    btn.onclick = () => verificarRespuesta(opcion, btn);
    optionsEl.appendChild(btn);
  });
  
  actualizarProgreso();
}

// Verificar respuesta
function verificarRespuesta(opcion, btn) {
  const correcta = seleccion[indice].respuesta;
  const explicacion = seleccion[indice].explicacion;
  const botones = document. querySelectorAll(".option");
  
  // Deshabilitar todos los botones
  botones.forEach(b => b. style.pointerEvents = "none");

  if (opcion === correcta) {
    puntaje++;
    btn.classList. add("correcta");
    feedbackEl.innerHTML = `<strong style="color: #11998e;">✅ ¡Correcto!</strong><br>${explicacion}`;
    feedbackEl.style.borderLeft = "5px solid #11998e";
  } else {
    btn. classList.add("incorrecta");
    // Marcar la correcta
    botones.forEach(b => {
      if (b.textContent === correcta) {
        b.classList.add("correcta");
      }
    });
    feedbackEl.innerHTML = `<strong style="color: #ee0979;">❌ Incorrecto</strong><br>La respuesta correcta es:  <strong>${correcta}</strong><br>${explicacion}`;
    feedbackEl.style.borderLeft = "5px solid #ee0979";
  }

  feedbackEl.classList.add("show");
  nextBtn.style.display = "block";
}

// Botón siguiente
nextBtn.onclick = () => {
  indice++;
  if (indice < seleccion.length) {
    mostrarPregunta();
    nextBtn.style.display = "none";
    // Rehabilitar botones
    document.querySelectorAll(".option").forEach(b => b.style. pointerEvents = "auto");
  } else {
    mostrarResultado();
  }
};

// Mostrar resultado final
function mostrarResultado() {
  questionEl.textContent = "";
  optionsEl.innerHTML = "";
  feedbackEl. innerHTML = "";
  feedbackEl.classList.remove("show");
  nextBtn.style.display = "none";
  document.getElementById("progress-bar").style.width = "100%";
  
  const porcentaje = Math.round((puntaje / seleccion.length) * 100);
  let emoji = "";
  let mensaje = "";
  let color = "";
  
  if (porcentaje >= 90) {
    emoji = "🏆";
    mensaje = "¡Excelente!  Eres un experto";
    color = "#11998e";
  } else if (porcentaje >= 70) {
    emoji = "🌟";
    mensaje = "¡Muy bien! Sigue así";
    color = "#667eea";
  } else if (porcentaje >= 50) {
    emoji = "👍";
    mensaje = "¡Buen trabajo! Sigue estudiando";
    color = "#f39c12";
  } else {
    emoji = "📚";
    mensaje = "Sigue practicando, ¡tú puedes! ";
    color = "#e74c3c";
  }
  
  resultEl.innerHTML = `
    <div style="font-size: 5rem; margin-bottom: 20px;">${emoji}</div>
    <div style="font-size: 2.5rem; color: ${color}; margin-bottom: 10px; font-weight: 700;">${puntaje}/${seleccion. length}</div>
    <div style="font-size: 1.8rem; color: #666; margin-bottom: 20px;">${porcentaje}%</div>
    <div style="font-size: 1.3rem; color: #333; margin-top: 20px;">${mensaje}</div>
  `;
}