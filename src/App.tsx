import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  User, ShoppingBag, Menu, X, Heart, Star, 
  Sparkles, ArrowRight, Calculator, PawPrint, 
  Leaf, Stethoscope, CheckCircle2, Calendar, MapPin, SlidersHorizontal, Truck,
  ChevronDown, ChevronUp, ShieldCheck, BookOpen, Phone, Mail, Utensils, HelpCircle
} from 'lucide-react';

// --- ÍCONO OFICIAL DE WHATSAPP ---
const WhatsAppIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 29.02l6.796-1.782a12.74 12.74 0 0 0 6.108 1.56h.006c7.058 0 12.798-5.74 12.798-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.436h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-4.032 1.058 1.076-3.932-.252-.402a10.593 10.593 0 0 1-1.626-5.648c0-5.864 4.772-10.636 10.64-10.636 2.84 0 5.51 1.108 7.518 3.118a10.566 10.566 0 0 1 3.114 7.522c0 5.866-4.772 10.632-10.636 10.632zm5.836-7.966c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.212.32-.824 1.04-1.01 1.254-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.186.212-.32.32-.532.106-.214.052-.4-.028-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.212 0-.558.08-.85.4-.294.32-1.118 1.092-1.118 2.664s1.144 3.09 1.304 3.304c.16.212 2.252 3.438 5.456 4.822.762.328 1.356.526 1.82.672.766.244 1.462.21 2.012.128.614-.092 1.892-.774 2.158-1.52.266-.746.266-1.386.186-1.52-.08-.132-.292-.212-.612-.372z" />
  </svg>
);

// --- TYPES & INTERFACES ---
export interface RecetaPlan {
  id: number;
  name: string;
  shortName: string;
  category: string;
  rating: number;
  reviews: number;
  image: string;
  badge: string;
  badgeBg: string;
  flavorTag: string;
  ingredients: string;
  cookingHighlight: string;
  proteinType: 'pollo' | 'pavo' | 'cordero';
}

export interface PrecioGramaje {
  gramaje: number;
  label: string;
  especie: 'perro' | 'gato';
  plan7: number;
  plan14: number;
  plan28: number;
  personalizado28: number | null;
}

export interface TamanoPerroCategoria {
  id: 'mini' | 'pequeno' | 'mediano' | 'grande';
  titulo: string;
  rangoPeso: string;
  descripcion: string;
  image: string;
  gramajesRecomendados: number[];
}

export interface MascotaCalculadora {
  nombre: string;
  distrito: string;
  especie: 'perro' | 'gato';
  edad: 'cachorro' | 'adulto' | 'senior';
  peso: number | '';
  actividad: 'baja' | 'moderada' | 'alta';
  condicion: 'bajo' | 'ideal' | 'sobrepeso';
}

// --- DATOS REALES DEL CLIENTE ---
const RECETAS: RecetaPlan[] = [
  {
    id: 1,
    name: 'Receta de Pavo & Verduras',
    shortName: 'Pavo',
    category: 'Proteína Magra • Alta Digestibilidad',
    rating: 4.9,
    reviews: 142,
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=600',
    badge: 'MÁS VENDIDO',
    badgeBg: 'bg-[#EC2CC2]', 
    flavorTag: 'Pavo seleccionado, vegetales frescos y avena',
    ingredients: 'Carne de pavo, menudencia balanceada, espinaca, vegetales frescos y avena.',
    cookingHighlight: 'Ideal para digestiones sensibles y control de peso gracias a su proteína magra de pavo.',
    proteinType: 'pavo'
  },
  {
    id: 2,
    name: 'Receta de Pollo Clásica',
    shortName: 'Pollo',
    category: 'Nutrición Diaria Balanceada',
    rating: 4.8,
    reviews: 118,
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600',
    badge: 'FÓRMULA CLÁSICA',
    badgeBg: 'bg-[#FE4811]', 
    flavorTag: 'Pollo fresco, zanahoria, zapallo y avena',
    ingredients: 'Pollo fresco, menudencia balanceada, espinaca, zanahoria, zapallo y avena.',
    cookingHighlight: 'Receta equilibrada para el día a día, cocida al vapor para conservar sus nutrientes.',
    proteinType: 'pollo'
  },
  {
    id: 3,
    name: 'Mix Cordero & Cerdo Gourmet',
    shortName: 'Mix Cordero & Cerdo',
    category: 'Doble Proteína Especial',
    rating: 5.0,
    reviews: 87,
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600',
    badge: 'DOBLE PROTEÍNA',
    badgeBg: 'bg-[#8247AF]', 
    flavorTag: 'Cordero, cerdo magro y vegetales frescos',
    ingredients: 'Carne de cordero, cerdo magro, menudencia balanceada, espinaca, vegetales y avena.',
    cookingHighlight: 'Alta palatabilidad y aporte energético superior para perros exigentes o muy activos.',
    proteinType: 'cordero'
  }
];

const PLANES_PRECIOS: PrecioGramaje[] = [
  { gramaje: 200, label: '200g', especie: 'perro', plan7: 65, plan14: 100, plan28: 190, personalizado28: 220 },
  { gramaje: 250, label: '250g', especie: 'perro', plan7: 70, plan14: 110, plan28: 210, personalizado28: 240 },
  { gramaje: 300, label: '300g', especie: 'perro', plan7: 83, plan14: 135, plan28: 260, personalizado28: 290 },
  { gramaje: 450, label: '450g', especie: 'perro', plan7: 95, plan14: 160, plan28: 310, personalizado28: 340 },
  { gramaje: 700, label: '700g', especie: 'perro', plan7: 120, plan14: 210, plan28: 410, personalizado28: 440 },
  { gramaje: 900, label: '900g', especie: 'perro', plan7: 145, plan14: 260, plan28: 500, personalizado28: 530 },
  { gramaje: 1200, label: '1200g', especie: 'perro', plan7: 165, plan14: 300, plan28: 580, personalizado28: 610 },
  { gramaje: 1400, label: '1400g', especie: 'perro', plan7: 190, plan14: 350, plan28: 680, personalizado28: 710 },
  { gramaje: 1600, label: '1600g', especie: 'perro', plan7: 205, plan14: 380, plan28: 740, personalizado28: 770 },
  { gramaje: 1800, label: '1800g', especie: 'perro', plan7: 215, plan14: 400, plan28: 780, personalizado28: 810 },
  { gramaje: 180, label: 'Gato (180g)', especie: 'gato', plan7: 75, plan14: 120, plan28: 200, personalizado28: null }
];

const CATEGORIAS_TAMANO_PERRO: TamanoPerroCategoria[] = [
  {
    id: 'mini',
    titulo: 'Mini',
    rangoPeso: 'Hasta 3 kg',
    descripcion: 'Raciones ligeras ideales para razas toy o cachorros mini.',
    image: 'https://images.unsplash.com/photo-1610041518868-f9284e7eecfe?auto=format&fit=crop&q=80&w=500',
    gramajesRecomendados: [200]
  },
  {
    id: 'pequeno',
    titulo: 'Pequeño',
    rangoPeso: '4 a 9 kg',
    descripcion: 'Porciones exactas para perros pequeños con actividad baja a alta.',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=500',
    gramajesRecomendados: [200, 250, 300]
  },
  {
    id: 'mediano',
    titulo: 'Mediano',
    rangoPeso: '10 a 16 kg',
    descripcion: 'Planes equilibrados para perros medianos en crecimiento o adultos.',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=500',
    gramajesRecomendados: [300, 450, 700]
  },
  {
    id: 'grande',
    titulo: 'Grande',
    rangoPeso: '17 kg a más',
    descripcion: 'Alto aporte proteico para razas grandes y perros deportistas.',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=500',
    gramajesRecomendados: [700, 900, 1200, 1400, 1600, 1800]
  }
];

const ZONAS_DELIVERY = [
  {
    dia: 'Lunes y Jueves',
    color: 'bg-[#1E293B] text-white',
    distritos: ['Callao', 'La Perla', 'Bellavista', 'La Punta', 'Breña', 'San Miguel', 'Magdalena', 'Pueblo Libre', 'Jesús María', 'Lince', 'San Juan de Miraflores', 'Villa El Salvador', 'Villa María del Triunfo', 'Cercado de Lima']
  },
  {
    dia: 'Martes',
    color: 'bg-[#FE4811] text-white',
    distritos: ['Ate', 'San Luis', 'San Borja', 'La Molina', 'Surco', 'Cieneguilla', 'Santa Anita', 'Lurigancho']
  },
  {
    dia: 'Miércoles',
    color: 'bg-[#266433] text-white',
    distritos: ['Chorrillos', 'Barranco', 'Miraflores', 'San Isidro', 'Surquillo', 'La Victoria', 'Rímac', 'Comas', 'El Agustino', 'Independencia', 'Los Olivos', 'Puente Piedra', 'San Juan de Lurigancho', 'San Martín de Porres']
  },
  {
    dia: 'Viernes',
    color: 'bg-[#FE4811] text-white',
    distritos: ['Ate', 'San Luis', 'San Borja', 'La Molina', 'Surco', 'Cieneguilla', 'Santa Anita', 'Lurigancho', 'Independencia', 'Los Olivos', 'Puente Piedra', 'San Juan de Lurigancho', 'San Martín de Porres', 'Comas', 'Rímac', 'El Agustino']
  },
  {
    dia: 'Sábado',
    color: 'bg-[#266433] text-white',
    distritos: ['Chorrillos', 'Barranco', 'Miraflores', 'San Isidro', 'Surquillo', 'La Victoria']
  }
];

