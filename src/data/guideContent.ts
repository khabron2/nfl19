import { GlossaryEntry, GuideSectionCard, SpecialMove } from '../types/guide';

export const SPECIAL_MOVES: SpecialMove[] = [
  {
    id: 'sm-empujon',
    title: 'Empujón',
    subtitle: 'Truck / Romper la línea',
    buttons: ['R_STICK', 'RT'],
    comboText: 'Stick derecho ↑ (o RT + Stick derecho ↑)',
    comboSteps: [
      { button: 'R_STICK', direction: 'up', label: '↑' },
      { label: 'en carrera:', connector: 'o' },
      { button: 'RT', connector: '+' },
      { button: 'R_STICK', direction: 'up', label: '↑' },
    ],
    pressTypeLabel: 'Toque ↑',
    description:
      'Ábrete paso a través de los defensas de la línea de confrontación y avanza unos metros cruciales para conseguir una primera oportunidad o incluso un touchdown.',
    tip: 'Según p. 13 del manual, empuja hacia arriba (↑) en el momento del contacto. Añade LT + Stick derecho ↑ para una embestida de precisión (p. 9).',
    pageRef: 'pp. 3, 9, 13',
    relatedControlId: 'bc-truck',
  },
  {
    id: 'sm-hueco',
    title: 'Directo al hueco',
    subtitle: 'Hit the Hole',
    buttons: ['L_STICK', 'RT'],
    comboText: 'Stick izquierdo (sin esprintar hasta ver el hueco) → RT',
    comboSteps: [
      { button: 'L_STICK', label: 'guiar al hueco' },
      { button: 'RT', label: 'acelerar', connector: 'then' },
    ],
    pressTypeLabel: 'Control instintivo',
    description:
      'Ofrece rutas al jugador con el balón de forma instintiva a través de pequeños huecos en la línea de confrontación para atravesarla a toda velocidad y no quedarte atascado en tu bloqueador.',
    tip: 'El manual (pp. 3 y 13) destaca que funciona mejor dejando fluir al corredor por el hueco antes de activar RT.',
    pageRef: 'pp. 3, 13',
    relatedControlId: 'bc-sprint',
  },
  {
    id: 'sm-quiebro',
    title: 'Quiebro rápido',
    subtitle: 'One-Cut',
    buttons: ['X', 'RT'],
    comboText: 'X (o esprintar durante el quiebro con RT)',
    comboSteps: [
      { button: 'X', action: 'toque' },
      { button: 'RT', action: 'impulso', connector: '+' },
    ],
    pressTypeLabel: 'Toque',
    description:
      'Cambia de dirección bruscamente si no estás esprintando para evitar a los defensas sin usar movimientos precisos. Si decides esprintar durante la animación del quiebro rápido, conseguirás un impulso de aceleración durante el cambio de dirección.',
    tip: 'Equivalencia de la p. 13 del manual: el botón original de PlayStation se convierte a X en Xbox.',
    pageRef: 'pp. 3, 13',
  },
  {
    id: 'sm-duda',
    title: 'La duda',
    subtitle: 'Hesitation',
    buttons: ['LT'],
    comboText: 'LT (pulsar)',
    comboSteps: [{ button: 'LT', action: 'pulsar' }],
    pressTypeLabel: 'Pulsar',
    description:
      'Piensa en este movimiento como un freno de mano. Al correr por el campo, pulsa el botón LT para encararte al defensa con una animación rápida de parada que podría desequilibrarlo.',
    tip: 'Encadena La duda (LT) con una finta lateral o un acelerón con RT para dejar parado al defensor.',
    pageRef: 'pp. 8, 13',
    relatedControlId: 'bc-hesitation',
  },
  {
    id: 'sm-fintas',
    title: 'Fintas',
    subtitle: 'Juke & combinaciones',
    buttons: ['R_STICK', 'LT', 'RT'],
    comboText: 'Stick derecho ← / → / ↓ (LT precisión · RT en carrera)',
    comboSteps: [
      { button: 'R_STICK', direction: 'left_right', label: '← / →' },
      { button: 'LT', label: 'precisión', connector: 'o' },
      { button: 'RT', label: 'carrera', connector: 'o' },
    ],
    pressTypeLabel: 'Toque / Secuencia',
    description:
      'Desplaza lateralmente o hacia atrás al portador para dejar en el suelo al placador. Permite combinaciones dobles (←, → o →, ←) y versiones de precisión manteniendo LT.',
    tip: 'Mantén RT hasta medio segundo antes del toque del stick derecho para ejecutar una finta en carrera (p. 8).',
    pageRef: 'pp. 8–9',
    relatedControlId: 'bc-juke',
  },
  {
    id: 'sm-giros',
    title: 'Giros',
    subtitle: 'Spin Move',
    buttons: ['B', 'R_STICK', 'LT', 'RT'],
    comboText: 'B o Stick derecho (semicírculo)',
    comboSteps: [
      { button: 'B', connector: 'o' },
      { button: 'R_STICK', direction: 'semi', label: 'semicírculo' },
    ],
    pressTypeLabel: 'Pulsar / Semicírculo',
    description:
      'Gira sobre el propio eje para esquivar placajes frontales o salir de un marcaje cerrado. Disponible en versión estándar, en carrera (RT) y de precisión (LT).',
    tip: 'Usa B + LT (mantener) para un giro cerrado que mantiene el balón más protegido.',
    pageRef: 'p. 8',
    relatedControlId: 'bc-spin-std',
  },
  {
    id: 'sm-saltos',
    title: 'Saltos',
    subtitle: 'Hurdle',
    buttons: ['Y', 'RT', 'LT'],
    comboText: 'Y + RT (carrera) o Y + LT (precisión)',
    comboSteps: [
      { button: 'Y', connector: '+' },
      { button: 'RT', label: 'o' },
      { button: 'LT' },
    ],
    pressTypeLabel: 'Combinación',
    description:
      'Salta por encima de defensores que se lanzan bajo o a las piernas (Cut Stick). Para salto en carrera, mantén RT hasta medio segundo y pulsa Y.',
    tip: 'Úsalo con buen timing: un golpe en pleno aire aumenta el riesgo de balón suelto.',
    pageRef: 'p. 8',
    relatedControlId: 'bc-hurdle',
  },
  {
    id: 'sm-esprint',
    title: 'Esprint',
    subtitle: 'Impulso de aceleración',
    buttons: ['RT'],
    comboText: 'RT (mantener)',
    comboSteps: [{ button: 'RT', action: 'mantener' }],
    pressTypeLabel: 'Mantener',
    description:
      'Activa la máxima velocidad tanto en ataque como en defensa y con el balón en el aire. También impulsa los cambios de dirección tras un quiebro rápido.',
    tip: 'En carrera, espera a cruzar el hueco antes de pulsar RT para conservar agilidad y control.',
    pageRef: 'pp. 3, 8, 9, 11',
    relatedControlId: 'bc-sprint',
  },
];

