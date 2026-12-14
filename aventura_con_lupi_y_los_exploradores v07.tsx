import React, { useState, useEffect, useRef } from 'react';
import {
  Compass,
  BookOpen,
  Heart,
  Zap,
  Award,
  Sparkles,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Users,
  Search,
  Star,
  Download,
  Lock,
  Unlock,
  Volume2,
  VolumeX,
  Subtitles,
  Play,
  HelpCircle,
  Eye
} from 'lucide-react';

// ============================================================================
// 1. CONFIGURACIÓN DE RANGOS DE EDAD (5 NIVELES)
// ============================================================================
const AGE_GROUPS = [
  {
    id: '4-6',
    label: '4–6 años',
    title: 'Exploradores Pequeños',
    emoji: '🌱',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    desc: 'Palabras sencillas, dibujos claros y grandes valores.'
  },
  {
    id: '7-9',
    label: '7–9 años',
    title: 'Rastreadores',
    emoji: '🧭',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    desc: 'Pistas divertidas, detalles bíblicos y retos en familia.'
  },
  {
    id: '10-12',
    label: '10–12 años',
    title: 'Aventureros',
    emoji: '⛺',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
    desc: 'Contexto histórico, decisiones valientes y preguntas clave.'
  },
  {
    id: '13-15',
    label: '13–15 años',
    title: 'Guías Jóvenes',
    emoji: '🔥',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    desc: 'Análisis profundo, liderazgo y fe en la vida diaria.'
  },
  {
    id: '16-18',
    label: '16–18 años',
    title: 'Mentores',
    emoji: '⭐',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
    desc: 'Reflexión madura, propósito y aplicación transformadora.'
  }
];

// ============================================================================
// 2. ELENCO DE LA PATRULLA DE EXPLORADORES (CON VIDEOS EN ESPAÑOL EXACTOS)
// ============================================================================
const TEAM_ROSTER = [
  {
    id: 'lupi',
    name: 'Lupi',
    role: 'Lupa Mágica Guía',
    verse: 'Salmos 119:105',
    videoFile: 'lupi 1.mp4',
    color: 'from-amber-400 to-orange-500',
    badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
    description: 'Una lupa curiosa con brillo mágico que revela detalles ocultos en cada escena bíblica.',
    quote: '¡Enfoquemos la lupa! Siempre hay un tesoro escondido cuando buscamos con fe.'
  },
  {
    id: 'capibara',
    name: 'Capibara Líder',
    role: 'Guía de la Expedición',
    verse: 'Josué 1:9',
    videoFile: 'capibara 3.mp4',
    color: 'from-emerald-500 to-teal-700',
    badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    description: 'Sereno, valiente y confiable. Mantiene unido al equipo incluso en los caminos difíciles.',
    quote: '¡Paso firme, patrulla! La verdadera valentía nace de confiar en Dios.'
  },
  {
    id: 'buho',
    name: 'Búho Sabio',
    role: 'Guardián de las Escrituras',
    verse: 'Proverbios 2:6',
    videoFile: 'buho 4.mp4',
    color: 'from-indigo-500 to-purple-700',
    badgeBg: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    description: 'Con sus lentes dorados explica el contexto histórico y el significado de cada pasaje.',
    quote: 'Abrir la Biblia es abrir una ventana a la sabiduría eterna de Dios.'
  },
  {
    id: 'colibri',
    name: 'Colibrí Curioso',
    role: 'Maestro de Desafíos',
    verse: 'Filipenses 4:4',
    videoFile: 'colibri 5.mp4',
    color: 'from-teal-400 to-cyan-600',
    badgeBg: 'bg-cyan-100 text-cyan-900 border-cyan-300',
    description: 'Rápido, entusiasta y observador. Pone a prueba tu mente con preguntas sorprendentes.',
    quote: '¡Bzz-bzz! Cada pregunta es una oportunidad para descubrir algo nuevo.'
  },
  {
    id: 'ajolote',
    name: 'Ajolote Rosa',
    role: 'Guía del Corazón y Valores',
    verse: '1 Juan 4:7',
    videoFile: 'ajolote 2.mp4',
    color: 'from-pink-400 to-rose-600',
    badgeBg: 'bg-pink-100 text-pink-900 border-pink-300',
    description: 'Tierno, empático y siempre listo para escuchar y conectar la historia con nuestras emociones.',
    quote: 'Lo que aprendemos en la mente cobra vida cuando lo guardamos en el corazón.'
  },
  {
    id: 'nutria',
    name: 'Nutria Juguetona',
    role: 'Capitana de Logros e Insignias',
    verse: '1 Corintios 9:24',
    videoFile: 'nutria 6.mp4',
    color: 'from-sky-400 to-blue-600',
    badgeBg: 'bg-sky-100 text-sky-900 border-sky-300',
    description: 'Alegre y celebradora. Entrega las insignias y tarjetas coleccionables al completar cada misión.',
    quote: '¡Insignia desbloqueada! Cada paso de fe merece celebrarse con alegría.'
  }
];

// ============================================================================
// 3. COMPONENTE AVATAR 3D DE LA PATRULLA (CON FALLBACK SVG DE ALTA CALIDAD)
// ============================================================================
const CharacterAvatar = ({ character, size = 'md', className = '' }) => {
  const [imgError, setImgError] = useState(false);
  const key = (character || 'lupi').toLowerCase();

  useEffect(() => {
    setImgError(false);
  }, [key]);

  const sizeClasses = {
    xs: 'w-8 h-8',
    sm: 'w-11 h-11',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  };

  const renderFallbackSVG = () => {
    switch (key) {
      case 'lupi':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <radialGradient id="bgLupi" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#f59e0b" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#bgLupi)" />
            <path d="M62 62 L84 84" stroke="#78350f" strokeWidth="11" strokeLinecap="round" />
            <circle cx="43" cy="43" r="25" fill="#e0f2fe" stroke="#ffffff" strokeWidth="6" />
            <circle cx="37" cy="42" r="3.2" fill="#0f172a" />
            <circle cx="50" cy="42" r="3.2" fill="#0f172a" />
            <circle cx="38" cy="41" r="1.2" fill="#ffffff" />
            <circle cx="51" cy="41" r="1.2" fill="#ffffff" />
            <path d="M39 50 Q43.5 55 48 50" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          </svg>
        );
      case 'capibara':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="48" fill="#bbf7d0" />
            <ellipse cx="30" cy="34" rx="6" ry="8" fill="#78350f" />
            <ellipse cx="70" cy="34" rx="6" ry="8" fill="#78350f" />
            <rect x="24" y="32" width="52" height="44" rx="20" fill="#b45309" />
            <rect x="33" y="48" width="34" height="24" rx="12" fill="#92400e" />
            <circle cx="36" cy="44" r="2.8" fill="#1e293b" />
            <circle cx="64" cy="44" r="2.8" fill="#1e293b" />
            <ellipse cx="50" cy="31" rx="34" ry="6" fill="#15803d" />
            <path d="M32 31 Q35 16 50 16 Q65 16 68 31 Z" fill="#16a34a" />
          </svg>
        );
      case 'buho':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="48" fill="#ddd6fe" />
            <ellipse cx="50" cy="54" rx="28" ry="30" fill="#6d28d9" />
            <circle cx="39" cy="46" r="11" fill="#ffffff" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="61" cy="46" r="11" fill="#ffffff" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="39" cy="46" r="4.5" fill="#1e293b" />
            <circle cx="61" cy="46" r="4.5" fill="#1e293b" />
            <path d="M46 53 L54 53 L50 61 Z" fill="#f59e0b" />
          </svg>
        );
      case 'colibri':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="48" fill="#a7f3d0" />
            <ellipse cx="50" cy="54" rx="19" ry="24" fill="#059669" />
            <ellipse cx="50" cy="58" rx="11" ry="13" fill="#38bdf8" />
            <circle cx="43" cy="43" r="3.2" fill="#1e293b" />
            <circle cx="57" cy="43" r="3.2" fill="#1e293b" />
            <path d="M47 48 L53 48 L50 66 Z" fill="#fbbf24" />
          </svg>
        );
      case 'ajolote':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="48" fill="#fbcfe8" />
            <path d="M22 38 L12 32 M21 48 L10 48 M23 58 L13 64" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" />
            <path d="M78 38 L88 32 M79 48 L90 48 M77 58 L87 64" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" />
            <rect x="24" y="30" width="52" height="44" rx="22" fill="#f472b6" />
            <circle cx="38" cy="48" r="3.5" fill="#1e293b" />
            <circle cx="62" cy="48" r="3.5" fill="#1e293b" />
            <path d="M43 57 Q50 63 57 57" stroke="#831843" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </svg>
        );
      case 'nutria':
      default:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="48" fill="#bae6fd" />
            <circle cx="28" cy="34" r="7" fill="#78350f" />
            <circle cx="72" cy="34" r="7" fill="#78350f" />
            <rect x="25" y="30" width="50" height="44" rx="22" fill="#92400e" />
            <ellipse cx="50" cy="56" rx="18" ry="13" fill="#fde68a" />
            <circle cx="38" cy="44" r="3.2" fill="#1e293b" />
            <circle cx="62" cy="44" r="3.2" fill="#1e293b" />
            <ellipse cx="50" cy="51" rx="4.5" ry="3" fill="#1e293b" />
          </svg>
        );
    }
  };

  return (
    <div className={`${sizeClasses[size] || sizeClasses.md} rounded-full overflow-hidden border-2 border-white shadow-md bg-white flex-shrink-0 ${className}`}>
      {!imgError ? (
        <img
          src={`/cards/team/${key}.png`}
          alt={key}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        renderFallbackSVG()
      )}
    </div>
  );
};