const FAQ_DATA = {
  alimentacion: [
    {
      q: '¿Qué tipo de alimento ofrece Patita Verde?',
      a: 'Ofrecemos alimento natural cocido al vapor a bajas temperaturas, 100% libre de químicos, saborizantes artificiales y preservantes, elaborado con insumos frescos aptos para consumo humano.'
    },
    {
      q: '¿Qué ingredientes contienen las recetas?',
      a: 'Nuestras 3 recetas base (Pavo, Pollo y Mix Cordero & Cerdo) combinan proteína animal seleccionada, menudencia balanceada, espinaca, vegetales frescos (zanahoria, zapallo) y avena.'
    },
    {
      q: '¿Cómo se conserva y sirve el alimento?',
      a: 'Los packs vienen empacados al vacío en raciones diarias. Debes conservarlos en congelación y bajar la ración del día siguiente al refrigerador la noche anterior. Sírvelo a temperatura ambiente o ligeramente tibio.'
    },
    {
      q: '¿Cómo hago la transición desde su alimentación anterior?',
      a: 'Recomendamos una transición gradual de 5 a 7 días: empieza mezclando 25% de Patita Verde con 75% de su alimento anterior los primeros dos días, luego 50%/50%, después 75%/25% hasta llegar al 100%.'
    }
  ],
  planes: [
    {
      q: '¿Qué duraciones de planes están disponibles?',
      a: 'Contamos con planes de 7, 14 y 28 días. El plan de 7 días es una presentación de prueba disponible exclusivamente para nuevos clientes.'
    },
    {
      q: '¿Puedo combinar distintos sabores en un mismo plan?',
      a: '¡Sí! Puedes elegir y combinar hasta 2 sabores distintos (por ejemplo, Pavo + Pollo) dentro de tu mismo plan sin costo adicional.'
    },
    {
      q: '¿Cómo se calcula la porción de mi mascota?',
      a: 'La ración diaria depende del peso actual, etapa de vida (cachorro, adulto, senior) y nivel de actividad. Puedes usar nuestra Calculadora Nutricional o solicitar orientación gratuita por WhatsApp.'
    },
    {
      q: '¿Se pueden personalizar las recetas?',
      a: 'Sí. En nuestros Planes Personalizados (Hipoalergénicos) de 28 días podemos retirar alguno de los ingredientes de nuestras recetas base (como menudencia, espinaca o avena) según tolerancia.'
    }
  ],
  envios: [
    {
      q: '¿En qué distritos realizan entregas?',
      a: 'Realizamos entregas programadas a domicilio en los principales distritos de Lima Metropolitana y Callao.'
    },
    {
      q: '¿Cómo sé qué día corresponde a mi distrito?',
      a: 'Al ingresar tu distrito en nuestra Calculadora Nutricional el sistema te mostrará automáticamente los días de reparto habilitados para tu zona. También puedes consultarlo en nuestra sección de Envíos.'
    },
    {
      q: '¿Con cuánto tiempo de anticipación debo realizar mi pedido?',
      a: 'Preparamos cada pedido fresco bajo demanda. Te recomendamos confirmar tu pedido con al menos 48 horas de anticipación al día de reparto asignado a tu distrito.'
    }
  ],
  veterinario: [
    {
      q: '¿Mis planes incluyen acceso a teleconsulta veterinaria?',
      a: 'Sí, por la compra de tu plan accedes a una Teleconsulta Veterinaria para resolver dudas sobre porciones, transición alimentaria y requerimientos de tu mascota.'
    },
    {
      q: '¿Quién diseña las recetas?',
      a: 'Todas nuestras fórmulas han sido desarrolladas y supervisadas por un médico veterinario especialista en nutrición clínica de perros y gatos.'
    },
    {
      q: '¿Puedo solicitar orientación antes de elegir mi plan?',
      a: 'Por supuesto. Nuestro equipo y área veterinaria te asesoran por WhatsApp para definir el gramaje y los sabores ideales antes de iniciar.'
    }
  ]
};

const TODOS_DISTRITOS = Array.from(
  new Set(ZONAS_DELIVERY.flatMap((z) => z.distritos))
).sort((a, b) => a.localeCompare(b, 'es'));

const getDiasRepartoPorDistrito = (distrito: string): string => {
  if (!distrito) return '';
  if (distrito === 'Otro') return 'Consultar cobertura por WhatsApp';
  const dias = ZONAS_DELIVERY.filter((z) => z.distritos.includes(distrito)).map((z) => z.dia);
  return dias.length > 0 ? dias.join(' / ') : 'Consultar cobertura por WhatsApp';
};

const WHATSAPP_NUMBER = '51999999999';
const WHATSAPP_DISPLAY = '+51 999 999 999';
const CONTACT_EMAIL = 'hola@patitaverde.pe';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

