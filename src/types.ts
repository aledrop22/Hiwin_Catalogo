/**
 * Interface representing HIWIN Ballscrew Nut specification
 * Mirroring official engineering catalog columns and GD&T tolerances
 */
export interface BallScrewNut {
  Modelo: string;
  Nominal: string; // Shaft nominal diameter (mm)
  Passo: string; // Lead (mm)
  Dia_Esfera: string; // Ball diameter (mm)
  PCD: string; // Pitch Circle Diameter (mm)
  RD: string; // Root Diameter of screw shaft (mm)
  Circuitos: string; // Circuit turns (e.g. 2.5x1, 2.5x2, 3.5x1, 1x3, 2.8x2)
  Rigidez_K: string; // Rigidity (kgf/μm)
  Carga_Din_C: string; // Dynamic Basic Load C (kgf)
  Carga_Est_Co: string; // Static Basic Load Co (kgf)
  Carga_Din_C_kN?: string; // Dynamic Load C (kN)
  Carga_Est_Co_kN?: string; // Static Load Co (kN)
  Carga_Din_C_Spacer?: string; // Dynamic Load C with 1:1 spacer balls (kgf)
  Carga_Est_Co_Spacer?: string; // Static Load Co with 1:1 spacer balls (kgf)
  Allowable_Axial_Load_kN?: string; // Allowable axial load (kN) for Heavy Load series (p.181-185)
  D: string; // Nut outer body diameter (mm)
  L: string; // Total nut length (mm)
  L1?: string; // Precision body / collar length (mm)
  L8?: string; // 2-hole flat flange width (mm) - e.g. p.42 FSZ
  L9?: string; // 4-hole double-flat flange width (mm) - e.g. p.42 FSZ
  F: string; // Flange diameter (mm)
  T: string; // Flange thickness (mm)
  BCD_E: string; // Bolt circle diameter of flange holes (mm)
  W?: string; // Recirculation tube width clearance (mm)
  H?: string; // Recirculation tube height / flat width clearance (mm)
  B?: string; // Flat width B (mm)
  X?: string; // Mounting bolt hole diameter (mm)
  Y?: string; // Counterbore diameter (mm)
  Z?: string; // Counterbore depth (mm)
  Q?: string; // Oil hole thread (e.g. M6x1P, PT 1/8)
  S?: string; // Oil/grease hole offset or fit (mm)
  Series?: string; // FSZ, FSC, FDC, FST, FDT, FSV, FSW, FDV, FDW, FSI, RSI, FDI, RDI, PFDW-T1, PFDW-T2, PFDI, OFSW, OFSI, FSH, DFSV, etc.
  RecircCode?: string; // A1, A2, B1, B2, B3, C1, T3, T4, T5, T6, S1, S2, S4, U1, U2, V2, K2, K3, K4, X2, Y2, Z2
  ManufacturingType?: 'ground' | 'rolled' | 'e2' | 'heavy_load';
  CatalogPage?: string; // e.g. "Pág. 42", "Pág. 181"
  FlangeAngleDeg?: number; // e.g. 30, 45, 22.5
  Estoque_Status?: 'pronta_entrega' | 'estoque_baixo' | 'importacao';
  Estoque_Qtd?: number;
  Lead_Time_Dias?: number;
}

export interface SpindleStrokeOption {
  strokeMm: number;
  hiwinCode: string;
  L1: number; // Thread length
  L2: number; // Shaft body length
  L3: number; // Overall length
  accuracyGrade: string; // C3, C5, C7
}

export interface SpindleAssemblySheet {
  id: string;
  spindleModel: string; // e.g. "R6-1.0T3-FSI", "R12-5B1-FSW", "R32-10B2-FDW"
  category: 'miniature' | 'end_machining' | 'high_lead' | 'ultra_high_lead';
  categoryLabel: string;
  catalogPage: string;
  nutSeries: string;
  nominalDia: number;
  lead: number;
  recircCode: string;
  direction: string; // "Right Hand"
  leadAngleDeg: string; // e.g. "2.99°"
  pcd: string; // e.g. "6.1"
  rd: string; // Root diameter (mm) e.g. "5.261"
  steelBallDia: string; // e.g. "Ø0.8"
  circuits: string; // e.g. "1x3", "2.5x1", "2.5x2"
  dynamicLoadC_kgf: number;
  staticLoadCo_kgf: number;
  dynamicLoadC_Spacer_kgf?: number;
  staticLoadCo_Spacer_kgf?: number;
  axialPlayMm: string; // e.g. "0 / 0.005 MAX"
  dragTorqueKgfCm: string; // e.g. "0.13 MAX / 0.03 MAX"
  spacerBallRatio?: string; // e.g. "-" or "1 : 1"
  nutDimensions: {
    D: number;
    L: number;
    F: number;
    T: number;
    BCD: number;
    X: number;
    H_flat: number;
    flangeAngle: number;
    journalDiaD1: string;
    threadEndM: string;
  };
  strokes: SpindleStrokeOption[];
}

