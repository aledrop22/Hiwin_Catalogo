import { CrossReferenceItem } from '../types';

export interface CompetitorBrandInfo {
  id: string;
  name: string;
  country: string;
  flag: string;
  norm: string;
  tagline: string;
  description: string;
  keySeriesBallScrews: string[];
  keySeriesLinearGuides: string[];
  hiwinAdvantages: string[];
}

export const COMPETITOR_BRANDS_INFO: Record<string, CompetitorBrandInfo> = {
  THK: {
    id: 'THK',
    name: 'THK Co., Ltd.',
    country: 'Japão',
    flag: '🇯🇵',
    norm: 'JIS B 1192 / DIN 69051',
    tagline: 'Líder tradicional japonês em componentes retificados e tecnologia Caged Ball',
    description: 'Fabricante de alta precisão com linhas BIF, BNK, BLK e guias HSR/SHS. Seus componentes são referência em centros de usinagem japoneses e robótica de precisão.',
    keySeriesBallScrews: ['BIF (Retorno Interno)', 'BNK (Flange DIN)', 'BLK (Alto Avanço)', 'DIK (Dupla Pré-Carga)'],
    keySeriesLinearGuides: ['HSR (4 Vias Heavy)', 'SHS (Caged Ball)', 'SSR (Perfil Baixo)', 'SR (Compacta)'],
    hiwinAdvantages: [
      'Lead-time de entrega até 4x mais rápido no Brasil com estoque local',
      'Custo altamente competitivo (25% a 35% mais econômico)',
      'Capacidade de carga dinâmica C até 15% superior em fusos laminados retificados',
      'Compatibilidade dimensional 100% direta nas séries de flange DIN'
    ]
  },
  NSK: {
    id: 'NSK',
    name: 'NSK Ltd.',
    country: 'Japão',
    flag: '🇯🇵',
    norm: 'JIS / ISO',
    tagline: 'Gigante japonês de rolamentos e sistemas de transmissão mecânica linear',
    description: 'Especialista em fusos compactos BSS e guias de alta velocidade LH/LS. Foco em estabilidade térmica e precisão nanométrica em máquinas ferramenta.',
    keySeriesBallScrews: ['BSS (Compact FA)', 'DFT (Castanha Dupla)', 'ZFT (Retorno em Tubo)', 'W (Miniatura)'],
    keySeriesLinearGuides: ['LH (Alta Carga)', 'LS (Perfil Baixo)', 'LW (Trilho Largo)', 'RA (Rolos de Alta Rigidez)'],
    hiwinAdvantages: [
      'Disponibilidade imediata de eixos e castanhas classe C7 e C5',
      'Vedação dupla labial padrão HIWIN de alta durabilidade contra cavacos finos',
      'Furação idêntica em castanhas DIN 69051 e blocos flangeados HGW',
      'Assistência técnica e laudos de intercambiabilidade diretos'
    ]
  },
  'Bosch Rexroth': {
    id: 'Bosch Rexroth',
    name: 'Bosch Rexroth AG',
    country: 'Alemanha',
    flag: '🇩🇪',
    norm: 'DIN 69051 Forma B / DIN 645-1 (Padrão Europeu)',
    tagline: 'Referência europeia em fusos industriais padronizados DIN e blocos Ball Runner',
    description: 'Pioneira no estabelecimento da norma DIN 69051 Forma B com corte plano na flange e blocos intercambiáveis Ball Runner R1651 e R1622.',
    keySeriesBallScrews: ['FEM-E-S (Flange DIN)', 'SEM-E-S (Flange Redonda)', 'FDM-E-S (Dupla DIN)', 'ZEM-E-S (Cilíndrica)'],
    keySeriesLinearGuides: ['FNS (Flangeado Standard)', 'FLS (Flangeado Longo)', 'SNS (Bloco Estreito)', 'SLS (Estreito Longo)'],
    hiwinAdvantages: [
      'Substituição 100% Drop-in: mesmo diâmetro D, comprimento L, flange F e furação BCD',
      'Substituição de blocos Ball Runner R1651 por HIWIN HGW com mesmo alinhamento de trilho DIN 645',
      'Pistas em arco gótico de 4 pontos com auto-alinhamento mecânico',
      'Facilidade de nacionalização e redução expressiva de custo de manutenção'
    ]
  },
  'TBI Motion': {
    id: 'TBI Motion',
    name: 'TBI Motion Technology Co.',
    country: 'Taiwan',
    flag: '🇹🇼',
    norm: 'Padrão Asiático / DIN',
    tagline: 'Fabricante de grande volume para automação industrial standard e máquinas CNC',
    description: 'Muito comum no Brasil para reposição de linhas comerciais de baixo custo com séries SFU, DFU e guias TRH/TRS.',
    keySeriesBallScrews: ['SFU (Castanha Simples DIN)', 'DFU (Castanha Dupla DIN)', 'SFI (Retorno Interno)', 'DFI (Dupla Interna)'],
    keySeriesLinearGuides: ['TRH (Guia Padrão)', 'TRS (Perfil Baixo)', 'TRC (Compacta)'],
    hiwinAdvantages: [
      'Tratamento térmico de indução profunda 58~62 HRC com maior estabilidade dimensional',
      'Ganho de 12% a 22% em capacidade de carga dinâmica C',
      'Pistas retificadas com menor rugosidade Ra, garantindo movimento mais suave e silencioso',
      'Vida útil nominal calculada até 45% maior sob as mesmas condições de ciclo'
    ]
  },
  PMI: {
    id: 'PMI',
    name: 'PMI Group (Precision Motion Industries)',
    country: 'Taiwan',
    flag: '🇹🇼',
    norm: 'JIS / DIN',
    tagline: 'Fabricante taiwanês de precisão com forte aplicação em fresadoras e centros CNC',
    description: 'Linhas FSIN, FDIN e guias MSA/MSB comuns em máquinas-ferramenta asiáticas exportadas para o mercado ocidental.',
    keySeriesBallScrews: ['FSIN (Retorno Interno)', 'FDIN (Dupla Interna)', 'FSBR (Flange Redonda)', 'FDBR (Dupla Redonda)'],
    keySeriesLinearGuides: ['MSA (Flangeada Pesada)', 'MSB (Compacta)', 'MSR (Rolos)', 'MSC (Miniatura)'],
    hiwinAdvantages: [
      'Equivalência dimensional direta com padrão internacional DIN e JIS',
      'Amplo catálogo HIWIN a pronta entrega no Brasil',
      'Compatibilidade de acessórios de lubrificação e blocos de limpeza'
    ]
  },
  SKS: {
    id: 'SKS',
    name: 'SKS Linear Motion',
    country: 'Global / Reposição',
    flag: '🌐',
    norm: 'DIN 69051 Forma B',
    tagline: 'Marca frequente em substituições de fusos laminados DIN e automação leve',
    description: 'Fusos de esferas padrão SFU utilizados amplamente no mercado nacional de routers CNC e retrofitting.',
    keySeriesBallScrews: ['SFU 1605', 'SFU 2005', 'SFU 2505', 'SFU 2510', 'SFU 3210', 'SFU 4010'],
    keySeriesLinearGuides: ['SGH (Guia Standard)', 'SGE (Perfil Baixo)'],
    hiwinAdvantages: [
      'Qualidade industrial certificada ISO 9001 com rastreabilidade de lote',
      'Ganho de carga dinâmica de até 21% com esferas grau G10 cementadas',
      'Garantia de tolerância de folga axial controlada de fábrica'
    ]
  }
};