export const NOVEDADES_DATA: GuideSectionCard[] = [
  {
    id: 'nov-rpm',
    title: 'Real Player Motion',
    subtitle: 'Motor de movimiento desde cero',
    summary:
      'Transforma la forma de jugar a Madden con animaciones fluidas e inmersivas y movilidad creíble adaptada a la posición y al físico de cada jugador.',
    details: [
      'Control de la jugabilidad con total precisión al cortar, acelerar y frenar.',
      'Recrea hasta el más mínimo detalle del movimiento real de tus jugadores favoritos.',
    ],
    pageRef: 'p. 3',
  },
  {
    id: 'nov-quiebro',
    title: 'Quiebro rápido',
    subtitle: 'Concepto de jugabilidad',
    summary:
      'Permite un cambio de dirección brusco si no estás esprintando. Si decides esprintar durante la animación, obtienes un impulso de aceleración.',
    details: ['Se ejecuta con X según la p. 13 y se potencia con RT al salir del corte.'],
    pageRef: 'pp. 3, 13',
  },
  {
    id: 'nov-hueco',
    title: 'Directo al hueco',
    subtitle: 'Concepto de jugabilidad',
    summary:
      'Permite al jugador con el balón encontrar un camino libre, esquivar rivales y correr por el hueco sin obstáculos para ganar yardas.',
    details: ['Evita quedarse atascado detrás de los propios bloqueadores en la línea de confrontación.'],
    pageRef: 'pp. 3, 13',
  },
  {
    id: 'nov-empujon',
    title: 'Empujón',
    subtitle: 'Concepto de jugabilidad',
    summary:
      'Ábrete paso a través de los defensas de la línea de confrontación y avanza metros cruciales para lograr un primer down o touchdown.',
    details: ['Ejecutado empujando el stick derecho ↑ en el momento del contacto.'],
    pageRef: 'pp. 3, 13',
  },
  {
    id: 'nov-zona',
    title: 'IA de cobertura de zona',
    subtitle: 'Defensa inteligente',
    summary:
      'Fundamentos reales de cobertura de zona de la NFL dotan a los defensores de la inteligencia y técnicas necesarias para contrarrestar ataques.',
    details: ['Reacciones más fieles a rutas cruzadas, zonas profundas y lecturas del quarterback.'],
    pageRef: 'p. 3',
  },
  {
    id: 'nov-estilos',
    title: 'Estilos característicos',
    subtitle: 'Presentación',
    summary:
      'Las superestrellas de la NFL se mueven y reaccionan como sus homólogos del mundo real, mostrando su personalidad y gestos únicos en el juego.',
    details: ['Posturas, carreras y reacciones diferenciadas para cada gran estrella.'],
    pageRef: 'p. 4',
  },
  {
    id: 'nov-celebraciones',
    title: 'Celebraciones controladas por el usuario',
    subtitle: 'Presentación',
    summary:
      'Celebra a tu manera con una colección completa de las celebraciones más características de la NFL actual.',
    details: ['En campo abierto puedes celebrar manteniendo LT + RT + A (p. 8).'],
    pageRef: 'pp. 4, 8',
  },
  {
    id: 'nov-arquetipos',
    title: 'Arquetipos de posición',
    subtitle: 'Desarrollo de jugadores',
    summary:
      'Tu formación determina qué arquetipo encaja mejor en cada posición. Cada uno tiene fortalezas y debilidades clave al construir tu equipo.',
    details: ['Elige entre hasta cuatro arquetipos para cada posición de ataque y defensa.'],
    pageRef: 'p. 4',
  },
  {
    id: 'nov-skillpoints',
    title: 'Sistema de puntos de habilidad',
    subtitle: 'Desarrollo de jugadores',
    summary:
      'Método más fiable y equilibrado para progresar jugadores: gana XP en el campo para desbloquear puntos de habilidad que potencian su GRL.',
    details: ['Cada mejora aumenta de forma permanente distintas calificaciones ligadas al arquetipo seleccionado.'],
    pageRef: 'p. 4',
  },
  {
    id: 'nov-draft-editor',
    title: 'Editor de clases personalizadas del draft',
    subtitle: 'Desarrollo de jugadores',
    summary:
      'Crea, comparte e importa clases personalizadas del draft inspiradas en jugadores favoritos del pasado, presente y futuro.',
    details: ['Integrado con el ecosistema comunitario de Franchise.'],
    pageRef: 'p. 4',
  },
];