export interface HeavyLoadSeriesSummary {
  id: string;
  code: string; // "FSV (HL)", "FSC (Super S HL)", "FSP / FSS (RD Series)"
  title: string;
  subtitle: string;
  catalogPage: string;
  targetTablePages: string;
  nominalDiaRange: string;
  leadRange: string;
  dnValueMax: string;
  recirculationDesign: string;
  loadMultiplier: string;
  accuracyGrade: string;
  highlights: string[];
  applications: string[];
}


export interface CrossReferenceDimensionalSpec {
  competitorD: number; // Nut outer diameter (mm)
  hiwinD: number;
  competitorL: number; // Length (mm)
  hiwinL: number;
  competitorF: number; // Flange diameter (mm)
  hiwinF: number;
  competitorBCD: number; // Bolt circle diameter (mm)
  hiwinBCD: number;
  competitorHoles: string; // e.g. "4x Ø5.5"
  hiwinHoles: string;
}

export interface CrossReferenceLoadSpec {
  competitorDynC_kN: number; // Dynamic load C (kN)
  hiwinDynC_kN: number;
  competitorStatC0_kN: number; // Static load C0 (kN)
  hiwinStatC0_kN: number;
  competitorRigidity_N_um?: number; // Rigidity (N/µm)
  hiwinRigidity_N_um?: number;
}

export interface CrossReferenceItem {
  id: string;
  brand: 'SKS' | 'THK' | 'NSK' | 'Bosch Rexroth' | 'PMI' | 'TBI Motion' | 'Kuroda' | 'Steinmeyer' | 'Thomson' | 'IKO';
  productCategory: 'fuso_esferas' | 'guia_linear' | 'mancal_suporte' | 'rolamento_fuso';
  productCategoryLabel: string;
  competitorCode: string;
  competitorDescription: string;
  diameter: number; // Diâmetro nominal (mm) ou tamanho do trilho
  lead: number; // Passo (mm)
  flangeType: 'DIN 69051 Forma B' | 'Flange Redonda' | 'Flange Dupla' | 'Cilíndrica sem Flange' | 'Bloco Flangeado' | 'Bloco Compacto' | 'Mancal Fixo' | 'Mancal Apoiado';
  hiwinSeries: string;
  hiwinModel: string;
  interchangeability: 'DROP_IN' | 'FUNCTIONAL' | 'SUPERIOR'; // Intercambialidade Exata, Funcional ou Superior
  dynamicLoadGainPct: number; // % de ganho ou diferença de carga
  dimensions: CrossReferenceDimensionalSpec;
  loads: CrossReferenceLoadSpec;
  technicalValidation: {
    fitStatus: '100% Idêntico' | 'Furação Idêntica / Corpo Diferente' | 'Necessita Ajuste de Comprimento' | 'Adaptável';
    housingCheck: string; // Validação do alojamento mecânico
    flangeCheck: string; // Validação da flange e furação
    recirculationType: string; // Tipo de retorno de esferas
    precisionGradeEquiv: string; // Equivalência de classe de precisão
    preloadClassEquiv: string; // Equivalência de pré-carga
  };
  engineeringReport: string; // Parecer técnico detalhado para laudo de engenharia
  recommendedAccessories: {
    fixedSupport?: string;
    supportedSupport?: string;
    lockNut?: string;
    grease?: string;
  };
}

export type MountSupportType = 
  | 'fixed-fixed' 
  | 'fixed-supported' 
  | 'supported-supported' 
  | 'fixed-free';

export interface EngineeringCalculationInput {
  strokeLengthMm: number; // Course / Curso útil em mm
  totalLengthMm: number; // Comprimento total do fuso Lt (mm)
  mountType: MountSupportType;
  rpm: number; // Rotação máxima de operação (rpm)
  axialLoadKgf: number; // Carga axial de trabalho (kgf)
  preloadPercentage: number; // Pré-carga (% de C, ex: 5% a 10%)
}

export interface EngineeringCalculationResult {
  criticalSpeedRpm: number; // Nc (rpm) - M31
  maxAllowableSpeedRpm: number; // Np = 0.8 * Nc (rpm) - M32
  bucklingLoadKgf: number; // Fk (kgf) - M29
  maxAllowableBucklingKgf: number; // Fp = 0.5 * Fk (kgf) - M30
  dmNValue: number; // Dm * N
  nominalLifeHours: number; // Lh em horas na rotação especificada - M15
  nominalLifeRevs: number; // L (revoluções) - M13
  leadAngleDeg: number; // Ângulo do passo α
  mechanicalEfficiency: number; // Eficiência η1 (aprox. 93-95%)
  driveTorqueKgfMm: number; // Torque de acionamento Ta (kgf-mm)
  driveTorqueNm: number; // Torque em N.m
  isSpeedSafe: boolean;
  isBucklingSafe: boolean;
  isDmNSafe: boolean;
}
