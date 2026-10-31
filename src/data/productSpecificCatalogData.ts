/**
 * Dados técnicos e tabelas oficiais para cada produto e aba do catálogo HIWIN
 */

export interface LinearGuideDimSpec {
  model: string;
  series: 'HG' | 'EG' | 'MGN' | 'RG' | 'WE';
  railWidth: number; // mm (W)
  railHeight: number; // mm (H)
  blockWidth: number; // mm (B)
  blockLength: number; // mm (L)
  dynLoadC: number; // kN
  statLoadC0: number; // kN
  momentMR: number; // N.m (Roll)
  momentMP: number; // N.m (Pitch)
  momentMY: number; // N.m (Yaw)
  boltSize: string;
}

export const LINEAR_GUIDE_SPECS: LinearGuideDimSpec[] = [
  { model: 'HGH15CA', series: 'HG', railWidth: 15, railHeight: 28, blockWidth: 34, blockLength: 61.4, dynLoadC: 11.38, statLoadC0: 16.97, momentMR: 150, momentMP: 120, momentMY: 120, boltSize: 'M4×16' },
  { model: 'HGH20CA', series: 'HG', railWidth: 20, railHeight: 30, blockWidth: 44, blockLength: 77.5, dynLoadC: 17.75, statLoadC0: 27.76, momentMR: 280, momentMP: 240, momentMY: 240, boltSize: 'M5×16' },
  { model: 'HGH25CA', series: 'HG', railWidth: 23, railHeight: 40, blockWidth: 48, blockLength: 92.2, dynLoadC: 26.48, statLoadC0: 36.49, momentMR: 420, momentMP: 380, momentMY: 380, boltSize: 'M6×20' },
  { model: 'HGH30CA', series: 'HG', railWidth: 28, railHeight: 45, blockWidth: 60, blockLength: 104.8, dynLoadC: 38.74, statLoadC0: 52.19, momentMR: 730, momentMP: 630, momentMY: 630, boltSize: 'M8×25' },
  { model: 'HGH35CA', series: 'HG', railWidth: 34, railHeight: 55, blockWidth: 70, blockLength: 122.4, dynLoadC: 49.52, statLoadC0: 69.16, momentMR: 1150, momentMP: 970, momentMY: 970, boltSize: 'M8×25' },
  { model: 'HGH45CA', series: 'HG', railWidth: 45, railHeight: 70, blockWidth: 86, blockLength: 153.0, dynLoadC: 77.83, statLoadC0: 111.85, momentMR: 2280, momentMP: 2010, momentMY: 2010, boltSize: 'M12×35' },
  { model: 'HGW25CC', series: 'HG', railWidth: 23, railHeight: 36, blockWidth: 70, blockLength: 92.2, dynLoadC: 26.48, statLoadC0: 36.49, momentMR: 420, momentMP: 380, momentMY: 380, boltSize: 'M6×20' },
  { model: 'EGH15SA', series: 'EG', railWidth: 15, railHeight: 24, blockWidth: 34, blockLength: 40.1, dynLoadC: 5.35, statLoadC0: 9.40, momentMR: 70, momentMP: 40, momentMY: 40, boltSize: 'M3×16' },
  { model: 'EGH20SA', series: 'EG', railWidth: 20, railHeight: 28, blockWidth: 42, blockLength: 48.0, dynLoadC: 7.23, statLoadC0: 12.74, momentMR: 130, momentMP: 70, momentMY: 70, boltSize: 'M5×16' },
  { model: 'EGH25SA', series: 'EG', railWidth: 23, railHeight: 33, blockWidth: 48, blockLength: 59.0, dynLoadC: 11.40, statLoadC0: 19.50, momentMR: 210, momentMP: 130, momentMY: 130, boltSize: 'M6×20' },
  { model: 'MGN09C', series: 'MGN', railWidth: 9, railHeight: 10, blockWidth: 20, blockLength: 28.9, dynLoadC: 1.86, statLoadC0: 2.55, momentMR: 11.7, momentMP: 7.3, momentMY: 7.3, boltSize: 'M3×8' },
  { model: 'MGN12C', series: 'MGN', railWidth: 12, railHeight: 13, blockWidth: 27, blockLength: 34.7, dynLoadC: 2.84, statLoadC0: 3.92, momentMR: 23.5, momentMP: 13.7, momentMY: 13.7, boltSize: 'M3×10' },
  { model: 'RGH25CA', series: 'RG', railWidth: 23, railHeight: 40, blockWidth: 48, blockLength: 97.9, dynLoadC: 27.70, statLoadC0: 57.10, momentMR: 650, momentMP: 540, momentMY: 540, boltSize: 'M6×20' },
  { model: 'RGH35CA', series: 'RG', railWidth: 34, railHeight: 55, blockWidth: 70, blockLength: 124.0, dynLoadC: 58.70, statLoadC0: 123.00, momentMR: 1970, momentMP: 1650, momentMY: 1650, boltSize: 'M8×25' }
];

