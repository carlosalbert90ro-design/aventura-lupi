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
  Heart,
  Download,
  Lock,
  AlertCircle,
  Calendar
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
          <rect x="18" y="54" width="64" height="26" rx="12" fill="#15803D" />
          <ellipse cx="30" cy="35" rx="6" ry="8" fill="#78350F" />
          <ellipse cx="70" cy="35" rx="6" ry="8" fill="#78350F" />
          <rect x="24" y="32" width="52" height="44" rx="20" fill="#B45309" />
          <rect x="33" y="48" width="34" height="24" rx="12" fill="#92400E" />
          <ellipse cx="36" cy="44" rx="3.2" ry="2.4" fill="#1E293B" />
          <ellipse cx="64" cy="44" rx="3.2" ry="2.4" fill="#1E293B" />
          <circle cx="45" cy="54" r="2.2" fill="#451A03" />
          <circle cx="55" cy="54" r="2.2" fill="#451A03" />
          <path d="M50 56 L50 62 M45 63 Q50 66 55 63" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />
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
          <path d="M27 38 Q12 30 16 42 Q22 45 27 44" fill="#EC4899" />
          <path d="M25 48 Q10 47 14 56 Q20 57 26 54" fill="#EC4899" />
          <path d="M27 58 Q14 63 19 69 Q24 68 29 63" fill="#EC4899" />
          <path d="M73 38 Q88 30 84 42 Q78 45 73 44" fill="#EC4899" />
          <path d="M75 48 Q90 47 86 56 Q80 57 74 54" fill="#EC4899" />
          <path d="M73 58 Q86 63 81 69 Q76 68 71 63" fill="#EC4899" />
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
          <line x1="25" y1="56" x2="36" y2="57" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="25" y1="61" x2="36" y2="60" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="75" y1="56" x2="64" y2="57" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="75" y1="61" x2="64" y2="60" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
};

// ============================================================================
// 2B. RETRATOS SVG COLECCIONABLES DE LOS 8 PROTAGONISTAS BÍBLICOS
// ============================================================================
const BiblicalHeroPortrait = ({ heroId, className = 'w-28 h-28' }) => {
  switch (heroId) {
    case 'david':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="56" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="4" />
          {/* Túnica de pastor */}
          <path d="M28 112 Q32 76 60 76 Q88 76 92 112 Z" fill="#16A34A" />
          <path d="M45 76 L75 112" stroke="#92400E" strokeWidth="7" />
          {/* Cabeza y cabello castaño rizado */}
          <circle cx="60" cy="54" r="24" fill="#FDBA74" />
          <path d="M34 52 Q34 26 60 26 Q86 26 86 52 Q80 38 60 38 Q40 38 34 52 Z" fill="#78350F" />
          {/* Cinta en la frente */}
          <rect x="36" y="42" width="48" height="5" rx="2" fill="#DC2626" />
          {/* Ojos y sonrisa */}
          <circle cx="51" cy="55" r="3" fill="#1E293B" />
          <circle cx="69" cy="55" r="3" fill="#1E293B" />
          <path d="M53 65 Q60 71 67 65" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          {/* Honda en mano */}
          <path d="M88 72 Q98 88 106 72" stroke="#78350F" strokeWidth="3.5" fill="none" />
          <circle cx="97" cy="80" r="4" fill="#94A3B8" />
        </svg>
      );
    case 'noe':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="56" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
          {/* Arcoíris sutil de fondo */}
          <path d="M20 75 A40 40 0 0 1 100 75" stroke="#F59E0B" strokeWidth="4" fill="none" opacity="0.5" />
          <path d="M25 75 A35 35 0 0 1 95 75" stroke="#22C55E" strokeWidth="4" fill="none" opacity="0.5" />
          {/* Túnica */}
          <path d="M26 112 Q32 76 60 76 Q88 76 94 112 Z" fill="#0369A1" />
          {/* Cabeza y barba blanca */}
          <circle cx="60" cy="52" r="23" fill="#FED7AA" />
          <path d="M37 54 Q38 86 60 88 Q82 86 83 54 Q72 64 60 64 Q48 64 37 54 Z" fill="#F1F5F9" />
          <path d="M36 46 Q38 25 60 25 Q82 25 84 46 Z" fill="#E2E8F0" />
          <circle cx="51" cy="50" r="3" fill="#1E293B" />
          <circle cx="69" cy="50" r="3" fill="#1E293B" />
          <path d="M54 59 Q60 63 66 59" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'daniel':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="56" fill="#EEF2FF" stroke="#6366F1" strokeWidth="4" />
          {/* Túnica real de Babilonia */}
          <path d="M26 112 Q32 76 60 76 Q88 76 94 112 Z" fill="#4338CA" />
          <path d="M48 76 L60 96 L72 76" fill="#FBBF24" />
          {/* Cabeza */}
          <circle cx="60" cy="53" r="23" fill="#FDBA74" />
          <path d="M36 49 Q38 26 60 26 Q82 26 84 49 Q75 37 60 37 Q45 37 36 49 Z" fill="#1E293B" />
          <circle cx="51" cy="53" r="3" fill="#1E293B" />
          <circle cx="69" cy="53" r="3" fill="#1E293B" />
          <path d="M53 63 Q60 68 67 63" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* León amigable al lado */}
          <circle cx="92" cy="88" r="15" fill="#B45309" />
          <circle cx="92" cy="88" r="10" fill="#F59E0B" />
          <circle cx="89" cy="86" r="1.5" fill="#1E293B" />
          <circle cx="95" cy="86" r="1.5" fill="#1E293B" />
        </svg>
      );
    case 'jonas':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="56" fill="#ECFEFF" stroke="#06B6D4" strokeWidth="4" />
          {/* Túnica */}
          <path d="M26 112 Q32 76 60 76 Q88 76 94 112 Z" fill="#0E7490" />
          {/* Cabeza y barba corta */}
          <circle cx="60" cy="53" r="23" fill="#FDBA74" />
          <path d="M37 56 Q40 80 60 80 Q80 80 83 56 Q72 64 60 64 Q48 64 37 56 Z" fill="#475569" />
          <path d="M36 47 Q38 25 60 25 Q82 25 84 47 Z" fill="#334155" />
          <circle cx="51" cy="51" r="3" fill="#1E293B" />
          <circle cx="69" cy="51" r="3" fill="#1E293B" />
          <path d="M54 60 Q60 64 66 60" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Hoja de calabacera */}
          <ellipse cx="94" cy="40" rx="12" ry="7" fill="#22C55E" transform="rotate(-20 94 40)" />
        </svg>
      );
    case 'samaritano':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="56" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="4" />
          {/* Túnica cálida */}
          <path d="M26 112 Q32 76 60 76 Q88 76 94 112 Z" fill="#E11D48" />
          {/* Turbante/pañuelo */}
          <circle cx="60" cy="53" r="23" fill="#FDBA74" />
          <path d="M35 45 Q60 22 85 45 L82 32 Q60 18 38 32 Z" fill="#FBBF24" />
          <circle cx="51" cy="54" r="3" fill="#1E293B" />
          <circle cx="69" cy="54" r="3" fill="#1E293B" />
          <path d="M52 63 Q60 70 68 63" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          {/* Vasija de aceite */}
          <ellipse cx="92" cy="86" rx="10" ry="13" fill="#D97706" />
          <rect x="88" y="70" width="8" height="5" fill="#B45309" />
        </svg>
      );
    case 'jesus':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="56" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="4" />
          {/* Resplandor suave */}
          <circle cx="60" cy="52" r="34" fill="#FEF08A" opacity="0.6" />
          {/* Túnica blanca y manto azul */}
          <path d="M26 112 Q32 76 60 76 Q88 76 94 112 Z" fill="#FFFFFF" />
          <path d="M34 78 L54 112 L28 112 Z" fill="#2563EB" />
          {/* Cabeza y cabello largo */}
          <path d="M35 48 Q35 25 60 25 Q85 25 85 48 L87 74 L33 74 Z" fill="#78350F" />
          <circle cx="60" cy="53" r="22" fill="#FED7AA" />
          <path d="M40 56 Q44 76 60 76 Q76 76 80 56 Q70 62 60 62 Q50 62 40 56 Z" fill="#78350F" />
          <circle cx="51" cy="51" r="3" fill="#1E293B" />
          <circle cx="69" cy="51" r="3" fill="#1E293B" />
          <path d="M53 60 Q60 65 67 60" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'jose':
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="56" fill="#FEF3C7" stroke="#D97706" strokeWidth="4" />
          {/* Túnica bordada clásica en tonos terracota, dorado y azul profundo */}
          <path d="M26 112 Q32 76 60 76 Q88 76 94 112 Z" fill="#9A3412" />
          <path d="M44 76 L60 112 L76 76 Z" fill="#1E3A8A" />
          <path d="M53 76 L60 112 L67 76 Z" fill="#F59E0B" />
          <line x1="36" y1="92" x2="84" y2="92" stroke="#FDE68A" strokeWidth="3" strokeDasharray="5 3" />
          {/* Cabeza */}
          <circle cx="60" cy="53" r="23" fill="#FDBA74" />
          <path d="M36 49 Q38 26 60 26 Q82 26 84 49 Q75 37 60 37 Q45 37 36 49 Z" fill="#451A03" />
          <circle cx="51" cy="53" r="3" fill="#1E293B" />
          <circle cx="69" cy="53" r="3" fill="#1E293B" />
          <path d="M53 63 Q60 69 67 63" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'nino-panes':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="56" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
          {/* Túnica */}
          <path d="M28 112 Q34 78 60 78 Q86 78 92 112 Z" fill="#059669" />
          {/* Cabeza infantil alegre */}
          <circle cx="60" cy="54" r="23" fill="#FDBA74" />
          <path d="M37 48 Q40 27 60 27 Q80 27 83 48 Q72 38 60 38 Q48 38 37 48 Z" fill="#78350F" />
          <circle cx="51" cy="54" r="3.2" fill="#1E293B" />
          <circle cx="69" cy="54" r="3.2" fill="#1E293B" />
          <path d="M52 63 Q60 70 68 63" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          {/* Canasta con pan y pez */}
          <path d="M78 86 L104 86 L100 102 L82 102 Z" fill="#B45309" />
          <ellipse cx="87" cy="84" rx="7" ry="4" fill="#F59E0B" />
          <ellipse cx="96" cy="84" rx="7" ry="4" fill="#38BDF8" />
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
  { id: 'nutria', name: 'Nutria Juguetona', role: 'Guardiana de Insignias', bio: 'Celebra cada logro y entrega tarjetas coleccionables.' }
];

