import React, { useState, useEffect, useRef } from 'react';
import {
  Compass,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Award,
  ArrowLeft,
  ArrowRight,
  Search,
  MapPin,
  Users,
  Star,
  HelpCircle,
  Trophy,
  RotateCcw,
  Eye,
  Heart,
  Shield,
  Sun,
  Moon
} from 'lucide-react';

// ============================================================================
// 1. CONFIGURACIÓN DE RANGOS DE EDAD
// ============================================================================
const AGE_GROUPS = [
  { id: '4-6', label: '4–6 años', title: 'Exploradores Pequeños', badge: '🌱 Semilla' },
  { id: '7-9', label: '7–9 años', title: 'Rastreadores', badge: '🧭 Brújula' },
  { id: '10-12', label: '10–12 años', title: 'Aventureros', badge: '🔦 Linterna' },
  { id: '13-15', label: '13–15 años', title: 'Guías Jóvenes', badge: '🗺️ Mapa' },
  { id: '16-18', label: '16–18 años', title: 'Mentores', badge: '⛰️ Cumbre' }
];

// ============================================================================
// 2. COMPONENTES SVG CHIBI LATINOAMERICANOS DEL ELENCO
// ============================================================================
const CharacterAvatar = ({ character, className = 'w-16 h-16' }) => {
  switch (character) {
    case 'lupi':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Lupi la Lupa Mágica">
          <circle cx="50" cy="50" r="46" fill="#FEF3C7" />
          <path d="M62 62 L85 85" stroke="#92400E" strokeWidth="11" strokeLinecap="round" />
          <path d="M62 62 L85 85" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
          <circle cx="43" cy="43" r="26" fill="#E0F2FE" stroke="#F59E0B" strokeWidth="7" />
          <path d="M29 31 C33 25, 41 23, 47 25" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="37" cy="42" r="3.2" fill="#1E293B" />
          <circle cx="50" cy="42" r="3.2" fill="#1E293B" />
          <circle cx="38" cy="41" r="1.2" fill="#FFFFFF" />
          <circle cx="51" cy="41" r="1.2" fill="#FFFFFF" />
          <path d="M39 50 Q43.5 55 48 50" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M74 20 L76 26 L82 28 L76 30 L74 36 L72 30 L66 28 L72 26 Z" fill="#F59E0B" />
        </svg>
      );
    case 'capibara':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Capibara Líder">
          <circle cx="50" cy="50" r="46" fill="#DCFCE7" />
          {/* Mochila */}
          <rect x="18" y="54" width="64" height="26" rx="12" fill="#15803D" />
          {/* Orejas */}
          <ellipse cx="30" cy="35" rx="6" ry="8" fill="#78350F" />
          <ellipse cx="70" cy="35" rx="6" ry="8" fill="#78350F" />
          {/* Cabeza */}
          <rect x="24" y="32" width="52" height="44" rx="20" fill="#B45309" />
          <rect x="33" y="48" width="34" height="24" rx="12" fill="#92400E" />
          {/* Ojos */}
          <ellipse cx="36" cy="44" rx="3.2" ry="2.4" fill="#1E293B" />
          <ellipse cx="64" cy="44" rx="3.2" ry="2.4" fill="#1E293B" />
          {/* Nariz y sonrisa */}
          <circle cx="45" cy="54" r="2.2" fill="#451A03" />
          <circle cx="55" cy="54" r="2.2" fill="#451A03" />
          <path d="M50 56 L50 62 M45 63 Q50 66 55 63" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Sombrero explorador */}
          <ellipse cx="50" cy="31" rx="34" ry="6" fill="#15803D" />
          <path d="M32 31 Q35 16 50 16 Q65 16 68 31 Z" fill="#16A34A" />
          <rect x="33" y="27" width="34" height="4" fill="#FBBF24" />
        </svg>
      );
    case 'buho':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Búho Sabio">
          <circle cx="50" cy="50" r="46" fill="#E0F2FE" />
          <ellipse cx="50" cy="55" rx="28" ry="30" fill="#6D28D9" />
          <path d="M26 30 L34 20 L40 30 Z" fill="#5B21B6" />
          <path d="M74 30 L66 20 L60 30 Z" fill="#5B21B6" />
          <ellipse cx="50" cy="67" rx="17" ry="15" fill="#DDD6FE" />
          <circle cx="39" cy="46" r="11" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3" />
          <circle cx="61" cy="46" r="11" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3" />
          <line x1="49" y1="46" x2="51" y2="46" stroke="#F59E0B" strokeWidth="3" />
          <circle cx="39" cy="46" r="4.5" fill="#1E293B" />
          <circle cx="61" cy="46" r="4.5" fill="#1E293B" />
          <circle cx="40.5" cy="44.5" r="1.5" fill="#FFFFFF" />
          <circle cx="62.5" cy="44.5" r="1.5" fill="#FFFFFF" />
          <path d="M46 53 L54 53 L50 61 Z" fill="#F59E0B" />
        </svg>
      );
    case 'colibri':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Colibrí Curioso">
          <circle cx="50" cy="50" r="46" fill="#D1FAE5" />
          <path d="M36 48 Q12 28 22 54 Q30 58 38 54" fill="#34D399" />
          <path d="M64 48 Q88 28 78 54 Q70 58 62 54" fill="#34D399" />
          <ellipse cx="50" cy="55" rx="18" ry="23" fill="#059669" />
          <ellipse cx="50" cy="59" rx="11" ry="13" fill="#38BDF8" />
          <circle cx="43" cy="43" r="3.2" fill="#1E293B" />
          <circle cx="57" cy="43" r="3.2" fill="#1E293B" />
          <circle cx="44" cy="42" r="1.2" fill="#FFFFFF" />
          <circle cx="58" cy="42" r="1.2" fill="#FFFFFF" />
          <path d="M47 48 L53 48 L50 67 Z" fill="#FBBF24" />
          <path d="M50 32 Q46 21 53 23" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'ajolote':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Ajolote Rosa">
          <circle cx="50" cy="50" r="46" fill="#FCE7F3" />
          {/* Branquias externas */}
          <path d="M27 38 Q12 30 16 42 Q22 45 27 44" fill="#EC4899" />
          <path d="M25 48 Q10 47 14 56 Q20 57 26 54" fill="#EC4899" />
          <path d="M27 58 Q14 63 19 69 Q24 68 29 63" fill="#EC4899" />
          <path d="M73 38 Q88 30 84 42 Q78 45 73 44" fill="#EC4899" />
          <path d="M75 48 Q90 47 86 56 Q80 57 74 54" fill="#EC4899" />
          <path d="M73 58 Q86 63 81 69 Q76 68 71 63" fill="#EC4899" />
          {/* Cabeza */}
          <rect x="25" y="30" width="50" height="44" rx="22" fill="#F9A8D4" />
          <ellipse cx="33" cy="54" rx="4" ry="2.5" fill="#F472B6" />
          <ellipse cx="67" cy="54" rx="4" ry="2.5" fill="#F472B6" />
          <circle cx="38" cy="47" r="3.5" fill="#1E293B" />
          <circle cx="62" cy="47" r="3.5" fill="#1E293B" />
          <circle cx="39" cy="46" r="1.2" fill="#FFFFFF" />
          <circle cx="63" cy="46" r="1.2" fill="#FFFFFF" />
          <path d="M43 56 Q50 63 57 56" stroke="#9D174D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'nutria':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Nutria Juguetona">
          <circle cx="50" cy="50" r="46" fill="#FEF9C3" />
          <circle cx="29" cy="34" r="7" fill="#78350F" />
          <circle cx="71" cy="34" r="7" fill="#78350F" />
          <ellipse cx="50" cy="54" rx="27" ry="25" fill="#92400E" />
          <ellipse cx="50" cy="59" rx="18" ry="15" fill="#FDE68A" />
          <circle cx="39" cy="47" r="3.5" fill="#1E293B" />
          <circle cx="61" cy="47" r="3.5" fill="#1E293B" />
          <circle cx="40" cy="46" r="1.2" fill="#FFFFFF" />
          <circle cx="62" cy="46" r="1.2" fill="#FFFFFF" />
          <ellipse cx="50" cy="54" rx="5" ry="3.5" fill="#451A03" />
          <path d="M44 61 Q50 66 56 61" stroke="#451A03" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          {/* Bigotes */}
          <line x1="25" y1="56" x2="36" y2="57" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="25" y1="61" x2="36" y2="60" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="75" y1="56" x2="64" y2="57" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="75" y1="61" x2="64" y2="60" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
};

const TEAM_ROSTER = [
  { id: 'lupi', name: 'Lupi', role: 'Lupa Mágica Guía', bio: 'Ayuda a descubrir pistas ocultas en cada escenario.' },
  { id: 'capibara', name: 'Capibara Líder', role: 'Guía de Reflexión', bio: 'Conecta cada historia con nuestra vida diaria.' },
  { id: 'buho', name: 'Búho Sabio', role: 'Guardián Bíblico', bio: 'Explica la Palabra y su contexto histórico.' },
  { id: 'colibri', name: 'Colibrí Curioso', role: 'Maestro de Trivia', bio: 'Lanza preguntas rápidas para comprobar lo aprendido.' },
  { id: 'ajolote', name: 'Ajolote Rosa', role: 'Guía del Corazón', bio: 'Propone retos semanales creativos y llenos de empatía.' },
  { id: 'nutria', name: 'Nutria Juguetona', role: 'Guardiana de Insignias', bio: 'Celebra cada logro en tu Pasaporte de Explorador.' }
];