export const PRELOAD_CLASSES_DATA = [
  {
    code: 'ZF',
    label: 'Folga Leve (Light Clearance)',
    preloadFactor: '0 ~ 0.00 C (Folga 4~10µm)',
    application: 'Equipamentos manuais, eixos de transporte leve sem impacto, baixíssimo atrito.'
  },
  {
    code: 'Z0',
    label: 'Pré-Carga Leve (Very Light)',
    preloadFactor: '0 ~ 0.02 C',
    application: 'Equipamentos de automação, eixos verticais leves, máquinas de solda e embalagem.'
  },
  {
    code: 'ZA',
    label: 'Pré-Carga Média (Medium)',
    preloadFactor: '0.05 ~ 0.07 C',
    application: 'Centros de usinagem, eixos X/Y de fresadoras CNC, mesas de corte a laser de alta precisão.'
  },
  {
    code: 'ZB',
    label: 'Pré-Carga Pesada (Heavy)',
    preloadFactor: '0.10 ~ 0.12 C',
    application: 'Centros de usinagem pesados, retíficas de precisão, mandrilhadoras sob altas forças de corte.'
  },
  {
    code: 'ZC',
    label: 'Pré-Carga Ultra-Pesada (Especial Rolos)',
    preloadFactor: '0.12 ~ 0.14 C',
    application: 'Guias de rolos cilíndricos Série RG submetidas a impactos severos e ultra-alta rigidez.'
  }
];

export const LUBRICATION_ACCESSORIES_DATA = [
  {
    code: 'E2',
    name: 'Módulo de Auto-Lubrificação E2',
    description: 'Cartucho com feltro de alta densidade impregnado com óleo lubrificante de alta viscosidade, estendendo o intervalo de manutenção para mais de 10.000 km sem intervenção manual.',
    benefits: 'Economia de até 90% em óleo, proteção ambiental e redução de paradas de máquina.'
  },
  {
    code: 'SE',
    name: 'Raspador Metálico Duplo SE + Vedação',
    description: 'Placa de aço inoxidável que remove cavacos quentes de usinagem e resíduos abrasivos antes que toquem o lábio de vedação de borracha sintética.',
    benefits: 'Ideal para tornos e centros de usinagem com cavacos afiados.'
  },
  {
    code: 'G01 / G02 / G03',
    name: 'Graxas Originais HIWIN',
    description: 'G01 (Uso Geral / Alta Rotação), G02 (Baixa emissão de partículas / Sala Limpa ISO Classe 3), G03 (Extrema Pressão / Cargas Pesadas).',
    benefits: 'Coeficiente de atrito constante de 0.002 a 0.004 e proteção anticorrosiva duradoura.'
  }
];

export interface BearingSupportUnit {
  model: string;
  type: 'Fixo' | 'Apoiado';
  housingType: 'BK (Pedestal)' | 'EK (Pedestal Compacto)' | 'FK (Flange Redondo)' | 'WBK (Pesado CNC)' | 'BF (Pedestal Livre)' | 'EF (Compacto Livre)' | 'FF (Flange Livre)';
  shaftDiameter: number; // mm
  bearingType: string;
  axialDynamicCa: number; // kN
  axialStaticC0a: number; // kN
  rigidityAxial: number; // N/µm
  locknut: string;
  compatibleScrewDia: string;
}

