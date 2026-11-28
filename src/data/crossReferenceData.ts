import { CrossReferenceItem } from '../types';

export const CROSS_REFERENCE_DATABASE: CrossReferenceItem[] = [
  // ==========================================
  // SKS -> HIWIN
  // ==========================================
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
      competitorHoles: '4x Ø5.5 (furos passantes com rebaixo Ø9.5x5.5)',
      hiwinHoles: '4x Ø5.5 com rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 11.8,
      hiwinDynC_kN: 13.58, // 1385 kgf ≈ 13.58 kN
      competitorStatC0_kN: 24.2,
      hiwinStatC0_kN: 27.45,
      competitorRigidity_N_um: 280,
      hiwinRigidity_N_um: 323
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Diâmetro do corpo de Ø31 mm com tolerância g6 idêntica. Monta diretamente no alojamento padrão.',
      flangeCheck: 'Padrão DIN 69051 Forma B com BCD Ø41 mm e rebaixo de corte plano idêntico.',
      recirculationType: 'Recirculação por tubo externo reforçado de aço inox (End-cap & deflector balanceado).',
      precisionGradeEquiv: 'Disponível em Classe Normal de Transporte (C7: ±50µm/300mm) ou Precisão Retificada (C5).',
      preloadClassEquiv: 'Folga padrão P0 (<0.02mm) ou Pré-carga leve P1 (folga zero / 1% C).'
    },
    engineeringReport: 'Substituição 100% direta (Drop-in). A castanha HIWIN FSV 16-5B2 utiliza esferas de aço cromo G10 cementadas, proporcionando 14.5% maior capacidade de carga dinâmica e aumento de rigidez axial em 15.3%. Não requer alteração no alojamento mecânico ou furação da máquina.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK12 / EK12 / FK12',
      supportedSupport: 'Mancal Apoiado HIWIN BF12 / EF12 / FF12',
      lockNut: 'Porca de Precisão RN-12x1.0P',
      grease: 'Graxa HIWIN G04 / G05 para altas rotações'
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
    engineeringReport: 'Equivalente dimensional exato com incremento de carga estática e dinâmica devido ao processo de retífica por pista gótica g6 da HIWIN. Permite vida nominal L10 estimada 38% superior sob o mesmo ciclo de carregamento.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK15 / EK15 / FK15',
      supportedSupport: 'Mancal Apoiado HIWIN BF15 / EF15 / FF15',
      lockNut: 'Porca de Precisão RN-15x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'sks-2505',
    brand: 'SKS',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'SKS SFU 2505-4',
    competitorDescription: 'Castanha flangeada DIN 69051, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 25-5B2',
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
      competitorHoles: '4x Ø6.6 com rebaixo Ø11',
      hiwinHoles: '4x Ø6.6 com rebaixo Ø11x6.5 mm'
    },
    loads: {
      competitorDynC_kN: 15.0,
      hiwinDynC_kN: 16.92,
      competitorStatC0_kN: 38.0,
      hiwinStatC0_kN: 43.5,
      competitorRigidity_N_um: 420,
      hiwinRigidity_N_um: 490
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Corpo cilíndrico Ø40g6 idêntico ao padrão europeu/asiático.',
      flangeCheck: 'BCD Ø51 mm com furação M6 e corte plano W=34mm.',
      recirculationType: 'Sistema de recirculação externa de alta durabilidade.',
      precisionGradeEquiv: 'C7 / C5.',
      preloadClassEquiv: 'P0 / P1 / P2.'
    },
    engineeringReport: 'Substituição direta sem necessidade de retrabalho na flange ou no suporte de fixação. Material em aço 50CrMo4 com dureza superficial 58~62 HRC nas pistas de esferas.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK20 / EK20',
      supportedSupport: 'Mancal Apoiado HIWIN BF20 / EF20',
      lockNut: 'Porca de Precisão RN-20x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'sks-3210',
    brand: 'SKS',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'SKS SFU 3210-4',
    competitorDescription: 'Castanha simples com flange DIN 69051, 4 circuitos, fuso Ø32 passo 10mm',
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
      competitorHoles: '4x Ø9.0 com rebaixo Ø14',
      hiwinHoles: '4x Ø9.0 com rebaixo Ø14x8.5 mm'
    },
    loads: {
      competitorDynC_kN: 39.8,
      hiwinDynC_kN: 47.18, // 4810 kgf ≈ 47.18 kN
      competitorStatC0_kN: 91.0,
      hiwinStatC0_kN: 109.8,
      competitorRigidity_N_um: 480,
      hiwinRigidity_N_um: 588
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Corpo Ø57 mm, comprimento L=98 mm e espessura da flange T=16 mm exatamente coincidentes.',
      flangeCheck: 'BCD Ø73 mm com furação para parafusos M8.',
      recirculationType: 'Recirculação por tubos externos de alta capacidade de vazão de esferas Ø6.350 mm.',
      precisionGradeEquiv: 'Padrão C7 Laminado ou C5 Retificado.',
      preloadClassEquiv: 'P0 / P1 / P2.'
    },
    engineeringReport: 'Excelente para substituição em centros de usinagem, fresadoras CNC e eixos pesados de robôs. A HIWIN FSV 32-10B2 entrega 21% a mais de capacidade dinâmica de carga e rigidez axial de 60 kgf/µm, resultando em menor deflexão sob acelerações bruscas.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK25 / EK25 / WBK25DF',
      supportedSupport: 'Mancal Apoiado HIWIN BF25 / EF25',
      lockNut: 'Porca de Precisão RN-25x1.5P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'sks-4010',
    brand: 'SKS',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'SKS SFU 4010-4',
    competitorDescription: 'Castanha simples DIN 69051, 4 circuitos, fuso Ø40 passo 10mm',
    diameter: 40,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 40-10B2 ou FSV 40-10C1',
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
      competitorHoles: '4x Ø11 com rebaixo Ø17.5',
      hiwinHoles: '4x Ø11 com rebaixo Ø17.5x11 mm'
    },
    loads: {
      competitorDynC_kN: 49.5,
      hiwinDynC_kN: 58.65,
      competitorStatC0_kN: 122.0,
      hiwinStatC0_kN: 146.1,
      competitorRigidity_N_um: 650,
      hiwinRigidity_N_um: 804
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Encaixe cilíndrico Ø65 mm idêntico.',
      flangeCheck: 'BCD Ø85 mm com parafusos M10 e flange de corte plano W=52mm.',
      recirculationType: 'Tubo de recirculação externo com raspadores frontais de vedação dupla.',
      precisionGradeEquiv: 'C7 / C5 / C3.',
      preloadClassEquiv: 'P0 / P1 / P2.'
    },
    engineeringReport: 'Intercambiabilidade perfeita sem retrabalho mecânico. Para aplicações compactas com curso restrito, a HIWIN também disponibiliza a FSV 40-10C1 com comprimento reduzido L=82mm.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK30 / WBK30DF',
      supportedSupport: 'Mancal Apoiado HIWIN BF30',
      lockNut: 'Porca de Precisão RN-30x1.5P',
      grease: 'Graxa HIWIN G04'
    }
  },

  // ==========================================
  // THK -> HIWIN
  // ==========================================
  {
    id: 'thk-bif-2505',
    brand: 'THK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'THK BIF 2505-5',
    competitorDescription: 'Castanha simples flangeada com retorno interno tipo deflector, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSI',
    hiwinModel: 'FSI 25-5B2 ou FSV 25-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 8.5,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 55,
      hiwinL: 55,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø6.6 com rebaixo',
      hiwinHoles: '4x Ø6.6 com rebaixo'
    },
    loads: {
      competitorDynC_kN: 15.8,
      hiwinDynC_kN: 17.15,
      competitorStatC0_kN: 41.2,
      hiwinStatC0_kN: 44.3,
      competitorRigidity_N_um: 460,
      hiwinRigidity_N_um: 495
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Corpo Ø40 mm. O modelo HIWIN FSI possui sistema de retorno interno embutido (sem tubos salientes), ideal para substituir diretamente a série BIF da THK.',
      flangeCheck: 'Flange DIN com BCD Ø51 mm coincidente.',
      recirculationType: 'Retorno interno por defletores de precisão.',
      precisionGradeEquiv: 'C5 / C3 / C7.',
      preloadClassEquiv: 'Z0 / ZA (Pré-carga leve/média sem jogo axial).'
    },
    engineeringReport: 'A série HIWIN FSI é o equivalente conceitual e dimensional perfeito para a série BIF da THK, mantendo o corpo totalmente liso sem ressaltos de recirculação externa.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN FK20 / BK20',
      supportedSupport: 'Mancal Apoiado HIWIN FF20 / BF20',
      lockNut: 'Porca de Precisão RN-20x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'thk-blk-3232',
    brand: 'THK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'THK BLK 3232-3.6',
    competitorDescription: 'Castanha de alto avanço (High Lead) com recirculação por tampas terminais, fuso Ø32 passo 32mm',
    diameter: 32,
    lead: 32,
    flangeType: 'Flange Redonda',
    hiwinSeries: 'FSW',
    hiwinModel: 'FSW 32-32K2 ou FSI 32-32B2',
    interchangeability: 'FUNCTIONAL',
    dynamicLoadGainPct: 11.2,
    dimensions: {
      competitorD: 56,
      hiwinD: 56,
      competitorL: 112,
      hiwinL: 115,
      competitorF: 86,
      hiwinF: 88,
      competitorBCD: 71,
      hiwinBCD: 72,
      competitorHoles: '6x Ø6.6',
      hiwinHoles: '6x Ø6.6 (verificar padrão BCD)'
    },
    loads: {
      competitorDynC_kN: 33.5,
      hiwinDynC_kN: 37.25,
      competitorStatC0_kN: 82.0,
      hiwinStatC0_kN: 89.6,
      competitorRigidity_N_um: 430,
      hiwinRigidity_N_um: 470
    },
    technicalValidation: {
      fitStatus: 'Furação Idêntica / Corpo Diferente',
      housingCheck: 'Alojamento cilíndrico compatível Ø56 mm.',
      flangeCheck: 'Atenção: Conferir se o flange existente possui BCD Ø71 mm ou Ø72 mm. A furação do modelo HIWIN FSW padrão possui BCD Ø72 mm com 6 furos.',
      recirculationType: 'End-Cap recirculação terminal para velocidades lineares de até 100 m/min.',
      precisionGradeEquiv: 'C5 / C7.',
      preloadClassEquiv: 'P1 / P2.'
    },
    engineeringReport: 'Intercambiabilidade funcional para altas velocidades e avanço rápido (passo longo 32mm). Recomenda-se apenas a verificação da tolerância de BCD de fixação na mesa da máquina.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN WBK25DF',
      supportedSupport: 'Mancal Apoiado HIWIN BF25',
      lockNut: 'Porca de Precisão RN-25x1.5P',
      grease: 'Graxa HIWIN G01 para altas velocidades'
    }
  },
  {
    id: 'thk-hsr-25',
    brand: 'THK',
    productCategory: 'guia_linear',
    productCategoryLabel: 'Guia Linear & Bloco / Patim',
    competitorCode: 'THK HSR 25 A / HSR 25 CA',
    competitorDescription: 'Guia linear de 4 vias de esferas com carga igual em 4 direções, patim flangeado tamanho 25',
    diameter: 25, // Tamanho 25
    lead: 0,
    flangeType: 'Bloco Flangeado',
    hiwinSeries: 'HG',
    hiwinModel: 'HGW 25 CC / HGW 25 HC',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 13.0,
    dimensions: {
      competitorD: 36, // Altura de montagem M (mm)
      hiwinD: 36, // Altura M (mm)
      competitorL: 83.1, // Comprimento do bloco L
      hiwinL: 84.0,
      competitorF: 70, // Largura W (mm)
      hiwinF: 70,
      competitorBCD: 57, // Furação B x C (57 x 45)
      hiwinBCD: 57,
      competitorHoles: '4x M8 furos roscados',
      hiwinHoles: '4x M8 furos roscados (57x45 mm)'
    },
    loads: {
      competitorDynC_kN: 23.6,
      hiwinDynC_kN: 26.68,
      competitorStatC0_kN: 36.5,
      hiwinStatC0_kN: 41.4,
      competitorRigidity_N_um: 520,
      hiwinRigidity_N_um: 590
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de montagem M = 36 mm e largura total W = 70 mm idênticas à norma DIN 645-1.',
      flangeCheck: 'Furação de fixação 57 x 45 mm com rosca M8 idêntica ao bloco THK HSR25CA.',
      recirculationType: 'Esferas em circuito fechado com retentor de esferas patenteado.',
      precisionGradeEquiv: 'H (Alta), P (Precisão) ou SP (Super Precisão).',
      preloadClassEquiv: 'ZA (Média: 0.05~0.07 C) substitui o pré-carregamento C1/C0 da THK.'
    },
    engineeringReport: 'Substituição direta conforme norma DIN 645. O bloco HIWIN HGW 25 CC pode ser montado sobre o mesmo conjunto de apoio com rigidez superior e arranjo em X auto-alinhante.',
    recommendedAccessories: {
      fixedSupport: 'Trilho HIWIN HGR25R padrão de furação 60 mm',
      grease: 'Graxa de alta pressão HIWIN G02 / G03'
    }
  },

  // ==========================================
  // NSK -> HIWIN
  // ==========================================
  {
    id: 'nsk-bss-2505',
    brand: 'NSK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'NSK BSS 2505-3E (Série Compact FA)',
    competitorDescription: 'Castanha simples com deflector de resina de alta velocidade, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSI',
    hiwinModel: 'FSI 25-5B1 ou FSV 25-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 10.4,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 44,
      hiwinL: 45,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø6.6',
      hiwinHoles: '4x Ø6.6'
    },
    loads: {
      competitorDynC_kN: 12.5,
      hiwinDynC_kN: 13.8,
      competitorStatC0_kN: 31.0,
      hiwinStatC0_kN: 34.5,
      competitorRigidity_N_um: 390,
      hiwinRigidity_N_um: 430
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Encaixe cilíndrico de Ø40 mm com tolerância h7/g6 idêntica.',
      flangeCheck: 'BCD Ø51 mm coincidente.',
      recirculationType: 'Sistema de defletores internos suaves.',
      precisionGradeEquiv: 'Ct7 (Laminado) ou Cp5 (Retificado).',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição direta e imediata. A castanha HIWIN FSI 25-5 proporciona baixo ruído de esferas e excelente suavidade de rodagem para máquinas industriais e automações.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK20 / FK20',
      supportedSupport: 'Mancal Apoiado HIWIN BF20 / FF20',
      lockNut: 'Porca RN-20x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'nsk-w3210-dft',
    brand: 'NSK',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha Dupla para Fuso de Esferas',
    competitorCode: 'NSK DFT 3210-5',
    competitorDescription: 'Castanha dupla pré-carregada para alta rigidez e precisão sem folga, fuso Ø32 passo 10mm',
    diameter: 32,
    lead: 10,
    flangeType: 'Flange Dupla',
    hiwinSeries: 'FDV',
    hiwinModel: 'FDV 32-10B2 ou FDI 32-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.0,
    dimensions: {
      competitorD: 58,
      hiwinD: 57,
      competitorL: 168,
      hiwinL: 168,
      competitorF: 92,
      hiwinF: 91,
      competitorBCD: 74,
      hiwinBCD: 73,
      competitorHoles: '6x Ø9',
      hiwinHoles: '6x Ø9 em BCD 73mm'
    },
    loads: {
      competitorDynC_kN: 42.0,
      hiwinDynC_kN: 48.3,
      competitorStatC0_kN: 104.0,
      hiwinStatC0_kN: 121.5,
      competitorRigidity_N_um: 980,
      hiwinRigidity_N_um: 1140
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Alojamento compatível. Pré-carga gerada por espaçador intermediário retificado.',
      flangeCheck: 'Flange com padrão DIN/JIS compatível.',
      recirculationType: 'Tubo de recirculação externo robusto.',
      precisionGradeEquiv: 'C5 / C3 retificado.',
      preloadClassEquiv: 'Pré-carga pesada ZB (7~10% C) para eliminar 100% da folga axial reversa.'
    },
    engineeringReport: 'Castanha dupla HIWIN FDV 32-10B2 indicada para centros de usinagem e tornos CNC de alta performance. Oferece rigidez axial extrema de 1.140 N/µm.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo de Alta Rigidez HIWIN WBK25DF',
      supportedSupport: 'Mancal Apoiado HIWIN BF25',
      lockNut: 'Porca de Precisão RN-25x1.5P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'nsk-lh25',
    brand: 'NSK',
    productCategory: 'guia_linear',
    productCategoryLabel: 'Guia Linear & Bloco',
    competitorCode: 'NSK LH 25 AN / LA 25 AL',
    competitorDescription: 'Guia linear série standard com bloco flangeado, tamanho 25',
    diameter: 25,
    lead: 0,
    flangeType: 'Bloco Flangeado',
    hiwinSeries: 'HG',
    hiwinModel: 'HGW 25 CC',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 12.0,
    dimensions: {
      competitorD: 36,
      hiwinD: 36,
      competitorL: 82.0,
      hiwinL: 84.0,
      competitorF: 70,
      hiwinF: 70,
      competitorBCD: 57,
      hiwinBCD: 57,
      competitorHoles: '4x M8',
      hiwinHoles: '4x M8'
    },
    loads: {
      competitorDynC_kN: 24.1,
      hiwinDynC_kN: 26.68,
      competitorStatC0_kN: 37.2,
      hiwinStatC0_kN: 41.4,
      competitorRigidity_N_um: 530,
      hiwinRigidity_N_um: 590
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura M = 36 mm idêntica.',
      flangeCheck: 'Padrão de furação e largura W=70 mm totalmente coincidentes.',
      recirculationType: '4 pistas de esferas com vedação frontal e inferior.',
      precisionGradeEquiv: 'H / P.',
      preloadClassEquiv: 'Z0 / ZA.'
    },
    engineeringReport: 'Intercambiabilidade drop-in direta. Não altera o centro de gravidade ou altura de centro da mesa da máquina.',
    recommendedAccessories: {
      fixedSupport: 'Trilho HGR25R',
      grease: 'Graxa HIWIN G02'
    }
  },

  // ==========================================
  // BOSCH REXROTH -> HIWIN
  // ==========================================
  {
    id: 'rexroth-fem-e-s-3210',
    brand: 'Bosch Rexroth',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'Bosch Rexroth FEM-E-S 32x10Rx3.969-4 (R151234013)',
    competitorDescription: 'Castanha simples flangeada DIN 69051 Forma B com vedação padrão, fuso Ø32 passo 10mm',
    diameter: 32,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 32-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 17.5,
    dimensions: {
      competitorD: 57,
      hiwinD: 57,
      competitorL: 98,
      hiwinL: 98,
      competitorF: 91,
      hiwinF: 91,
      competitorBCD: 73,
      hiwinBCD: 73,
      competitorHoles: '4x Ø9.0 passante com rebaixo',
      hiwinHoles: '4x Ø9.0 com rebaixo Ø14x8.5 mm'
    },
    loads: {
      competitorDynC_kN: 41.0,
      hiwinDynC_kN: 48.1,
      competitorStatC0_kN: 94.0,
      hiwinStatC0_kN: 109.8,
      competitorRigidity_N_um: 510,
      hiwinRigidity_N_um: 588
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Norma DIN 69051 Forma B com corpo Ø57g6 idêntico.',
      flangeCheck: 'BCD Ø73 mm com corte plano W=44mm e furos para parafusos M8 idênticos.',
      recirculationType: 'Tubos de recirculação externos com amortecimento de impacto de esferas.',
      precisionGradeEquiv: 'T7 (Transporte) ou T5 (Posicionamento).',
      preloadClassEquiv: 'C0 (folga zero) ou C1 (pré-carga 2% C).'
    },
    engineeringReport: 'Substituição 100% direta da linha standard europeia Bosch Rexroth FEM-E-S. A castanha HIWIN FSV 32-10B2 apresenta encaixe preciso e ganho de capacidade de carga de 17.5%, permitindo estender o intervalo de manutenção preventiva (MTBF).',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK25 / EK25',
      supportedSupport: 'Mancal Apoiado HIWIN BF25 / EF25',
      lockNut: 'Porca de Precisão RN-25x1.5P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'rexroth-fbm-e-s-2505',
    brand: 'Bosch Rexroth',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'Bosch Rexroth FBM-E-S 25x5Rx3.5-4 (R151221013)',
    competitorDescription: 'Castanha simples com flange DIN 69051, fuso Ø25 passo 5mm',
    diameter: 25,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 25-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 14.0,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø6.6',
      hiwinHoles: '4x Ø6.6'
    },
    loads: {
      competitorDynC_kN: 14.8,
      hiwinDynC_kN: 16.92,
      competitorStatC0_kN: 37.5,
      hiwinStatC0_kN: 43.5,
      competitorRigidity_N_um: 430,
      hiwinRigidity_N_um: 490
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Encaixe padrão DIN 69051 Ø40 mm.',
      flangeCheck: 'BCD Ø51 mm coincidente.',
      recirculationType: 'Recirculação externa por tubos de precisão.',
      precisionGradeEquiv: 'T7 / T5.',
      preloadClassEquiv: 'C0 / C1.'
    },
    engineeringReport: 'Drop-in 100% sem modificações. Fabricada em conformidade com as tolerâncias ISO/DIN.',
    recommendedAccessories: {
      fixedSupport: 'Mancal HIWIN BK20 / EK20',
      supportedSupport: 'Mancal HIWIN BF20 / EF20',
      lockNut: 'Porca RN-20x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'rexroth-r1651-25',
    brand: 'Bosch Rexroth',
    productCategory: 'guia_linear',
    productCategoryLabel: 'Guia Linear & Bloco (Ball Runner Block)',
    competitorCode: 'Bosch Rexroth FNS R1651-224-20 (Tamanho 25 Flangeado)',
    competitorDescription: 'Bloco de esferas com flange largo, formato padrão, tamanho 25',
    diameter: 25,
    lead: 0,
    flangeType: 'Bloco Flangeado',
    hiwinSeries: 'HG',
    hiwinModel: 'HGW 25 CC',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 10.5,
    dimensions: {
      competitorD: 36,
      hiwinD: 36,
      competitorL: 86.2,
      hiwinL: 84.0,
      competitorF: 70,
      hiwinF: 70,
      competitorBCD: 57,
      hiwinBCD: 57,
      competitorHoles: '4x M8',
      hiwinHoles: '4x M8'
    },
    loads: {
      competitorDynC_kN: 24.2,
      hiwinDynC_kN: 26.68,
      competitorStatC0_kN: 37.8,
      hiwinStatC0_kN: 41.4,
      competitorRigidity_N_um: 540,
      hiwinRigidity_N_um: 590
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura M = 36 mm e largura W = 70 mm idênticas conforme DIN 645.',
      flangeCheck: 'Furação 57 x 45 mm idêntica.',
      recirculationType: '4 carreiras de esferas com canais de lubrificação selados.',
      precisionGradeEquiv: 'H / P.',
      preloadClassEquiv: 'C1 / C2.'
    },
    engineeringReport: 'Totalmente intercambiável no padrão internacional DIN 645-1.',
    recommendedAccessories: {
      fixedSupport: 'Trilho HGR25R',
      grease: 'Graxa HIWIN G02'
    }
  },

  // ==========================================
  // TBI MOTION -> HIWIN
  // ==========================================
  {
    id: 'tbi-sfu-1605',
    brand: 'TBI Motion',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'TBI SFU 1605-4 (SFUR 01605)',
    competitorDescription: 'Castanha simples flangeada DIN 69051 Forma B, fuso Ø16 passo 5mm',
    diameter: 16,
    lead: 5,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 16-5B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.2,
    dimensions: {
      competitorD: 31,
      hiwinD: 31,
      competitorL: 60,
      hiwinL: 60,
      competitorF: 54,
      hiwinF: 54,
      competitorBCD: 41,
      hiwinBCD: 41,
      competitorHoles: '4x Ø5.5 com rebaixo Ø9.5',
      hiwinHoles: '4x Ø5.5 com rebaixo Ø9.5x5.5 mm'
    },
    loads: {
      competitorDynC_kN: 11.6,
      hiwinDynC_kN: 13.58,
      competitorStatC0_kN: 23.8,
      hiwinStatC0_kN: 27.45,
      competitorRigidity_N_um: 275,
      hiwinRigidity_N_um: 323
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Diâmetro do corpo de Ø31 mm idêntico.',
      flangeCheck: 'BCD Ø41 mm com corte plano idêntico.',
      recirculationType: 'Tubo externo metálico resistente a impactos.',
      precisionGradeEquiv: 'C7 / C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição imediata com alta confiabilidade. A castanha HIWIN FSV 16-5B2 possui acabamento superior retificado nas pistas de esferas, diminuindo vibração e aquecimento.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK12 / EK12',
      supportedSupport: 'Mancal Apoiado HIWIN BF12 / EF12',
      lockNut: 'Porca RN-12x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'tbi-sfu-2510',
    brand: 'TBI Motion',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'TBI SFU 2510-4 (SFUR 02510)',
    competitorDescription: 'Castanha flangeada DIN 69051, fuso Ø25 passo 10mm',
    diameter: 25,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 25-10B2 ou FSI 25-10B1',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 18.0,
    dimensions: {
      competitorD: 40,
      hiwinD: 40,
      competitorL: 85,
      hiwinL: 85,
      competitorF: 62,
      hiwinF: 62,
      competitorBCD: 51,
      hiwinBCD: 51,
      competitorHoles: '4x Ø6.6',
      hiwinHoles: '4x Ø6.6'
    },
    loads: {
      competitorDynC_kN: 16.2,
      hiwinDynC_kN: 19.12,
      competitorStatC0_kN: 39.0,
      hiwinStatC0_kN: 46.2,
      competitorRigidity_N_um: 380,
      hiwinRigidity_N_um: 445
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Encaixe Ø40 mm idêntico.',
      flangeCheck: 'BCD Ø51 mm coincidente.',
      recirculationType: 'Recirculação por tubos externos balanceados.',
      precisionGradeEquiv: 'C7 / C5.',
      preloadClassEquiv: 'P0 / P1.'
    },
    engineeringReport: 'Substituição drop-in sem ajustes mecânicos.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK20 / EK20',
      supportedSupport: 'Mancal Apoiado HIWIN BF20 / EF20',
      lockNut: 'Porca RN-20x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },

  // ==========================================
  // PMI -> HIWIN
  // ==========================================
  {
    id: 'pmi-fsbr-3210',
    brand: 'PMI',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'PMI FSBR 3210-4',
    competitorDescription: 'Castanha simples flangeada DIN 69051, 4 circuitos, fuso Ø32 passo 10mm',
    diameter: 32,
    lead: 10,
    flangeType: 'DIN 69051 Forma B',
    hiwinSeries: 'FSV',
    hiwinModel: 'FSV 32-10B2',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 12.0,
    dimensions: {
      competitorD: 57,
      hiwinD: 57,
      competitorL: 98,
      hiwinL: 98,
      competitorF: 91,
      hiwinF: 91,
      competitorBCD: 73,
      hiwinBCD: 73,
      competitorHoles: '4x Ø9.0',
      hiwinHoles: '4x Ø9.0 com rebaixo'
    },
    loads: {
      competitorDynC_kN: 43.0,
      hiwinDynC_kN: 48.1,
      competitorStatC0_kN: 98.0,
      hiwinStatC0_kN: 109.8,
      competitorRigidity_N_um: 530,
      hiwinRigidity_N_um: 588
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Corpo Ø57 mm coincidente.',
      flangeCheck: 'BCD Ø73 mm idêntico.',
      recirculationType: 'Tubo de retorno externo de alta resistência.',
      precisionGradeEquiv: 'C7 / C5.',
      preloadClassEquiv: 'P0 / P1 / P2.'
    },
    engineeringReport: 'Substituição 100% coincidente com facilidade de reposição e suporte técnico nacional.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN BK25 / EK25',
      supportedSupport: 'Mancal Apoiado HIWIN BF25 / EF25',
      lockNut: 'Porca RN-25x1.5P',
      grease: 'Graxa HIWIN G04'
    }
  },
  {
    id: 'pmi-msa-25',
    brand: 'PMI',
    productCategory: 'guia_linear',
    productCategoryLabel: 'Guia Linear & Bloco',
    competitorCode: 'PMI MSA 25 A / MSA 25 E',
    competitorDescription: 'Guia linear de 4 pistas com bloco flangeado, tamanho 25',
    diameter: 25,
    lead: 0,
    flangeType: 'Bloco Flangeado',
    hiwinSeries: 'HG',
    hiwinModel: 'HGW 25 CC',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 11.0,
    dimensions: {
      competitorD: 36,
      hiwinD: 36,
      competitorL: 83.0,
      hiwinL: 84.0,
      competitorF: 70,
      hiwinF: 70,
      competitorBCD: 57,
      hiwinBCD: 57,
      competitorHoles: '4x M8',
      hiwinHoles: '4x M8'
    },
    loads: {
      competitorDynC_kN: 24.0,
      hiwinDynC_kN: 26.68,
      competitorStatC0_kN: 37.5,
      hiwinStatC0_kN: 41.4,
      competitorRigidity_N_um: 535,
      hiwinRigidity_N_um: 590
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura M = 36 mm idêntica.',
      flangeCheck: 'Furação 57 x 45 mm idêntica.',
      recirculationType: '4 carreiras de esferas com vedação integral.',
      precisionGradeEquiv: 'H / P.',
      preloadClassEquiv: 'FC / F0 / F1.'
    },
    engineeringReport: 'Intercambiabilidade drop-in direta conforme norma DIN 645-1.',
    recommendedAccessories: {
      fixedSupport: 'Trilho HGR25R',
      grease: 'Graxa HIWIN G02'
    }
  },

  // ==========================================
  // KURODA -> HIWIN
  // ==========================================
  {
    id: 'kuroda-gg-2005',
    brand: 'Kuroda',
    productCategory: 'fuso_esferas',
    productCategoryLabel: 'Castanha para Fuso de Esferas',
    competitorCode: 'Kuroda GG 2005 (Série Retificada G)',
    competitorDescription: 'Castanha de precisão com flange circular, fuso Ø20 passo 5mm',
    diameter: 20,
    lead: 5,
    flangeType: 'Flange Redonda',
    hiwinSeries: 'FSW',
    hiwinModel: 'FSW 20-5B2 ou FSI 20-5B2',
    interchangeability: 'FUNCTIONAL',
    dynamicLoadGainPct: 10.0,
    dimensions: {
      competitorD: 34,
      hiwinD: 35,
      competitorL: 52,
      hiwinL: 52,
      competitorF: 57,
      hiwinF: 58,
      competitorBCD: 45,
      hiwinBCD: 46,
      competitorHoles: '4x Ø5.5',
      hiwinHoles: '4x Ø5.5'
    },
    loads: {
      competitorDynC_kN: 13.9,
      hiwinDynC_kN: 15.34,
      competitorStatC0_kN: 30.5,
      hiwinStatC0_kN: 34.0,
      competitorRigidity_N_um: 350,
      hiwinRigidity_N_um: 382
    },
    technicalValidation: {
      fitStatus: 'Furação Idêntica / Corpo Diferente',
      housingCheck: 'Verificar alojamento da máquina: corpo HIWIN possui Ø35 mm vs Ø34 mm da Kuroda (diferença de 1mm de raio 0.5mm).',
      flangeCheck: 'BCD Ø46 mm vs BCD Ø45 mm da Kuroda (diferença de 1mm de centro a centro).',
      recirculationType: 'Retorno interno deflector suave.',
      precisionGradeEquiv: 'C5 / C3 retificado.',
      preloadClassEquiv: 'P1 / P2.'
    },
    engineeringReport: 'Intercambiabilidade funcional com necessidade de verificação dimensional do diâmetro de alojamento (Ø35mm). Excelente capacidade de carga e rigidez para aplicações de alta precisão.',
    recommendedAccessories: {
      fixedSupport: 'Mancal Fixo HIWIN FK15 / BK15',
      supportedSupport: 'Mancal Apoiado HIWIN FF15 / BF15',
      lockNut: 'Porca RN-15x1.0P',
      grease: 'Graxa HIWIN G04'
    }
  },

  // ==========================================
  // MANCAIS DE SUPORTE (THK / MISUMI / SYK -> HIWIN)
  // ==========================================
  {
    id: 'mancal-bk12-equiv',
    brand: 'THK',
    productCategory: 'mancal_suporte',
    productCategoryLabel: 'Mancal de Suporte Fixo para Fuso',
    competitorCode: 'THK BK 12 / MISUMI BKN 12 / SYK BK 12',
    competitorDescription: 'Unidade de suporte fixo tipo bloco retangular para fuso Ø15/Ø16, rolamento angular Ø12mm',
    diameter: 16,
    lead: 5,
    flangeType: 'Mancal Fixo',
    hiwinSeries: 'Mancais BK',
    hiwinModel: 'HIWIN BK 12',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 15.0,
    dimensions: {
      competitorD: 25, // Altura de centro H
      hiwinD: 25,
      competitorL: 60, // Largura total B
      hiwinL: 60,
      competitorF: 43, // Altura total H1
      hiwinF: 43,
      competitorBCD: 46, // Distância entre furos C
      hiwinBCD: 46,
      competitorHoles: '2x Ø6.6 passantes',
      hiwinHoles: '2x Ø6.6 passantes para parafuso M6'
    },
    loads: {
      competitorDynC_kN: 7.2,
      hiwinDynC_kN: 8.28,
      competitorStatC0_kN: 4.8,
      hiwinStatC0_kN: 5.5,
      competitorRigidity_N_um: 140,
      hiwinRigidity_N_um: 165
    },
    technicalValidation: {
      fitStatus: '100% Idêntico',
      housingCheck: 'Altura de centro H = 25 mm e furação entre centros C = 46 mm idênticos ao padrão industrial mundial.',
      flangeCheck: 'Face usinada para apoio perpendicular com batente de precisão.',
      recirculationType: 'Rolamentos de esferas de contato angular 6001 com ângulo de 30° ou 45° DF pré-carregados.',
      precisionGradeEquiv: 'Classe de Precisão P5/P4.',
      preloadClassEquiv: 'Pré-carga axial de fábrica ajustada para zero folga.'
    },
    engineeringReport: 'Substituição direta 100% para qualquer mancal padrão BK12 de mercado. Já acompanha porca de trava de alta precisão com parafuso Allen de travamento radial.',
    recommendedAccessories: {
      supportedSupport: 'Mancal Apoiado HIWIN BF12',
      lockNut: 'Porca RN-12x1.0P inclusa',
      grease: 'Lubrificado de fábrica com graxa de sabão de lítio'
    }
  },
  {
    id: 'mancal-bk20-equiv',
    brand: 'THK',
    productCategory: 'mancal_suporte',
    productCategoryLabel: 'Mancal de Suporte Fixo para Fuso',
    competitorCode: 'THK BK 20 / MISUMI BKN 20 / SYK BK 20',
    competitorDescription: 'Unidade de suporte fixo tipo bloco para fuso Ø25, rolamento angular Ø20mm',
    diameter: 25,
    lead: 5,
    flangeType: 'Mancal Fixo',
    hiwinSeries: 'Mancais BK',
    hiwinModel: 'HIWIN BK 20',
    interchangeability: 'DROP_IN',
    dynamicLoadGainPct: 14.0,
    dimensions: {
      competitorD: 34,
      hiwinD: 34,
      competitorL: 88,
      hiwinL: 88,
      competitorF: 60,
      hiwinF: 60,
      competitorBCD: 70,
      hiwinBCD: 70,
      competitorHoles: '2x Ø9.0 passantes',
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
