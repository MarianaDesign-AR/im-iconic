export interface StyleDef {
  id: string;
  name: string;
  tagline: string;
  description: string;
  traits: string[];
  palette: string[];
  emoji: string;
}

export const STYLES: StyleDef[] = [
  {
    id: 'coquette',
    name: 'Coquette',
    tagline: 'Feminidad coqueta y romántica',
    description:
      'Moños, encajes, tonos rosados y detalles tiernos. Una estética que celebra lo femenino con coquetería y encanto.',
    traits: ['moños', 'encaje', 'rosa', 'romántico', 'tierno', 'femenino', 'lazos'],
    palette: ['#ffd3e3', '#ff85b3', '#f76aa0', '#fff5f8'],
    emoji: '🎀',
  },
  {
    id: 'old-money',
    name: 'Old Money',
    tagline: 'Elegancia atemporal y discreta',
    description:
      'Lujo silencioso, materiales nobles, cortes clásicos y paleta neutra. Riqueza sin ostentación.',
    traits: ['elegante', 'clásico', 'neutro', 'beis', 'calidad', 'sofisticado', 'tiempos'],
    palette: ['#e9d9c5', '#b39574', '#5b6470', '#fffaf8'],
    emoji: '🛥️',
  },
  {
    id: 'clean-girl',
    name: 'Clean Girl',
    tagline: 'Frescura natural y pulida',
    description:
      'Piel luminosa, líneas limpias, accesorios minimalistas y actitud relajada. Menos es más.',
    traits: ['natural', 'limpio', 'frescura', 'minimal', 'glow', 'sencillo', 'cuidado'],
    palette: ['#f7f1ea', '#e8c9b0', '#d9a38f', '#fffaf8'],
    emoji: '✨',
  },
  {
    id: 'soft-girl',
    name: 'Soft Girl',
    tagline: 'Suavidad nostálgica y soñadora',
    description:
      'Pastel, flores, corazones y vibra tierna. Una energía dulce, soñadora y acogedora.',
    traits: ['pastel', 'flores', 'dulce', 'suave', 'soñador', 'corazones', 'tierno'],
    palette: ['#ffe9f0', '#f3edff', '#ffd3e3', '#fffaf8'],
    emoji: '🌸',
  },
  {
    id: 'y2k',
    name: 'Y2K',
    tagline: 'Nostalgia 2000 con actitud',
    description:
      'Crops, jeans de tiro bajo, brillos, tonos metálicos y accesorios divertidos. El año 2000 vive.',
    traits: ['crop', 'brillo', 'metalizado', 'juvenil', 'atrevido', 'nostalgia', 'colorido'],
    palette: ['#c4f0ff', '#ffd3e3', '#d4bcff', '#fffaf8'],
    emoji: '💿',
  },
  {
    id: 'minimalista',
    name: 'Minimalista',
    tagline: 'Líneas puras y paleta sobria',
    description:
      'Formas esenciales, neutros y funcionalidad. Solo lo necesario, ejecutado con precisión.',
    traits: ['minimal', 'neutro', 'básico', 'sencillo', 'limpio', 'monocromo', 'esencial'],
    palette: ['#f5f5f5', '#d9d9d9', '#8c8c8c', '#fffaf8'],
    emoji: '⬜',
  },
  {
    id: 'aesthetic',
    name: 'Aesthetic',
    tagline: 'Curaduría visual e inspiradora',
    description:
      'Composiciones cuidadas, paletas armoniosas y atmósfera de revista. Cada detalle es intencional.',
    traits: ['curado', 'armonía', 'inspirador', 'visual', 'artístico', 'paleta', 'mood'],
    palette: ['#e6d9ff', '#ffd3e3', '#dab1e0', '#fffaf8'],
    emoji: '📷',
  },
  {
    id: 'streetwear',
    name: 'Streetwear',
    tagline: 'Urbano, cómodo y con carácter',
    description:
      'Oversize, gráficos, zapatillas y capas. Comodidad de calle con personalidad fuerte.',
    traits: ['urbano', 'oversize', 'gráfico', 'cómodo', 'calle', 'zapatillas', 'atrevido'],
    palette: ['#2b2b2b', '#7eb0d5', '#e3b778', '#fffaf8'],
    emoji: '🧢',
  },
  {
    id: 'romantic',
    name: 'Romantic',
    tagline: 'Encajes, vuelos y melancolía bella',
    description:
      'Tejidos translúcidos, tonos polvo y siluetas fluidas. Romance en cada detalle.',
    traits: ['romántico', 'encaje', 'vuelos', 'fluido', 'nostálgico', 'vintage', 'dulce'],
    palette: ['#ffe9f0', '#e8c9b0', '#dab1e0', '#fffaf8'],
    emoji: '🌹',
  },
  {
    id: 'preppy',
    name: 'Preppy',
    tagline: 'Universitario, pulcro y clásico',
    description:
      'Rayas, polos, blazers y paleta marina. Estilo colegiado con un toque deportivo elegante.',
    traits: ['clásico', 'rayas', 'blazer', 'marino', 'universitario', 'pulcro', 'elegante'],
    palette: ['#7eb0d5', '#fffaf8', '#e3b778', '#b83969'],
    emoji: '🧣',
  },
  {
    id: 'dark-academia',
    name: 'Dark Academia',
    tagline: 'Bibliotecas, pluma y nostalgia intelectual',
    description:
      'Tonos oscuros, tweed, libretas y aura literaria. Romanticismo por el conocimiento y lo clásico.',
    traits: ['oscuro', 'literario', 'vintage', 'tweed', 'nostálgico', 'intelectual', 'marrón'],
    palette: ['#4a3829', '#7a5c42', '#c9a87c', '#fffaf8'],
    emoji: '📚',
  },
  {
    id: 'boho-chic',
    name: 'Boho Chic',
    tagline: 'Libre, artesanal y aventurera',
    description:
      'Estampados étnicos, flecos, tonos tierra y espíritu nómada. Bohemio con estilo cuidado.',
    traits: ['bohemio', 'flecos', 'étnico', 'tierra', 'libre', 'artesanal', 'aventurero'],
    palette: ['#d9a38f', '#b39574', '#7fc8a9', '#fffaf8'],
    emoji: '🪶',
  },
];

export function getStyle(id: string): StyleDef | undefined {
  return STYLES.find((s) => s.id === id);
}