// ============================================================================
// 3. CATÁLOGO COMPLETO DE 8 EPISODIOS (5 RANGOS DE EDAD + INSIGNIA + TARJETA)
// ============================================================================
const EPISODES_DATA = [
  {
    id: 'david-goliat',
    number: 1,
    title: 'David y Goliat',
    subtitle: 'Valentía en el Valle de Ela',
    scripture: '1 Samuel 16–17',
    badge: {
      id: 'badge-david',
      name: 'Explorador Valiente',
      code: 'CERT-LUPI-01',
      color: 'from-amber-400 to-orange-500',
      description: 'Certifica valentía y confianza en Dios frente a cualquier gigante.'
    },
    characterCard: {
      heroId: 'david',
      name: 'David de Belén',
      title: 'El Pastor Valiente',
      virtue: 'Valentía y Fe',
      verse: '“La batalla es del Señor.” (1 Sam. 17:47)',
      accent: 'from-amber-500 to-orange-600'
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
          '16-18': 'El rechazo de la armadura real simboliza autenticidad espiritual: Dios usa nuestra identidad y preparación previa.'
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
          '10-12': 'El Valle de Ela tenía un arroyo seco en verano lleno de guijarros ideales para hondas.',
          '13-15': 'David se preparó con diligencia (tomó cinco piedras), combinando fe activa con prudencia.',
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
          '13-15': 'Goliat confiaba en la intimidación visual; David confiaba en el nombre de Dios.',
          '16-18': 'El contraste entre el bronce filisteo y el nombre de Yahveh demuestra que el poder aparente es vulnerable.'
        }
      }
    ],
    bibleStep: {
      '4-6': {
        passage: '“Tú vienes contra mí con espada y lanza, pero yo vengo contra ti en el nombre del Señor.” (1 Samuel 17:45)',
        story: 'Un gigante llamado Goliat asustaba a todos. Pero el joven pastor David recordó que Dios siempre lo cuidaba, tomó su honda y venció al gigante sin miedo.',
        context: 'David era el hermano menor de ocho hijos y cuidaba ovejas en Belén.'
      },
      '7-9': {
        passage: '“El Señor, que me libró de las garras del león y del oso, también me librará de este filisteo.” (1 Samuel 17:37)',
        story: 'Durante 40 días, Goliat desafió al ejército de Israel. Cuando David llevó comida a sus hermanos, escuchó al gigante y decidió enfrentarlo confiando en Dios.',
        context: 'El Valle de Ela separaba las montañas de Judá de la llanura costera de los filisteos.'
      },
      '10-12': {
        passage: '“Sabrá toda esta multitud que el Señor no salva con espada ni con lanza; porque la batalla es del Señor.” (1 Samuel 17:47)',
        story: 'Mientras los soldados veían a un guerrero invencible, David vio a alguien que desafiaba al Dios vivo. Rechazó la armadura de Saúl y bajó al arroyo por cinco piedras lisas.',
        context: 'Los filisteos dominaban la metalurgia del hierro en Canaán.'
      },
      '13-15': {
        passage: '“La gente se fija en las apariencias, pero el Señor se fija en el corazón.” (1 Samuel 16:7)',
        story: 'Antes de vencer a Goliat en público, David ya había sido ungido en secreto por Samuel. Su valentía nació de su fidelidad en lo pequeño.',
        context: '1 Samuel 16 y 17 conectan la elección interior de David con su primera prueba pública de liderazgo.'
      },
      '16-18': {
        passage: '“Porque de Jehová es la batalla, y él os entregará en nuestras manos.” (1 Samuel 17:47)',
        story: 'El relato confronta el determinismo militar representado por Goliat con la teología de la alianza donde Dios vindica a quienes actúan conforme a su carácter.',
        context: 'En el Cercano Oriente Antiguo existía el "combate representativo", donde dos campeones decidían el destino de dos ejércitos.'
      }
    },
    reflection: {
      '4-6': 'A veces sentimos miedo a la oscuridad o a cosas nuevas. Recuerda que Dios es más grande que cualquier miedo y siempre camina contigo.',
      '7-9': 'Los "gigantes" hoy pueden ser un examen difícil, empezar en una escuela nueva o defender a un amigo. Dios te da valentía para enfrentarlos.',
      '10-12': 'No necesitas ser el más grande o fuerte para hacer lo correcto. Cuando confías en Dios y usas tus talentos, puedes superar grandes retos.',
      '13-15': 'La presión de grupo, las inseguridades o el temor al fracaso son gigantes reales. Tu valor no depende de tu "armadura", sino de quién eres en Dios.',
      '16-18': 'Enfrentar injusticias o dilemas éticos exige convicciones profundas. La verdadera valentía surge de recordar la fidelidad pasada de Dios.'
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
        { q: '¿Qué práctica militar antigua refleja el desafío de Goliat?', options: ['Asedio prolongado', 'Combate representativo entre dos campeones', 'Guerra de guerrillas'], answer: 1 },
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
    badge: {
      id: 'badge-noe',
      name: 'Guardián de la Promesa',
      code: 'CERT-LUPI-02',
      color: 'from-sky-400 to-indigo-500',
      description: 'Certifica obediencia paciente y confianza en las promesas de Dios.'
    },
    characterCard: {
      heroId: 'noe',
      name: 'Noé el Constructor',
      title: 'Heredero del Pacto',
      virtue: 'Obediencia y Paciencia',
      verse: '“He puesto mi arco iris en las nubes.” (Gén. 9:13)',
      accent: 'from-sky-500 to-blue-700'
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
          '16-18': 'La obediencia de Noé ejemplifica Hebreos 11:7: actuar con reverencia ante lo que aún no es visible.'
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
          '16-18': 'El pacto de Génesis 9 incluye explícitamente a "todo ser viviente", subrayando nuestra responsabilidad ecológica.'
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
          '13-15': 'Desde entonces, la paloma con la rama de olivo se convirtió en símbolo universal de paz y nuevo comienzo.',
          '16-18': 'El olivo es un árbol resistente que brota incluso en terrenos difíciles, simbolizando renovación.'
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
          '13-15': 'En hebreo, la palabra para arcoíris es la misma que "arco de guerra", pero apuntando hacia el cielo en paz.',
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
        story: 'Aunque nadie más escuchaba a Dios, Noé trabajó con paciencia construyendo el arca. Cuando llegó el diluvio, Dios los mantuvo a salvo hasta que volvió a salir el sol.',
        context: 'El arca reposó finalmente sobre las montañas de Ararat.'
      },
      '10-12': {
        passage: '“Siempre que aparezca el arco iris en las nubes, lo veré y me acordaré del pacto perpetuo.” (Génesis 9:16)',
        story: 'Noé demostró que obedecer a Dios vale la pena aunque otros no lo entiendan. Al pisar tierra firme, lo primero que hizo Noé fue agradecer a Dios.',
        context: 'Construir una embarcación de esas dimensiones sin costa cercana era algo inédito.'
      },
      '13-15': {
        passage: '“Pero Noé halló gracia ante los ojos del Señor.” (Génesis 6:8)',
        story: 'En medio de una sociedad llena de violencia, Noé decidió caminar con integridad. La paciencia fue clave dentro y fuera del arca.',
        context: 'El punto central literario del relato es "Y se acordó Dios de Noé" (Génesis 8:1).'
      },
      '16-18': {
        passage: '“Mientras exista la tierra, no cesarán la siembra y la siega, el frío y el calor...” (Génesis 8:22)',
        story: 'El relato aborda la justicia divina frente a la corrupción humana, culminando en la gracia preservadora y un nuevo mandato de creación.',
        context: 'En Génesis el rescate ocurre por coherencia moral y gracia, estableciendo un pacto eterno con toda la creación.'
      }
    },
    reflection: {
      '4-6': 'Obedecer a Dios y a quienes nos cuidan siempre nos mantiene seguros y felices, ¡como a Noé en el arca!',
      '7-9': 'A veces hacer lo correcto toma tiempo y paciencia. Aunque otros se burlen, sigue obedeciendo a Dios.',
      '10-12': 'La gratitud es muy importante: al salir del arca, lo primero que hizo Noé fue dar gracias a Dios por cuidarlo.',
      '13-15': 'No necesitas seguir la corriente cuando todos van en la dirección equivocada. Tu integridad protege a quienes te rodean.',
      '16-18': 'Las temporadas de espera requieren perseverancia. Confiar en las promesas de Dios da estabilidad en medio de cualquier tormenta.'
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
    badge: {
      id: 'badge-daniel',
      name: 'Centinela Fiel',
      code: 'CERT-LUPI-03',
      color: 'from-purple-500 to-indigo-600',
      description: 'Certifica fidelidad diaria en la oración e integridad inquebrantable.'
    },
    characterCard: {
      heroId: 'daniel',
      name: 'Daniel en Babilonia',
      title: 'El Consejero Íntegro',
      virtue: 'Fidelidad y Oración',
      verse: '“Mi Dios envió su ángel y cerró la boca de los leones.” (Dn. 6:22)',
      accent: 'from-indigo-500 to-purple-700'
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
          '13-15': 'Orar mirando hacia Jerusalén recordaba la promesa de Salomón (1 Reyes 8) sobre la fidelidad de Dios.',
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
          '13-15': 'Daniel era tan excelente en su trabajo que sus enemigos no hallaron corrupción en él; atacaron su fe.',
          '16-18': 'El caso ilustra el principio ético de la objeción de conciencia cuando una ley contradice la fidelidad a Dios.'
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
          '13-15': 'Daniel respondió al rey con respeto, sin rencor hacia quien lo envió al foso.',
          '16-18': 'La serenidad de Daniel ante el peligro extremo demuestra una paz interior anclada en Dios.'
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
        story: 'Daniel amaba hablar con Dios cada día. Cuando unos hombres malos lograron que lo echaran a un foso con leones, Dios envió un ángel para cuidarlo toda la noche.',
        context: 'Daniel ya era un hombre mayor cuando ocurrió esta historia en Babilonia.'
      },
      '7-9': {
        passage: '“Daniel entraba en su casa, y abiertas las ventanas... se arrodillaba tres veces al día, y oraba.” (Daniel 6:10)',
        story: 'El rey Darío apreciaba mucho a Daniel porque era honesto. Por envidia, otros gobernantes crearon una trampa prohibiendo orar a Dios. Daniel siguió orando, y Dios lo rescató.',
        context: 'Babilonia había pasado a ser gobernada por el Imperio Medo-Persa bajo el rey Darío.'
      },
      '10-12': {
        passage: '“El Dios tuyo, a quien tú continuamente sirves, él te libre.” (Daniel 6:16)',
        story: 'Hasta el mismo rey Darío sabía que Daniel servía a Dios de forma constante. La fidelidad diaria de Daniel fue su mejor testimonio.',
        context: 'Los fosos subterráneos en Mesopotamia eran cámaras selladas con una piedra pesada.'
      },
      '13-15': {
        passage: '“No podían hallar motivo alguno o falta, porque él era fiel.” (Daniel 6:4)',
        story: 'La excelencia de Daniel en su trabajo público y su constancia en la oración privada iban de la mano.',
        context: 'Daniel sirvió como alto funcionario bajo varios reyes extranjeros durante décadas.'
      },
      '16-18': {
        passage: '“Porque él es el Dios viviente y permanece por todos los siglos...” (Daniel 6:26)',
        story: 'Daniel 6 presenta la tensión entre la lealtad cívica y la fidelidad suprema a Dios.',
        context: 'El decreto final de Darío contrasta la mutabilidad de los imperios humanos con el reino eterno de Dios.'
      }
    },
    reflection: {
      '4-6': 'Hablar con Dios todos los días es como platicar con nuestro mejor amigo. Él siempre nos escucha y nos cuida.',
      '7-9': 'Ser honesto en la escuela y en casa, y orar cada día, nos ayuda a mantener un corazón fuerte como el de Daniel.',
      '10-12': 'La verdadera amistad con Dios no se construye solo en emergencias, sino todos los días, como hacía Daniel.',
      '13-15': 'Mantener tus valores cuando nadie te apoya requiere carácter. La constancia en lo pequeño prepara para las pruebas grandes.',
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
      '7-9': 'Elige una hora fija cada día de esta semana para hablar con Dios durante 2 minutos.',
      '10-12': 'Haz todas tus tareas y deberes esta semana con honestidad y excelencia, sin buscar atajos.',
      '13-15': 'Crea un hábito diario de 5 minutos de lectura y oración antes de revisar tus redes sociales.',
      '16-18': 'Evalúa un área de tu vida académica o laboral donde puedas reflejar mayor integridad y constancia esta semana.'
    }
  },
  {
    id: 'jonas-gran-pez',
    number: 4,
    title: 'Jonás y el Gran Pez',
    subtitle: 'Segundas Oportunidades y Compasión',
    scripture: 'Jonás 1–4',
    badge: {
      id: 'badge-jonas',
      name: 'Mensajero Compasivo',
      code: 'CERT-LUPI-04',
      color: 'from-cyan-400 to-teal-600',
      description: 'Certifica disposición a obedecer y compartir la misericordia de Dios.'
    },
    characterCard: {
      heroId: 'jonas',
      name: 'Jonás el Profeta',
      title: 'Mensajero en Nínive',
      virtue: 'Segundas Oportunidades',
      verse: '“La salvación viene del Señor.” (Jonás 2:9)',
      accent: 'from-cyan-500 to-teal-700'
    },
    clues: [
      {
        id: 'barco-tarsis',
        label: 'El Barco Rumbo a Tarsis',
        x: 20,
        y: 36,
        character: 'capibara',
        facts: {
          '4-6': 'Jonás subió a un barco para ir hacia el otro lado, pero ¡nadie puede esconderse del amor de Dios!',
          '7-9': 'En lugar de ir a Nínive, Jonás tomó un barco en el puerto de Jope hacia Tarsis, muy lejos.',
          '10-12': 'Cuando se desató una tormenta enorme, los marineros descubrieron que Jonás huía de la misión de Dios.',
          '13-15': 'Huir de lo que Dios nos pide suele llevarnos a tormentas innecesarias, pero Dios siempre nos alcanza.',
          '16-18': 'La geografía del relato contrasta Nínive (al noreste) con Tarsis (extremo occidental), ilustrando la evasión vocacional.'
        }
      },
      {
        id: 'gran-pez',
        label: 'El Gran Pez de las Profundidades',
        x: 34,
        y: 74,
        character: 'nutria',
        facts: {
          '4-6': '¡Glup! Un pez gigante enviado por Dios cuidó a Jonás dentro de su pancita durante tres días.',
          '7-9': 'El gran pez no fue un castigo para destruir a Jonás, sino un rescate para salvarlo en medio del mar.',
          '10-12': 'Durante tres días y tres noches en el pez, Jonás oró agradeciendo a Dios por rescatar su vida.',
          '13-15': 'A veces lo que parece un lugar oscuro y encerrado es el medio que Dios usa para redireccionar nuestra vida.',
          '16-18': 'El salmo de Jonás 2 muestra cómo la oración sincera transforma la crisis en renovación espiritual.'
        }
      },
      {
        id: 'ninive',
        label: 'Las Murallas de Nínive',
        x: 78,
        y: 38,
        character: 'buho',
        facts: {
          '4-6': 'Cuando Jonás obedeció y habló de Dios en Nínive, ¡toda la ciudad pidió perdón y cambió!',
          '7-9': 'Nínive era una ciudad enorme con más de ciento veinte mil habitantes que necesitaban escuchar a Dios.',
          '10-12': 'Desde el rey hasta el ciudadano más humilde, los ninivitas ayunaron y dejaron sus malas acciones.',
          '13-15': 'Dios le dio a Jonás una segunda oportunidad para cumplir su misión, y los resultados superaron todo.',
          '16-18': 'Nínive era la capital del Imperio Asirio; que Dios enviara misericordia allí desafiaba el nacionalismo religioso.'
        }
      },
      {
        id: 'calabacera',
        label: 'La Planta de Calabacera',
        x: 68,
        y: 76,
        character: 'ajolote',
        facts: {
          '4-6': 'Dios hizo crecer una plantita con hojas grandes para darle sombra fresca a Jonás bajo el sol.',
          '7-9': 'Con esta planta, Dios le enseñó a Jonás que Él ama y tiene compasión de todas las personas.',
          '10-12': 'Jonás sintió lástima por una planta que duró un día, y Dios le recordó cuánto más valen las personas.',
          '13-15': 'El libro termina con una pregunta abierta para invitarnos a tener el mismo corazón compasivo de Dios.',
          '16-18': 'La lección final confronta la dureza de corazón: alegrarnos de la gracia para nosotros mientras la negamos a otros.'
        }
      }
    ],
    bibleStep: {
      '4-6': {
        passage: '“En mi angustia clamé al Señor, y él me respondió.” (Jonás 2:2)',
        story: 'Dios le pidió a Jonás ir a Nínive, pero Jonás tuvo miedo y subió a un barco. Tras una tormenta, un gran pez lo rescató, Jonás oró y luego obedeció llevando el mensaje de amor a Nínive.',
        context: 'Jonás estuvo tres días y tres noches dentro del gran pez antes de llegar a la playa.'
      },
      '7-9': {
        passage: '“Levántate y ve a Nínive, aquella gran ciudad, y proclama en ella el mensaje que yo te diré.” (Jonás 3:2)',
        story: 'Después de ser rescatado por el gran pez, Dios le dio a Jonás una segunda oportunidad. Esta vez Jonás fue a Nínive y toda la ciudad escuchó y cambió.',
        context: 'El puerto donde Jonás tomó el barco se llamaba Jope, en la costa del mar Mediterráneo.'
      },
      '10-12': {
        passage: '“Tú eres un Dios clemente y compasivo, lento para la ira y grande en amor.” (Jonás 4:2)',
        story: 'Jonás descubrió que la compasión de Dios es tan grande que alcanza incluso a quienes considerábamos enemigos.',
        context: 'Nínive estaba ubicada a orillas del río Tigris (actual Irak) y era famosa por sus murallas.'
      },
      '13-15': {
        passage: '“¿Y no tendré yo piedad de Nínive, aquella gran ciudad?” (Jonás 4:11)',
        story: 'El libro de Jonás trata más sobre el corazón del profeta que sobre el pez: Dios desea que compartamos su misericordia con alegría.',
        context: 'Jesús mencionó la "señal de Jonás" en Mateo 12:40 como símbolo de resurrección y arrepentimiento.'
      },
      '16-18': {
        passage: '“Vio Dios lo que hicieron, que se convirtieron de su mal camino; y se arrepintió del mal...” (Jonás 3:10)',
        story: 'Jonás desafía la mentalidad exclusivista demostrando que la soberanía y la gracia de Dios trascienden fronteras.',
        context: 'Escrito con fina ironía narrativa, el libro cierra con una pregunta retórica dirigida al lector.'
      }
    },
    reflection: {
      '4-6': 'Cuando nos equivocamos, Dios siempre nos perdona y nos da una nueva oportunidad para hacer lo bueno.',
      '7-9': 'Obedecer a la primera es mejor que huir, pero si fallas, recuerda que Dios siempre te da una segunda oportunidad.',
      '10-12': 'Dios ama a todas las personas por igual. Nunca debemos sentir celos cuando alguien más recibe ayuda o perdón.',
      '13-15': 'A veces nos cuesta perdonar o querer el bien para alguien que nos cae mal. Pídele a Dios un corazón compasivo.',
      '16-18': 'La verdadera madurez espiritual se mide por cuánto se parece nuestra compasión hacia los demás a la gracia que hemos recibido.'
    },
    quiz: {
      '4-6': [
        { q: '¿Qué envió Dios para rescatar a Jonás en el mar?', options: ['Un gran pez', 'Un helicóptero', 'Un puente'], answer: 0 },
        { q: '¿Cuántos días estuvo Jonás dentro del gran pez?', options: ['1 día', '3 días y 3 noches', '10 días'], answer: 1 },
        { q: '¿Qué hizo la gente de Nínive cuando Jonás les habló de Dios?', options: ['Se enojaron', 'Pidieron perdón y cambiaron', 'Se fueron de viaje'], answer: 1 }
      ],
      '7-9': [
        { q: '¿Hacia dónde intentó huir Jonás en barco?', options: ['Hacia Tarsis', 'Hacia Egipto', 'Hacia Roma'], answer: 0 },
        { q: '¿Qué hizo Jonás mientras estaba dentro del gran pez?', options: ['Se durmió', 'Oró y dio gracias a Dios', 'Pintó las paredes'], answer: 1 },
        { q: '¿Qué planta hizo crecer Dios para darle sombra a Jonás?', options: ['Un pino', 'Una calabacera', 'Un manzano'], answer: 1 }
      ],
      '10-12': [
        { q: '¿En qué puerto abordó Jonás el barco rumbo a Tarsis?', options: ['Puerto de Jope', 'Puerto de Tiro', 'Puerto de Cesarea'], answer: 0 },
        { q: '¿Qué le enseñó Dios a Jonás con la planta de calabacera?', options: ['A cuidar el jardín', 'Que las personas valen mucho más y merecen compasión', 'A construir cabañas'], answer: 1 },
        { q: '¿Qué característica de Dios reconoció Jonás en Jonás 4:2?', options: ['Que es clemente, compasivo y grande en amor', 'Que solo ama a una nación', 'Que nunca perdona'], answer: 0 }
      ],
      '13-15': [
        { q: '¿Cuál fue el verdadero propósito del gran pez en la historia?', options: ['Destruir a Jonás', 'Rescatar a Jonás y darle una segunda oportunidad', 'Asustar a los marineros'], answer: 1 },
        { q: '¿Por qué se molestó Jonás cuando Nínive se arrepintió?', options: ['Porque quería que fueran castigados en vez de perdonados', 'Porque hacía mucho frío', 'Porque perdió su barco'], answer: 0 },
        { q: '¿Cómo termina el libro de Jonás?', options: ['Con una batalla', 'Con una pregunta reflexiva de Dios sobre la compasión', 'Con una fiesta en el barco'], answer: 1 }
      ],
      '16-18': [
        { q: '¿Qué crítica teológica plantea el libro de Jonás?', options: ['Contra el exclusivismo religioso que limita la misericordia de Dios', 'Contra la navegación marítima', 'Contra la arquitectura asiria'], answer: 0 },
        { q: '¿Qué representa Nínive en el contexto histórico del Antiguo Testamento?', options: ['Una aldea pequeña', 'La capital del Imperio Asirio, enemigo histórico de Israel', 'Una ciudad portuaria fenicia'], answer: 1 },
        { q: '¿Cómo conecta el Nuevo Testamento con esta historia (Mateo 12:40)?', options: ['Como símbolo de los tres días de Jesús en el sepulcro y su resurrección', 'Como parábola sobre la pesca', 'No se menciona'], answer: 0 }
      ]
    },
    challenge: {
      '4-6': 'Haz algo amable hoy por alguien sin esperar nada a cambio (comparte un juguete o ayuda en casa).',
      '7-9': 'Si dejaste pendiente una tarea o encargo, pide una segunda oportunidad y termínalo con alegría hoy.',
      '10-12': 'Ora esta semana por alguien con quien hayas tenido un desacuerdo, pidiendo bendición para esa persona.',
      '13-15': 'Identifica un prejuicio hacia un grupo o compañero y da un paso concreto para escucharlo y tratarlo con empatía.',
      '16-18': 'Lee Jonás capítulos 1 al 4 de corrido (toma 8 minutos) y anota qué actitud de Jonás ves reflejada en tu entorno.'
    }
  },
  {
    id: 'buen-samaritano',
    number: 5,
    title: 'El Buen Samaritano',
    subtitle: 'Amor en Acción en el Camino',
    scripture: 'Lucas 10:25–37',
    badge: {
      id: 'badge-samaritano',
      name: 'Amigo Solidario',
      code: 'CERT-LUPI-05',
      color: 'from-rose-400 to-pink-600',
      description: 'Certifica compasión práctica y ayuda desinteresada al prójimo.'
    },
    characterCard: {
      heroId: 'samaritano',
      name: 'El Buen Samaritano',
      title: 'Prójimo Compasivo',
      virtue: 'Empatía y Servicio',
      verse: '“Ve y haz tú lo mismo.” (Lucas 10:37)',
      accent: 'from-rose-500 to-pink-700'
    },
    clues: [
      {
        id: 'camino',
        label: 'El Camino Rocoso a Jericó',
        x: 22,
        y: 52,
        character: 'buho',
        facts: {
          '4-6': 'Un viajero caminaba por una vereda llena de piedras cuando unos ladrones lo dejaron lastimado.',
          '7-9': 'El camino bajaba desde Jerusalén hasta Jericó y tenía muchas curvas y rocas peligrosas.',
          '10-12': 'Esa ruta descendía más de 1,000 metros en 27 kilómetros, por lo que era famosa por los asaltos.',
          '13-15': 'Dos personas muy respetadas pasaron de largo por miedo o prisa, pero el samaritano se detuvo.',
          '16-18': 'Jesús usa un escenario cotidiano y peligroso para demostrar que la fe genuina se prueba en la acción.'
        }
      },
      {
        id: 'vasija',
        label: 'Vasija de Aceite y Vino',
        x: 46,
        y: 68,
        character: 'ajolote',
        facts: {
          '4-6': '¡Con mucho cariño! El samaritano limpió y vendó las heridas del hombre lastimado.',
          '7-9': 'En aquella época, el vino limpiaba las heridas y el aceite de oliva calmaba el dolor.',
          '10-12': 'El samaritano usó sus propias provisiones y rasgó tela para hacer vendas en el momento.',
          '13-15': 'La compasión real cuesta tiempo, recursos y comodidad personal, no solo buenos deseos.',
          '16-18': 'El verbo griego usado para "tuvo compasión" (splagchnizomai) expresa una empatía visceral que mueve a actuar.'
        }
      },
      {
        id: 'cabalgadura',
        label: 'La Cabalgadura de Rescate',
        x: 68,
        y: 58,
        character: 'capibara',
        facts: {
          '4-6': 'El samaritano subió al herido en su burrito para llevarlo a descansar a un lugar seguro.',
          '7-9': 'El samaritano caminó a pie todo el resto del trayecto para que el hombre herido fuera cómodo.',
          '10-12': 'Ceder su propia montura significaba avanzar más lento y exponerse más en un camino peligroso.',
          '13-15': 'Ayudar de verdad significa ponernos en el lugar del otro y cargar parte de su peso.',
          '16-18': 'El samaritano invierte los roles: el que tenía recursos camina a pie para restaurar la dignidad del vulnerable.'
        }
      },
      {
        id: 'monedas',
        label: 'Las Dos Monedas de Plata',
        x: 84,
        y: 34,
        character: 'nutria',
        facts: {
          '4-6': 'Pagó para que cuidaran al herido en una posada hasta que estuviera completamente sano.',
          '7-9': 'Le dio dos monedas al dueño del mesón y prometió pagar cualquier gasto extra al regresar.',
          '10-12': 'Dos denarios equivalían al salario de dos días completos de trabajo, suficiente para varias semanas de cuidado.',
          '13-15': 'El samaritano no hizo una ayuda superficial; se comprometió hasta la recuperación completa.',
          '16-18': 'Jesús redefine la pregunta "¿Quién es mi prójimo?" convirtiéndola en "¿De quién me hago prójimo hoy?".'
        }
      }
    ],
    bibleStep: {
      '4-6': {
        passage: '“Ama a tu prójimo como a ti mismo.” (Lucas 10:27)',
        story: 'Un hombre quedó herido en el camino. Dos personas pasaron sin ayudarlo, pero un samaritano bondadoso se detuvo, curó sus heridas y lo llevó a un lugar seguro.',
        context: 'Jesús contó esta historia para enseñarnos quién es nuestro prójimo.'
      },
      '7-9': {
        passage: '“Pero un samaritano que iba de camino vino cerca de él, y viéndole, fue movido a misericordia.” (Lucas 10:33)',
        story: 'Aunque los samaritanos y los judíos no se llevaban bien, este viajero vio a alguien en necesidad y decidió ayudarlo con todo su corazón.',
        context: 'El mesón o posada era un refugio para viajeros en las rutas comerciales antiguas.'
      },
      '10-12': {
        passage: '“¿Quién, pues, de estos tres te parece que fue el prójimo del que cayó en manos de los ladrones?” (Lucas 10:36)',
        story: 'Jesús mostró que ser buen vecino no depende de de dónde venimos, sino de tener compasión y actuar cuando alguien nos necesita.',
        context: 'Jerusalén está a unos 750 m sobre el nivel del mar y Jericó a 250 m bajo el nivel del mar.'
      },
      '13-15': {
        passage: '“El que usó de misericordia con él. Entonces Jesús le dijo: Ve, y haz tú lo mismo.” (Lucas 10:37)',
        story: 'Un experto en la ley buscaba límites para saber a quién debía amar, pero Jesús eliminó todas las excusas.',
        context: 'En el siglo I existía una fuerte rivalidad histórica y religiosa entre judíos y samaritanos.'
      },
      '16-18': {
        passage: '“Amarás al Señor tu Dios con todo tu corazón... y a tu prójimo como a ti mismo.” (Lucas 10:27)',
        story: 'La parábola desarma el legalismo religioso y sitúa el amor sacrificial transcultural como evidencia del verdadero conocimiento de Dios.',
        context: 'El impacto de la parábola radicaba en que el héroe moral fuera precisamente alguien considerado ajeno por la audiencia.'
      }
    },
    reflection: {
      '4-6': 'Cuando ves a un amigo triste o caído, darle un abrazo y ayudarlo hace muy feliz a Jesús.',
      '7-9': 'No pases de largo cuando alguien necesite ayuda en la escuela o en casa. ¡Sé como el buen samaritano!',
      '10-12': 'Ayudar a alguien que es diferente a ti o que no es de tu grupo demuestra un corazón grande y valiente.',
      '13-15': 'Es fácil hablar de amor, pero el verdadero carácter se nota cuando interrumpes tus planes para ayudar a alguien.',
      '16-18': 'El servicio auténtico cruza barreras sociales y culturales, comprometiéndose con el bienestar integral del otro.'
    },
    quiz: {
      '4-6': [
        { q: '¿Quién se detuvo a ayudar al hombre herido en el camino?', options: ['El buen samaritano', 'Nadie se detuvo', 'Los ladrones'], answer: 0 },
        { q: '¿En qué llevó el samaritano al hombre herido hasta la posada?', options: ['En su cabalgadura', 'En un barco', 'En un tren'], answer: 0 },
        { q: '¿Qué nos enseñó Jesús al final de esta historia?', options: ['Ve y haz tú lo mismo', 'Corre muy rápido', 'No salgas de casa'], answer: 0 }
      ],
      '7-9': [
        { q: '¿Con qué curó el samaritano las heridas del viajero?', options: ['Con agua fría', 'Con aceite y vino, y las vendó', 'Con arena'], answer: 1 },
        { q: '¿Cuántas monedas dejó al dueño del mesón para cuidarlo?', options: ['Dos monedas de plata', 'Cien monedas de oro', 'Ninguna'], answer: 0 },
        { q: '¿Entre qué dos ciudades iba el camino de la historia?', options: ['Jerusalén y Jericó', 'Belén y Nazaret', 'Babilonia y Nínive'], answer: 0 }
      ],
      '10-12': [
        { q: '¿Qué hicieron las primeras dos personas que vieron al herido?', options: ['Llamaron ayuda', 'Pasaron de largo por el otro lado', 'Le dieron comida'], answer: 1 },
        { q: '¿Por qué fue tan sorprendente que el samaritano ayudara?', options: ['Porque no tenía dinero', 'Porque existía enemistad entre judíos y samaritanos', 'Porque era de noche'], answer: 1 },
        { q: '¿Qué prometió el samaritano al dueño del mesón?', options: ['Que pagaría cualquier gasto extra al regresar', 'Que no volvería nunca', 'Que vendería su burro'], answer: 0 }
      ],
      '13-15': [
        { q: '¿Qué pregunta original motivó a Jesús a contar esta parábola?', options: ['¿Cómo llegar a Jericó?', '¿Y quién es mi prójimo?', '¿Cuánto vale un denario?'], answer: 1 },
        { q: '¿Cómo transformó Jesús la pregunta al final de la historia?', options: ['En "¿De quién me hago prójimo al mostrar misericordia?"', 'En "¿Quién tiene más dinero?"', 'En "¿Quién viaja más rápido?"'], answer: 0 },
        { q: '¿Qué demuestra el uso de sus propios recursos por parte del samaritano?', options: ['Que la compasión verdadera implica compromiso práctico', 'Que quería presumir', 'Que le sobraba el tiempo'], answer: 0 }
      ],
      '16-18': [
        { q: '¿Qué contraste establece Lucas 10 entre los dos primeros viajeros y el samaritano?', options: ['Conocimiento teórico de la ley vs. misericordia encarnada', 'Riqueza vs. pobreza', 'Juventud vs. ancianidad'], answer: 0 },
        { q: '¿Cuál es el alcance ético del término "prójimo" según Jesús?', options: ['Solo familiares y vecinos cercanos', 'Cualquier ser humano en necesidad, sin barreras culturales', 'Solo personas de la misma comunidad'], answer: 1 },
        { q: '¿Qué equivalencia económica tenían los dos denarios entregados en el mesón?', options: ['Dos días de jornal, suficientes para cubrir varias semanas de hospedaje', 'Una moneda sin valor', 'El precio de una ciudad'], answer: 0 }
      ]
    },
    challenge: {
      '4-6': 'Ayuda hoy a recoger tus juguetes o a poner la mesa con una gran sonrisa.',
      '7-9': 'Fíjate si algún compañero está solo en el recreo esta semana e invítalo a jugar contigo.',
      '10-12': 'Prepara un pequeño detalle o nota de ánimo para alguien que esté pasando un día difícil.',
      '13-15': 'Dedica tiempo esta semana para ayudar a un compañero con una materia o tarea sin pedir nada a cambio.',
      '16-18': 'Participa en una iniciativa solidaria o apoya de manera concreta a alguien vulnerable en tu comunidad.'
    }
  },
  {
    id: 'calma-tormenta',
    number: 6,
    title: 'Jesús Calma la Tormenta',
    subtitle: 'Paz en Medio del Mar de Galilea',
    scripture: 'Marcos 4:35–41',
    badge: {
      id: 'badge-tormenta',
      name: 'Capitán de la Paz',
      code: 'CERT-LUPI-06',
      color: 'from-blue-500 to-cyan-500',
      description: 'Certifica fe serena y confianza en Jesús durante cualquier tormenta.'
    },
    characterCard: {
      heroId: 'jesus',
      name: 'Jesús de Nazaret',
      title: 'Señor de la Paz',
      virtue: 'Paz y Autoridad',
      verse: '“¡Calla, enmudece! Y cesó el viento.” (Marcos 4:39)',
      accent: 'from-blue-600 to-indigo-700'
    },
    clues: [
      {
        id: 'barca',
        label: 'La Barca de Madera en Galilea',
        x: 42,
        y: 66,
        character: 'capibara',
        facts: {
          '4-6': 'Jesús y sus amigos viajaban en un barquito de madera cuando las olas empezaron a saltar muy alto.',
          '7-9': 'Varios discípulos eran pescadores expertos, ¡pero esa tormenta era tan fuerte que llenaba la barca de agua!',
          '10-12': 'Las barcas pesqueras de Galilea medían unos 8 metros de largo y llevaban remos y una vela.',
          '13-15': 'Incluso los más experimentados llegan al límite de sus fuerzas; ahí es donde aprendemos a confiar en Jesús.',
          '16-18': 'En el simbolismo bíblico, la barca representa a la comunidad de fe atravesando aguas turbulentas con Cristo.'
        }
      },
      {
        id: 'almohada',
        label: 'La Almohada en la Popa',
        x: 24,
        y: 64,
        character: 'nutria',
        facts: {
          '4-6': 'Mientras las olas salpicaban, Jesús dormía tranquilito sobre una almohada en la parte de atrás del barco.',
          '7-9': 'Jesús estaba muy cansado después de enseñar todo el día y descansaba en completa paz.',
          '10-12': 'La popa tenía un pequeño espacio bajo cubierta donde se guardaba el lastre o cojín del timonel.',
          '13-15': 'La calma de Jesús contrasta con el pánico de sus amigos: Él sabía que el Padre tenía todo bajo control.',
          '16-18': 'Dormir en medio de la tempestad expresa una confianza filial absoluta en la providencia divina.'
        }
      },
      {
        id: 'redes',
        label: 'Velas y Redes de Pesca',
        x: 56,
        y: 48,
        character: 'colibri',
        facts: {
          '4-6': 'El viento soplaba fuerte sobre la vela, pero cuando Jesús habló, ¡el viento se quedó quietecito!',
          '7-9': 'El Mar de Galilea está rodeado de montañas, por eso el viento baja de golpe y forma olas grandes.',
          '10-12': 'Las tormentas súbitas en Galilea ocurren cuando el aire frío de los montes choca con el aire cálido del lago.',
          '13-15': 'Los discípulos despertaron a Jesús preguntando si no le importaba que perecieran; el miedo nubla nuestra visión.',
          '16-18': 'El miedo suele distorsionar nuestra percepción del cuidado de Dios en momentos de incertidumbre.'
        }
      },
      {
        id: 'cielo-paz',
        label: 'El Cielo Despejado con Luz Dorada',
        x: 78,
        y: 24,
        character: 'buho',
        facts: {
          '4-6': 'Jesús dijo: "¡Calla, enmudece!" y al instante salió la luz y el mar quedó como un espejo.',
          '7-9': 'No quedó ni una olita: hubo una "grande bonanza", una calma total en todo el lago.',
          '10-12': 'Los discípulos se asombraron diciendo: "¿Quién es éste, que aun el viento y el mar le obedecen?".',
          '13-15': 'La misma voz que creó los mares tiene poder para traer paz a nuestra mente y emociones.',
          '16-18': 'En la tradición hebrea solo Dios domina el caos de las aguas (Salmo 89:9), revelando la identidad divina de Jesús.'
        }
      }
    ],
    bibleStep: {
      '4-6': {
        passage: '“Y levantándose, reprendió al viento, y dijo al mar: ¡Calla, enmudece! Y cesó el viento, y se hizo grande bonanza.” (Marcos 4:39)',
        story: 'Una gran tormenta sacudió la barca de los discípulos. Ellos despertaron a Jesús, Él habló al viento y al mar, ¡y todo quedó en completa calma!',
        context: 'Esta historia ocurrió en el Mar de Galilea, un gran lago de agua dulce.'
      },
      '7-9': {
        passage: '“¿Por qué estáis así amedrentados? ¿Cómo no tenéis fe?” (Marcos 4:40)',
        story: 'Cuando las olas cubrían la barca, los amigos de Jesús sintieron mucho miedo. Jesús calmó la tormenta y les recordó que teniendo a Él en la barca no debían temer.',
        context: 'La popa es la parte trasera de una embarcación.'
      },
      '10-12': {
        passage: '“¿Quién es éste, que aun el viento y el mar le obedecen?” (Marcos 4:41)',
        story: 'Después de un largo día enseñando junto al lago, Jesús pidió cruzar al otro lado. La tormenta puso a prueba la fe de los discípulos y reveló el poder de Jesús sobre la naturaleza.',
        context: 'El Mar de Galilea está a unos 210 metros bajo el nivel del mar, rodeado de colinas.'
      },
      '13-15': {
        passage: '“Pasemos al otro lado.” (Marcos 4:35)',
        story: 'Fue Jesús mismo quien propuso cruzar el lago. Seguir a Jesús no evita las tormentas, pero garantiza que Él va en la misma barca contigo.',
        context: 'Marcos 4 cierra una serie de parábolas sobre el Reino con una demostración práctica de la autoridad del Rey.'
      },
      '16-18': {
        passage: '“Tú tienes dominio sobre la braveza del mar; cuando se levantan sus ondas, tú las sosiegas.” (Salmo 89:9)',
        story: 'La narrativa de Marcos conecta el dominio de Jesús sobre las fuerzas caóticas de la naturaleza con la identidad misma del Creador en el Antiguo Testamento.',
        context: 'El contraste entre el temor inicial (deilia, cobardía/pánico) y el asombro reverente final marca el crecimiento de los discípulos.'
      }
    },
    reflection: {
      '4-6': 'Cuando escuches truenos o algo te asuste, dile a Jesús que te abrace y te dé su paz.',
      '7-9': 'Si algún problema te hace sentir como en una tormenta, recuerda que Jesús está contigo en tu barca.',
      '10-12': 'El miedo hace que los problemas parezcan más grandes de lo que son. Orar nos ayuda a recuperar la calma.',
      '13-15': 'La ansiedad y las preocupaciones son tormentas internas. Hablar con Jesús te devuelve claridad y paz.',
      '16-18': 'La fe madura no es ausencia de dificultades, sino confianza serena en quien gobierna sobre toda circunstancia.'
    },
    quiz: {
      '4-6': [
        { q: '¿Qué estaba haciendo Jesús cuando empezó la tormenta?', options: ['Dormía sobre una almohada', 'Estaba pescando', 'Estaba cocinando'], answer: 0 },
        { q: '¿Qué le dijo Jesús al viento y al mar?', options: ['¡Calla, enmudece!', '¡Sopla más fuerte!', '¡Adiós!'], answer: 0 },
        { q: '¿Cómo quedó el mar después que Jesús habló?', options: ['En completa calma', 'Con olas más grandes', 'Congelado'], answer: 0 }
      ],
      '7-9': [
        { q: '¿En qué parte de la barca descansaba Jesús?', options: ['En la popa (parte trasera)', 'En la punta del mástil', 'En el agua'], answer: 0 },
        { q: '¿Qué sintieron los discípulos cuando entró agua a la barca?', options: ['Mucho miedo', 'Risa', 'Sueño'], answer: 0 },
        { q: '¿Qué pregunta les hizo Jesús a sus amigos después de calmar el mar?', options: ['¿Por qué tenéis tanto miedo? ¿Aún no tenéis fe?', '¿Dónde están los remos?', '¿Qué hora es?'], answer: 0 }
      ],
      '10-12': [
        { q: '¿En qué cuerpo de agua ocurrió este milagro?', options: ['Mar de Galilea', 'Mar Rojo', 'Río Nilo'], answer: 0 },
        { q: '¿Qué se preguntaron asombrados los discípulos al ver la calma?', options: ['¿Quién es éste, que aun el viento y el mar le obedecen?', '¿Quién construyó este barco?', '¿A qué hora llegamos?'], answer: 0 },
        { q: '¿Por qué se forman tormentas repentinas en el Mar de Galilea?', options: ['Por el choque de vientos de las montañas cercanas', 'Por volcanes submarinos', 'Por las mareas del océano'], answer: 0 }
      ],
      '13-15': [
        { q: '¿Qué verdad enseña que Jesús mismo dijera "Pasemos al otro lado"?', options: ['Que estar con Jesús no evita tormentas, pero asegura llegar a destino', 'Que Jesús no sabía el clima', 'Que debían regresar'], answer: 0 },
        { q: '¿Qué contraste muestra la escena entre Jesús y los discípulos?', options: ['Paz anclada en Dios vs. pánico ante las circunstancias', 'Fuerza física vs. debilidad', 'Experiencia vs. juventud'], answer: 0 },
        { q: '¿Qué ocurrió inmediatamente después de las palabras de Jesús?', options: ['Hubo una grande bonanza (calma total)', 'Llovió tres días más', 'Se rompió la vela'], answer: 0 }
      ],
      '16-18': [
        { q: '¿Con qué pasaje del Antiguo Testamento resuena el dominio de Jesús sobre el mar?', options: ['Salmo 89:9 (Dios domina la braveza del mar)', 'Proverbios 3:5', 'Eclesiastés 1:2'], answer: 0 },
        { q: '¿Qué revela este milagro sobre la cristología del Evangelio de Marcos?', options: ['Que Jesús posee la autoridad misma del Creador sobre el caos', 'Que Jesús era un excelente navegante', 'Que los discípulos no sabían nadar'], answer: 0 },
        { q: '¿Cómo evoluciona el temor de los discípulos en el pasaje?', options: ['De pánico por la tormenta a asombro reverente ante Jesús', 'De alegría a tristeza', 'No cambia'], answer: 0 }
      ]
    },
    challenge: {
      '4-6': 'Cuando te sientas nervioso hoy, respira profundo 3 veces y di: "Jesús, dame tu paz".',
      '7-9': 'Dibuja una barca en el mar tranquilo y escribe adentro las cosas que quieres poner en manos de Dios.',
      '10-12': 'Antes de dormir esta semana, entrega en oración cualquier preocupación del día.',
      '13-15': 'Cuando sientas estrés esta semana, haz una pausa de 3 minutos lejos del teléfono para orar y recuperar la calma.',
      '16-18': 'Acompaña y anima esta semana a un amigo que esté atravesando una situación difícil o ansiosa.'
    }
  },
  {
    id: 'jose-tunica',
    number: 7,
    title: 'José y su Túnica Bordada',
    subtitle: 'Sueños, Perseverancia y Perdón',
    scripture: 'Génesis 37–45',
    badge: {
      id: 'badge-jose',
      name: 'Corazón Perdonador',
      code: 'CERT-LUPI-07',
      color: 'from-amber-500 to-red-700',
      description: 'Certifica perseverancia en las pruebas y un corazón dispuesto a perdonar.'
    },
    characterCard: {
      heroId: 'jose',
      name: 'José en Egipto',
      title: 'Administrador Sabio',
      virtue: 'Perdón y Sabiduría',
      verse: '“Dios lo encaminó para bien.” (Génesis 50:20)',
      accent: 'from-amber-700 via-orange-800 to-blue-950'
    },
    clues: [
      {
        id: 'tunica',
        label: 'La Túnica Real Bordada',
        x: 20,
        y: 56,
        character: 'ajolote',
        facts: {
          '4-6': 'Su papá Jacob le regaló a José una túnica larga con bordados dorados y azules muy especiales.',
          '7-9': 'Esa túnica especial mostraba el gran cariño de su padre, pero despertó envidia en sus hermanos.',
          '10-12': 'En aquella época, las túnicas largas con mangas y bordados distinguían a los hijos de mayor responsabilidad.',
          '13-15': 'Aunque le quitaron su túnica, nadie pudo quitarle a José los sueños y el carácter que Dios estaba formando en él.',
          '16-18': 'El recorrido de José pasa por varias vestiduras: la túnica de hijo, la ropa de siervo y el manto de gobernador.'
        }
      },
      {
        id: 'trigo',
        label: 'Los Manojos de Trigo del Sueño',
        x: 42,
        y: 34,
        character: 'colibri',
        facts: {
          '4-6': 'José tuvo un sueño muy curioso donde los manojos de trigo de sus hermanos se inclinaban ante el suyo.',
          '7-9': 'Dios le dio a José sueños sobre el futuro y también la sabiduría para entender sueños de otros.',
          '10-12': 'Años después, esos sueños se cumplieron exactamente cuando sus hermanos fueron a Egipto por alimento.',
          '13-15': 'Los propósitos de Dios a veces tardan años en cumplirse, pero cada etapa difícil nos prepara para ellos.',
          '16-18': 'La revelación onírica en Génesis funciona como hilo conductor que demuestra la providencia soberana de Dios.'
        }
      },
      {
        id: 'pozo',
        label: 'El Pozo en el Desierto',
        x: 56,
        y: 74,
        character: 'capibara',
        facts: {
          '4-6': 'Sus hermanos lo echaron en un pozo vacío, pero Dios nunca dejó solo a José.',
          '7-9': 'Aunque fue vendido y llevado lejos a Egipto, José siguió haciendo lo correcto en todo lugar.',
          '10-12': 'Las cisternas del desierto se excavaban en la roca para recoger agua de lluvia y estaban secas en verano.',
          '13-15': 'En vez de llenarse de amargura por la injusticia, José eligió ser fiel y excelente donde estaba.',
          '16-18': 'La resiliencia espiritual de José demuestra que las circunstancias adversas no determinan nuestro carácter.'
        }
      },
      {
        id: 'graneros',
        label: 'Los Graneros Llenos de Egipto',
        x: 80,
        y: 52,
        character: 'buho',
        facts: {
          '4-6': 'Dios le dio sabiduría a José para guardar comida y salvar a muchas familias, ¡incluidos sus hermanos!',
          '7-9': 'José guardó grano durante 7 años buenos para que nadie pasara hambre en los 7 años de escasez.',
          '10-12': 'El faraón nombró a José gobernador de Egipto al ver que el Espíritu de Dios estaba en él.',
          '13-15': 'Cuando tuvo poder para vengarse de sus hermanos, José eligió abrazarlos, llorar con ellos y perdonarlos.',
          '16-18': 'Génesis 50:20 resume toda la historia: "Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien".'
        }
      }
    ],
    bibleStep: {
      '4-6': {
        passage: '“Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien.” (Génesis 50:20)',
        story: 'Los hermanos de José fueron injustos con él y lo enviaron lejos a Egipto. Pero Dios cuidó a José, lo hizo gobernador sabio y José perdonó y abrazó a sus hermanos.',
        context: 'José fue uno de los doce hijos de Jacob.'
      },
      '7-9': {
        passage: '“Mas Jehová estaba con José, y fue varón próspero.” (Génesis 39:2)',
        story: 'Aunque pasó por momentos tristes en el pozo y en la cárcel, José nunca dejó de confiar en Dios. Al final, salvó a toda su familia del hambre y los perdonó de corazón.',
        context: 'Los graneros de Egipto almacenaban trigo y cebada para tiempos de sequía.'
      },
      '10-12': {
        passage: '“No os entristezcáis... porque para preservación de vida me envió Dios delante de vosotros.” (Génesis 45:5)',
        story: 'José entendió que Dios había usado incluso las pruebas difíciles para ponerlo en un lugar donde pudiera salvar muchas vidas.',
        context: 'En Egipto, el segundo al mando después del faraón recibía un anillo de sello real.'
      },
      '13-15': {
        passage: '“¿Acaso estoy yo en lugar de Dios?” (Génesis 50:19)',
        story: 'El perdón de José fue genuino: no guardó rencor ni buscó revancha cuando tuvo toda la autoridad en sus manos.',
        context: 'La historia de José ocupa los capítulos 37 al 50 de Génesis como puente hacia la estancia de Israel en Egipto.'
      },
      '16-18': {
        passage: '“Pues hallamos en este hombre el espíritu de Dios.” (Génesis 41:38)',
        story: 'El ciclo de José ilustra la providencia divina actuando a través de decisiones humanas libres, culminando en la reconciliación familiar.',
        context: 'La administración estratégica de recursos en Génesis 41 refleja prácticas reales de almacenamiento estatal en el Egipto antiguo.'
      }
    },
    reflection: {
      '4-6': 'Perdonar a nuestros hermanos o amigos cuando nos hacen enojar llena nuestro corazón de alegría.',
      '7-9': 'Aunque alguien te trate mal, tú puedes elegir ser bueno, paciente y perdonar como lo hizo José.',
      '10-12': 'Dios puede transformar un momento difícil en una oportunidad para ayudar a otras personas.',
      '13-15': 'Guardar rencor solo te hace daño a ti. Perdonar te libera y rompe el ciclo de la envidia y el enojo.',
      '16-18': 'La verdadera grandeza se demuestra en cómo tratamos a quienes no pueden devolvernos el favor o nos fallaron.'
    },
    quiz: {
      '4-6': [
        { q: '¿Qué regalo especial le dio su papá a José?', options: ['Una túnica de muchos colores', 'Una corona de oro', 'Un caballo blanco'], answer: 0 },
        { q: '¿Qué hizo José cuando volvió a ver a sus hermanos en Egipto?', options: ['Los perdonó y los abrazó', 'Los mandó lejos', 'No les habló'], answer: 0 },
        { q: '¿Quién estuvo siempre con José en Egipto?', options: ['Dios', 'Nadie', 'Solo los soldados'], answer: 0 }
      ],
      '7-9': [
        { q: '¿Qué guardó José en los graneros de Egipto?', options: ['Trigo y alimento para los años de hambre', 'Piedras preciosas', 'Libros'], answer: 0 },
        { q: '¿Cuántos años de abundancia y cuántos de escasez hubo en Egipto?', options: ['7 de abundancia y 7 de escasez', '2 de abundancia y 10 de escasez', '1 y 1'], answer: 0 },
        { q: '¿Qué hicieron los hermanos de José por envidia?', options: ['Lo echaron en un pozo y lo vendieron', 'Le hicieron una fiesta', 'Le regalaron otra túnica'], answer: 0 }
      ],
      '10-12': [
        { q: '¿Qué soñó José en su juventud?', options: ['Que los manojos de trigo de sus hermanos se inclinaban ante el suyo', 'Que volaba sobre el mar', 'Que construía un barco'], answer: 0 },
        { q: '¿Qué cargo recibió José en Egipto después de interpretar los sueños del faraón?', options: ['Gobernador encargado de administrar todo Egipto', 'Capitán de barco', 'Músico del palacio'], answer: 0 },
        { q: '¿Por qué dijo José que Dios lo envió delante de su familia?', options: ['Para preservar sus vidas durante el hambre', 'Para hacerse famoso', 'Para viajar'], answer: 0 }
      ],
      '13-15': [
        { q: '¿Qué frase de José en Génesis 50:20 resume toda su historia?', options: ['"Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien"', '"El tiempo lo borra todo"', '"Nadie me ayudó"'], answer: 0 },
        { q: '¿Qué actitud mantuvo José mientras fue siervo y prisionero en Egipto?', options: ['Fidelidad, excelencia y confianza en Dios', 'Amargura constante', 'Pereza'], answer: 0 },
        { q: '¿Qué demuestra el trato de José hacia sus hermanos cuando él tenía el poder?', options: ['Madurez espiritual y perdón auténtico sin venganza', 'Debilidad', 'Olvido'], answer: 0 }
      ],
      '16-18': [
        { q: '¿Qué principio teológico ilustra la trayectoria de José (Génesis 37–50)?', options: ['La providencia de Dios encaminando incluso acciones injustas hacia un propósito redentor', 'El fatalismo ciego', 'La retribución inmediata'], answer: 0 },
        { q: '¿Qué reconoció el faraón en José en Génesis 41:38?', options: ['Sabiduría administrativa guiada por el Espíritu de Dios', 'Su linaje real', 'Su fuerza militar'], answer: 0 },
        { q: '¿Qué función literaria cumple la historia de José en el libro de Génesis?', options: ['Explica cómo la familia de Jacob llegó y fue preservada en Egipto', 'Cierra la historia de Noé', 'Describe la conquista de Canaán'], answer: 0 }
      ]
    },
    challenge: {
      '4-6': 'Si tuviste un enojo con alguien hoy, dale un abrazo y dile "te perdono" o "perdóname".',
      '7-9': 'Haz un dibujo con tus colores favoritos recordando que Dios siempre puede sacar algo bueno.',
      '10-12': 'Evita cualquier comparación o envidia esta semana; celebra los logros de tus amigos o hermanos.',
      '13-15': 'Suelta un resentimiento antiguo: escribe una oración entregándole a Dios alguna situación injusta que viviste.',
      '16-18': 'Da el primer paso para restaurar una relación tensa o malentendido con humildad esta semana.'
    }
  },
  {
    id: 'panes-peces',
    number: 8,
    title: 'Panes y Peces',
    subtitle: 'Un Milagro de Generosidad',
    scripture: 'Juan 6:1–14',
    badge: {
      id: 'badge-panes',
      name: 'Manos Generosas',
      code: 'CERT-LUPI-08',
      color: 'from-emerald-400 to-lime-600',
      description: 'Certifica generosidad y disposición para compartir lo que tenemos.'
    },
    characterCard: {
      heroId: 'nino-panes',
      name: 'El Niño Generoso',
      title: 'Compartidor del Milagro',
      virtue: 'Generosidad y Fe',
      verse: '“Aquí está un muchacho que tiene cinco panes y dos pececillos.” (Juan 6:9)',
      accent: 'from-emerald-500 to-teal-700'
    },
    clues: [
      {
        id: 'colina',
        label: 'La Colina Verde Junto al Lago',
        x: 24,
        y: 38,
        character: 'capibara',
        facts: {
          '4-6': 'Miles de personas se sentaron sobre el pasto verde para escuchar las hermosas historias de Jesús.',
          '7-9': 'Había más de cinco mil personas reunidas en la colina y ya tenían mucha hambre.',
          '10-12': 'Jesús pidió que todos se recostaran en grupos organizados sobre la abundante hierba verde del lugar.',
          '13-15': 'Jesús siempre se preocupa tanto por nuestras necesidades espirituales como por nuestras necesidades físicas.',
          '16-18': 'La organización en grupos y la acción de gracias anticipan la hospitalidad y comunión del Reino.'
        }
      },
      {
        id: 'panes',
        label: 'Los 5 Panes de Cebada',
        x: 46,
        y: 66,
        character: 'ajolote',
        facts: {
          '4-6': 'Un niño compartió con alegría su merienda: ¡cinco panecitos redondos de cebada!',
          '7-9': 'El pan de cebada era la comida sencilla de las familias trabajadoras en Galilea.',
          '10-12': 'Andrés encontró a un muchacho dispuesto a entregar todo su almuerzo sin guardarse nada.',
          '13-15': 'Lo que parece insuficiente en nuestras manos se vuelve abundante cuando lo ponemos en manos de Jesús.',
          '16-18': 'El pan de cebada evoca también el milagro de Eliseo en 2 Reyes 4:42-44, señalando a Jesús como el mayor profeta.'
        }
      },
      {
        id: 'peces',
        label: 'Los 2 Pececillos',
        x: 62,
        y: 74,
        character: 'nutria',
        facts: {
          '4-6': '¡Dos pececitos pequeños que, al bendecirlos Jesús, alcanzaron para alimentar a todos!',
          '7-9': 'Eran pececillos secos o salados del Mar de Galilea que se comían acompañando el pan.',
          '10-12': 'Después de dar gracias a Dios, Jesús repartió los panes y los peces hasta que todos quedaron satisfechos.',
          '13-15': 'No importa cuán pequeño creas que es tu aporte; Dios valora tu disposición más que la cantidad.',
          '16-18': 'La eucaristía/acción de gracias de Jesús ("habiendo dado gracias") es el eje del milagro de provisión.'
        }
      },
      {
        id: 'canastas',
        label: 'Las 12 Canastas Llenas',
        x: 82,
        y: 54,
        character: 'buho',
        facts: {
          '4-6': '¡Todos comieron hasta llenarse y todavía sobraron 12 canastas llenitas de comida!',
          '7-9': 'Jesús pidió recoger lo que sobró para que nada se desperdiciara.',
          '10-12': 'Cada uno de los doce discípulos terminó cargando una canasta llena: ¡sobró más de lo que había al principio!',
          '13-15': 'La generosidad de Dios es abundante y también nos enseña a ser responsables y no desperdiciar.',
          '16-18': 'Las 12 canastas simbolizan provisión plena para todo el pueblo de Dios y buena mayordomía de los recursos.'
        }
      }
    ],
    bibleStep: {
      '4-6': {
        passage: '“Aquí está un muchacho, que tiene cinco panes de cebada y dos pececillos.” (Juan 6:9)',
        story: 'Había muchísima gente con hambre. Un niño compartió sus 5 panes y 2 peces con Jesús. Jesús dio gracias, los multiplicó y ¡todos comieron hasta llenarse!',
        context: 'Este es uno de los milagros de Jesús que aparece en los cuatro Evangelios.'
      },
      '7-9': {
        passage: '“Y tomó Jesús aquellos panes, y habiendo dado gracias, los repartió entre los discípulos.” (Juan 6:11)',
        story: 'Cuando los discípulos pensaron que no había suficiente dinero ni comida, un niño ofreció su almuerzo y Jesús hizo un milagro maravilloso.',
        context: 'Sucedió en una ladera cerca del Mar de Galilea.'
      },
      '10-12': {
        passage: '“Recoged los pedazos que sobraron, para que no se pierda nada.” (Juan 6:12)',
        story: 'Más de cinco mil personas comieron hasta quedar satisfechas y se llenaron doce canastas con los pedazos que sobraron.',
        context: 'Los discípulos usaban cestos de mimbre para llevar provisiones en sus viajes.'
      },
      '13-15': {
        passage: '“Yo soy el pan de vida; el que a mí viene, nunca tendrá hambre.” (Juan 6:35)',
        story: 'Jesús usó este milagro para enseñar que Él satisface tanto el hambre física como el hambre profunda del corazón humano.',
        context: 'Juan 6 conecta la multiplicación de los panes con el discurso del Pan de Vida.'
      },
      '16-18': {
        passage: '“Habiendo dado gracias, los repartió... cuanto querían.” (Juan 6:11)',
        story: 'El relato contrasta el cálculo escaso de Felipe con la lógica de abundancia del Reino cuando lo poco se ofrece con gratitud.',
        context: 'Es el único milagro registrado en Mateo, Marcos, Lucas y Juan, subrayando su centralidad apostólica.'
      }
    },
    reflection: {
      '4-6': 'Cuando compartes tu comida, tus juguetes o tu sonrisa, Jesús puede hacer cosas maravillosas con eso.',
      '7-9': 'Nunca pienses que eres muy pequeño para ayudar. ¡Un niño hizo posible este gran milagro!',
      '10-12': 'La generosidad empieza compartiendo lo que ya tienes hoy, sin esperar a tener mucho.',
      '13-15': 'Cuando pones tu tiempo, creatividad o recursos al servicio de otros, Dios los multiplica más allá de tus cálculos.',
      '16-18': 'La verdadera mayordomía combina generosidad radical al compartir y responsabilidad al evitar el desperdicio.'
    },
    quiz: {
      '4-6': [
        { q: '¿Qué compartió el niño con Jesús?', options: ['5 panes y 2 pececillos', '10 manzanas', '3 pasteles'], answer: 0 },
        { q: '¿Cuántas canastas llenas sobraron al final?', options: ['12 canastas', '1 canasta', 'Ninguna'], answer: 0 },
        { q: '¿Qué hizo Jesús antes de repartir los panes?', options: ['Dio gracias a Dios', 'Se fue a dormir', 'Los guardó'], answer: 0 }
      ],
      '7-9': [
        { q: '¿De qué cereal estaban hechos los 5 panes del muchacho?', options: ['De cebada', 'De arroz', 'De maíz'], answer: 0 },
        { q: '¿Qué discípulo le presentó al muchacho a Jesús?', options: ['Andrés', 'Tomás', 'Mateo'], answer: 0 },
        { q: '¿Por qué pidió Jesús recoger los pedazos que sobraron?', options: ['Para que no se desperdiciara nada', 'Para venderlos', 'Para tirarlos al lago'], answer: 0 }
      ],
      '10-12': [
        { q: '¿Aproximadamente cuántas personas fueron alimentadas en aquella ocasión?', options: ['Más de cinco mil hombres, además de mujeres y niños', 'Cien personas', 'Doce personas'], answer: 0 },
        { q: '¿Qué hizo Jesús inmediatamente antes de repartir el alimento?', options: ['Levantó los ojos y dio gracias', 'Pidió dinero a la multitud', 'Construyó mesas'], answer: 0 },
        { q: '¿Qué nos enseña el ejemplo del muchacho de esta historia?', options: ['Que Dios puede multiplicar lo poco que ofrecemos con generosidad', 'Que solo los adultos pueden ayudar', 'Que debemos guardar todo para nosotros'], answer: 0 }
      ],
      '13-15': [
        { q: '¿Cómo se conecta este milagro con la enseñanza posterior de Jesús en Juan 6:35?', options: ['Jesús se revela como el "Pan de Vida" que satisface plenamente', 'Habla sobre cómo pescar mejor', 'Explica cómo cultivar trigo'], answer: 0 },
        { q: '¿Qué contraste se observa entre la respuesta de Felipe y la actitud del muchacho?', options: ['Cálculo limitado por escasez vs. entrega generosa de lo disponible', 'Enojo vs. alegría', 'Prisa vs. lentitud'], answer: 0 },
        { q: '¿Qué principio práctico enseñan las 12 canastas recogidas?', options: ['Abundancia combinada con responsabilidad y cero desperdicio', 'Que sobró por error', 'Que nadie tenía hambre'], answer: 0 }
      ],
      '16-18': [
        { q: '¿Qué particularidad tiene la multiplicación de los panes en los Evangelios?', options: ['Es el único milagro narrado en los cuatro Evangelios (Mateo, Marcos, Lucas y Juan)', 'Solo aparece en Juan', 'Ocurrió en Jerusalén'], answer: 0 },
        { q: '¿Con qué relato del Antiguo Testamento guarda paralelismo este milagro?', options: ['Eliseo alimentando a cien hombres con veinte panes de cebada (2 Reyes 4:42-44)', 'La construcción del templo', 'El cruce del Jordán'], answer: 0 },
        { q: '¿Qué actitud precede siempre a la multiplicación en el relato de Juan 6:11?', options: ['La acción de gracias (eucharistia) y la distribución compartida', 'La acumulación previa', 'La exigencia de mérito'], answer: 0 }
      ]
    },
    challenge: {
      '4-6': 'Comparte hoy una fruta, galleta o snack con alguien de tu familia o escuela.',
      '7-9': 'Cuida tus alimentos esta semana procurando servirte solo lo que vas a comer para no desperdiciar.',
      '10-12': 'Comparte uno de tus talentos (explicar algo, dibujar, ayudar) con alguien que lo necesite esta semana.',
      '13-15': 'Organiza o participa en compartir un almuerzo o detalle con alguien en tu escuela o comunidad.',
      '16-18': 'Evalúa cómo administras tus recursos y tiempo, y destina una parte concreta a servir a otros esta semana.'
    }
  }
];