export const SUPPORT_UNITS_DATA: BearingSupportUnit[] = [
  // Fixed units
  { model: 'BK 10', type: 'Fixo', housingType: 'BK (Pedestal)', shaftDiameter: 10, bearingType: '7000A PO DF (60°)', axialDynamicCa: 6.7, axialStaticC0a: 9.8, rigidityAxial: 750, locknut: 'RN10 (M10×1.0)', compatibleScrewDia: 'Ø12, Ø14' },
  { model: 'BK 12', type: 'Fixo', housingType: 'BK (Pedestal)', shaftDiameter: 12, bearingType: '7001A PO DF (60°)', axialDynamicCa: 7.6, axialStaticC0a: 11.5, rigidityAxial: 820, locknut: 'RN12 (M12×1.0)', compatibleScrewDia: 'Ø14, Ø16' },
  { model: 'BK 15', type: 'Fixo', housingType: 'BK (Pedestal)', shaftDiameter: 15, bearingType: '7002A PO DF (60°)', axialDynamicCa: 8.5, axialStaticC0a: 13.8, rigidityAxial: 1000, locknut: 'RN15 (M15×1.0)', compatibleScrewDia: 'Ø20' },
  { model: 'BK 20', type: 'Fixo', housingType: 'BK (Pedestal)', shaftDiameter: 20, bearingType: '7204A PO DF (60°)', axialDynamicCa: 17.5, axialStaticC0a: 28.0, rigidityAxial: 1350, locknut: 'RN20 (M20×1.0)', compatibleScrewDia: 'Ø25, Ø28' },
  { model: 'BK 25', type: 'Fixo', housingType: 'BK (Pedestal)', shaftDiameter: 25, bearingType: '7205A PO DF (60°)', axialDynamicCa: 21.0, axialStaticC0a: 35.5, rigidityAxial: 1600, locknut: 'RN25 (M25×1.5)', compatibleScrewDia: 'Ø32, Ø36' },
  { model: 'BK 30', type: 'Fixo', housingType: 'BK (Pedestal)', shaftDiameter: 30, bearingType: '7206A PO DF (60°)', axialDynamicCa: 29.0, axialStaticC0a: 51.0, rigidityAxial: 2000, locknut: 'RN30 (M30×1.5)', compatibleScrewDia: 'Ø36, Ø40' },
  { model: 'EK 08', type: 'Fixo', housingType: 'EK (Pedestal Compacto)', shaftDiameter: 8, bearingType: '708A PO DF', axialDynamicCa: 4.8, axialStaticC0a: 6.2, rigidityAxial: 550, locknut: 'RN08 (M8×0.75)', compatibleScrewDia: 'Ø10, Ø12' },
  { model: 'EK 10', type: 'Fixo', housingType: 'EK (Pedestal Compacto)', shaftDiameter: 10, bearingType: '7000A PO DF', axialDynamicCa: 6.7, axialStaticC0a: 9.8, rigidityAxial: 750, locknut: 'RN10 (M10×1.0)', compatibleScrewDia: 'Ø12, Ø14' },
  { model: 'FK 12', type: 'Fixo', housingType: 'FK (Flange Redondo)', shaftDiameter: 12, bearingType: '7001A PO DF', axialDynamicCa: 7.6, axialStaticC0a: 11.5, rigidityAxial: 820, locknut: 'RN12 (M12×1.0)', compatibleScrewDia: 'Ø14, Ø16' },
  { model: 'FK 15', type: 'Fixo', housingType: 'FK (Flange Redondo)', shaftDiameter: 15, bearingType: '7002A PO DF', axialDynamicCa: 8.5, axialStaticC0a: 13.8, rigidityAxial: 1000, locknut: 'RN15 (M15×1.0)', compatibleScrewDia: 'Ø20' },
  { model: 'WBK 20DF', type: 'Fixo', housingType: 'WBK (Pesado CNC)', shaftDiameter: 20, bearingType: '20BST47 DF (60° P4)', axialDynamicCa: 21.9, axialStaticC0a: 43.5, rigidityAxial: 1450, locknut: 'RN20 (M20×1.0)', compatibleScrewDia: 'Ø25' },
  { model: 'WBK 25DF', type: 'Fixo', housingType: 'WBK (Pesado CNC)', shaftDiameter: 25, bearingType: '25BST62 DF (60° P4)', axialDynamicCa: 28.5, axialStaticC0a: 60.0, rigidityAxial: 1800, locknut: 'RN25 (M25×1.5)', compatibleScrewDia: 'Ø32' },
  { model: 'WBK 30DF', type: 'Fixo', housingType: 'WBK (Pesado CNC)', shaftDiameter: 30, bearingType: '30BST62 DF (60° P4)', axialDynamicCa: 29.8, axialStaticC0a: 66.0, rigidityAxial: 2100, locknut: 'RN30 (M30×1.5)', compatibleScrewDia: 'Ø36, Ø40' },
  
  // Supported units
  { model: 'BF 10', type: 'Apoiado', housingType: 'BF (Pedestal Livre)', shaftDiameter: 8, bearingType: '608ZZ (Radial C3)', axialDynamicCa: 3.3, axialStaticC0a: 1.4, rigidityAxial: 0, locknut: 'Snap Ring Ø8', compatibleScrewDia: 'Par do BK10' },
  { model: 'BF 12', type: 'Apoiado', housingType: 'BF (Pedestal Livre)', shaftDiameter: 10, bearingType: '6000ZZ (Radial C3)', axialDynamicCa: 4.6, axialStaticC0a: 2.0, rigidityAxial: 0, locknut: 'Snap Ring Ø10', compatibleScrewDia: 'Par do BK12' },
  { model: 'BF 15', type: 'Apoiado', housingType: 'BF (Pedestal Livre)', shaftDiameter: 15, bearingType: '6002ZZ (Radial C3)', axialDynamicCa: 5.6, axialStaticC0a: 2.8, rigidityAxial: 0, locknut: 'Snap Ring Ø15', compatibleScrewDia: 'Par do BK15' },
  { model: 'BF 20', type: 'Apoiado', housingType: 'BF (Pedestal Livre)', shaftDiameter: 20, bearingType: '6204ZZ (Radial C3)', axialDynamicCa: 12.8, axialStaticC0a: 6.6, rigidityAxial: 0, locknut: 'Snap Ring Ø20', compatibleScrewDia: 'Par do BK20' },
  { model: 'BF 25', type: 'Apoiado', housingType: 'BF (Pedestal Livre)', shaftDiameter: 25, bearingType: '6205ZZ (Radial C3)', axialDynamicCa: 14.0, axialStaticC0a: 7.9, rigidityAxial: 0, locknut: 'Snap Ring Ø25', compatibleScrewDia: 'Par do BK25' },
  { model: 'EF 08', type: 'Apoiado', housingType: 'EF (Compacto Livre)', shaftDiameter: 6, bearingType: '606ZZ', axialDynamicCa: 2.3, axialStaticC0a: 0.9, rigidityAxial: 0, locknut: 'Snap Ring Ø6', compatibleScrewDia: 'Par do EK08' },
  { model: 'EF 10', type: 'Apoiado', housingType: 'EF (Compacto Livre)', shaftDiameter: 8, bearingType: '608ZZ', axialDynamicCa: 3.3, axialStaticC0a: 1.4, rigidityAxial: 0, locknut: 'Snap Ring Ø8', compatibleScrewDia: 'Par do EK10' },
  { model: 'FF 12', type: 'Apoiado', housingType: 'FF (Flange Livre)', shaftDiameter: 10, bearingType: '6000ZZ', axialDynamicCa: 4.6, axialStaticC0a: 2.0, rigidityAxial: 0, locknut: 'Snap Ring Ø10', compatibleScrewDia: 'Par do FK12' }
];