// ============================================================================
// 3. CATÁLOGO DE EPISODIOS ESCALABLE (3 UNIDADES COMPLETAS × 5 EDADES)
// ============================================================================
const EPISODES_DATA = [
  {
    id: 'david-goliat',
    number: 1,
    title: 'David y Goliat',
    subtitle: 'Valentía en el Valle de Ela',
    scripture: '1 Samuel 16–17',
    themeColor: 'emerald',
    badge: {
      id: 'badge-david',
      name: 'Explorador Valiente',
      icon: 'shield',
      color: 'from-amber-400 to-orange-500',
      description: 'Por confiar en Dios frente a cualquier gigante.'
    },
    clues: [
      {
        id: 'honda',
        label: 'La Honda de Pastor',
        x: 24,
        y: 66,
        character: 'capibara',
        facts: {
          '4-6': 'David no usó una espada pesada, ¡usó su honda de pastor que ya sabía manejar muy bien!',
          '7-9': 'La honda era una herramienta de cuero con la que David protegía a sus ovejas en el campo.',
          '10-12': 'En manos expertas, una honda antigua podía lanzar una piedra a más de 100 km/h con gran precisión.',
          '13-15': 'David rechazó la armadura del rey Saúl porque eligió pelear con las habilidades reales que Dios había formado en él.',
          '16-18': 'El rechazo de la armadura real simboliza autenticidad espiritual: Dios usa nuestra identidad y preparación previa, no imitaciones.'
        }
      },
      {
        id: 'piedras',
        label: '5 Piedras Lisas',
        x: 52,
        y: 80,
        character: 'ajolote',
        facts: {
          '4-6': 'David buscó en el río 5 piedritas bien lisas y redondas para que volaran derechito.',
          '7-9': 'El agua del arroyo pulió estas piedras durante años, haciéndolas aerodinámicas y suaves.',
          '10-12': 'El Valle de Ela tenía un arroyo seco en verano lleno de guijarros de piedra caliza ideales para hondas.',
          '13-15': 'David se preparó con diligencia (tomó cinco piedras, no solo una), combinando fe activa con prudencia.',
          '16-18': 'La fe bíblica nunca excluye la preparación responsable: David confió plenamente en Dios mientras reunía cinco proyectiles.'
        }
      },
      {
        id: 'cayado',
        label: 'El Cayado de Pastor',
        x: 16,
        y: 44,
        character: 'buho',
        facts: {
          '4-6': 'Con este bastón de madera, David cuidaba y guiaba con cariño a sus ovejitas.',
          '7-9': 'El cayado servía para apoyar al pastor al caminar y rescatar ovejas atrapadas.',
          '10-12': 'Goliat se burló al ver que David venía con un palo de pastor en lugar de armas de guerra.',
          '13-15': 'El cayado representa el corazón de pastor de David: defendía al pueblo como cuidaba a su rebaño.',
          '16-18': 'Esta imagen anticipa el liderazgo servicial en Israel: un rey que pastorea y protege en lugar de oprimir.'
        }
      },
      {
        id: 'armadura',
        label: 'Armadura Gigante',
        x: 80,
        y: 38,
        character: 'colibri',
        facts: {
          '4-6': '¡Mira qué enorme era el casco y el escudo de Goliat! Pero Dios es mucho más grande que cualquier gigante.',
          '7-9': 'Goliat medía casi tres metros y llevaba una coraza de bronce muy pesada.',
          '10-12': 'Su armadura pesaba cerca de 57 kilos y la punta de su lanza era de hierro puro.',
          '13-15': 'Goliat confiaba en la intimidación visual y tecnológica de su época; David confiaba en el nombre de Dios.',
          '16-18': 'El contraste entre el bronce filisteo y el nombre de Yahveh demuestra que el poder aparente es vulnerable ante el propósito divino.'
        }
      }
    ],
    bibleStep: {
      '4-6': {
        passage: '“Tú vienes contra mí con espada y lanza, pero yo vengo contra ti en el nombre del Señor Todopoderoso.” (1 Samuel 17:45)',
        story: 'Un gigante llamado Goliat asustaba a todos. Pero el joven pastor David recordó que Dios siempre lo cuidaba, tomó su honda y venció al gigante sin miedo.',
        context: 'David era el hermano menor de ocho hijos y cuidaba ovejas en Belén.'
      },
      '7-9': {
        passage: '“El Señor, que me libró de las garras del león y del oso, también me librará de este filisteo.” (1 Samuel 17:37)',
        story: 'Durante 40 días, Goliat desafió al ejército de Israel. Cuando David llevó comida a sus hermanos, escuchó al gigante y decidió enfrentarlo confiando en que Dios lo ayudaría como lo hizo con el león y el oso.',
        context: 'El Valle de Ela separaba las montañas de Judá de la llanura costera de los filisteos.'
      },
      '10-12': {
        passage: '“Sabrá toda esta multitud que el Señor no salva con espada ni con lanza; porque la batalla es del Señor.” (1 Samuel 17:47)',
        story: 'Mientras los soldados veían a un guerrero invencible, David vio a alguien que desafiaba al Dios vivo. Rechazó la armadura de Saúl, bajó al arroyo por cinco piedras lisas y declaró que la victoria pertenecía a Dios.',
        context: 'Los filisteos dominaban la metalurgia del hierro en Canaán, lo que les daba ventaja militar sobre Israel.'
      },
      '13-15': {
        passage: '“No te fijes en su apariencia ni en su elevada estatura... La gente se fija en las apariencias, pero el Señor se fija en el corazón.” (1 Samuel 16:7)',
        story: 'Antes de vencer a Goliat en público, David ya había sido ungido en secreto por Samuel. Su valentía nació de su fidelidad en lo pequeño mientras nadie lo veía en el campo.',
        context: '1 Samuel 16 y 17 conectan la elección interior de David con su primera prueba pública de liderazgo.'
      },
      '16-18': {
        passage: '“Porque de Jehová es la batalla, y él os entregará en nuestras manos.” (1 Samuel 17:47)',
        story: 'El relato de 1 Samuel 17 confronta dos cosmovisiones: el determinismo militar representado por Goliat y la teología de la alianza donde Dios vindica a quienes actúan conforme a su carácter.',
        context: 'En el Cercano Oriente Antiguo existía el "combate representativo", donde dos campeones decidían el destino de dos ejércitos para evitar bajas masivas.'
      }
    },
    reflection: {
      '4-6': 'A veces sentimos miedo a la oscuridad o a cosas nuevas. Recuerda que Dios es más grande que cualquier miedo y siempre camina contigo.',
      '7-9': 'Los "gigantes" hoy pueden ser un examen difícil, empezar en una escuela nueva o defender a un amigo. Dios te da valentía para enfrentarlos.',
      '10-12': 'No necesitas ser el más grande o fuerte para hacer lo correcto. Cuando confías en Dios y usas los talentos que ya tienes, puedes superar grandes retos.',
      '13-15': 'La presión de grupo, las inseguridades o el temor al fracaso son gigantes reales en la adolescencia. Tu valor no depende de tu "armadura", sino de quién eres en Dios.',
      '16-18': 'Enfrentar injusticias, dilemas éticos o decisiones vocacionales exige convicciones profundas. La verdadera valentía surge de recordar la fidelidad pasada de Dios.'
    },
    quiz: {
      '4-6': [
        { q: '¿Qué oficio tenía David antes de enfrentar a Goliat?', options: ['Era pastor de ovejas', 'Era capitán de barco', 'Era panadero'], answer: 0 },
        { q: '¿Cuántas piedras lisas recogió David del arroyo?', options: ['1 piedra', '5 piedras', '20 piedras'], answer: 1 },
        { q: '¿Quién le dio valentía a David?', options: ['Su armadura pesada', 'Dios', 'Su hermano mayor'], answer: 1 }
      ],
      '7-9': [
        { q: '¿Por qué David no usó la armadura del rey Saúl?', options: ['Estaba rota', 'No estaba acostumbrado a ella', 'Era de color rojo'], answer: 1 },
        { q: '¿De qué animales había salvado Dios a David antes?', options: ['De un león y un oso', 'De un cocodrilo', 'De una serpiente'], answer: 0 },
        { q: '¿En qué valle ocurrió esta batalla?', options: ['Valle del Jordán', 'Valle de Ela', 'Valle de Cedrón'], answer: 1 }
      ],
      '10-12': [
        { q: '¿Durante cuántos días desafió Goliat al ejército de Israel?', options: ['7 días', '40 días', '12 días'], answer: 1 },
        { q: '¿Qué dijo David que demostraría su victoria?', options: ['Que él era muy fuerte', 'Que la batalla es del Señor', 'Que los pastores son mejores'], answer: 1 },
        { q: '¿De qué pueblo era campeón Goliat?', options: ['De los filisteos', 'De los egipcios', 'De los babilonios'], answer: 0 }
      ],
      '13-15': [
        { q: 'Según 1 Samuel 16:7, ¿en qué se fija Dios al elegir a alguien?', options: ['En su estatura y fuerza', 'En su corazón', 'En su experiencia militar'], answer: 1 },
        { q: '¿Qué representa que David usara su honda en vez de la espada de Saúl?', options: ['Falta de recursos', 'Autenticidad y confianza en los dones que Dios ya formó', 'Desobediencia al rey'], answer: 1 },
        { q: '¿Cuál era el propósito principal de David al enfrentar a Goliat?', options: ['Ganar fama en Israel', 'Defender el honor del nombre de Dios', 'Vengarse de sus hermanos'], answer: 1 }
      ],
      '16-18': [
        { q: '¿Qué práctica militar antigua refleja el desafío de Goliat en 1 Samuel 17?', options: ['Asedio prolongado', 'Combate representativo entre dos campeones', 'Guerra de guerrillas'], answer: 1 },
        { q: '¿Qué contraste teológico establece 1 Samuel 17:45-47?', options: ['Armamento tecnológico vs. dependencia en el nombre de Yahveh', 'Monarquía vs. democracia', 'Juventud vs. vejez'], answer: 0 },
        { q: '¿Cómo se relaciona 1 Samuel 16 con 1 Samuel 17?', options: ['No tienen relación', 'La unción privada y fidelidad oculta preceden a la victoria pública', 'David ya era rey reinante'], answer: 1 }
      ]
    },
    challenge: {
      '4-6': 'Dibuja un escudo colorido y escribe (con ayuda) el nombre de Jesús en el centro para recordar que Él te cuida.',
      '7-9': 'Busca una piedra lisa en el parque y guárdala en tu escritorio como recordatorio de confiar en Dios cuando sientas miedo.',
      '10-12': 'Identifica un "gigante" (algo que te cuesta trabajo esta semana) y haz una oración pidiendo sabiduría antes de enfrentarlo.',
      '13-15': 'Escribe en tus notas 3 fortalezas o talentos reales que Dios te ha dado y úsalos esta semana para ayudar a alguien.',
      '16-18': 'Analiza una situación difícil en tu entorno académico o social y toma una postura íntegra basada en tus convicciones.'
    }
  },
  {
    id: 'arca-noe',
    number: 2,
    title: 'El Arca de Noé',
    subtitle: 'Fidelidad y una Gran Promesa',
    scripture: 'Génesis 6–9',
    themeColor: 'sky',
    badge: {
      id: 'badge-noe',
      name: 'Guardián de la Promesa',
      icon: 'sun',
      color: 'from-sky-400 to-indigo-500',
      description: 'Por obedecer con paciencia y recordar las promesas de Dios.'
    },
    clues: [
      {
        id: 'madera',
        label: 'Planos y Madera de Gofer',
        x: 22,
        y: 62,
        character: 'buho',
        facts: {
          '4-6': 'Noé construyó un barco gigantesco de madera siguiendo las instrucciones exactas de Dios.',
          '7-9': 'Dios le dio a Noé las medidas exactas para que el arca flotara segura sobre las aguas.',
          '10-12': 'El arca medía unos 137 metros de largo, ¡más grande que una cancha de fútbol profesional!',
          '13-15': 'Noé construyó el arca en tierra firme durante décadas, obedeciendo antes de ver una sola nube de lluvia.',
          '16-18': 'La obediencia de Noé ejemplifica la fe definida en Hebreos 11:7: actuar con reverencia ante lo que aún no es visible.'
        }
      },
      {
        id: 'animales',
        label: 'Parejas de Animales',
        x: 48,
        y: 54,
        character: 'nutria',
        facts: {
          '4-6': '¡Entraron animales de dos en dos! Elefantes, aves, jirafas y hasta pequeños insectos.',
          '7-9': 'Dios cuidó de toda su creación llevando parejas de animales al arca para protegerlos.',
          '10-12': 'Noé también tuvo que almacenar alimento suficiente para su familia y todos los animales durante meses.',
          '13-15': 'El relato muestra el cuidado de Dios por la biodiversidad y su compromiso de preservar la vida.',
          '16-18': 'El pacto de Génesis 9 incluye explícitamente a "todo ser viviente", subrayando la responsabilidad ecológica de la humanidad.'
        }
      },
      {
        id: 'paloma',
        label: 'Paloma con Rama de Olivo',
        x: 72,
        y: 34,
        character: 'colibri',
        facts: {
          '4-6': 'La palomita volvió con una hojita verde en su pico: ¡ya estaban saliendo los árboles!',
          '7-9': 'Noé envió primero un cuervo y luego una paloma para saber si la tierra ya estaba seca.',
          '10-12': 'La rama de olivo recién cortada demostró que las aguas habían bajado y la vida volvía a brotar.',
          '13-15': 'Desde entonces, la paloma con la rama de olivo se convirtió en un símbolo universal de paz y nuevo comienzo.',
          '16-18': 'El olivo es un árbol resistente que brota incluso en terrenos difíciles, simbolizando renovación tras la crisis.'
        }
      },
      {
        id: 'arcoiris',
        label: 'El Arcoíris del Pacto',
        x: 50,
        y: 18,
        character: 'ajolote',
        facts: {
          '4-6': '¡Mira los colores en el cielo! Dios puso el arcoíris como una promesa hermosa de su amor.',
          '7-9': 'Cada vez que vemos un arcoíris después de la lluvia, recordamos que Dios siempre cumple sus promesas.',
          '10-12': 'Dios estableció un pacto con Noé y con todas las generaciones futuras de la Tierra.',
          '13-15': 'En hebreo, la palabra para arcoíris es la misma que "arco de guerra", pero apuntando hacia el cielo en señal de paz.',
          '16-18': 'El pacto noético es un pacto incondicional y universal que garantiza la estabilidad de los ciclos naturales.'
        }
      }
    ],
    bibleStep: {
      '4-6': {
        passage: '“He puesto mi arco iris en las nubes, y servirá como señal de mi pacto con la tierra.” (Génesis 9:13)',
        story: 'Noé amaba y obedecía a Dios. Cuando Dios le pidió hacer un barco enorme para salvar a su familia y a los animales de una gran lluvia, Noé obedeció. Al terminar, Dios puso un arcoíris en el cielo.',
        context: 'El arca tenía tres pisos y una ventana en la parte superior.'
      },
      '7-9': {
        passage: '“Noé hizo todo tal como Dios se lo había mandado.” (Génesis 6:22)',
        story: 'Aunque nadie más escuchaba a Dios, Noé trabajó con paciencia construyendo el arca. Cuando llegó el diluvio, Dios cerró la puerta y los mantuvo a salvo hasta que volvió a salir el sol.',
        context: 'El arca reposó finalmente sobre las montañas de Ararat.'
      },
      '10-12': {
        passage: '“Siempre que aparezca el arco iris en las nubes, lo veré y me acordaré del pacto perpetuo.” (Génesis 9:16)',
        story: 'Noé demostró que obedecer a Dios vale la pena aunque otros no lo entiendan. Después de más de un año dentro del arca, al pisar tierra firme lo primero que hizo Noé fue agradecer a Dios.',
        context: 'En la antigüedad, construir una embarcación de esas dimensiones sin costa cercana era algo inédito.'
      },
      '13-15': {
        passage: '“Pero Noé halló gracia ante los ojos del Señor.” (Génesis 6:8)',
        story: 'En medio de una sociedad llena de violencia, Noé decidió caminar con integridad. La paciencia fue clave: pasar meses esperando dentro del arca también fue una prueba de confianza.',
        context: 'Génesis 6–9 utiliza una estructura literaria simétrica (quiasmo) cuyo punto central es "Y se acordó Dios de Noé" (Gén. 8:1).'
      },
      '16-18': {
        passage: '“Mientras exista la tierra, no cesarán la siembra y la siega, el frío y el calor, el verano y el invierno.” (Génesis 8:22)',
        story: 'El relato del diluvio aborda la justicia divina frente a la corrupción humana, pero culmina en la gracia preservadora y un nuevo mandato de creación y cuidado.',
        context: 'A diferencia de otros relatos antiguos de diluvios (como Gilgamesh), en Génesis el rescate ocurre por coherencia moral y gracia, no por capricho de deidades.'
      }
    },
    reflection: {
      '4-6': 'Obedecer a Dios y a quienes nos cuidan siempre nos mantiene seguros y felices, ¡como a Noé en el arca!',
      '7-9': 'A veces hacer lo correcto toma tiempo y paciencia. Aunque otros se burlen, sigue obedeciendo a Dios.',
      '10-12': 'La gratitud es muy importante: al salir del arca, lo primero que hizo Noé fue dar gracias a Dios por cuidarlo.',
      '13-15': 'No necesitas seguir la corriente cuando todos van en la dirección equivocada. Tu integridad puede proteger a quienes te rodean.',
      '16-18': 'Las temporadas de espera y transición requieren perseverancia. Confiar en las promesas de Dios da estabilidad en medio de cualquier tormenta.'
    },
    quiz: {
      '4-6': [
        { q: '¿Qué construyó Noé siguiendo las instrucciones de Dios?', options: ['Un castillo de piedra', 'Un arca gigante de madera', 'Un puente'], answer: 1 },
        { q: '¿Qué ave regresó con una hoja de olivo en su pico?', options: ['Un águila', 'Una paloma', 'Un pingüino'], answer: 1 },
        { q: '¿Qué puso Dios en el cielo como señal de su promesa?', options: ['Un arcoíris', 'Una estrella fugaz', 'Un cometa'], answer: 0 }
      ],
      '7-9': [
        { q: '¿Cómo entraron los animales al arca?', options: ['Corriendo sin orden', 'En parejas, tal como Dios indicó', 'Solo entraron aves'], answer: 1 },
        { q: '¿Qué hizo Noé apenas salió del arca a tierra firme?', options: ['Construyó un palacio', 'Agradeció y adoró a Dios', 'Se fue a dormir'], answer: 1 },
        { q: '¿Por qué eligió Dios a Noé?', options: ['Porque era muy rico', 'Porque era justo y caminaba con Dios', 'Porque era marinero'], answer: 1 }
      ],
      '10-12': [
        { q: '¿Qué ave envió Noé antes de enviar a la paloma?', options: ['Un cuervo', 'Un gorrión', 'Una gaviota'], answer: 0 },
        { q: '¿Sobre qué región montañosa reposó el arca?', options: ['Monte Sinaí', 'Montañas de Ararat', 'Monte Carmelo'], answer: 1 },
        { q: '¿Qué significa la rama de olivo que trajo la paloma?', options: ['Que había tormenta', 'Que las aguas habían bajado y había vida nueva', 'Que debían quedarse un año más'], answer: 1 }
      ],
      '13-15': [
        { q: '¿Cuál es el punto central de la historia en Génesis 8:1?', options: ['La lluvia duró 40 días', 'Dios se acordó de Noé', 'Los animales salieron'], answer: 1 },
        { q: '¿Qué cualidad destacó en Noé mientras construía el arca en tierra seca?', options: ['Obediencia perseverante', 'Impaciencia', 'Competitividad'], answer: 0 },
        { q: '¿Con quiénes hizo Dios el pacto del arcoíris?', options: ['Solo con Noé', 'Con Noé, sus descendientes y todo ser viviente', 'Solo con las aves'], answer: 1 }
      ],
      '16-18': [
        { q: '¿Qué característica distingue al pacto de Génesis 9?', options: ['Es temporal', 'Es universal e incondicional con toda la creación', 'Depende de sacrificios anuales'], answer: 1 },
        { q: '¿Qué simboliza el "arco" puesto en las nubes en el contexto antiguo?', options: ['Un arma depuesta en señal de paz', 'Una señal de guerra inminente', 'Un límite geográfico'], answer: 0 },
        { q: 'Según Hebreos 11:7, ¿qué motivó la acción de Noé?', options: ['El miedo al rechazo social', 'La fe y reverencia ante lo aún invisible', 'El deseo de explorar'], answer: 1 }
      ]
    },
    challenge: {
      '4-6': 'Pinta un arcoíris de 7 colores y regálaselo a alguien de tu familia diciéndole: "¡Dios cumple sus promesas!".',
      '7-9': 'Haz una lista de 5 cosas por las que estás agradecido hoy, igual que Noé agradeció al salir del arca.',
      '10-12': 'Practica la paciencia esta semana: termina una tarea difícil sin rendirte ni quejarte.',
      '13-15': 'Cuida activamente algo de la creación esta semana (planta algo, ahorra agua o limpia un espacio común).',
      '16-18': 'Reflexiona sobre una promesa bíblica en la que necesites perseverar este mes y compártela con un amigo.'
    }
  },
  {
    id: 'daniel-leones',
    number: 3,
    title: 'Daniel y los Leones',
    subtitle: 'Fidelidad en Babilonia',
    scripture: 'Daniel 6',
    themeColor: 'indigo',
    badge: {
      id: 'badge-daniel',
      name: 'Centinela Fiel',
      icon: 'moon',
      color: 'from-purple-500 to-indigo-600',
      description: 'Por mantener la fe y la oración firme en todo momento.'
    },
    clues: [
      {
        id: 'ventana',
        label: 'Ventana Hacia Jerusalén',
        x: 24,
        y: 30,
        character: 'buho',
        facts: {
          '4-6': 'Daniel abría su ventana todos los días para platicar con Dios y darle gracias.',
          '7-9': 'Tres veces al día Daniel se arrodillaba junto a su ventana abierta para orar.',
          '10-12': 'Aunque sabía que había una ley en su contra, Daniel no escondió su costumbre de orar a Dios.',
          '13-15': 'Orar mirando hacia Jerusalén recordaba la promesa de Salomón (1 Reyes 8) sobre la fidelidad de Dios en el exilio.',
          '16-18': 'La disciplina espiritual diaria de Daniel fue la base que sostuvo su integridad en el momento de crisis.'
        }
      },
      {
        id: 'edicto',
        label: 'Edicto Real Sellado',
        x: 78,
        y: 26,
        character: 'capibara',
        facts: {
          '4-6': 'Unos hombres envidiosos engañaron al rey para que firmara una regla injusta contra Daniel.',
          '7-9': 'El decreto decía que nadie podía orar a Dios durante 30 días, pero Daniel eligió obedecer primero a Dios.',
          '10-12': 'Según las leyes de Media y Persia, ni siquiera el rey Darío podía borrar un decreto una vez sellado.',
          '13-15': 'Daniel era tan excelente en su trabajo que sus enemigos no hallaron corrupción en él; tuvieron que atacar su fe.',
          '16-18': 'El caso ilustra el principio ético de la objeción de conciencia cuando una ley humana contradice la fidelidad a Dios.'
        }
      },
      {
        id: 'leones',
        label: 'Leones Tranquilos',
        x: 56,
        y: 72,
        character: 'nutria',
        facts: {
          '4-6': '¡Los grandes leones estuvieron calladitos y mansos toda la noche sin hacerle ni un rasguño a Daniel!',
          '7-9': 'Dios cuidó a Daniel dentro del foso oscuro; los leones no pudieron lastimarlo.',
          '10-12': 'Al amanecer, el rey Darío corrió al foso y se alegró al escuchar la voz de Daniel sano y salvo.',
          '13-15': 'Daniel respondió al rey con respeto ("¡Oh rey, vive para siempre!"), sin rencor hacia quien lo envió al foso.',
          '16-18': 'La serenidad de Daniel ante el peligro extremo demuestra una paz interior anclada en la soberanía divina.'
        }
      },
      {
        id: 'angel',
        label: 'Destello del Ángel Protector',
        x: 42,
        y: 48,
        character: 'colibri',
        facts: {
          '4-6': 'Dios envió a su ángel para cerrar la boca de los leones y acompañar a Daniel.',
          '7-9': 'Daniel le contó al rey: "Mi Dios envió su ángel, el cual cerró la boca de los leones".',
          '10-12': 'Incluso en el lugar más oscuro y peligroso, Daniel nunca estuvo solo.',
          '13-15': 'Dios no siempre evita que entremos al "foso", pero promete acompañarnos y sostenernos dentro de él.',
          '16-18': 'El testimonio de Daniel llevó a que un imperio extranjero reconociera públicamente al Dios viviente.'
        }
      }
    ],
    bibleStep: {
      '4-6': {
        passage: '“Mi Dios envió su ángel, el cual cerró la boca de los leones, para que no me hiciesen daño.” (Daniel 6:22)',
        story: 'Daniel amaba hablar con Dios cada día. Cuando unos hombres malos lograron que lo echaran a un foso con leones, Dios envió un ángel para cuidarlo toda la noche y Daniel salió sin un solo rasguño.',
        context: 'Daniel ya era un hombre mayor cuando ocurrió esta historia en Babilonia.'
      },
      '7-9': {
        passage: '“Daniel entraba en su casa, y abiertas las ventanas de su cámara que daban hacia Jerusalén, se arrodillaba tres veces al día, y oraba.” (Daniel 6:10)',
        story: 'El rey Darío apreciaba mucho a Daniel porque era honesto y trabajador. Por envidia, otros gobernantes crearon una trampa prohibiendo orar a Dios. Daniel siguió orando, y Dios lo rescató milagrosamente.',
        context: 'Babilonia había pasado a ser gobernada por el Imperio Medo-Persa bajo el rey Darío.'
      },
      '10-12': {
        passage: '“El Dios tuyo, a quien tú continuamente sirves, él te libre.” (Daniel 6:16)',
        story: 'Antes de que Daniel entrara al foso, hasta el mismo rey Darío sabía que Daniel servía a Dios de forma constante. La fidelidad diaria de Daniel fue su mejor testimonio.',
        context: 'Los fosos subterráneos en Mesopotamia eran cisternas o cámaras selladas con una piedra pesada.'
      },
      '13-15': {
        passage: '“No podían hallar motivo alguno o falta, porque él era fiel, y ningún vicio ni falta fue hallado en él.” (Daniel 6:4)',
        story: 'La excelencia de Daniel en su trabajo público y su constancia en la oración privada iban de la mano. No cambió sus principios para agradar a la mayoría ni por temor al castigo.',
        context: 'Daniel sirvió como alto funcionario bajo varios reyes extranjeros durante décadas de exilio.'
      },
      '16-18': {
        passage: '“Porque él es el Dios viviente y permanece por todos los siglos, y su reino no será jamás destruido.” (Daniel 6:26)',
        story: 'Daniel 6 presenta la tensión entre la lealtad cívica y la fidelidad suprema a Dios. Daniel fue un ciudadano ejemplar hasta el punto exacto donde la ley humana exigió idolatría.',
        context: 'El decreto final de Darío (Dn. 6:25-27) contrasta la mutabilidad de los imperios humanos con la permanencia del reino de Dios.'
      }
    },
    reflection: {
      '4-6': 'Hablar con Dios todos los días es como platicar con nuestro mejor amigo. Él siempre nos escucha y nos cuida.',
      '7-9': 'Ser honesto en la escuela y en casa, y orar cada día, nos ayuda a mantener un corazón fuerte como el de Daniel.',
      '10-12': 'La verdadera amistad con Dios no se construye solo en emergencias, sino todos los días, como hacía Daniel.',
      '13-15': 'Mantener tus valores cuando nadie te apoya requiere carácter. La constancia en lo pequeño prepara tu carácter para las pruebas grandes.',
      '16-18': 'La excelencia ética y académica es una forma poderosa de honrar a Dios en cualquier entorno secular o profesional.'
    },
    quiz: {
      '4-6': [
        { q: '¿Cuántas veces al día oraba Daniel junto a su ventana?', options: ['3 veces al día', '1 vez al año', 'Nunca'], answer: 0 },
        { q: '¿A dónde echaron a Daniel por seguir orando a Dios?', options: ['A un foso con leones', 'A una isla', 'A un bosque'], answer: 0 },
        { q: '¿Quién cerró la boca de los leones?', options: ['Un ángel enviado por Dios', 'Un domador', 'El rey'], answer: 0 }
      ],
      '7-9': [
        { q: '¿Por qué querían atrapar los gobernantes a Daniel?', options: ['Porque robaba dinero', 'Por envidia de su buen trabajo', 'Porque llegó tarde'], answer: 1 },
        { q: '¿Cómo se llamaba el rey que apreciaba a Daniel?', options: ['Rey Darío', 'Rey Salomón', 'Rey Herodes'], answer: 0 },
        { q: '¿Qué hizo Daniel cuando supo del decreto prohibiendo orar?', options: ['Dejó de orar por un mes', 'Siguió orando y dando gracias a Dios como siempre', 'Huyó de la ciudad'], answer: 1 }
      ],
      '10-12': [
        { q: '¿Hacia qué ciudad miraban las ventanas donde Daniel oraba?', options: ['Hacia Egipto', 'Hacia Jerusalén', 'Hacia Roma'], answer: 1 },
        { q: '¿Por qué el rey Darío no pudo cancelar su propia ley?', options: ['Olvidó dónde estaba', 'Las leyes de Media y Persia no podían revocarse', 'No quiso ayudar a Daniel'], answer: 1 },
        { q: '¿Cuál fue la actitud de Daniel hacia el rey a la mañana siguiente?', options: ['Lo saludó con respeto', 'Se negó a hablarle', 'Le reclamó enojado'], answer: 0 }
      ],
      '13-15': [
        { q: '¿Qué encontraron los enemigos de Daniel al investigar su trabajo?', options: ['Errores graves', 'Ninguna corrupción ni falta', 'Documentos secretos'], answer: 1 },
        { q: '¿Qué sostuvo a Daniel en el momento de crisis?', options: ['Su hábito previo y constante de oración', 'Sus contactos políticos', 'Su fuerza física'], answer: 0 },
        { q: '¿Qué efecto tuvo el rescate de Daniel en el rey Darío?', options: ['Reconoció públicamente al Dios viviente', 'Cerró el reino', 'Castigó a los soldados'], answer: 0 }
      ],
      '16-18': [
        { q: '¿Qué principio ético ejemplifica la conducta de Daniel en el capítulo 6?', options: ['Aislamiento social absoluto', 'Excelencia cívica combinada con objeción de conciencia ante la idolatría', 'Rebelión armada'], answer: 1 },
        { q: '¿Por qué Daniel oraba hacia Jerusalén según el trasfondo bíblico?', options: ['Por superstición', 'En sintonía con la oración de Salomón en 1 Reyes 8 sobre el exilio', 'Porque era la única ventana'], answer: 1 },
        { q: '¿Qué contrasta el decreto final de Darío en Daniel 6:26?', options: ['La fragilidad de los decretos humanos frente al reino eterno de Dios', 'La riqueza de Babilonia vs. Persia', 'La sabiduría antigua vs. moderna'], answer: 0 }
      ]
    },
    challenge: {
      '4-6': 'Antes de dormir hoy, dale gracias a Dios por 3 cosas lindas de tu día.',
      '7-9': 'Elige una hora fija cada día de esta semana (por ejemplo al despertar) para hablar con Dios durante 2 minutos.',
      '10-12': 'Haz todas tus tareas y deberes esta semana con honestidad y excelencia, sin buscar atajos.',
      '13-15': 'Crea un hábito diario de 5 minutos de lectura y oración antes de revisar tus redes sociales.',
      '16-18': 'Evalúa un área de tu vida académica o laboral donde puedas reflejar mayor integridad y constancia esta semana.'
    }
  }
];