export const HUD_ELEMENTS = [
  { num: 1, name: 'Equipo visitante' },
  { num: 2, name: 'Equipo local' },
  { num: 3, name: 'Posesión' },
  { num: 4, name: 'Resultado' },
  { num: 5, name: 'Tiempos muertos restantes' },
  { num: 6, name: 'Esquemas de jugadas' },
  { num: 7, name: 'Cuarto' },
  { num: 8, name: 'Tiempo restante' },
  { num: 9, name: 'Down y distancia' },
  { num: 10, name: 'Línea de inicio' },
  { num: 11, name: 'Reloj de juego' },
  { num: 12, name: 'Iconos de receptores' },
];

export const MAIN_MENU_PANELS = [
  {
    title: 'Panel de inicio',
    description: 'Salta directamente a tu último modo de juego o elige algo nuevo.',
    pageRef: 'p. 15',
  },
  {
    title: 'Panel de juego',
    description:
      'Acceso a todos los modos principales de Madden NFL 19: Longshot, Franchise, Ultimate Team y Open Practice.',
    pageRef: 'p. 15',
  },
  {
    title: 'Customize Panel (panel de personalización)',
    description: 'Personaliza plantillas, libros de jugadas, configuración y demás opciones.',
    pageRef: 'p. 15',
  },
];

export const GAME_MODES: (GuideSectionCard & { targetView?: 'franchise' | 'mut' })[] = [
  {
    id: 'mode-longshot',
    title: 'Longshot: Homecoming',
    subtitle: 'Modo historia',
    summary:
      '¡La historia de Longshot continúa! Descubre el siguiente capítulo del viaje por la NFL de Devin Wade, excontendiente de Longshot, y Cruise, su mejor amigo.',
    details: [
      'Juega como ambos personajes mientras buscan su lugar en la NFL.',
      'Se enfrentan a desafíos en su ciudad natal de Mathis.',
    ],
    pageRef: 'p. 15',
  },
  {
    id: 'mode-play-now-live',
    title: 'Play Now Live',
    subtitle: 'Temporada en vivo',
    summary:
      'Entra en cualquier semana de la temporada de un equipo con su plantilla y estadísticas actualizadas.',
    details: [
      'Lleva ese equipo al modo Franchise para seguir su trayectoria con estadísticas al día.',
      'Crea una Cloud Franchise desde cualquier semana previa real seleccionando Real-Life Roster en Cloud League.',
    ],
    pageRef: 'p. 15',
  },
  {
    id: 'mode-franchise',
    title: 'Franchise (Franquicia)',
    subtitle: 'Gestión y carrera NFL',
    summary:
      'Donde nacen las leyendas. Toma el control de un jugador, entrenador o propietario en activo de la NFL, o crea tu propio personaje para aspirar al Salón de la Fama.',
    details: [
      'Incluye modo Online (en la nube) y Offline.',
      'Supervisa entrenamientos, ojeadores, agencia libre, draft y herramientas de administrador.',
    ],
    pageRef: 'pp. 15–22',
    targetView: 'franchise',
  },
  {
    id: 'mode-mut',
    title: 'Madden Ultimate Team (MUT)',
    subtitle: 'Fútbol de fantasía',
    summary:
      'Construye tu equipo definitivo coleccionando más de 1400 jugadores de los 32 equipos de la NFL y leyendas del pasado.',
    details: [
      'Tres pilares: Colecciona (sobres, subastas y modos), Mejora (entrenamientos y química) y Domina (Seasons, MUT Champions y MUT Squads).',
      'Juega partidos para ganar monedas o utiliza puntos canjeables por sobres y paquetes.',
    ],
    pageRef: 'pp. 22–28',
    targetView: 'mut',
  },
  {
    id: 'mode-open-practice',
    title: 'Open Practice',
    subtitle: 'Práctica libre',
    summary:
      'Incluido en el Panel de juego principal para entrenar jugadas, rutas, lecturas defensivas y mecánicas de Xbox sin presión de marcador.',
    details: [
      'Ideal para dominar el Pase al objetivo (Target Passing), los quiebros rápidos y los ajustes previos al saque.',
    ],
    pageRef: 'p. 15',
  },
  {
    id: 'mode-h2h',
    title: 'Online Head to Head',
    subtitle: 'Competitivo online',
    summary:
      'Compite contra otros jugadores en Quick Match (partidos igualados que otorgan Ranking Points o no igualados) o en Play a Friend con configuración personalizada.',
    details: [
      'Cuatro marcadores: Top 100, My Leaderboard (50 por encima y debajo entre los 100 000 mejores), Friends y Stats Leaders.',
      'Incluye Compare Stats (últimos 20 partidos), Depth Chart y Customize.',
    ],
    pageRef: 'pp. 28–29',
  },
];