// ============================================================================
// 4. ESCENAS ILUSTRADAS SVG INTERACTIVAS PARA LOS 8 EPISODIOS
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
        <rect width="800" height="450" fill="url(#skyEla)" />
        <circle cx="670" cy="85" r="42" fill="#FDE047" opacity="0.9" />
        <path d="M0 260 L180 120 L380 260 Z" fill="#15803D" />
        <path d="M290 270 L530 110 L800 270 Z" fill="#166534" />
        <path d="M0 240 Q250 190 500 250 T800 230 L800 450 L0 450 Z" fill="#22C55E" />
        <path d="M0 300 Q400 260 800 320 L800 450 L0 450 Z" fill="#16A34A" />
        <path d="M320 450 Q380 370 430 340 T540 280 L580 285 Q490 355 460 450 Z" fill="#38BDF8" />
        <path d="M128 240 L128 175 Q128 155 145 155 Q158 155 158 170" stroke="#78350F" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M175 290 Q195 320 215 290" stroke="#92400E" strokeWidth="5" fill="none" />
        <ellipse cx="195" cy="306" rx="12" ry="7" fill="#B45309" />
        <ellipse cx="405" cy="360" rx="11" ry="7" fill="#CBD5E1" />
        <ellipse cx="425" cy="365" rx="10" ry="6" fill="#94A3B8" />
        <ellipse cx="415" cy="350" rx="9" ry="6" fill="#E2E8F0" />
        <ellipse cx="435" cy="353" rx="10" ry="6" fill="#CBD5E1" />
        <ellipse cx="395" cy="370" rx="9" ry="5" fill="#94A3B8" />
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
        <path d="M220 240 A180 160 0 0 1 580 240" stroke="#EF4444" strokeWidth="10" fill="none" />
        <path d="M230 240 A170 150 0 0 1 570 240" stroke="#F59E0B" strokeWidth="10" fill="none" />
        <path d="M240 240 A160 140 0 0 1 560 240" stroke="#FDE047" strokeWidth="10" fill="none" />
        <path d="M250 240 A150 130 0 0 1 550 240" stroke="#22C55E" strokeWidth="10" fill="none" />
        <path d="M260 240 A140 120 0 0 1 540 240" stroke="#3B82F6" strokeWidth="10" fill="none" />
        <rect x="0" y="310" width="800" height="140" fill="#0369A1" />
        <path d="M0 320 Q100 300 200 320 T400 320 T600 320 T800 320 L800 450 L0 450 Z" fill="#0284C7" />
        <path d="M160 230 L620 230 L560 330 L220 330 Z" fill="#92400E" stroke="#451A03" strokeWidth="4" />
        <rect x="240" y="195" width="300" height="35" rx="6" fill="#B45309" stroke="#451A03" strokeWidth="3" />
        <rect x="145" y="265" width="60" height="38" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
        <line x1="155" y1="278" x2="195" y2="278" stroke="#92400E" strokeWidth="2" />
        <line x1="155" y1="288" x2="185" y2="288" stroke="#92400E" strokeWidth="2" />
        <circle cx="370" cy="245" r="14" fill="#F59E0B" />
        <circle cx="402" cy="245" r="14" fill="#D97706" />
        <ellipse cx="576" cy="150" rx="18" ry="11" fill="#FFFFFF" />
        <path d="M562 146 Q545 130 568 140" fill="#F1F5F9" />
        <path d="M590 155 L608 162" stroke="#16A34A" strokeWidth="3" />
        <circle cx="604" cy="159" r="4" fill="#22C55E" />
      </svg>
    );
  }

  if (episodeId === 'daniel-leones') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
        <defs>
          <linearGradient id="nightBabylon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#312E81" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#nightBabylon)" />
        <circle cx="680" cy="70" r="28" fill="#FEF08A" opacity="0.9" />
        <circle cx="120" cy="60" r="3" fill="#FFFFFF" />
        <circle cx="320" cy="50" r="2.5" fill="#FFFFFF" />
        <circle cx="510" cy="80" r="3" fill="#FFFFFF" />
        <rect x="60" y="90" width="680" height="360" rx="20" fill="#1E293B" stroke="#475569" strokeWidth="6" />
        <path d="M160 175 L160 120 A32 32 0 0 1 224 120 L224 175 Z" fill="#38BDF8" stroke="#F59E0B" strokeWidth="4" />
        <rect x="595" y="95" width="52" height="62" rx="4" fill="#FEF3C7" />
        <circle cx="635" cy="145" r="10" fill="#DC2626" />
        <polygon points="340,90 260,360 420,360" fill="#FDE047" opacity="0.22" />
        <path d="M336 195 L342 212 L360 218 L342 224 L336 242 L330 224 L312 218 L330 212 Z" fill="#FEF08A" />
        <circle cx="445" cy="325" r="34" fill="#B45309" />
        <circle cx="445" cy="325" r="22" fill="#F59E0B" />
        <circle cx="437" cy="320" r="3" fill="#1E293B" />
        <circle cx="453" cy="320" r="3" fill="#1E293B" />
        <path d="M439 332 Q445 337 451 332" stroke="#451A03" strokeWidth="2.5" fill="none" />
      </svg>
    );
  }

  if (episodeId === 'jonas-gran-pez') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
        <defs>
          <linearGradient id="skyJonas" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="48%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
          <linearGradient id="seaJonas" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369A1" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#skyJonas)" />
        <path d="M40 70 Q80 40 130 65 Q175 45 215 72 Q250 85 220 110 L55 110 Q25 95 40 70 Z" fill="#334155" opacity="0.85" />
        <path d="M140 110 L125 142 L145 142 L132 175" stroke="#FDE047" strokeWidth="4" fill="none" />
        <circle cx="715" cy="75" r="38" fill="#FDE047" opacity="0.95" />
        <path d="M0 245 Q110 220 220 248 T460 255 L460 450 L0 450 Z" fill="url(#seaJonas)" />
        <path d="M430 450 Q450 280 560 245 L800 230 L800 450 Z" fill="#FDE68A" />
        <path d="M510 248 Q650 215 800 225 L800 320 L485 320 Z" fill="#D97706" opacity="0.28" />
        <path d="M115 170 L205 170 L190 198 L130 198 Z" fill="#92400E" stroke="#451A03" strokeWidth="3" />
        <line x1="160" y1="118" x2="160" y2="170" stroke="#78350F" strokeWidth="4" />
        <path d="M160 122 L195 155 L160 162 Z" fill="#F8FAFC" />
        <ellipse cx="275" cy="338" rx="68" ry="36" fill="#0EA5E9" stroke="#38BDF8" strokeWidth="3" />
        <path d="M210 338 L175 312 L185 338 L175 364 Z" fill="#0284C7" />
        <circle cx="315" cy="328" r="4" fill="#0F172A" />
        <path d="M295 348 Q318 356 335 345" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M275 302 Q270 278 258 272 M275 302 Q284 278 295 272" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" fill="none" />
        <rect x="565" y="135" width="130" height="95" rx="6" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
        <rect x="565" y="122" width="22" height="16" fill="#D97706" />
        <rect x="601" y="122" width="22" height="16" fill="#D97706" />
        <rect x="637" y="122" width="22" height="16" fill="#D97706" />
        <rect x="673" y="122" width="22" height="16" fill="#D97706" />
        <path d="M615 230 L615 192 A16 16 0 0 1 647 192 L647 230 Z" fill="#78350F" />
        <path d="M545 365 L545 315" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="525" cy="312" rx="24" ry="13" fill="#22C55E" transform="rotate(-18 525 312)" />
        <ellipse cx="565" cy="312" rx="24" ry="13" fill="#16A34A" transform="rotate(18 565 312)" />
        <ellipse cx="545" cy="296" rx="22" ry="12" fill="#4ADE80" />
      </svg>
    );
  }

  if (episodeId === 'buen-samaritano') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
        <rect width="800" height="450" fill="#FDE68A" />
        <circle cx="130" cy="80" r="40" fill="#F59E0B" opacity="0.85" />
        {/* Colinas rocosas de Judea */}
        <path d="M0 240 L220 110 L460 250 Z" fill="#D97706" opacity="0.5" />
        <path d="M340 250 L620 100 L800 240 Z" fill="#B45309" opacity="0.45" />
        <path d="M0 230 Q400 200 800 235 L800 450 L0 450 Z" fill="#FCD34D" />
        {/* Camino sinuoso a Jericó */}
        <path d="M90 450 Q260 340 410 310 T710 220 L760 230 Q500 350 240 450 Z" fill="#92400E" opacity="0.65" />
        {/* Rocas del camino (x:22%, y:52%) */}
        <ellipse cx="175" cy="235" rx="28" ry="18" fill="#78716C" />
        <ellipse cx="205" cy="242" rx="20" ry="14" fill="#A8A29E" />
        {/* Vasija de aceite y vino (x:46%, y:68%) */}
        <ellipse cx="368" cy="308" rx="18" ry="24" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
        <rect x="360" y="278" width="16" height="8" fill="#C2410C" />
        {/* Cabalgadura / burro (x:68%, y:58%) */}
        <ellipse cx="545" cy="262" rx="34" ry="20" fill="#78350F" />
        <circle cx="578" cy="242" r="14" fill="#92400E" />
        <path d="M574 230 L570 212 M582 230 L586 212" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        <line x1="525" y1="278" x2="525" y2="305" stroke="#451A03" strokeWidth="5" />
        <line x1="565" y1="278" x2="565" y2="305" stroke="#451A03" strokeWidth="5" />
        {/* Mesón y Dos Monedas de Plata (x:84%, y:34%) */}
        <rect x="625" y="110" width="110" height="85" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
        <circle cx="662" cy="152" r="12" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
        <circle cx="690" cy="156" r="12" fill="#F1F5F9" stroke="#64748B" strokeWidth="2.5" />
      </svg>
    );
  }

  if (episodeId === 'calma-tormenta') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
        <defs>
          <linearGradient id="skyStorm" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="60%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#FEF08A" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#skyStorm)" />
        {/* Luz dorada despejando el cielo (x:78%, y:24%) */}
        <circle cx="630" cy="105" r="52" fill="#FDE047" opacity="0.9" />
        <polygon points="630,105 490,260 760,260" fill="#FEF9C3" opacity="0.28" />
        {/* Mar de Galilea */}
        <path d="M0 265 Q150 235 300 265 T600 265 T800 265 L800 450 L0 450 Z" fill="#0369A1" />
        <path d="M0 315 Q200 295 400 315 T800 315 L800 450 L0 450 Z" fill="#0284C7" />
        {/* Barca de madera (x:42%, y:66%) */}
        <path d="M170 265 L490 265 L445 335 L215 335 Z" fill="#92400E" stroke="#451A03" strokeWidth="4" />
        {/* Almohada en la popa (x:24%, y:64%) */}
        <rect x="185" y="275" width="42" height="22" rx="10" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
        {/* Mástil, vela y redes (x:56%, y:48%) */}
        <line x1="350" y1="140" x2="350" y2="265" stroke="#78350F" strokeWidth="6" />
        <path d="M350 148 Q435 190 420 250 L350 250 Z" fill="#F8FAFC" />
        <path d="M430 235 Q460 255 480 265" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="4 4" fill="none" />
      </svg>
    );
  }

  if (episodeId === 'jose-tunica') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
        <defs>
          <linearGradient id="skyJose" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#skyJose)" />
        {/* Pirámides y suelo egipcio */}
        <polygon points="560,250 670,115 780,250" fill="#F59E0B" opacity="0.5" />
        <rect x="0" y="250" width="800" height="200" fill="#FCD34D" />
        {/* Túnica bordada en terracota, azul real y dorado (x:20%, y:56%) */}
        <path d="M135 215 L185 215 L198 295 L122 295 Z" fill="#9A3412" />
        <path d="M148 215 L172 215 L176 295 L144 295 Z" fill="#1E3A8A" />
        <rect x="156" y="215" width="8" height="80" fill="#F59E0B" />
        <line x1="126" y1="275" x2="194" y2="275" stroke="#FDE68A" strokeWidth="3" strokeDasharray="6 4" />
        {/* Manojos de trigo del sueño (x:42%, y:34%) */}
        <ellipse cx="336" cy="155" rx="18" ry="38" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
        <line x1="318" y1="160" x2="354" y2="160" stroke="#92400E" strokeWidth="4" />
        {/* Pozo en el desierto (x:56%, y:74%) */}
        <ellipse cx="448" cy="335" rx="46" ry="20" fill="#1E293B" stroke="#78716C" strokeWidth="8" />
        {/* Graneros de Egipto (x:80%, y:52%) */}
        <path d="M580 265 A45 65 0 0 1 670 265 Z" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        <path d="M655 265 A45 65 0 0 1 745 265 Z" fill="#B45309" stroke="#78350F" strokeWidth="3" />
      </svg>
    );
  }

  // Escena 8: La Multiplicación de los Panes y Peces
  return (
    <svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
      <rect width="800" height="450" fill="#BAE6FD" />
      <circle cx="690" cy="75" r="36" fill="#FDE047" />
      {/* Lago de Galilea al fondo */}
      <rect x="0" y="185" width="800" height="90" fill="#0284C7" />
      {/* Colina verde (x:24%, y:38%) */}
      <path d="M0 220 Q260 145 540 235 T800 215 L800 450 L0 450 Z" fill="#22C55E" />
      <path d="M0 300 Q400 265 800 315 L800 450 L0 450 Z" fill="#16A34A" />
      {/* 5 Panes de cebada (x:46%, y:66%) */}
      <ellipse cx="348" cy="295" rx="16" ry="10" fill="#D97706" stroke="#92400E" strokeWidth="2" />
      <ellipse cx="376" cy="292" rx="16" ry="10" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
      <ellipse cx="362" cy="306" rx="16" ry="10" fill="#D97706" stroke="#92400E" strokeWidth="2" />
      <ellipse cx="390" cy="304" rx="16" ry="10" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
      <ellipse cx="335" cy="308" rx="15" ry="9" fill="#B45309" />
      {/* 2 Pececillos (x:62%, y:74%) */}
      <ellipse cx="485" cy="330" rx="20" ry="9" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
      <polygon points="465,330 455,323 455,337" fill="#0284C7" />
      <ellipse cx="515" cy="342" rx="20" ry="9" fill="#7DD3FC" stroke="#0369A1" strokeWidth="2" />
      <polygon points="495,342 485,335 485,349" fill="#0284C7" />
      {/* 12 Canastas llenas (x:82%, y:54%) */}
      <path d="M615 235 L655 235 L648 265 L622 265 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" />
      <path d="M665 235 L705 235 L698 265 L672 265 Z" fill="#D97706" stroke="#78350F" strokeWidth="2" />
      <circle cx="635" cy="232" r="10" fill="#FBBF24" />
      <circle cx="685" cy="232" r="10" fill="#FBBF24" />
    </svg>
  );
};