export const SHAFT_END_MACHINING_DATA = [
  {
    form: 'S1 (Lado Fixo com Rosca Trava)',
    description: 'Ponta usinada com diâmetro retificado para rolamento angular + rosca métrica de passo fino para Porca RN + rebaixo de chaveta para acoplamento do motor.',
    features: ['Tolerância de alojamento do rolamento h6/js5', 'Chanfro de entrada 30°', 'Furo de centro DIN 332 Forma R']
  },
  {
    form: 'S2 (Lado Fixo Flangeado FK)',
    description: 'Ponta escalonada para mancais de flange com anel espaçador de encosto e rosca de precisão para aperto com torque controlado.',
    features: ['Superfície lapidada para vedação de retentor', 'Batimento radial máx 0.005mm']
  },
  {
    form: 'S3 (Lado Apoiado com Anel Elástico)',
    description: 'Ponta usinada simples com diâmetro retificado para rolamento radial de esferas e canal usinado para Anel Elástico de retenção (Snap Ring DIN 471).',
    features: ['Folga axial livre para dilatação térmica do fuso', 'Tolerância g6 para deslizamento suave']
  },
  {
    form: 'S4 (Ponta Livre Lisa)',
    description: 'Ponta cortada reta ou com chanfro de 45° sem usinagem para fusos montados em balanço (engastado-livre).',
    features: ['Indicado apenas para rotações baixas e cursos curtos']
  }
];

export interface BstBearingSpec {
  model: string;
  bore_d: number; // mm
  od_D: number; // mm
  width_B: number; // mm
  dynLoadCa: number; // kN
  statLoadC0a: number; // kN
  rigidityDuplex: number; // N/µm
  limitSpeedRpm: number; // RPM (Graxa)
  startingTorque: number; // N.cm
}