export const FRANCHISE_SECTIONS: GuideSectionCard[] = [
  {
    id: 'fr-crear',
    title: 'Crear franquicia',
    subtitle: 'Online u Offline',
    summary:
      'Elige entre Online (en la nube) u Offline, selecciona y personaliza tu equipo.',
    details: [
      'Por defecto empiezas en temporada regular, pero puedes cambiar a pretemporada en Starting Point (punto de inicio).',
      'Formas de jugar cada partido: Play the Moment (momentos cruciales), Offense Only (solo ataque), Defense Only (solo defensa) o partido completo.',
      'Puedes ajustar en cualquier momento mediante Custom Play en Supersim (Fast Mode o Slow Mode).',
    ],
    pageRef: 'p. 17',
    tag: 'Inicio',
  },
  {
    id: 'fr-coach',
    title: 'Modo entrenador',
    subtitle: 'Control táctico y XP',
    summary:
      'Dirige el equipo estableciendo objetivos de victorias, esquemas y gestión del desarrollo semanal.',
    details: [
      'Gasta XP en paquetes que reducen la probabilidad de retiro, facilitan renovaciones, aumentan el XP por posición o incrementan los Scouting Points semanales.',
      'Si no cumples tu objetivo de victorias marcado en la temporada, podrías ser despedido.',
    ],
    pageRef: 'pp. 17, 21',
    tag: 'Roles',
  },
  {
    id: 'fr-player',
    title: 'Modo jugador',
    subtitle: 'Carrera hacia el Salón de la Fama',
    summary:
      'Juega como un futbolista en activo de la NFL o crea tu propio personaje eligiendo uno de tres trasfondos.',
    details: [
      'Early Draft Pick (elección temprana): mejores valores iniciales de novato, pero expectativas mucho mayores.',
      'Late Round Pick (ronda tardía) y Undrafted (sin draftear): retos progresivos para ganarte un puesto.',
      'Acumula XP por rendimiento en el campo para obtener puntos de habilidad y subir tu GRL dentro de tus arquetipos.',
      'Puedes jubilar tu personaje en cualquier momento para elegir otro jugador, entrenador o propietario.',
    ],
    pageRef: 'pp. 17, 21–22',
    tag: 'Roles',
  },
  {
    id: 'fr-owner',
    title: 'Modo propietario',
    subtitle: 'Negocio, estadio y finanzas',
    summary:
      'Controla ingresos, precios de entradas, concesiones, mercadería, empleados, estadio e incluso una posible mudanza.',
    details: [
      'Former Player (antiguo jugador): ventaja en felicidad de plantilla y $3M iniciales.',
      'Lifelong Fan (aficionado veterano): ventaja con la afición y $3M iniciales.',
      'Financial Mogul (barón de las finanzas): ventaja financiera y $7M iniciales, pero sin Legacy Score y con poca felicidad de plantilla.',
      'Revisa tu Team Value en Fan Happiness, Staff y Stadium con ayuda de tu consejero.',
    ],
    pageRef: 'pp. 19–20',
    tag: 'Roles',
  },
  {
    id: 'fr-scheme',
    title: 'Potenciadores del entrenador',
    subtitle: 'Esquemas y bonus de XP',
    summary:
      'Cada entrenador tiene un esquema ofensivo y defensivo favorito con un arquetipo ideal por grupo de posición.',
    details: [
      'Si el arquetipo en el que destaca el jugador según su GRL coincide con el esquema del entrenador, ganará XP más rápidamente.',
      'Configura las posiciones del gráfico en detalle (Depth Chart) para encajar mejor tu esquema en ataque, defensa y equipos especiales.',
    ],
    pageRef: 'p. 16',
    tag: 'Desarrollo',
  },
  {
    id: 'fr-arquetipos',
    title: 'Arquetipos',
    subtitle: 'Hasta 4 por posición',
    summary:
      'Determinan fortalezas, debilidades y qué calificaciones suben al invertir puntos de habilidad.',
    details: [
      'Cada jugador posee un arquetipo principal según su GRL actual.',
      'Encajar los arquetipos con la formación del entrenador maximiza el progreso semanal.',
    ],
    pageRef: 'pp. 4, 16–17',
    tag: 'Desarrollo',
  },
  {
    id: 'fr-desarrollo',
    title: 'Desarrollo de jugadores',
    subtitle: 'Puntos de habilidad y Confidence',
    summary:
      'Gana XP cumpliendo objetivos de entrenador, hitos y rindiendo en partidos para desbloquear puntos de habilidad y mejorar arquetipos.',
    details: [
      'Valoración de Confidence (confianza): el rendimiento en partidos sube o baja la confianza del equipo y su juego en el campo.',
      'Legacy Score: todos los premios, del MVP al Super Bowl, cuentan para entrar en el Salón de la Fama.',
    ],
    pageRef: 'pp. 17, 19, 22',
    tag: 'Desarrollo',
  },
  {
    id: 'fr-capitanes',
    title: 'Capitanes personalizados',
    subtitle: 'Hasta 6 líderes en el campo',
    summary:
      'Elige hasta 6 jugadores para ser capitanes del equipo; mostrarán un indicador especial en el campo.',
    details: [
      'Además, la nueva función Snapshots permite tomar hasta 5 fotos personalizadas por partido en Instant Replay o Highlights (conectado a EA) y genera otras 5 automáticas para el 3D Franchise Hub.',
    ],
    pageRef: 'p. 16',
    tag: 'Equipo',
  },
  {
    id: 'fr-scouting',
    title: 'Scouting (Ojeadores)',
    subtitle: 'Disponible desde la semana 3',
    summary:
      'Como entrenador o propietario, gasta Scouting Points en prospectos del próximo draft desde Things To Do.',
    details: [
      'Desbloquea los tres atributos principales del jugador; el tercer desbloqueo revela su verdadero valor de draft.',
      'Detecta talentos ocultos “Diamonds” (diamantes) y jugadores “Overvalued” (sobrevalorados).',
    ],
    pageRef: 'p. 18',
    tag: 'Offseason',
  },
  {
    id: 'fr-draft',
    title: 'Draft',
    subtitle: 'Traspasos y selección de novatos',
    summary:
      'Tras la agencia libre comienza el draft de la NFL. Consulta el orden, negocia cambios para subir posiciones y revisa el marcador general.',
    details: [
      'Puedes avanzar hasta tu siguiente elección omitiendo las selecciones de la IA.',
      'La firma de Rookies (novatos) se completa automáticamente simulando los contratos reales de la NFL.',
    ],
    pageRef: 'p. 21',
    tag: 'Offseason',
  },
  {
    id: 'fr-agentes-libres',
    title: 'Agentes libres',
    subtitle: 'Renovaciones y pujas (4 semanas)',
    summary:
      'Primero tienes la última oportunidad de renovar a tus propios agentes libres; luego puedes pujar por candidatos del mercado abierto.',
    details: [
      'Cada jugador muestra su valor de mercado aproximado y los logotipos de otros equipos interesados.',
      'La agencia libre dura cuatro semanas; vigila las respuestas en My Negotiations.',
    ],
    pageRef: 'p. 20',
    tag: 'Offseason',
  },
  {
    id: 'fr-contratos',
    title: 'Contratos',
    subtitle: 'Negociación y ofertas',
    summary:
      'Tras enviar una oferta inicial a un agente libre, avanza la semana para ver si aceptó, firmó con otro equipo o sigue indeciso.',
    details: [
      'Si sigue indeciso, puedes aumentar tu oferta, retirarla o dejarla igual.',
      'Si no logras renovar a un jugador propio en la negociación directa, saldrá a la agencia libre: haz que tu primera oferta cuente.',
    ],
    pageRef: 'p. 20',
    tag: 'Offseason',
  },
  {
    id: 'fr-entrenamiento',
    title: 'Entrenamiento semanal',
    subtitle: 'Gameplan ofensivo y defensivo',
    summary:
      'Establece planes semanales de ataque y defensa basados en las tendencias de tus jugadores y del rival.',
    details: [
      'Cada plan incluye ejercicios en el campo premiados con medalla de Oro, Plata o Bronce (a mejor medalla, más XP).',
      'En el menú Play Call verás resaltadas en verde las jugadas mejoradas por tu plan de juego.',
    ],
    pageRef: 'p. 18',
    tag: 'Semana',
  },
  {
    id: 'fr-focus',
    title: 'Focus Training',
    subtitle: 'Entrenamiento intensivo',
    summary:
      'Segundo paso del entrenamiento semanal: potencia personalmente a los jugadores que elijas.',
    details: [
      'Los entrenadores suelen recomendar centrarte en novatos, pero puedes asignar cualquier jugador de tu plantilla.',
    ],
    pageRef: 'p. 18',
    tag: 'Semana',
  },
  {
    id: 'fr-free-practice',
    title: 'Free Practice',
    subtitle: 'Entrenamiento libre',
    summary:
      'Lleva a tu equipo al campo para experimentar jugadas y comprobar cómo rinde tu plantilla antes del partido.',
    details: ['Ideal para probar nuevas formaciones, rutas y esquemas.'],
    pageRef: 'p. 18',
    tag: 'Semana',
  },
  {
    id: 'fr-season-goal',
    title: 'Objetivos de temporada',
    subtitle: 'Season Goal',
    summary:
      'Al comenzar la temporada regular eliges cuántas victorias proyectas lograr (entrenador) o tus metas estadísticas (jugador).',
    details: [
      'Cuantas más victorias indiques, mayor es el riesgo: incumplir tu meta como entrenador puede terminar en despido.',
    ],
    pageRef: 'p. 17',
    tag: 'Inicio',
  },
  {
    id: 'fr-gestion',
    title: 'Gestión de plantilla y Hub',
    subtitle: 'Team, Improve Your Team y Members',
    summary:
      'Edita tu plantilla en MY TEAM > ROSTER (pestaña Manage) o revisa atributos, objetivos, estadísticas y mejoras desde el panel Team del Hub.',
    details: [
      'Improve Your Team (en Things To Do) agrupa agentes libres y jugadores transferibles para compararlos con tu posición actual.',
      'Puntos de avance múltiples: salta directamente a playoffs o a la offseason si ya aseguraste objetivos.',
      'En ligas online, el panel Members permite ver quién está conectado y su estado de juego.',
    ],
    pageRef: 'pp. 17–20',
    tag: 'Equipo',
  },
  {
    id: 'fr-commissioner',
    title: 'Commissioner Tools',
    subtitle: 'Herramientas de administrador',
    summary:
      'Controles avanzados para administrar ligas de Franchise online con mayor flexibilidad y transparencia.',
    details: [
      'Full Player Editing: edita aspecto, valoraciones y rasgos de cualquier jugador; todo cambio queda registrado en Transaction.',
      'Designate Auto-Pilot Length: activa el piloto automático por varias semanas si tú u otro miembro no está disponible.',
      'Multiple Commissioners: asigna un segundo administrador para avanzar la semana cuando no puedas entrar.',
    ],
    pageRef: 'p. 19',
    tag: 'Admin',
  },
];

