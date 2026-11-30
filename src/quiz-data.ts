export interface QuizOption {
  id: string;
  label: string;
  emoji?: string;
  styleTags: string[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  category: string;
  layout: 'cards' | 'swatches' | 'buttons';
  options: QuizOption[];
}

export const QUIZ: QuizQuestion[] = [
  {
    id: 'paleta',
    prompt: 'Si tu armario fuera una paleta, ¿qué tonos dominarían?',
    category: 'Color',
    layout: 'swatches',
    options: [
      { id: 'rosa', label: 'Rosas pastel y empolvados', emoji: '🎀', styleTags: ['coquette', 'soft-girl', 'romántico', 'tierno'] },
      { id: 'neutros', label: 'Beis, marfil y camel', emoji: '🧴', styleTags: ['old-money', 'minimalista', 'clean-girl', 'clásico'] },
      { id: 'pastel', label: 'Lilas, menta y celeste', emoji: '🫧', styleTags: ['soft-girl', 'aesthetic', 'y2k', 'soñador'] },
      { id: 'oscuros', label: 'Marrón oscuro, negro, burdeos', emoji: '🕯️', styleTags: ['dark-academia', 'streetwear', 'intelectual'] },
      { id: 'tierra', label: 'Terracota, mostaza, olivo', emoji: '🍂', styleTags: ['boho-chic', 'romantic', 'artesanal'] },
      { id: 'brillo', label: 'Metalizados y colores chillón', emoji: '💿', styleTags: ['y2k', 'streetwear', 'atrevido'] },
    ],
  },
  {
    id: 'prenda',
    prompt: '¿Qué prenda sientes más "tú"?',
    category: 'Moda',
    layout: 'cards',
    options: [
      { id: 'vestido', label: 'Vestido con vuelos y encaje', emoji: '👗', styleTags: ['coquette', 'romantic', 'soft-girl', 'romántico'] },
      { id: 'blazer', label: 'Blazer bien cortado y camisa', emoji: '🧥', styleTags: ['old-money', 'preppy', 'clásico', 'elegante'] },
      { id: 'crop', label: 'Crop top y jeans de tiro bajo', emoji: '👚', styleTags: ['y2k', 'streetwear', 'atrevido', 'juvenil'] },
      { id: 'oversize', label: 'Hoodie oversize y joggers', emoji: '🧥', styleTags: ['streetwear', 'urbano', 'cómodo'] },
      { id: 'lino', label: 'Lino suelto y sandalias', emoji: '🩴', styleTags: ['boho-chic', 'clean-girl', 'natural', 'libre'] },
      { id: 'mono', label: 'Conjunto monocromático pulcro', emoji: '🧍', styleTags: ['minimalista', 'clean-girl', 'minimal', 'limpio'] },
    ],
  },
  {
    id: 'accesorio',
    prompt: 'Tu accesorio indispensable es…',
    category: 'Accesorios',
    layout: 'cards',
    options: [
      { id: 'mono', label: 'Un moño o listón en el pelo', emoji: '🎀', styleTags: ['coquette', 'soft-girl', 'tierno', 'femenino'] },
      { id: 'perlas', label: 'Perlas o aretes discretos', emoji: '📿', styleTags: ['old-money', 'preppy', 'elegante', 'clásico'] },
      { id: 'gafas', label: 'Gafas de sol de tendencia', emoji: '🕶️', styleTags: ['y2k', 'streetwear', 'aesthetic', 'atrevido'] },
      { id: 'sombrero', label: 'Sombrero de ala y botines', emoji: '👒', styleTags: ['boho-chic', 'romantic', 'artesanal'] },
      { id: 'reloj', label: 'Un reloj minimalista', emoji: '⌚', styleTags: ['minimalista', 'clean-girl', 'minimal', 'sencillo'] },
      { id: 'libro', label: 'Un libro bajo el brazo', emoji: '📖', styleTags: ['dark-academia', 'intelectual', 'literario'] },
    ],
  },
  {
    id: 'maquillaje',
    prompt: 'Tu maquillaje favorito va hacia…',
    category: 'Belleza',
    layout: 'buttons',
    options: [
      { id: 'glow', label: 'Piel glow y labios glossy', emoji: '✨', styleTags: ['clean-girl', 'soft-girl', 'frescura', 'natural'] },
      { id: 'labial', label: 'Labial rojo y delineado preciso', emoji: '💄', styleTags: ['old-money', 'romantic', 'clásico', 'elegante'] },
      { id: 'nada', label: 'Casi nada, solo cuidado de piel', emoji: '🧴', styleTags: ['minimalista', 'clean-girl', 'minimal', 'sencillo'] },
      { id: 'brillo', label: 'Brillos, liner colorido y gráficos', emoji: '🦋', styleTags: ['y2k', 'aesthetic', 'atrevido', 'colorido'] },
      { id: 'rosado', label: 'Rubor rosado y mejillas sonrosadas', emoji: '🌷', styleTags: ['coquette', 'soft-girl', 'romántico', 'tierno'] },
      { id: 'oscuro', label: 'Tonos oscuros y labios vino', emoji: '🍷', styleTags: ['dark-academia', 'streetwear', 'oscuro'] },
    ],
  },
  {
    id: 'decoracion',
    prompt: 'Tu habitación ideal se ve como…',
    category: 'Decoración',
    layout: 'cards',
    options: [
      { id: 'lazos', label: 'Moños, cojines rosados y luces cálidas', emoji: '🎀', styleTags: ['coquette', 'soft-girl', 'tierno', 'femenino'] },
      { id: 'madera', label: 'Madera noble, lino y líneas limpias', emoji: '🪵', styleTags: ['old-money', 'minimalista', 'clásico', 'elegante'] },
      { id: 'poster', label: 'Pósters retro y luces de neón', emoji: '🟪', styleTags: ['y2k', 'streetwear', 'atrevido', 'juvenil'] },
      { id: 'libros', label: 'Estantería llena y lámpara de mesa', emoji: '📚', styleTags: ['dark-academia', 'intelectual', 'literario', 'vintage'] },
      { id: 'plantas', label: 'Plantas, tapetes tejidos y tonos tierra', emoji: '🪴', styleTags: ['boho-chic', 'clean-girl', 'natural', 'artesanal'] },
      { id: 'mono2', label: 'Blanco, orden y superficies vacías', emoji: '⬜', styleTags: ['minimalista', 'minimal', 'limpio', 'sencillo'] },
    ],
  },
  {
    id: 'musica',
    prompt: 'Pones esta música para tu día perfecto…',
    category: 'Música',
    layout: 'buttons',
    options: [
      { id: 'indie', label: 'Indie dulce y acústico', emoji: '🎶', styleTags: ['soft-girl', 'boho-chic', 'soñador', 'romántico'] },
      { id: 'clasica', label: 'Clásica o jazz suave', emoji: '🎻', styleTags: ['old-money', 'dark-academia', 'clásico', 'elegante'] },
      { id: 'pop', label: 'Pop brillante de los 2000', emoji: '🎤', styleTags: ['y2k', 'aesthetic', 'juvenil', 'colorido'] },
      { id: 'lofi', label: 'Lo-fi para concentrarse', emoji: '🎧', styleTags: ['minimalista', 'aesthetic', 'limpio', 'sencillo'] },
      { id: 'urbano', label: 'Reggaetón y trap', emoji: '🔊', styleTags: ['streetwear', 'urbano', 'atrevido'] },
      { id: 'bolero', label: 'Bolero y baladas románticas', emoji: '💞', styleTags: ['romantic', 'coquette', 'romántico', 'nostálgico'] },
    ],
  },
  {
    id: 'finde',
    prompt: 'Tu plan de fin de semana ideal es…',
    category: 'Estilo de vida',
    layout: 'cards',
    options: [
      { id: 'picnic', label: 'Picnic con mantel y flores', emoji: '🧺', styleTags: ['coquette', 'soft-girl', 'romantic', 'romántico'] },
      { id: 'cafe', label: 'Café de especialidad y lectura', emoji: '☕', styleTags: ['old-money', 'dark-academia', 'clásico', 'intelectual'] },
      { id: 'shopping', label: 'Shopping y fotos con amigas', emoji: '🛍️', styleTags: ['y2k', 'aesthetic', 'juvenil', 'colorido'] },
      { id: 'skate', label: 'Skate, parque y comida callejera', emoji: '🛹', styleTags: ['streetwear', 'urbano', 'atrevido'] },
      { id: 'spa', label: 'Rutina de cuidado y sauna', emoji: '🧖', styleTags: ['clean-girl', 'minimalista', 'natural', 'sencillo'] },
      { id: 'viaje', label: 'Viaje espontáneo a un pueblo', emoji: '🚐', styleTags: ['boho-chic', 'romantic', 'aventurero', 'libre'] },
    ],
  },
  {
    id: 'vibra',
    prompt: '¿Qué vibra describe mejor tu esencia?',
    category: 'Personalidad',
    layout: 'buttons',
    options: [
      { id: 'tierna', label: 'Tierna y soñadora', emoji: '🌷', styleTags: ['soft-girl', 'coquette', 'tierno', 'soñador'] },
      { id: 'elegante', label: 'Elegante y serena', emoji: '🦢', styleTags: ['old-money', 'minimalista', 'clásico', 'elegante'] },
      { id: 'atrevida', label: 'Atrevida y divertida', emoji: '🔥', styleTags: ['y2k', 'streetwear', 'atrevido', 'juvenil'] },
      { id: 'libre', label: 'Libre y aventurera', emoji: '🪶', styleTags: ['boho-chic', 'romantic', 'libre', 'aventurero'] },
      { id: 'intensa', label: 'Intensa y curiosa', emoji: '🗝️', styleTags: ['dark-academia', 'aesthetic', 'intelectual', 'literario'] },
      { id: 'pulcra', label: 'Pulcra y fresca', emoji: '💧', styleTags: ['clean-girl', 'minimalista', 'frescura', 'limpio'] },
    ],
  },
];