// ============================================================================
// 4. ESCENAS ILUSTRADAS SVG INTERACTIVAS PARA CADA EPISODIO (MINIJUEGO LUPI)
// ============================================================================
const EpisodeSceneIllustration = ({ episodeId }) => {
  if (episodeId === 'david-goliat') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
        <defs>
          <linearGradient id="skyEla" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
        </defs>
        {/* Cielo y Sol */}
        <rect width="800" height="450" fill="url(#skyEla)" />
        <circle cx="670" cy="85" r="42" fill="#FDE047" opacity="0.9" />
        {/* Montañas del Valle de Ela */}
        <path d="M0 260 L180 120 L380 260 Z" fill="#15803D" />
        <path d="M290 270 L530 110 L800 270 Z" fill="#166534" />
        {/* Colinas verdes */}
        <path d="M0 240 Q250 190 500 250 T800 230 L800 450 L0 450 Z" fill="#22C55E" />
        <path d="M0 300 Q400 260 800 320 L800 450 L0 450 Z" fill="#16A34A" />
        {/* Arroyo del Valle */}
        <path d="M320 450 Q380 370 430 340 T540 280 L580 285 Q490 355 460 450 Z" fill="#38BDF8" />
        {/* Pista visual 3: Cayado de pastor (x:16%, y:44%) */}
        <path d="M128 240 L128 175 Q128 155 145 155 Q158 155 158 170" stroke="#78350F" strokeWidth="8" strokeLinecap="round" fill="none" />
        {/* Pista visual 1: Honda de pastor (x:24%, y:66%) */}
        <path d="M175 290 Q195 320 215 290" stroke="#92400E" strokeWidth="5" fill="none" />
        <ellipse cx="195" cy="306" rx="12" ry="7" fill="#B45309" />
        {/* Pista visual 2: 5 piedras lisas junto al arroyo (x:52%, y:80%) */}
        <ellipse cx="405" cy="360" rx="11" ry="7" fill="#CBD5E1" />
        <ellipse cx="425" cy="365" rx="10" ry="6" fill="#94A3B8" />
        <ellipse cx="415" cy="350" rx="9" ry="6" fill="#E2E8F0" />
        <ellipse cx="435" cy="353" rx="10" ry="6" fill="#CBD5E1" />
        <ellipse cx="395" cy="370" rx="9" ry="5" fill="#94A3B8" />
        {/* Pista visual 4: Silueta / Armadura de Goliat (x:80%, y:38%) */}
        <rect x="625" y="135" width="38" height="58" rx="10" fill="#475569" stroke="#F59E0B" strokeWidth="3" />
        <circle cx="644" cy="118" r="16" fill="#64748B" stroke="#F59E0B" strokeWidth="3" />
        <line x1="675" y1="85" x2="675" y2="210" stroke="#CBD5E1" strokeWidth="5" />
        <polygon points="675,70 668,90 682,90" fill="#E2E8F0" />
      </svg>
    );
  }

  if (episodeId === 'arca-noe') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
        <defs>
          <linearGradient id="skyNoe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#skyNoe)" />
        {/* Pista visual 4: Arcoíris (x:50%, y:18%) */}
        <path d="M220 240 A180 160 0 0 1 580 240" stroke="#EF4444" strokeWidth="10" fill="none" />
        <path d="M230 240 A170 150 0 0 1 570 240" stroke="#F59E0B" strokeWidth="10" fill="none" />
        <path d="M240 240 A160 140 0 0 1 560 240" stroke="#FDE047" strokeWidth="10" fill="none" />
        <path d="M250 240 A150 130 0 0 1 550 240" stroke="#22C55E" strokeWidth="10" fill="none" />
        <path d="M260 240 A140 120 0 0 1 540 240" stroke="#3B82F6" strokeWidth="10" fill="none" />
        {/* Agua / Mar */}
        <rect x="0" y="310" width="800" height="140" fill="#0369A1" />
        <path d="M0 320 Q100 300 200 320 T400 320 T600 320 T800 320 L800 450 L0 450 Z" fill="#0284C7" />
        {/* El Arca de Madera */}
        <path d="M160 230 L620 230 L560 330 L220 330 Z" fill="#92400E" stroke="#451A03" strokeWidth="4" />
        <rect x="240" y="195" width="300" height="35" rx="6" fill="#B45309" stroke="#451A03" strokeWidth="3" />
        {/* Pista visual 1: Tablones y planos de madera de gofer (x:22%, y:62%) */}
        <rect x="145" y="265" width="60" height="38" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
        <line x1="155" y1="278" x2="195" y2="278" stroke="#92400E" strokeWidth="2" />
        <line x1="155" y1="288" x2="185" y2="288" stroke="#92400E" strokeWidth="2" />
        {/* Pista visual 2: Parejas de animales asomándose (x:48%, y:54%) */}
        <circle cx="370" cy="245" r="14" fill="#F59E0B" />
        <circle cx="402" cy="245" r="14" fill="#D97706" />
        {/* Pista visual 3: Paloma con rama de olivo (x:72%, y:34%) */}
        <ellipse cx="576" cy="150" rx="18" ry="11" fill="#FFFFFF" />
        <path d="M562 146 Q545 130 568 140" fill="#F1F5F9" />
        <path d="M590 155 L608 162" stroke="#16A34A" strokeWidth="3" />
        <circle cx="604" cy="159" r="4" fill="#22C55E" />
      </svg>
    );
  }

  // Escena 3: Daniel en el Foso de los Leones
  return (
    <svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
      <defs>
        <linearGradient id="nightBabylon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#nightBabylon)" />
      {/* Estrellas y Luna */}
      <circle cx="680" cy="70" r="28" fill="#FEF08A" opacity="0.9" />
      <circle cx="120" cy="60" r="3" fill="#FFFFFF" />
      <circle cx="320" cy="50" r="2.5" fill="#FFFFFF" />
      <circle cx="510" cy="80" r="3" fill="#FFFFFF" />
      {/* Muros de piedra del foso */}
      <rect x="60" y="90" width="680" height="360" rx="20" fill="#1E293B" stroke="#475569" strokeWidth="6" />
      {/* Pista visual 1: Ventana abierta hacia Jerusalén (x:24%, y:30%) */}
      <path d="M160 175 L160 120 A32 32 0 0 1 224 120 L224 175 Z" fill="#38BDF8" stroke="#F59E0B" strokeWidth="4" />
      {/* Pista visual 2: Edicto real sellado (x:78%, y:26%) */}
      <rect x="595" y="95" width="52" height="62" rx="4" fill="#FEF3C7" />
      <circle cx="635" cy="145" r="10" fill="#DC2626" />
      {/* Pista visual 4: Haz de luz y destello del Ángel protector (x:42%, y:48%) */}
      <polygon points="340,90 260,360 420,360" fill="#FDE047" opacity="0.22" />
      <path d="M336 195 L342 212 L360 218 L342 224 L336 242 L330 224 L312 218 L330 212 Z" fill="#FEF08A" />
      {/* Pista visual 3: Leones tranquilos (x:56%, y:72%) */}
      <circle cx="445" cy="325" r="34" fill="#B45309" />
      <circle cx="445" cy="325" r="22" fill="#F59E0B" />
      <circle cx="437" cy="320" r="3" fill="#1E293B" />
      <circle cx="453" cy="320" r="3" fill="#1E293B" />
      <path d="M439 332 Q445 337 451 332" stroke="#451A03" strokeWidth="2.5" fill="none" />
    </svg>
  );
};