// ============================================================================
// 4. RETRATO 3D DE PERSONAJE BÍBLICO (CON FALLBACK SVG)
// ============================================================================
const BiblicalHeroPortrait = ({ cardId, name, gradient = 'from-amber-500 to-orange-600' }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [cardId]);

  return (
    <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
      {!imgError ? (
        <img
          src={`/cards/${cardId}.png`}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-white p-4 text-center">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-2 border-2 border-white/40">
            <Sparkles className="w-10 h-10 text-amber-200" />
          </div>
          <span className="font-bold text-lg tracking-wide drop-shadow">{name}</span>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 5. DATOS COMPLETOS DE LOS 16 CAPÍTULOS BÍBLICOS
// ============================================================================
const EPISODES_DATA = [
  {
    id: 'david-goliat',
    number: 1,
    title: 'David y Goliat: Valentía en el Valle',
    scripture: '1 Samuel 17:1–50',
    theme: 'Valentía y Confianza en Dios',
    cardId: 'david',
    videoFile: '01-david.mp4',
    cardName: 'David el Valiente',
    cardTitle: 'Pastor de Fe Inquebrantable',
    cardVerse: '1 Samuel 17:45',
    cardGradient: 'from-amber-500 via-orange-600 to-red-700',
    badgeName: 'Escudo de Fe de David',
    sceneTheme: 'valley',
    summaryByAge: {
      '4-6': 'Un gigante muy grandote llamado Goliat asustaba a todos. Pero el joven pastor David confió en Dios, tomó cinco piedritas lisas del río y venció al gigante con su honda.',
      '7-9': 'En el Valle de Ela, el gigante Goliat desafiaba al ejército de Israel. David, un joven pastor de ovejas, recordó cómo Dios lo cuidaba, tomó cinco piedras lisas del arroyo y venció sin armadura.',
      '10-12': 'Mientras soldados experimentados temían a Goliat, David vio la situación desde la perspectiva de Dios. Con fe, preparación en lo pequeño y cinco piedras lisas, derrotó al gigante.',
      '13-15': 'David demostró que la verdadera fuerza no depende de la estatura ni de las armas, sino de conocer quién es Dios y recordar Sus victorias pasadas en nuestra vida.',
      '16-18': 'Ante la intimidación de Goliat, David rechazó la armadura ajena de Saúl y actuó desde su identidad auténtica en Dios, demostrando que la fe transforma crisis en testimonio.'
    },
    historicalNote: 'El Valle de Ela tenía un arroyo seco en verano lleno de piedras redondeadas de río, ideales para las hondas de los pastores de Judá.',
    clues: [
      {
        id: 'c1',
        x: 22,
        y: 64,
        silhouetteType: 'person',
        name: 'Joven David con su Honda',
        hint: 'Alguien pequeño pero muy valiente junto al arroyo...',
        detail: '¡Es David! Aunque era el menor de sus hermanos, tenía un corazón lleno de fe en Dios.',
        storyLink: 'David dejó sus ovejas al cuidado y bajó al valle sin miedo, confiando en el Señor.'
      },
      {
        id: 'c2',
        x: 46,
        y: 76,
        silhouetteType: 'stones',
        name: 'Cinco Piedras Lisas del Arroyo',
        hint: 'Algo pequeño escondido junto al agua...',
        detail: '¡Son las 5 piedras lisas! David las escogió cuidadosamente del arroyo antes de acercarse.',
        storyLink: 'Dios usa lo que tenemos en nuestras manos cuando se lo entregamos con fe.'
      },
      {
        id: 'c3',
        x: 78,
        y: 44,
        silhouetteType: 'giant',
        name: 'Goliat de Gat',
        hint: 'Una sombra gigantesca en la colina de enfrente...',
        detail: '¡Es Goliat! Medía casi tres metros y llevaba una pesada armadura de bronce.',
        storyLink: 'Goliat confiaba en su lanza y espada, pero David venía en el nombre del Señor.'
      },
      {
        id: 'c4',
        x: 62,
        y: 25,
        silhouetteType: 'crown',
        name: 'Armadura del Rey Saúl',
        hint: 'Un casco y coraza demasiado pesados...',
        detail: '¡Es la armadura que Saúl quiso prestarle! A David le quedaba enorme y decidió no usarla.',
        storyLink: 'No necesitamos imitar a otros para servir a Dios; Él nos usa tal como somos.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Qué te da un poquito de miedo hoy? Recuerda que Jesús es más grande que cualquier miedo.',
      '7-9': '¿Qué "gigante" (un problema difícil o algo que te asusta) puedes entregarle hoy a Dios en oración?',
      '10-12': 'David usó su honda porque ya había practicado cuidando ovejas. ¿Qué habilidades estás practicando hoy?',
      '13-15': '¿En qué momentos sientes presión por usar la "armadura" de otros en lugar de ser fiel a quien Dios te creó?',
      '16-18': '¿Cómo cambia tu manera de enfrentar un problema cuando lo miras desde el poder de Dios y no desde tus limitaciones?'
    },
    challenge: 'Esta semana, escribe en un papel un reto difícil ("tu gigante") y ora pidiendo valentía para dar el primer paso.',
    trivia: [
      {
        question: '¿Cuántas piedras lisas recogió David del arroyo?',
        options: ['Tres piedras', 'Cinco piedras', 'Diez piedras'],
        correctIndex: 1,
        explanation: '1 Samuel 17:40 dice que David escogió cinco piedras lisas del arroyo y las puso en su bolsa de pastor.'
      },
      {
        question: '¿Por qué David no usó la armadura del rey Saúl?',
        options: ['Porque estaba rota', 'Porque no estaba acostumbrado y le pesaba mucho', 'Porque Goliat se la quitó'],
        correctIndex: 1,
        explanation: 'David no podía caminar bien con ella porque nunca la había probado; prefirió confiar en Dios con su honda.'
      },
      {
        question: '¿En nombre de quién fue David a enfrentar a Goliat?',
        options: ['En nombre del rey Saúl', 'En nombre de sus hermanos', 'En el nombre del Señor Todopoderoso'],
        correctIndex: 2,
        explanation: 'David declaró: "Yo vengo a ti en el nombre del Señor Todopoderoso" (1 Samuel 17:45).'
      }
    ]
  },
  {
    id: 'arca-noe',
    number: 2,
    title: 'Noé y el Arca de la Promesa',
    scripture: 'Génesis 6:9–9:17',
    theme: 'Obediencia y Fidelidad de Dios',
    cardId: 'noe',
    videoFile: '02-noe.mp4',
    cardName: 'Noé el Constructor',
    cardTitle: 'Héroe de la Obediencia',
    cardVerse: 'Génesis 6:22',
    cardGradient: 'from-sky-500 via-blue-600 to-indigo-800',
    badgeName: 'Ancla de la Promesa',
    sceneTheme: 'sea',
    summaryByAge: {
      '4-6': 'Dios le pidió a Noé construir un barco gigante llamado arca. Noé obedeció, entraron los animalitos de dos en dos, y al final Dios puso un hermoso arcoíris en el cielo.',
      '7-9': 'Aunque nadie había visto nunca una lluvia así, Noé obedeció a Dios construyendo el arca durante muchos años. Dios cuidó a su familia y a los animales, y selló Su promesa con un arcoíris.',
      '10-12': 'Noé mantuvo su integridad en medio de una generación que ignoraba a Dios. Su obediencia paso a paso salvó a su familia y dio inicio a un nuevo pacto.',
      '13-15': 'Construir un arca en tierra seca requería perseverancia frente a las burlas. Noé nos enseña que obedecer a Dios vale la pena aunque no veamos aún la lluvia.',
      '16-18': 'La fe de Noé se expresó en obediencia concreta y sostenida en el tiempo (Hebreos 11:7), convirtiéndose en instrumento de preservación y pacto.'
    },
    historicalNote: 'El arca fue construida con madera resinosa (gofer) e impermeabilizada con brea por dentro y por fuera, midiendo unos 135 metros de largo.',
    clues: [
      {
        id: 'c1',
        x: 34,
        y: 55,
        silhouetteType: 'boat',
        name: 'El Gran Arca de Madera',
        hint: 'Una silueta enorme flotando sobre las aguas...',
        detail: '¡Es el Arca! Tenía tres pisos, una ventana arriba y una puerta que Dios mismo cerró.',
        storyLink: 'Noé construyó el arca exactamente como Dios le indicó.'
      },
      {
        id: 'c2',
        x: 68,
        y: 30,
        silhouetteType: 'dove',
        name: 'La Paloma con Rama de Olivo',
        hint: 'Un ave volando en lo alto del cielo...',
        detail: '¡Es la paloma mensajera! Regresó con una hoja fresca de olivo señalando que la tierra estaba seca.',
        storyLink: 'Fue la señal de esperanza de que las aguas habían bajado.'
      },
      {
        id: 'c3',
        x: 52,
        y: 20,
        silhouetteType: 'rainbow',
        name: 'El Arcoíris del Pacto',
        hint: 'Un arco brillante entre las nubes...',
        detail: '¡Es el arcoíris! Dios lo puso como recordatorio eterno de Su fidelidad y amor.',
        storyLink: 'Cada arcoíris nos recuerda que Dios siempre cumple Sus promesas.'
      },
      {
        id: 'c4',
        x: 18,
        y: 66,
        silhouetteType: 'person',
        name: 'Noé el Constructor Fiel',
        hint: 'Alguien observando el horizonte desde la orilla...',
        detail: '¡Es Noé! Caminó con Dios con paciencia y obediencia durante toda su vida.',
        storyLink: 'Al salir del arca, lo primero que hizo Noé fue agradecer a Dios.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Cómo puedes obedecer hoy con alegría a tus papás y a Dios?',
      '7-9': '¿Alguna vez te ha costado hacer lo correcto cuando otros no lo hacen? ¿Qué aprendes de Noé?',
      '10-12': '¿Qué "proyecto" de obediencia diaria (como orar, ayudar en casa o decir la verdad) te pide Dios construir hoy?',
      '13-15': '¿Cómo mantener firme tu fe cuando tus amigos no comparten tus convicciones?',
      '16-18': '¿De qué manera tu constancia en lo pequeño puede convertirse en refugio y bendición para tu familia o entorno?'
    },
    challenge: 'Dibuja o busca un arcoíris esta semana y agradece a Dios por tres promesas que Él ha cumplido en tu vida.',
    trivia: [
      {
        question: '¿Qué trajo la paloma en su pico cuando regresó al arca?',
        options: ['Una espiga de trigo', 'Una hoja fresca de olivo', 'Una flor azul'],
        correctIndex: 1,
        explanation: 'Génesis 8:11 cuenta que la paloma volvió por la tarde trayendo una hoja fresca de olivo.'
      },
      {
        question: '¿Qué señal puso Dios en las nubes como recordatorio de Su pacto?',
        options: ['Una estrella fugaz', 'Un arcoíris', 'Una luna llena'],
        correctIndex: 1,
        explanation: 'Dios puso el arcoíris en las nubes como señal del pacto entre Él y toda la tierra (Génesis 9:13).'
      },
      {
        question: '¿Qué cualidad destacó más en la vida de Noé?',
        options: ['Su obediencia fiel a Dios', 'Su velocidad para correr', 'Su riqueza en oro'],
        correctIndex: 0,
        explanation: 'La Biblia resume: "Y lo hizo así Noé; hizo conforme a todo lo que Dios le mandó" (Génesis 6:22).'
      }
    ]
  },
  {
    id: 'daniel-leones',
    number: 3,
    title: 'Daniel en el Foso de los Leones',
    scripture: 'Daniel 6:1–28',
    theme: 'Oración y Fidelidad sin Miedo',
    cardId: 'daniel',
    videoFile: '03-daniel.mp4',
    cardName: 'Daniel el Fiel',
    cardTitle: 'Hombre de Oración Constante',
    cardVerse: 'Daniel 6:22',
    cardGradient: 'from-amber-600 via-yellow-600 to-stone-800',
    badgeName: 'Sello de Oración de Daniel',
    sceneTheme: 'chamber',
    summaryByAge: {
      '4-6': 'Unos hombres envidiosos prohibieron orar a Dios, pero Daniel siguió orando con alegría. Aunque lo echaron con los leones, Dios envió un ángel que cerró la boca de los leones.',
      '7-9': 'Daniel oraba tres veces al día frente a su ventana abierta hacia Jerusalén. Cuando una ley injusta lo prohibió, él siguió fiel a Dios, y Dios lo protegió toda la noche entre los leones.',
      '10-12': 'Por su excelencia y honestidad, Daniel fue envidiado por otros gobernadores. Prefirió ser fiel a Dios antes que ceder al miedo, y su rescate glorificó a Dios en todo el reino.',
      '13-15': 'La fe de Daniel no se improvisó en la crisis; se había forjado tres veces al día en la oración cotidiana. Su integridad impactó incluso al rey Darío.',
      '16-18': 'Daniel ejemplifica la coherencia pública y privada: excelencia profesional sin corrupción y devoción innegociable ante leyes contrarias a la conciencia.'
    },
    historicalNote: 'En el Imperio Medo-Persa, una vez que el rey firmaba un edicto con su anillo de sello, ni siquiera el mismo rey podía anularlo.',
    clues: [
      {
        id: 'c1',
        x: 24,
        y: 34,
        silhouetteType: 'window',
        name: 'Ventana Abierta hacia Jerusalén',
        hint: 'Una abertura en lo alto del muro...',
        detail: '¡Es la ventana de Daniel! Tres veces al día se arrodillaba allí para orar y dar gracias a Dios.',
        storyLink: 'La oración era el hábito más importante en el día de Daniel.'
      },
      {
        id: 'c2',
        x: 50,
        y: 62,
        silhouetteType: 'person',
        name: 'Daniel Orando en Paz',
        hint: 'Alguien de rodillas con total calma en medio del foso...',
        detail: '¡Es Daniel! No sufrió ni un rasguño porque confió plenamente en su Dios.',
        storyLink: 'Dios envió Su ángel para cerrar la boca de los leones.'
      },
      {
        id: 'c3',
        x: 76,
        y: 64,
        silhouetteType: 'lion',
        name: 'Los Leones Tranquilos',
        hint: 'Una melena poderosa descansando en silencio...',
        detail: '¡Son los leones del foso! Permanecieron mansos toda la noche por el poder de Dios.',
        storyLink: 'Quien controla toda la creación cuidó a Su siervo fiel.'
      },
      {
        id: 'c4',
        x: 74,
        y: 28,
        silhouetteType: 'scroll',
        name: 'El Decreto Real Sellado',
        hint: 'Un pergamino con sello real...',
        detail: '¡Es el decreto del rey Darío! Fue una trampa creada por envidia contra Daniel.',
        storyLink: 'Al final, el rey escribió otro decreto reconociendo al Dios viviente de Daniel.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿En qué momentos del día podemos hablar con Dios? ¡Siempre!',
      '7-9': '¿Tienes un momento especial cada día para orar y darle gracias a Dios como Daniel?',
      '10-12': '¿Por qué crees que los compañeros de Daniel no encontraron ningún error o trampa en su trabajo?',
      '13-15': '¿Qué hábitos espirituales diarios te preparan hoy para mantenerte firme cuando lleguen pruebas?',
      '16-18': '¿Cómo puedes vivir con excelencia e integridad en tus estudios o trabajo sin negociar tus valores?'
    },
    challenge: 'Elige tres momentos hoy (al despertar, al comer y antes de dormir) para hacer una breve oración de gratitud.',
    trivia: [
      {
        question: '¿Cuántas veces al día oraba Daniel junto a su ventana?',
        options: ['Una vez a la semana', 'Tres veces al día', 'Solo cuando tenía problemas'],
        correctIndex: 1,
        explanation: 'Daniel se arrodillaba tres veces al día para orar y dar gracias a Dios, como lo hacía siempre (Daniel 6:10).'
      },
      {
        question: '¿Cómo sobrevivió Daniel la noche en el foso?',
        options: ['Escondiéndose detrás de una roca', 'Dios envió Su ángel y cerró la boca de los leones', 'Domando a los leones con comida'],
        correctIndex: 1,
        explanation: 'Daniel dijo al rey: "Mi Dios envió su ángel, el cual cerró la boca de los leones" (Daniel 6:22).'
      },
      {
        question: '¿Qué hizo el rey Darío al ver a Daniel sano y salvo?',
        options: ['Se enojó con Daniel', 'Reconoció que el Dios de Daniel es el Dios viviente', 'Cerró el palacio'],
        correctIndex: 1,
        explanation: 'El rey Darío ordenó en todo su reino que se respetara al Dios de Daniel (Daniel 6:26).'
      }
    ]
  },
  {
    id: 'jonas-gran-pez',
    number: 4,
    title: 'Jonás y la Segunda Oportunidad',
    scripture: 'Jonás 1–4',
    theme: 'Obediencia y Misericordia de Dios',
    cardId: 'jonas',
    videoFile: '04-jonas.mp4',
    cardName: 'Jonás el Mensajero',
    cardTitle: 'Profeta de la Segunda Oportunidad',
    cardVerse: 'Jonás 2:9',
    cardGradient: 'from-cyan-500 via-teal-600 to-blue-900',
    badgeName: 'Brújula de la Misericordia',
    sceneTheme: 'coast',
    summaryByAge: {
      '4-6': 'Dios le pidió a Jonás ir a Nínive, pero Jonás subió a un barco para ir al otro lado. Vino una tormenta, un gran pez lo cuidó tres días y luego Jonás obedeció.',
      '7-9': 'Jonás intentó huir de la misión que Dios le dio, pero en medio de una gran tormenta aprendió que no podemos escondernos de Dios. Tras ser rescatado por un gran pez, llevó el mensaje a Nínive.',
      '10-12': 'Jonás no quería que sus enemigos de Nínive fueran perdonados. A través de la tormenta y el gran pez, Dios le enseñó que Su misericordia alcanza a todas las personas.',
      '13-15': 'A veces huimos de lo que Dios nos pide por miedo o prejuicio. La historia de Jonás muestra la paciencia de Dios tanto con Nínive como con el corazón terco de Su profeta.',
      '16-18': 'El libro de Jonás confronta nuestro exclusivismo espiritual: Dios desea restaurar incluso a quienes consideramos más lejanos de Su gracia.'
    },
    historicalNote: 'Nínive era la capital del poderoso Imperio Asirio, una ciudad enorme que tomaba tres días recorrer a pie.',
    clues: [
      {
        id: 'c1',
        x: 24,
        y: 52,
        silhouetteType: 'fish',
        name: 'El Gran Pez Preparado por Dios',
        hint: 'Una silueta gigante bajo las olas del mar...',
        detail: '¡Es el gran pez! No fue un castigo para destruir a Jonás, sino un rescate para salvarlo del mar.',
        storyLink: 'Dentro del pez, Jonás oró y agradeció a Dios por salvar su vida.'
      },
      {
        id: 'c2',
        x: 45,
        y: 34,
        silhouetteType: 'boat',
        name: 'El Barco hacia Tarsis',
        hint: 'Una embarcación navegando en dirección contraria...',
        detail: '¡Es el barco a Tarsis! Jonás intentó viajar lo más lejos posible de Nínive.',
        storyLink: 'Cuando huimos de Dios, siempre terminamos en medio de tormentas innecesarias.'
      },
      {
        id: 'c3',
        x: 68,
        y: 66,
        silhouetteType: 'person',
        name: 'Jonás en la Playa de Nínive',
        hint: 'Alguien caminando hacia la gran ciudad...',
        detail: '¡Es Jonás! Dios le dio una segunda oportunidad y esta vez sí obedeció.',
        storyLink: 'Toda la ciudad de Nínive escuchó el mensaje y cambió su camino.'
      },
      {
        id: 'c4',
        x: 84,
        y: 44,
        silhouetteType: 'plant',
        name: 'La Planta de Calabacera',
        hint: 'Una planta frondosa dando sombra en el calor...',
        detail: '¡Es la calabacera! Dios la hizo crecer para dar sombra a Jonás y enseñarle sobre la compasión.',
        storyLink: 'Dios ama a cada persona y quiere que todos conozcan Su perdón.'
      }
    ],
    reflectionByAge: {
      '4-6': 'Cuando nos equivocamos, ¿qué hace Dios si le pedimos perdón? ¡Nos da otra oportunidad!',
      '7-9': '¿Hay algo bueno que sabes que debes hacer pero has estado evitando? Hoy es un buen día para hacerlo.',
      '10-12': '¿Por qué le costó tanto a Jonás alegrarse de que Dios perdonara a los habitantes de Nínive?',
      '13-15': '¿En qué áreas de tu vida sientes tentación de ir rumbo a "Tarsis" en lugar de escuchar la voz de Dios?',
      '16-18': '¿Existen personas o grupos por los que te cuesta orar? ¿Cómo refleja el corazón de Dios tu actitud hacia ellos?'
    },
    challenge: 'Pide perdón rápido si te equivocas hoy, y ofrece una segunda oportunidad a alguien que te haya fallado.',
    trivia: [
      {
        question: '¿A qué ciudad le pidió Dios a Jonás que fuera a predicar?',
        options: ['Jerusalén', 'Nínive', 'Belén'],
        correctIndex: 1,
        explanation: 'Dios le dijo: "Levántate y ve a Nínive, aquella gran ciudad" (Jonás 1:2).'
      },
      {
        question: '¿Cuánto tiempo estuvo Jonás dentro del gran pez?',
        options: ['Tres días y tres noches', 'Un mes entero', 'Una hora'],
        correctIndex: 0,
        explanation: 'Jonás estuvo en el vientre del pez tres días y tres noches (Jonás 1:17).'
      },
      {
        question: '¿Qué hicieron los habitantes de Nínive al escuchar el mensaje de Dios?',
        options: ['Se rieron de Jonás', 'Se arrepintieron y pidieron perdón a Dios', 'Cerraron las puertas de la ciudad'],
        correctIndex: 1,
        explanation: 'Desde el mayor hasta el menor creyeron a Dios, se arrepintieron y Dios los perdonó (Jonás 3:5).'
      }
    ]
  },
  {
    id: 'buen-samaritano',
    number: 5,
    title: 'El Buen Samaritano: Amor en Acción',
    scripture: 'Lucas 10:25–37',
    theme: 'Compasión y Servicio al Prójimo',
    cardId: 'samaritano',
    videoFile: '05-samaritano.mp4',
    cardName: 'El Buen Samaritano',
    cardTitle: 'Ejemplo de Amor Práctico',
    cardVerse: 'Lucas 10:37',
    cardGradient: 'from-orange-500 via-amber-600 to-yellow-700',
    badgeName: 'Corazón Solidario',
    sceneTheme: 'road',
    summaryByAge: {
      '4-6': 'Un hombre estaba lastimado en el camino. Dos personas pasaron de largo, pero un samaritano bueno se detuvo, curó sus heridas y lo cuidó con mucho amor.',
      '7-9': 'Jesús contó esta historia para enseñarnos quién es nuestro prójimo. Mientras otros siguieron de largo, un samaritano detuvo su viaje, vendó al herido y pagó para que lo cuidaran.',
      '10-12': 'En tiempos de Jesús, judíos y samaritanos no se hablaban. Por eso sorprendió tanto que fuera un samaritano quien mostrara el verdadero amor de Dios con hechos concretos.',
      '13-15': 'Amar al prójimo no es solo un sentimiento bonito; cuesta tiempo, recursos e incomodidad. El samaritano rompió barreras culturales para ayudar al necesitado.',
      '16-18': 'La parábola invierte la pregunta "¿quién es mi prójimo?" por "¿de quién me estoy haciendo prójimo hoy?", llamándonos a una compasión sin prejuicios.'
    },
    historicalNote: 'El camino de Jerusalén a Jericó descendía casi 1,000 metros a través de desfiladeros rocosos y desérticos donde solían esconderse ladrones.',
    clues: [
      {
        id: 'c1',
        x: 34,
        y: 66,
        silhouetteType: 'jar',
        name: 'Aceite y Vino para Curar',
        hint: 'Un frasco medicinal junto al camino...',
        detail: '¡Es el aceite y el vino! El samaritano los usó para limpiar y suavizar las heridas del viajero.',
        storyLink: 'No solo sintió lástima; usó lo que llevaba consigo para aliviar el dolor.'
      },
      {
        id: 'c2',
        x: 62,
        y: 58,
        silhouetteType: 'donkey',
        name: 'La Cabalgadura del Viajero',
        hint: 'Un animal fiel cargando al herido...',
        detail: '¡Es el burrito del samaritano! Él prefirió caminar a pie para que el herido viajara cómodo.',
        storyLink: 'Servir significa muchas veces ceder nuestra propia comodidad por el bien de otro.'
      },
      {
        id: 'c3',
        x: 82,
        y: 36,
        silhouetteType: 'inn',
        name: 'El Mesón del Camino',
        hint: 'Una posada segura al final del sendero...',
        detail: '¡Es el mesón! Allí lo cuidaron toda la noche y el samaritano dejó dinero para su recuperación.',
        storyLink: 'El amor verdadero da seguimiento y se asegura de que el otro esté bien.'
      },
      {
        id: 'c4',
        x: 20,
        y: 44,
        silhouetteType: 'person',
        name: 'El Samaritano Compasivo',
        hint: 'Alguien inclinándose para ayudar...',
        detail: '¡Es el Buen Samaritano! Jesús nos dijo al final: "Ve y haz tú lo mismo".',
        storyLink: 'Cualquier persona que necesita ayuda es nuestro prójimo.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Cómo puedes ayudar hoy a un amigo, hermano o compañero que esté triste o necesite ayuda?',
      '7-9': '¿Alguna vez viste a alguien solo en el recreo o en clase? ¿Qué haría el Buen Samaritano?',
      '10-12': '¿Qué excusas solemos poner para "pasar de largo" cuando alguien necesita nuestro tiempo o ayuda?',
      '13-15': '¿Existen prejuicios en tu escuela o grupo que excluyen a ciertas personas? ¿Cómo puedes tender un puente?',
      '16-18': '¿Qué recursos concretos (tiempo, escucha, habilidades, dinero) puedes poner al servicio de alguien esta semana?'
    },
    challenge: 'Realiza hoy un acto de bondad inesperado y silencioso por alguien en tu casa o escuela.',
    trivia: [
      {
        question: '¿Qué hizo el samaritano al ver al hombre herido en el camino?',
        options: ['Pasó al otro lado del camino', 'Se detuvo, curó sus heridas y lo llevó a un mesón', 'Llamó a otros y se fue rápido'],
        correctIndex: 1,
        explanation: 'Tuvo compasión, vendó sus heridas con aceite y vino, y lo llevó a un mesón para cuidarlo (Lucas 10:33–34).'
      },
      {
        question: '¿Cuál fue la enseñanza final de Jesús con esta historia?',
        options: ['Que solo ayudemos a nuestros mejores amigos', '"Ve y haz tú lo mismo"', 'Que no viajemos solos'],
        correctIndex: 1,
        explanation: 'Jesús concluyó: "Ve y haz tú lo mismo", llamándonos a ser prójimos compasivos de todos (Lucas 10:37).'
      },
      {
        question: '¿Qué usó el samaritano para curar las heridas del viajero?',
        options: ['Agua fría solamente', 'Aceite y vino', 'Hojas secas'],
        correctIndex: 1,
        explanation: 'En aquella época el vino desinfectaba y el aceite de oliva aliviaba las heridas (Lucas 10:34).'
      }
    ]
  },
  {
    id: 'calma-tormenta',
    number: 6,
    title: 'Jesús Calma la Tormenta',
    scripture: 'Marcos 4:35–41',
    theme: 'Paz y Poder de Jesús sobre el Miedo',
    cardId: 'jesus',
    videoFile: '06-jesus.mp4',
    cardName: 'Jesús, Señor de la Paz',
    cardTitle: 'Quien Calma toda Tempestad',
    cardVerse: 'Marcos 4:39',
    cardGradient: 'from-blue-500 via-indigo-600 to-violet-800',
    badgeName: 'Timón de Paz',
    sceneTheme: 'storm',
    summaryByAge: {
      '4-6': 'Jesús y sus amigos iban en una barca cuando empezó una tormenta muy fuerte. Jesús se levantó, dijo: "¡Cálmate!", y el viento y las olas obedecieron al instante.',
      '7-9': 'Mientras las olas llenaban la barca, los discípulos tuvieron mucho miedo y despertaron a Jesús. Con una sola palabra Él calmó el mar, mostrándoles que con Él estamos seguros.',
      '10-12': 'Varios discípulos eran pescadores expertos, pero esa tormenta los superó. Jesús les enseñó que la presencia del Hijo de Dios en la barca es más fuerte que cualquier tempestad.',
      '13-15': 'Estar en la voluntad de Dios no significa ausencia de tormentas, sino tener a Jesús en la barca. Su paz transforma el pánico en asombro y confianza.',
      '16-18': 'La autoridad de Cristo sobre el caos natural revela Su divinidad y nos invita a reemplazar la ansiedad por una fe anclada en Su soberanía.'
    },
    historicalNote: 'El Mar de Galilea está rodeado de montañas; los vientos fríos que bajan repentinamente por los cañones provocan tormentas súbitas y violentas.',
    clues: [
      {
        id: 'c1',
        x: 48,
        y: 62,
        silhouetteType: 'boat',
        name: 'La Barca de los Discípulos',
        hint: 'Una embarcación en medio del lago...',
        detail: '¡Es la barca! Aunque entraba agua por las olas, Jesús estaba allí mismo con ellos.',
        storyLink: 'Mientras Jesús esté en nuestra barca, nunca se hundirá.'
      },
      {
        id: 'c2',
        x: 54,
        y: 44,
        silhouetteType: 'person',
        name: 'Jesús Dando Paz al Mar',
        hint: 'Alguien de pie extendiendo Su mano con autoridad...',
        detail: '¡Es Jesús! Dijo al mar: "¡Silencio! ¡Cálmate!", y al instante hubo una gran bonanza.',
        storyLink: 'Hasta el viento y el mar obedecen la voz de Jesús.'
      },
      {
        id: 'c3',
        x: 24,
        y: 26,
        silhouetteType: 'cloud',
        name: 'Las Nubes de Tempestad',
        hint: 'Un frente de viento que se disipa...',
        detail: '¡Es la tormenta que desapareció! Pasó de un huracán a una calma total en un segundo.',
        storyLink: 'Ningún problema es demasiado grande para el poder de Cristo.'
      },
      {
        id: 'c4',
        x: 78,
        y: 24,
        silhouetteType: 'sun',
        name: 'Rayos de Calma y Bonanza',
        hint: 'Luz brillante abriéndose paso en el horizonte...',
        detail: '¡Es la calma perfecta! Los discípulos quedaron maravillados del poder de Jesús.',
        storyLink: 'Jesús trae paz tanto alrededor nuestro como dentro de nuestro corazón.'
      }
    ],
    reflectionByAge: {
      '4-6': 'Cuando escuches truenos o tengas miedo de noche, ¿a quién puedes llamar? ¡A Jesús!',
      '7-9': '¿Qué cosas te hacen sentir como en una "tormenta" (preocupaciones, exámenes, discusiones)?',
      '10-12': '¿Por qué crees que Jesús dormía tranquilo mientras los discípulos entraban en pánico?',
      '13-15': '¿Qué diferencia hay entre intentar controlar la tormenta solo y despertar a Jesús en oración?',
      '16-18': '¿Cómo puedes cultivar una paz interior que transmita calma a otros cuando atraviesan crisis?'
    },
    challenge: 'Cuando sientas estrés o enojo esta semana, detente 30 segundos, respira profundo y pide la paz de Jesús.',
    trivia: [
      {
        question: '¿Qué estaba haciendo Jesús cuando comenzó la gran tormenta?',
        options: ['Remando con fuerza', 'Durmiendo tranquilo en la popa de la barca', 'Pescando'],
        correctIndex: 1,
        explanation: 'Jesús dormía sobre un cabezal en la parte trasera de la barca (Marcos 4:38).'
      },
      {
        question: '¿Qué palabras dijo Jesús para detener el viento y las olas?',
        options: ['"¡Remen más rápido!"', '"¡Silencio! ¡Cálmate!"', '"¡Volvamos a la orilla!"'],
        correctIndex: 1,
        explanation: 'Jesús reprendió al viento y dijo al mar: "¡Silencio! ¡Cálmate!" (Marcos 4:39).'
      },
      {
        question: '¿Qué pregunta les hizo Jesús a sus discípulos después de calmar el mar?',
        options: ['"¿Por qué tienen tanto miedo? ¿Todavía no tienen fe?"', '"¿Quién trajo los remos?"', '"¿A qué hora llegamos?"'],
        correctIndex: 0,
        explanation: 'Jesús los animó a confiar en Él en lugar de dejarse dominar por el miedo (Marcos 4:40).'
      }
    ]
  },
  {
    id: 'jose-tunica',
    number: 7,
    title: 'José: Perdón y Propósito en Egipto',
    scripture: 'Génesis 37–45',
    theme: 'Perdón y Fidelidad en las Pruebas',
    cardId: 'jose',
    videoFile: '07-jose.mp4',
    cardName: 'José el Soñador',
    cardTitle: 'Gobernador que Supo Perdonar',
    cardVerse: 'Génesis 50:20',
    cardGradient: 'from-purple-500 via-indigo-600 to-amber-600',
    badgeName: 'Túnica de Perdón',
    sceneTheme: 'egypt',
    summaryByAge: {
      '4-6': 'José recibió una túnica de muchos colores. Aunque sus hermanos lo trataron mal y fue llevado a Egipto, Dios siempre estuvo con él y José perdonó a su familia.',
      '7-9': 'A pesar de ser vendido por sus hermanos y encarcelado injustamente en Egipto, José nunca dejó de confiar en Dios. Llegó a ser gobernador y salvó a su familia del hambre.',
      '10-12': 'José pasó del pozo a la cárcel y de la cárcel al palacio. Cuando tuvo el poder de vengarse de sus hermanos, eligió perdonarlos con lágrimas de amor.',
      '13-15': 'Dios usó cada injusticia que José sufrió para prepararlo como líder y salvar miles de vidas. El perdón liberó el corazón de José del rencor.',
      '16-18': '"Ustedes pensaron hacerme mal, pero Dios lo encaminó para bien" (Génesis 50:20): una lección magistral sobre soberanía divina y reconciliación.'
    },
    historicalNote: 'En el antiguo Egipto, los graneros reales almacenaban trigo durante los siete años de abundancia para distribuirlo en las épocas de sequía.',
    clues: [
      {
        id: 'c1',
        x: 24,
        y: 54,
        silhouetteType: 'robe',
        name: 'La Túnica de Muchos Colores',
        hint: 'Una vestidura especial regalada por su padre...',
        detail: '¡Es la túnica especial de José! Representaba el cariño de su padre Jacob.',
        storyLink: 'Aunque le quitaron su túnica, nadie pudo quitarle los sueños que Dios le dio.'
      },
      {
        id: 'c2',
        x: 52,
        y: 64,
        silhouetteType: 'wheat',
        name: 'Espigas de los Siete Años',
        hint: 'Un manojo dorado de trigo abundante...',
        detail: '¡Son las espigas del sueño del faraón! Dios le dio sabiduría a José para interpretarlas.',
        storyLink: 'Gracias a esa sabiduría, Egipto guardó alimento suficiente para vencer el hambre.'
      },
      {
        id: 'c3',
        x: 78,
        y: 52,
        silhouetteType: 'person',
        name: 'José Gobernador de Egipto',
        hint: 'Un líder sabio y compasivo...',
        detail: '¡Es José! Dios lo exaltó después de años de fidelidad en lo difícil.',
        storyLink: 'José abrazó a sus hermanos y los perdonó por completo.'
      },
      {
        id: 'c4',
        x: 68,
        y: 26,
        silhouetteType: 'stars',
        name: 'El Sol, la Luna y Once Estrellas',
        hint: 'Astros brillando en el cielo nocturno...',
        detail: '¡Son los sueños proféticos de José! Dios ya tenía un plan de salvación desde el principio.',
        storyLink: 'Los planes de Dios siempre se cumplen a Su tiempo perfecto.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Por qué es tan bonito perdonar cuando alguien nos hace sentir mal?',
      '7-9': '¿Cómo logró José no guardar rencor en su corazón durante tantos años?',
      '10-12': '¿Alguna vez algo que parecía muy malo terminó trayendo algo bueno después?',
      '13-15': '¿Qué significa confiar en que Dios "encamina para bien" incluso las etapas injustas?',
      '16-18': '¿Hay alguna herida del pasado que necesites entregar a Dios para perdonar como José?'
    },
    challenge: 'Si tuviste un desacuerdo reciente con alguien en casa o con un amigo, da hoy el primer paso para reconciliarte.',
    trivia: [
      {
        question: '¿Qué regalo especial le dio Jacob a su hijo José?',
        options: ['Una espada de plata', 'Una túnica de muchos colores', 'Un caballo blanco'],
        correctIndex: 1,
        explanation: 'Israel amaba mucho a José y le hizo una túnica especial de diversos colores (Génesis 37:3).'
      },
      {
        question: '¿Qué hizo José cuando sus hermanos llegaron a Egipto pidiendo alimento?',
        options: ['Los metió a la cárcel para siempre', 'Los perdonó, los abrazó y les dio alimento', 'Fingió no conocerlos y los echó'],
        correctIndex: 1,
        explanation: 'José lloró de emoción, los perdonó y cuidó de toda su familia (Génesis 45:14–15).'
      },
      {
        question: '¿Cuántos años de abundancia y cuántos de escasez anunció José al faraón?',
        options: ['7 años de abundancia y 7 de escasez', '3 años y 3 años', '10 años y 2 años'],
        correctIndex: 0,
        explanation: 'Dios reveló a José siete años de gran abundancia seguidos de siete años de hambre (Génesis 41:29–30).'
      }
    ]
  },
  {
    id: 'panes-peces',
    number: 8,
    title: 'Cinco Panes y Dos Peces',
    scripture: 'Juan 6:1–14',
    theme: 'Generosidad y Milagros de Jesús',
    cardId: 'nino-panes',
    videoFile: '08-nino-panes.mp4',
    cardName: 'El Niño Generoso',
    cardTitle: 'Quien Compartió su Merienda con Jesús',
    cardVerse: 'Juan 6:9',
    cardGradient: 'from-emerald-500 via-teal-600 to-amber-600',
    badgeName: 'Canasta Multiplicada',
    sceneTheme: 'hillside',
    summaryByAge: {
      '4-6': 'Mucha gente tenía hambre escuchando a Jesús. Un niño compartió sus cinco pancitos y dos peces, Jesús dio gracias y alcanzó para más de cinco mil personas.',
      '7-9': 'Miles de personas seguían a Jesús en una colina. Un muchacho ofreció su pequeño almuerzo de cinco panes y dos peces; en manos de Jesús, se multiplicó hasta sobrar doce canastas.',
      '10-12': 'Los discípulos veían un problema imposible, pero un joven puso lo poco que tenía en manos de Jesús. Dios multiplica lo que compartimos con generosidad.',
      '13-15': 'No importa cuán pequeños parezcan nuestros recursos o talentos: cuando los entregamos a Jesús sin egoísmo, Él los multiplica para bendecir a multitudes.',
      '16-18': 'El milagro de la multiplicación contrasta la mentalidad de escasez de los discípulos con la abundancia del Reino cuando hay generosidad.'
    },
    historicalNote: 'Los panes de cebada eran el alimento cotidiano de las familias humildes en Galilea, acompañados de pequeños peces secos del lago.',
    clues: [
      {
        id: 'c1',
        x: 26,
        y: 62,
        silhouetteType: 'person',
        name: 'El Muchacho Generoso',
        hint: 'Un joven dispuesto a compartir su merienda...',
        detail: '¡Es el muchacho de Juan 6! No se quedó con su comida escondida; la entregó a Jesús.',
        storyLink: 'Un gesto generoso de un niño inició uno de los milagros más famosos.'
      },
      {
        id: 'c2',
        x: 50,
        y: 66,
        silhouetteType: 'bread',
        name: 'Cinco Panes y Dos Peces',
        hint: 'Una pequeña merienda sobre la hierba...',
        detail: '¡Son los 5 panes de cebada y 2 pececillos! Parecía muy poco para tanta gente.',
        storyLink: 'Jesús tomó los panes, dio gracias a Dios y comenzó a repartir.'
      },
      {
        id: 'c3',
        x: 76,
        y: 58,
        silhouetteType: 'basket',
        name: 'Doce Canastas Llenas',
        hint: 'Canastas rebosantes recogidas al final...',
        detail: '¡Son las 12 canastas que sobraron! Todos comieron hasta quedar satisfechos.',
        storyLink: 'Cuando compartimos con Jesús, siempre sobra bendición.'
      },
      {
        id: 'c4',
        x: 62,
        y: 28,
        silhouetteType: 'sun',
        name: 'La Colina junto a Galilea',
        hint: 'Un cielo luminoso sobre la multitud...',
        detail: '¡Es la ladera verde junto al Mar de Galilea! Más de cinco mil personas presenciaron el milagro.',
        storyLink: 'Jesús se preocupa tanto por nuestro corazón como por nuestras necesidades diarias.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Qué puedes compartir hoy con alegría (un juguete, tu merienda, una sonrisa)?',
      '7-9': 'A veces pensamos "lo que yo tengo es muy poquito". ¿Qué pasa cuando se lo damos a Jesús?',
      '10-12': '¿Qué talentos, tiempo o cosas tienes hoy que podrías poner al servicio de otros?',
      '13-15': '¿Por qué solemos enfocarnos en lo que nos falta en lugar de ofrecer lo que sí tenemos?',
      '16-18': '¿Cómo puedes practicar la generosidad radical en tu comunidad o grupo de amigos esta semana?'
    },
    challenge: 'Comparte hoy algo tuyo (comida, tiempo para ayudar o un detalle) con alguien sin esperar nada a cambio.',
    trivia: [
      {
        question: '¿Cuántos panes y peces compartió el muchacho con Jesús?',
        options: ['5 panes y 2 peces', '2 panes y 5 peces', '10 panes y 1 pez'],
        correctIndex: 0,
        explanation: 'Andrés dijo: "Aquí está un muchacho que tiene cinco panes de cebada y dos pececillos" (Juan 6:9).'
      },
      {
        question: '¿Qué hizo Jesús antes de repartir los panes y los peces?',
        options: ['Los partió en pedacitos minúsculos', 'Dio gracias a Dios', 'Pidió dinero a la gente'],
        correctIndex: 1,
        explanation: 'Jesús tomó los panes y, habiendo dado gracias, los repartió entre todos (Juan 6:11).'
      },
      {
        question: '¿Cuántas canastas llenas se recogieron con lo que sobró?',
        options: ['Dos canastas', 'Siete canastas', 'Doce canastas'],
        correctIndex: 2,
        explanation: 'Recogieron doce canastas llenas de los pedazos que sobraron (Juan 6:13).'
      }
    ]
  },
  {
    id: 'moises-mar-rojo',
    number: 9,
    title: 'Moisés y el Camino en el Mar Rojo',
    scripture: 'Éxodo 14:1–31',
    theme: 'Confianza cuando No Hay Salida',
    cardId: 'moises',
    videoFile: '09-moises.mp4',
    cardName: 'Moisés el Libertador',
    cardTitle: 'Líder que Vio Abrirse el Mar',
    cardVerse: 'Éxodo 14:14',
    cardGradient: 'from-teal-500 via-blue-700 to-indigo-900',
    badgeName: 'Vara de la Libertad',
    sceneTheme: 'redsea',
    summaryByAge: {
      '4-6': 'El pueblo de Dios llegó frente a un mar enorme sin barcos. Moisés levantó su vara obedeciendo a Dios, ¡y el mar se abrió en dos para que pasaran en seco!',
      '7-9': 'Acorralados entre el ejército egipcio y el Mar Rojo, los israelitas tuvieron miedo. Moisés les dijo que no temieran, extendió su mano sobre el mar y Dios abrió un camino en medio del agua.',
      '10-12': 'Cuando parecía que no había escapatoria, Dios demostró Su poder abriendo paso donde no existía camino, guiando a Su pueblo con columna de nube y fuego.',
      '13-15': '"El Señor peleará por ustedes, y ustedes se quedarán tranquilos" (Éxodo 14:14). La fe avanza incluso cuando el mar todavía no se ha abierto.',
      '16-18': 'El cruce del Mar Rojo es el paradigma bíblico de redención: Dios abre caminos imposibles cuando obedecemos Su llamado a avanzar.'
    },
    historicalNote: 'Durante el cruce, una columna de nube y fuego se interpuso entre el campamento de Israel y el ejército que los perseguía para protegerlos toda la noche.',
    clues: [
      {
        id: 'c1',
        x: 28,
        y: 54,
        silhouetteType: 'person',
        name: 'Moisés con su Vara',
        hint: 'Un líder extendiendo su mano frente a las aguas...',
        detail: '¡Es Moisés! Obedeció la orden de Dios de extender su mano sobre el mar.',
        storyLink: 'Dios dijo a Moisés: "Di a los hijos de Israel que marchen".'
      },
      {
        id: 'c2',
        x: 50,
        y: 68,
        silhouetteType: 'path',
        name: 'Camino Seco en el Fondo del Mar',
        hint: 'Un sendero firme entre dos muros de agua...',
        detail: '¡Es el camino en seco! El fondo del mar se secó por completo para que todos cruzaran seguros.',
        storyLink: 'Cuando Dios abre un camino, lo hace con total seguridad para Sus hijos.'
      },
      {
        id: 'c3',
        x: 50,
        y: 24,
        silhouetteType: 'pillar',
        name: 'Columna de Nube y Fuego',
        hint: 'Una luz protectora en lo alto del cielo...',
        detail: '¡Es la columna de nube y fuego! Guiaba a Israel de día y los iluminaba de noche.',
        storyLink: 'La presencia de Dios nunca abandonó a Su pueblo.'
      },
      {
        id: 'c4',
        x: 78,
        y: 46,
        silhouetteType: 'wave',
        name: 'Muros de Agua a Ambos Lados',
        hint: 'Olas detenidas como paredes cristalinas...',
        detail: '¡Son las aguas divididas! El creador del universo detuvo el mar con un fuerte viento.',
        storyLink: 'Al llegar al otro lado, todo el pueblo cantó alabanzas de gratitud.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Sabías que para Dios nada es imposible? ¡Él siempre cuida de ti!',
      '7-9': 'Cuando sientes que un problema no tiene solución, ¿qué nos enseña la historia de Moisés?',
      '10-12': '¿Por qué Dios le dijo a Moisés "di al pueblo que marche" antes de que las aguas terminaran de abrirse?',
      '13-15': '¿Qué diferencia hay entre paralizarse por el pánico y avanzar confiando en que Dios abrirá paso?',
      '16-18': 'Recuerda un "Mar Rojo" pasado en tu vida o familia donde Dios abrió una salida inesperada.'
    },
    challenge: 'Anota un versículo de confianza (Éxodo 14:14) en un lugar visible de tu cuarto esta semana.',
    trivia: [
      {
        question: '¿Qué le dijo Moisés al pueblo cuando vieron el mar frente a ellos?',
        options: ['"¡Corran a esconderse!"', '"No teman; estén firmes y vean la salvación del Señor"', '"Construyamos balsas"'],
        correctIndex: 1,
        explanation: 'Moisés animó al pueblo a no temer y confiar en la salvación de Dios (Éxodo 14:13).'
      },
      {
        question: '¿Cómo cruzaron los israelitas el Mar Rojo?',
        options: ['Nadando rápido', 'En barcos pesqueros', 'Caminando en tierra seca entre dos muros de agua'],
        correctIndex: 2,
        explanation: 'Los hijos de Israel entraron por en medio del mar en seco, teniendo las aguas como muro a derecha e izquierda (Éxodo 14:22).'
      },
      {
        question: '¿Qué señal guiaba y protegía al pueblo de día y de noche?',
        options: ['Una columna de nube y fuego', 'Un mapa de oro', 'Una bandada de águilas'],
        correctIndex: 0,
        explanation: 'Dios iba delante de ellos de día en columna de nube y de noche en columna de fuego (Éxodo 13:21).'
      }
    ]
  },
  {
    id: 'buen-pastor',
    number: 10,
    title: 'La Oveja Perdida y el Buen Pastor',
    scripture: 'Lucas 15:1–7',
    theme: 'El Amor Personal de Jesús por Cada Uno',
    cardId: 'buen-pastor',
    videoFile: '10-buen-pastor.mp4',
    cardName: 'El Buen Pastor',
    cardTitle: 'Quien Busca con Amor a Cada Oveja',
    cardVerse: 'Lucas 15:5',
    cardGradient: 'from-green-500 via-emerald-600 to-teal-800',
    badgeName: 'Cayado del Buen Pastor',
    sceneTheme: 'pasture',
    summaryByAge: {
      '4-6': 'Un pastor tenía cien ovejitas, pero una se perdió. Dejó a las noventa y nueve seguras, buscó a la perdida hasta encontrarla y la cargó feliz sobre sus hombros.',
      '7-9': 'Jesús contó esta parábola para mostrarnos cuánto valemos para Él. Aunque tenga cien ovejas, si una se pierde, el Buen Pastor la busca con amor y celebra al encontrarla.',
      '10-12': 'Para un pastor oriental, cada oveja tenía nombre propio. Jesús nos muestra que Dios no nos ve como un número más, sino que conoce y ama a cada persona personalmente.',
      '13-15': 'Cuando nos sentimos alejados o equivocados, Dios no nos rechaza; sale a nuestro encuentro con gracia y alegría para traernos de vuelta a casa.',
      '16-18': 'La parábola de la oveja perdida revela la iniciativa redentora de Dios: es el Pastor quien toma la iniciativa de buscar, rescatar y restaurar.'
    },
    historicalNote: 'Los pastores en Israel usaban un cayado curvo para rescatar ovejas que caían en grietas o zarzas, y las cargaban sobre sus hombros para no cansarlas.',
    clues: [
      {
        id: 'c1',
        x: 24,
        y: 62,
        silhouetteType: 'sheep',
        name: 'La Ovejita Perdida',
        hint: 'Una pequeña silueta lanuda lejos del rebaño...',
        detail: '¡Es la ovejita número 100! Se alejó del camino, pero el Pastor nunca la olvidó.',
        storyLink: 'Cada uno de nosotros es único e irremplazable para Jesús.'
      },
      {
        id: 'c2',
        x: 56,
        y: 48,
        silhouetteType: 'person',
        name: 'El Buen Pastor con su Cayado',
        hint: 'Alguien buscando con ternura entre las colinas...',
        detail: '¡Es el Buen Pastor! Cuando la encontró, la puso sobre sus hombros lleno de alegría.',
        storyLink: 'Jesús dijo: "Yo soy el buen pastor; el buen pastor su vida da por las ovejas".'
      },
      {
        id: 'c3',
        x: 78,
        y: 66,
        silhouetteType: 'flock',
        name: 'El Redil Seguro',
        hint: 'Un refugio tranquilo en la pradera...',
        detail: '¡Es el redil de las 99 ovejas! Todas quedaron seguras mientras el Pastor iba al rescate.',
        storyLink: 'En los brazos de Jesús siempre hay cuidado y protección.'
      },
      {
        id: 'c4',
        x: 42,
        y: 26,
        silhouetteType: 'heart',
        name: 'Fiesta de Alegría en el Cielo',
        hint: 'Un símbolo de amor y celebración en lo alto...',
        detail: '¡Es el gozo del Pastor! Invitó a todos sus amigos a celebrar porque halló su oveja.',
        storyLink: 'Hay gran alegría en el cielo por cada corazón que vuelve a Dios.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Sabías que Jesús te conoce por tu nombre y te quiere muchísimo?',
      '7-9': '¿Cómo te hace sentir saber que Jesús te busca con alegría cuando te sientes solo o triste?',
      '10-12': '¿Cómo podemos ayudar a un amigo que se siente "perdido" o alejado de los demás?',
      '13-15': '¿Por qué a veces cuesta aceptar que Dios nos recibe con alegría y no con regaños cuando volvemos a Él?',
      '16-18': '¿De qué manera puedes reflejar el corazón del Buen Pastor con personas que hoy se sienten marginadas?'
    },
    challenge: 'Envía hoy un mensaje o saluda con cariño a alguien que hace tiempo no ves o que se sienta solo.',
    trivia: [
      {
        question: '¿Cuántas ovejas tenía en total el pastor de la historia?',
        options: ['Cincuenta ovejas', 'Cien ovejas', 'Doce ovejas'],
        correctIndex: 1,
        explanation: 'El pastor tenía cien ovejas y, al perderse una, fue a buscarla hasta hallarla (Lucas 15:4).'
      },
      {
        question: '¿Dónde puso el pastor a la oveja cuando la encontró?',
        options: ['La hizo correr detrás de él', 'La puso sobre sus hombros gozoso', 'La dejó en la montaña'],
        correctIndex: 1,
        explanation: 'Cuando la encuentra, la pone sobre sus hombros gozoso (Lucas 15:5).'
      },
      {
        question: '¿Qué hizo el pastor al regresar a casa con la oveja encontrada?',
        options: ['Reunió a sus amigos y vecinos para celebrar con alegría', 'Se fue a dormir sin decir nada', 'Vendió la oveja'],
        correctIndex: 0,
        explanation: 'Llamó a sus amigos y vecinos diciendo: "Gócense conmigo, porque he encontrado mi oveja que se había perdido" (Lucas 15:6).'
      }
    ]
  },
  {
    id: 'camino-damasco',
    number: 11,
    title: 'Pablo: Una Nueva Luz en el Camino',
    scripture: 'Hechos 9:1–22',
    theme: 'Transformación y Propósito Nuevo',
    cardId: 'pablo',
    videoFile: '11-pablo.mp4',
    cardName: 'Apóstol Pablo',
    cardTitle: 'Mensajero Transformado por la Luz',
    cardVerse: 'Hechos 9:15',
    cardGradient: 'from-amber-400 via-yellow-500 to-orange-700',
    badgeName: 'Antorcha de Transformación',
    sceneTheme: 'damascus',
    summaryByAge: {
      '4-6': 'Saulo iba por el camino haciendo cosas malas, pero una luz muy brillante del cielo lo detuvo. Jesús habló con él, cambió su corazón y se convirtió en el gran amigo Pablo.',
      '7-9': 'Saulo perseguía a los amigos de Jesús, hasta que una luz resplandeciente lo rodeó camino a Damasco. Allí conoció a Jesús, recuperó la vista y dedicó su vida a compartir Su amor.',
      '10-12': 'Nadie imaginaba que Saulo cambiaría, pero Jesús transformó su vida por completo. Con ayuda de Ananías, Saulo pasó de perseguidor a ser el apóstol Pablo.',
      '13-15': 'La historia de Pablo demuestra que nadie está demasiado lejos para ser transformado por Cristo. Jesús convirtió su carácter intenso en pasión por el evangelio.',
      '16-18': 'El encuentro en el camino a Damasco reorientó toda la formación, intelecto y energía de Pablo hacia una misión global de gracia y reconciliación.'
    },
    historicalNote: 'Damasco es una de las ciudades habitadas más antiguas del mundo, situada a unos 220 kilómetros al norte de Jerusalén.',
    clues: [
      {
        id: 'c1',
        x: 48,
        y: 24,
        silhouetteType: 'light',
        name: 'Resplandor del Cielo',
        hint: 'Un destello más brillante que el sol del mediodía...',
        detail: '¡Es la luz celestial! Rodeó a Saulo en el camino y lo hizo detenerse por completo.',
        storyLink: 'Jesús le habló directamente con amor y verdad.'
      },
      {
        id: 'c2',
        x: 34,
        y: 62,
        silhouetteType: 'person',
        name: 'Saulo Transformado en Pablo',
        hint: 'Un viajero arrodillado en el camino...',
        detail: '¡Es Saulo! Preguntó: "Señor, ¿qué quieres que yo haga?", iniciando una vida nueva.',
        storyLink: 'De perseguir a la iglesia pasó a escribir gran parte del Nuevo Testamento.'
      },
      {
        id: 'c3',
        x: 74,
        y: 54,
        silhouetteType: 'city',
        name: 'La Calle Recta de Damasco',
        hint: 'Las puertas de una ciudad antigua al final del camino...',
        detail: '¡Es Damasco! Allí un discípulo llamado Ananías oró por él para que recuperara la vista.',
        storyLink: 'Dios usa a amigos valientes como Ananías para recibir a quienes comienzan de nuevo.'
      },
      {
        id: 'c4',
        x: 82,
        y: 32,
        silhouetteType: 'scroll',
        name: 'Cartas de Esperanza',
        hint: 'Rollos escritos con mensajes de fe...',
        detail: '¡Son las cartas de Pablo! Llevó el mensaje de Jesús por ciudades y mares.',
        storyLink: 'Con Cristo siempre es posible escribir un nuevo capítulo.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Sabías que Jesús puede ayudar a cualquier persona a tener un corazón bueno y nuevo?',
      '7-9': '¿Qué te sorprende más de cómo Jesús cambió la vida de Saulo en el camino a Damasco?',
      '10-12': '¿Por qué fue tan valiente Ananías al ir a visitar y abrazar a Saulo como hermano?',
      '13-15': '¿Alguna vez juzgaste a alguien pensando "nunca va a cambiar"? ¿Qué te enseña esta historia?',
      '16-18': '¿Qué habilidades o pasiones de tu vida quiere redirigir Dios hacia un propósito que bendiga a otros?'
    },
    challenge: 'Ora hoy por alguien a quien creas difícil de alcanzar o con quien te cueste llevarte bien.',
    trivia: [
      {
        question: '¿Hacia qué ciudad viajaba Saulo cuando vio la gran luz del cielo?',
        options: ['Jericó', 'Damasco', 'Nazaret'],
        correctIndex: 1,
        explanation: 'Iba acercándose a Damasco cuando repentinamente lo rodeó un resplandor del cielo (Hechos 9:3).'
      },
      {
        question: '¿Quién oró por Saulo en Damasco para que recuperara la vista?',
        options: ['Ananías', 'Gedeón', 'Noé'],
        correctIndex: 0,
        explanation: 'Dios envió a un discípulo llamado Ananías, quien puso sus manos sobre él y sanó su vista (Hechos 9:17–18).'
      },
      {
        question: '¿Qué hizo Pablo después de recuperar la vista y ser bautizado?',
        options: ['Se escondió para siempre', 'Comenzó a predicar con valentía acerca de Jesús', 'Volvió a perseguir a los discípulos'],
        correctIndex: 1,
        explanation: 'Enseguida comenzó a anunciar en las sinagogas que Jesús es el Hijo de Dios (Hechos 9:20).'
      }
    ]
  },
  {
    id: 'ester-valiente',
    number: 12,
    title: 'La Reina Ester: Valentía en el Palacio',
    scripture: 'Ester 4:1–5:8',
    theme: 'Valentía y Propósito en el Momento Justo',
    cardId: 'ester',
    videoFile: '12-ester.mp4',
    cardName: 'Reina Ester',
    cardTitle: 'Valiente Defensora de su Pueblo',
    cardVerse: 'Ester 4:14',
    cardGradient: 'from-rose-500 via-purple-600 to-amber-500',
    badgeName: 'Corona de Valentía',
    sceneTheme: 'palace',
    summaryByAge: {
      '4-6': 'La reina Ester fue muy valiente para hablar con el rey y pedirle que salvara a su familia y a todo su pueblo. Dios le dio gracia y todos fueron salvados.',
      '7-9': 'Cuando un hombre malvado quiso hacer daño al pueblo de Ester, ella oró, ayunó y se presentó ante el rey con valentía aunque era peligroso, logrando salvar a su gente.',
      '10-12': 'Su primo Mardoqueo le recordó: "¿Quién sabe si para esta hora has llegado al reino?". Ester arriesgó su propia seguridad para defender a los inocentes.',
      '13-15': 'La valentía de Ester no fue impulsiva: estuvo precedida por tres días de oración y ayuno, sabiduría estratégica y disposición a defender la justicia.',
      '16-18': 'Ester nos desafía a entender nuestra posición, influencia y oportunidades como plataformas dadas por Dios para defender a otros ("para esta hora").'
    },
    historicalNote: 'En la corte persa de Susa, presentarse ante el rey en el patio interior sin ser llamado podía costar la vida, a menos que el rey extendiera su cetro de oro.',
    clues: [
      {
        id: 'c1',
        x: 34,
        y: 54,
        silhouetteType: 'person',
        name: 'La Reina Ester',
        hint: 'Una figura real avanzando con determinación...',
        detail: '¡Es la reina Ester! Dejó el miedo atrás para interceder por todo su pueblo.',
        storyLink: 'Antes de entrar al salón real, pidió a todos que oraran y ayunaran tres días.'
      },
      {
        id: 'c2',
        x: 64,
        y: 48,
        silhouetteType: 'scepter',
        name: 'El Cetro de Oro del Rey',
        hint: 'Un cetro real extendido en señal de favor...',
        detail: '¡Es el cetro de oro! El rey Asuero lo extendió hacia Ester y escuchó su petición.',
        storyLink: 'Dios abrió el corazón del rey y concedió favor a Ester.'
      },
      {
        id: 'c3',
        x: 50,
        y: 26,
        silhouetteType: 'crown',
        name: 'La Corona del Propósito',
        hint: 'Una corona brillante sobre los pilares...',
        detail: '¡Es la corona real! Ester entendió que su lugar en el palacio tenía un propósito mayor.',
        storyLink: '"¿Quién sabe si para esta hora has llegado al reino?" (Ester 4:14).'
      },
      {
        id: 'c4',
        x: 78,
        y: 66,
        silhouetteType: 'scroll',
        name: 'El Edicto de Salvación',
        hint: 'Un documento real que trajo alegría al pueblo...',
        detail: '¡Es el nuevo decreto! El peligro se transformó en celebración y paz para todo Israel.',
        storyLink: 'La valentía de una sola persona salvó a toda una nación.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Cómo puedes ser valiente hoy para ayudar o defender a un amigo?',
      '7-9': 'Ester pidió a sus amigos que oraran por ella antes de hacer algo difícil. ¿A quién pides que ore contigo?',
      '10-12': '¿Qué significa la frase "para esta hora has llegado al reino" aplicada a tu familia o escuela?',
      '13-15': '¿En qué situaciones te cuesta alzar la voz cuando ves una injusticia o burla hacia alguien?',
      '16-18': '¿Qué espacios de influencia tienes hoy donde Dios te llama a actuar con sabiduría y valentía?'
    },
    challenge: 'Defiende o incluye hoy a alguien que esté siendo dejado de lado en tu grupo o escuela.',
    trivia: [
      {
        question: '¿Qué pidió Ester a su pueblo antes de presentarse ante el rey?',
        options: ['Que le prepararan un vestido nuevo', 'Que oraran y ayunaran por tres días', 'Que huyeran del palacio'],
        correctIndex: 1,
        explanation: 'Ester pidió que oraran y ayunaran por ella durante tres días antes de entrar ante el rey (Ester 4:16).'
      },
      {
        question: '¿Qué hizo el rey Asuero cuando vio a Ester en el patio interior?',
        options: ['Extendió hacia ella su cetro de oro', 'Cerró las puertas', 'La mandó llamar otro año'],
        correctIndex: 0,
        explanation: 'Al verla, el rey extendió hacia Ester el cetro de oro que tenía en la mano (Ester 5:2).'
      },
      {
        question: '¿Qué frase famosa le dijo Mardoqueo a Ester?',
        options: ['"Mejor quédate callada"', '"¿Quién sabe si para esta hora has llegado al reino?"', '"Nadie puede ayudarte"'],
        correctIndex: 1,
        explanation: 'Mardoqueo la animó recordándole que Dios la había puesto allí para ese momento clave (Ester 4:14).'
      }
    ]
  },
  {
    id: 'zaqueo-sicomoro',
    number: 13,
    title: 'Zaqueo en el Sicómoro',
    scripture: 'Lucas 19:1–10',
    theme: 'Cambio de Corazón y Generosidad',
    cardId: 'zaqueo',
    videoFile: '13-zaqueo.mp4',
    cardName: 'Zaqueo de Jericó',
    cardTitle: 'Un Corazón Renovado por Jesús',
    cardVerse: 'Lucas 19:9',
    cardGradient: 'from-emerald-500 via-green-600 to-amber-600',
    badgeName: 'Hoja del Sicómoro',
    sceneTheme: 'jericho',
    summaryByAge: {
      '4-6': 'Zaqueo era bajito y subió a un árbol para ver a Jesús. Jesús lo miró con cariño, lo llamó por su nombre y fue a comer a su casa. ¡Zaqueo se volvió bueno y generoso!',
      '7-9': 'Zaqueo cobraba impuestos de más y nadie lo quería en Jericó. Al trepar a un árbol sicómoro para ver a Jesús, Jesús lo llamó por su nombre y su vida cambió por completo.',
      '10-12': 'La gente criticó que Jesús entrara a la casa de Zaqueo, pero el amor de Jesús logró lo que ningún castigo pudo: Zaqueo devolvió lo injusto y compartió con los pobres.',
      '13-15': 'Jesús vio en Zaqueo no lo que había sido, sino lo que podía llegar a ser. El encuentro genuino con Cristo produce arrepentimiento real y restitución.',
      '16-18': '"El Hijo del Hombre vino a buscar y a salvar lo que se había perdido" (Lucas 19:10): la gracia no ignora la justicia, sino que inspira a reparar el daño con alegría.'
    },
    historicalNote: 'El sicómoro de Jericó es un árbol frondoso de tronco corto y ramas bajas y fuertes, muy fácil de trepar para mirar por encima de una multitud.',
    clues: [
      {
        id: 'c1',
        x: 28,
        y: 34,
        silhouetteType: 'tree',
        name: 'El Árbol Sicómoro',
        hint: 'Unas ramas frondosas sobre el camino de Jericó...',
        detail: '¡Es el árbol sicómoro! Zaqueo corrió adelante y se subió allí porque era de baja estatura.',
        storyLink: 'Cuando queremos ver a Jesús de verdad, superamos cualquier obstáculo.'
      },
      {
        id: 'c2',
        x: 34,
        y: 44,
        silhouetteType: 'person',
        name: 'Zaqueo Bajando con Alegría',
        hint: 'Alguien sonriendo entre las ramas...',
        detail: '¡Es Zaqueo! Jesús alzó la vista y le dijo: "Zaqueo, date prisa, desciende, porque hoy es necesario que pose yo en tu casa".',
        storyLink: 'Jesús conoce nuestro nombre y quiere entrar en nuestro hogar.'
      },
      {
        id: 'c3',
        x: 68,
        y: 62,
        silhouetteType: 'coins',
        name: 'Monedas Devueltas con Justicia',
        hint: 'Una bolsa de monedas compartida con los pobres...',
        detail: '¡Es la restitución de Zaqueo! Dio la mitad de sus bienes a los pobres y devolvió cuatro veces lo cobrado de más.',
        storyLink: 'Un corazón tocado por Jesús siempre busca reparar y compartir.'
      },
      {
        id: 'c4',
        x: 78,
        y: 44,
        silhouetteType: 'house',
        name: 'La Casa de Jericó',
        hint: 'Un hogar abierto para recibir al Maestro...',
        detail: '¡Es la casa de Zaqueo! Ese día Jesús declaró: "Hoy ha venido la salvación a esta casa".',
        storyLink: 'Nunca es tarde para empezar una vida nueva con Cristo.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Cómo se sintió Zaqueo cuando Jesús lo llamó por su nombre y fue su amigo?',
      '7-9': '¿Por qué Zaqueo decidió devolver lo que había tomado de más después de conocer a Jesús?',
      '10-12': '¿Alguna vez juzgaste a alguien por sus errores pasados sin darle oportunidad de cambiar?',
      '13-15': '¿Qué diferencia hay entre solo decir "perdón" y reparar el daño hecho como hizo Zaqueo?',
      '16-18': '¿Cómo puedes mostrar la gracia acogedora de Jesús hacia personas que otros suelen rechazar?'
    },
    challenge: 'Si alguna vez tomaste algo sin permiso o fuiste injusto con alguien, pide disculpas y repáralo hoy.',
    trivia: [
      {
        question: '¿A qué árbol subió Zaqueo para poder ver a Jesús?',
        options: ['A un olivo pequeño', 'A un árbol sicómoro', 'A una palmera'],
        correctIndex: 1,
        explanation: 'Corriendo delante, subió a un árbol sicómoro para verle, porque había de pasar por allí (Lucas 19:4).'
      },
      {
        question: '¿Qué le dijo Jesús a Zaqueo cuando miró hacia arriba?',
        options: ['"Bájate de ahí ahora mismo"', '"Zaqueo, date prisa, desciende, porque hoy es necesario que pose yo en tu casa"', '"Vuelve mañana"'],
        correctIndex: 1,
        explanation: 'Jesús lo llamó por su nombre y se invitó a su casa con alegría (Lucas 19:5).'
      },
      {
        question: '¿Cómo demostró Zaqueo que su corazón había cambiado?',
        options: ['Dando la mitad de sus bienes a los pobres y devolviendo cuatro veces lo cobrado de más', 'Escondiendo su dinero', 'Mudándose de ciudad'],
        correctIndex: 0,
        explanation: 'Zaqueo respondió con generosidad y justicia verdadera (Lucas 19:8).'
      }
    ]
  },
  {
    id: 'llamado-samuel',
    number: 14,
    title: 'El Llamado del Joven Samuel',
    scripture: '1 Samuel 3:1–21',
    theme: 'Escuchar la Voz de Dios',
    cardId: 'samuel',
    videoFile: '14-samuel.mp4',
    cardName: 'Joven Samuel',
    cardTitle: 'Un Corazón Atento a Dios',
    cardVerse: '1 Samuel 3:10',
    cardGradient: 'from-indigo-500 via-blue-700 to-amber-500',
    badgeName: 'Lámpara del Santuario',
    sceneTheme: 'tabernacle',
    summaryByAge: {
      '4-6': 'El pequeño Samuel dormía en el templo cuando escuchó una voz llamarlo: "¡Samuel!". Al principio pensó que era el anciano Elí, pero era Dios. Samuel respondió: "Habla, Señor, que tu siervo escucha".',
      '7-9': 'Samuel ayudaba en el santuario de Silo. Una noche Dios lo llamó tres veces por su nombre. Con ayuda de Elí, Samuel aprendió a escuchar a Dios y se convirtió en un gran profeta.',
      '10-12': 'Aunque era solo un niño, Samuel tenía un corazón dispuesto y obediente. Cuando Dios lo llamó, respondió con humildad y creció sin que ninguna de Sus palabras cayera a tierra.',
      '13-15': 'En una época donde pocos escuchaban a Dios, la disponibilidad de un joven hizo la diferencia. Escuchar a Dios comienza con silenciar el ruido y decir "aquí estoy".',
      '16-18': 'El llamado de Samuel muestra la importancia de los mentores (Elí) y de una actitud receptiva ("Habla, que tu siervo escucha") para discernir la vocación de Dios.'
    },
    historicalNote: 'En el tabernáculo de Silo ardía una lámpara de aceite de oliva puro desde el atardecer hasta el amanecer frente al lugar santo.',
    clues: [
      {
        id: 'c1',
        x: 48,
        y: 58,
        silhouetteType: 'person',
        name: 'El Joven Samuel Atento',
        hint: 'Un niño escuchando con reverencia en el silencio...',
        detail: '¡Es Samuel! Respondió con humildad: "Habla, porque tu siervo escucha".',
        storyLink: 'Dios también habla a los niños y jóvenes que tienen un corazón atento.'
      },
      {
        id: 'c2',
        x: 26,
        y: 44,
        silhouetteType: 'lamp',
        name: 'La Lámpara de Aceite del Santuario',
        hint: 'Una pequeña luz encendida antes del amanecer...',
        detail: '¡Es la lámpara del tabernáculo! Aún no se había apagado cuando Dios llamó a Samuel.',
        storyLink: 'La luz de la Palabra de Dios nunca se apaga.'
      },
      {
        id: 'c3',
        x: 74,
        y: 54,
        silhouetteType: 'scroll',
        name: 'El Consejo del Sacerdote Elí',
        hint: 'La sabiduría de un mentor en el templo...',
        detail: '¡Es la guía de Elí! Ayudó al joven Samuel a reconocer que era Dios quien lo llamaba.',
        storyLink: 'Escuchar los buenos consejos de nuestros padres y maestros nos ayuda a crecer.'
      },
      {
        id: 'c4',
        x: 64,
        y: 26,
        silhouetteType: 'ear',
        name: 'Un Corazón Dispuesto a Escuchar',
        hint: 'Una señal de atención en la quietud...',
        detail: '¡Es la actitud de servicio! Samuel siempre corría diciendo "Heme aquí" cada vez que lo llamaban.',
        storyLink: 'La disposición para servir en lo pequeño nos prepara para grandes misiones.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Cómo podemos escuchar a Dios hoy? ¡Leyendo Su Biblia y orando en silencio!',
      '7-9': 'Samuel respondía rápido ("¡Aquí estoy!") cuando lo llamaban. ¿Respondes así en casa?',
      '10-12': '¿Qué "ruidos" (pantallas, prisas, distracciones) nos impiden a veces escuchar la voz de Dios?',
      '13-15': '¿A quién puedes acudir como mentor espiritual (como Elí para Samuel) cuando tengas dudas sobre tu fe?',
      '16-18': '¿Qué significaría hoy decirle con sinceridad a Dios: "Habla, que tu siervo escucha"?'
    },
    challenge: 'Apaga pantallas durante 10 minutos hoy, lee un salmo breve y pídele a Dios que guíe tu día.',
    trivia: [
      {
        question: '¿Quién pensó Samuel al principio que lo estaba llamando por la noche?',
        options: ['El rey David', 'El sacerdote Elí', 'Su hermano mayor'],
        correctIndex: 1,
        explanation: 'Samuel corrió hacia Elí diciendo: "Heme aquí, porque me has llamado" (1 Samuel 3:5).'
      },
      {
        question: '¿Qué le aconsejó Elí a Samuel que respondiera si volvía a escuchar la voz?',
        options: ['"Habla, Señor, porque tu siervo escucha"', '"Ahora tengo mucho sueño"', '"¿Quién anda ahí?"'],
        correctIndex: 0,
        explanation: 'Elí comprendió que era Dios quien llamaba al joven y le enseñó cómo responder (1 Samuel 3:9).'
      },
      {
        question: '¿Qué servía Samuel en el santuario de Silo?',
        options: ['Ayudaba en el servicio de la casa de Dios bajo el cuidado de Elí', 'Cuidaba caballos', 'Construía murallas'],
        correctIndex: 0,
        explanation: 'El joven Samuel ministraba delante del Señor en el santuario de Silo (1 Samuel 3:1).'
      }
    ]
  },
  {
    id: 'gedeon-300',
    number: 15,
    title: 'Gedeón y los 300 Valientes',
    scripture: 'Jueces 7:1–22',
    theme: 'La Victoria Viene de Dios, No de la Cantidad',
    cardId: 'gedeon',
    videoFile: '15-gedeon.mp4',
    cardName: 'Gedeón de Israel',
    cardTitle: 'Estratega de la Luz y la Trompeta',
    cardVerse: 'Jueces 7:20',
    cardGradient: 'from-amber-500 via-orange-600 to-slate-900',
    badgeName: 'Antorcha de los 300',
    sceneTheme: 'nightvalley',
    summaryByAge: {
      '4-6': 'Gedeón tenía un ejército grande, pero Dios le pidió quedarse solo con 300 valientes. De noche tocaron trompetas, encendieron antorchas y Dios les dio la victoria sin pelear.',
      '7-9': 'Para que nadie pensara que ganaron por su propia fuerza, Dios redujo el ejército de Gedeón de 32,000 a solo 300 hombres equipados con cántaros, antorchas y trompetas.',
      '10-12': 'Gedeón se sentía el más débil de su familia, pero Dios lo llamó "varón esforzado y valiente". Con obediencia y fe, 300 hombres vencieron a un ejército inmenso.',
      '13-15': 'Dios a veces reduce nuestros apoyos humanos para que sea evidente que la victoria viene de Él. No se necesitan multitudes cuando Dios está contigo.',
      '16-18': 'En Jueces 7, antorchas escondidas en cántaros de barro iluminaron la noche al quebrarse: un símbolo poderoso de que la luz de Dios brilla a través de nuestra fragilidad.'
    },
    historicalNote: 'Los cántaros de arcilla ocultaban el brillo de las antorchas mientras los 300 hombres rodeaban silenciosamente el campamento en la oscuridad.',
    clues: [
      {
        id: 'c1',
        x: 30,
        y: 54,
        silhouetteType: 'person',
        name: 'Gedeón Líder Valiente',
        hint: 'Un comandante dando la señal en la colina...',
        detail: '¡Es Gedeón! Aunque al principio tenía miedo, confió en la promesa de Dios.',
        storyLink: 'Dios ve en nosotros el potencial que Él mismo puso.'
      },
      {
        id: 'c2',
        x: 52,
        y: 44,
        silhouetteType: 'torch',
        name: 'Antorchas dentro de Cántaros',
        hint: 'Un resplandor oculto listo para brillar...',
        detail: '¡Son las antorchas y cántaros! Al romperse los cántaros, 300 luces iluminaron todo el valle.',
        storyLink: 'La luz de Dios brilla más fuerte en los momentos más oscuros.'
      },
      {
        id: 'c3',
        x: 74,
        y: 48,
        silhouetteType: 'horn',
        name: 'Trompetas de Cuerno (Shofar)',
        hint: 'Un instrumento que resonó en toda la noche...',
        detail: '¡Son las trompetas! Al sonar juntas alrededor del campamento, confundieron al enemigo.',
        storyLink: 'Cuando obedecemos juntos a Dios, nuestra voz tiene impacto.'
      },
      {
        id: 'c4',
        x: 46,
        y: 72,
        silhouetteType: 'water',
        name: 'El Manantial de Harod',
        hint: 'Un arroyo donde los 300 bebieron alertas...',
        detail: '¡Es el arroyo de la prueba! Allí quedaron los 300 hombres atentos y preparados.',
        storyLink: 'Estar atentos y listos nos prepara para servir a Dios.'
      }
    ],
    reflectionByAge: {
      '4-6': '¡Tú eres como una antorcha brillante de Jesús dondequiera que vas!',
      '7-9': '¿Por qué quiso Dios que Gedeón ganara con solo 300 hombres en vez de 32,000?',
      '10-12': '¿Alguna vez sentiste que eras "muy pequeño o débil" para hacer algo bueno? Recuerda cómo Dios llamó a Gedeón.',
      '13-15': '¿Qué significa que somos "vasos de barro" que llevan la luz de Dios dentro?',
      '16-18': '¿En qué situación actual necesitas confiar más en la estrategia de Dios que en los números o recursos visibles?'
    },
    challenge: 'Sé hoy una "antorcha" animando con una palabra amable a alguien que esté pasando un día gris.',
    trivia: [
      {
        question: '¿Con cuántos valientes dejó Dios a Gedeón para enfrentar al campamento enemigo?',
        options: ['Con 10,000 soldados', 'Con 300 hombres', 'Con 1,000 caballeros'],
        correctIndex: 1,
        explanation: 'Dios dijo: "Con estos trescientos hombres los salvaré" (Jueces 7:7).'
      },
      {
        question: '¿Qué llevaban en sus manos los 300 hombres de Gedeón?',
        options: ['Espadas gigantes y escudos pesados', 'Trompetas y cántaros vacíos con antorchas dentro', 'Arcos y flechas de fuego'],
        correctIndex: 1,
        explanation: 'Llevaban trompetas en una mano y cántaros con antorchas encendidas dentro en la otra (Jueces 7:16).'
      },
      {
        question: '¿Por qué Dios redujo tanto el ejército de Israel?',
        options: ['Para que supieran que la victoria venía de Dios y no de su propia fuerza', 'Porque no había comida', 'Porque era de noche'],
        correctIndex: 0,
        explanation: 'Dios quería que Israel reconociera que Él mismo les daba la victoria (Jueces 7:2).'
      }
    ]
  },
  {
    id: 'rut-noemi',
    number: 16,
    title: 'Rut y Noemí: Lealtad y Amor',
    scripture: 'Rut 1:1–4:17',
    theme: 'Lealtad Familiar y Cuidado de Dios',
    cardId: 'rut',
    videoFile: '16-rut.mp4',
    cardName: 'Rut la Leal',
    cardTitle: 'Ejemplo de Amor y Fidelidad',
    cardVerse: 'Rut 1:16',
    cardGradient: 'from-amber-500 via-rose-500 to-orange-700',
    badgeName: 'Espiga de la Lealtad',
    sceneTheme: 'bethlehem',
    summaryByAge: {
      '4-6': 'Rut quería mucho a su suegra Noemí y decidió acompañarla y cuidarla siempre. Trabajó recogiendo espigas de trigo en Belén y Dios las bendijo con una familia hermosa.',
      '7-9': 'Cuando Noemí quedó sola, Rut eligió quedarse a su lado diciendo: "Tu pueblo será mi pueblo, y tu Dios será mi Dios". En Belén, Dios premió su amor y trabajo.',
      '10-12': 'Rut dejó su tierra para cuidar a Noemí en Belén. Allí recogió espigas con humildad en el campo de Booz, quien admiró su nobleza y se casó con ella.',
      '13-15': 'La lealtad de Rut en tiempos difíciles transformó el dolor de Noemí en alegría. De su familia nació años después el rey David, y más tarde Jesús.',
      '16-18': 'El libro de Rut muestra cómo la providencia de Dios actúa a través de la fidelidad cotidiana, el trabajo digno y el amor sacrificial entre generaciones.'
    },
    historicalNote: 'La ley de Israel permitía a las personas necesitadas recoger las espigas que quedaban detrás de los segadores durante la cosecha en Belén.',
    clues: [
      {
        id: 'c1',
        x: 28,
        y: 58,
        silhouetteType: 'person',
        name: 'Rut la Fiel Compañera',
        hint: 'Una joven trabajadora y leal en el campo...',
        detail: '¡Es Rut! Eligió amar y acompañar a Noemí cuando más lo necesitaba.',
        storyLink: '"A dondequiera que tú fueres, iré yo... tu Dios será mi Dios" (Rut 1:16).'
      },
      {
        id: 'c2',
        x: 54,
        y: 66,
        silhouetteType: 'wheat',
        name: 'Espigas de Cebada en Belén',
        hint: 'Un manojo dorado recogido con esfuerzo...',
        detail: '¡Son las espigas de la cosecha! Rut trabajó todo el día para llevar alimento a casa.',
        storyLink: 'Dios bendice el trabajo honesto y el cuidado por nuestra familia.'
      },
      {
        id: 'c3',
        x: 76,
        y: 52,
        silhouetteType: 'heart',
        name: 'La Bondad de Booz',
        hint: 'Un gesto de protección y generosidad...',
        detail: '¡Es el cuidado de Booz! Ordenó a sus trabajadores dejar espigas extra para Rut y Noemí.',
        storyLink: 'Dios puso personas generosas en el camino de Rut para cuidarlas.'
      },
      {
        id: 'c4',
        x: 68,
        y: 28,
        silhouetteType: 'town',
        name: 'La Aldea de Belén',
        hint: 'Casitas de piedra sobre la colina al atardecer...',
        detail: '¡Es Belén! El bisnieto de Rut y Booz fue el rey David, y siglos después allí nació Jesús.',
        storyLink: 'Un acto de amor familiar formó parte de la historia más grande del mundo.'
      }
    ],
    reflectionByAge: {
      '4-6': '¿Cómo puedes demostrarle hoy tu cariño a tus papás, abuelitos o hermanos?',
      '7-9': 'Rut fue una amiga y nuera muy leal. ¿Qué significa ser un amigo leal en las buenas y en las malas?',
      '10-12': '¿Cómo cuidó Dios de Rut y Noemí a través de la generosidad de Booz?',
      '13-15': '¿De qué manera podemos honrar y apoyar hoy a los adultos mayores o familiares que necesitan compañía?',
      '16-18': '¿Cómo nos anima la historia de Rut a ver el valor eterno de nuestras decisiones diarias de amor y lealtad?'
    },
    challenge: 'Dedica tiempo hoy para ayudar a alguien de tu familia (especialmente a tus padres o abuelos) con una tarea.',
    trivia: [
      {
        question: '¿Qué le dijo Rut a Noemí cuando Noemí le sugirió regresar a su tierra?',
        options: ['"Adiós, nos vemos algún día"', '"A dondequiera que tú fueres, iré yo; tu pueblo será mi pueblo, y tu Dios será mi Dios"', '"Prefiero quedarme aquí"'],
        correctIndex: 1,
        explanation: 'Rut expresó una de las declaraciones de lealtad más hermosas de la Biblia (Rut 1:16).'
      },
      {
        question: '¿En qué pueblo trabajaron y vivieron Rut y Noemí?',
        options: ['Belén', 'Nínive', 'Damasco'],
        correctIndex: 0,
        explanation: 'Llegaron a Belén al comienzo de la siega de la cebada (Rut 1:22).'
      },
      {
        question: '¿Quién fue el famoso bisnieto de Rut y Booz?',
        options: ['El rey David', 'Moisés', 'Noé'],
        correctIndex: 0,
        explanation: 'Rut y Booz fueron padres de Obed, abuelos de Isaí y bisabuelos del rey David (Rut 4:17).'
      }
    ]
  }
];

// ============================================================================
// 6. ESCENARIO INTERACTIVO CON SILUETAS MISTERIOSAS Y FONDOS 3D (/scenes/)
// ============================================================================
const EpisodeSceneIllustration = ({
  episode,
  foundClues,
  activeClueId,
  onSelectClue,
  interactive = true
}) => {
  const [sceneExtIndex, setSceneExtIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef(null);

  const extensions = ['png', 'webp', 'jpg'];
  const currentExt = extensions[sceneExtIndex];
  const hasCustomImage = sceneExtIndex < extensions.length;

  useEffect(() => {
    setSceneExtIndex(0);
  }, [episode.id]);

  const handlePointerMove = (e) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(8, Math.min(92, ((clientY - rect.top) / rect.height) * 100));
    setMousePos({ x, y });
  };

  const renderSilhouetteIcon = (type, isFound) => {
    const colorClass = isFound ? 'text-amber-300 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]' : 'text-slate-950/90';
    switch (type) {
      case 'giant':
        return (
          <svg viewBox="0 0 64 64" className={`w-12 h-12 sm:w-14 sm:h-14 ${colorClass}`} fill="currentColor">
            <circle cx="32" cy="12" r="7" />
            <path d="M18 22 L46 22 L42 46 L37 46 L37 60 L27 60 L27 46 L22 46 Z" />
            <line x1="52" y1="8" x2="52" y2="60" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
        );
      case 'stones':
        return (
          <svg viewBox="0 0 64 64" className={`w-11 h-11 sm:w-12 sm:h-12 ${colorClass}`} fill="currentColor">
            <ellipse cx="20" cy="42" rx="9" ry="6" />
            <ellipse cx="36" cy="44" rx="10" ry="7" />
            <ellipse cx="48" cy="38" rx="7" ry="5" />
            <ellipse cx="28" cy="33" rx="8" ry="5" />
            <ellipse cx="40" cy="31" rx="6" ry="4" />
          </svg>
        );
      case 'boat':
        return (
          <svg viewBox="0 0 64 64" className={`w-12 h-12 sm:w-14 sm:h-14 ${colorClass}`} fill="currentColor">
            <path d="M8 38 L56 38 L48 52 L16 52 Z" />
            <rect x="20" y="26" width="24" height="12" rx="3" />
            <path d="M26 26 L32 18 L38 26 Z" />
          </svg>
        );
      case 'dove':
        return (
          <svg viewBox="0 0 64 64" className={`w-11 h-11 sm:w-12 sm:h-12 ${colorClass}`} fill="currentColor">
            <path d="M14 34 Q28 16 44 26 Q52 24 56 28 Q48 34 44 40 Q28 46 14 34 Z" />
            <path d="M26 26 Q22 12 36 18 Z" />
          </svg>
        );
      case 'rainbow':
        return (
          <svg viewBox="0 0 64 64" className={`w-12 h-12 sm:w-14 sm:h-14 ${colorClass}`} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
            <path d="M10 46 A22 22 0 0 1 54 46" />
            <path d="M17 46 A15 15 0 0 1 47 46" />
          </svg>
        );
      case 'lion':
        return (
          <svg viewBox="0 0 64 64" className={`w-12 h-12 sm:w-14 sm:h-14 ${colorClass}`} fill="currentColor">
            <circle cx="24" cy="28" r="13" />
            <rect x="26" y="28" width="26" height="16" rx="8" />
            <rect x="28" y="42" width="5" height="12" rx="2" />
            <rect x="44" y="42" width="5" height="12" rx="2" />
          </svg>
        );
      case 'fish':
        return (
          <svg viewBox="0 0 64 64" className={`w-12 h-12 sm:w-14 sm:h-14 ${colorClass}`} fill="currentColor">
            <path d="M10 32 Q26 14 46 28 L56 18 L54 32 L56 46 L46 36 Q26 50 10 32 Z" />
          </svg>
        );
      case 'crown':
        return (
          <svg viewBox="0 0 64 64" className={`w-11 h-11 sm:w-12 sm:h-12 ${colorClass}`} fill="currentColor">
            <path d="M12 46 L16 22 L28 34 L32 18 L36 34 L48 22 L52 46 Z" />
          </svg>
        );
      case 'tree':
        return (
          <svg viewBox="0 0 64 64" className={`w-12 h-12 sm:w-14 sm:h-14 ${colorClass}`} fill="currentColor">
            <rect x="28" y="36" width="8" height="20" rx="2" />
            <circle cx="32" cy="26" r="16" />
            <circle cx="20" cy="30" r="11" />
            <circle cx="44" cy="30" r="11" />
          </svg>
        );
      case 'lamp':
      case 'torch':
        return (
          <svg viewBox="0 0 64 64" className={`w-11 h-11 sm:w-12 sm:h-12 ${colorClass}`} fill="currentColor">
            <path d="M32 10 Q40 20 32 28 Q24 20 32 10 Z" />
            <path d="M24 30 L40 30 L36 54 L28 54 Z" />
          </svg>
        );
      case 'wheat':
        return (
          <svg viewBox="0 0 64 64" className={`w-11 h-11 sm:w-12 sm:h-12 ${colorClass}`} fill="currentColor">
            <path d="M32 12 L32 54" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="25" cy="22" rx="5" ry="3" transform="rotate(-30 25 22)" />
            <ellipse cx="39" cy="22" rx="5" ry="3" transform="rotate(30 39 22)" />
            <ellipse cx="25" cy="32" rx="5" ry="3" transform="rotate(-30 25 32)" />
            <ellipse cx="39" cy="32" rx="5" ry="3" transform="rotate(30 39 32)" />
          </svg>
        );
      case 'sheep':
        return (
          <svg viewBox="0 0 64 64" className={`w-11 h-11 sm:w-12 sm:h-12 ${colorClass}`} fill="currentColor">
            <circle cx="32" cy="32" r="14" />
            <circle cx="22" cy="32" r="9" />
            <circle cx="42" cy="32" r="9" />
            <circle cx="16" cy="28" r="6" />
            <rect x="24" y="42" width="4" height="10" rx="2" />
            <rect x="36" y="42" width="4" height="10" rx="2" />
          </svg>
        );
      case 'person':
      default:
        return (
          <svg viewBox="0 0 64 64" className={`w-11 h-11 sm:w-12 sm:h-12 ${colorClass}`} fill="currentColor">
            <circle cx="32" cy="16" r="8" />
            <path d="M20 28 C20 24, 44 24, 44 28 L46 46 L38 46 L38 58 L26 58 L26 46 L18 46 Z" />
          </svg>
        );
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handlePointerMove}
      onTouchMove={handlePointerMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden select-none border-2 border-emerald-200 shadow-inner bg-gradient-to-b from-sky-200 via-emerald-100 to-amber-100"
    >
      {/* Fondo 3D personalizado desde /scenes/{episodeId}.png o respaldo SVG */}
      {hasCustomImage ? (
        <img
          src={`/scenes/${episode.id}.${currentExt}`}
          alt={episode.title}
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setSceneExtIndex((prev) => prev + 1)}
        />
      ) : (
        <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`sky-${episode.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="65%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill={`url(#sky-${episode.id})`} />
          <circle cx="670" cy="85" r="46" fill="#fbbf24" opacity="0.85" />
          <path d="M0 290 Q200 200 420 285 T800 265 L800 450 L0 450 Z" fill="#86efac" />
          <path d="M0 330 Q260 270 520 335 T800 315 L800 450 L0 450 Z" fill="#22c55e" />
          <path d="M120 450 Q340 360 440 310 L500 310 Q410 380 260 450 Z" fill="#eab308" opacity="0.55" />
        </svg>
      )}

      {/* Viñeta suave para contraste de las siluetas */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-slate-950/15 pointer-events-none" />

      {/* Siluetas Misteriosas Interactivas (Estilo "¿Quién es ese personaje?") */}
      {interactive &&
        episode.clues.map((clue) => {
          const isFound = foundClues.includes(clue.id);
          const isActive = activeClueId === clue.id;

          return (
            <button
              key={clue.id}
              type="button"
              onClick={() => onSelectClue(clue)}
              style={{ left: `${clue.x}%`, top: `${clue.y}%` }}
              aria-label={isFound ? clue.name : 'Silueta misteriosa oculta'}
              className={`absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none transition-all duration-300 ${
                isActive ? 'scale-115 z-20' : 'hover:scale-110 z-10'
              }`}
            >
              {/* Halo pulsante */}
              <span
                className={`absolute inset-0 rounded-full animate-ping opacity-40 ${
                  isFound ? 'bg-amber-400' : 'bg-white'
                }`}
              />

              {/* Contenedor de Silueta */}
              <div
                className={`relative px-3 py-2 rounded-2xl backdrop-blur-xs border-2 transition-all flex flex-col items-center ${
                  isFound
                    ? 'bg-emerald-950/80 border-amber-400 shadow-lg shadow-amber-500/30'
                    : 'bg-slate-900/55 border-white/70 hover:border-amber-300 shadow-md'
                }`}
              >
                {renderSilhouetteIcon(clue.silhouetteType, isFound)}

                <span
                  className={`mt-0.5 text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                    isFound
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-white/90 text-slate-900'
                  }`}
                >
                  {isFound ? `✨ ${clue.name}` : '❓ ¿Quién / Qué es?'}
                </span>
              </div>
            </button>
          );
        })}

      {/* Lupa Mágica Lupi siguiendo el puntero */}
      {interactive && isHovering && (
        <div
          style={{ left: `${mousePos.x}%`, top: `${mousePos.y}%` }}
          className="hidden sm:flex fixed sm:absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30 items-center justify-center"
        >
          <div className="w-14 h-14 rounded-full border-4 border-amber-400 bg-sky-200/20 backdrop-blur-[1px] shadow-xl flex items-center justify-center">
            <Search className="w-6 h-6 text-amber-300 drop-shadow" />
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 7. APLICACIÓN PRINCIPAL
// ============================================================================
export default function App() {
  const [selectedAge, setSelectedAge] = useState('7-9');
  const [activeEpisodeId, setActiveEpisodeId] = useState(null);
  const [currentStep, setCurrentStep] = useState(0); // 0: Explorar, 1: Biblia, 2: Reflexión, 3: Trivia, 4: Recompensa
  const [foundCluesByEp, setFoundCluesByEp] = useState({});
  const [activeClue, setActiveClue] = useState(null);
  const [highlightedStoryClue, setHighlightedStoryClue] = useState(null);

  // Estado de Trivia
  const [triviaAnswers, setTriviaAnswers] = useState({});
  const [triviaSubmitted, setTriviaSubmitted] = useState(false);

  // Progreso persistente (Insignias y Tarjetas desbloqueadas)
  const [completedEpisodes, setCompletedEpisodes] = useState(() => {
    try {
      const saved = localStorage.getItem('lupi_completed_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modales
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [showAlbumModal, setShowAlbumModal] = useState(false);
  const [activeCardModal, setActiveCardModal] = useState(null);

  // Audio y Subtítulos en el modal de tarjeta
  const [isMuted, setIsMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const currentAgeObj = AGE_GROUPS.find((a) => a.id === selectedAge) || AGE_GROUPS[1];
  const activeEpisode = EPISODES_DATA.find((e) => e.id === activeEpisodeId) || null;

  useEffect(() => {
    try {
      localStorage.setItem('lupi_completed_v2', JSON.stringify(completedEpisodes));
    } catch {
      // Ignorar si almacenamiento está bloqueado
    }
  }, [completedEpisodes]);

  // Hablar subtítulos en español si el video MP4 no está disponible o al pulsar voz
  const speakSpanishLine = (text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-MX';
      utterance.rate = 0.98;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Silencioso si no hay síntesis disponible
    }
  };

  const openEpisode = (episodeId) => {
    setActiveEpisodeId(episodeId);
    setCurrentStep(0);
    setActiveClue(null);
    setHighlightedStoryClue(null);
    setTriviaAnswers({});
    setTriviaSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectClue = (clue) => {
    if (!activeEpisode) return;
    setActiveClue(clue);
    setFoundCluesByEp((prev) => {
      const existing = prev[activeEpisode.id] || [];
      if (existing.includes(clue.id)) return prev;
      return { ...prev, [activeEpisode.id]: [...existing, clue.id] };
    });
  };

  const handleJumpToStoryPart = (clue) => {
    setHighlightedStoryClue(clue);
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitTrivia = () => {
    if (!activeEpisode) return;
    setTriviaSubmitted(true);
    const allCorrect = activeEpisode.trivia.every(
      (q, idx) => triviaAnswers[idx] === q.correctIndex
    );
    if (allCorrect && !completedEpisodes.includes(activeEpisode.id)) {
      setCompletedEpisodes((prev) => [...prev, activeEpisode.id]);
    }
  };

  const handleCompleteEpisode = () => {
    if (activeEpisode && !completedEpisodes.includes(activeEpisode.id)) {
      setCompletedEpisodes((prev) => [...prev, activeEpisode.id]);
    }
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Descargar tarjeta coleccionable como imagen PNG
  const handleDownloadCardPNG = (cardData) => {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 1040;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fondo degradado
    const grad = ctx.createLinearGradient(0, 0, 720, 1040);
    grad.addColorStop(0, '#065f46');
    grad.addColorStop(0.5, '#0f766e');
    grad.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 720, 1040);

    // Marco dorado
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 16;
    ctx.strokeRect(24, 24, 672, 992);

    // Encabezado
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AVENTURA CON LUPI Y LOS EXPLORADORES', 360, 86);

    // Título de la tarjeta
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText(cardData.name, 360, 160);

    ctx.fillStyle = '#fcd34d';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(cardData.role || cardData.title, 360, 206);

    // Círculo central decorativo
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.arc(360, 460, 190, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 6;
    ctx.stroke();

    const drawFooterAndSave = () => {
      // Versículo y frase
      ctx.fillStyle = '#fef3c7';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText(`📖 ${cardData.verse}`, 360, 725);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '24px sans-serif';
      const words = (cardData.quote || cardData.subtitle || '').split(' ');
      let line = '';
      let y = 785;
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        if (ctx.measureText(testLine).width > 580 && i > 0) {
          ctx.fillText(line.trim(), 360, y);
          line = words[i] + ' ';
          y += 36;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line.trim(), 360, y);

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(`Nivel Explorador: ${currentAgeObj.label} • Colección Oficial`, 360, 965);

      const link = document.createElement('a');
      link.download = `tarjeta-${cardData.id}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = cardData.imageSrc;
    img.onload = () => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(360, 460, 182, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(img, 178, 278, 364, 364);
      ctx.restore();
      drawFooterAndSave();
    };
    img.onerror = () => {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 72px sans-serif';
      ctx.fillText('🧭', 360, 480);
      drawFooterAndSave();
    };
  };

  const openCardInspector = (cardObj) => {
    setVideoError(false);
    setActiveCardModal(cardObj);
  };

  const STEPS_CONFIG = [
    { label: 'Explorar', icon: Search },
    { label: 'Biblia', icon: BookOpen },
    { label: 'Reflexión', icon: Heart },
    { label: 'Trivia', icon: Zap },
    { label: 'Tarjeta', icon: Award }
  ];

  // ==========================================================================
  // RENDERIZADO PRINCIPAL
  // ==========================================================================
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-amber-50/40 to-sky-50 text-slate-800 font-sans">
      {/* BARRA SUPERIOR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-emerald-100 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setActiveEpisodeId(null)}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <CharacterAvatar character="lupi" size="sm" className="group-hover:scale-105 transition-transform" />
            <div>
              <h1 className="font-extrabold text-lg sm:text-xl text-emerald-900 leading-tight">
                Aventura con Lupi
              </h1>
              <p className="text-xs font-semibold text-emerald-600">
                y los Exploradores • 16 Expediciones Bíblicas
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            {/* Selector de Edad */}
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-2xl">
              <span className="text-xs font-bold text-amber-800 hidden sm:inline">Edad:</span>
              <select
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
                aria-label="Seleccionar rango de edad"
                className="bg-transparent text-xs sm:text-sm font-bold text-amber-950 focus:outline-none cursor-pointer"
              >
                {AGE_GROUPS.map((age) => (
                  <option key={age.id} value={age.id}>
                    {age.emoji} {age.label} ({age.title})
                  </option>
                ))}
              </select>
            </div>

            {/* Botón Álbum de Tarjetas */}
            <button
              onClick={() => setShowAlbumModal(true)}
              className="px-3 py-2 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs sm:text-sm font-bold transition flex items-center gap-1.5 border border-amber-300"
            >
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Álbum ({completedEpisodes.length + TEAM_ROSTER.length}/22)</span>
            </button>

            {/* Botón Patrulla */}
            <button
              onClick={() => setShowTeamModal(true)}
              className="px-3 py-2 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs sm:text-sm font-bold transition flex items-center gap-1.5 border border-emerald-300"
            >
              <Users className="w-4 h-4 text-emerald-700" />
              <span className="hidden md:inline">Patrulla</span>
            </button>
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        {!activeEpisode ? (
          /* ================================================================
             VISTA DE INICIO Y MAPA DE LOS 16 CAPÍTULOS
             ================================================================ */
          <div className="space-y-8">
            {/* Hero Banner */}
            <section className="bg-gradient-to-br from-emerald-800 via-teal-800 to-emerald-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
              <div className="grid lg:grid-cols-12 gap-6 items-center relative z-10">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-2 bg-white/15 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-amber-300">
                    <Compass className="w-4 h-4" />
                    Expedición Bíblica Interactiva
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                    Descubre los Tesoros de la Biblia con Lupi
                  </h2>
                  <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                    Elige tu edad, entra a cualquiera de los <strong>16 capítulos</strong>, revela las siluetas misteriosas ocultas en cada escenario y colecciona las tarjetas animadas de héroes bíblicos y exploradores.
                  </p>
                </div>

                {/* Patrulla en vivo */}
                <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-3 text-center">
                    Tu Patrulla de Exploradores
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {TEAM_ROSTER.map((member) => (
                      <button
                        key={member.id}
                        onClick={() =>
                          openCardInspector({
                            id: member.id,
                            name: member.name,
                            role: member.role,
                            verse: member.verse,
                            quote: member.quote,
                            imageSrc: `/cards/team/${member.id}.png`,
                            videoSrc: `/cards/team/${encodeURIComponent(member.videoFile)}`,
                            gradient: member.color
                          })
                        }
                        className="flex flex-col items-center p-2 rounded-2xl hover:bg-white/15 transition text-center group"
                      >
                        <CharacterAvatar
                          character={member.id}
                          size="md"
                          className="group-hover:scale-105 transition-transform"
                        />
                        <span className="text-xs font-bold text-white mt-1.5 leading-tight">
                          {member.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Selector de Nivel de Edad */}
            <section className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border-2 border-emerald-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-800">
                    1. Elige la Edad del Explorador
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Las historias, pistas y preguntas se adaptan automáticamente al nivel elegido.
                  </p>
                </div>
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full border self-start ${currentAgeObj.badgeColor}`}>
                  Activo: {currentAgeObj.emoji} {currentAgeObj.label}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {AGE_GROUPS.map((age) => {
                  const isSelected = age.id === selectedAge;
                  return (
                    <button
                      key={age.id}
                      onClick={() => setSelectedAge(age.id)}
                      className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50 shadow-md scale-[1.02]'
                          : 'border-slate-200 bg-white hover:border-emerald-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">{age.emoji}</div>
                      <div className="font-extrabold text-sm text-slate-900">{age.label}</div>
                      <div className="text-xs font-bold text-emerald-700">{age.title}</div>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{age.desc}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Grid de los 16 Capítulos */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">
                  2. Elige tu Expedición (16 Capítulos)
                </h3>
                <span className="text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                  {completedEpisodes.length} / {EPISODES_DATA.length} Completados
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {EPISODES_DATA.map((ep) => {
                  const isCompleted = completedEpisodes.includes(ep.id);
                  const foundCount = (foundCluesByEp[ep.id] || []).length;

                  return (
                    <div
                      key={ep.id}
                      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border-2 border-emerald-100 flex flex-col group"
                    >
                      {/* Vista previa del escenario */}
                      <div className="relative">
                        <EpisodeSceneIllustration
                          episode={ep}
                          foundClues={[]}
                          activeClueId={null}
                          onSelectClue={() => {}}
                          interactive={false}
                        />
                        <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-xs font-extrabold px-3 py-1 rounded-full">
                          Capítulo {ep.number}
                        </div>
                        {isCompleted && (
                          <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1 shadow">
                            <Award className="w-3.5 h-3.5" />
                            ¡Completado!
                          </div>
                        )}
                      </div>

                      {/* Detalles del capítulo */}
                      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                        <div>
                          <div className="text-xs font-bold text-emerald-700 mb-1">
                            📖 {ep.scripture} • {ep.theme}
                          </div>
                          <h4 className="font-extrabold text-lg text-slate-900 group-hover:text-emerald-700 transition-colors">
                            {ep.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-3">
                            {ep.summaryByAge[selectedAge]}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-500">
                            🔍 {foundCount}/{ep.clues.length} siluetas
                          </span>
                          <button
                            onClick={() => openEpisode(ep.id)}
                            className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-xs transition flex items-center gap-1.5"
                          >
                            <span>{isCompleted ? 'Explorar de nuevo' : 'Iniciar Misión'}</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          /* ================================================================
             VISTA DE EXPEDICIÓN ACTIVA (5 PASOS INTERACTIVOS)
             ================================================================ */
          <div className="space-y-6">
            {/* Cabecera del Capítulo + Stepper */}
            <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border-2 border-emerald-100">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <button
                    onClick={() => setActiveEpisodeId(null)}
                    className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 mb-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Volver a los 16 Capítulos
                  </button>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Cap. {activeEpisode.number}: {activeEpisode.title}
                  </h2>
                </div>
                <span className="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1.5 rounded-full border border-amber-300">
                  📖 {activeEpisode.scripture}
                </span>
              </div>

              {/* Barra de 5 Etapas */}
              <div className="grid grid-cols-5 gap-2">
                {STEPS_CONFIG.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = currentStep === idx;
                  const isDone = currentStep > idx;
                  return (
                    <button
                      key={step.label}
                      onClick={() => setCurrentStep(idx)}
                      className={`p-2.5 rounded-2xl border-2 flex flex-col sm:flex-row items-center justify-center gap-1.5 text-xs font-bold transition ${
                        isActive
                          ? 'border-emerald-600 bg-emerald-600 text-white shadow'
                          : isDone
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-emerald-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{step.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PASO 1: EXPLORAR SILUETAS MISTERIOSAS CON LUPI */}
            {currentStep === 0 && (
              <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border-2 border-emerald-100 space-y-6">
                <div className="flex items-start gap-4 bg-amber-50 border border-amber-200 p-4 rounded-2xl">
                  <CharacterAvatar character="lupi" size="md" />
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                      Misión de Lupi • ¿Quién o qué se esconde ahí?
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Toca las 4 siluetas misteriosas ocultas en el escenario
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Al descubrir cada silueta verás quién es y podrás saltar directo a su parte en la historia.
                    </p>
                  </div>
                </div>

                {/* Escenario interactivo */}
                <EpisodeSceneIllustration
                  episode={activeEpisode}
                  foundClues={foundCluesByEp[activeEpisode.id] || []}
                  activeClueId={activeClue?.id || null}
                  onSelectClue={handleSelectClue}
                  interactive={true}
                />

                {/* Progreso de siluetas */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 px-4 py-3 rounded-2xl border border-slate-200">
                  <span className="text-sm font-bold text-slate-700">
                    Siluetas reveladas:{' '}
                    <span className="text-emerald-700">
                      {(foundCluesByEp[activeEpisode.id] || []).length} de {activeEpisode.clues.length}
                    </span>
                  </span>
                  <div className="flex gap-2">
                    {activeEpisode.clues.map((c, i) => {
                      const found = (foundCluesByEp[activeEpisode.id] || []).includes(c.id);
                      return (
                        <span
                          key={c.id}
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            found
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-500'
                          }`}
                        >
                          {found ? '✓' : i + 1}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Tarjeta de revelación al hacer clic en una silueta */}
                {activeClue ? (
                  <div className="bg-gradient-to-r from-emerald-50 to-amber-50 border-2 border-emerald-300 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-800 bg-emerald-200/70 px-2.5 py-0.5 rounded-full">
                        <Eye className="w-3.5 h-3.5" /> ¡Silueta Revelada!
                      </span>
                      <h4 className="text-lg font-extrabold text-slate-900">{activeClue.name}</h4>
                      <p className="text-sm text-slate-700">{activeClue.detail}</p>
                    </div>
                    <button
                      onClick={() => handleJumpToStoryPart(activeClue)}
                      className="px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow whitespace-nowrap flex items-center gap-1.5"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Ir a esta parte de la historia</span>
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-3 text-sm text-slate-500 font-medium">
                    👆 Haz clic sobre cualquier silueta oscura en la imagen para descubrir qué es.
                  </div>
                )}
              </div>
            )}

            {/* PASO 2: HISTORIA BÍBLICA Y CONTEXTO CON BÚHO SABIO */}
            {currentStep === 1 && (
              <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border-2 border-emerald-100 space-y-6">
                <div className="flex items-start gap-4 bg-indigo-50 border border-indigo-200 p-4 rounded-2xl">
                  <CharacterAvatar character="buho" size="md" />
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                      Búho Sabio • Lectura Adaptada ({currentAgeObj.label})
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {activeEpisode.title} ({activeEpisode.scripture})
                    </h3>
                  </div>
                </div>

                {/* Destacado si vino desde una silueta */}
                {highlightedStoryClue && (
                  <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-extrabold text-amber-800 uppercase">
                        🔍 Escena de: {highlightedStoryClue.name}
                      </span>
                      <p className="text-sm font-semibold text-slate-800 mt-1">
                        {highlightedStoryClue.storyLink}
                      </p>
                    </div>
                    <button
                      onClick={() => setHighlightedStoryClue(null)}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800"
                    >
                      Cerrar
                    </button>
                  </div>
                )}

                {/* Relato principal */}
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
                  <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-medium">
                    {activeEpisode.summaryByAge[selectedAge]}
                  </p>

                  <div className="pt-4 border-t border-slate-200">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-2">
                      Elementos clave de la historia:
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {activeEpisode.clues.map((clue) => (
                        <div
                          key={clue.id}
                          className={`p-3.5 rounded-xl border ${
                            highlightedStoryClue?.id === clue.id
                              ? 'bg-amber-100/70 border-amber-400'
                              : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="font-bold text-sm text-slate-900">✨ {clue.name}</div>
                          <p className="text-xs text-slate-600 mt-1">{clue.storyLink}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Dato Histórico */}
                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4">
                  <span className="text-xs font-extrabold uppercase text-sky-800">
                    🏛️ Dato Histórico de la Expedición
                  </span>
                  <p className="text-sm text-sky-950 mt-1">{activeEpisode.historicalNote}</p>
                </div>
              </div>
            )}

            {/* PASO 3: REFLEXIÓN Y RETO PRÁCTICO CON AJOLOTE ROSA */}
            {currentStep === 2 && (
              <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border-2 border-emerald-100 space-y-6">
                <div className="flex items-start gap-4 bg-pink-50 border border-pink-200 p-4 rounded-2xl">
                  <CharacterAvatar character="ajolote" size="md" />
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-pink-700">
                      Ajolote Rosa • Conexión con el Corazón
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      ¿Cómo vivimos esta enseñanza hoy?
                    </h3>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-pink-50 to-amber-50 rounded-2xl p-6 border border-pink-200 space-y-4">
                  <div className="text-xs font-extrabold uppercase text-pink-800">
                    💬 Pregunta para conversar ({currentAgeObj.label}):
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    “{activeEpisode.reflectionByAge[selectedAge]}”
                  </p>
                </div>

                <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-5 flex items-start gap-4">
                  <CharacterAvatar character="capibara" size="sm" />
                  <div>
                    <span className="text-xs font-extrabold uppercase text-emerald-800">
                      🧭 Reto de la Patrulla para esta Semana
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-emerald-950 mt-1">
                      {activeEpisode.challenge}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* PASO 4: TRIVIA INTERACTIVA CON COLIBRÍ CURIOSO */}
            {currentStep === 3 && (
              <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border-2 border-emerald-100 space-y-6">
                <div className="flex items-start gap-4 bg-cyan-50 border border-cyan-200 p-4 rounded-2xl">
                  <CharacterAvatar character="colibri" size="md" />
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-800">
                      Colibrí Curioso • Desafío de Conocimiento
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Responde las 3 preguntas para desbloquear tu tarjeta
                    </h3>
                  </div>
                </div>

                <div className="space-y-5">
                  {activeEpisode.trivia.map((q, qIdx) => {
                    const userChoice = triviaAnswers[qIdx];
                    return (
                      <div
                        key={qIdx}
                        className="p-5 rounded-2xl border-2 border-slate-200 bg-slate-50/70 space-y-3"
                      >
                        <p className="font-extrabold text-base text-slate-900">
                          {qIdx + 1}. {q.question}
                        </p>
                        <div className="grid gap-2.5">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = userChoice === optIdx;
                            const isRight = q.correctIndex === optIdx;
                            let btnStyle =
                              'bg-white border-slate-200 hover:border-emerald-400 text-slate-800';

                            if (triviaSubmitted) {
                              if (isRight) {
                                btnStyle = 'bg-emerald-100 border-emerald-600 text-emerald-950 font-bold';
                              } else if (isSelected && !isRight) {
                                btnStyle = 'bg-rose-100 border-rose-500 text-rose-950';
                              }
                            } else if (isSelected) {
                              btnStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-bold';
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={triviaSubmitted}
                                onClick={() =>
                                  setTriviaAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                                }
                                className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm transition flex items-center justify-between ${btnStyle}`}
                              >
                                <span>{opt}</span>
                                {triviaSubmitted && isRight && (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                                )}
                                {triviaSubmitted && isSelected && !isRight && (
                                  <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {triviaSubmitted && (
                          <div className="text-xs font-medium text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
                            💡 {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {!triviaSubmitted ? (
                    <button
                      onClick={handleSubmitTrivia}
                      disabled={Object.keys(triviaAnswers).length < activeEpisode.trivia.length}
                      className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-white font-extrabold text-sm shadow-md transition"
                    >
                      Comprobar Respuestas ⚡
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => {
                          setTriviaAnswers({});
                          setTriviaSubmitted(false);
                        }}
                        className="px-4 py-3 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs sm:text-sm flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Reintentar Trivia
                      </button>
                      <button
                        onClick={handleCompleteEpisode}
                        className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md flex items-center gap-2"
                      >
                        <Award className="w-5 h-5" />
                        ¡Reclamar Insignia y Tarjeta!
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* PASO 5: RECOMPENSA, INSIGNIA Y TARJETA COLECCIONABLE CON NUTRIA */}
            {currentStep === 4 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-amber-300 space-y-6 text-center">
                <div className="flex flex-col items-center">
                  <CharacterAvatar character="nutria" size="lg" />
                  <span className="mt-3 inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 text-xs font-extrabold px-3.5 py-1 rounded-full border border-amber-300">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    ¡Expedición Completada con Éxito!
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                    Insignia: {activeEpisode.badgeName}
                  </h3>
                  <p className="text-sm text-slate-600 max-w-lg mt-1">
                    Has desbloqueado la tarjeta coleccionable animada de{' '}
                    <strong>{activeEpisode.cardName}</strong> en tu álbum oficial.
                  </p>
                </div>

                {/* Tarjeta Coleccionable Desbloqueada */}
                <div className="max-w-xs mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400 bg-slate-900 text-white">
                  <div className="aspect-[4/5] relative">
                    <BiblicalHeroPortrait
                      cardId={activeEpisode.cardId}
                      name={activeEpisode.cardName}
                      gradient={activeEpisode.cardGradient}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-4 text-left">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                        Capítulo {activeEpisode.number} • {activeEpisode.cardVerse}
                      </span>
                      <h4 className="text-xl font-extrabold">{activeEpisode.cardName}</h4>
                      <p className="text-xs text-slate-300">{activeEpisode.cardTitle}</p>
                    </div>
                  </div>
                </div>

                {/* Botones de Acción */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() =>
                      openCardInspector({
                        id: activeEpisode.cardId,
                        name: activeEpisode.cardName,
                        role: activeEpisode.cardTitle,
                        verse: activeEpisode.cardVerse,
                        quote: activeEpisode.summaryByAge[selectedAge],
                        imageSrc: `/cards/${activeEpisode.cardId}.png`,
                        videoSrc: `/cards/${activeEpisode.videoFile}`,
                        gradient: activeEpisode.cardGradient
                      })
                    }
                    className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow flex items-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    Ver Tarjeta Animada con Voz
                  </button>

                  <button
                    onClick={() =>
                      handleDownloadCardPNG({
                        id: activeEpisode.cardId,
                        name: activeEpisode.cardName,
                        role: activeEpisode.cardTitle,
                        verse: activeEpisode.cardVerse,
                        quote: activeEpisode.summaryByAge[selectedAge],
                        imageSrc: `/cards/${activeEpisode.cardId}.png`
                      })
                    }
                    className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Descargar PNG
                  </button>

                  <button
                    onClick={() => setActiveEpisodeId(null)}
                    className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow"
                  >
                    Explorar Otro Capítulo 🧭
                  </button>
                </div>
              </div>
            )}

            {/* Navegación Inferior entre Etapas */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
                disabled={currentStep === 0}
                className="px-5 py-3 rounded-2xl bg-white border-2 border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-sm disabled:opacity-40 flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>

              {currentStep < 4 && (
                <button
                  onClick={() => {
                    if (currentStep === 3) {
                      handleCompleteEpisode();
                    } else {
                      setCurrentStep((s) => Math.min(4, s + 1));
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow flex items-center gap-1.5"
                >
                  <span>{currentStep === 3 ? 'Ir a mi Tarjeta' : 'Siguiente Etapa'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
           MODAL 1: CONOCE A LA PATRULLA DE EXPLORADORES
           ==================================================================== */}
      {showTeamModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border-2 border-emerald-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-2xl font-extrabold text-emerald-900">
                  🐾 La Patrulla de Exploradores
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Toca cualquier personaje para ver su tarjeta animada en español.
                </p>
              </div>
              <button
                onClick={() => setShowTeamModal(false)}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700"
              >
                ✕
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-5">
              {TEAM_ROSTER.map((member) => (
                <div
                  key={member.id}
                  onClick={() => {
                    setShowTeamModal(false);
                    openCardInspector({
                      id: member.id,
                      name: member.name,
                      role: member.role,
                      verse: member.verse,
                      quote: member.quote,
                      imageSrc: `/cards/team/${member.id}.png`,
                      videoSrc: `/cards/team/${encodeURIComponent(member.videoFile)}`,
                      gradient: member.color
                    });
                  }}
                  className="p-4 rounded-2xl border-2 border-slate-100 hover:border-emerald-300 bg-slate-50/70 hover:bg-emerald-50/40 cursor-pointer transition flex items-start gap-4"
                >
                  <CharacterAvatar character={member.id} size="lg" />
                  <div>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${member.badgeBg}`}>
                      {member.role}
                    </span>
                    <h4 className="font-extrabold text-base text-slate-900 mt-1">{member.name}</h4>
                    <p className="text-xs text-slate-600 mt-1">{member.description}</p>
                    <span className="inline-block mt-2 text-xs font-bold text-emerald-700">
                      🎬 Ver tarjeta animada →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
           MODAL 2: ÁLBUM DE TARJETAS COLECCIONABLES (16 HÉROES + 6 PATRULLA)
           ==================================================================== */}
      {showAlbumModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border-2 border-amber-300">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  ✨ Álbum Oficial de Tarjetas 3D
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Completa cada capítulo para desbloquear todas las tarjetas de héroes bíblicos.
                </p>
              </div>
              <button
                onClick={() => setShowAlbumModal(false)}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700"
              >
                ✕
              </button>
            </div>

            {/* Patrulla */}
            <div className="mt-5">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-emerald-800 mb-3">
                Patrulla de Exploradores (6/6 Desbloqueadas)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {TEAM_ROSTER.map((member) => (
                  <button
                    key={member.id}
                    onClick={() => {
                      setShowAlbumModal(false);
                      openCardInspector({
                        id: member.id,
                        name: member.name,
                        role: member.role,
                        verse: member.verse,
                        quote: member.quote,
                        imageSrc: `/cards/team/${member.id}.png`,
                        videoSrc: `/cards/team/${encodeURIComponent(member.videoFile)}`,
                        gradient: member.color
                      });
                    }}
                    className="p-3 rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 hover:border-emerald-500 flex flex-col items-center text-center transition"
                  >
                    <CharacterAvatar character={member.id} size="md" />
                    <span className="font-bold text-xs text-slate-900 mt-2">{member.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Héroes Bíblicos */}
            <div className="mt-7">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-800 mb-3">
                Héroes Bíblicos ({completedEpisodes.length}/{EPISODES_DATA.length} Desbloqueadas)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {EPISODES_DATA.map((ep) => {
                  const unlocked = completedEpisodes.includes(ep.id);
                  return (
                    <div
                      key={ep.id}
                      onClick={() => {
                        if (!unlocked) return;
                        setShowAlbumModal(false);
                        openCardInspector({
                          id: ep.cardId,
                          name: ep.cardName,
                          role: ep.cardTitle,
                          verse: ep.cardVerse,
                          quote: ep.summaryByAge[selectedAge],
                          imageSrc: `/cards/${ep.cardId}.png`,
                          videoSrc: `/cards/${ep.videoFile}`,
                          gradient: ep.cardGradient
                        });
                      }}
                      className={`rounded-2xl overflow-hidden border-2 transition ${
                        unlocked
                          ? 'border-amber-400 cursor-pointer hover:scale-[1.02] shadow-md'
                          : 'border-slate-200 opacity-75 bg-slate-100'
                      }`}
                    >
                      <div className="aspect-square relative">
                        {unlocked ? (
                          <BiblicalHeroPortrait
                            cardId={ep.cardId}
                            name={ep.cardName}
                            gradient={ep.cardGradient}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-200 text-slate-500 p-3 text-center">
                            <Lock className="w-8 h-8 mb-1" />
                            <span className="text-xs font-bold">Cap. {ep.number}</span>
                          </div>
                        )}
                      </div>
                      <div className="p-2.5 bg-white text-center">
                        <div className="font-extrabold text-xs text-slate-900 truncate">
                          {unlocked ? ep.cardName : 'Tarjeta Bloqueada'}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {unlocked ? ep.cardVerse : `Completa Cap. ${ep.number}`}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
           MODAL 3: INSPECTOR DE TARJETA ANIMADA (VIDEO MP4 EN ESPAÑOL)
           ==================================================================== */}
      {activeCardModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-2 border-amber-400">
            {/* Cabecera del modal */}
            <div className="px-5 py-3.5 bg-slate-950/80 flex items-center justify-between border-b border-slate-800">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  {activeCardModal.verse}
                </span>
                <h3 className="font-extrabold text-lg leading-tight">{activeCardModal.name}</h3>
              </div>
              <button
                onClick={() => {
                  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                  }
                  setActiveCardModal(null);
                }}
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center font-bold text-slate-300"
              >
                ✕
              </button>
            </div>

            {/* Contenedor de Video MP4 en Español o Retrato 3D */}
            <div className="relative aspect-[4/5] bg-slate-950 overflow-hidden">
              {!videoError ? (
                <video
                  key={activeCardModal.videoSrc}
                  src={activeCardModal.videoSrc}
                  poster={activeCardModal.imageSrc}
                  autoPlay
                  loop
                  playsInline
                  muted={isMuted}
                  onError={() => setVideoError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <BiblicalHeroPortrait
                  cardId={activeCardModal.id}
                  name={activeCardModal.name}
                  gradient={activeCardModal.gradient}
                />
              )}

              {/* Controles superiores sobre el video */}
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <button
                  onClick={() => setShowSubtitles((s) => !s)}
                  title="Alternar subtítulos en español"
                  className={`p-2 rounded-full backdrop-blur-md border transition ${
                    showSubtitles
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : 'bg-slate-900/70 text-white border-white/20'
                  }`}
                >
                  <Subtitles className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    const nextMuted = !isMuted;
                    setIsMuted(nextMuted);
                    if (!nextMuted && videoError) {
                      speakSpanishLine(activeCardModal.quote);
                    }
                  }}
                  title="Silenciar o activar audio"
                  className="p-2 rounded-full bg-slate-900/70 text-white border border-white/20 backdrop-blur-md"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>

              {/* Subtítulos en Español */}
              {showSubtitles && activeCardModal.quote && (
                <div className="absolute inset-x-3 bottom-3 bg-slate-950/85 backdrop-blur-md border border-amber-400/40 rounded-2xl p-3.5 text-center">
                  <p className="text-xs sm:text-sm font-medium text-amber-100 leading-snug">
                    “{activeCardModal.quote}”
                  </p>
                </div>
              )}
            </div>

            {/* Pie del Inspector */}
            <div className="p-4 bg-slate-950 flex items-center justify-between gap-3">
              <button
                onClick={() => speakSpanishLine(activeCardModal.quote)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-300 flex items-center gap-1.5"
              >
                <Volume2 className="w-4 h-4" />
                Escuchar en Español
              </button>

              <button
                onClick={() => handleDownloadCardPNG(activeCardModal)}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                Descargar PNG
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}