export const MUT_SECTIONS: GuideSectionCard[] = [
  {
    id: 'mut-construccion',
    title: 'Construcción de equipo',
    subtitle: 'Team, Lineup y Item Binder',
    summary:
      'Comienzas con un equipo inicial y creces combinando más de 1400 jugadores de los 32 equipos NFL, entrenador principal, estadio, equipaciones y libros de jugadas.',
    details: [
      'En Adjust Lineup puedes mover jugadores, ver sustituciones o pulsar Best Lineup para optimizar automáticamente por GRL o química.',
      'El Item Binder permite filtrar, comparar, promover a titular, ampliar contrato, añadir a conjunto, subastar o vender rápido artículos.',
      'El entrenador principal es obligatorio para saltar al campo y aumenta el valor de química del equipo.',
      'Potencia tus jugadores clave durante el año mediante partidos, entrenamientos y habilidades especiales.',
    ],
    pageRef: 'pp. 22–24, 26, 28',
  },
  {
    id: 'mut-solos',
    title: 'Desafíos individuales',
    subtitle: 'Solo Challenges',
    summary:
      'Múltiples categorías de partidos contra la CPU con cuatro niveles de dificultad y distintas duraciones de cuartos.',
    details: [
      'Algunos desafíos requieren requisitos de entrada específicos.',
      'Puedes retomarlos rápidamente desde la pestaña Live con Continue Solo Challenges.',
    ],
    pageRef: 'p. 25',
  },
  {
    id: 'mut-solo-battles',
    title: 'Solo Battles',
    subtitle: 'Luchas en solitario',
    summary:
      'Sistema de recompensas basado en un marcador que compara tu rendimiento en desafíos semanales y únicos para un jugador frente a los mejores de MUT.',
    details: ['Se disputan contra equipos controlados por la CPU dentro de la pestaña Play.'],
    pageRef: 'pp. 23, 25',
  },
  {
    id: 'mut-seasons',
    title: 'Seasons',
    subtitle: 'Liga y eventos competitivos',
    summary:
      'Pestaña dentro de Play que agrupa eventos Head to Head (contra otro jugador), Salary Cap Ranked y Play a Friend.',
    details: ['Juega para acumular recompensas y escalar divisiones durante la temporada.'],
    pageRef: 'p. 25',
  },
  {
    id: 'mut-h2h',
    title: 'Head to Head',
    subtitle: 'Eventos ilimitados',
    summary:
      'Comprueba cuántas victorias puedes encadenar contra otros jugadores.',
    details: [
      'Cada evento finaliza al alcanzar seis victorias o al acumular dos derrotas.',
      'Recibes recompensas por cada victoria conseguida.',
    ],
    pageRef: 'p. 25',
  },
  {
    id: 'mut-champions',
    title: 'MUT Champions',
    subtitle: 'Competición destacada',
    summary:
      'Uno de los tres modos principales para dominar el campo en Madden Ultimate Team junto a Seasons y MUT Squads.',
    details: ['Accesible directamente desde la pestaña Play del menú MUT.'],
    pageRef: 'pp. 22, 25',
  },
  {
    id: 'mut-squads',
    title: 'MUT Squads',
    subtitle: 'Cooperativo contra CPU o rivales',
    summary:
      'Forma equipo con hasta dos amigos para disputar partidos de Squads y nuevos desafíos de MUT Squads contra la CPU.',
    details: [
      'Se añadirán desafíos nuevos y únicos durante todo el año.',
      'Cuantos más desafíos completes con tus amigos, más fichas de recompensa ganarás al finalizar la serie.',
    ],
    pageRef: 'pp. 22–23, 25',
  },
  {
    id: 'mut-draft',
    title: 'MUT Draft',
    subtitle: 'Draft de 20 rondas',
    summary:
      'Elige el equipo de tus sueños en un draft de 20 rondas por defecto, empezando por seleccionar tu entrenador (cuyo libro de jugadas se aplica automáticamente).',
    details: [
      'Disponible en MUT Draft Ranked (igualado) y Solo Draft (contra la CPU).',
      'Revisa tu plantilla en Summary y sigue tu racha en la pantalla Progress.',
    ],
    pageRef: 'pp. 25, 27',
  },
  {
    id: 'mut-salary-cap',
    title: 'Salary Cap Ranked',
    subtitle: 'Límite salarial igualado',
    summary:
      'Crea una plantilla sin superar el límite salarial: ¿apuestas por un QB Élite caro o por dos jugadores Oro equilibrados?',
    details: ['Es el modo más equilibrado y competitivo de jugar a Madden Ultimate Team.'],
    pageRef: 'p. 25',
  },
  {
    id: 'mut-tienda',
    title: 'Tienda (Store)',
    subtitle: 'Sobres, paquetes y puntos',
    summary:
      'Compra artículos con monedas ganadas jugando o con puntos adquiridos para canjear por sobres individuales y paquetes.',
    details: [
      'Los sobres incluyen jugadores, libros de jugadas, equipaciones, entrenadores, coleccionables o estadios.',
      'Los paquetes grandes pueden ofrecer descuento en bloque e incluso un jugador Élite garantizado.',
      'Revisa la tienda con frecuencia para promociones por tiempo limitado.',
    ],
    pageRef: 'pp. 24–26',
  },
  {
    id: 'mut-subastas',
    title: 'Subastas (Auction House)',
    subtitle: 'Compra y venta entre jugadores',
    summary:
      'Accesible desde la pestaña Store. Filtra por type (tipo), tier (grado), position (posición), team (equipo), chemistry (química) y OVR (GRL).',
    details: [
      'Si alguien puja a pocos segundos del cierre, el cronómetro añade tiempo extra.',
      'Para vender, abre el artículo y elige “Auction” fijando duración, precio inicial y compra instantánea (puede aplicarse tasa de subasta).',
    ],
    pageRef: 'p. 26',
  },
  {
    id: 'mut-recompensas',
    title: 'Recompensas, Tiers, Programas y Sets',
    subtitle: 'Progreso continuo',
    summary:
      'Completa objetivos de la pestaña Live, Solo Challenges, colecciones (Sets) y programas temáticos (como Draft o Playoffs) para ganar monedas y artículos.',
    details: [
      'Tier (grado): mide la calidad de un artículo; los sobres con Élite garantizado lo indican en su descripción.',
      'Sets (conjuntos): añade artículos o coleccionables mediante Add to Set para reclamar monedas y recompensas especiales.',
      'Los coleccionables también pueden venderse rápido para conseguir monedas adicionales.',
    ],
    pageRef: 'pp. 24, 26–28',
  },
];