// ============================================================================
// 5. COMPONENTE PRINCIPAL DE LA APLICACIÓN
// ============================================================================
export default function App() {
  // Estado global persistente
  const [selectedAge, setSelectedAge] = useState('7-9');
  const [completedEpisodes, setCompletedEpisodes] = useState(() => {
    try {
      const saved = localStorage.getItem('lupi_completed_episodes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Navegación principal: 'map' | 'episode' | 'passport'
  const [view, setView] = useState('map');
  const [activeEpisodeId, setActiveEpisodeId] = useState('david-goliat');
  const [currentStep, setCurrentStep] = useState(1); // 1 a 5

  // Estado por episodio en curso
  const [foundClues, setFoundClues] = useState([]);
  const [selectedClue, setSelectedClue] = useState(null);
  const [lupiPos, setLupiPos] = useState({ x: 50, y: 50 });
  const [bibleTab, setBibleTab] = useState('passage'); // 'passage' | 'context'
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [challengeDone, setChallengeDone] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [toast, setToast] = useState(null);

  const sceneRef = useRef(null);

  const activeEpisode = EPISODES_DATA.find((ep) => ep.id === activeEpisodeId) || EPISODES_DATA[0];
  const ageMeta = AGE_GROUPS.find((a) => a.id === selectedAge) || AGE_GROUPS[1];

  useEffect(() => {
    try {
      localStorage.setItem('lupi_completed_episodes', JSON.stringify(completedEpisodes));
    } catch {
      // Ignorar errores de almacenamiento privado
    }
  }, [completedEpisodes]);

  const showToastMessage = (text, icon = '🔍') => {
    setToast({ text, icon });
    setTimeout(() => setToast(null), 3400);
  };

  // Iniciar un episodio desde el Mapa de Aventuras
  const handleStartEpisode = (episodeId) => {
    setActiveEpisodeId(episodeId);
    setCurrentStep(1);
    setFoundClues([]);
    setSelectedClue(null);
    setBibleTab('passage');
    setQuizAnswers({});
    setQuizSubmitted(false);
    setChallengeDone(completedEpisodes.includes(episodeId));
    setView('episode');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Movimiento de Lupi en la escena interactiva
  const handleSceneMove = (e) => {
    if (!sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = Math.max(6, Math.min(94, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(8, Math.min(92, ((clientY - rect.top) / rect.height) * 100));
    setLupiPos({ x, y });
  };

  // Descubrir una pista con Lupi
  const handleDiscoverClue = (clue) => {
    setLupiPos({ x: clue.x, y: clue.y });
    setSelectedClue(clue);
    if (!foundClues.includes(clue.id)) {
      const updated = [...foundClues, clue.id];
      setFoundClues(updated);
      if (updated.length === activeEpisode.clues.length) {
        showToastMessage('¡Increíble! Encontraste todas las pistas con Lupi.', '🎉');
      } else {
        showToastMessage(`¡Pista encontrada: ${clue.label}!`, '🔍');
      }
    }
  };

  // Completar el reto y desbloquear insignia
  const handleCompleteEpisode = () => {
    setChallengeDone(true);
    if (!completedEpisodes.includes(activeEpisode.id)) {
      setCompletedEpisodes([...completedEpisodes, activeEpisode.id]);
      showToastMessage(`¡Insignia "${activeEpisode.badge.name}" desbloqueada!`, '🏅');
    }
  };

  const currentQuizList = activeEpisode.quiz[selectedAge] || activeEpisode.quiz['7-9'];
  const quizScore = currentQuizList.reduce(
    (acc, item, idx) => (quizAnswers[idx] === item.answer ? acc + 1 : acc),
    0
  );

  // ==========================================================================
  // RENDERIZADO DE BARRA SUPERIOR GLOBAL
  // ==========================================================================
  return (
    <div className="min-h-screen bg-[#F5F7F2] text-slate-800 flex flex-col font-sans">
      {/* HEADER GLOBAL */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-emerald-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Marca */}
          <button
            onClick={() => setView('map')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-11 h-11 rounded-2xl bg-amber-100 border-2 border-amber-300 p-1 shadow-sm group-hover:scale-105 transition-transform">
              <CharacterAvatar character="lupi" className="w-full h-full" />
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg text-emerald-900 leading-tight">
                Aventura con Lupi
              </h1>
              <p className="text-xs text-emerald-700 font-medium">
                y los Exploradores • {ageMeta.title}
              </p>
            </div>
          </button>

          {/* Selector de Edad Global + Botones Rápidos */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-300 px-3 py-1.5 rounded-2xl">
              <span className="text-xs font-bold text-amber-800 hidden sm:inline">Nivel:</span>
              <select
                value={selectedAge}
                onChange={(e) => {
                  setSelectedAge(e.target.value);
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                aria-label="Seleccionar rango de edad"
                className="bg-transparent text-xs sm:text-sm font-bold text-amber-950 focus:outline-none cursor-pointer"
              >
                {AGE_GROUPS.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.label} ({group.title})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setView('passport')}
              className={`px-3 py-2 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 border ${
                view === 'passport'
                  ? 'bg-amber-500 text-white border-amber-600 shadow'
                  : 'bg-white hover:bg-amber-50 text-amber-900 border-amber-200'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span className="hidden md:inline">Pasaporte</span>
              <span className="bg-amber-200/80 text-amber-950 px-1.5 py-0.5 rounded-full text-xs">
                {completedEpisodes.length}/{EPISODES_DATA.length}
              </span>
            </button>

            <button
              onClick={() => setShowTeamModal(true)}
              className="px-3 py-2 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs sm:text-sm font-bold transition flex items-center gap-1.5"
            >
              <Users className="w-4 h-4" />
              <span className="hidden md:inline">Equipo</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          CONTENIDO PRINCIPAL SEGÚN VISTA ACTIVA
          ==================================================================== */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 py-6 sm:py-8">
        {/* ------------------------------------------------------------------
            VISTA 1: MAPA DE AVENTURAS (CATÁLOGO DE EPISODIOS)
            ------------------------------------------------------------------ */}
        {view === 'map' && (
          <div className="space-y-8">
            {/* Hero Banner */}
            <div className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 rounded-3xl p-6 sm:p-9 text-white shadow-xl relative overflow-hidden">
              <div className="grid md:grid-cols-12 gap-6 items-center relative z-10">
                <div className="md:col-span-7 space-y-3">
                  <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold text-amber-300">
                    <Compass className="w-4 h-4" /> Mapa de Expediciones Bíblicas
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                    ¡Explora la Biblia junto a Lupi y su pandilla!
                  </h2>
                  <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                    Elige tu edad en la barra superior y acompaña al <strong>Capibara</strong>, el{' '}
                    <strong>Búho</strong>, el <strong>Colibrí</strong>, el{' '}
                    <strong>Ajolote Rosa</strong> y la <strong>Nutria</strong> en aventuras interactivas.
                  </p>
                </div>

                {/* Avatares del equipo */}
                <div className="md:col-span-5 grid grid-cols-3 gap-2.5 bg-white/10 backdrop-blur-sm p-4 rounded-3xl border border-white/20">
                  {TEAM_ROSTER.map((member) => (
                    <div key={member.id} className="flex flex-col items-center text-center">
                      <CharacterAvatar
                        character={member.id}
                        className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow"
                      />
                      <span className="text-[11px] font-bold mt-1 text-white/95">
                        {member.name.split(' ')[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Selector visual rápido de edad */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-emerald-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  1. Selecciona el nivel de edad del explorador:
                </h3>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  Contenido adaptado automáticamente
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {AGE_GROUPS.map((group) => {
                  const active = selectedAge === group.id;
                  return (
                    <button
                      key={group.id}
                      onClick={() => setSelectedAge(group.id)}
                      className={`p-3 rounded-2xl border-2 text-left transition-all ${
                        active
                          ? 'border-amber-500 bg-amber-50 shadow-sm scale-[1.02]'
                          : 'border-slate-200 hover:border-emerald-300 bg-white'
                      }`}
                    >
                      <div className="text-xs font-bold text-amber-700">{group.badge}</div>
                      <div className="font-extrabold text-base text-slate-900 mt-0.5">
                        {group.label}
                      </div>
                      <div className="text-xs text-slate-500">{group.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Catálogo de 3 Episodios */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                  2. Elige tu Misión de Hoy
                </h3>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {EPISODES_DATA.map((ep) => {
                  const isDone = completedEpisodes.includes(ep.id);
                  return (
                    <div
                      key={ep.id}
                      className="bg-white rounded-3xl overflow-hidden shadow-md border-2 border-emerald-100 hover:border-emerald-400 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        {/* Miniatura ilustrada */}
                        <div className="relative h-44 overflow-hidden bg-slate-100">
                          <EpisodeSceneIllustration episodeId={ep.id} />
                          <div className="absolute top-3 left-3 bg-slate-900/75 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                            Episodio {ep.number}
                          </div>
                          {isDone && (
                            <div className="absolute top-3 right-3 bg-amber-400 text-amber-950 text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1 shadow">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Completado
                            </div>
                          )}
                        </div>

                        {/* Detalles */}
                        <div className="p-5 space-y-2">
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                            {ep.scripture}
                          </span>
                          <h4 className="text-xl font-extrabold text-slate-900">{ep.title}</h4>
                          <p className="text-sm text-slate-600">{ep.subtitle}</p>
                        </div>
                      </div>

                      <div className="p-5 pt-0">
                        <button
                          onClick={() => handleStartEpisode(ep.id)}
                          className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow transition flex items-center justify-center gap-2 group-hover:translate-y-[-1px]"
                        >
                          <Search className="w-4 h-4" />
                          <span>{isDone ? 'Volver a Explorar' : 'Comenzar Aventura'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            VISTA 2: PASAPORTE DE INSIGNIAS
            ------------------------------------------------------------------ */}
        {view === 'passport' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-amber-200 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-4">
                <CharacterAvatar character="nutria" className="w-16 h-16" />
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Pasaporte de Explorador
                  </h2>
                  <p className="text-sm text-slate-600">
                    ¡La Nutria guarda todas las insignias que has ganado en tus misiones!
                  </p>
                </div>
              </div>
              <button
                onClick={() => setView('map')}
                className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Volver al Mapa
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              {EPISODES_DATA.map((ep) => {
                const unlocked = completedEpisodes.includes(ep.id);
                return (
                  <div
                    key={ep.badge.id}
                    className={`rounded-3xl p-6 border-2 text-center transition-all ${
                      unlocked
                        ? 'bg-gradient-to-b from-amber-50 to-white border-amber-400 shadow-md'
                        : 'bg-slate-50 border-dashed border-slate-300 opacity-70'
                    }`}
                  >
                    <div
                      className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center shadow-inner mb-4 ${
                        unlocked
                          ? `bg-gradient-to-br ${ep.badge.color} text-white`
                          : 'bg-slate-200 text-slate-400'
                      }`}
                    >
                      <Award className="w-10 h-10" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Episodio {ep.number}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 mt-1">
                      {ep.badge.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2">{ep.badge.description}</p>
                    <div className="mt-4">
                      {unlocked ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Desbloqueada
                        </span>
                      ) : (
                        <button
                          onClick={() => handleStartEpisode(ep.id)}
                          className="text-xs font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-full transition"
                        >
                          Ir a desbloquear →
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            VISTA 3: FLUJO INTERACTIVO DE 5 PASOS POR EPISODIO
            ------------------------------------------------------------------ */}
        {view === 'episode' && (
          <div className="space-y-6">
            {/* Barra superior de progreso del episodio */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-emerald-100 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setView('map')}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                    title="Volver al mapa"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div>
                    <span className="text-xs font-bold text-emerald-700">
                      Episodio {activeEpisode.number} • {activeEpisode.scripture}
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      {activeEpisode.title}: {activeEpisode.subtitle}
                    </h2>
                  </div>
                </div>

                <span className="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                  Paso {currentStep} de 5
                </span>
              </div>

              {/* 5 Botones de etapa */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {[
                  { num: 1, label: 'Explora', icon: Search },
                  { num: 2, label: 'Biblia', icon: BookOpen },
                  { num: 3, label: 'Reflexión', icon: Heart },
                  { num: 4, label: 'Trivia', icon: HelpCircle },
                  { num: 5, label: 'Reto', icon: Award }
                ].map((step) => {
                  const Icon = step.icon;
                  const active = currentStep === step.num;
                  const passed = currentStep > step.num;
                  return (
                    <button
                      key={step.num}
                      onClick={() => setCurrentStep(step.num)}
                      className={`py-2 px-1 sm:px-3 rounded-2xl flex flex-col sm:flex-row items-center justify-center gap-1 text-xs font-bold transition ${
                        active
                          ? 'bg-emerald-600 text-white shadow'
                          : passed
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{step.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CONTENIDO DE CADA PASO */}
            <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border-2 border-emerald-100">
              {/* ============================================================
                  PASO 1: EXPLORA CON LUPI (MINIJUEGO DE BÚSQUEDA)
                  ============================================================ */}
              {currentStep === 1 && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <CharacterAvatar character="lupi" className="w-14 h-14 shrink-0" />
                      <div>
                        <h3 className="text-xl font-extrabold text-slate-900">
                          Paso 1: Explora la escena con Lupi
                        </h3>
                        <p className="text-sm text-slate-600">
                          Mueve o toca los <strong>4 puntos brillantes</strong> en el paisaje para descubrir pistas ocultas.
                        </p>
                      </div>
                    </div>
                    <div className="bg-amber-50 border border-amber-300 px-4 py-2 rounded-2xl text-sm font-extrabold text-amber-900 shrink-0">
                      Pistas: {foundClues.length} / {activeEpisode.clues.length}
                    </div>
                  </div>

                  {/* Escena Interactiva */}
                  <div
                    ref={sceneRef}
                    onMouseMove={handleSceneMove}
                    onTouchMove={handleSceneMove}
                    className="relative w-full aspect-[16/9] max-h-[420px] rounded-3xl overflow-hidden border-4 border-emerald-200 shadow-inner cursor-crosshair"
                  >
                    <EpisodeSceneIllustration episodeId={activeEpisode.id} />

                    {/* Marcadores de las 4 pistas */}
                    {activeEpisode.clues.map((clue) => {
                      const isFound = foundClues.includes(clue.id);
                      return (
                        <button
                          key={clue.id}
                          onClick={() => handleDiscoverClue(clue)}
                          style={{ left: `${clue.x}%`, top: `${clue.y}%` }}
                          aria-label={`Descubrir ${clue.label}`}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center transition-transform hover:scale-110 focus:outline-none ${
                            isFound
                              ? 'bg-emerald-500 text-white border-2 border-white shadow-lg'
                              : 'bg-amber-400/90 text-amber-950 border-2 border-white animate-pulse shadow-md'
                          }`}
                        >
                          {isFound ? (
                            <CheckCircle2 className="w-6 h-6" />
                          ) : (
                            <Search className="w-5 h-5" />
                          )}
                        </button>
                      );
                    })}

                    {/* Lupi siguiendo el puntero/toque */}
                    <div
                      style={{ left: `${lupiPos.x}%`, top: `${lupiPos.y}%` }}
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-16 h-16 transition-all duration-75 drop-shadow-xl hidden sm:block"
                    >
                      <CharacterAvatar character="lupi" className="w-full h-full" />
                    </div>
                  </div>

                  {/* Tarjeta del personaje revelando el dato curioso */}
                  {selectedClue ? (
                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-5 flex flex-col sm:flex-row items-center gap-4">
                      <CharacterAvatar
                        character={selectedClue.character}
                        className="w-20 h-20 shrink-0"
                      />
                      <div className="space-y-1 text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                          ¡Pista Descubierta! • {selectedClue.label}
                        </span>
                        <p className="text-base font-medium text-slate-800 leading-relaxed">
                          {selectedClue.facts[selectedAge]}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center text-sm text-amber-900 font-medium">
                      💡 Toca cualquier lupa amarilla en la imagen para que el equipo te cuente un secreto de la historia.
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================
                  PASO 2: ABRE LA BIBLIA (GUÍA DEL BÚHO SABIO)
                  ============================================================ */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <CharacterAvatar character="buho" className="w-16 h-16 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full">
                        Guía del Búho Sabio • {activeEpisode.scripture}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                        Paso 2: Abre la Biblia
                      </h3>
                    </div>
                  </div>

                  {/* Pestañas de Lectura y Contexto */}
                  <div className="flex gap-2 border-b border-slate-200 pb-3">
                    <button
                      onClick={() => setBibleTab('passage')}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                        bibleTab === 'passage'
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      📖 Historia Bíblica ({ageMeta.label})
                    </button>
                    <button
                      onClick={() => setBibleTab('context')}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                        bibleTab === 'context'
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      🏛️ Dato Histórico y Geográfico
                    </button>
                  </div>

                  {bibleTab === 'passage' ? (
                    <div className="space-y-4">
                      <blockquote className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-2xl text-amber-950 font-semibold italic text-base sm:text-lg">
                        {activeEpisode.bibleStep[selectedAge].passage}
                      </blockquote>
                      <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                        {activeEpisode.bibleStep[selectedAge].story}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 space-y-2">
                      <h4 className="font-bold text-sky-900 flex items-center gap-2">
                        <Compass className="w-5 h-5" /> Nota del Búho Explorador:
                      </h4>
                      <p className="text-slate-700 text-base leading-relaxed">
                        {activeEpisode.bibleStep[selectedAge].context}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================
                  PASO 3: ¿QUÉ APRENDEMOS? (GUÍA DEL CAPIBARA LÍDER)
                  ============================================================ */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <CharacterAvatar character="capibara" className="w-16 h-16 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        Guía del Capibara Líder
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                        Paso 3: ¿Qué aprendemos hoy?
                      </h3>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-3xl p-6 sm:p-8 space-y-4">
                    <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full text-xs font-bold text-emerald-800 shadow-sm">
                      <Star className="w-4 h-4 text-amber-500" /> Aplicación para {ageMeta.label}
                    </div>
                    <p className="text-slate-800 text-lg sm:text-xl font-medium leading-relaxed">
                      {activeEpisode.reflection[selectedAge]}
                    </p>
                  </div>
                </div>
              )}

              {/* ============================================================
                  PASO 4: COMPRUEBA LO APRENDIDO (GUÍA DEL COLIBRÍ CURIOSO)
                  ============================================================ */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-4">
                      <CharacterAvatar character="colibri" className="w-16 h-16 shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                          Guía del Colibrí Curioso
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                          Paso 4: Comprueba lo aprendido
                        </h3>
                      </div>
                    </div>

                    {quizSubmitted && (
                      <div className="bg-amber-100 text-amber-950 px-4 py-2 rounded-2xl font-extrabold text-sm">
                        Resultado: {quizScore} / {currentQuizList.length} aciertos
                      </div>
                    )}
                  </div>

                  <div className="space-y-5">
                    {currentQuizList.map((item, qIdx) => (
                      <div
                        key={qIdx}
                        className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                      >
                        <p className="font-bold text-slate-900">
                          {qIdx + 1}. {item.q}
                        </p>
                        <div className="grid sm:grid-cols-3 gap-2.5">
                          {item.options.map((opt, oIdx) => {
                            const picked = quizAnswers[qIdx] === oIdx;
                            const isCorrect = item.answer === oIdx;
                            let btnStyle =
                              'bg-white border-slate-200 hover:border-emerald-400 text-slate-700';

                            if (quizSubmitted) {
                              if (isCorrect) {
                                btnStyle =
                                  'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
                              } else if (picked && !isCorrect) {
                                btnStyle = 'bg-rose-100 border-rose-400 text-rose-900';
                              }
                            } else if (picked) {
                              btnStyle =
                                'bg-amber-100 border-amber-500 text-amber-950 font-bold';
                            }

                            return (
                              <button
                                key={oIdx}
                                onClick={() => {
                                  if (!quizSubmitted) {
                                    setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx });
                                  }
                                }}
                                className={`p-3 rounded-xl border-2 text-left text-sm transition ${btnStyle}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {!quizSubmitted ? (
                      <button
                        disabled={Object.keys(quizAnswers).length < currentQuizList.length}
                        onClick={() => {
                          setQuizSubmitted(true);
                          showToastMessage(
                            `¡Trivia completada! Obtuviste ${quizScore} de ${currentQuizList.length}.`,
                            '🐦'
                          );
                        }}
                        className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-sm shadow transition"
                      >
                        Revisar Respuestas
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setQuizAnswers({});
                          setQuizSubmitted(false);
                        }}
                        className="px-5 py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm flex items-center gap-2"
                      >
                        <RotateCcw className="w-4 h-4" /> Intentar de nuevo
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* ============================================================
                  PASO 5: APLICACIÓN Y PASAPORTE (AJOLOTE Y NUTRIA)
                  ============================================================ */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <CharacterAvatar character="ajolote" className="w-16 h-16 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-pink-700 bg-pink-100 px-2.5 py-0.5 rounded-full">
                        Guía del Ajolote Rosa y la Nutria
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                        Paso 5: Tu Reto de la Semana
                      </h3>
                    </div>
                  </div>

                  <div className="bg-pink-50 border-2 border-pink-200 rounded-3xl p-6 space-y-4">
                    <h4 className="font-extrabold text-pink-950 text-base">
                      🎯 Misión práctica ({ageMeta.label}):
                    </h4>
                    <p className="text-slate-800 text-base sm:text-lg leading-relaxed">
                      {activeEpisode.challenge[selectedAge]}
                    </p>

                    {!challengeDone ? (
                      <button
                        onClick={handleCompleteEpisode}
                        className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm sm:text-base shadow-lg transition flex items-center gap-2"
                      >
                        <Award className="w-5 h-5" />
                        <span>¡Acepto el reto y reclamo mi insignia!</span>
                      </button>
                    ) : (
                      <div className="bg-white rounded-2xl p-5 border-2 border-amber-400 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                        <div className="flex items-center gap-4">
                          <CharacterAvatar character="nutria" className="w-16 h-16 shrink-0" />
                          <div>
                            <span className="text-xs font-bold text-amber-700 uppercase">
                              ¡Insignia Desbloqueada!
                            </span>
                            <h5 className="text-lg font-extrabold text-slate-900">
                              🏅 {activeEpisode.badge.name}
                            </h5>
                            <p className="text-xs text-slate-600">
                              {activeEpisode.badge.description}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => setView('passport')}
                          className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold shrink-0"
                        >
                          Ver Pasaporte →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Navegación Inferior entre los 5 Pasos */}
            <div className="flex items-center justify-between gap-4">
              <button
                disabled={currentStep === 1}
                onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
                className="px-5 py-3 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 font-bold border-2 border-slate-200 disabled:opacity-40 flex items-center gap-2 transition"
              >
                <ArrowLeft className="w-4 h-4" /> Anterior
              </button>

              {currentStep < 5 ? (
                <button
                  onClick={() => setCurrentStep((s) => Math.min(5, s + 1))}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow flex items-center gap-2 transition"
                >
                  <span>Siguiente Paso</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setView('map')}
                  className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow flex items-center gap-2 transition"
                >
                  <Compass className="w-4 h-4" />
                  <span>Volver al Mapa</span>
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
          MODAL DEL EQUIPO DE EXPLORADORES
          ==================================================================== */}
      {showTeamModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border-2 border-emerald-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-2xl font-extrabold text-emerald-900">
                  🐾 La Patrulla de Exploradores
                </h3>
                <p className="text-sm text-slate-600">
                  Conoce a los amigos que te acompañan en cada episodio.
                </p>
              </div>
              <button
                onClick={() => setShowTeamModal(false)}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 font-bold text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {TEAM_ROSTER.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200"
                >
                  <CharacterAvatar character={member.id} className="w-16 h-16 shrink-0" />
                  <div>
                    <h4 className="font-extrabold text-slate-900">{member.name}</h4>
                    <span className="text-xs font-bold text-emerald-700">{member.role}</span>
                    <p className="text-xs text-slate-600 mt-1">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center pt-2">
              <button
                onClick={() => setShowTeamModal(false)}
                className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
              >
                ¡Listo para explorar!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST FLOTANTE */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-3">
          <span className="text-xl">{toast.icon}</span>
          <p className="text-sm font-medium">{toast.text}</p>
        </div>
      )}
    </div>
  );
}