// --- VISTA 1: INICIO (HOME) ---
const HomeView = ({ handleWhatsAppOrder }: { handleWhatsAppOrder: (msg: string) => void }) => {
  const [activeRecipeTab, setActiveRecipeTab] = useState<RecetaPlan>(RECETAS[0]);

  return (
    <>
      {/* 1. HERO BANNER — Fondo blanco limpio, texto a la izquierda, producto + mascota a la derecha */}
      <section className="relative bg-white overflow-hidden pt-10 pb-14 lg:py-16 border-b border-slate-100">
        <div className="absolute top-10 right-10 text-[#266433]/10 select-none pointer-events-none transform rotate-12">
          <PawPrint className="w-20 h-20" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* LADO IZQUIERDO: Jerarquía textual clara */}
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 bg-[#F4F5FF] text-[#266433] border border-[#266433]/20 px-4 py-1.5 rounded-full mb-5">
                <Leaf className="w-3.5 h-3.5 text-[#266433]" />
                <span className="text-xs font-black tracking-widest uppercase">ALIMENTACIÓN NATURAL PARA TU ENGREÍDO</span>
              </div>

              <h1 className="font-fantony text-[#266433] font-black text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.08] mb-5 max-w-xl">
                Comida real, pensada para ellos.
              </h1>

              <p className="text-slate-700 text-base md:text-lg font-medium mb-6 leading-relaxed font-montserrat max-w-lg">
                Recetas cocidas diseñadas por veterinarios. Elige planes de <strong>7, 14 o 28 días</strong> y combina hasta <strong>2 sabores</strong> según las necesidades de tu perro.
              </p>

              <div className="bg-[#F4F5FF] border border-[#266433]/15 rounded-2xl p-3.5 mb-7 flex items-center gap-3 max-w-lg">
                <div className="bg-[#FE4811] text-white p-2 rounded-xl shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-[#266433] font-montserrat">
                  ¡Beneficio incluido! Con la compra de tu plan accedes a una <span className="underline">Teleconsulta Veterinaria</span>.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/calculadora" className="inline-flex justify-center items-center bg-[#FE4811] hover:bg-[#e03e0a] text-white font-black text-sm px-7 py-4 rounded-full shadow-lg hover:scale-105 transition-transform font-montserrat">
                  <Calculator className="w-4 h-4 mr-2" />
                  CALCULAR PLAN IDEAL
                </Link>
                <Link to="/planes" className="inline-flex justify-center items-center bg-white border-2 border-[#266433] text-[#266433] hover:bg-[#266433] hover:text-white font-black text-sm px-7 py-4 rounded-full transition-colors font-montserrat">
                  VER RECETAS Y PLANES
                </Link>
              </div>
            </div>

            {/* LADO DERECHO: Escena de producto + empaque + mascota */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="relative w-full rounded-3xl bg-[#F4F5FF] p-4 sm:p-5 border border-[#266433]/15 shadow-xl">
                  <div className="relative rounded-2xl overflow-hidden h-72 sm:h-96 shadow-md">
                    <img 
                      src="https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=1000" 
                      alt="Alimento natural cocido Patita Verde servido" 
                      className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#266433]/85 via-transparent to-transparent" />
                    
                    {/* Tarjeta flotante de empaque / marca */}
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-2xl shadow-lg border border-[#266433]/15 flex items-center gap-2">
                      <img src="/img/Logotipos-sinslogan-01.png" alt="Empaque Patita Verde" className="h-8 w-auto object-contain" />
                      <span className="text-[10px] font-black text-[#266433] uppercase leading-tight">100% Natural<br/>Empaque al Vacío</span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[11px] font-extrabold text-white/90 uppercase tracking-widest block">Pavo • Pollo • Mix Cordero & Cerdo</span>
                      <p className="font-fantony font-black text-xl sm:text-2xl leading-tight">Nutrición fresca lista para servir</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 mt-3.5">
                    <div className="bg-white p-2.5 rounded-xl border border-slate-100 flex items-center justify-center gap-1.5 text-center shadow-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#EC2CC2] shrink-0" />
                      <span className="text-[11px] font-black text-[#266433] font-fantony">Pavo</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-100 flex items-center justify-center gap-1.5 text-center shadow-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FE4811] shrink-0" />
                      <span className="text-[11px] font-black text-[#266433] font-fantony">Pollo</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-100 flex items-center justify-center gap-1.5 text-center shadow-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#8247AF] shrink-0" />
                      <span className="text-[11px] font-black text-[#266433] font-fantony">Cordero & Cerdo</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. BARRA DINÁMICA DE BENEFICIOS DEBAJO DE PORTADA */}
      <div className="bg-[#266433] text-white py-3.5 border-y border-[#1f5028] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 text-xs font-extrabold uppercase tracking-wider font-montserrat">
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FE4811]" /> Alta Digestibilidad</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FE4811]" /> 100% Natural Sin Preservantes</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FE4811]" /> Cocido al Vapor a Baja Temperatura</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FE4811]" /> Combina Hasta 2 Sabores</span>
          </div>
        </div>
      </div>

      {/* 3. LOS 4 BLOQUES DE BENEFICIOS Y CARACTERÍSTICAS */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-100 flex flex-col items-center text-center hover:border-[#266433]/30 transition-colors">
              <div className="w-14 h-14 bg-[#F4F5FF] rounded-2xl flex items-center justify-center mb-4 text-[#266433]"><Leaf className="w-7 h-7" /></div>
              <h3 className="font-fantony font-black text-[#266433] text-lg mb-2">Combina 2 Sabores</h3>
              <p className="text-sm text-slate-600 font-medium font-montserrat">Elige hasta dos recetas distintas (Pavo, Pollo o Mix Cordero & Cerdo) dentro de tu mismo plan.</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-100 flex flex-col items-center text-center hover:border-[#266433]/30 transition-colors">
              <div className="w-14 h-14 bg-[#F4F5FF] rounded-2xl flex items-center justify-center mb-4 text-[#4450FD]"><SlidersHorizontal className="w-7 h-7" /></div>
              <h3 className="font-fantony font-black text-[#266433] text-lg mb-2 leading-snug">Planes Personalizados (Hipoalergénicos)</h3>
              <p className="text-sm text-slate-600 font-medium font-montserrat">Personaliza los ingredientes de tu plan de 28 días según las opciones disponibles y requerimientos de tus peluditos.</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-100 flex flex-col items-center text-center hover:border-[#266433]/30 transition-colors">
              <div className="w-14 h-14 bg-[#FE4811]/10 rounded-2xl flex items-center justify-center mb-4 text-[#FE4811]"><Calculator className="w-7 h-7" /></div>
              <h3 className="font-fantony font-black text-[#266433] text-lg mb-2">Porciones a su Medida</h3>
              <p className="text-sm text-slate-600 font-medium font-montserrat">Raciones diarias para perro de 200g a 1.8 kg. También contamos con una presentación de 180 g para gatos.</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-100 flex flex-col items-center text-center hover:border-[#266433]/30 transition-colors">
              <div className="w-14 h-14 bg-[#266433]/10 rounded-2xl flex items-center justify-center mb-4 text-[#266433]"><Stethoscope className="w-7 h-7" /></div>
              <h3 className="font-fantony font-black text-[#266433] text-lg mb-2">
                Dise<span className="font-montserrat font-black">ñ</span>ados por Veterinarios
              </h3>
              <p className="text-sm text-slate-600 font-medium font-montserrat">Recetas desarrolladas con respaldo veterinario y acceso a teleconsulta con tu plan.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NUEVA SECCIÓN: CALIDAD DEL PRODUCTO Y NUESTRAS COCINAS (Interactiva por sabor) */}
      <section className="bg-[#F4F5FF]/70 py-16 lg:py-24 border-y border-[#266433]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="bg-white text-[#266433] font-black text-xs tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#266433]/20 font-montserrat">
              CALIDAD DEL PRODUCTO
            </span>
            <h2 className="font-fantony text-[#266433] font-black text-3xl sm:text-4xl pt-3 pb-2 uppercase">
              Huele rico... ¡Porque es comida de verdad!
            </h2>
            <p className="text-sm text-slate-600 font-medium font-montserrat">
              Selecciona una receta para conocer su preparación, insumos frescos y beneficios nutricionales.
            </p>
          </div>

          {/* Selector interactivo de recetas */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 font-montserrat">
            {RECETAS.map((receta) => {
              const isSelected = activeRecipeTab.id === receta.id;
              return (
                <button
                  key={receta.id}
                  onClick={() => setActiveRecipeTab(receta)}
                  className={`px-6 py-3 rounded-full text-xs sm:text-sm font-black transition-all ${
                    isSelected
                      ? 'bg-[#266433] text-white shadow-lg scale-105'
                      : 'bg-white text-[#266433] border border-[#266433]/20 hover:bg-white/80'
                  }`}
                >
                  {receta.shortName}
                </button>
              );
            })}
          </div>

          {/* Bloque visual central con atributos alrededor */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in" key={activeRecipeTab.id}>
            {/* Columna Izquierda: Atributos */}
            <div className="lg:col-span-4 space-y-4 font-montserrat">
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-xs font-black text-[#FE4811] uppercase block mb-1">100% Natural</span>
                <p className="text-xs text-slate-600 font-bold">Sin químicos, harinas ultraprocesadas ni preservantes artificiales.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-xs font-black text-[#266433] uppercase block mb-1">Cocido al vapor a bajas temperaturas</span>
                <p className="text-xs text-slate-600 font-bold">Conserva intactas las vitaminas, minerales y aminoácidos esenciales.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-xs font-black text-[#266433] uppercase block mb-1">Insumos frescos aptos para consumo humano</span>
                <p className="text-xs text-slate-600 font-bold">{activeRecipeTab.ingredients}</p>
              </div>
            </div>

            {/* Columna Central: Fotografía del plato + empaque */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-3 bg-white shadow-2xl border-4 border-[#266433]/15">
                <img
                  src={activeRecipeTab.image}
                  alt={activeRecipeTab.name}
                  className="w-full h-full object-cover rounded-full"
                />
                <span className={`absolute -bottom-3 left-1/2 -translate-x-1/2 ${activeRecipeTab.badgeBg} text-white text-xs font-black px-4 py-1.5 rounded-full shadow-md whitespace-nowrap uppercase font-montserrat`}>
                  {activeRecipeTab.name}
                </span>
              </div>
            </div>

            {/* Columna Derecha: Atributos + CTA */}
            <div className="lg:col-span-4 space-y-4 font-montserrat">
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-xs font-black text-[#266433] uppercase block mb-1">Alta digestibilidad y palatabilidad</span>
                <p className="text-xs text-slate-600 font-bold">{activeRecipeTab.cookingHighlight}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-xs font-black text-[#266433] uppercase block mb-1">Hidratación directa</span>
                <p className="text-xs text-slate-600 font-bold">Su humedad natural favorece la salud renal y digestiva en cada comida.</p>
              </div>
              <div className="pt-2">
                <Link
                  to="/planes"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#FE4811] hover:bg-[#e03e0a] text-white font-black text-xs py-4 px-6 rounded-full shadow-lg transition-transform hover:scale-105 uppercase tracking-wider"
                >
                  Conoce nuestras recetas y planes <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TARJETAS DE SABORES DISPONIBLES (Sin texto redundante) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="bg-[#F4F5FF] text-[#266433] font-black text-xs tracking-widest uppercase px-3.5 py-1 rounded-full border border-[#266433]/20 font-montserrat">NUESTRAS 3 RECETAS</span>
              <h2 className="font-fantony text-[#266433] font-black text-3xl sm:text-4xl py-3 uppercase tracking-wide">Sabores Disponibles</h2>
            </div>
            <Link to="/planes" className="hidden sm:flex items-center text-[#FE4811] font-black text-sm hover:underline font-montserrat">
              Ver planes por tamaño <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RECETAS.map((product) => (
              <div key={product.id} className="bg-[#F8FAFC] rounded-3xl p-5 border-2 border-slate-100 hover:border-[#266433] transition-all duration-300 hover:shadow-xl flex flex-col">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-white">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <span className={`absolute top-3 left-3 ${product.badgeBg} text-white text-[10px] font-black px-3 py-1 rounded-full shadow-md uppercase font-montserrat`}>
                    {product.badge}
                  </span>
                </div>
                <span className="text-[11px] font-black text-[#266433] uppercase tracking-wider block mb-1 font-montserrat">{product.category}</span>
                <h3 className="font-fantony font-black text-slate-900 text-xl leading-snug mb-1">{product.name}</h3>
                <p className="text-xs text-slate-500 font-bold mb-4 font-montserrat">{product.flavorTag}</p>
                
                <div className="mt-auto pt-3 border-t border-slate-200/70 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block font-montserrat">Planes desde</span>
                    <span className="font-fantony text-xl font-black text-[#266433]">S/ 65.00</span>
                  </div>
                  <button 
                    onClick={() => handleWhatsAppOrder(`¡Hola Patita Verde! 🐾 Me interesa la *${product.name}*. ¿Me ayudan a elegir el gramaje y plan ideal?`)} 
                    className="bg-[#266433] hover:bg-[#25D366] text-white px-4 py-2.5 rounded-xl transition-colors shadow-md flex items-center gap-2 text-xs font-black font-montserrat"
                  >
                    <WhatsAppIcon className="w-4 h-4" /> Consultar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BLOQUE PROMOCIONAL CATEGORÍA GATOS EN HOME */}
      <section className="bg-[#F4F5FF] py-14 border-t border-[#266433]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#266433]/15 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-black text-[#FE4811] uppercase tracking-widest block mb-2 font-montserrat">PATITA VERDE • GATOS</span>
              <h2 className="font-fantony text-[#266433] font-black text-3xl sm:text-4xl mb-3">
                Ellos también tienen su menú. 🐱
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-medium mb-6 font-montserrat leading-relaxed">
                Conoce nuestra propuesta de alimentación natural cocida formulada especialmente para gatos, en presentación práctica de <strong>180g</strong> y planes de 7, 14 y 28 días.
              </p>
              <Link
                to="/gatos"
                className="inline-flex items-center gap-2 bg-[#266433] hover:bg-[#1f5028] text-white font-black text-xs sm:text-sm px-7 py-4 rounded-full shadow-md transition-transform hover:scale-105 uppercase tracking-wider font-montserrat"
              >
                CONOCER PLANES PARA GATOS <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden h-60 sm:h-64 shadow-md border border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800"
                  alt="Gato Patita Verde"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

// --- VISTA 2: NUESTRAS RECETAS Y PLANES (Por tamaño de perro + tarifario desplegable) ---
const PlanesView = ({ handleWhatsAppOrder }: { handleWhatsAppOrder: (msg: string) => void }) => {
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>(['Pavo']);
  const [selectedSizeId, setSelectedSizeId] = useState<'mini' | 'pequeno' | 'mediano' | 'grande'>('pequeno');
  const [showFullTable, setShowFullTable] = useState<boolean>(false);

  const toggleFlavor = (shortName: string) => {
    setSelectedFlavors(prev => {
      if (prev.includes(shortName)) {
        return prev.length > 1 ? prev.filter(f => f !== shortName) : prev;
      }
      if (prev.length >= 2) {
        return [prev[1], shortName];
      }
      return [...prev, shortName];
    });
  };

  const flavorsLabel = selectedFlavors.join(' + ');
  const activeSizeCategory = CATEGORIAS_TAMANO_PERRO.find((c) => c.id === selectedSizeId)!;
  const filteredDogPrices = PLANES_PRECIOS.filter(
    (p) => p.especie === 'perro' && activeSizeCategory.gramajesRecomendados.includes(p.gramaje)
  );
  const allDogPrices = PLANES_PRECIOS.filter((p) => p.especie === 'perro');

  return (
    <section className="bg-white py-12 lg:py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="bg-[#F4F5FF] text-[#266433] font-black text-xs tracking-widest uppercase px-3.5 py-1 rounded-full border border-[#266433]/20 font-montserrat">ALIMENTACIÓN NATURAL COCIDA</span>
          <h1 className="font-fantony text-[#266433] font-black text-4xl sm:text-5xl py-3 uppercase">Nuestras Recetas y Planes</h1>
          <div className="w-16 h-1.5 bg-[#FE4811] mx-auto rounded-full mb-4" />
          <p className="text-slate-600 font-medium font-montserrat">
            Combina hasta <strong>2 sabores</strong> (Pavo, Pollo o Mix Cordero & Cerdo) y elige el tamaño de tu perro para conocer sus planes de <strong>7, 14 y 28 días</strong>.
          </p>
        </div>

        {/* 1. LAS 3 RECETAS Y SELECTOR DE COMBINACIÓN */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {RECETAS.map((receta) => {
            const isSelected = selectedFlavors.includes(receta.shortName);
            return (
              <div 
                key={receta.id} 
                onClick={() => toggleFlavor(receta.shortName)}
                className={`bg-[#F8FAFC] rounded-3xl p-5 border-2 transition-all cursor-pointer flex flex-col ${isSelected ? 'border-[#266433] bg-white shadow-xl ring-2 ring-[#266433]/15' : 'border-slate-100 hover:border-[#266433]/40'}`}
              >
                <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
                  <img src={receta.image} alt={receta.name} className="w-full h-full object-cover" />
                  <span className={`absolute top-2.5 left-2.5 ${receta.badgeBg} text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase font-montserrat`}>
                    {receta.badge}
                  </span>
                  <div className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase font-montserrat ${isSelected ? 'bg-[#266433] text-white' : 'bg-white/95 text-slate-600'}`}>
                    {isSelected ? '✓ Seleccionado' : '+ Combinar'}
                  </div>
                </div>
                <h3 className="font-fantony font-black text-[#266433] text-xl leading-tight mb-1.5">{receta.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-montserrat mb-3">{receta.ingredients}</p>
                <div className="mt-auto pt-2 flex items-center justify-between text-xs font-bold text-[#266433] font-montserrat">
                  <span>Clic para incluir en tu mix</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BARRA DE COMBINACIÓN ACTIVA */}
        <div className="bg-[#F4F5FF] border border-[#266433]/20 rounded-2xl p-4 mb-14 flex flex-col sm:flex-row items-center justify-between gap-4 font-montserrat">
          <div className="flex items-center gap-3">
            <PawPrint className="w-6 h-6 text-[#266433] shrink-0" />
            <div>
              <span className="text-xs font-black uppercase text-[#266433] block">Sabores seleccionados para tu pedido (máx. 2):</span>
              <span className="text-base font-black text-slate-900">{flavorsLabel}</span>
            </div>
          </div>
          <Link to="/gatos" className="text-xs font-black bg-[#266433] text-white px-4 py-2.5 rounded-full hover:bg-[#1f5028] transition-colors shrink-0">
            ¿Buscas alimento para Gatos? Ver menú felino →
          </Link>
        </div>

        {/* 2. SELECCIÓN POR TAMAÑO DE PERRO (4 TARJETAS VISUALES) */}
        <div className="mb-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-fantony font-black text-[#266433] text-2xl sm:text-3xl uppercase">1. Elige el tamaño de tu perro</h2>
            <p className="text-sm text-slate-600 font-montserrat mt-1">Selecciona su rango de peso para ver los gramajes y planes recomendados:</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {CATEGORIAS_TAMANO_PERRO.map((cat) => {
              const isSelected = selectedSizeId === cat.id;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setSelectedSizeId(cat.id)}
                  className={`text-left rounded-3xl overflow-hidden border-2 transition-all flex flex-col ${
                    isSelected
                      ? 'border-[#266433] bg-[#F4F5FF]/60 shadow-xl scale-[1.02]'
                      : 'border-slate-200 bg-white hover:border-[#266433]/40'
                  }`}
                >
                  <div className="h-44 w-full bg-slate-50 overflow-hidden relative">
                    <img src={cat.image} alt={cat.titulo} className="w-full h-full object-cover" />
                    {isSelected && (
                      <span className="absolute top-3 right-3 bg-[#266433] text-white p-1.5 rounded-full shadow-md">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                  <div className="p-5 font-montserrat flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-fantony font-black text-[#266433] text-xl">{cat.titulo}</h3>
                      <span className="text-xs font-black bg-[#FE4811]/10 text-[#FE4811] px-2.5 py-1 rounded-full">{cat.rangoPeso}</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium mt-1">{cat.descripcion}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RESULTADO DE PLANES PARA EL TAMAÑO SELECCIONADO */}
          <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border-2 border-[#266433]/15 shadow-md font-montserrat animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
              <div>
                <span className="text-xs font-black text-[#FE4811] uppercase">Perro {activeSizeCategory.titulo} ({activeSizeCategory.rangoPeso})</span>
                <h3 className="font-fantony font-black text-[#266433] text-2xl mt-0.5">Planes y Precios Sugeridos</h3>
                <p className="text-xs text-slate-600 mt-1">Todos los planes incluyen acceso a <strong>Teleconsulta Veterinaria</strong>. El Plan de 7 días aplica solo para nuevos clientes.</p>
              </div>
              <Link
                to="/calculadora"
                className="inline-flex items-center justify-center gap-2 bg-[#FE4811] hover:bg-[#e03e0a] text-white font-black text-xs px-5 py-3 rounded-full shadow-md transition-transform hover:scale-105 shrink-0"
              >
                <Calculator className="w-4 h-4" /> Calcular con peso exacto
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDogPrices.map((tier) => (
                <div key={tier.label} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-fantony font-black text-2xl text-[#266433]">Ración {tier.label}/día</span>
                      <span className="text-[11px] font-bold bg-[#F4F5FF] text-[#266433] px-2.5 py-1 rounded-full">{flavorsLabel}</span>
                    </div>

                    <div className="space-y-2 text-xs mb-5">
                      <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50">
                        <span className="font-bold text-slate-700">Plan 7 días <em className="text-[10px] text-[#FE4811] not-italic">(Nuevos clientes)</em></span>
                        <span className="font-black text-slate-900 text-sm">S/ {tier.plan7}</span>
                      </div>
                      <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50">
                        <span className="font-bold text-slate-700">Plan 14 días</span>
                        <span className="font-black text-slate-900 text-sm">S/ {tier.plan14}</span>
                      </div>
                      <div className="flex justify-between items-center p-2.5 rounded-xl bg-[#F4F5FF] border border-[#266433]/20">
                        <span className="font-black text-[#266433]">Plan 28 días</span>
                        <span className="font-black text-[#266433] text-base">S/ {tier.plan28}</span>
                      </div>
                      {tier.personalizado28 && (
                        <div className="flex justify-between items-center p-2.5 rounded-xl bg-orange-50/60">
                          <span className="font-bold text-slate-700">Hipoalergénico (28 días)</span>
                          <span className="font-black text-[#FE4811] text-sm">S/ {tier.personalizado28}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleWhatsAppOrder(`¡Hola Patita Verde! 🐾 Quiero pedir el plan de *${tier.label}* (Perro ${activeSizeCategory.titulo}) en sabor(es): *${flavorsLabel}*.`)}
                    className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs py-3 px-4 rounded-xl shadow-sm transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" /> Elegir {tier.label} por WhatsApp
                  </button>
                </div>
              ))}
            </div>

            {/* Opción secundaria: Ver tarifario completo */}
            <div className="mt-8 pt-6 border-t border-slate-200 text-center">
              <button
                type="button"
                onClick={() => setShowFullTable(!showFullTable)}
                className="inline-flex items-center gap-2 text-xs font-black text-[#266433] hover:text-[#FE4811] uppercase tracking-wider"
              >
                {showFullTable ? 'Ocultar tarifario completo de perros' : 'Ver tarifario completo por gramaje (200g - 1800g)'}
                {showFullTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showFullTable && (
                <div className="mt-6 overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm text-left">
                  <table className="w-full border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#266433] text-white text-xs uppercase font-black">
                        <th className="py-3.5 px-4">Gramaje Diario</th>
                        <th className="py-3.5 px-4">Plan 7 días (Nuevos)</th>
                        <th className="py-3.5 px-4">Plan 14 días</th>
                        <th className="py-3.5 px-4">Plan 28 días</th>
                        <th className="py-3.5 px-4">Hipoalergénico (28 días)</th>
                        <th className="py-3.5 px-4 text-center">Pedir</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {allDogPrices.map((row) => (
                        <tr key={row.label} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-fantony font-black text-[#266433]">{row.label}</td>
                          <td className="py-3 px-4 font-bold">S/ {row.plan7}</td>
                          <td className="py-3 px-4 font-bold">S/ {row.plan14}</td>
                          <td className="py-3 px-4 font-black text-[#266433]">S/ {row.plan28}</td>
                          <td className="py-3 px-4 font-bold text-slate-600">{row.personalizado28 ? `S/ ${row.personalizado28}` : '-'}</td>
                          <td className="py-3 px-4 text-center">
                            <button
                              onClick={() => handleWhatsAppOrder(`¡Hola Patita Verde! 🐾 Quiero cotizar el plan de *${row.label}* en sabor(es): *${flavorsLabel}*.`)}
                              className="inline-flex items-center gap-1 bg-[#25D366] text-white text-xs font-black px-3 py-1.5 rounded-lg"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5" /> Elegir
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. PLANES PERSONALIZADOS (HIPOALERGÉNICOS) */}
        <div className="bg-[#F4F5FF]/70 rounded-3xl p-6 sm:p-10 border border-[#266433]/15 font-montserrat">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="lg:w-2/3">
              <span className="bg-[#FE4811]/10 text-[#FE4811] font-black text-xs uppercase px-3 py-1 rounded-full">OPCIONES HIPOALERGÉNICAS</span>
              <h3 className="font-fantony font-black text-[#266433] text-2xl sm:text-3xl mt-3 mb-3">Planes Personalizados (Hipoalergénicos - 28 días)</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                En nuestros <strong>planes de 28 días</strong> podemos retirar alguno de los ingredientes de nuestra receta base si tu mascota presenta intolerancia o alergia alimentaria:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                  <strong className="text-[#266433] block mb-1">Sin Menudencia</strong>
                  <span className="text-slate-600">Retiramos la menudencia de la receta base.</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                  <strong className="text-[#266433] block mb-1">Sin Espinaca</strong>
                  <span className="text-slate-600">Retiramos la espinaca de la receta base.</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                  <strong className="text-[#266433] block mb-1">Sin Avena</strong>
                  <span className="text-slate-600">Retiramos la avena de la receta base.</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 w-full bg-white p-6 rounded-2xl border border-[#266433]/20 text-center shadow-sm">
              <Stethoscope className="w-10 h-10 text-[#266433] mx-auto mb-3" />
              <h4 className="font-fantony font-black text-[#266433] text-lg mb-2">Consulta Hipoalergénica</h4>
              <p className="text-xs text-slate-700 mb-4">Indícanos qué ingrediente de nuestras recetas debemos retirar para tu plan de 28 días.</p>
              <button
                onClick={() => handleWhatsAppOrder(`¡Hola Patita Verde! 🐾 Me interesa un *Plan Personalizado (Hipoalergénico) de 28 días* retirando un ingrediente en sabor(es): *${flavorsLabel}*.`)}
                className="w-full bg-[#266433] hover:bg-[#1f5028] text-white font-black text-xs py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" /> CONSULTAR PLAN HIPOALERGÉNICO
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- VISTA 3: SECCIÓN EXCLUSIVA GATOS (/gatos) ---
const GatosView = ({ handleWhatsAppOrder }: { handleWhatsAppOrder: (msg: string) => void }) => {
  const catTier = PLANES_PRECIOS.find((p) => p.especie === 'gato')!;

  return (
    <section className="bg-white py-12 lg:py-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero exclusivo Gatos */}
        <div className="bg-[#F4F5FF] rounded-3xl p-6 sm:p-12 border border-[#266433]/15 mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-black text-[#FE4811] uppercase tracking-widest block mb-2 font-montserrat">PATITA VERDE • GATOS</span>
            <h1 className="font-fantony text-[#266433] font-black text-4xl sm:text-5xl leading-tight mb-4">
              Ellos también tienen su menú. 🐱
            </h1>
            <p className="text-slate-700 text-base font-medium mb-6 leading-relaxed font-montserrat">
              Alimento natural cocido formulado por veterinarios para cubrir los requerimientos nutricionales de los gatos. Presentación práctica en raciones de <strong>180g</strong>.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#planes-gatos"
                className="inline-flex items-center gap-2 bg-[#266433] hover:bg-[#1f5028] text-white font-black text-xs sm:text-sm px-7 py-4 rounded-full shadow-md uppercase tracking-wider font-montserrat"
              >
                CONOCER PLANES
              </a>
              <button
                onClick={() => handleWhatsAppOrder('¡Hola Patita Verde! 🐱 Quisiera asesoría sobre los planes de alimento natural para mi gato (180g).')}
                className="inline-flex items-center gap-2 bg-white border-2 border-[#266433] text-[#266433] font-black text-xs sm:text-sm px-6 py-4 rounded-full font-montserrat"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" /> Consultar por WhatsApp
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden h-72 sm:h-80 shadow-xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=900"
                alt="Gato disfrutando alimento Patita Verde"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-white/95 px-4 py-2 rounded-2xl shadow-md">
                <span className="text-xs font-black text-[#266433] block font-fantony">Presentación Felina 180g</span>
                <span className="text-[11px] font-bold text-slate-600 font-montserrat">Alta humedad • Proteína animal fresca</span>
              </div>
            </div>
          </div>
        </div>

        {/* Características de nutrición felina */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14 font-montserrat">
          <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-100">
            <h3 className="font-fantony font-black text-[#266433] text-lg mb-2">Hidratación Natural</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">Los gatos toman poca agua por naturaleza; el alimento cocido aporta humedad esencial para cuidar su tracto urinario y renal.</p>
          </div>
          <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-100">
            <h3 className="font-fantony font-black text-[#266433] text-lg mb-2">Proteína Animal de Calidad</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">Elaborado con carnes frescas cocidas al vapor a baja temperatura, sin harinas ni subproductos ultraprocesados.</p>
          </div>
          <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-100">
            <h3 className="font-fantony font-black text-[#266433] text-lg mb-2">Respaldo Veterinario</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">Incluye acceso a Teleconsulta Veterinaria para guiarte en la transición desde croquetas hacia alimento natural.</p>
          </div>
        </div>

        {/* Tarjetas de Planes para Gatos (180g) */}
        <div id="planes-gatos" className="mb-14 font-montserrat">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="bg-[#F4F5FF] text-[#266433] font-black text-xs uppercase px-3.5 py-1 rounded-full border border-[#266433]/20">PRESENTACIÓN 180G</span>
            <h2 className="font-fantony font-black text-[#266433] text-3xl sm:text-4xl mt-3 uppercase">Planes Disponibles para Gatos</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F8FAFC] rounded-3xl p-6 border-2 border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-[#FE4811] uppercase block mb-1">Solo nuevos clientes</span>
                <h3 className="font-fantony font-black text-[#266433] text-2xl mb-2">Plan 7 días • 180g</h3>
                <div className="font-fantony font-black text-4xl text-slate-900 my-4">S/ {catTier.plan7}</div>
                <p className="text-xs text-slate-600 mb-6">Ideal para probar la aceptación y comenzar una transición suave.</p>
              </div>
              <button
                onClick={() => handleWhatsAppOrder(`¡Hola Patita Verde! 🐱 Quiero pedir el *Plan Gato (180g) de 7 días* (S/ ${catTier.plan7}).`)}
                className="w-full bg-[#266433] hover:bg-[#25D366] text-white font-black text-xs py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" /> Pedir Plan 7 días
              </button>
            </div>

            <div className="bg-[#F8FAFC] rounded-3xl p-6 border-2 border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-slate-500 uppercase block mb-1">Plan Quincenal</span>
                <h3 className="font-fantony font-black text-[#266433] text-2xl mb-2">Plan 14 días • 180g</h3>
                <div className="font-fantony font-black text-4xl text-slate-900 my-4">S/ {catTier.plan14}</div>
                <p className="text-xs text-slate-600 mb-6">Abastecimiento quincenal fresco empacado al vacío y listo para conservar.</p>
              </div>
              <button
                onClick={() => handleWhatsAppOrder(`¡Hola Patita Verde! 🐱 Quiero pedir el *Plan Gato (180g) de 14 días* (S/ ${catTier.plan14}).`)}
                className="w-full bg-[#266433] hover:bg-[#25D366] text-white font-black text-xs py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" /> Pedir Plan 14 días
              </button>
            </div>

            <div className="bg-[#F4F5FF] rounded-3xl p-6 border-2 border-[#266433] shadow-lg flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-[#266433] uppercase block mb-1">Más Conveniente + Teleconsulta</span>
                <h3 className="font-fantony font-black text-[#266433] text-2xl mb-2">Plan 28 días • 180g</h3>
                <div className="font-fantony font-black text-4xl text-[#266433] my-4">S/ {catTier.plan28}</div>
                <p className="text-xs text-slate-700 mb-6">Plan mensual completo con seguimiento y acceso a Teleconsulta Veterinaria.</p>
              </div>
              <button
                onClick={() => handleWhatsAppOrder(`¡Hola Patita Verde! 🐱 Quiero pedir el *Plan Gato (180g) de 28 días* (S/ ${catTier.plan28}).`)}
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs py-3.5 px-4 rounded-xl shadow-md transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" /> Pedir Plan 28 días
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- VISTA 4: PREGUNTAS FRECUENTES (FAQ) ---
const FaqView = ({ handleWhatsAppOrder }: { handleWhatsAppOrder: (msg: string) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState<'alimentacion' | 'planes' | 'envios' | 'veterinario'>('alimentacion');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = [
    { id: 'alimentacion' as const, label: 'Alimentación', icon: Utensils },
    { id: 'planes' as const, label: 'Planes y precios', icon: Calendar },
    { id: 'envios' as const, label: 'Pedidos y envíos', icon: Truck },
    { id: 'veterinario' as const, label: 'Veterinario', icon: Stethoscope }
  ];

  const currentQuestions = FAQ_DATA[selectedCategory];

  return (
    <section className="bg-white py-12 lg:py-20 min-h-screen font-montserrat">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="bg-[#F4F5FF] text-[#266433] font-black text-xs uppercase px-3.5 py-1 rounded-full border border-[#266433]/20">
            CENTRO DE AYUDA
          </span>
          <h1 className="font-fantony text-[#266433] font-black text-4xl sm:text-5xl py-3 uppercase">
            Preguntas Frecuentes
          </h1>
          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Selecciona una categoría para resolver tus dudas sobre nuestras recetas, planes, envíos y teleconsulta.
          </p>
        </div>

        {/* 4 BOTONES INTERACTIVOS DE CATEGORÍA */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-10">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setOpenIndex(0);
                }}
                className={`p-4 sm:p-5 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 text-center ${
                  isActive
                    ? 'bg-[#266433] text-white border-[#266433] shadow-lg'
                    : 'bg-[#F8FAFC] text-[#266433] border-slate-200 hover:border-[#266433]/40'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'text-[#CFD1FC]' : 'text-[#266433]'}`} />
                <span className="font-fantony font-black text-sm sm:text-base">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* LISTA DE PREGUNTAS DESPLEGABLES */}
        <div className="space-y-3 mb-14">
          {currentQuestions.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-black text-slate-900 text-sm sm:text-base hover:text-[#266433]"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#FE4811] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#266433] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA FINAL DE WHATSAPP */}
        <div className="bg-[#266433] text-white rounded-3xl p-8 text-center shadow-xl">
          <HelpCircle className="w-10 h-10 text-[#CFD1FC] mx-auto mb-3" />
          <h3 className="font-fantony font-black text-2xl sm:text-3xl mb-2">¿Todavía tienes dudas?</h3>
          <p className="text-xs sm:text-sm text-white/85 mb-6 max-w-md mx-auto">
            Comunícate con el equipo de Patita Verde para recibir asesoría personalizada sobre el plan de tu mascota.
          </p>
          <button
            onClick={() => handleWhatsAppOrder('¡Hola Patita Verde! 🐾 Estuve revisando las preguntas frecuentes y quisiera hacer una consulta.')}
            className="inline-flex items-center gap-2 bg-white text-[#266433] hover:bg-[#F4F5FF] font-black text-xs sm:text-sm px-7 py-4 rounded-full shadow-md transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="w-5 h-5 text-[#25D366]" /> Contáctanos por WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

// --- VISTA 5: VETERINARIO (/nutricionistas) ---
const NutricionistasView = ({ handleWhatsAppOrder }: { handleWhatsAppOrder: (msg: string) => void }) => (
  <section className="bg-white py-12 lg:py-20 min-h-screen">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="bg-[#F4F5FF] text-[#266433] font-black text-xs tracking-widest uppercase px-3.5 py-1 rounded-full border border-[#266433]/20 font-montserrat">RESPALDO PROFESIONAL</span>
        <h1 className="font-fantony text-[#266433] font-black text-4xl sm:text-5xl py-3 uppercase">Área Veterinaria</h1>
        <p className="text-slate-600 font-medium font-montserrat">
          Nuestras recetas están formuladas y supervisadas por un médico veterinario especialista, cuidando el balance nutricional de perros y gatos.
        </p>
      </div>

      <div className="bg-[#F4F5FF] border border-[#266433]/20 rounded-3xl p-8 sm:p-10 mb-12 font-montserrat">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 bg-[#FE4811] text-white text-xs font-black px-3.5 py-1 rounded-full uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Beneficio Exclusivo por tu Plan
            </div>
            <h2 className="font-fantony font-black text-[#266433] text-2xl sm:text-3xl mb-3">
              Teleconsulta Veterinaria incluida con tu compra
            </h2>
            <p className="text-slate-700 text-sm leading-relaxed mb-5">
              Contamos con un doctor veterinario que cubre nuestras teleconsultas para orientarte sobre la transición alimentaria, porciones ideales y opciones hipoalergénicas de nuestras recetas en planes de 28 días.
            </p>
            <ul className="space-y-2.5 text-xs font-bold text-[#266433]">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FE4811]" /> Evaluación de peso, etapa de vida y nivel de actividad.</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FE4811]" /> Guía de transición progresiva de croquetas a alimento natural cocido.</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FE4811]" /> Orientación para retirar ingredientes específicos en planes hipoalergénicos de 28 días.</li>
            </ul>
          </div>
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-[#266433]/15 shadow-md text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#266433]/10 flex items-center justify-center text-[#266433] mb-4">
              <Stethoscope className="w-10 h-10" />
            </div>
            <h3 className="font-fantony font-black text-[#266433] text-xl mb-1">Área Veterinaria</h3>
            <p className="text-xs text-slate-500 font-bold mb-5">Patita Verde • Nutrición Clínica</p>
            <button
              onClick={() => handleWhatsAppOrder('¡Hola Patita Verde! 🐾 Quisiera información sobre los planes y el acceso a la *Teleconsulta Veterinaria*.')}
              className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs py-3.5 px-4 rounded-full shadow-md transition-transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" /> CONSULTAR POR WHATSAPP
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- VISTA 6: CALCULADORA NUTRICIONAL ---
const CalculadoraView = () => {
  const [calcData, setCalcData] = useState<MascotaCalculadora>({
    nombre: '', distrito: '', especie: 'perro', edad: 'adulto', peso: 12, actividad: 'moderada', condicion: 'ideal'
  });
  const [calcResult, setCalcResult] = useState<number>(0);
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>(['Pavo', 'Pollo']);
  const [esPersonalizado, setEsPersonalizado] = useState<boolean>(false);

  const diasRepartoDistrito = getDiasRepartoPorDistrito(calcData.distrito);

  const toggleFlavor = (shortName: string) => {
    setSelectedFlavors(prev => {
      if (prev.includes(shortName)) {
        return prev.length > 1 ? prev.filter(f => f !== shortName) : prev;
      }
      if (prev.length >= 2) {
        return [prev[1], shortName];
      }
      return [...prev, shortName];
    });
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (calcData.especie === 'gato') {
      setCalcResult(180);
      setEsPersonalizado(false);
      return;
    }
    if (!calcData.peso) return;
    let baseFactor = 0.025;
    if (calcData.actividad === 'baja') baseFactor = 0.02;
    if (calcData.actividad === 'alta') baseFactor = 0.035;
    if (calcData.edad === 'cachorro') baseFactor *= 1.5;
    if (calcData.edad === 'senior') baseFactor *= 0.85;
    if (calcData.condicion === 'sobrepeso') baseFactor *= 0.8;
    if (calcData.condicion === 'bajo') baseFactor *= 1.2;
    setCalcResult(Math.round(Number(calcData.peso) * 1000 * baseFactor));
  };

  const getRecommendedTier = (): PrecioGramaje => {
    if (calcData.especie === 'gato') {
      return PLANES_PRECIOS.find(p => p.especie === 'gato')!;
    }
    const dogTiers = PLANES_PRECIOS.filter(p => p.especie === 'perro');
    return dogTiers.reduce((prev, curr) =>
      Math.abs(curr.gramaje - calcResult) < Math.abs(prev.gramaje - calcResult) ? curr : prev
    );
  };

  const recommendedTier = calcResult > 0 ? getRecommendedTier() : null;
  const flavorsText = selectedFlavors.join(' + ');

  return (
    <section className="bg-[#F4F5FF]/60 py-12 lg:py-20 min-h-screen font-montserrat">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-[#266433]/15">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-[#266433] text-white px-3.5 py-1 rounded-full mb-3">
              <Calculator className="w-3.5 h-3.5" />
              <span className="text-xs font-black tracking-widest uppercase">RACIÓN Y REPARTO AL INSTANTE</span>
            </div>
            <h1 className="font-fantony text-[#266433] font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight">Calculadora Nutricional</h1>
            <p className="text-slate-600 font-medium mt-3">Calcula el gramaje diario ideal según el peso y actividad de tu mascota, conoce tu día de reparto y cotiza su plan.</p>
          </div>

          <form onSubmit={handleCalculate} className="space-y-6">
            <div>
              <label className="block text-xs font-black text-[#266433] uppercase tracking-wider mb-2">¿Para quién es el plan?</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => { setCalcData({ ...calcData, especie: 'perro' }); setCalcResult(0); }}
                  className={`py-3.5 px-4 rounded-2xl font-black text-sm border-2 transition-all ${calcData.especie === 'perro' ? 'bg-[#266433] text-white border-[#266433]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}
                >
                  🐶 Perro (200g - 1800g)
                </button>
                <button
                  type="button"
                  onClick={() => { setCalcData({ ...calcData, especie: 'gato' }); setCalcResult(0); }}
                  className={`py-3.5 px-4 rounded-2xl font-black text-sm border-2 transition-all ${calcData.especie === 'gato' ? 'bg-[#266433] text-white border-[#266433]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}
                >
                  🐱 Gato (Presentación 180g)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black text-[#266433] uppercase tracking-wider mb-2">Nombre de tu mascota</label>
                <input type="text" placeholder="Ej. Max, Luna..." value={calcData.nombre} onChange={(e) => setCalcData({...calcData, nombre: e.target.value})} className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:outline-none focus:border-[#266433] font-bold text-slate-800 transition-colors"/>
              </div>

              <div>
                <label className="block text-xs font-black text-[#266433] uppercase tracking-wider mb-2">Distrito de entrega *</label>
                <select
                  required
                  value={calcData.distrito}
                  onChange={(e) => setCalcData({ ...calcData, distrito: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:outline-none focus:border-[#266433] font-bold text-slate-800 appearance-none"
                >
                  <option value="">Selecciona tu distrito...</option>
                  {TODOS_DISTRITOS.map((distrito) => (
                    <option key={distrito} value={distrito}>{distrito}</option>
                  ))}
                  <option value="Otro">Otro distrito de Lima / Callao</option>
                </select>
                {calcData.distrito && (
                  <p className="mt-2 text-xs font-extrabold text-[#266433] flex items-center gap-1.5 bg-[#F4F5FF] px-3 py-1.5 rounded-xl border border-[#266433]/15">
                    <Truck className="w-4 h-4 text-[#FE4811] shrink-0" />
                    <span>Reparto en {calcData.distrito}: <strong className="text-[#FE4811]">{diasRepartoDistrito}</strong></span>
                  </p>
                )}
              </div>

              {calcData.especie === 'perro' && (
                <>
                  <div>
                    <label className="block text-xs font-black text-[#266433] uppercase tracking-wider mb-2">Peso Actual (KG) *</label>
                    <input type="number" min="1" max="90" step="0.1" required placeholder="Ej. 12" value={calcData.peso} onChange={(e) => setCalcData({...calcData, peso: Number(e.target.value)})} className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:outline-none focus:border-[#FE4811] font-black text-slate-800 transition-colors"/>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-[#266433] uppercase tracking-wider mb-2">Etapa de Vida</label>
                    <select value={calcData.edad} onChange={(e) => setCalcData({...calcData, edad: e.target.value as any})} className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:outline-none focus:border-[#266433] font-bold text-slate-800 appearance-none">
                      <option value="cachorro">Cachorro (Menos de 1 año)</option>
                      <option value="adulto">Adulto (1 a 7 años)</option>
                      <option value="senior">Senior (Más de 7 años)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-[#266433] uppercase tracking-wider mb-2">Nivel de Actividad</label>
                    <select value={calcData.actividad} onChange={(e) => setCalcData({...calcData, actividad: e.target.value as any})} className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:outline-none focus:border-[#266433] font-bold text-slate-800 appearance-none">
                      <option value="baja">Baja (Paseos cortos, duerme mucho)</option>
                      <option value="moderada">Moderada (1 hora de paseo al día)</option>
                      <option value="alta">Alta (Muy activo, corre, deportista)</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {calcData.especie === 'perro' && (
              <>
                <div>
                  <label className="block text-xs font-black text-[#266433] uppercase tracking-wider mb-2">
                    Elige hasta 2 sabores para combinar en tu plan:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {RECETAS.map((r) => {
                      const active = selectedFlavors.includes(r.shortName);
                      return (
                        <button
                          type="button"
                          key={r.id}
                          onClick={() => toggleFlavor(r.shortName)}
                          className={`p-3 rounded-2xl border-2 text-xs font-black transition-all flex items-center justify-between ${active ? 'border-[#266433] bg-[#F4F5FF] text-[#266433]' : 'border-slate-200 bg-slate-50 text-slate-600'}`}
                        >
                          <span>{r.shortName}</span>
                          <span>{active ? '✓' : '+'}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={esPersonalizado}
                    onChange={(e) => setEsPersonalizado(e.target.checked)}
                    className="mt-1 accent-[#266433] w-4 h-4"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-[#266433] block">Planes Personalizados (Hipoalergénicos - 28 días)</strong>
                    Podemos retirar alguno de los ingredientes (como menudencia, espinaca o avena) en planes de 28 días.
                  </span>
                </label>
              </>
            )}

            <button type="submit" className="w-full bg-[#FE4811] hover:bg-[#e03e0a] text-white font-fantony font-black text-lg py-4 px-6 rounded-2xl shadow-xl transition-transform hover:scale-[1.02] flex justify-center items-center gap-2">
              <Calculator className="w-5 h-5" /> CALCULAR RACIÓN Y VER PRECIOS
            </button>
          </form>

          {calcResult > 0 && recommendedTier && (
            <div className="mt-10 animate-fade-in border-t-2 border-dashed border-slate-200 pt-8">
              <div className="bg-[#F4F5FF] rounded-3xl p-6 md:p-8 border border-[#266433]/20 text-center">
                <h3 className="font-fantony font-black text-[#266433] text-2xl mb-1">
                  {calcData.nombre ? `Plan ideal para ${calcData.nombre}` : 'Tu plan recomendado'}
                </h3>
                <p className="text-xs font-bold text-slate-600 mb-3">
                  {calcData.especie === 'perro'
                    ? `Cálculo estimado: ${calcResult}g/día • Presentación recomendada: ${recommendedTier.label}`
                    : 'Presentación especial para gatos: 180g'}
                </p>

                <div className="text-4xl sm:text-5xl font-fantony font-black text-[#FE4811] my-3">
                  Presentación {recommendedTier.label}
                </div>
                {calcData.especie === 'perro' && (
                  <p className="text-xs font-black text-[#266433] uppercase mb-4">
                    Sabores: {flavorsText} {esPersonalizado ? '• Plan Hipoalergénico (28 días)' : ''}
                  </p>
                )}

                {calcData.distrito && (
                  <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#266433]/20 text-xs font-extrabold text-[#266433] mb-6 shadow-sm">
                    <MapPin className="w-4 h-4 text-[#FE4811]" />
                    <span>Distrito: <strong>{calcData.distrito}</strong> • Días de reparto: <strong className="text-[#FE4811]">{diasRepartoDistrito}</strong></span>
                  </div>
                )}

                {esPersonalizado && recommendedTier.personalizado28 ? (
                  <div className="max-w-sm mx-auto bg-white p-5 rounded-2xl border-2 border-[#266433] mb-6 shadow-md">
                    <span className="text-xs font-black text-[#FE4811] uppercase block">Plan Personalizado (Hipoalergénico) • 28 días</span>
                    <span className="font-fantony font-black text-3xl text-[#266433] block my-1">S/ {recommendedTier.personalizado28}</span>
                    <span className="text-[11px] text-slate-500 font-bold">Incluye Teleconsulta Veterinaria</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                      <span className="text-[11px] font-black text-slate-800 uppercase block">Plan 7 días</span>
                      <span className="text-[10px] text-[#FE4811] font-bold block mb-1">(Nuevos clientes)</span>
                      <span className="font-fantony font-black text-2xl text-[#266433]">S/ {recommendedTier.plan7}</span>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                      <span className="text-[11px] font-black text-slate-800 uppercase block">Plan 14 días</span>
                      <span className="text-[10px] text-slate-400 font-bold block mb-1">Quincenal</span>
                      <span className="font-fantony font-black text-2xl text-[#266433]">S/ {recommendedTier.plan14}</span>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border-2 border-[#266433] shadow-md">
                      <span className="text-[11px] font-black text-[#266433] uppercase block">Plan 28 días</span>
                      <span className="text-[10px] text-[#266433] font-bold block mb-1">Mensual + Teleconsulta</span>
                      <span className="font-fantony font-black text-2xl text-[#266433]">S/ {recommendedTier.plan28}</span>
                    </div>
                  </div>
                )}

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `¡Hola Patita Verde! 🐾 Usé la calculadora nutricional.\n` +
                    `• Mascota: ${calcData.especie.toUpperCase()}${calcData.nombre ? ` (${calcData.nombre})` : ''}\n` +
                    (calcData.distrito ? `• Distrito: ${calcData.distrito} (Reparto: ${diasRepartoDistrito})\n` : '') +
                    (calcData.especie === 'perro' ? `• Peso: ${calcData.peso}kg | Actividad: ${calcData.actividad}\n` : '') +
                    `• Presentación: ${recommendedTier.label}\n` +
                    (calcData.especie === 'perro' ? `• Sabores: ${flavorsText}\n` : '') +
                    (esPersonalizado ? `• Modalidad: Plan Personalizado (Hipoalergénico) 28 días (S/ ${recommendedTier.personalizado28})\n` : '') +
                    `Quisiera solicitar mi plan y coordinar la teleconsulta veterinaria.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-sm px-8 py-4 rounded-full shadow-lg transition-transform hover:scale-105 gap-2 uppercase tracking-wide"
                >
                  <WhatsAppIcon className="w-5 h-5" /> SOLICITAR PLAN POR WHATSAPP
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// --- MAIN APP (Layout & Router) ---
export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <MainLayout />
    </Router>
  );
}

function MainLayout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [legalModal, setLegalModal] = useState<'terminos' | 'privacidad' | 'envios' | 'reclamaciones' | null>(null);
  const [reclamoEnviado, setReclamoEnviado] = useState(false);

  const handleWhatsAppOrder = (customMessage: string) => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage)}`, '_blank');
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const getNavClass = (path: string) => {
    return location.pathname === path 
      ? 'bg-[#266433] text-white' 
      : 'text-[#266433] hover:bg-[#F4F5FF]';
  };

  return (
    <div className="min-h-screen bg-white font-montserrat text-slate-900 selection:bg-[#FE4811] selection:text-white">
      
      <style>{`
        .animate-fade-in { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* TOPBAR */}
      <div className="bg-[#266433] text-white text-xs py-2.5 px-4 text-center font-bold tracking-wider flex items-center justify-center gap-2">
        <Stethoscope className="w-4 h-4 text-[#CFD1FC] shrink-0" />
        <span>
          TELECONSULTA VETERINARIA INCLUIDA CON TU PLAN. CONOCE MÁS{' '}
          <Link to="/planes" className="underline font-black text-[#CFD1FC] hover:text-white transition-colors">AQUÍ</Link>
        </span>
      </div>

      {/* NAVBAR FIJO CON NUEVA DISTRIBUCIÓN */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo siempre redirige a Inicio */}
            <div className="flex items-center gap-6 lg:gap-8">
              <Link to="/" className="flex items-center gap-2 group text-left shrink-0">
                <img 
                  src="/img/Logotipos-sinslogan-01.png" 
                  alt="Logo Patita Verde" 
                  className="h-28 sm:h-32 w-auto object-contain group-hover:scale-105 transition-transform duration-300" 
                />
              </Link>

              {/* Desktop Links: Inicio - Nuestras Recetas - Gatos - Calculadora - Veterinario - FAQ */}
              <div className="hidden lg:flex items-center space-x-1.5">
                <Link to="/" className={`px-3.5 py-2 rounded-full text-sm font-bold transition-colors ${getNavClass('/')}`}>Inicio</Link>
                <Link to="/planes" className={`px-3.5 py-2 rounded-full text-sm font-bold transition-colors ${getNavClass('/planes')}`}>Nuestras Recetas</Link>
                <Link to="/gatos" className={`px-3.5 py-2 rounded-full text-sm font-bold transition-colors ${getNavClass('/gatos')}`}>Gatos</Link>
                <Link to="/calculadora" className={`relative px-4 py-2 rounded-full text-sm font-black transition-colors shadow-sm ${location.pathname === '/calculadora' ? 'bg-[#FE4811] text-white' : 'bg-[#FFF3EF] text-[#FE4811] hover:bg-[#FE4811] hover:text-white border border-[#FE4811]/25'}`}>
                  Calculadora
                  <span className="absolute -top-2 -right-2 bg-[#266433] text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider">¡Nuevo!</span>
                </Link>
                <Link to="/nutricionistas" className={`px-3.5 py-2 rounded-full text-sm font-bold transition-colors ${getNavClass('/nutricionistas')}`}>Veterinario</Link>
                <Link to="/faq" className={`px-3.5 py-2 rounded-full text-sm font-bold transition-colors ${getNavClass('/faq')}`}>FAQ</Link>
              </div>
            </div>

            {/* Íconos de Usuario y Carrito a la derecha */}
            <div className="hidden md:flex items-center space-x-2.5">
              <button
                onClick={() => handleWhatsAppOrder('¡Hola Patita Verde! 🐾 Quisiera acceder o consultar sobre mi cuenta y pedidos.')}
                title="Área de cliente"
                className="p-2.5 text-[#266433] hover:bg-[#F4F5FF] rounded-full transition-colors border border-slate-200"
              >
                <User className="w-5 h-5" />
              </button>
              <Link
                to="/planes"
                title="Armar mi plan"
                className="relative p-2.5 bg-[#266433] text-white rounded-full hover:bg-[#1f5028] transition-all shadow-sm"
              >
                <ShoppingBag className="w-5 h-5" />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <div className="flex lg:hidden items-center gap-2">
              <Link to="/planes" className="p-2.5 bg-[#266433] text-white rounded-full">
                <ShoppingBag className="w-4 h-4" />
              </Link>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-[#266433] bg-[#F4F5FF] rounded-xl">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-1.5 shadow-2xl absolute w-full left-0">
            <Link to="/" className="block w-full text-left px-4 py-3 rounded-xl font-extrabold text-[#266433] hover:bg-[#F4F5FF]">Inicio</Link>
            <Link to="/planes" className="block w-full text-left px-4 py-3 rounded-xl font-extrabold text-[#266433] hover:bg-[#F4F5FF]">Nuestras Recetas y Planes</Link>
            <Link to="/gatos" className="block w-full text-left px-4 py-3 rounded-xl font-extrabold text-[#266433] hover:bg-[#F4F5FF]">Gatos</Link>
            <Link to="/calculadora" className="block w-full text-left px-4 py-3 rounded-xl font-extrabold bg-[#FE4811] text-white shadow-md">Calculadora de Porciones</Link>
            <Link to="/nutricionistas" className="block w-full text-left px-4 py-3 rounded-xl font-extrabold text-[#266433] hover:bg-[#F4F5FF]">Veterinario</Link>
            <Link to="/faq" className="block w-full text-left px-4 py-3 rounded-xl font-extrabold text-[#266433] hover:bg-[#F4F5FF]">Preguntas Frecuentes (FAQ)</Link>
          </div>
        )}
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<HomeView handleWhatsAppOrder={handleWhatsAppOrder} />} />
          <Route path="/planes" element={<PlanesView handleWhatsAppOrder={handleWhatsAppOrder} />} />
          <Route path="/gatos" element={<GatosView handleWhatsAppOrder={handleWhatsAppOrder} />} />
          <Route path="/nutricionistas" element={<NutricionistasView handleWhatsAppOrder={handleWhatsAppOrder} />} />
          <Route path="/calculadora" element={<CalculadoraView />} />
          <Route path="/faq" element={<FaqView handleWhatsAppOrder={handleWhatsAppOrder} />} />
        </Routes>
      </main>

      {/* FOOTER COMPLETO CON CONTACTO, REDES, POLÍTICAS Y LIBRO DE RECLAMACIONES */}
      <footer className="bg-[#266433] text-white pt-16 pb-12 border-t border-[#1f5028]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
            
            {/* Columna 1: Marca + Contacto directo + Redes */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <PawPrint className="w-6 h-6 text-[#CFD1FC]" />
                <span className="font-fantony font-black text-2xl text-white tracking-tight">PATITA VERDE®</span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed font-montserrat">
                Alimento natural cocido formulado por veterinarios para mejorar la salud y vitalidad de tu mascota.
              </p>
              <div className="space-y-1.5 text-xs text-white/90 font-semibold pt-1">
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#CFD1FC]">
                  <Phone className="w-3.5 h-3.5 text-[#CFD1FC]" /> {WHATSAPP_DISPLAY}
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 hover:text-[#CFD1FC]">
                  <Mail className="w-3.5 h-3.5 text-[#CFD1FC]" /> {CONTACT_EMAIL}
                </a>
              </div>
              {/* Redes sociales */}
              <div className="flex items-center gap-2.5 pt-2">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-bold transition-colors">Instagram</a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-bold transition-colors">Facebook</a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-bold transition-colors">TikTok</a>
              </div>
            </div>

            {/* Columna 2: Navegación completa */}
            <div>
              <h4 className="font-fantony font-black text-sm uppercase tracking-wider mb-4 text-[#CFD1FC]">Navegación</h4>
              <ul className="space-y-2.5 text-xs font-bold text-white/90 font-montserrat">
                <li><Link to="/" className="hover:text-[#CFD1FC]">Inicio</Link></li>
                <li><Link to="/planes" className="hover:text-[#CFD1FC]">Nuestras Recetas y Planes</Link></li>
                <li><Link to="/gatos" className="hover:text-[#CFD1FC]">Menú para Gatos</Link></li>
                <li><Link to="/calculadora" className="hover:text-[#CFD1FC]">Calculadora Nutricional</Link></li>
                <li><Link to="/nutricionistas" className="hover:text-[#CFD1FC]">Área Veterinaria</Link></li>
                <li><Link to="/faq" className="hover:text-[#CFD1FC]">Preguntas Frecuentes (FAQ)</Link></li>
              </ul>
            </div>

            {/* Columna 3: Atención al cliente */}
            <div>
              <h4 className="font-fantony font-black text-sm uppercase tracking-wider mb-4 text-[#CFD1FC]">Atención al Cliente</h4>
              <ul className="space-y-2.5 text-xs font-bold text-white/90 font-montserrat">
                <li><Link to="/calculadora" className="hover:text-[#CFD1FC]">Consulta tu Día de Reparto</Link></li>
                <li><Link to="/nutricionistas" className="hover:text-[#CFD1FC]">Teleconsulta Veterinaria</Link></li>
                <li><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#CFD1FC]">Asesoría por WhatsApp</a></li>
              </ul>
            </div>

            {/* Columna 4: Políticas y Libro de Reclamaciones */}
            <div>
              <h4 className="font-fantony font-black text-sm uppercase tracking-wider mb-4 text-[#CFD1FC]">Políticas y Legal</h4>
              <ul className="space-y-2.5 text-xs font-bold text-white/90 font-montserrat">
                <li>
                  <button type="button" onClick={() => setLegalModal('terminos')} className="hover:text-[#CFD1FC] text-left">
                    Términos y Condiciones
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalModal('privacidad')} className="hover:text-[#CFD1FC] text-left">
                    Política de Privacidad
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalModal('envios')} className="hover:text-[#CFD1FC] text-left">
                    Políticas de Envío y Cambios
                  </button>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => { setReclamoEnviado(false); setLegalModal('reclamaciones'); }}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 px-3.5 py-2.5 rounded-xl text-xs font-black text-white transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-[#CFD1FC]" /> Libro de Reclamaciones
                  </button>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/75 gap-4 font-montserrat">
            <p>© 2026 PATITA VERDE. Desarrollado por ALXSOLUTIONS.</p>
            <p className="flex items-center gap-1.5">Hecho con <Heart className="w-3.5 h-3.5 text-[#FE4811] fill-[#FE4811]" /> para perritos y gatitos felices.</p>
          </div>
        </div>
      </footer>

      {/* MODAL DE POLÍTICAS Y FORMULARIO DE LIBRO DE RECLAMACIONES */}
      {legalModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setLegalModal(null)} />
          <div className="relative bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto font-montserrat animate-fade-in">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#266433]" />
                <h3 className="font-fantony font-black text-[#266433] text-xl">
                  {legalModal === 'terminos' && 'Términos y Condiciones'}
                  {legalModal === 'privacidad' && 'Política de Privacidad'}
                  {legalModal === 'envios' && 'Políticas de Envío y Cambios'}
                  {legalModal === 'reclamaciones' && 'Libro de Reclamaciones Virtual'}
                </h3>
              </div>
              <button onClick={() => setLegalModal(null)} className="p-1.5 rounded-full bg-slate-100 text-slate-600 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            {legalModal === 'terminos' && (
              <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p><strong>1. Alcance del servicio:</strong> Patita Verde elabora y distribuye planes de alimento natural cocido para perros y gatos en Lima Metropolitana y Callao.</p>
                <p><strong>2. Planes y modalidades:</strong> Los planes disponibles son de 7 días (exclusivo para nuevos clientes), 14 días y 28 días. Los planes personalizados hipoalergénicos (retiro de un ingrediente) aplican únicamente en la modalidad de 28 días.</p>
                <p><strong>3. Teleconsulta Veterinaria:</strong> El acceso a la teleconsulta incluida con el plan se coordina vía WhatsApp según disponibilidad horaria de nuestro médico veterinario.</p>
              </div>
            )}

            {legalModal === 'privacidad' && (
              <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p><strong>Protección de datos personales:</strong> De acuerdo con la Ley N° 29733 (Ley de Protección de Datos Personales del Perú), los datos proporcionados (nombre, teléfono, distrito, dirección y datos de tu mascota) se utilizan exclusivamente para calcular porciones, gestionar entregas y brindar asesoría nutricional.</p>
                <p>Patita Verde no comercializa ni cede información personal a terceros ajenos a la operación logística de entrega.</p>
              </div>
            )}

            {legalModal === 'envios' && (
              <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p><strong>1. Cronograma de despacho:</strong> Las entregas se realizan según el día asignado a cada distrito de Lima Metropolitana y Callao.</p>
                <p><strong>2. Conservación en recepción:</strong> Al tratarse de alimento natural cocido sin preservantes, el cliente debe refrigerar o congelar las raciones inmediatamente después de la entrega.</p>
                <p><strong>3. Cambios o incidencias:</strong> Cualquier observación sobre el pedido debe reportarse dentro de las primeras 24 horas posteriores a la recepción vía WhatsApp para su atención inmediata.</p>
              </div>
            )}

            {legalModal === 'reclamaciones' && (
              reclamoEnviado ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#266433] mx-auto" />
                  <h4 className="font-fantony font-black text-[#266433] text-xl">Hoja de Reclamación Registrada</h4>
                  <p className="text-xs text-slate-600">Hemos recibido tu registro conforme al Código de Protección y Defensa del Consumidor. Te responderemos al correo registrado en un plazo máximo de 15 días hábiles.</p>
                  <button onClick={() => setLegalModal(null)} className="mt-2 bg-[#266433] text-white text-xs font-black px-6 py-3 rounded-full">Cerrar</button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setReclamoEnviado(true);
                  }}
                  className="space-y-3.5 text-xs"
                >
                  <p className="text-slate-500">Conforme a lo establecido en el Código de Protección y Defensa del Consumidor (Ley N° 29571), pon a tu disposición nuestro Libro de Reclamaciones.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Nombres y Apellidos *</label>
                      <input type="text" required className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50" />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">DNI / CE *</label>
                      <input type="text" required className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50" />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Correo electrónico *</label>
                      <input type="email" required className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50" />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Teléfono / WhatsApp *</label>
                      <input type="tel" required className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50" />
                    </div>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Tipo de registro *</label>
                    <select required className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50">
                      <option value="reclamo">Reclamo (Disconformidad relacionada a los productos o servicios)</option>
                      <option value="queja">Queja (Malestar o descontento respecto a la atención al público)</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Detalle del reclamo o queja *</label>
                    <textarea rows={3} required placeholder="Describe lo sucedido y tu pedido..." className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50" />
                  </div>
                  <button type="submit" className="w-full bg-[#FE4811] hover:bg-[#e03e0a] text-white font-black py-3.5 rounded-xl shadow-md uppercase tracking-wider">
                    Enviar Hoja de Reclamación
                  </button>
                </form>
              )
            )}
          </div>
        </div>
      )}

      {/* BOTÓN FLOTANTE OFICIAL DE WHATSAPP */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center group">
        {showTooltip && (
          <div className="relative bg-white text-slate-800 text-xs font-extrabold px-4 py-2.5 rounded-2xl shadow-2xl mr-3 border border-[#266433]/20 flex items-center gap-2 animate-fade-in hidden sm:flex font-montserrat">
            <span>Haz tu pedido o consulta por WhatsApp 🐾</span>
            <button onClick={() => setShowTooltip(false)} className="text-slate-400 hover:text-slate-600 p-0.5">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('¡Hola Patita Verde! 🐾 Quisiera información sobre los planes de alimento natural.')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center border-2 border-white relative"
        >
          <WhatsAppIcon className="w-7 h-7" />
          <span className="absolute top-0 right-0 w-3 h-3 bg-[#FE4811] rounded-full border-2 border-white animate-ping" />
        </a>
      </div>

    </div>
  );
}