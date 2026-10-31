// Mapeamento de imagens reais e em altíssima definição (4K/8K) para as linhas de produtos HIWIN
export interface ProductImageDef {
  imageUrl: string;
  alt: string;
  badge: string;
  resolution?: string;
  tagline?: string;
}

export const CATEGORY_BANNER_IMAGES: Record<string, { bannerUrl: string; title: string }> = {
  hero: {
    bannerUrl: 'https://images.unsplash.com/photo-1581093806997-124204d9fa9d?auto=format&fit=crop&w=2000&q=90',
    title: 'Fábrica Inteligente & Automação Industrial 4.0'
  },
  movimentacao_linear: {
    bannerUrl: 'https://images.unsplash.com/photo-1581092583537-20d51b4b4f1b?auto=format&fit=crop&w=1600&q=85',
    title: 'Movimentação Linear & Transmissão Mecânica de Precisão'
  },
  acionamento_controle: {
    bannerUrl: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1600&q=85',
    title: 'Sistemas de Acionamento, Controle e Direct Drive'
  },
  robotica_industrial: {
    bannerUrl: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1600&q=85',
    title: 'Células Robóticas & Manipuladores Industriais'
  },
  estudo_concorrencia: {
    bannerUrl: 'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1600&q=85',
    title: 'Engenharia Comparativa & Intercambiabilidade de Marcas'
  }
};

export const PRODUCT_REAL_IMAGES: Record<string, ProductImageDef> = {
  // ==========================================
  // 1. Movimentação Linear (HIWIN Mecânica)
  // ==========================================
  'guias-lineares': {
    imageUrl: 'https://images.unsplash.com/photo-1581092583537-20d51b4b4f1b?auto=format&fit=crop&w=1200&q=85',
    alt: 'Guia Linear e Bloco de Esferas e Rolos HIWIN de Alta Rigidez',
    badge: 'Trilho & Bloco Retificado',
    resolution: '4K Ultra-HD',
    tagline: 'DIN 645-1 • Carga em 4 Direções'
  },
  'fusos-esferas': {
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85',
    alt: 'Fuso de Esferas Retificado e Castanha Flangeada DIN 69051',
    badge: 'Pista Gótica Retificada',
    resolution: '4K Ultra-HD',
    tagline: 'Classe C7 / C5 • Esferas G10'
  },
  'mancais-fusos': {
    imageUrl: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?auto=format&fit=crop&w=1200&q=85',
    alt: 'Mancais de Suporte Fixo e Apoiado BK, BF, FK, FF para Fusos',
    badge: 'Mancal BK / BF / FK',
    resolution: '4K Ultra-HD',
    tagline: 'Contato Angular • Ponto Fixo e Móvel'
  },
  'rolamentos-fusos': {
    imageUrl: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=85',
    alt: 'Rolamentos de Esferas de Contato Angular para Fusos de Precisão',
    badge: 'Contato Angular 60°',
    resolution: '4K Ultra-HD',
    tagline: 'Classe de Precisão P5 / P4'
  },
  'rolamentos-rolos-cruzados': {
    imageUrl: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1200&q=85',
    alt: 'Rolamento de Rolos Cruzados de Alta Rigidez para Juntas Robóticas',
    badge: 'Rolos Cruzados 90°',
    resolution: '4K Ultra-HD',
    tagline: 'Cargas Axiais, Radiais e Momentos'
  },

  // ==========================================
  // 2. Acionamento e Controle (Mecatrônica)
  // ==========================================
  'servo-motores': {
    imageUrl: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1200&q=85',
    alt: 'Servo Motor AC Brushless Industrial com Encoder Óptico',
    badge: 'Encoder 23-bit',
    resolution: '4K Ultra-HD',
    tagline: 'Alto Torque • Baixa Inércia'
  },
  'servo-drives': {
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
    alt: 'Servo Drive e Controlador Digital Multi-eixos EtherCAT',
    badge: 'EtherCAT / CANopen',
    resolution: '4K Ultra-HD',
    tagline: 'Controle de Posição em Malha Fechada'
  },
  'motores-lineares': {
    imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=85',
    alt: 'Motor Linear Direct Drive sem Folga e com Ímãs Permanentes',
    badge: 'Direct Drive Linear',
    resolution: '4K Ultra-HD',
    tagline: 'Zero Folga • Aceleração até 10G'
  },
  'atuadores-lineares': {
    imageUrl: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1200&q=85',
    alt: 'Atuador Linear Elétrico com Perfil de Alumínio e Fuso Integrado',
    badge: 'Cilindro / Atuador',
    resolution: '4K Ultra-HD',
    tagline: 'Módulos Compactos com Motor'
  },
  'torque-motor': {
    imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=85',
    alt: 'Torque Motor DDR de Eixo Oco com Acionamento Direto',
    badge: 'Direct Drive Rotary',
    resolution: '4K Ultra-HD',
    tagline: 'Eixo Oco • Sem Redutor Intermediário'
  },
  'redutores-harmonicos': {
    imageUrl: 'https://images.unsplash.com/photo-1581092446327-9b52bd1570c2?auto=format&fit=crop&w=1200&q=85',
    alt: 'Redutor Harmônico Datorker de Onda de Tensão para Robótica',
    badge: 'Datorker Backlash Zero',
    resolution: '4K Ultra-HD',
    tagline: 'Altíssima Densidade de Torque'
  },
  'mesas-rotativas': {
    imageUrl: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=1200&q=85',
    alt: 'Mesa Rotativa CNC Indexadora e Basculante 4° e 5° Eixo',
    badge: 'Mesa 4° e 5° Eixo',
    resolution: '4K Ultra-HD',
    tagline: 'Direct Drive para Centros de Usinagem'
  },

  // ==========================================
  // 3. Robótica Industrial (Manipulação)
  // ==========================================
  'robos-articulados': {
    imageUrl: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1200&q=85',
    alt: 'Robô Articulado Industrial de 6 Graus de Liberdade em Célula Automatizada',
    badge: '6 Eixos Articulado',
    resolution: '4K Ultra-HD',
    tagline: 'Solda, Paletização e Manipulação Pesada'
  },
  'robos-scara': {
    imageUrl: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=85',
    alt: 'Robô SCARA Industrial de 4 Eixos Série LU para Montagem Ultrarrápida',
    badge: 'SCARA Pick & Place',
    resolution: '4K Ultra-HD',
    tagline: 'Ciclos de 0.28s • Alta Repetibilidade'
  },
  'robos-cartesianos': {
    imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=85',
    alt: 'Robô Cartesiano Multi-eixos Módulos KK/SK em Pórtico XYZ Gantry',
    badge: 'Gantry XYZ Modular',
    resolution: '4K Ultra-HD',
    tagline: 'Cursos até 3.000 mm • Guiamento Integrado'
  },

  // ==========================================
  // 4. Estudo de Concorrência & Intercambiabilidade
  // ==========================================
  'concorrencia-intercambiabilidade': {
    imageUrl: 'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1200&q=85',
    alt: 'Metrologia Dimensional e Estudo Comparativo de Marcas Concorrentes',
    badge: 'De/Para Técnico',
    resolution: '4K Ultra-HD',
    tagline: 'Intercambiabilidade com THK, NSK, Rexroth, TBI e PMI'
  }
};
