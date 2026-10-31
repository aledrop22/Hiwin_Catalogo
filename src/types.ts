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
  Circuitos: string; // Circuit turns (e.g. 2.5x1, 2.5x2, 3.5x1)
  Rigidez_K: string; // Rigidity (kgf/μm)
  Carga_Din_C: string; // Dynamic Basic Load C (kgf)
  Carga_Est_Co: string; // Static Basic Load Co (kgf)
  D: string; // Nut outer body diameter (mm)
  L: string; // Total nut length (mm)
  F: string; // Flange diameter (mm)
  T: string; // Flange thickness (mm)
  BCD_E: string; // Bolt circle diameter of flange holes (mm)
  W?: string; // Recirculation tube width clearance (mm)
  H?: string; // Recirculation tube height clearance (mm)
  X?: string; // Mounting bolt hole diameter (mm)
  Y?: string; // Counterbore diameter (mm)
  Z?: string; // Counterbore depth (mm)
  S?: string; // Oil/grease hole offset or fit (mm)
  Series?: string; // FSV, FSW, FSI, etc.
  Estoque_Status?: 'pronta_entrega' | 'estoque_baixo' | 'importacao';
  Estoque_Qtd?: number;
  Lead_Time_Dias?: number;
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