export const BST_BEARING_DATA: BstBearingSpec[] = [
  { model: '17BST47', bore_d: 17, od_D: 47, width_B: 15, dynLoadCa: 21.9, statLoadC0a: 43.5, rigidityDuplex: 750, limitSpeedRpm: 6000, startingTorque: 7.8 },
  { model: '20BST47', bore_d: 20, od_D: 47, width_B: 15, dynLoadCa: 21.9, statLoadC0a: 43.5, rigidityDuplex: 750, limitSpeedRpm: 5600, startingTorque: 8.2 },
  { model: '25BST62', bore_d: 25, od_D: 62, width_B: 15, dynLoadCa: 28.5, statLoadC0a: 60.0, rigidityDuplex: 1000, limitSpeedRpm: 4500, startingTorque: 12.0 },
  { model: '30BST62', bore_d: 30, od_D: 62, width_B: 15, dynLoadCa: 29.8, statLoadC0a: 66.0, rigidityDuplex: 1100, limitSpeedRpm: 4300, startingTorque: 14.5 },
  { model: '35BST72', bore_d: 35, od_D: 72, width_B: 15, dynLoadCa: 32.5, statLoadC0a: 78.0, rigidityDuplex: 1300, limitSpeedRpm: 3800, startingTorque: 18.0 },
  { model: '40BST72', bore_d: 40, od_D: 72, width_B: 15, dynLoadCa: 33.5, statLoadC0a: 84.0, rigidityDuplex: 1400, limitSpeedRpm: 3500, startingTorque: 20.0 },
  { model: '40BST90', bore_d: 40, od_D: 90, width_B: 20, dynLoadCa: 61.0, statLoadC0a: 147.0, rigidityDuplex: 1750, limitSpeedRpm: 3000, startingTorque: 32.0 },
  { model: '45BST100', bore_d: 45, od_D: 100, width_B: 20, dynLoadCa: 66.5, statLoadC0a: 172.0, rigidityDuplex: 1950, limitSpeedRpm: 2700, startingTorque: 38.0 },
  { model: '50BST100', bore_d: 50, od_D: 100, width_B: 20, dynLoadCa: 68.0, statLoadC0a: 183.0, rigidityDuplex: 2100, limitSpeedRpm: 2500, startingTorque: 42.0 }
];

export const BEARING_ARRANGEMENTS_DATA = [
  {
    code: 'DF (Face-a-Face)',
    name: 'Par Duplex Face-to-Face',
    symbol: '><',
    rigidityFactor: '1.0× Rigidez Básica',
    desc: 'As linhas de contato convergem para o eixo. Absorve pequenos erros angulares de concentricidade da carcaça do mancal. Arranjo padrão montado nos mancais BK e FK.',
    bestFor: 'Mancais fixos de máquinas operatrizes e centros CNC.'
  },
  {
    code: 'DB (Costas-com-Costas)',
    name: 'Par Duplex Back-to-Back',
    symbol: '<>',
    rigidityFactor: '1.0× Rigidez (Momento Máximo)',
    desc: 'As linhas de contato divergem para fora do eixo. Proporciona a máxima distância entre pontos de ação e altíssima resistência a momentos fletores.',
    bestFor: 'Mancais rotativos de fusos acionados por correia ou engrenagem.'
  },
  {
    code: 'DT (Tandem)',
    name: 'Par Duplex Paralelo',
    symbol: '>>',
    rigidityFactor: '2.0× Carga em 1 Sentido',
    desc: 'Ambos rolamentos apontam na mesma direção, dobrando a capacidade axial no sentido principal de avanço.',
    bestFor: 'Prensas de injeção plástica e prensas elétricas com esforço unidirecional extremo.'
  },
  {
    code: 'DFD / DBD (Triplex)',
    name: 'Trio de Alta Rigidez',
    symbol: '><< ou <<>',
    rigidityFactor: '1.8× Carga / 1.5× Rigidez',
    desc: 'Dois rolamentos suportam o avanço principal e um rolamento pré-carrega o retorno.',
    bestFor: 'Usinagem pesada com avanço agressivo.'
  },
  {
    code: 'DFF / DBB (Quadruplex)',
    name: 'Quarteto Duplo Duplex',
    symbol: '>><< ou <<>>',
    rigidityFactor: '2.0× Carga Bidirecional / 2.0× Rigidez',
    desc: 'Combina dois pares Tandem opostos. Suporta forças axiais colossais em ambos os sentidos com rigidez superior a 2.500 N/µm.',
    bestFor: 'Mancais pesados Série WBK para centros 5 eixos e tornos verticais.'
  }
];