export const CROSS_REFERENCE_DATABASE: CrossReferenceItem[] = [
  // =========================================================================
  // 1. THK (Japão) -> HIWIN
  // =========================================================================
  {
    id: 'thk-bif-1605',
    brand: 'THK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'THK BIF 1605-5',
    competitorDescription: 'Castanha simples de retorno interno, fuso Ø16 passo 5mm, flange redonda com corte',
    diameter: 16,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSI',
    hiwinModel: 'FSI 16-5B1',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 12.0,
    dimensions: {
      competitorD: 30,
      hiwinD: 30,
      competitorL: 42,
      hiwinL: 42,
      competitorF: 49,
      hiwinF: 49,
      competitorBCD: 39,
      hiwinBCD: 39,
      competitorHoles: '4x Ø4.5',
      hiwinHoles: '4x Ø4.5 passantes com rebaixo Ø8x4.5 mm'
    },
    loads: {
      competitorDynC_kN: 7.1,
      hiwinDynC_kN: 7.95,
      competitorStatC0_kN: 12.8,
      hiwinStatC0_kN: 14.2,
      competitorRigidity_N_um: 190,
      hiwinRigidity_N_um: 215
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento cilíndrico Ø30H7 idêntico. Montagem frontal direta sem retrabalho.',
      flangeCheck: 'Flange padrão com corte lateral e BCD Ø39 mm.',
      recirculationType: 'Retorno interno de esferas por defletor integrado no corpo da castanha.',
      precisionGradeEquiv: 'C5 (Retificado) ou C7 (Transporte).',
      preloadClassEquiv: 'P0 standard ou P1 leve.'
    },
    engineeringReport: 'Substituição 100% Drop-in direta. A castanha HIWIN FSI 16-5B1 possui defletor de recirculação em aço sinterizado reforçado, garantindo 12% maior capacidade de carga dinâmica sem necessitar alterar o mancal.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK12',
      supportedSupport: 'Mancal Apoiado HIWIN BF12',
      lockNut: 'Porca de Precisão RN-12x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'thk-bif-2005',
    brand: 'THK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'THK BIF 2005-5',
    competitorDescription: 'Castanha simples retorno interno compacto, fuso Ø20 passo 5mm',
    diameter: 20,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSI',
    hiwinModel: 'FSI 20-5B1',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 14.0,
    dimensions: {
      competitorD: 34,
      hiwinD: 34,
      competitorL: 45,
      hiwinL: 45,
      competitorF: 57,
      hiwinF: 57,
      competitorBCD: 45,
      hiwinBCD: 45,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 passantes com rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 8.9,
      hiwinDynC_kN: 10.15,
      competitorStatC0_kN: 18.0,
      hiwinStatC0_kN: 20.5,
      competitorRigidity_N_um: 240,
      hiwinRigidity_N_um: 275
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø34H7 idêntico.',
      flangeCheck: 'Flange BCD Ø45 mm idêntica.',
      recirculationType: 'Retorno interno defletor de precisão.',
      precisionGradeEquiv: 'C5 ou C7.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição drop-in exata com menor geração de ruído em rotações de até 3.000 rpm.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK15',
      supportedSupport: 'HIWIN BF15',
      lockNut: 'RN-15x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'thk-bif-2505',
    brand: 'THK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'THK BIF 2505-5',
    competitorDescription: 'Castanha simples compacta retorno interno, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSI',
    hiwinModel: 'FSI 25-5B1',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 13.5,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 46,
      hiwinL: 46,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 50,
      hiwinBCD: 50,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 10.8,
      hiwinDynC_kN: 12.26,
      competitorStatC0_kN: 25.5,
      hiwinStatC0_kN: 28.9,
      competitorRigidity_N_um: 290,
      hiwinRigidity_N_um: 330
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø40H7 idêntico.',
      flangeCheck: 'Flange com BCD Ø50 mm.',
      recirculationType: 'Retorno interno defletor balanceado.',
      precisionGradeEquiv: 'C5 ou C7.',
      preloadClassEquiv: 'P0 ou P1.'
    },
    engineeringReport: 'Totalmente compatível com THK BIF 2505. Vida útil estimada 28% superior devido ao tratamento térmico uniforme das pistas.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK20',
      supportedSupport: 'HIWIN BF20',
      lockNut: 'RN-20x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'thk-bnk-2010',
    brand: 'THK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'THK BNK 2010-5',
    competitorDescription: 'Castanha de precisão DIN, fuso Ø20 passo 10mm para avanço rápido',
    diameter: 20,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 20-10B1',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.2,
    dimensions: {
      competitorD: 36,
      hiwinD: 36,
      competitorL: 52,
      hiwinL: 52,
      competitorF: 58,
      hiwinF: 58,
      competitorBCD: 47,
      hiwinBCD: 47,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5'
    },
    loads: {
      competitorDynC_kN: 11.2,
      hiwinDynC_kN: 12.9,
      competitorStatC0_kN: 22.0,
      hiwinStatC0_kN: 25.3,
      competitorRigidity_N_um: 260,
      hiwinRigidity_N_um: 295
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø36H7 idêntico.',
      flangeCheck: 'Flange DIN BCD Ø47 mm.',
      recirculationType: 'Tubo de recirculação externo patenteado HIWIN.',
      precisionGradeEquiv: 'C5 ou C7.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição direta da série THK BNK 2010. Ganho de capacidade dinâmica e rigidez para operações de alta velocidade.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK15',
      supportedSupport: 'HIWIN BF15',
      lockNut: 'RN-15x1.0P',
      grease: 'HIWIN G05'
    }
  },
  {
    id: 'thk-blk-3232',
    brand: 'THK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha de Alto Avanço',
    competitorCode: 'THK BLK 3232-3',
    competitorDescription: 'Castanha de altíssimo avanço, fuso Ø32 passo 32mm, 3 circuitos',
    diameter: 32,
    lead: 32,
    flangeType: 'Flange Redonda',
    hiwinSeries: 'FSW',
    hiwinModel: 'FSW 32-32B1',
    interchangeability: 'FUNCTIONAL',
    dynamicLoadGainPct: 18.4,
    dimensions: {
      competitorD: 58,
      hiwinD: 58,
      competitorL: 90,
      hiwinL: 92,
      competitorF: 92,
      hiwinF: 92,
      competitorBCD: 74,
      hiwinBCD: 74,
      competitorHoles: '6x Ø9.0',
      hiwinHoles: '6x Ø9.0 passantes'
    },
    loads: {
      competitorDynC_kN: 24.5,
      hiwinDynC_kN: 29.0,
      competitorStatC0_kN: 62.0,
      hiwinStatC0_kN: 71.5,
      competitorRigidity_N_um: 380,
      hiwinRigidity_N_um: 435
    },
    technicalValidation: {
      fitStatus: 'Furação Idêntica / Corpo Diferente',
      housingCheck: 'Diâmetro do corpo de Ø58 mm idêntico. Comprimento HIWIN é 2mm maior (+2mm L), verificar folga de fim de curso.',
      flangeCheck: 'Flange redonda Ø92 mm com 6 furos em BCD Ø74 mm 100% coincidente.',
      recirculationType: 'Recirculação por tampas terminais End-cap para suportar velocidades de até 60 m/min.',
      precisionGradeEquiv: 'Classe retificada C5 ou laminada especial C7.',
      preloadClassEquiv: 'P1 pré-carga por seleção de esferas com folga zero.'
    },
    engineeringReport: 'Substituição funcional com ganho expressivo de 18.4% na carga dinâmica C. Indicada para mesas de corte a laser e pórticos de alta dinâmica.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN FK25 / BK25',
      supportedSupport: 'HIWIN FF25 / BF25',
      lockNut: 'Porca de precisão RN-25x1.5P',
      grease: 'Graxa de alta velocidade HIWIN G05'
    }
  },
  {
    id: 'thk-hsr-25',
    brand: 'THK',
    productCategory: 'guia_linear',
    productCategoryLabel: 'Guia Linear e Bloco',
    competitorCode: 'THK HSR 25A',
    competitorDescription: 'Bloco de guia linear com flange standard, 4 vias de carga circular, tamanho 25',
    diameter: 25,
    lead: 0,
    flangeType: 'Bloco Flangeado',
    hiwinSeries: 'HG',
    hiwinModel: 'HGW 25CC',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.6,
    dimensions: {
      competitorD: 36, // Altura de montagem H (mm)
      hiwinD: 36,
      competitorL: 83.1, // Comprimento do bloco L (mm)
      hiwinL: 84.0,
      competitorF: 70, // Largura do bloco W (mm)
      hiwinF: 70,
      competitorBCD: 57, // Furação B (mm)
      hiwinBCD: 57,
      competitorHoles: '4x M6',
      hiwinHoles: '4x M6 com rosca passante'
    },
    loads: {
      competitorDynC_kN: 22.9,
      hiwinDynC_kN: 26.48,
      competitorStatC0_kN: 34.7,
      hiwinStatC0_kN: 36.49,
      competitorRigidity_N_um: 410,
      hiwinRigidity_N_um: 460
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de centro H = 36 mm e largura W = 70 mm idênticas conforme DIN 645-1.',
      flangeCheck: 'Furação de montagem de 57 x 45 mm idêntica.',
      recirculationType: '4 carreiras de esferas com arranjo DF em arco gótico de 45° (capacidade igual nas 4 direções).',
      precisionGradeEquiv: 'Classe Alta H (substitui THK H) ou Precisão P.',
      preloadClassEquiv: 'ZA (pré-carga média 0.05~0.07 C).'
    },
    engineeringReport: 'Substituição 100% Drop-in. O bloco HIWIN HGW 25CC monta diretamente no trilho ou em substituição ao THK HSR 25A, com 15.6% mais carga dinâmica C e vedação dupla de fábrica.',
    recommendedAccessories: {
      grease: 'Graxa para guias HIWIN G01',
      lockNut: 'Tampões de proteção plástica para furos de fixação'
    }
  },
  {
    id: 'thk-hsr-25r',
    brand: 'THK',
    productCategory: 'guia_linear',
    productCategoryLabel: 'Guia Linear e Bloco',
    competitorCode: 'THK HSR 25R',
    competitorDescription: 'Bloco estreito quadrado sem flange, tamanho 25, 4 vias de carga',
    diameter: 25,
    lead: 0,
    flangeType: 'Bloco Compacto',
    hiwinSeries: 'HG',
    hiwinModel: 'HGH 25CA',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.6,
    dimensions: {
      competitorD: 40, // Altura H
      hiwinD: 40,
      competitorL: 83.1, // L
      hiwinL: 84.0,
      competitorF: 48, // Largura W
      hiwinF: 48,
      competitorBCD: 35, // B
      hiwinBCD: 35,
      competitorHoles: '4x M6',
      hiwinHoles: '4x M6 rosca'
    },
    loads: {
      competitorDynC_kN: 22.9,
      hiwinDynC_kN: 26.48,
      competitorStatC0_kN: 34.7,
      hiwinStatC0_kN: 36.49,
      competitorRigidity_N_um: 410,
      hiwinRigidity_N_um: 460
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de montagem H = 40 mm idêntica.',
      flangeCheck: 'Furação 35 x 35 mm idêntica.',
      recirculationType: '4 carreiras de esferas em X.',
      precisionGradeEquiv: 'H ou P.',
      preloadClassEquiv: 'ZA.'
    },
    engineeringReport: 'Drop-in exato do bloco estreito HSR 25R pelo HIWIN HGH 25CA. Indicado para montagens compactas em colunas e eixos Z.',
    recommendedAccessories: {
      grease: 'HIWIN G01'
    }
  },

  // =========================================================================
  // 2. NSK (Japão) -> HIWIN
  // =========================================================================
  {
    id: 'nsk-bss-1505',
    brand: 'NSK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha Compacta de Esferas',
    competitorCode: 'NSK BSS 1505-3',
    competitorDescription: 'Castanha simples série compacta BSS, fuso Ø15 passo 5mm',
    diameter: 16,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSI',
    hiwinModel: 'FSI 16-5B1',
    interchangeability: 'FUNCTIONAL',
    dynamicLoadGainPct: 18.0,
    dimensions: {
      competitorD: 28,
      hiwinD: 30,
      competitorL: 40,
      hiwinL: 42,
      competitorF: 48,
      hiwinF: 49,
      competitorBCD: 38,
      hiwinBCD: 39,
      competitorHoles: '4x Ø4.5',
      hiwinHoles: '4x Ø4.5'
    },
    loads: {
      competitorDynC_kN: 6.7,
      hiwinDynC_kN: 7.95,
      competitorStatC0_kN: 11.5,
      hiwinStatC0_kN: 14.2,
      competitorRigidity_N_um: 180,
      hiwinRigidity_N_um: 215
    },
    technicalValidation: {
      fitStatus: 'Furação Idêntica / Corpo Diferente',
      housingCheck: 'Corpo NSK é Ø28mm e HIWIN é Ø30mm (+2mm). Verificar folga no furo do mancal.',
      flangeCheck: 'Flange e furação praticamente coincidentes.',
      recirculationType: 'Retorno interno de alta durabilidade.',
      precisionGradeEquiv: 'C5 ou C7.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição funcional com ganho de 18% em carga C. Requer conferir se o alojamento suporta Ø30mm da HIWIN.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK12',
      supportedSupport: 'HIWIN BF12'
    }
  },
  {
    id: 'nsk-bss-2505',
    brand: 'NSK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'NSK BSS 2505-4',
    competitorDescription: 'Castanha simples compacta DIN série BSS, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSI',
    hiwinModel: 'FSI 25-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 12.8,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 12.5,
      hiwinDynC_kN: 14.1,
      competitorStatC0_kN: 29.8,
      hiwinStatC0_kN: 33.6,
      competitorRigidity_N_um: 310,
      hiwinRigidity_N_um: 350
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø40H7 idêntico.',
      flangeCheck: 'Flange DIN BCD Ø51 mm coincidente.',
      recirculationType: 'Retorno interno por defletor sinterizado.',
      precisionGradeEquiv: 'C5 / C7.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição 100% Drop-in. Vida útil estimada 30% maior.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK20',
      supportedSupport: 'HIWIN BF20',
      lockNut: 'RN-20x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'nsk-w3210-dft',
    brand: 'NSK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha Dupla Pré-carregada',
    competitorCode: 'NSK DFT 3210-5',
    competitorDescription: 'Castanha dupla com flange e pré-carga de espaçador, fuso Ø32 passo 10mm',
    diameter: 32,
    lead: 10,
    flangeType: 'Flange Dupla',
    hiwinSeries: 'FDV',
    hiwinModel: 'FDV 32-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 11.2,
    dimensions: {
      competitorD: 56,
      hiwinD: 56,
      competitorL: 140,
      hiwinL: 140,
      competitorF: 86,
      hiwinF: 86,
      competitorBCD: 71,
      hiwinBCD: 71,
      competitorHoles: '6x Ø9.0',
      hiwinHoles: '6x Ø9.0 passantes'
    },
    loads: {
      competitorDynC_kN: 32.8,
      hiwinDynC_kN: 36.47,
      competitorStatC0_kN: 78.0,
      hiwinStatC0_kN: 86.8,
      competitorRigidity_N_um: 620,
      hiwinRigidity_N_um: 695
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Diâmetro do corpo de Ø56 mm com tolerância h6 idêntica.',
      flangeCheck: 'Flange circular dupla com 6 furos em BCD Ø71 mm 100% compatível.',
      recirculationType: 'Recirculação por tubo externo duplo balanceado.',
      precisionGradeEquiv: 'Classe retificada C5 de precisão (substitui NSK Ct5/Cp5).',
      preloadClassEquiv: 'Pré-carga média P2 (5% a 7% de C) para rigidez máxima sem folga.'
    },
    engineeringReport: 'Substituição direta perfeita para eixos principais de centros de usinagem CNC (Matsuura, Mori Seiki, Mazak). A castanha HIWIN FDV 32-10B2 oferece rigidez axial de 695 N/µm.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK25 com rolamentos de contato angular de alta precisão P4',
      supportedSupport: 'Mancal Apoiado HIWIN BF25',
      lockNut: 'Porca de precisão RN-25x1.5P com travamento radial',
      grease: 'Graxa sintética HIWIN G04'
    }
  },
  {
    id: 'nsk-lh25',
    brand: 'NSK',
    productCategory: 'guia_linear',
    productCategoryLabel: 'Guia Linear e Bloco',
    competitorCode: 'NSK LH 25 AN',
    competitorDescription: 'Bloco de guia linear alta rigidez estreito quadrado, tamanho 25',
    diameter: 25,
    lead: 0,
    flangeType: 'Bloco Compacto',
    hiwinSeries: 'HG',
    hiwinModel: 'HGH 25CA',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 14.1,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 82.8,
      hiwinL: 84.0,
      competitorF: 48,
      hiwinF: 48,
      competitorBCD: 35,
      hiwinBCD: 35,
      competitorHoles: '4x M6',
      hiwinHoles: '4x M6 rosca'
    },
    loads: {
      competitorDynC_kN: 23.2,
      hiwinDynC_kN: 26.48,
      competitorStatC0_kN: 35.1,
      hiwinStatC0_kN: 36.49,
      competitorRigidity_N_um: 420,
      hiwinRigidity_N_um: 460
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de centro H = 40 mm e largura W = 48 mm padronizadas conforme DIN 645-1.',
      flangeCheck: 'Furação de fixação de 35 x 35 mm idêntica.',
      recirculationType: '4 pistas com circulação contínua e raspadores duplos de vedação.',
      precisionGradeEquiv: 'Classe H (Alta) ou P (Precisão).',
      preloadClassEquiv: 'Pré-carga ZA (Leve a média).'
    },
    engineeringReport: 'Substituição 100% Drop-in. O bloco HGH 25CA possui intercambiabilidade dimensional exata com o NSK LH 25 AN, com vantagem de menor custo de reposição e pronta entrega.',
    recommendedAccessories: {
      grease: 'HIWIN G01'
    }
  },

  // =========================================================================
  // 3. Bosch Rexroth (Alemanha - Padrão DIN 69051 / DIN 645) -> HIWIN
  // =========================================================================
  {
    id: 'rexroth-fem-e-s-1605',
    brand: 'Bosch Rexroth',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha Simples Flange DIN',
    competitorCode: 'Rexroth FEM-E-S 16x5R',
    competitorDescription: 'Castanha simples com flange DIN 69051 Forma B, corte chanfrado plano, fuso Ø16 passo 5mm',
    diameter: 16,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 16-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.1,
    dimensions: {
      competitorD: 31,
      hiwinD: 31,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 54,
      hiwinF: 54,
      competitorBCD: 41,
      hiwinBCD: 41,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 com rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 11.8,
      hiwinDynC_kN: 13.58,
      competitorStatC0_kN: 24.0,
      hiwinStatC0_kN: 27.99,
      competitorRigidity_N_um: 285,
      hiwinRigidity_N_um: 323
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø31g6/H7 idêntico norma DIN 69051.',
      flangeCheck: 'Flange com corte chanfrado e BCD Ø41 mm 100% coincidente.',
      recirculationType: 'Tubo externo reforçado HIWIN.',
      precisionGradeEquiv: 'C7 (Transporte) ou C5 (Precisão).',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição 100% direta Drop-in. O modelo HIWIN FSV 16-5B2 segue estritamente a norma DIN 69051 Forma B estabelecida pela Bosch Rexroth, com ganho de 15.1% em carga dinâmica C.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK12',
      supportedSupport: 'HIWIN BF12',
      lockNut: 'RN-12x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'rexroth-fem-e-s-2005',
    brand: 'Bosch Rexroth',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha Simples Flange DIN',
    competitorCode: 'Rexroth FEM-E-S 20x5R',
    competitorDescription: 'Castanha flangeada DIN 69051 Forma B, fuso Ø20 passo 5mm',
    diameter: 20,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 20-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 16.2,
    dimensions: {
      competitorD: 35,
      hiwinD: 35,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 58,
      hiwinF: 58,
      competitorBCD: 46,
      hiwinBCD: 46,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 com rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 13.2,
      hiwinDynC_kN: 15.34,
      competitorStatC0_kN: 29.5,
      hiwinStatC0_kN: 34.0,
      competitorRigidity_N_um: 330,
      hiwinRigidity_N_um: 382
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø35H7 exato.',
      flangeCheck: 'Flange DIN BCD Ø46 mm exato.',
      recirculationType: 'Tubo de recirculação externo com vedação labial.',
      precisionGradeEquiv: 'C7 ou C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição 100% Drop-in com aumento de vida nominal estimada em 38% sob o mesmo ciclo de carga.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK15',
      supportedSupport: 'HIWIN BF15',
      lockNut: 'RN-15x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'rexroth-fem-e-s-2505',
    brand: 'Bosch Rexroth',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha Simples Flange DIN',
    competitorCode: 'Rexroth FEM-E-S 25x5R',
    competitorDescription: 'Castanha simples DIN 69051 Forma B, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 25-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.8,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5 mm'
    },
    loads: {
      competitorDynC_kN: 14.8,
      hiwinDynC_kN: 17.14,
      competitorStatC0_kN: 36.2,
      hiwinStatC0_kN: 41.5,
      competitorRigidity_N_um: 390,
      hiwinRigidity_N_um: 450
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø40H7 idêntico.',
      flangeCheck: 'Flange DIN BCD Ø51 mm coincidente.',
      recirculationType: 'Tubo de aço inoxidável patenteado.',
      precisionGradeEquiv: 'C7 ou C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição 100% Drop-in direta. Não requer retrabalho ou adaptação.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK20',
      supportedSupport: 'HIWIN BF20',
      lockNut: 'RN-20x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'rexroth-fem-e-s-3210',
    brand: 'Bosch Rexroth',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha Simples Flange DIN',
    competitorCode: 'Rexroth FEM-E-S 32x10R',
    competitorDescription: 'Castanha simples com flange DIN 69051 Forma B, 4 circuitos, fuso Ø32 passo 10mm',
    diameter: 32,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 32-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 20.8,
    dimensions: {
      competitorD: 57,
      hiwinD: 57,
      competitorL: 98,
      hiwinL: 98,
      competitorF: 91,
      hiwinF: 91,
      competitorBCD: 73,
      hiwinBCD: 73,
      competitorHoles: '6x Ø9.0',
      hiwinHoles: '6x Ø9.0 passantes com rebaixo Ø14x8.5 mm'
    },
    loads: {
      competitorDynC_kN: 39.8,
      hiwinDynC_kN: 47.18, // 4810 kgf ≈ 47.18 kN
      competitorStatC0_kN: 95.0,
      hiwinStatC0_kN: 109.8, // 11199 kgf ≈ 109.8 kN
      competitorRigidity_N_um: 520,
      hiwinRigidity_N_um: 588
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Diâmetro do corpo de Ø57 mm com tolerância h6 idêntica. Encaixe perfeito no mancal.',
      flangeCheck: 'Padrão DIN 69051 Forma B com furação circular BCD Ø73 mm e corte chanfrado plano idêntico.',
      recirculationType: 'Tubo de recirculação de alta resistência com amortecimento de esferas.',
      precisionGradeEquiv: 'Grau C7 (Laminado) ou C5 (Retificado de Alta Precisão).',
      preloadClassEquiv: 'P0 standard (<0.02mm) ou P1 leve (pré-carga por esferas sob medida).'
    },
    engineeringReport: 'Substituição 100% Drop-in direta. A castanha HIWIN FSV 32-10B2 segue exatamente a norma DIN 69051 Forma B, oferecendo 20.8% mais capacidade dinâmica de carga e aumento de vida L10h em mais de 50%.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK25',
      supportedSupport: 'Mancal Apoiado HIWIN BF25',
      lockNut: 'Porca de Precisão RN-25x1.5P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'rexroth-fem-e-s-4010',
    brand: 'Bosch Rexroth',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha Simples Flange DIN',
    competitorCode: 'Rexroth FEM-E-S 40x10R',
    competitorDescription: 'Castanha simples DIN 69051 Forma B, fuso Ø40 passo 10mm, 4 circuitos',
    diameter: 40,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 40-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 18.2,
    dimensions: {
      competitorD: 65,
      hiwinD: 65,
      competitorL: 104,
      hiwinL: 104,
      competitorF: 106,
      hiwinF: 106,
      competitorBCD: 85,
      hiwinBCD: 85,
      competitorHoles: '6x Ø11.0',
      hiwinHoles: '6x Ø11.0 rebaixo Ø17.5x11 mm'
    },
    loads: {
      competitorDynC_kN: 49.5,
      hiwinDynC_kN: 58.64,
      competitorStatC0_kN: 125.0,
      hiwinStatC0_kN: 146.1,
      competitorRigidity_N_um: 710,
      hiwinRigidity_N_um: 804
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø65H7 idêntico.',
      flangeCheck: 'Flange DIN BCD Ø85 mm idêntica.',
      recirculationType: 'Tubo de aço inoxidável de alta resistência.',
      precisionGradeEquiv: 'C7 ou C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição direta Drop-in sem qualquer modificação de furação ou alojamento. Rigidez axial aumentada para 804 N/µm.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK30',
      supportedSupport: 'HIWIN BF30',
      lockNut: 'RN-30x1.5P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'rexroth-r1651-25',
    brand: 'Bosch Rexroth',
    productCategory: 'guia_linear',
    productCategoryLabel: 'Bloco Ball Runner Flangeado',
    competitorCode: 'Rexroth FNS R1651-2',
    competitorDescription: 'Bloco Ball Runner padrão flangeado standard FNS, tamanho 25, aço carbono',
    diameter: 25,
    lead: 0,
    flangeType: 'Bloco Flangeado',
    hiwinSeries: 'HG',
    hiwinModel: 'HGW 25CC',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 12.7,
    dimensions: {
      competitorD: 36, // Altura H
      hiwinD: 36,
      competitorL: 86.2, // L
      hiwinL: 84.0,
      competitorF: 70, // Largura W
      hiwinF: 70,
      competitorBCD: 57, // Furação B
      hiwinBCD: 57,
      competitorHoles: '4x M6',
      hiwinHoles: '4x M6 passantes'
    },
    loads: {
      competitorDynC_kN: 23.5,
      hiwinDynC_kN: 26.48,
      competitorStatC0_kN: 33.5,
      hiwinStatC0_kN: 36.49,
      competitorRigidity_N_um: 430,
      hiwinRigidity_N_um: 460
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de montagem H = 36 mm e largura W = 70 mm exatamente conforme norma DIN 645-1.',
      flangeCheck: 'Furação 57 x 45 mm idêntica.',
      recirculationType: '4 carreiras de esferas com vedação padrão tipo SS.',
      precisionGradeEquiv: 'Classe H (Alta Precisão).',
      preloadClassEquiv: 'C1 (Leve) correspondente a ZA na HIWIN.'
    },
    engineeringReport: 'Substituição 100% Drop-in de acordo com a norma alemã DIN 645-1. O bloco HIWIN HGW 25CC oferece excelente disponibilidade e redução média de 30% no custo de reposição.',
    recommendedAccessories: {
      grease: 'Graxa padrão HIWIN G01',
      lockNut: 'Tampões de proteção para furos'
    }
  },

  // =========================================================================
  // 4. TBI Motion & PMI (Taiwan) -> HIWIN
  // =========================================================================
  {
    id: 'tbi-sfu-1605',
    brand: 'TBI Motion',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'TBI SFU 1605-4',
    competitorDescription: 'Castanha simples flangeada DIN 69051 Forma B, 4 circuitos, fuso Ø16 passo 5mm',
    diameter: 16,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 16-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.0,
    dimensions: {
      competitorD: 31,
      hiwinD: 31,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 54,
      hiwinF: 54,
      competitorBCD: 41,
      hiwinBCD: 41,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 11.8,
      hiwinDynC_kN: 13.58,
      competitorStatC0_kN: 24.0,
      hiwinStatC0_kN: 27.99,
      competitorRigidity_N_um: 270,
      hiwinRigidity_N_um: 323
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento cilíndrico de Ø31 mm com corte plano idêntico.',
      flangeCheck: 'Padrão DIN 69051 Forma B coincidente.',
      recirculationType: 'Tubo de aço inoxidável com amortecimento.',
      precisionGradeEquiv: 'C7 (Transporte) ou C5 (Precisão).',
      preloadClassEquiv: 'P0 standard ou P1 leve.'
    },
    engineeringReport: 'Substituição 100% Drop-in direta. A castanha HIWIN FSV 16-5B2 oferece esferas de aço cromo grau G10 com 15% mais carga dinâmica C e vida útil sensivelmente superior.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK12',
      supportedSupport: 'HIWIN BF12',
      lockNut: 'RN-12x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'tbi-sfu-2005',
    brand: 'TBI Motion',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'TBI SFU 2005-4',
    competitorDescription: 'Castanha DIN simples flangeada, fuso Ø20 passo 5mm',
    diameter: 20,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 20-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 16.5,
    dimensions: {
      competitorD: 35,
      hiwinD: 35,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 58,
      hiwinF: 58,
      competitorBCD: 46,
      hiwinBCD: 46,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 com rebaixo Ø9.5'
    },
    loads: {
      competitorDynC_kN: 13.0,
      hiwinDynC_kN: 15.34,
      competitorStatC0_kN: 29.0,
      hiwinStatC0_kN: 34.0,
      competitorRigidity_N_um: 320,
      hiwinRigidity_N_um: 382
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø35H7 idêntico.',
      flangeCheck: 'Flange DIN BCD Ø46 mm coincidente.',
      recirculationType: 'Tubo externo patenteado.',
      precisionGradeEquiv: 'C7 / C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição 100% Drop-in com acabamento retificado de pista gótica de alta durabilidade.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK15',
      supportedSupport: 'HIWIN BF15',
      lockNut: 'RN-15x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'tbi-sfu-2505',
    brand: 'TBI Motion',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'TBI SFU 2505-4',
    competitorDescription: 'Castanha simples flangeada DIN 69051, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 25-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 16.0,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 14.5,
      hiwinDynC_kN: 17.14,
      competitorStatC0_kN: 35.5,
      hiwinStatC0_kN: 41.5,
      competitorRigidity_N_um: 380,
      hiwinRigidity_N_um: 450
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø40H7 idêntico.',
      flangeCheck: 'Flange DIN BCD Ø51 mm coincidente.',
      recirculationType: 'Tubo externo de aço inoxidável.',
      precisionGradeEquiv: 'C7 / C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição direta com 16% mais carga dinâmica C e aumento considerável de vida útil.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK20',
      supportedSupport: 'HIWIN BF20',
      lockNut: 'RN-20x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'tbi-sfu-2510',
    brand: 'TBI Motion',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'TBI SFU 2510-4',
    competitorDescription: 'Castanha simples com flange DIN, fuso Ø25 passo 10mm para avanço rápido',
    diameter: 25,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 25-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 18.5,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 85,
      hiwinL: 85,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5 mm'
    },
    loads: {
      competitorDynC_kN: 18.2,
      hiwinDynC_kN: 21.57,
      competitorStatC0_kN: 42.0,
      hiwinStatC0_kN: 49.3,
      competitorRigidity_N_um: 410,
      hiwinRigidity_N_um: 485
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Diâmetro do corpo de Ø40 mm idêntico.',
      flangeCheck: 'Flange DIN 69051 Forma B com 4 furos em BCD Ø51 mm coincidente.',
      recirculationType: 'Tubo externo reforçado.',
      precisionGradeEquiv: 'C7 ou C5.',
      preloadClassEquiv: 'P0 standard ou P1 leve.'
    },
    engineeringReport: 'Substituição 100% Drop-in. O modelo HIWIN FSV 25-10B2 suporta rotações até 2.800 rpm com rigidez axial 18.3% superior.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK20',
      supportedSupport: 'HIWIN BF20',
      lockNut: 'RN-20x1.0P',
      grease: 'HIWIN G05'
    }
  },
  {
    id: 'tbi-sfu-3210',
    brand: 'TBI Motion',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'TBI SFU 3210-4',
    competitorDescription: 'Castanha simples flange DIN 69051, 4 circuitos, fuso Ø32 passo 10mm',
    diameter: 32,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 32-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 19.4,
    dimensions: {
      competitorD: 57,
      hiwinD: 57,
      competitorL: 98,
      hiwinL: 98,
      competitorF: 91,
      hiwinF: 91,
      competitorBCD: 73,
      hiwinBCD: 73,
      competitorHoles: '6x Ø9.0',
      hiwinHoles: '6x Ø9.0 rebaixo Ø14x8.5 mm'
    },
    loads: {
      competitorDynC_kN: 40.2,
      hiwinDynC_kN: 48.1,
      competitorStatC0_kN: 96.0,
      hiwinStatC0_kN: 111.9,
      competitorRigidity_N_um: 510,
      hiwinRigidity_N_um: 588
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø57H7 idêntico.',
      flangeCheck: 'Flange DIN BCD Ø73 mm coincidente.',
      recirculationType: 'Tubo de aço inoxidável balanceado.',
      precisionGradeEquiv: 'C7 / C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição 100% Drop-in. O modelo HIWIN proporciona 19.4% maior carga dinâmica C e rigidez aprimorada para fresadoras e eixos Z.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK25',
      supportedSupport: 'HIWIN BF25',
      lockNut: 'RN-25x1.5P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'pmi-fsin-2505',
    brand: 'PMI',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha com Retorno Interno',
    competitorCode: 'PMI FSIN 2505-4',
    competitorDescription: 'Castanha simples com defletor de recirculação interno, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSI',
    hiwinModel: 'FSI 25-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 14.2,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5 mm'
    },
    loads: {
      competitorDynC_kN: 12.3,
      hiwinDynC_kN: 14.1,
      competitorStatC0_kN: 29.5,
      hiwinStatC0_kN: 33.6,
      competitorRigidity_N_um: 310,
      hiwinRigidity_N_um: 350
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø40H7 coincidente.',
      flangeCheck: 'Flange BCD Ø51 mm coincidente.',
      recirculationType: 'Retorno interno de alta suavidade.',
      precisionGradeEquiv: 'C5 ou C7.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Drop-in 100% exato com defletor interno de precisão. Ideal para equipamentos de semicondutores e bancadas de inspeção.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK20',
      supportedSupport: 'HIWIN BF20',
      lockNut: 'RN-20x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'pmi-msa-25',
    brand: 'PMI',
    productCategory: 'guia_linear',
    productCategoryLabel: 'Guia Linear e Bloco',
    competitorCode: 'PMI MSA 25 E',
    competitorDescription: 'Bloco de guia linear com flange para alta carga, tamanho 25',
    diameter: 25,
    lead: 0,
    flangeType: 'Bloco Flangeado',
    hiwinSeries: 'HG',
    hiwinModel: 'HGW 25CC',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 13.9,
    dimensions: {
      competitorD: 36,
      hiwinD: 36,
      competitorL: 82.5,
      hiwinL: 84.0,
      competitorF: 70,
      hiwinF: 70,
      competitorBCD: 57,
      hiwinBCD: 57,
      competitorHoles: '4x M6',
      hiwinHoles: '4x M6 passantes'
    },
    loads: {
      competitorDynC_kN: 23.2,
      hiwinDynC_kN: 26.48,
      competitorStatC0_kN: 33.8,
      hiwinStatC0_kN: 36.49,
      competitorRigidity_N_um: 415,
      hiwinRigidity_N_um: 460
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de montagem H = 36 mm e largura W = 70 mm idênticas conforme DIN 645-1.',
      flangeCheck: 'Furação de 57 x 45 mm idêntica.',
      recirculationType: '4 carreiras de esferas com vedação completa.',
      precisionGradeEquiv: 'Classe H ou P.',
      preloadClassEquiv: 'ZA (Leve a média).'
    },
    engineeringReport: 'Substituição 100% direta Drop-in para o bloco PMI MSA 25 E pelo HIWIN HGW 25CC com ganho dinâmico de 13.9%.',
    recommendedAccessories: {
      grease: 'HIWIN G01'
    }
  },

  // =========================================================================
  // 5. SKS, Thomson, Kuroda & Mancais de Suporte -> HIWIN
  // =========================================================================
  {
    id: 'sks-1605',
    brand: 'SKS',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'SKS SFU 1605-4',
    competitorDescription: 'Castanha simples com flange DIN 69051 Forma B, 4 circuitos, fuso Ø16 passo 5mm',
    diameter: 16,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 16-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 14.5,
    dimensions: {
      competitorD: 31,
      hiwinD: 31,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 54,
      hiwinF: 54,
      competitorBCD: 41,
      hiwinBCD: 41,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 com rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 11.8,
      hiwinDynC_kN: 13.58,
      competitorStatC0_kN: 24.2,
      hiwinStatC0_kN: 27.45,
      competitorRigidity_N_um: 280,
      hiwinRigidity_N_um: 323
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Diâmetro do corpo de Ø31 mm com tolerância g6 idêntica. Monta diretamente no alojamento padrão.',
      flangeCheck: 'Padrão DIN 69051 Forma B com BCD Ø41 mm e rebaixo de corte plano idêntico.',
      recirculationType: 'Recirculação por tubo externo reforçado de aço inox.',
      precisionGradeEquiv: 'Disponível em Classe Normal de Transporte (C7) ou Precisão Retificada (C5).',
      preloadClassEquiv: 'Folga padrão P0 (<0.02mm) ou Pré-carga leve P1 (folga zero).'
    },
    engineeringReport: 'Substituição 100% direta (Drop-in). A castanha HIWIN FSV 16-5B2 utiliza esferas de aço cromo G10 cementadas, proporcionando 14.5% maior capacidade de carga dinâmica e aumento de rigidez axial em 15.3%.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK12',
      supportedSupport: 'Mancal Apoiado HIWIN BF12',
      lockNut: 'Porca de Precisão RN-12x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'sks-2005',
    brand: 'SKS',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'SKS SFU 2005-4',
    competitorDescription: 'Castanha simples flangeada DIN 69051, 4 circuitos, fuso Ø20 passo 5mm',
    diameter: 20,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 20-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 16.2,
    dimensions: {
      competitorD: 35,
      hiwinD: 35,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 58,
      hiwinF: 58,
      competitorBCD: 46,
      hiwinBCD: 46,
      competitorHoles: '4x Ø5.5 com rebaixo Ø9.5',
      hiwinHoles: '4x Ø5.5 com rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 13.2,
      hiwinDynC_kN: 15.34,
      competitorStatC0_kN: 29.5,
      hiwinStatC0_kN: 34.0,
      competitorRigidity_N_um: 330,
      hiwinRigidity_N_um: 382
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento cilíndrico Ø35H7 idêntico.',
      flangeCheck: 'Flange DIN 69051 com BCD Ø46 mm e espessura T=12 mm idêntica.',
      recirculationType: 'Tubo de recirculação externo patenteado HIWIN com vedação labial dupla.',
      precisionGradeEquiv: 'C7 (Laminado) ou C5 (Retificado de Alta Precisão).',
      preloadClassEquiv: 'P0 (folga axial standard) ou P1 (pré-carga por seleção de esferas).'
    },
    engineeringReport: 'Equivalente dimensional exato com incremento de carga estática e dinâmica devido ao processo de retífica por pista gótica da HIWIN. Permite vida nominal L10 estimada 38% superior sob o mesmo ciclo de carregamento.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK15',
      supportedSupport: 'Mancal Apoiado HIWIN BF15',
      lockNut: 'Porca de fixação RN-15x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'sks-2505',
    brand: 'SKS',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'SKS SFU 2505-4',
    competitorDescription: 'Castanha simples com flange DIN 69051 Forma B, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 25-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.8,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 com rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 14.8,
      hiwinDynC_kN: 17.14,
      competitorStatC0_kN: 36.5,
      hiwinStatC0_kN: 41.5,
      competitorRigidity_N_um: 390,
      hiwinRigidity_N_um: 450
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Diâmetro do corpo Ø40 mm padrão DIN idêntico.',
      flangeCheck: 'Flange DIN com BCD Ø51 mm coincidente.',
      recirculationType: 'Tubo de aço inoxidável balanceado.',
      precisionGradeEquiv: 'C7 ou C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição 100% Drop-in. Maior durabilidade e menor folga axial residual de fábrica.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK20',
      supportedSupport: 'HIWIN BF20',
      lockNut: 'RN-20x1.0P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'sks-3210',
    brand: 'SKS',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'SKS SFU 3210-4',
    competitorDescription: 'Castanha simples flangeada DIN 69051 Forma B, 4 circuitos, fuso Ø32 passo 10mm',
    diameter: 32,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 32-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 21.0,
    dimensions: {
      competitorD: 57,
      hiwinD: 57,
      competitorL: 98,
      hiwinL: 98,
      competitorF: 91,
      hiwinF: 91,
      competitorBCD: 73,
      hiwinBCD: 73,
      competitorHoles: '6x Ø9.0',
      hiwinHoles: '6x Ø9.0 passantes com rebaixo Ø14x8.5 mm'
    },
    loads: {
      competitorDynC_kN: 39.8,
      hiwinDynC_kN: 48.1,
      competitorStatC0_kN: 95.0,
      hiwinStatC0_kN: 111.9,
      competitorRigidity_N_um: 500,
      hiwinRigidity_N_um: 588
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø57H7 idêntico.',
      flangeCheck: 'Flange DIN BCD Ø73 mm coincidente.',
      recirculationType: 'Tubo de aço inoxidável balanceado.',
      precisionGradeEquiv: 'C7 / C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição direta Drop-in com ganho expressivo de 21% de capacidade de carga C e aumento em 50% da vida útil estimada sob mesmo ciclo.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK25',
      supportedSupport: 'HIWIN BF25',
      lockNut: 'RN-25x1.5P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'sks-4010',
    brand: 'SKS',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'SKS SFU 4010-4',
    competitorDescription: 'Castanha pesada flange DIN 69051, fuso Ø40 passo 10mm, 4 circuitos',
    diameter: 40,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 40-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 18.5,
    dimensions: {
      competitorD: 65,
      hiwinD: 65,
      competitorL: 104,
      hiwinL: 104,
      competitorF: 106,
      hiwinF: 106,
      competitorBCD: 85,
      hiwinBCD: 85,
      competitorHoles: '6x Ø11.0',
      hiwinHoles: '6x Ø11.0 passantes'
    },
    loads: {
      competitorDynC_kN: 49.5,
      hiwinDynC_kN: 58.64,
      competitorStatC0_kN: 125.0,
      hiwinStatC0_kN: 146.1,
      competitorRigidity_N_um: 700,
      hiwinRigidity_N_um: 804
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø65H7 idêntico.',
      flangeCheck: 'Flange BCD Ø85 mm coincidente.',
      recirculationType: 'Tubo reforçado para serviços pesados.',
      precisionGradeEquiv: 'C7 / C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição direta Drop-in com rigidez axial excepcional de 804 N/µm.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK30',
      supportedSupport: 'HIWIN BF30',
      lockNut: 'RN-30x1.5P',
      grease: 'HIWIN G04'
    }
  },
  {
    id: 'thomson-ne-2505',
    brand: 'Thomson',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'Thomson NE 2505',
    competitorDescription: 'Castanha métrica DIN com flange chanfrada, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 25-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 14.8,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5 mm'
    },
    loads: {
      competitorDynC_kN: 14.9,
      hiwinDynC_kN: 17.14,
      competitorStatC0_kN: 36.8,
      hiwinStatC0_kN: 41.5,
      competitorRigidity_N_um: 395,
      hiwinRigidity_N_um: 450
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento Ø40H7 idêntico.',
      flangeCheck: 'Flange DIN BCD Ø51 mm coincidente.',
      recirculationType: 'Tubo de aço inoxidável.',
      precisionGradeEquiv: 'C7 ou C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição 100% Drop-in para fusos métricos da Thomson série NE.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK20',
      supportedSupport: 'HIWIN BF20'
    }
  },
  {
    id: 'kuroda-gg-2005',
    brand: 'Kuroda',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha de Precisão Retificada',
    competitorCode: 'Kuroda GG 2005-4',
    competitorDescription: 'Castanha retificada simples, fuso Ø20 passo 5mm',
    diameter: 20,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 20-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 13.0,
    dimensions: {
      competitorD: 35,
      hiwinD: 35,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 58,
      hiwinF: 58,
      competitorBCD: 46,
      hiwinBCD: 46,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5 rebaixo Ø9.5 mm'
    },
    loads: {
      competitorDynC_kN: 13.5,
      hiwinDynC_kN: 15.34,
      competitorStatC0_kN: 30.2,
      hiwinStatC0_kN: 34.0,
      competitorRigidity_N_um: 345,
      hiwinRigidity_N_um: 382
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento cilíndrico Ø35H7 idêntico.',
      flangeCheck: 'Flange DIN com BCD Ø46 mm coincidente.',
      recirculationType: 'Tubo externo reforçado.',
      precisionGradeEquiv: 'C5 ou C7.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Drop-in 100% exato com facilidade de reposição local no Brasil.',
    recommendedAccessories: {
      fixedSupport: 'HIWIN BK15',
      supportedSupport: 'HIWIN BF15'
    }
  },
  {
    id: 'mancal-bk12-equiv',
    brand: 'SKS',
    productCategory: 'mancal_suporte',
    productCategoryLabel: 'Mancal Fixo de Extremidade',
    competitorCode: 'Mancal Suporte BK12',
    competitorDescription: 'Mancal fixo para ponta de fuso Ø16, altura de centro 25mm, rolamento de contato angular',
    diameter: 12,
    lead: 0,
    flangeType: 'Mancal Fixo',
    hiwinSeries: 'BK',
    hiwinModel: 'HIWIN BK12',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 12.5,
    dimensions: {
      competitorD: 25, // Altura de centro H (mm)
      hiwinD: 25,
      competitorL: 25, // Largura do bloco B (mm)
      hiwinL: 25,
      competitorF: 60, // Largura total W (mm)
      hiwinF: 60,
      competitorBCD: 46, // Furação entre centros (mm)
      hiwinBCD: 46,
      competitorHoles: '2x Ø6.6',
      hiwinHoles: '2x Ø6.6 passantes para parafuso M6'
    },
    loads: {
      competitorDynC_kN: 6.8,
      hiwinDynC_kN: 7.65,
      competitorStatC0_kN: 4.4,
      hiwinStatC0_kN: 4.95,
      competitorRigidity_N_um: 110,
      hiwinRigidity_N_um: 125
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de centro H = 25 mm e distância entre furos de fixação de 46 mm idênticos.',
      flangeCheck: 'Faces de apoio retificadas com esquadro de 0.005 mm.',
      recirculationType: 'Par de rolamentos de contato angular classe de precisão P5 com pré-carga DF.',
      precisionGradeEquiv: 'Classe de batimento JIS P5/P4.',
      preloadClassEquiv: 'Pré-carga axial padrão montado de fábrica.'
    },
    engineeringReport: 'Substituição direta Drop-in. O mancal HIWIN BK12 acompanha rolamentos de contato angular selados, anel espaçador de precisão e retentor labial de vedação.',
    recommendedAccessories: {
      supportedSupport: 'Mancal Apoiado HIWIN BF12',
      lockNut: 'Porca de precisão RN-12x1.0P inclusa',
      grease: 'Graxa de fábrica de longa duração'
    }
  },
  {
    id: 'mancal-bk15-equiv',
    brand: 'SKS',
    productCategory: 'mancal_suporte',
    productCategoryLabel: 'Mancal Fixo de Extremidade',
    competitorCode: 'Mancal Suporte BK15',
    competitorDescription: 'Mancal fixo para fuso Ø20, altura de centro 28mm, contato angular',
    diameter: 15,
    lead: 0,
    flangeType: 'Mancal Fixo',
    hiwinSeries: 'BK',
    hiwinModel: 'HIWIN BK15',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 14.0,
    dimensions: {
      competitorD: 28, // Altura H
      hiwinD: 28,
      competitorL: 27, // B
      hiwinL: 27,
      competitorF: 70, // W
      hiwinF: 70,
      competitorBCD: 54, // Centro furação
      hiwinBCD: 54,
      competitorHoles: '2x Ø6.6',
      hiwinHoles: '2x Ø6.6 passantes para M6'
    },
    loads: {
      competitorDynC_kN: 7.9,
      hiwinDynC_kN: 9.0,
      competitorStatC0_kN: 5.2,
      hiwinStatC0_kN: 5.9,
      competitorRigidity_N_um: 140,
      hiwinRigidity_N_um: 160
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de centro H = 28 mm e furação 54 mm exatos.',
      flangeCheck: 'Faces retificadas com esquadrejamento milimétrico.',
      recirculationType: 'Par de rolamentos de contato angular 7002 DF.',
      precisionGradeEquiv: 'P5.',
      preloadClassEquiv: 'Pré-carregado.'
    },
    engineeringReport: 'Substituição drop-in para BK15 com rolamentos de contato angular de alta capacidade.',
    recommendedAccessories: {
      supportedSupport: 'HIWIN BF15',
      lockNut: 'Porca RN-15x1.0P inclusa'
    }
  },
  {
    id: 'mancal-bk20-equiv',
    brand: 'SKS',
    productCategory: 'mancal_suporte',
    productCategoryLabel: 'Mancal Fixo de Extremidade',
    competitorCode: 'Mancal Suporte BK20',
    competitorDescription: 'Mancal fixo para ponta de fuso Ø25, altura de centro 34mm, rolamento de alta capacidade',
    diameter: 20,
    lead: 0,
    flangeType: 'Mancal Fixo',
    hiwinSeries: 'BK',
    hiwinModel: 'HIWIN BK20',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 13.9,
    dimensions: {
      competitorD: 34,
      hiwinD: 34,
      competitorL: 30,
      hiwinL: 30,
      competitorF: 86,
      hiwinF: 86,
      competitorBCD: 70,
      hiwinBCD: 70,
      competitorHoles: '2x Ø9.0',
      hiwinHoles: '2x Ø9.0 passantes para parafuso M8'
    },
    loads: {
      competitorDynC_kN: 16.5,
      hiwinDynC_kN: 18.8,
      competitorStatC0_kN: 11.2,
      hiwinStatC0_kN: 12.8,
      competitorRigidity_N_um: 280,
      hiwinRigidity_N_um: 320
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de centro H = 34 mm e furação C = 70 mm idênticos.',
      flangeCheck: 'Acabamento retificado nas faces de apoio.',
      recirculationType: 'Par de rolamentos de contato angular 7004 DF com vedação de borracha nitrílica.',
      precisionGradeEquiv: 'P5/P4.',
      preloadClassEquiv: 'Pré-carregado de fábrica.'
    },
    engineeringReport: 'Substituição drop-in para mancal BK20 com capacidade de carga axial dinâmica de 18.8 kN.',
    recommendedAccessories: {
      supportedSupport: 'Mancal Apoiado HIWIN BF20',
      lockNut: 'Porca RN-20x1.0P inclusa',
      grease: 'Lubrificado de fábrica'
    }
  }
];

export function findCrossReferenceMatch(query: string): CrossReferenceItem[] {
  if (!query || query.trim().length === 0) return CROSS_REFERENCE_DATABASE;
  
  const q = query.toLowerCase().trim();
  return CROSS_REFERENCE_DATABASE.filter(item => 
    item.competitorCode.toLowerCase().includes(q) ||
    item.brand.toLowerCase().includes(q) ||
    item.hiwinModel.toLowerCase().includes(q) ||
    item.hiwinSeries.toLowerCase().includes(q) ||
    item.flangeType.toLowerCase().includes(q) ||
    item.productCategoryLabel.toLowerCase().includes(q) ||
    item.diameter.toString() === q ||
    `${item.diameter}-${item.lead}`.includes(q) ||
    `${item.diameter}${item.lead}`.includes(q)
  );
}

export function getCrossReferenceByBrand(brand: string): CrossReferenceItem[] {
  if (brand === 'TODAS' || !brand) return CROSS_REFERENCE_DATABASE;
  if (brand === 'TBI_PMI') {
    return CROSS_REFERENCE_DATABASE.filter(i => i.brand === 'TBI Motion' || i.brand === 'PMI');
  }
  if (brand === 'SKS_OUTROS') {
    return CROSS_REFERENCE_DATABASE.filter(i => i.brand === 'SKS' || i.brand === 'Thomson' || i.brand === 'Kuroda' || i.brand === 'IKO');
  }
  return CROSS_REFERENCE_DATABASE.filter(i => i.brand === brand);
}

export interface DecodedCompetitorCode {
  originalInput: string;
  detectedBrand: string;
  productType: 'fuso_esferas' | 'guia_linear' | 'mancal_suporte';
  productTypeLabel: string;
  diameterOrSize: number;
  lead?: number;
  blockOrFlangeType?: string;
  precisionClass?: string;
  recommendedHiwinModel: string;
  recommendedHiwinSeries: string;
  interchangeabilityStatus: 'DROP_IN' | 'FUNCTIONAL' | 'ADAPTAVEL';
  interchangeabilityNote: string;
  matchedDatabaseItem?: CrossReferenceItem;
}

export function decodeCompetitorCode(rawInput: string): DecodedCompetitorCode | null {
  if (!rawInput || rawInput.trim().length === 0) return null;
  const input = rawInput.trim();
  const upper = input.toUpperCase().replace(/\s+/g, ' ');

  // 1. Check exact match in database first
  const exactMatch = CROSS_REFERENCE_DATABASE.find(item => 
    upper.includes(item.competitorCode.toUpperCase()) || 
    item.competitorCode.toUpperCase().includes(upper)
  );

  if (exactMatch) {
    return {
      originalInput: input,
      detectedBrand: exactMatch.brand,
      productType: exactMatch.productCategory as any,
      productTypeLabel: exactMatch.productCategoryLabel,
      diameterOrSize: exactMatch.diameter,
      lead: exactMatch.lead,
      blockOrFlangeType: exactMatch.flangeType,
      precisionClass: exactMatch.technicalValidation.precisionGradeEquiv,
      recommendedHiwinModel: exactMatch.hiwinModel,
      recommendedHiwinSeries: exactMatch.hiwinSeries,
      interchangeabilityStatus: exactMatch.interchangeability === 'DROP_IN' ? 'DROP_IN' : 'FUNCTIONAL',
      interchangeabilityNote: exactMatch.technicalValidation.housingCheck,
      matchedDatabaseItem: exactMatch
    };
  }

  // 2. Heuristic rules for common patterns
  // Pattern: SFU / DFU (TBI / SKS / Genérico) e.g. SFU1605, SFU 2510, DFU 3210
  const sfuMatch = upper.match(/(SFU|DFU|SFI|DFI)\s*(\d{2})(\d{2})/);
  if (sfuMatch) {
    const isDouble = sfuMatch[1].startsWith('D');
    const isInternal = sfuMatch[1].endsWith('I');
    const dia = parseInt(sfuMatch[2], 10);
    const lead = parseInt(sfuMatch[3], 10);
    const series = isDouble ? (isInternal ? 'FDI' : 'FDV') : (isInternal ? 'FSI' : 'FSV');
    const hiwinModel = `${series} ${dia}-${lead}B2`;
    
    return {
      originalInput: input,
      detectedBrand: 'TBI Motion / SKS / Padrão DIN',
      productType: 'fuso_esferas',
      productTypeLabel: 'Castanha para Fuso de Esferas',
      diameterOrSize: dia,
      lead: lead,
      blockOrFlangeType: 'DIN 69051 Forma B',
      precisionClass: 'C7 (Transporte) / C5 (Precisão)',
      recommendedHiwinModel: hiwinModel,
      recommendedHiwinSeries: series,
      interchangeabilityStatus: 'DROP_IN',
      interchangeabilityNote: `Padrão DIN 69051 Forma B com furação e corpo de Ø${dia}mm idênticos.`,
      matchedDatabaseItem: CROSS_REFERENCE_DATABASE.find(x => x.diameter === dia && x.lead === lead && x.productCategory === 'fuso_esferas')
    };
  }

  // Pattern: THK BIF / BNK / BLK
  const thkMatch = upper.match(/(BIF|BNK|BLK|DIK)\s*(\d{2})(\d{2})/);
  if (thkMatch) {
    const dia = parseInt(thkMatch[2], 10);
    const lead = parseInt(thkMatch[3], 10);
    const isBif = thkMatch[1] === 'BIF';
    const series = isBif ? 'FSI' : (lead > 16 ? 'FSW' : 'FSV');
    const hiwinModel = `${series} ${dia}-${lead}B1`;

    return {
      originalInput: input,
      detectedBrand: 'THK (Japão)',
      productType: 'fuso_esferas',
      productTypeLabel: 'Castanha para Fuso de Esferas',
      diameterOrSize: dia,
      lead: lead,
      blockOrFlangeType: 'Flange DIN / Redonda',
      precisionClass: 'JIS C5 ou C7',
      recommendedHiwinModel: hiwinModel,
      recommendedHiwinSeries: series,
      interchangeabilityStatus: 'DROP_IN',
      interchangeabilityNote: 'Compatível com padrão japonês THK correspondente.',
      matchedDatabaseItem: CROSS_REFERENCE_DATABASE.find(x => x.brand === 'THK' && x.diameter === dia && x.lead === lead)
    };
  }

  // Pattern: Rexroth FEM-E-S e.g. FEM-E-S 25x5, FEM-E-S 32x10
  const rexMatch = upper.match(/(FEM-E-S|SEM-E-S|FDM-E-S)\s*(\d{2})[X\s](\d{1,2})/);
  if (rexMatch) {
    const dia = parseInt(rexMatch[2], 10);
    const lead = parseInt(rexMatch[3], 10);
    const hiwinModel = `FSV ${dia}-${lead}B2`;

    return {
      originalInput: input,
      detectedBrand: 'Bosch Rexroth (Alemanha)',
      productType: 'fuso_esferas',
      productTypeLabel: 'Castanha Simples Flange DIN',
      diameterOrSize: dia,
      lead: lead,
      blockOrFlangeType: 'DIN 69051 Forma B',
      precisionClass: 'C7 ou C5',
      recommendedHiwinModel: hiwinModel,
      recommendedHiwinSeries: 'FSV',
      interchangeabilityStatus: 'DROP_IN',
      interchangeabilityNote: 'Padrão europeu DIN 69051 Forma B 100% coincidente.',
      matchedDatabaseItem: CROSS_REFERENCE_DATABASE.find(x => x.brand === 'Bosch Rexroth' && x.diameter === dia && x.lead === lead)
    };
  }

  // Pattern: Guia Linear THK HSR / SSR / SHS (e.g. HSR 25, HSR25A, HSR20)
  const hsrMatch = upper.match(/(HSR|SSR|SHS|SR)\s*(\d{2})([A-Z]*)/);
  if (hsrMatch) {
    const size = parseInt(hsrMatch[2], 10);
    const suffix = hsrMatch[3] || 'A';
    const isFlanged = suffix.includes('A') || suffix.includes('B');
    const hiwinModel = isFlanged ? `HGW ${size}CC` : `HGH ${size}CA`;

    return {
      originalInput: input,
      detectedBrand: 'THK (Japão)',
      productType: 'guia_linear',
      productTypeLabel: 'Guia Linear e Bloco',
      diameterOrSize: size,
      blockOrFlangeType: isFlanged ? 'Bloco Flangeado' : 'Bloco Compacto',
      precisionClass: 'Classe H / P',
      recommendedHiwinModel: hiwinModel,
      recommendedHiwinSeries: 'HG',
      interchangeabilityStatus: 'DROP_IN',
      interchangeabilityNote: `Montagem intercambiável com trilho DIN 645-1 tamanho ${size}.`,
      matchedDatabaseItem: CROSS_REFERENCE_DATABASE.find(x => x.brand === 'THK' && x.diameter === size && x.productCategory === 'guia_linear')
    };
  }

  // Pattern: Mancal BK, BF, FK, FF (e.g. BK12, BK15, BK20, FK12)
  const mancalMatch = upper.match(/(BK|BF|FK|FF|EK|EF)\s*(\d{2})/);
  if (mancalMatch) {
    const mType = mancalMatch[1];
    const mSize = parseInt(mancalMatch[2], 10);
    const hiwinModel = `HIWIN ${mType}${mSize}`;

    return {
      originalInput: input,
      detectedBrand: 'Padrão Industrial',
      productType: 'mancal_suporte',
      productTypeLabel: 'Mancal de Suporte para Fuso',
      diameterOrSize: mSize,
      blockOrFlangeType: mType.startsWith('B') || mType.startsWith('E') ? 'Mancal de Bloco' : 'Mancal Flangeado',
      precisionClass: 'JIS P5 com contato angular',
      recommendedHiwinModel: hiwinModel,
      recommendedHiwinSeries: mType,
      interchangeabilityStatus: 'DROP_IN',
      interchangeabilityNote: `Altura de centro e furação idênticas para eixo de fuso Ø${mSize}mm.`,
      matchedDatabaseItem: CROSS_REFERENCE_DATABASE.find(x => x.diameter === mSize && x.productCategory === 'mancal_suporte')
    };
  }

  // Generic fallback if only numbers exist
  const genericMatch = upper.match(/(\d{2})[-xX\s](\d{1,2})/);
  if (genericMatch) {
    const dia = parseInt(genericMatch[1], 10);
    const lead = parseInt(genericMatch[2], 10);
    const found = CROSS_REFERENCE_DATABASE.find(x => x.diameter === dia && x.lead === lead);
    return {
      originalInput: input,
      detectedBrand: found?.brand || 'Genérico / Concorrente',
      productType: 'fuso_esferas',
      productTypeLabel: 'Castanha para Fuso de Esferas',
      diameterOrSize: dia,
      lead: lead,
      blockOrFlangeType: 'DIN 69051 Forma B',
      recommendedHiwinModel: found?.hiwinModel || `FSV ${dia}-${lead}B2`,
      recommendedHiwinSeries: found?.hiwinSeries || 'FSV',
      interchangeabilityStatus: 'DROP_IN',
      interchangeabilityNote: `Equivalente para diâmetro Ø${dia}mm e passo ${lead}mm.`,
      matchedDatabaseItem: found
    };
  }

  return null;
}