// ============================================================================
// 5. COMPONENTE PRINCIPAL DE LA APLICACIÓN
// ============================================================================
export default function App() {
  const [selectedAge, setSelectedAge] = useState('7-9');

  // Guardamos un objeto por episodio completado: { [episodeId]: { date, ageLabel } }
  const [earnedRewards, setEarnedRewards] = useState(() => {
    try {
      const saved = localStorage.getItem('lupi_earned_rewards_v2');
      if (saved) return JSON.parse(saved);
      // Migración si existía la lista anterior
      const legacy = localStorage.getItem('lupi_completed_episodes');
      if (legacy) {
        const ids = JSON.parse(legacy);
        const migrated = {};
        ids.forEach((id) => {
          migrated[id] = { date: new Date().toLocaleDateString('es-MX'), ageLabel: '7–9 años' };
        });
        return migrated;
      }
      return {};
    } catch {
      return {};
    }
  });

  // Navegación principal: 'map' | 'episode' | 'passport'
  const [view, setView] = useState('map');
  const [activeEpisodeId, setActiveEpisodeId] = useState('david-goliat');
  const [currentStep, setCurrentStep] = useState(1);

  // Estado por episodio en curso
  const [foundClues, setFoundClues] = useState([]);
  const [selectedClue, setSelectedClue] = useState(null);
  const [lupiPos, setLupiPos] = useState({ x: 50, y: 50 });
  const [bibleTab, setBibleTab] = useState('passage');
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [challengeDone, setChallengeDone] = useState(false);

  // Modales y notificaciones
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [selectedCardEpisode, setSelectedCardEpisode] = useState(null);
  const [packStage, setPackStage] = useState('sealed'); // 'sealed' | 'flipping' | 'revealed'
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });
  const [toast, setToast] = useState(null);

  const sceneRef = useRef(null);
  const cardModalRef = useRef(null);

  const activeEpisode = EPISODES_DATA.find((ep) => ep.id === activeEpisodeId) || EPISODES_DATA[0];
  const ageMeta = AGE_GROUPS.find((a) => a.id === selectedAge) || AGE_GROUPS[1];
  const completedCount = Object.keys(earnedRewards).length;

  useEffect(() => {
    try {
      localStorage.setItem('lupi_earned_rewards_v2', JSON.stringify(earnedRewards));
    } catch {
      // Ignorar errores de almacenamiento privado
    }
  }, [earnedRewards]);

  const showToastMessage = (text, icon = '🔍') => {
    setToast({ text, icon });
    setTimeout(() => setToast(null), 3500);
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
    setChallengeDone(Boolean(earnedRewards[episodeId]));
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

  // Cálculo de aprobación de Trivia (Debe acertar 3/3 para pasar al Paso 5)
  const currentQuizList = activeEpisode.quiz[selectedAge] || activeEpisode.quiz['7-9'];
  const quizScore = currentQuizList.reduce(
    (acc, item, idx) => (quizAnswers[idx] === item.answer ? acc + 1 : acc),
    0
  );
  const isQuizPassed = quizSubmitted && quizScore === currentQuizList.length;

  // Completar el reto y desbloquear insignia + tarjeta coleccionable
  const handleCompleteEpisode = () => {
    if (!isQuizPassed && !earnedRewards[activeEpisode.id]) {
      showToastMessage('Primero debes aprobar la Trivia (Paso 4) sin errores.', '⚠️');
      setCurrentStep(4);
      return;
    }
    setChallengeDone(true);
    const today = new Date().toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    setEarnedRewards((prev) => ({
      ...prev,
      [activeEpisode.id]: prev[activeEpisode.id] || {
        date: today,
        ageLabel: ageMeta.label
      }
    }));
    showToastMessage(
      `¡Insignia "${activeEpisode.badge.name}" y Tarjeta de ${activeEpisode.characterCard.name} desbloqueadas!`,
      '🏅'
    );
    // Abrir automáticamente el sobre sorpresa estilo carta coleccionable
    setPackStage('sealed');
    setCardTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
    setSelectedCardEpisode(activeEpisode);
  };

  // Control de brillo holográfico e inclinación 3D al mover dedo o mouse sobre la tarjeta
  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    setCardTilt({
      x: (0.5 - py) * 18,
      y: (px - 0.5) * 18,
      glareX: Math.round(px * 100),
      glareY: Math.round(py * 100)
    });
  };

  const resetCardPointer = () => {
    setCardTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
  };

  // Descargar tarjeta coleccionable como imagen PNG usando Canvas
  const handleDownloadCardPNG = (ep) => {
    if (!cardModalRef.current) return;
    const svgEl = cardModalRef.current.querySelector('svg');
    if (!svgEl) return;

    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 880;
    const ctx = canvas.getContext('2d');

    // Fondo de tarjeta
    const grad = ctx.createLinearGradient(0, 0, 640, 880);
    grad.addColorStop(0, '#065F46');
    grad.addColorStop(1, '#0F172A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 640, 880);

    // Marco dorado
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 16;
    ctx.strokeRect(24, 24, 592, 832);

    // Encabezado
    ctx.fillStyle = '#FDE68A';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`AVENTURA CON LUPI • EPISODIO ${ep.number}`, 320, 76);

    // Convertir SVG del retrato a imagen
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      ctx.drawImage(img, 180, 115, 280, 280);
      URL.revokeObjectURL(url);

      // Nombre y título
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 40px sans-serif';
      ctx.fillText(ep.characterCard.name, 320, 455);

      ctx.fillStyle = '#34D399';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(ep.characterCard.title, 320, 495);

      // Virtud
      ctx.fillStyle = '#FEF3C7';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(`Virtud: ${ep.characterCard.virtue}`, 320, 550);

      // Versículo
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'italic 20px sans-serif';
      ctx.fillText(ep.characterCard.verse, 320, 610);

      // Sello de certificación
      const rewardInfo = earnedRewards[ep.id];
      ctx.fillStyle = '#FBBF24';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(`🏅 Insignia: ${ep.badge.name}`, 320, 720);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '18px sans-serif';
      ctx.fillText(
        `Certificado ${ep.badge.code} • ${rewardInfo ? rewardInfo.date : ''}`,
        320,
        765
      );

      const link = document.createElement('a');
      link.download = `Tarjeta_${ep.characterCard.heroId}_Lupi.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToastMessage('¡Tarjeta descargada en formato PNG!', '📥');
    };
    img.src = url;
  };

  // ==========================================================================
  // RENDERIZADO PRINCIPAL
  // ==========================================================================
  return (
    <div className="min-h-screen bg-[#F5F7F2] text-slate-800 flex flex-col font-sans">
      {/* HEADER GLOBAL */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-emerald-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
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
              <span className="hidden md:inline">Insignias y Tarjetas</span>
              <span className="bg-amber-200/80 text-amber-950 px-1.5 py-0.5 rounded-full text-xs">
                {completedCount}/{EPISODES_DATA.length}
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

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 py-6 sm:py-8">
        {/* ==================================================================
            VISTA 1: MAPA DE AVENTURAS (8 EPISODIOS COMPLETOS)
            ================================================================== */}
        {view === 'map' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 rounded-3xl p-6 sm:p-9 text-white shadow-xl relative overflow-hidden">
              <div className="grid md:grid-cols-12 gap-6 items-center relative z-10">
                <div className="md:col-span-7 space-y-3">
                  <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold text-amber-300">
                    <Compass className="w-4 h-4" /> Mapa de 8 Expediciones Bíblicas
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                    ¡Explora la Biblia junto a Lupi y su pandilla!
                  </h2>
                  <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                    Completa cada aventura y aprueba su Trivia para ganar{' '}
                    <strong>Insignias Oficiales</strong> y desbloquear las{' '}
                    <strong>8 Tarjetas Coleccionables</strong> de los protagonistas bíblicos.
                  </p>
                </div>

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

            {/* Catálogo de 8 Episodios */}
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                  2. Elige tu Misión ({EPISODES_DATA.length} Capítulos Disponibles)
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {EPISODES_DATA.map((ep) => {
                  const isDone = Boolean(earnedRewards[ep.id]);
                  return (
                    <div
                      key={ep.id}
                      className="bg-white rounded-3xl overflow-hidden shadow-md border-2 border-emerald-100 hover:border-emerald-400 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="relative h-40 overflow-hidden bg-slate-100">
                          <EpisodeSceneIllustration episodeId={ep.id} />
                          <div className="absolute top-3 left-3 bg-slate-900/75 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                            Capítulo {ep.number}
                          </div>
                          {isDone && (
                            <div className="absolute top-3 right-3 bg-amber-400 text-amber-950 text-xs font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Logrado
                            </div>
                          )}
                        </div>

                        <div className="p-4 space-y-2">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
                              {ep.scripture}
                            </span>
                            <span className="text-[11px] font-semibold text-amber-700">
                              🏅 {ep.badge.name}
                            </span>
                          </div>
                          <h4 className="text-lg font-extrabold text-slate-900 leading-snug">
                            {ep.title}
                          </h4>
                          <p className="text-xs text-slate-600">{ep.subtitle}</p>
                        </div>
                      </div>

                      <div className="p-4 pt-0">
                        <button
                          onClick={() => handleStartEpisode(ep.id)}
                          className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow transition flex items-center justify-center gap-2 group-hover:translate-y-[-1px]"
                        >
                          <Search className="w-4 h-4" />
                          <span>{isDone ? 'Repasar Capítulo' : 'Comenzar Aventura'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================
            VISTA 2: PASAPORTE DE INSIGNIAS Y TARJETAS COLECCIONABLES
            ================================================================== */}
        {view === 'passport' && (
          <div className="space-y-8">
            {/* SECCIÓN A: INSIGNIAS OFICIALES ESTILO CERTIFICACIÓN */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-amber-200 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-center gap-4">
                  <CharacterAvatar character="nutria" className="w-16 h-16" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">
                      Credenciales Digitales • {completedCount} de {EPISODES_DATA.length} obtenidas
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                      Insignias Oficiales de Explorador
                    </h2>
                    <p className="text-sm text-slate-600">
                      Aprueba la trivia y completa el reto de cada capítulo para certificar tu insignia.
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

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {EPISODES_DATA.map((ep) => {
                  const reward = earnedRewards[ep.id];
                  const unlocked = Boolean(reward);
                  return (
                    <div
                      key={ep.badge.id}
                      className={`rounded-3xl p-5 border-2 text-center transition-all relative overflow-hidden ${
                        unlocked
                          ? 'bg-gradient-to-b from-amber-50 via-white to-emerald-50/40 border-amber-400 shadow-md'
                          : 'bg-slate-50 border-dashed border-slate-300 opacity-75'
                      }`}
                    >
                      {/* Sello estilo Google Badge */}
                      <div className="relative w-24 h-24 mx-auto mb-3 flex items-center justify-center">
                        <div
                          className={`w-20 h-20 rounded-full flex items-center justify-center border-4 shadow-md ${
                            unlocked
                              ? `bg-gradient-to-br ${ep.badge.color} border-amber-200 text-white`
                              : 'bg-slate-200 border-slate-300 text-slate-400'
                          }`}
                        >
                          {unlocked ? (
                            <Award className="w-10 h-10" />
                          ) : (
                            <Lock className="w-8 h-8" />
                          )}
                        </div>
                        {unlocked && (
                          <div className="absolute -bottom-1 bg-emerald-700 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-white shadow">
                            VERIFICADA
                          </div>
                        )}
                      </div>

                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        {ep.badge.code}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                        {ep.badge.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5">{ep.badge.description}</p>

                      {unlocked ? (
                        <div className="mt-4 pt-3 border-t border-amber-200/70 space-y-1">
                          <div className="text-[11px] font-bold text-emerald-800 flex items-center justify-center gap-1">
                            <Calendar className="w-3 h-3" /> Obtenida: {reward.date}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Nivel: {reward.ageLabel}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-4">
                          <button
                            onClick={() => handleStartEpisode(ep.id)}
                            className="text-xs font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-full transition"
                          >
                            Completar Cap. {ep.number} →
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECCIÓN B: ÁLBUM DE TARJETAS COLECCIONABLES DE PERSONAJES BÍBLICOS */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-emerald-200 space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  Álbum Coleccionable • 8 Protagonistas
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Tarjetas de Personajes Bíblicos
                </h2>
                <p className="text-sm text-slate-600">
                  Cada insignia desbloquea la tarjeta ilustrada del héroe de ese capítulo. ¡Haz clic en una tarjeta desbloqueada para verla en grande y descargarla!
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
                {EPISODES_DATA.map((ep) => {
                  const unlocked = Boolean(earnedRewards[ep.id]);
                  return (
                    <div
                      key={ep.characterCard.heroId}
                      onClick={() => {
                        if (unlocked) {
                          setPackStage('revealed');
                          setCardTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
                          setSelectedCardEpisode(ep);
                        }
                      }}
                      className={`rounded-3xl p-4 border-4 transition-all flex flex-col items-center text-center ${
                        unlocked
                          ? `bg-gradient-to-b ${ep.characterCard.accent} text-white border-amber-300 shadow-lg cursor-pointer hover:scale-[1.03]`
                          : 'bg-slate-100 border-slate-300 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="w-full flex justify-between items-center text-[10px] font-extrabold opacity-90 mb-2">
                        <span>CAP. {ep.number}</span>
                        <span>{unlocked ? '★ DESBLOQUEADA' : '🔒 BLOQUEADA'}</span>
                      </div>

                      {unlocked ? (
                        <>
                          <BiblicalHeroPortrait
                            heroId={ep.characterCard.heroId}
                            className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md my-1"
                          />
                          <h4 className="font-extrabold text-base mt-2 leading-tight">
                            {ep.characterCard.name}
                          </h4>
                          <span className="text-[11px] bg-white/20 px-2.5 py-0.5 rounded-full mt-1 font-semibold">
                            {ep.characterCard.virtue}
                          </span>
                          <span className="mt-3 text-[11px] font-bold underline text-amber-200">
                            Ver y Descargar
                          </span>
                        </>
                      ) : (
                        <div className="py-8 flex flex-col items-center justify-center space-y-2">
                          <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center">
                            <Lock className="w-8 h-8 text-slate-400" />
                          </div>
                          <p className="text-xs font-bold text-slate-500">
                            Personaje Oculto #{ep.number}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Gana la insignia "{ep.badge.name}"
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================
            VISTA 3: FLUJO INTERACTIVO DE 5 PASOS POR EPISODIO
            ================================================================== */}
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
                      Capítulo {activeEpisode.number} • {activeEpisode.scripture}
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

              {/* 5 Botones de etapa (Paso 5 bloqueado si no aprobó la Trivia) */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {[
                  { num: 1, label: 'Explora', icon: Search },
                  { num: 2, label: 'Biblia', icon: BookOpen },
                  { num: 3, label: 'Reflexión', icon: Heart },
                  { num: 4, label: 'Trivia', icon: HelpCircle },
                  { num: 5, label: 'Insignia', icon: Award }
                ].map((step) => {
                  const Icon = step.icon;
                  const active = currentStep === step.num;
                  const passed = currentStep > step.num;
                  const isStep5Locked =
                    step.num === 5 && !isQuizPassed && !earnedRewards[activeEpisode.id];

                  return (
                    <button
                      key={step.num}
                      disabled={isStep5Locked}
                      onClick={() => setCurrentStep(step.num)}
                      className={`py-2 px-1 sm:px-3 rounded-2xl flex flex-col sm:flex-row items-center justify-center gap-1 text-xs font-bold transition ${
                        active
                          ? 'bg-emerald-600 text-white shadow'
                          : isStep5Locked
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-60'
                          : passed
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {isStep5Locked ? (
                        <Lock className="w-3.5 h-3.5" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                      <span>{step.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CONTENIDO DE CADA PASO */}
            <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border-2 border-emerald-100">
              {/* PASO 1: EXPLORA CON LUPI */}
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
                          Toca los <strong>4 puntos brillantes</strong> en el paisaje para descubrir pistas ocultas.
                        </p>
                      </div>
                    </div>
                    <div className="bg-amber-50 border border-amber-300 px-4 py-2 rounded-2xl text-sm font-extrabold text-amber-900 shrink-0">
                      Pistas: {foundClues.length} / {activeEpisode.clues.length}
                    </div>
                  </div>

                  <div
                    ref={sceneRef}
                    onMouseMove={handleSceneMove}
                    onTouchMove={handleSceneMove}
                    className="relative w-full aspect-[16/9] max-h-[420px] rounded-3xl overflow-hidden border-4 border-emerald-200 shadow-inner cursor-crosshair"
                  >
                    <EpisodeSceneIllustration episodeId={activeEpisode.id} />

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

                    <div
                      style={{ left: `${lupiPos.x}%`, top: `${lupiPos.y}%` }}
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-16 h-16 transition-all duration-75 drop-shadow-xl hidden sm:block"
                    >
                      <CharacterAvatar character="lupi" className="w-full h-full" />
                    </div>
                  </div>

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

              {/* PASO 2: ABRE LA BIBLIA */}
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

              {/* PASO 3: REFLEXIÓN */}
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

              {/* PASO 4: TRIVIA CON VALIDACIÓN ESTRICTA */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-4">
                      <CharacterAvatar character="colibri" className="w-16 h-16 shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                          Guía del Colibrí Curioso • Aprobación Requerida (3/3)
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                          Paso 4: Comprueba lo aprendido
                        </h3>
                      </div>
                    </div>

                    {quizSubmitted && (
                      <div
                        className={`px-4 py-2 rounded-2xl font-extrabold text-sm ${
                          isQuizPassed
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-rose-100 text-rose-900'
                        }`}
                      >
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

                  {/* Acciones de Trivia: Si falla, obliga a reintentar o volver al inicio */}
                  {!quizSubmitted ? (
                    <button
                      disabled={Object.keys(quizAnswers).length < currentQuizList.length}
                      onClick={() => {
                        setQuizSubmitted(true);
                        if (quizScore === currentQuizList.length) {
                          showToastMessage(
                            '¡Excelente! Aprobaste al 100%. Ya puedes reclamar tu insignia.',
                            '🎉'
                          );
                        } else {
                          showToastMessage(
                            '¡Casi! Necesitas acertar las 3 preguntas para ganar tu insignia.',
                            '🐦'
                          );
                        }
                      }}
                      className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-sm shadow transition"
                    >
                      Verificar Mis Respuestas
                    </button>
                  ) : isQuizPassed ? (
                    <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                        <div>
                          <h4 className="font-extrabold text-emerald-950">
                            ¡Misión Aprobada con Éxito!
                          </h4>
                          <p className="text-xs sm:text-sm text-emerald-800">
                            Has demostrado dominar la historia. Avanza al Paso 5 para reclamar tu insignia y tu tarjeta de personaje.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setCurrentStep(5)}
                        className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow shrink-0"
                      >
                        Ir por mi Insignia →
                      </button>
                    </div>
                  ) : (
                    <div className="bg-rose-50 border-2 border-rose-300 rounded-3xl p-5 space-y-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-7 h-7 text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-extrabold text-rose-950 text-base">
                            ¡Buen intento! Pero aún no puedes reclamar la insignia
                          </h4>
                          <p className="text-sm text-rose-800 mt-1">
                            Obtuviste <strong>{quizScore} de {currentQuizList.length}</strong> aciertos. Para ganar tu insignia oficial y la tarjeta de <strong>{activeEpisode.characterCard.name}</strong>, necesitas acertar todas las preguntas.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-1">
                        <button
                          onClick={() => handleStartEpisode(activeEpisode.id)}
                          className="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow flex items-center gap-2 transition"
                        >
                          <ArrowLeft className="w-4 h-4" /> Volver al inicio del capítulo
                        </button>
                        <button
                          onClick={() => {
                            setQuizAnswers({});
                            setQuizSubmitted(false);
                          }}
                          className="px-5 py-3 rounded-2xl bg-white hover:bg-rose-100 text-rose-900 border-2 border-rose-300 font-bold text-sm flex items-center gap-2 transition"
                        >
                          <RotateCcw className="w-4 h-4" /> Reintentar Trivia ahora
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* PASO 5: RETO, INSIGNIA OFICIAL Y TARJETA DE PERSONAJE */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <CharacterAvatar character="ajolote" className="w-16 h-16 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-pink-700 bg-pink-100 px-2.5 py-0.5 rounded-full">
                        Guía del Ajolote Rosa y la Nutria
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                        Paso 5: Reto Final, Insignia y Tarjeta
                      </h3>
                    </div>
                  </div>

                  <div className="bg-pink-50 border-2 border-pink-200 rounded-3xl p-6 space-y-5">
                    <div>
                      <h4 className="font-extrabold text-pink-950 text-base">
                        🎯 Misión práctica de la semana ({ageMeta.label}):
                      </h4>
                      <p className="text-slate-800 text-base sm:text-lg leading-relaxed mt-1">
                        {activeEpisode.challenge[selectedAge]}
                      </p>
                    </div>

                    {!challengeDone ? (
                      <button
                        onClick={handleCompleteEpisode}
                        className="px-6 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm sm:text-base shadow-lg transition flex items-center gap-2"
                      >
                        <Award className="w-5 h-5" />
                        <span>¡Acepto el reto y reclamo mi Insignia y Tarjeta!</span>
                      </button>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-5 pt-2">
                        {/* Recompensa 1: Insignia Oficial */}
                        <div className="bg-white rounded-3xl p-5 border-2 border-amber-400 flex flex-col items-center text-center shadow-sm">
                          <div
                            className={`w-20 h-20 rounded-full bg-gradient-to-br ${activeEpisode.badge.color} text-white flex items-center justify-center shadow-md mb-3 border-4 border-amber-200`}
                          >
                            <Award className="w-10 h-10" />
                          </div>
                          <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                            INSIGNIA CERTIFICADA • {activeEpisode.badge.code}
                          </span>
                          <h5 className="text-xl font-extrabold text-slate-900 mt-2">
                            {activeEpisode.badge.name}
                          </h5>
                          <p className="text-xs text-slate-600 mt-1">
                            {activeEpisode.badge.description}
                          </p>
                          <button
                            onClick={() => setView('passport')}
                            className="mt-4 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold"
                          >
                            Ver todas mis Insignias →
                          </button>
                        </div>

                        {/* Recompensa 2: Tarjeta Coleccionable del Personaje */}
                        <div
                          className={`rounded-3xl p-5 border-4 border-amber-300 bg-gradient-to-b ${activeEpisode.characterCard.accent} text-white flex flex-col items-center text-center shadow-lg`}
                        >
                          <span className="text-[11px] font-extrabold bg-white/20 px-3 py-0.5 rounded-full mb-2">
                            ★ TARJETA DE PERSONAJE DESBLOQUEADA
                          </span>
                          <BiblicalHeroPortrait
                            heroId={activeEpisode.characterCard.heroId}
                            className="w-24 h-24 drop-shadow-md"
                          />
                          <h5 className="text-xl font-extrabold mt-2">
                            {activeEpisode.characterCard.name}
                          </h5>
                          <p className="text-xs text-amber-200 font-semibold">
                            {activeEpisode.characterCard.title} • {activeEpisode.characterCard.virtue}
                          </p>
                          <button
                            onClick={() => {
                              setPackStage('sealed');
                              setCardTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
                              setSelectedCardEpisode(activeEpisode);
                            }}
                            className="mt-4 px-4 py-2 rounded-xl bg-white text-slate-900 hover:bg-amber-100 text-xs font-extrabold shadow"
                          >
                            Abrir Sobre Sorpresa ✨
                          </button>
                        </div>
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
                  disabled={
                    currentStep === 4 && !isQuizPassed && !earnedRewards[activeEpisode.id]
                  }
                  onClick={() => setCurrentStep((s) => Math.min(5, s + 1))}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold shadow flex items-center gap-2 transition"
                >
                  <span>
                    {currentStep === 4 && !isQuizPassed && !earnedRewards[activeEpisode.id]
                      ? 'Aprueba la Trivia (3/3)'
                      : 'Siguiente Paso'}
                  </span>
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
          MODAL INTERACTIVO DE SOBRE SORPRESA + CARTA 3D HOLOGRÁFICA
          ==================================================================== */}
      {selectedCardEpisode && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <style>{`
            .card-perspective { perspective: 1200px; }
            .card-inner-3d {
              transform-style: preserve-3d;
              transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .card-face { backface-visibility: hidden; }
            .card-back-face { transform: rotateY(180deg); }
          `}</style>

          <div className="max-w-sm w-full space-y-4">
            {/* ETAPA 1: SOBRE DORADO SELLADO (Toca para abrir) */}
            {packStage === 'sealed' && (
              <button
                onClick={() => {
                  setPackStage('flipping');
                  setTimeout(() => setPackStage('revealed'), 650);
                }}
                className="w-full aspect-[3/4.3] rounded-[2rem] p-6 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 border-4 border-amber-100 shadow-[0_0_50px_rgba(251,191,36,0.45)] flex flex-col items-center justify-between text-center relative overflow-hidden group cursor-pointer active:scale-95 transition-transform"
              >
                {/* Franja superior dentada del sobre */}
                <div className="w-full border-b-2 border-dashed border-amber-900/40 pb-3 flex items-center justify-between text-xs font-black text-amber-950 tracking-widest">
                  <span>EDICIÓN EXPLORADOR</span>
                  <span>00{selectedCardEpisode.number} / 008</span>
                </div>

                {/* Emblema central de Lupi y la Brújula */}
                <div className="my-auto space-y-4">
                  <div className="w-28 h-28 mx-auto rounded-full bg-emerald-900 border-4 border-amber-200 p-2 shadow-xl group-hover:scale-110 transition-transform">
                    <CharacterAvatar character="lupi" className="w-full h-full" />
                  </div>
                  <div className="bg-emerald-950/85 text-amber-200 px-5 py-2.5 rounded-2xl border border-amber-300/50 shadow-lg">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                      Aventura con Lupi
                    </p>
                    <h3 className="text-xl font-black text-white mt-0.5">
                      SOBRE DE RECOMPENSA
                    </h3>
                  </div>
                </div>

                {/* Indicador inferior pulsante */}
                <div className="w-full pt-3 border-t-2 border-dashed border-amber-900/40">
                  <span className="inline-block bg-white text-amber-950 font-black text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-md animate-bounce">
                    ✨ Toca para abrir paquete ✨
                  </span>
                </div>
              </button>
            )}

            {/* ETAPA 2 Y 3: GIRO 3D Y TARJETA HOLOGRÁFICA INTERACTIVA */}
            {packStage !== 'sealed' && (
              <div className="card-perspective">
                <div
                  onMouseMove={handleCardPointerMove}
                  onTouchMove={handleCardPointerMove}
                  onMouseLeave={resetCardPointer}
                  onTouchEnd={resetCardPointer}
                  style={{
                    transform:
                      packStage === 'flipping'
                        ? 'rotateY(180deg) scale(0.95)'
                        : `rotateX(${cardTilt.x}deg) rotateY(${cardTilt.y}deg)`
                  }}
                  className="card-inner-3d relative w-full"
                >
                  {/* CARA FRONTAL: TARJETA CON MARCO HOLOGRÁFICO FOIL */}
                  <div
                    ref={cardModalRef}
                    className="card-face rounded-[2rem] p-2 bg-gradient-to-tr from-amber-300 via-cyan-300 to-fuchsia-400 shadow-[0_0_45px_rgba(251,191,36,0.4)] relative overflow-hidden"
                  >
                    {/* Brillo holográfico dinámico que sigue el dedo/mouse */}
                    <div
                      style={{
                        background: `radial-gradient(circle at ${cardTilt.glareX}% ${cardTilt.glareY}%, rgba(255,255,255,0.42), transparent 60%)`
                      }}
                      className="pointer-events-none absolute inset-0 z-20 mix-blend-overlay"
                    />

                    <div
                      className={`rounded-[1.65rem] p-5 bg-gradient-to-b ${selectedCardEpisode.characterCard.accent} text-white text-center relative overflow-hidden border-2 border-white/40`}
                    >
                      {/* Encabezado estilo carta coleccionable */}
                      <div className="flex items-center justify-between text-xs font-black text-amber-200 mb-3">
                        <span className="bg-black/30 px-2.5 py-1 rounded-full">
                          PRINCIPAL • 00{selectedCardEpisode.number}
                        </span>
                        <span className="bg-black/30 px-2.5 py-1 rounded-full">
                          {selectedCardEpisode.badge.code}
                        </span>
                      </div>

                      {/* Retrato con relieve */}
                      <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 border-2 border-amber-200/50 inline-block mx-auto shadow-inner">
                        <BiblicalHeroPortrait
                          heroId={selectedCardEpisode.characterCard.heroId}
                          className="w-36 h-36 mx-auto drop-shadow-[0_10px_12px_rgba(0,0,0,0.4)]"
                        />
                      </div>

                      <h3 className="text-2xl font-black mt-3 tracking-tight">
                        {selectedCardEpisode.characterCard.name}
                      </h3>
                      <p className="text-sm font-bold text-amber-200">
                        {selectedCardEpisode.characterCard.title}
                      </p>

                      <div className="mt-2.5 inline-block bg-black/30 px-3.5 py-1 rounded-full text-xs font-bold border border-white/15">
                        ✨ Virtud: {selectedCardEpisode.characterCard.virtue}
                      </div>

                      <p className="mt-3 text-xs sm:text-sm italic bg-white/10 p-3 rounded-2xl border border-white/20">
                        {selectedCardEpisode.characterCard.verse}
                      </p>

                      <div className="mt-4 pt-3 border-t border-white/25 flex items-center justify-between text-[11px] font-bold text-amber-100">
                        <span>🏅 {selectedCardEpisode.badge.name}</span>
                        <span>{earnedRewards[selectedCardEpisode.id]?.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* REVERSO DORADO DE LA CARTA (Visible durante el giro 3D) */}
                  <div className="card-face card-back-face absolute inset-0 rounded-[2rem] bg-gradient-to-b from-emerald-900 to-slate-950 border-4 border-amber-400 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-24 h-24 rounded-full border-4 border-amber-400 p-2 bg-emerald-800">
                      <CharacterAvatar character="lupi" className="w-full h-full" />
                    </div>
                    <p className="mt-3 text-amber-300 font-black tracking-widest text-sm">
                      AVENTURA CON LUPI
                    </p>
                    <p className="text-xs text-emerald-200">TARJETA COLECCIONABLE</p>
                  </div>
                </div>
              </div>
            )}

            {/* Botones de acción inferiores del modal */}
            <div className="flex gap-2.5">
              {packStage === 'revealed' && (
                <>
                  <button
                    onClick={() => handleDownloadCardPNG(selectedCardEpisode)}
                    className="flex-1 py-3 px-4 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold text-sm shadow-lg flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Guardar PNG
                  </button>
                  <button
                    onClick={() => setPackStage('sealed')}
                    className="py-3 px-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs shadow"
                    title="Volver a abrir el sobre"
                  >
                    🔄 Sobre
                  </button>
                </>
              )}
              <button
                onClick={() => setSelectedCardEpisode(null)}
                className={`${
                  packStage === 'sealed' ? 'w-full' : ''
                } py-3 px-5 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm shadow`}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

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