export const SOCIAL_AND_HELP = {
  social:
    'Madden Messenger guarda todas tus notificaciones, mensajes y recompensas de artículos, además de permitir editar tu lista de canciones. Social Sharing te notifica logros de amigos, subastas de MUT, clasificaciones en Online Head to Head y actualizaciones de liga en Franchise.',
  contact: [
    { label: 'Web oficial', value: 'easports.com/madden-nfl' },
    { label: 'Asistencia online', value: 'help.ea.com/es' },
    { label: 'Twitter', value: '@EAMaddenNFL' },
    { label: 'Facebook', value: 'EASportsMaddenNFL' },
    { label: 'Teléfono (L–V, 12:00–21:00)', value: '911 230 490' },
  ],
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  { term: 'Real Player Motion', spanish: 'Movimiento realista', category: 'Jugabilidad', definition: 'Sistema de animaciones fluidas adaptado al cuerpo y posición de cada jugador.', pageRef: 3 },
  { term: 'One-Cut (Quiebro rápido)', spanish: 'Quiebro rápido', category: 'Jugabilidad', definition: 'Cambio de dirección brusco al correr sin esprintar; si pulsas RT durante la animación obtienes un impulso.', pageRef: 3 },
  { term: 'Hit the Hole', spanish: 'Directo al hueco', category: 'Jugabilidad', definition: 'Ruta instintiva del corredor por pequeños espacios de la línea sin atascarse en los bloqueadores.', pageRef: 3 },
  { term: 'Hesitation', spanish: 'La duda', category: 'Jugabilidad', definition: 'Freno rápido con LT para encarar y desequilibrar al defensor.', pageRef: 13 },
  { term: 'Target Passing', spanish: 'Pase al objetivo', category: 'Ataque y Defensa', definition: 'Sistema manual para apuntar y colocar el balón en un punto exacto del campo usando LT + Stick izquierdo.', pageRef: 7 },
  { term: 'Bullet Pass', spanish: 'Pase bala', category: 'Ataque y Defensa', definition: 'Lanzamiento rápido y tenso manteniendo pulsado el botón del receptor.', pageRef: 7 },
  { term: 'Touch Pass', spanish: 'Pase medido', category: 'Ataque y Defensa', definition: 'Lanzamiento de arco medio pulsando dos veces el botón del receptor.', pageRef: 7 },
  { term: 'Lob Pass', spanish: 'Globo', category: 'Ataque y Defensa', definition: 'Pase alto y bombeado pulsando brevemente el botón del receptor.', pageRef: 7 },
  { term: 'Playmaker', spanish: 'Creador de jugadas', category: 'Ataque y Defensa', definition: 'Redirige al receptor más cercano con un toque del stick derecho tras el saque.', pageRef: 7 },
  { term: 'Hot Route', spanish: 'Ruta caliente', category: 'Ataque y Defensa', definition: 'Cambio rápido de trayectoria a un receptor antes del saque con Y.', pageRef: 6 },
  { term: 'No Huddle', spanish: 'Sin reunión', category: 'Ataque y Defensa', definition: 'Ritmo de ataque que corre automáticamente a la línea tras un placaje válido con el reloj en marcha.', pageRef: 5 },
  { term: 'Chew Clock', spanish: 'Consumir reloj', category: 'Ataque y Defensa', definition: 'Ajuste de tempo que baja el reloj de jugada a 10 segundos para agotar el tiempo.', pageRef: 5 },
  { term: 'Stiff Arm', spanish: 'Brazo firme', category: 'Ataque y Defensa', definition: 'Movimiento ofensivo (A) para apartar o detener al defensor que intenta placarte.', pageRef: 8 },
  { term: 'Juke / Spin / Hurdle', spanish: 'Finta / Giro / Salto', category: 'Ataque y Defensa', definition: 'Movimientos de elusión del jugador con el balón usando Stick derecho, B o Y.', pageRef: 8 },
  { term: 'Truck', spanish: 'Embestida / Empujón', category: 'Ataque y Defensa', definition: 'Choque frontal con Stick derecho ↑ para romper placajes.', pageRef: 9 },
  { term: 'Strafe', spanish: 'Movimiento lateral', category: 'Ataque y Defensa', definition: 'Desplazamiento lateral equilibrado manteniendo LT para encarar al rival o al balón.', pageRef: 9 },
  { term: 'Swat', spanish: 'Palmear balón', category: 'Ataque y Defensa', definition: 'Desviar un pase con X (en el aire) o Y (en marcaje) para forzar incompleto.', pageRef: 11 },
  { term: 'Strip Ball', spanish: 'Arrebatar balón', category: 'Ataque y Defensa', definition: 'Intento de robar el balón al portador con RB en persecución.', pageRef: 11 },
  { term: 'Player Lock', spanish: 'Bloqueo de jugador', category: 'Ataque y Defensa', definition: 'Fija la cámara y el control sobre un solo jugador (LS dos veces previo al saque).', pageRef: 6 },
  { term: 'OVR (GRL)', spanish: 'Valoración general', category: 'Franchise', definition: 'Puntuación global que resume la calidad de un jugador en su posición.', pageRef: 4 },
  { term: 'Depth Chart', spanish: 'Gráfico en detalle', category: 'Franchise', definition: 'Alineación de titulares y suplentes por posición y especialidad.', pageRef: 16 },
  { term: 'Scouting Points', spanish: 'Puntos de ojeador', category: 'Franchise', definition: 'Recursos semanales para revelar atributos y valor real de draft de los prospectos.', pageRef: 18 },
  { term: 'Focus Training', spanish: 'Entrenamiento intensivo', category: 'Franchise', definition: 'Sesión semanal dedicada a acelerar la progresión de jugadores concretos.', pageRef: 18 },
  { term: 'Commissioner Tools', spanish: 'Herramientas de administrador', category: 'Franchise', definition: 'Opciones de edición, piloto automático y coadministradores en ligas online.', pageRef: 19 },
  { term: 'Legacy Score', spanish: 'Puntuación heredada', category: 'Franchise', definition: 'Acumulado de títulos y premios que decide el ingreso al Salón de la Fama.', pageRef: 22 },
  { term: 'Auction House', spanish: 'Casa de subastas', category: 'MUT', definition: 'Mercado entre jugadores para comprar y vender artículos con monedas.', pageRef: 26 },
  { term: 'Item Binder', spanish: 'Contenedor de artículos', category: 'MUT', definition: 'Inventario filtrable de todos tus jugadores, entrenadores, equipaciones y coleccionables.', pageRef: 26 },
  { term: 'Sets', spanish: 'Conjuntos', category: 'MUT', definition: 'Colecciones donde entregas artículos requeridos a cambio de monedas o cartas de recompensa.', pageRef: 26 },
  { term: 'Tier', spanish: 'Grado', category: 'MUT', definition: 'Categoría de calidad de un artículo (por ejemplo, Oro o Élite).', pageRef: 24 },
  { term: 'Salary Cap Ranked', spanish: 'Límite salarial igualado', category: 'MUT', definition: 'Modo competitivo donde la plantilla debe ajustarse a un tope salarial común.', pageRef: 25 },
  { term: 'Play Now Live', spanish: 'Partido en vivo', category: 'Modos', definition: 'Permite jugar cualquier semana de la temporada con plantillas y estadísticas reales actualizadas.', pageRef: 15 },
];
