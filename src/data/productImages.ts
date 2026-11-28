// Mapeamento de imagens reais e profissionais para as linhas de produtos HIWIN
export interface ProductImageDef {
  imageUrl: string;
  alt: string;
  badge: string;
}

export const PRODUCT_REAL_IMAGES: Record<string, ProductImageDef> = {
  // Movimentação Linear
  'guias-lineares': {
    imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=700&q=80',
    alt: 'Guia Linear e Bloco de Esferas HIWIN de Alta Precisão',
    badge: 'Perfil Retificado'
  },
  'fusos-esferas': {
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80',
    alt: 'Fuso de Esferas Retificado com Castanha Flangeada',
    badge: 'Eixo & Castanha'
  },
  'mancais-fusos': {
    imageUrl: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=700&q=80',
    alt: 'Unidade de Apoio Mancal BK / BF para Fuso de Esferas',
    badge: 'Ponto Fixo & Móvel'
  },
  'rolamentos-fusos': {
    imageUrl: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=700&q=80',
    alt: 'Rolamento de Contato Angular para Fusos de Esferas',
    badge: 'Contato Angular 60°'
  },
  'rolamentos-rolos-cruzados': {
    imageUrl: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=700&q=80',
    alt: 'Rolamento de Rolos Cruzados de Alta Rigidez',
    badge: 'Carga Bidirecional'
  },

  // Acionamento e Controle
  'servo-motores': {
    imageUrl: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=700&q=80',
    alt: 'Servo Motor AC Industrial HIWIN',
    badge: 'Encoder 23-bit'
  },
  'servo-drives': {
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80',
    alt: 'Servo Acionamento Drive EtherCAT / CANopen',
    badge: 'Controle em Malha Fechada'
  },
  'motores-lineares': {
    imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=700&q=80',
    alt: 'Motor Linear sem Núcleo de Ferro e com Núcleo',
    badge: 'Zero Folga Mecânica'
  },
  'atuadores-lineares': {
    imageUrl: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=700&q=80',
    alt: 'Atuador Linear Eletromecânico de Alta Precisão',
    badge: 'Fuso / Correia Integrada'
  },
  'torque-motor': {
    imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=700&q=80',
    alt: 'Torque Motor DDR de Eixo Oco Direct Drive',
    badge: 'Direct Drive Rotary'
  },
  'redutores-harmonicos': {
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80',
    alt: 'Redutor Harmônico Datorker para Robótica',
    badge: 'Backlash Zero'
  },
  'mesas-rotativas': {
    imageUrl: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=700&q=80',
    alt: 'Mesa Rotativa Indexadora de Alta Precisão',
    badge: 'Mesa 4° e 5° Eixo'
  },

  // Robótica Industrial
  'robos-articulados': {
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=700&q=80',
    alt: 'Braço Robótico Articulado de 6 Eixos Industrial',
    badge: '6 Graus de Liberdade'
  },
  'robos-scara': {
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80',
    alt: 'Robô SCARA de Alta Velocidade Série LU',
    badge: 'Pick & Place Rápido'
  },
  'robos-cartesianos': {
    imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=700&q=80',
    alt: 'Módulos Cartesianos e Linear Stages Multieixos',
    badge: 'Gantry XYZ'
  }
};
