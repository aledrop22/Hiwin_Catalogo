import { BallScrewNut, SpindleAssemblySheet, HeavyLoadSeriesSummary } from '../types';

/**
 * ============================================================================
 * 1. PÁGINA 39 — 5. SPECIFICATION ILLUSTRATION (RECIRCULADORES / NUMBER OF TURNS)
 * ============================================================================
 */
export interface RecirculatorTurnDefinition {
  code: string;
  turnsFormula: string;
  columnGroup: number;
  columnTitle: string;
  circulationTypes: string[];
  compatibleSeries: string[];
  description: string;
}

export const PAGE_39_RECIRCULATOR_COLUMNS: {
  colId: number;
  title: string;
  subtitle: string;
  items: RecirculatorTurnDefinition[];
}[] = [
  {
    colId: 1,
    title: 'Coluna 1: Tubo de Retorno (A, B, C)',
    subtitle: 'A: 1.5 | B: 2.5 | C: 3.5 voltas por circuito',
    items: [
      { code: 'A1', turnsFormula: '1.5×1', columnGroup: 1, columnTitle: 'Tubo Externo/Embutido', circulationTypes: ['V', 'W', 'B', 'Z'], compatibleSeries: ['FSZ', 'FSV', 'FSW', 'FDV', 'FDW', 'OFSW', 'RSV', 'RSB', 'FSB'], description: '1 circuito de 1.5 voltas para castanhas compactas de passo médio/alto.' },
      { code: 'A2', turnsFormula: '1.5×2', columnGroup: 1, columnTitle: 'Tubo Externo/Embutido', circulationTypes: ['V', 'W', 'B'], compatibleSeries: ['FSV', 'FSW', 'FDV', 'FDW', 'DFSV', 'OFSW'], description: '2 circuitos de 1.5 voltas (total 3 voltas ativas).' },
      { code: 'B1', turnsFormula: '2.5×1', columnGroup: 1, columnTitle: 'Tubo Externo/Embutido', circulationTypes: ['V', 'W', 'B', 'Z'], compatibleSeries: ['FSZ', 'FSV', 'FSW', 'FDV', 'FDW', 'OFSW', 'RSV', 'RSB', 'FSB', 'SSV'], description: '1 circuito de 2.5 voltas — padrão industrial versátil.' },
      { code: 'B2', turnsFormula: '2.5×2', columnGroup: 1, columnTitle: 'Tubo Externo/Embutido', circulationTypes: ['V', 'W', 'B', 'Z'], compatibleSeries: ['FSZ', 'FSV', 'FSW', 'FDV', 'FDW', 'PFDW-T1', 'OFSW', 'DFSV', 'RSV', 'RSB', 'FSB', 'SSV'], description: '2 circuitos de 2.5 voltas (5 voltas totais) para alta capacidade de carga.' },
      { code: 'B3', turnsFormula: '2.5×3', columnGroup: 1, columnTitle: 'Tubo Externo/Embutido', circulationTypes: ['V', 'W'], compatibleSeries: ['FSV', 'FSW', 'FDV', 'FDW', 'FSV-HL'], description: '3 circuitos de 2.5 voltas (7.5 voltas totais) para cargas pesadas e prensas.' },
      { code: 'C1', turnsFormula: '3.5×1', columnGroup: 1, columnTitle: 'Tubo Externo/Embutido', circulationTypes: ['V', 'W', 'Z'], compatibleSeries: ['FSZ', 'FSV', 'FSW', 'FDV', 'FDW', 'PFDW-T1', 'OFSW'], description: '1 circuito longo de 3.5 voltas contínuas.' },
      { code: 'C3', turnsFormula: '3.5×3', columnGroup: 1, columnTitle: 'Tubo Heavy Load', circulationTypes: ['V'], compatibleSeries: ['FSV-HL'], description: '3 circuitos de 3.5 voltas (10.5 voltas totais) exclusivo Heavy Load.' }
    ]
  },
  {
    colId: 2,
    title: 'Coluna 2: Retorno Interno / Super T (T)',
    subtitle: 'T3: 3 | T4: 4 | T5: 5 | T6: 6 circuitos',
    items: [
      { code: 'T3', turnsFormula: '1×3 (3)', columnGroup: 2, columnTitle: 'Defletor Interno / Super T', circulationTypes: ['I', 'T'], compatibleSeries: ['FST', 'FDT', 'FSI', 'RSI', 'FDI', 'RDI', 'PFDI', 'OFSI'], description: '3 circuitos individuais por defletor interno (Internal Cap) ou Super T.' },
      { code: 'T4', turnsFormula: '1×4 (4)', columnGroup: 2, columnTitle: 'Defletor Interno / Super T', circulationTypes: ['I', 'T'], compatibleSeries: ['FST', 'FDT', 'FSI', 'RSI', 'FDI', 'RDI', 'PFDI', 'OFSI'], description: '4 circuitos individuais por defletor interno ou Super T.' },
      { code: 'T5', turnsFormula: '1×5 (5)', columnGroup: 2, columnTitle: 'Defletor Interno / Super T', circulationTypes: ['I', 'T'], compatibleSeries: ['FST', 'FDT', 'FSI', 'FDI'], description: '5 circuitos internos para maior rigidez axial em perfil DIN.' },
      { code: 'T6', turnsFormula: '1×6 (6)', columnGroup: 2, columnTitle: 'Defletor Interno / Super T', circulationTypes: ['I', 'T'], compatibleSeries: ['FST', 'FDT', 'FSI', 'FDI'], description: '6 circuitos internos para máxima carga em diâmetros grandes.' }
    ]
  },
  {
    colId: 3,
    title: 'Coluna 3: Endcap Alto Avanço (S)',
    subtitle: 'S1: 1.8×1 | S2: 1.8×2 | S4: 1.8×4',
    items: [
      { code: 'S1', turnsFormula: '1.8×1', columnGroup: 3, columnTitle: 'Endcap High Lead', circulationTypes: ['H', 'W'], compatibleSeries: ['FSH', 'PFDW-T2'], description: '1 circuito de 1.8 voltas com retorno por tampão frontal.' },
      { code: 'S2', turnsFormula: '1.8×2', columnGroup: 3, columnTitle: 'Endcap Double Start', circulationTypes: ['H', 'W'], compatibleSeries: ['FSH', 'DFSH', 'PFDW-T2'], description: '2 circuitos de 1.8 voltas (dupla entrada) para alta velocidade.' },
      { code: 'S4', turnsFormula: '1.8×4', columnGroup: 3, columnTitle: 'Endcap Quad Start', circulationTypes: ['H'], compatibleSeries: ['FSH', 'QFSH'], description: '4 circuitos de 1.8 voltas (4 entradas) para movimentos ultra rápidos.' }
    ]
  },
  {
    colId: 4,
    title: 'Coluna 4: Endcap Ultra High Lead (U, V)',
    subtitle: 'U1: 2.8×1 | U2: 2.8×2 | V2: 0.8×2',
    items: [
      { code: 'U1', turnsFormula: '2.8×1', columnGroup: 4, columnTitle: 'Endcap 2.8 Voltas', circulationTypes: ['H'], compatibleSeries: ['FSH'], description: '1 circuito de 2.8 voltas por tampa frontal.' },
      { code: 'U2', turnsFormula: '2.8×2', columnGroup: 4, columnTitle: 'Endcap 2.8×2 Voltas', circulationTypes: ['H'], compatibleSeries: ['FSH', 'DFSH'], description: '2 circuitos de 2.8 voltas para alto passo com carga elevada.' },
      { code: 'V2', turnsFormula: '0.8×2', columnGroup: 4, columnTitle: 'Ultra High Lead 0.8×2', circulationTypes: ['H'], compatibleSeries: ['DFSH', 'FSH'], description: '2 circuitos de 0.8 voltas para passo ultra longo (ex: R16-32, R20-40, R25-50).' }
    ]
  },
  {
    colId: 5,
    title: 'Coluna 5: Cassete Super S (K)',
    subtitle: 'K2: 2 | K3: 3 | K4: 4 | K5: 5 | K6: 6',
    items: [
      { code: 'K2', turnsFormula: '1×2 (2)', columnGroup: 5, columnTitle: 'Super S Cassette', circulationTypes: ['C'], compatibleSeries: ['FSC', 'FDC'], description: '2 circuitos tangenciais Super S de baixo ruído.' },
      { code: 'K3', turnsFormula: '1×3 (3)', columnGroup: 5, columnTitle: 'Super S Cassette', circulationTypes: ['C'], compatibleSeries: ['FSC', 'FDC'], description: '3 circuitos tangenciais Super S (DN até 160.000).' },
      { code: 'K4', turnsFormula: '1×4 (4)', columnGroup: 5, columnTitle: 'Super S Cassette', circulationTypes: ['C'], compatibleSeries: ['FSC', 'FDC', 'FSC-HL'], description: '4 circuitos tangenciais Super S padrão e Heavy Load (pág. 182).' },
      { code: 'K5', turnsFormula: '1×5 (5)', columnGroup: 5, columnTitle: 'Super S Cassette', circulationTypes: ['C'], compatibleSeries: ['FSC', 'FDC'], description: '5 circuitos tangenciais Super S.' }
    ]
  },
  {
    colId: 6,
    title: 'Coluna 6: Heavy Load RD Series (X, Y, Z)',
    subtitle: 'X: 2.8 | Y: 3.8 | Z: 4.8 (X2, Y2, Z2)',
    items: [
      { code: 'X2', turnsFormula: '2.8×2', columnGroup: 6, columnTitle: 'RD Series Heavy Load', circulationTypes: ['P', 'S'], compatibleSeries: ['FSP-HL', 'FSS-HL'], description: '2 circuitos tangenciais de 2.8 voltas (Série RD Heavy Load págs. 183–185).' },
      { code: 'Y2', turnsFormula: '3.8×2', columnGroup: 6, columnTitle: 'RD Series Heavy Load', circulationTypes: ['P', 'S'], compatibleSeries: ['FSP-HL', 'FSS-HL'], description: '2 circuitos tangenciais de 3.8 voltas para injetoras elétricas (págs. 183–185).' },
      { code: 'Z2', turnsFormula: '4.8×2', columnGroup: 6, columnTitle: 'RD Series Heavy Load', circulationTypes: ['P', 'S'], compatibleSeries: ['FSP-HL'], description: '2 circuitos tangenciais de 4.8 voltas para carga extrema até 486 kN (págs. 183–184).' }
    ]
  }
];

/**
 * ============================================================================
 * 2. ORDEM OFICIAL DAS SÉRIES DE CASTANHAS CONFORME PRINTS (PÁGINAS 40-41, 154, 171, 178-185)
 * ============================================================================
 */
export interface OrderedSeriesCard {
  id: string;
  code: string;
  name: string;
  groupName: 'Super Z' | 'Super S' | 'Super T' | 'General Type' | 'High Lead Type' | 'Rolled General' | 'Rolled High Lead & V-Thread' | 'E2 Self-Lubricant' | 'Heavy Load HL / RD';
  manufacturingType: 'ground' | 'rolled' | 'e2' | 'heavy_load';
  catalogPages: string;
  formulaMeaning: string;
  flangeType: 'flanged' | 'round' | 'square';
  nutType: 'single' | 'double' | 'offset' | 'double-start';
  circulationCode: string;
  description: string;
}

export const ORDERED_CATALOG_SERIES: OrderedSeriesCard[] = [
  // --- PÁGINA 40: 6.1 GROUND BALLSCREW SERIES ---
  {
    id: 'FSZ',
    code: 'FSZ',
    name: 'FSZ (Super Z)',
    groupName: 'Super Z',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 42',
    formulaMeaning: '(F)Flange end, (S)single nut, (Z)Super Z',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'Z',
    description: 'Castanha simples flangeada Super Z padrão DIN com retorno compacto.'
  },
  {
    id: 'FSC',
    code: 'FSC',
    name: 'FSC (Super S)',
    groupName: 'Super S',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 43 ~ 44',
    formulaMeaning: '(F)Flange end, (S)single nut, (C)Super S',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'C',
    description: 'Castanha simples flangeada Super S com retorno por cassete tangencial de alta velocidade.'
  },
  {
    id: 'FDC',
    code: 'FDC',
    name: 'FDC (Super S Dupla)',
    groupName: 'Super S',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 45 ~ 46',
    formulaMeaning: '(F)Flange end, (D)double nut, (C)Super S',
    flangeType: 'flanged',
    nutType: 'double',
    circulationCode: 'C',
    description: 'Castanha dupla flangeada Super S pré-carregada com cassete tangencial.'
  },
  {
    id: 'FST',
    code: 'FST',
    name: 'FST (Super T)',
    groupName: 'Super T',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 47 ~ 50',
    formulaMeaning: '(F)Flange end, (S)single nut, (T)Super T',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'T',
    description: 'Castanha simples flangeada Super T com retorno tangencial otimizado (circuitos T3 a T6).'
  },
  {
    id: 'FDT',
    code: 'FDT',
    name: 'FDT (Super T Dupla)',
    groupName: 'Super T',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 51 ~ 54',
    formulaMeaning: '(F)Flange end, (D)double nut, (T)Super T',
    flangeType: 'flanged',
    nutType: 'double',
    circulationCode: 'T',
    description: 'Castanha dupla flangeada Super T com alta rigidez e folga zero.'
  },
  {
    id: 'FSV',
    code: 'FSV',
    name: 'FSV (General Type)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 55 ~ 57',
    formulaMeaning: '(F)Flange end, (S)single nut, (V)tube above the nut diameter',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'V',
    description: 'Castanha simples flangeada com tubo de recirculação acima do diâmetro do corpo.'
  },
  {
    id: 'FSW',
    code: 'FSW',
    name: 'FSW (General Type)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 58 ~ 60',
    formulaMeaning: '(F)Flange end, (S)single nut, (W)tube within the nut diameter',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'W',
    description: 'Castanha simples flangeada com tubo de recirculação embutido dentro do diâmetro da castanha.'
  },
  {
    id: 'FDV',
    code: 'FDV',
    name: 'FDV (General Type)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 61 ~ 63',
    formulaMeaning: '(F)Flange end, (D)double nut, (V)tube above the nut diameter',
    flangeType: 'flanged',
    nutType: 'double',
    circulationCode: 'V',
    description: 'Castanha dupla flangeada com tubo acima do diâmetro da castanha.'
  },
  {
    id: 'FDW',
    code: 'FDW',
    name: 'FDW (General Type)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 64 ~ 66',
    formulaMeaning: '(F)Flange end, (D)double nut, (W)tube within the nut diameter',
    flangeType: 'flanged',
    nutType: 'double',
    circulationCode: 'W',
    description: 'Castanha dupla flangeada com tubo dentro do diâmetro da castanha.'
  },
  // --- PÁGINA 41: 6.1 GROUND BALLSCREW SERIES (CONT.) ---
  {
    id: 'FSI',
    code: 'FSI',
    name: 'FSI (Internal Cap)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 67 ~ 69',
    formulaMeaning: '(F)flange end, (S)single nut, (I)internal recirculation cap',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'I',
    description: 'Castanha simples flangeada com defletor de recirculação interna (T3, T4, T6).'
  },
  {
    id: 'RSI',
    code: 'RSI',
    name: 'RSI (Round Internal)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 70 ~ 71',
    formulaMeaning: '(R)round, (S)single nut, (I)internal recirculation cap',
    flangeType: 'round',
    nutType: 'single',
    circulationCode: 'I',
    description: 'Castanha cilíndrica sem flange simples com defletor interno e rasgo de chaveta.'
  },
  {
    id: 'FDI',
    code: 'FDI',
    name: 'FDI (Double Internal)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 72 ~ 73',
    formulaMeaning: '(F)flange end, (D)double nut, (I)internal recirculation cap',
    flangeType: 'flanged',
    nutType: 'double',
    circulationCode: 'I',
    description: 'Castanha dupla flangeada com defletores de recirculação interna.'
  },
  {
    id: 'RDI',
    code: 'RDI',
    name: 'RDI (Round Double Internal)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 74 ~ 75',
    formulaMeaning: '(R)round, (D)double nut, (I)internal recirculation cap',
    flangeType: 'round',
    nutType: 'double',
    circulationCode: 'I',
    description: 'Castanha cilíndrica sem flange dupla com defletores de recirculação interna.'
  },
  {
    id: 'PFDW-T1',
    code: 'PFDW-T1',
    name: 'PFDW - Type 1',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 76 ~ 77',
    formulaMeaning: '(PF)flange to flange, (D)double nut, (W)tube within the nut diameter',
    flangeType: 'flanged',
    nutType: 'double',
    circulationCode: 'W',
    description: 'Castanha dupla pré-carregada flange-a-flange com tubo embutido dentro do diâmetro.'
  },
  {
    id: 'PFDI',
    code: 'PFDI',
    name: 'PFDI (Flange to Flange)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 80 ~ 81',
    formulaMeaning: '(PF)flange to flange, (D)double nut, (I)internal recirculation cap',
    flangeType: 'flanged',
    nutType: 'double',
    circulationCode: 'I',
    description: 'Castanha dupla flange-a-flange com defletor de recirculação interna.'
  },
  {
    id: 'OFSW',
    code: 'OFSW',
    name: 'OFSW (Offset Preload)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 82 ~ 84',
    formulaMeaning: '(O)offset pitch preload, (F)flange end, (S)single nut, (W)tube within the nut diameter',
    flangeType: 'flanged',
    nutType: 'offset',
    circulationCode: 'W',
    description: 'Castanha simples com pré-carga por deslocamento de passo (Offset) e tubo dentro do diâmetro.'
  },
  {
    id: 'OFSI',
    code: 'OFSI',
    name: 'OFSI (Offset Internal)',
    groupName: 'General Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 85',
    formulaMeaning: '(O)offset pitch preload, (F)flange end, (S)single nut, (I)internal recirculation cap',
    flangeType: 'flanged',
    nutType: 'offset',
    circulationCode: 'I',
    description: 'Castanha simples com pré-carga por deslocamento de passo e defletor interno.'
  },
  {
    id: 'FSH',
    code: 'FSH',
    name: 'FSH (High Lead Endcap)',
    groupName: 'High Lead Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 86',
    formulaMeaning: 'Large lead, (F)flange mounted, (S)single nut, (H)end cap',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'H',
    description: 'Castanha simples flangeada de passo grande com retorno por tampas frontais (Endcap).'
  },
  {
    id: 'DFSV',
    code: 'DFSV',
    name: 'DFSV (Double Start)',
    groupName: 'High Lead Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 87',
    formulaMeaning: '(D)double start, (F)flange end, (S)single nut, (V)tube above the nut diameter',
    flangeType: 'flanged',
    nutType: 'double-start',
    circulationCode: 'V',
    description: 'Castanha simples de dupla entrada com tubo acima do diâmetro da castanha.'
  },
  {
    id: 'PFDW-T2',
    code: 'PFDW-T2',
    name: 'PFDW - Type 2',
    groupName: 'High Lead Type',
    manufacturingType: 'ground',
    catalogPages: 'Pág. 78 ~ 79',
    formulaMeaning: 'Large lead, (PF)flange end, compression preload, (D)double nut, (W)tube within nut diameter',
    flangeType: 'flanged',
    nutType: 'double',
    circulationCode: 'W',
    description: 'Castanha dupla de passo grande com pré-carga por compressão e tubo dentro do diâmetro.'
  },

  // --- PÁGINA 154: 7.3 GENERAL TYPE OF ROLLED BALLSCREWS (LAMINADOS) ---
  {
    id: 'ROLLED-FSZ',
    code: 'FSZ (Rolled)',
    name: 'FSZ Laminado',
    groupName: 'Rolled General',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 155',
    formulaMeaning: '(F)Flange end, (S)single nut, (Z)Super Z',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'Z',
    description: 'Castanha laminada flangeada simples Super Z (Ø6 a Ø20mm).'
  },
  {
    id: 'ROLLED-FSC',
    code: 'FSC (Rolled)',
    name: 'FSC Laminado',
    groupName: 'Rolled General',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 156',
    formulaMeaning: '(F)Flange end, (S)single nut, (C)Super S',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'C',
    description: 'Castanha laminada flangeada simples Super S com cassete tangencial (K3/K4).'
  },
  {
    id: 'ROLLED-FST',
    code: 'FST (Rolled)',
    name: 'FST Laminado',
    groupName: 'Rolled General',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 157',
    formulaMeaning: '(F)Flange end, (S)single nut, (T)Super T',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'T',
    description: 'Castanha laminada flangeada simples Super T (circuitos T3, T4, T5).'
  },
  {
    id: 'ROLLED-FSW',
    code: 'FSW (Rolled)',
    name: 'FSW Laminado',
    groupName: 'Rolled General',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 158',
    formulaMeaning: '(F)Flange end, (S)single nut, (W)tube within the nut diameter',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'W',
    description: 'Castanha laminada flangeada simples com tubo dentro do diâmetro.'
  },
  {
    id: 'RSV',
    code: 'RSV',
    name: 'RSV Laminado',
    groupName: 'Rolled General',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 159',
    formulaMeaning: '(R)Round, (S)single nut, (V)tube above the nut diameter',
    flangeType: 'round',
    nutType: 'single',
    circulationCode: 'V',
    description: 'Castanha laminada cilíndrica sem flange com tubo acima do diâmetro.'
  },
  {
    id: 'RSB',
    code: 'RSB',
    name: 'RSB Laminado',
    groupName: 'Rolled General',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 160',
    formulaMeaning: '(R)Round, (S)single nut, (B)bonded return tube',
    flangeType: 'round',
    nutType: 'single',
    circulationCode: 'B',
    description: 'Castanha laminada cilíndrica sem flange com tubo de retorno interligado (Bonded tube).'
  },
  {
    id: 'FSB',
    code: 'FSB',
    name: 'FSB Laminado',
    groupName: 'Rolled General',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 161',
    formulaMeaning: '(F)Flange end, (S)single nut, (B)bonded return tube',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'B',
    description: 'Castanha laminada flangeada com tubo de retorno interligado.'
  },
  {
    id: 'ROLLED-FSV',
    code: 'FSV (Rolled)',
    name: 'FSV Laminado',
    groupName: 'Rolled General',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 162',
    formulaMeaning: '(F)Flange end, (S)single nut, (V)tube above the nut diameter',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'V',
    description: 'Castanha laminada flangeada simples com tubo acima do diâmetro.'
  },
  {
    id: 'SSV',
    code: 'SSV',
    name: 'SSV Quadrada Laminada',
    groupName: 'Rolled General',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 163',
    formulaMeaning: '(S)Square, (S)single nut, (V)tube above the nut diameter',
    flangeType: 'square',
    nutType: 'single',
    circulationCode: 'V',
    description: 'Castanha laminada de corpo quadrado com roscas superiores de fixação direta.'
  },
  {
    id: 'ROLLED-FSH',
    code: 'DFSH / QFSH',
    name: 'FSH / DFSH / QFSH Laminado',
    groupName: 'Rolled High Lead & V-Thread',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 164 ~ 166',
    formulaMeaning: 'Large lead, (F)flange mounted, (S)single nut, (H)end cap',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'H',
    description: 'Castanhas laminadas de alto passo (dupla e quádrupla entrada) e padrão DIN 69051.'
  },
  {
    id: 'ROLLED-VTHREAD',
    code: 'RSI / RSB (V-thread)',
    name: 'RSI / RSB com Rosca V',
    groupName: 'Rolled High Lead & V-Thread',
    manufacturingType: 'rolled',
    catalogPages: 'Pág. 167 ~ 168',
    formulaMeaning: 'Round nut with external metric V-thread on collar end',
    flangeType: 'round',
    nutType: 'single',
    circulationCode: 'I',
    description: 'Castanhas cilíndricas laminadas com rosca externa métrica na ponta (M15×1 a M40×1.5).'
  },

  // --- PÁGINA 171: 8.1 HIWIN E2 PRECISION GROUND BALLSCREWS ---
  {
    id: 'E2-SERIES',
    code: 'Série E2',
    name: 'HIWIN E2 Self-Lubricant',
    groupName: 'E2 Self-Lubricant',
    manufacturingType: 'e2',
    catalogPages: 'Pág. 169 ~ 173',
    formulaMeaning: 'FSV / FSW / FDV / FDW / PFDW / OFSW + E2 Self-Lubricant Cartridge',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'W',
    description: 'Fusos retificados autolubrificantes com reservatório de óleo removível e feltro aplicador.'
  },

  // --- PÁGINAS 178 A 185: 8.4 HEAVY LOAD BALLSCREW HL / RD SERIES ---
  {
    id: 'FSV-HL',
    code: 'FSV (Heavy Load)',
    name: 'FSV Heavy Load (External Return)',
    groupName: 'Heavy Load HL / RD',
    manufacturingType: 'heavy_load',
    catalogPages: 'Pág. 181',
    formulaMeaning: 'External return type Heavy Load Ballscrew (FSV)',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'V',
    description: 'Fuso de carga pesada com retorno externo reforçado (Ø40 a Ø120mm, Carga axial admissível até 486.4 kN).'
  },
  {
    id: 'FSC-HL',
    code: 'FSC (Heavy Load)',
    name: 'FSC Heavy Load (Cassette Return)',
    groupName: 'Heavy Load HL / RD',
    manufacturingType: 'heavy_load',
    catalogPages: 'Pág. 182',
    formulaMeaning: 'Cassette return type Heavy Load Ballscrew (Super S Type - FSC)',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'C',
    description: 'Fuso de carga pesada com cassete Super S para alto avanço e velocidade DN 160.000 (Ø50 a Ø80mm).'
  },
  {
    id: 'FSP-HL',
    code: 'FSP (RD Series)',
    name: 'FSP Heavy Load (RD Series)',
    groupName: 'Heavy Load HL / RD',
    manufacturingType: 'heavy_load',
    catalogPages: 'Pág. 183 ~ 184',
    formulaMeaning: 'External type Heavy Load Ballscrew (FSP - RD Series, tube above nut body)',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'P',
    description: 'Série RD Heavy Load com retorno tangencial acima do corpo e espaçadores Q1 (circuitos X2, Y2, Z2).'
  },
  {
    id: 'FSS-HL',
    code: 'FSS (RD Series)',
    name: 'FSS Heavy Load (RD Series)',
    groupName: 'Heavy Load HL / RD',
    manufacturingType: 'heavy_load',
    catalogPages: 'Pág. 185',
    formulaMeaning: 'External type Heavy Load Ballscrew (FSS - RD Series, tube within nut body)',
    flangeType: 'flanged',
    nutType: 'single',
    circulationCode: 'S',
    description: 'Série RD Heavy Load com retorno tangencial dentro do diâmetro da castanha (Ø40 a Ø100mm).'
  }
];

/**
 * ============================================================================
 * 3. PÁGINA 178 — RESUMO EXECUTIVO E TÉCNICO DOS 3 MODELOS HEAVY LOAD (HL / RD)
 * ============================================================================
 */
export const PAGE_178_HEAVY_LOAD_SUMMARIES: HeavyLoadSeriesSummary[] = [
  {
    id: 'hl-external-return-fsv',
    code: 'FSV (External Return Type)',
    title: '1. External Return Type Heavy Load Ballscrew (FSV)',
    subtitle: 'Retorno por Tubos Externos Reforçados (Circuitos 2.5×3 e 3.5×3)',
    catalogPage: 'Resumo Pág. 178 • Tabela Pág. 181',
    targetTablePages: 'FSV-HL',
    nominalDiaRange: 'Ø40 ~ Ø125 mm',
    leadRange: '10 ~ 25 mm',
    dnValueMax: 'Max. 130,000',
    recirculationDesign: 'Tubos externos triplos (B3: 2.5×3 / C3: 3.5×3) com perfil de canal conformado para carga extrema.',
    loadMultiplier: 'Capacidade de carga 2 a 3 vezes superior à série convencional.',
    accuracyGrade: 'JIS Grade C7 / C5',
    highlights: [
      '22 modelos padronizados na Página 181 (de R40-10B3 até R120-25C3).',
      'Carga Dinâmica (C) até 115.850 kgf (1.135 kN) e Carga Estática (Co) até 496.160 kgf (4.862 kN).',
      'Coluna exclusiva de Carga Axial Admissível (Allowable axial load) de 42.2 kN até 486.4 kN.',
      'Flange circular robusta com 8 furos passantes (8-ØX THRU) e lubrificação 1/8 PT.'
    ],
    applications: [
      'Injetoras plásticas 100% elétricas (All-electric injection molding machines)',
      'Máquinas de fundição sob pressão (Die-cast machines)',
      'Prensas servo-acionadas e forjamento pesado (Forging machines)',
      'Atuadores eletromecânicos de alta força (Heavy duty actuators)'
    ]
  },
  {
    id: 'hl-rd-series-fsp-fss',
    code: 'RD Series (FSP / FSS)',
    title: '2. External Type Heavy Load Ballscrew (RD Series — FSP & FSS)',
    subtitle: 'Design de Retorno Tangencial com Espaçadores Q1 (Circuitos X2, Y2, Z2)',
    catalogPage: 'Resumo Pág. 178 • Tabelas Págs. 183, 184 e 185',
    targetTablePages: 'FSP-HL',
    nominalDiaRange: 'Ø36 ~ Ø125 mm',
    leadRange: '10 ~ 50 mm',
    dnValueMax: 'Max. 160,000 (compatível com espaçadores Q1)',
    recirculationDesign: 'Retorno tangencial RD Series com circuitos longos X2 (2.8×2), Y2 (3.8×2) e Z2 (4.8×2). FSP = tubo acima do corpo; FSS = tubo dentro do corpo.',
    loadMultiplier: '2 a 3 vezes maior vida útil sob carga axial severa e altas acelerações.',
    accuracyGrade: 'JIS Grade C7 / C5',
    highlights: [
      'Retorno tangencial que permite valor DN até 160.000 mesmo com esferas de grande diâmetro (até Ø19.05mm).',
      'Opção de espaçadores Q1 inseridos entre as esferas para eliminar impacto metal-metal e reduzir ruído.',
      'FSP (Págs. 183–184): 35 modelos de R36-16X2 até R125-25Z2.',
      'FSS (Pág. 185): 13 modelos compactos com recirculador dentro do diâmetro externo (R40-20X2 até R100-25Y2).'
    ],
    applications: [
      'Fechamento e injeção de alta velocidade em injetoras elétricas',
      'Equipamentos de fabricação de semicondutores de grande porte',
      'Prensas de estampagem rápida com alta aceleração e desaceleração'
    ]
  },
  {
    id: 'hl-cassette-super-s-fsc',
    code: 'Super S Type (FSC)',
    title: '3. Cassette Return Type Heavy Load Ballscrew (Super S Type — FSC)',
    subtitle: 'Retorno por Cassete Tangencial de Passo Longo (Circuito K4)',
    catalogPage: 'Resumo Pág. 178 • Tabela Pág. 182',
    targetTablePages: 'FSC-HL',
    nominalDiaRange: 'Ø50 ~ Ø80 mm',
    leadRange: '30 ~ 50 mm',
    dnValueMax: 'Max. 160,000',
    recirculationDesign: 'Cassete tangencial Super S de 4 circuitos (1×4 / K4) para passos longos de 30mm a 50mm.',
    loadMultiplier: 'Alta capacidade dinâmica combinada com velocidade linear extrema.',
    accuracyGrade: 'JIS Grade C7 / C5',
    highlights: [
      '5 modelos de alto avanço na Página 182: R50-30K4, R50-36K4, R63-30K4, R63-40K4 e R80-50K4.',
      'Diâmetro de esfera até Ø19.05 mm com carga dinâmica até 66.220 kgf (649.4 kN).',
      'Geometria compacta sem tubos externos salientes (D = 90 a 145 mm).'
    ],
    applications: [
      'Eixos de movimentação rápida e extração em injetoras pesadas',
      'Atuadores lineares de alta velocidade e grande curso sob carga'
    ]
  }
];

/**
 * ============================================================================
 * 4. PÁGINAS 88 A 151 — CONJUNTOS CASTANHA + FUSO (SPINDLE ASSEMBLIES & BALLSCREW DATA)
 * ============================================================================
 */
export const SPINDLE_ASSEMBLY_SHEETS: SpindleAssemblySheet[] = [
  // Pág. 88: R6-1.0T3-FSI (Exatamente como no print enviado pelo usuário)
  {
    id: 'R6-1.0T3-FSI',
    spindleModel: 'R6-1.0T3-FSI',
    category: 'miniature',
    categoryLabel: '6.3 Miniature Ground Ballscrew (Págs. 88–103)',
    catalogPage: 'Pág. 88',
    nutSeries: 'FSI',
    nominalDia: 6,
    lead: 1.0,
    recircCode: 'T3',
    direction: 'Right Hand',
    leadAngleDeg: '2.99°',
    pcd: '6.1',
    rd: '5.261',
    steelBallDia: 'Ø0.8',
    circuits: '1×3',
    dynamicLoadC_kgf: 66,
    staticLoadCo_kgf: 111,
    axialPlayMm: '0 / 0.005 MAX',
    dragTorqueKgfCm: '0.13 MAX / 0.03 MAX',
    spacerBallRatio: '-',
    nutDimensions: {
      D: 12,
      L: 15,
      F: 24,
      T: 3.5,
      BCD: 18,
      X: 3.4,
      H_flat: 16,
      flangeAngle: 30,
      journalDiaD1: 'Ø6.0 (-0.008)',
      threadEndM: 'M6×0.75P'
    },
    strokes: [
      { strokeMm: 40, hiwinCode: 'R6-1.0T3-FSI-65-105-0.008', L1: 65, L2: 75, L3: 105, accuracyGrade: 'C3' },
      { strokeMm: 70, hiwinCode: 'R6-1.0T3-FSI-95-135-0.008', L1: 95, L2: 105, L3: 135, accuracyGrade: 'C3' },
      { strokeMm: 100, hiwinCode: 'R6-1.0T3-FSI-125-165-0.008', L1: 125, L2: 135, L3: 165, accuracyGrade: 'C3' }
    ]
  },
  // Pág. 89: R8-1.5T3-FSI
  {
    id: 'R8-1.5T3-FSI',
    spindleModel: 'R8-1.5T3-FSI',
    category: 'miniature',
    categoryLabel: '6.3 Miniature Ground Ballscrew (Págs. 88–103)',
    catalogPage: 'Pág. 89',
    nutSeries: 'FSI',
    nominalDia: 8,
    lead: 1.5,
    recircCode: 'T3',
    direction: 'Right Hand',
    leadAngleDeg: '3.38°',
    pcd: '8.1',
    rd: '6.865',
    steelBallDia: 'Ø1.2',
    circuits: '1×3',
    dynamicLoadC_kgf: 148,
    staticLoadCo_kgf: 256,
    axialPlayMm: '0 / 0.005 MAX',
    dragTorqueKgfCm: '0.15 MAX / 0.05 MAX',
    spacerBallRatio: '-',
    nutDimensions: {
      D: 16,
      L: 16,
      F: 28,
      T: 4,
      BCD: 22,
      X: 3.4,
      H_flat: 19,
      flangeAngle: 30,
      journalDiaD1: 'Ø6.0 (-0.008)',
      threadEndM: 'M6×0.75P'
    },
    strokes: [
      { strokeMm: 40, hiwinCode: 'R8-1.5T3-FSI-70-110-0.008', L1: 70, L2: 80, L3: 110, accuracyGrade: 'C3' },
      { strokeMm: 70, hiwinCode: 'R8-1.5T3-FSI-100-140-0.008', L1: 100, L2: 110, L3: 140, accuracyGrade: 'C3' },
      { strokeMm: 100, hiwinCode: 'R8-1.5T3-FSI-130-170-0.008', L1: 130, L2: 140, L3: 170, accuracyGrade: 'C3' }
    ]
  },
  // Pág. 92: R10-2T3-FSI
  {
    id: 'R10-2T3-FSI',
    spindleModel: 'R10-2T3-FSI',
    category: 'miniature',
    categoryLabel: '6.3 Miniature Ground Ballscrew (Págs. 88–103)',
    catalogPage: 'Pág. 92',
    nutSeries: 'FSI',
    nominalDia: 10,
    lead: 2.0,
    recircCode: 'T3',
    direction: 'Right Hand',
    leadAngleDeg: '3.59°',
    pcd: '10.15',
    rd: '8.652',
    steelBallDia: 'Ø1.5',
    circuits: '1×3',
    dynamicLoadC_kgf: 220,
    staticLoadCo_kgf: 413,
    dynamicLoadC_Spacer_kgf: 140,
    staticLoadCo_Spacer_kgf: 206,
    axialPlayMm: '0 / 0.005 MAX',
    dragTorqueKgfCm: '0.25 MAX / 0.08 MAX',
    spacerBallRatio: '1 : 1',
    nutDimensions: {
      D: 18,
      L: 20,
      F: 32,
      T: 4,
      BCD: 25,
      X: 4.5,
      H_flat: 22,
      flangeAngle: 30,
      journalDiaD1: 'Ø8.0 (-0.009)',
      threadEndM: 'M8×1.0P'
    },
    strokes: [
      { strokeMm: 50, hiwinCode: 'R10-2T3-FSI-95-150-0.008', L1: 95, L2: 110, L3: 150, accuracyGrade: 'C3' },
      { strokeMm: 100, hiwinCode: 'R10-2T3-FSI-145-200-0.008', L1: 145, L2: 160, L3: 200, accuracyGrade: 'C3' },
      { strokeMm: 150, hiwinCode: 'R10-2T3-FSI-195-250-0.008', L1: 195, L2: 210, L3: 250, accuracyGrade: 'C3' }
    ]
  },
  // Pág. 99: R12-5B1-FSW
  {
    id: 'R12-5B1-FSW',
    spindleModel: 'R12-5B1-FSW',
    category: 'miniature',
    categoryLabel: '6.3 Miniature Ground Ballscrew (Págs. 88–103)',
    catalogPage: 'Pág. 99',
    nutSeries: 'FSW',
    nominalDia: 12,
    lead: 5.0,
    recircCode: 'B1',
    direction: 'Right Hand',
    leadAngleDeg: '7.40°',
    pcd: '12.25',
    rd: '9.792',
    steelBallDia: 'Ø2.381',
    circuits: '2.5×1',
    dynamicLoadC_kgf: 440,
    staticLoadCo_kgf: 740,
    dynamicLoadC_Spacer_kgf: 280,
    staticLoadCo_Spacer_kgf: 370,
    axialPlayMm: '0 / 0.005 MAX',
    dragTorqueKgfCm: '0.35 MAX / 0.10 MAX',
    spacerBallRatio: '1 : 1',
    nutDimensions: {
      D: 24,
      L: 32,
      F: 40,
      T: 8,
      BCD: 31,
      X: 4.5,
      H_flat: 28,
      flangeAngle: 30,
      journalDiaD1: 'Ø10.0 (-0.009)',
      threadEndM: 'M10×1.0P'
    },
    strokes: [
      { strokeMm: 100, hiwinCode: 'R12-5B1-FSW-165-230-0.008', L1: 165, L2: 180, L3: 230, accuracyGrade: 'C3' },
      { strokeMm: 200, hiwinCode: 'R12-5B1-FSW-265-330-0.008', L1: 265, L2: 280, L3: 330, accuracyGrade: 'C3' },
      { strokeMm: 300, hiwinCode: 'R12-5B1-FSW-365-430-0.012', L1: 365, L2: 380, L3: 430, accuracyGrade: 'C3' }
    ]
  },
  // Pág. 104: R15-10B1-FSW
  {
    id: 'R15-10B1-FSW',
    spindleModel: 'R15-10B1-FSW',
    category: 'end_machining',
    categoryLabel: '6.4 End Machining Ground Ballscrew (Págs. 104–142)',
    catalogPage: 'Pág. 104',
    nutSeries: 'FSW',
    nominalDia: 15,
    lead: 10.0,
    recircCode: 'B1',
    direction: 'Right Hand',
    leadAngleDeg: '11.53°',
    pcd: '15.6',
    rd: '12.324',
    steelBallDia: 'Ø3.175',
    circuits: '2.5×1',
    dynamicLoadC_kgf: 720,
    staticLoadCo_kgf: 1250,
    dynamicLoadC_Spacer_kgf: 460,
    staticLoadCo_Spacer_kgf: 625,
    axialPlayMm: '0',
    dragTorqueKgfCm: '0.2 ~ 0.6',
    spacerBallRatio: '1 : 1',
    nutDimensions: {
      D: 30,
      L: 45,
      F: 50,
      T: 10,
      BCD: 39,
      X: 5.5,
      H_flat: 36,
      flangeAngle: 30,
      journalDiaD1: 'Ø12.0 (-0.008)',
      threadEndM: 'M12×1.0P'
    },
    strokes: [
      { strokeMm: 200, hiwinCode: 'R15-10B1-FSW-290-375-0.008', L1: 290, L2: 310, L3: 375, accuracyGrade: 'C3' },
      { strokeMm: 400, hiwinCode: 'R15-10B1-FSW-490-575-0.012', L1: 490, L2: 510, L3: 575, accuracyGrade: 'C3' },
      { strokeMm: 600, hiwinCode: 'R15-10B1-FSW-690-775-0.015', L1: 690, L2: 710, L3: 775, accuracyGrade: 'C5' }
    ]
  },
  // Pág. 105: R16-5B1-FSW
  {
    id: 'R16-5B1-FSW',
    spindleModel: 'R16-5B1-FSW',
    category: 'end_machining',
    categoryLabel: '6.4 End Machining Ground Ballscrew (Págs. 104–142)',
    catalogPage: 'Pág. 105',
    nutSeries: 'FSW',
    nominalDia: 16,
    lead: 5.0,
    recircCode: 'B1',
    direction: 'Right Hand',
    leadAngleDeg: '5.48°',
    pcd: '16.6',
    rd: '13.324',
    steelBallDia: 'Ø3.175',
    circuits: '2.5×1',
    dynamicLoadC_kgf: 763,
    staticLoadCo_kgf: 1400,
    dynamicLoadC_Spacer_kgf: 486,
    staticLoadCo_Spacer_kgf: 700,
    axialPlayMm: '0',
    dragTorqueKgfCm: '0.2 ~ 0.8',
    spacerBallRatio: '1 : 1',
    nutDimensions: {
      D: 30,
      L: 42,
      F: 49,
      T: 10,
      BCD: 39,
      X: 5.5,
      H_flat: 34,
      flangeAngle: 30,
      journalDiaD1: 'Ø12.0 (-0.008)',
      threadEndM: 'M12×1.0P'
    },
    strokes: [
      { strokeMm: 200, hiwinCode: 'R16-5B1-FSW-290-375-0.008', L1: 290, L2: 310, L3: 375, accuracyGrade: 'C3' },
      { strokeMm: 400, hiwinCode: 'R16-5B1-FSW-490-575-0.012', L1: 490, L2: 510, L3: 575, accuracyGrade: 'C3' }
    ]
  },
  // Pág. 107: R20-5B2-FSW
  {
    id: 'R20-5B2-FSW',
    spindleModel: 'R20-5B2-FSW',
    category: 'end_machining',
    categoryLabel: '6.4 End Machining Ground Ballscrew (Págs. 104–142)',
    catalogPage: 'Pág. 107',
    nutSeries: 'FSW',
    nominalDia: 20,
    lead: 5.0,
    recircCode: 'B2',
    direction: 'Right Hand',
    leadAngleDeg: '4.42°',
    pcd: '20.6',
    rd: '17.324',
    steelBallDia: 'Ø3.175',
    circuits: '2.5×2',
    dynamicLoadC_kgf: 1520,
    staticLoadCo_kgf: 3466,
    dynamicLoadC_Spacer_kgf: 966,
    staticLoadCo_Spacer_kgf: 1733,
    axialPlayMm: '0',
    dragTorqueKgfCm: '0.3 ~ 1.2',
    spacerBallRatio: '1 : 1',
    nutDimensions: {
      D: 34,
      L: 55,
      F: 57,
      T: 11,
      BCD: 45,
      X: 5.5,
      H_flat: 40,
      flangeAngle: 30,
      journalDiaD1: 'Ø15.0 (-0.008)',
      threadEndM: 'M15×1.0P'
    },
    strokes: [
      { strokeMm: 300, hiwinCode: 'R20-5B2-FSW-400-510-0.012', L1: 400, L2: 425, L3: 510, accuracyGrade: 'C3' },
      { strokeMm: 500, hiwinCode: 'R20-5B2-FSW-600-710-0.015', L1: 600, L2: 625, L3: 710, accuracyGrade: 'C3' },
      { strokeMm: 800, hiwinCode: 'R20-5B2-FSW-900-1010-0.018', L1: 900, L2: 925, L3: 1010, accuracyGrade: 'C5' }
    ]
  },
  // Pág. 114: R25-10B2-FSW
  {
    id: 'R25-10B2-FSW',
    spindleModel: 'R25-10B2-FSW',
    category: 'end_machining',
    categoryLabel: '6.4 End Machining Ground Ballscrew (Págs. 104–142)',
    catalogPage: 'Pág. 114',
    nutSeries: 'FSW',
    nominalDia: 25,
    lead: 10.0,
    recircCode: 'B2',
    direction: 'Right Hand',
    leadAngleDeg: '7.00°',
    pcd: '26.0',
    rd: '21.132',
    steelBallDia: 'Ø4.763',
    circuits: '2.5×2',
    dynamicLoadC_kgf: 2890,
    staticLoadCo_kgf: 6550,
    dynamicLoadC_Spacer_kgf: 1840,
    staticLoadCo_Spacer_kgf: 3275,
    axialPlayMm: '0',
    dragTorqueKgfCm: '0.5 ~ 1.8',
    spacerBallRatio: '1 : 1',
    nutDimensions: {
      D: 43,
      L: 84,
      F: 67,
      T: 12,
      BCD: 55,
      X: 6.6,
      H_flat: 50,
      flangeAngle: 30,
      journalDiaD1: 'Ø20.0 (-0.009)',
      threadEndM: 'M20×1.0P'
    },
    strokes: [
      { strokeMm: 400, hiwinCode: 'R25-10B2-FSW-530-660-0.012', L1: 530, L2: 560, L3: 660, accuracyGrade: 'C3' },
      { strokeMm: 800, hiwinCode: 'R25-10B2-FSW-930-1060-0.018', L1: 930, L2: 960, L3: 1060, accuracyGrade: 'C3' }
    ]
  },
  // Pág. 123: R32-10B2-FDW
  {
    id: 'R32-10B2-FDW',
    spindleModel: 'R32-10B2-FDW',
    category: 'end_machining',
    categoryLabel: '6.4 End Machining Ground Ballscrew (Págs. 104–142)',
    catalogPage: 'Pág. 123',
    nutSeries: 'FDW',
    nominalDia: 32,
    lead: 10.0,
    recircCode: 'B2',
    direction: 'Right Hand',
    leadAngleDeg: '5.45°',
    pcd: '33.4',
    rd: '26.91',
    steelBallDia: 'Ø6.350',
    circuits: '2.5×2',
    dynamicLoadC_kgf: 4810,
    staticLoadCo_kgf: 11199,
    dynamicLoadC_Spacer_kgf: 3060,
    staticLoadCo_Spacer_kgf: 5600,
    axialPlayMm: '0 (Preloaded)',
    dragTorqueKgfCm: '1.5 ~ 4.2',
    spacerBallRatio: '1 : 1',
    nutDimensions: {
      D: 54,
      L: 145,
      F: 88,
      T: 16,
      BCD: 70,
      X: 9,
      H_flat: 62,
      flangeAngle: 30,
      journalDiaD1: 'Ø25.0 (-0.009)',
      threadEndM: 'M25×1.5P'
    },
    strokes: [
      { strokeMm: 500, hiwinCode: 'R32-10B2-FDW-700-860-0.012', L1: 700, L2: 730, L3: 860, accuracyGrade: 'C3' },
      { strokeMm: 1000, hiwinCode: 'R32-10B2-FDW-1200-1360-0.018', L1: 1200, L2: 1230, L3: 1360, accuracyGrade: 'C3' },
      { strokeMm: 1500, hiwinCode: 'R32-10B2-FDW-1700-1860-0.025', L1: 1700, L2: 1730, L3: 1860, accuracyGrade: 'C5' }
    ]
  },
  // Pág. 125: R40-10B2-FDW
  {
    id: 'R40-10B2-FDW',
    spindleModel: 'R40-10B2-FDW',
    category: 'end_machining',
    categoryLabel: '6.4 End Machining Ground Ballscrew (Págs. 104–142)',
    catalogPage: 'Pág. 125',
    nutSeries: 'FDW',
    nominalDia: 40,
    lead: 10.0,
    recircCode: 'B2',
    direction: 'Right Hand',
    leadAngleDeg: '4.40°',
    pcd: '41.4',
    rd: '34.91',
    steelBallDia: 'Ø6.350',
    circuits: '2.5×2',
    dynamicLoadC_kgf: 5510,
    staticLoadCo_kgf: 14900,
    dynamicLoadC_Spacer_kgf: 3500,
    staticLoadCo_Spacer_kgf: 7450,
    axialPlayMm: '0 (Preloaded)',
    dragTorqueKgfCm: '2.5 ~ 6.5',
    spacerBallRatio: '1 : 1',
    nutDimensions: {
      D: 63,
      L: 163,
      F: 104,
      T: 18,
      BCD: 84,
      X: 11,
      H_flat: 72,
      flangeAngle: 30,
      journalDiaD1: 'Ø30.0 (-0.009)',
      threadEndM: 'M30×1.5P'
    },
    strokes: [
      { strokeMm: 800, hiwinCode: 'R40-10B2-FDW-1020-1210-0.015', L1: 1020, L2: 1060, L3: 1210, accuracyGrade: 'C3' },
      { strokeMm: 1400, hiwinCode: 'R40-10B2-FDW-1620-1810-0.022', L1: 1620, L2: 1660, L3: 1810, accuracyGrade: 'C3' },
      { strokeMm: 2000, hiwinCode: 'R40-10B2-FDW-2220-2410-0.030', L1: 2220, L2: 2260, L3: 2410, accuracyGrade: 'C5' }
    ]
  },
  // Pág. 143: R16-16S2-DFSH (High Lead)
  {
    id: 'R16-16S2-DFSH',
    spindleModel: 'R16-16S2-DFSH',
    category: 'high_lead',
    categoryLabel: '6.5 High Lead Ground Ballscrew (Págs. 143–148)',
    catalogPage: 'Pág. 143',
    nutSeries: 'FSH',
    nominalDia: 16,
    lead: 16.0,
    recircCode: 'S2',
    direction: 'Right Hand',
    leadAngleDeg: '17.07°',
    pcd: '16.6',
    rd: '13.324',
    steelBallDia: 'Ø3.175',
    circuits: '1.8×2',
    dynamicLoadC_kgf: 980,
    staticLoadCo_kgf: 1960,
    axialPlayMm: '0 / 0.005 MAX',
    dragTorqueKgfCm: '0.3 ~ 1.0',
    spacerBallRatio: '1 : 1',
    nutDimensions: {
      D: 32,
      L: 48,
      F: 53,
      T: 10,
      BCD: 42,
      X: 4.5,
      H_flat: 38,
      flangeAngle: 30,
      journalDiaD1: 'Ø12.0 (-0.008)',
      threadEndM: 'M12×1.0P'
    },
    strokes: [
      { strokeMm: 300, hiwinCode: '2R16-16S2-DFSH-390-475-0.018', L1: 390, L2: 410, L3: 475, accuracyGrade: 'C5' },
      { strokeMm: 600, hiwinCode: '2R16-16S2-DFSH-690-775-0.018', L1: 690, L2: 710, L3: 775, accuracyGrade: 'C5' }
    ]
  },
  // Pág. 149: R16-32V2-DFSH (Ultra High Lead)
  {
    id: 'R16-32V2-DFSH',
    spindleModel: 'R16-32V2-DFSH',
    category: 'ultra_high_lead',
    categoryLabel: '6.6 Ultra High Lead Ground Ballscrew (Págs. 149–151)',
    catalogPage: 'Pág. 149',
    nutSeries: 'FSH',
    nominalDia: 16,
    lead: 32.0,
    recircCode: 'V2',
    direction: 'Right Hand',
    leadAngleDeg: '31.54°',
    pcd: '16.6',
    rd: '13.324',
    steelBallDia: 'Ø3.175',
    circuits: '0.8×2',
    dynamicLoadC_kgf: 480,
    staticLoadCo_kgf: 890,
    axialPlayMm: '0 / 0.005 MAX',
    dragTorqueKgfCm: '0.2 ~ 0.8',
    spacerBallRatio: '-',
    nutDimensions: {
      D: 32,
      L: 44,
      F: 53,
      T: 10,
      BCD: 42,
      X: 4.5,
      H_flat: 38,
      flangeAngle: 30,
      journalDiaD1: 'Ø12.0 (-0.008)',
      threadEndM: 'M12×1.0P'
    },
    strokes: [
      { strokeMm: 400, hiwinCode: '2R16-32V2-DFSH-490-575-0.018', L1: 490, L2: 510, L3: 575, accuracyGrade: 'C5' },
      { strokeMm: 800, hiwinCode: '2R16-32V2-DFSH-890-975-0.025', L1: 890, L2: 910, L3: 975, accuracyGrade: 'C5' }
    ]
  }
];

/**
 * ============================================================================
 * 5. BANCO DE DADOS COMPLETO EXTRAÍDO DO CATÁLOGO (PÁGINAS 42 A 185)
 * ============================================================================
 */
export const COMPLETE_HIWIN_NUT_DATABASE: Record<string, BallScrewNut[]> = {
  // PÁGINA 42 — FSZ (Super Z Precision Ground)
  FSZ: [
    { Modelo: '6-1A1', Nominal: '6', Passo: '1', Dia_Esfera: '0.8', PCD: '6.1', RD: '5.261', Circuitos: '1.5x1', RecircCode: 'A1', Rigidez_K: '5', Carga_Din_C: '38', Carga_Est_Co: '55', D: '14', L: '23', L1: '18', L8: '18', L9: '20', F: '27', T: '5', BCD_E: '20', X: '3.4', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '8-1A1', Nominal: '8', Passo: '1', Dia_Esfera: '0.8', PCD: '8.1', RD: '7.261', Circuitos: '1.5x1', RecircCode: 'A1', Rigidez_K: '7', Carga_Din_C: '43', Carga_Est_Co: '74', D: '16', L: '23', L1: '18', L8: '19', L9: '21', F: '29', T: '5', BCD_E: '22', X: '3.4', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '8-2B1', Nominal: '8', Passo: '2', Dia_Esfera: '1.2', PCD: '8.2', RD: '6.938', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '10', Carga_Din_C: '125', Carga_Est_Co: '210', D: '16', L: '26', L1: '20', L8: '19', L9: '21', F: '29', T: '6', BCD_E: '22', X: '3.4', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '10-2B1', Nominal: '10', Passo: '2', Dia_Esfera: '1.5', PCD: '10.2', RD: '8.638', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '13', Carga_Din_C: '185', Carga_Est_Co: '340', D: '20', L: '28', L1: '22', L8: '24', L9: '26', F: '35', T: '6', BCD_E: '27', X: '4.5', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '10-4B1', Nominal: '10', Passo: '4', Dia_Esfera: '2.0', PCD: '10.3', RD: '8.214', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '14', Carga_Din_C: '295', Carga_Est_Co: '510', D: '23', L: '34', L1: '28', L8: '27', L9: '29', F: '38', T: '6', BCD_E: '30', X: '4.5', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '12-4B1', Nominal: '12', Passo: '4', Dia_Esfera: '2.381', PCD: '12.25', RD: '9.792', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '16', Carga_Din_C: '435', Carga_Est_Co: '735', D: '24', L: '34', L1: '26', L8: '28', L9: '30', F: '40', T: '8', BCD_E: '32', X: '4.5', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '12-4C1', Nominal: '12', Passo: '4', Dia_Esfera: '2.381', PCD: '12.25', RD: '9.792', Circuitos: '3.5x1', RecircCode: 'C1', Rigidez_K: '22', Carga_Din_C: '580', Carga_Est_Co: '1030', D: '24', L: '38', L1: '30', L8: '28', L9: '30', F: '40', T: '8', BCD_E: '32', X: '4.5', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '12-5B1', Nominal: '12', Passo: '5', Dia_Esfera: '2.381', PCD: '12.25', RD: '9.792', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '16', Carga_Din_C: '440', Carga_Est_Co: '740', D: '24', L: '36', L1: '28', L8: '28', L9: '30', F: '40', T: '8', BCD_E: '32', X: '4.5', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '14-4B1', Nominal: '14', Passo: '4', Dia_Esfera: '2.381', PCD: '14.25', RD: '11.792', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '18', Carga_Din_C: '470', Carga_Est_Co: '870', D: '26', L: '36', L1: '28', L8: '31', L9: '34', F: '45', T: '8', BCD_E: '35', X: '4.5', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '16-5B1', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '21', Carga_Din_C: '763', Carga_Est_Co: '1400', D: '28', L: '40', L1: '30', L8: '35', L9: '38', F: '48', T: '10', BCD_E: '38', X: '5.5', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 },
    { Modelo: '20-5B1', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '25', Carga_Din_C: '837', Carga_Est_Co: '1733', D: '36', L: '42', L1: '32', L8: '42', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Series: 'FSZ', ManufacturingType: 'ground', CatalogPage: 'Pág. 42', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 43–44 — FSC (Super S Precision Ground)
  FSC: [
    { Modelo: '12-10K2', Nominal: '12', Passo: '10', Dia_Esfera: '2.381', PCD: '12.25', RD: '9.792', Circuitos: '1x2', RecircCode: 'K2', Rigidez_K: '15', Carga_Din_C: '380', Carga_Est_Co: '620', D: '24', L: '38', L1: '30', L9: '32', F: '42', T: '8', BCD_E: '32', X: '4.5', Y: '8', Z: '4.5', Q: 'M6×1P', Series: 'FSC', ManufacturingType: 'ground', CatalogPage: 'Pág. 43', FlangeAngleDeg: 30 },
    { Modelo: '15-10K3', Nominal: '15', Passo: '10', Dia_Esfera: '3.175', PCD: '15.6', RD: '12.324', Circuitos: '1x3', RecircCode: 'K3', Rigidez_K: '24', Carga_Din_C: '840', Carga_Est_Co: '1480', D: '34', L: '45', L1: '35', L9: '40', F: '57', T: '10', BCD_E: '45', X: '5.5', Y: '9.5', Z: '5.5', Q: 'M6×1P', Series: 'FSC', ManufacturingType: 'ground', CatalogPage: 'Pág. 43', FlangeAngleDeg: 30 },
    { Modelo: '16-5K4', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '32', Carga_Din_C: '1180', Carga_Est_Co: '2240', D: '28', L: '46', L1: '36', L9: '40', F: '48', T: '10', BCD_E: '38', X: '5.5', Y: '9.5', Z: '5.5', Q: 'M6×1P', Series: 'FSC', ManufacturingType: 'ground', CatalogPage: 'Pág. 43', FlangeAngleDeg: 30 },
    { Modelo: '20-5K4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '38', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '47', L1: '37', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Y: '11', Z: '6.5', Q: 'M6×1P', Series: 'FSC', ManufacturingType: 'ground', CatalogPage: 'Pág. 43', FlangeAngleDeg: 30 },
    { Modelo: '25-5K4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '46', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '48', L1: '38', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Y: '11', Z: '6.5', Q: 'M6×1P', Series: 'FSC', ManufacturingType: 'ground', CatalogPage: 'Pág. 43', FlangeAngleDeg: 30 },
    { Modelo: '25-10K4', Nominal: '25', Passo: '10', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '45', Carga_Din_C: '2480', Carga_Est_Co: '5320', D: '40', L: '64', L1: '52', L9: '48', F: '62', T: '12', BCD_E: '51', X: '6.6', Y: '11', Z: '6.5', Q: 'M6×1P', Series: 'FSC', ManufacturingType: 'ground', CatalogPage: 'Pág. 43', FlangeAngleDeg: 30 },
    { Modelo: '32-10K5', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '1x5', RecircCode: 'K5', Rigidez_K: '68', Carga_Din_C: '4850', Carga_Est_Co: '11250', D: '50', L: '88', L1: '74', L9: '62', F: '80', T: '14', BCD_E: '65', X: '9', Y: '14', Z: '8.5', Q: '1/8 PT', Series: 'FSC', ManufacturingType: 'ground', CatalogPage: 'Pág. 44', FlangeAngleDeg: 30 },
    { Modelo: '40-10K5', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '1x5', RecircCode: 'K5', Rigidez_K: '82', Carga_Din_C: '5480', Carga_Est_Co: '14300', D: '63', L: '88', L1: '74', L9: '70', F: '93', T: '14', BCD_E: '78', X: '9', Y: '14', Z: '8.5', Q: '1/8 PT', Series: 'FSC', ManufacturingType: 'ground', CatalogPage: 'Pág. 44', FlangeAngleDeg: 30 },
    { Modelo: '50-10K5', Nominal: '50', Passo: '10', Dia_Esfera: '6.350', PCD: '51.4', RD: '44.91', Circuitos: '1x5', RecircCode: 'K5', Rigidez_K: '98', Carga_Din_C: '6120', Carga_Est_Co: '18200', D: '75', L: '90', L1: '74', L9: '85', F: '110', T: '16', BCD_E: '93', X: '11', Y: '17.5', Z: '11', Q: '1/8 PT', Series: 'FSC', ManufacturingType: 'ground', CatalogPage: 'Pág. 44', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 45–46 — FDC (Super S Double Nut)
  FDC: [
    { Modelo: '16-5K4', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '60', Carga_Din_C: '1180', Carga_Est_Co: '2240', D: '28', L: '85', L1: '75', L9: '40', F: '48', T: '10', BCD_E: '38', X: '5.5', Y: '9.5', Z: '5.5', Q: 'M6×1P', Series: 'FDC', ManufacturingType: 'ground', CatalogPage: 'Pág. 45', FlangeAngleDeg: 30 },
    { Modelo: '20-5K4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '72', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '87', L1: '77', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Y: '11', Z: '6.5', Q: 'M6×1P', Series: 'FDC', ManufacturingType: 'ground', CatalogPage: 'Pág. 45', FlangeAngleDeg: 30 },
    { Modelo: '25-5K4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '88', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '90', L1: '80', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Y: '11', Z: '6.5', Q: 'M6×1P', Series: 'FDC', ManufacturingType: 'ground', CatalogPage: 'Pág. 45', FlangeAngleDeg: 30 },
    { Modelo: '32-10K5', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '1x5', RecircCode: 'K5', Rigidez_K: '128', Carga_Din_C: '4850', Carga_Est_Co: '11250', D: '50', L: '165', L1: '151', L9: '62', F: '80', T: '14', BCD_E: '65', X: '9', Y: '14', Z: '8.5', Q: '1/8 PT', Series: 'FDC', ManufacturingType: 'ground', CatalogPage: 'Pág. 46', FlangeAngleDeg: 30 },
    { Modelo: '40-10K5', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '1x5', RecircCode: 'K5', Rigidez_K: '152', Carga_Din_C: '5480', Carga_Est_Co: '14300', D: '63', L: '165', L1: '151', L9: '70', F: '93', T: '14', BCD_E: '78', X: '9', Y: '14', Z: '8.5', Q: '1/8 PT', Series: 'FDC', ManufacturingType: 'ground', CatalogPage: 'Pág. 46', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 47–50 — FST (Super T Single Nut)
  FST: [
    { Modelo: '16-5T3', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x3', RecircCode: 'T3', Rigidez_K: '24', Carga_Din_C: '910', Carga_Est_Co: '1680', D: '28', L: '40', L1: '30', L9: '40', F: '48', T: '10', BCD_E: '38', X: '5.5', Y: '9.5', Z: '5.5', Q: 'M6×1P', Series: 'FST', ManufacturingType: 'ground', CatalogPage: 'Pág. 47', FlangeAngleDeg: 30 },
    { Modelo: '20-5T4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '38', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '47', L1: '37', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Y: '11', Z: '6.5', Q: 'M6×1P', Series: 'FST', ManufacturingType: 'ground', CatalogPage: 'Pág. 47', FlangeAngleDeg: 30 },
    { Modelo: '25-5T4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '46', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '47', L1: '37', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Y: '11', Z: '6.5', Q: 'M6×1P', Series: 'FST', ManufacturingType: 'ground', CatalogPage: 'Pág. 48', FlangeAngleDeg: 30 },
    { Modelo: '32-10T4', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '55', Carga_Din_C: '3980', Carga_Est_Co: '9000', D: '50', L: '77', L1: '63', L9: '62', F: '80', T: '14', BCD_E: '65', X: '9', Y: '14', Z: '8.5', Q: '1/8 PT', Series: 'FST', ManufacturingType: 'ground', CatalogPage: 'Pág. 48', FlangeAngleDeg: 30 },
    { Modelo: '40-10T4', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '66', Carga_Din_C: '4490', Carga_Est_Co: '11440', D: '63', L: '77', L1: '63', L9: '70', F: '93', T: '14', BCD_E: '78', X: '9', Y: '14', Z: '8.5', Q: '1/8 PT', Series: 'FST', ManufacturingType: 'ground', CatalogPage: 'Pág. 49', FlangeAngleDeg: 30 },
    { Modelo: '50-10T6', Nominal: '50', Passo: '10', Dia_Esfera: '6.350', PCD: '51.4', RD: '44.91', Circuitos: '1x6', RecircCode: 'T6', Rigidez_K: '115', Carga_Din_C: '7180', Carga_Est_Co: '21840', D: '75', L: '100', L1: '84', L9: '85', F: '110', T: '16', BCD_E: '93', X: '11', Y: '17.5', Z: '11', Q: '1/8 PT', Series: 'FST', ManufacturingType: 'ground', CatalogPage: 'Pág. 50', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 51–54 — FDT (Super T Double Nut)
  FDT: [
    { Modelo: '20-5T4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '74', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '87', L1: '77', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Y: '11', Z: '6.5', Q: 'M6×1P', Series: 'FDT', ManufacturingType: 'ground', CatalogPage: 'Pág. 51', FlangeAngleDeg: 30 },
    { Modelo: '25-5T4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '88', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '87', L1: '77', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Y: '11', Z: '6.5', Q: 'M6×1P', Series: 'FDT', ManufacturingType: 'ground', CatalogPage: 'Pág. 52', FlangeAngleDeg: 30 },
    { Modelo: '32-10T4', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '106', Carga_Din_C: '3980', Carga_Est_Co: '9000', D: '50', L: '145', L1: '131', L9: '62', F: '80', T: '14', BCD_E: '65', X: '9', Y: '14', Z: '8.5', Q: '1/8 PT', Series: 'FDT', ManufacturingType: 'ground', CatalogPage: 'Pág. 53', FlangeAngleDeg: 30 },
    { Modelo: '40-10T4', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '128', Carga_Din_C: '4490', Carga_Est_Co: '11440', D: '63', L: '145', L1: '131', L9: '70', F: '93', T: '14', BCD_E: '78', X: '9', Y: '14', Z: '8.5', Q: '1/8 PT', Series: 'FDT', ManufacturingType: 'ground', CatalogPage: 'Pág. 54', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 55–57 — FSV (Precision Ground)
  FSV: [
    { Modelo: '16-5B1', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '16', Carga_Din_C: '763', Carga_Est_Co: '1400', D: '31', L: '45', L1: '33', L9: '40', F: '54', T: '12', BCD_E: '41', W: '27', H: '22', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 55', FlangeAngleDeg: 30 },
    { Modelo: '16-5B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '33', Carga_Din_C: '1385', Carga_Est_Co: '2799', D: '31', L: '60', L1: '48', L9: '40', F: '54', T: '12', BCD_E: '41', W: '27', H: '22', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 55', FlangeAngleDeg: 30 },
    { Modelo: '20-5B1', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '19', Carga_Din_C: '837', Carga_Est_Co: '1733', D: '35', L: '45', L1: '33', L9: '44', F: '58', T: '12', BCD_E: '46', W: '27', H: '25', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 55', FlangeAngleDeg: 30 },
    { Modelo: '20-5B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '39', Carga_Din_C: '1520', Carga_Est_Co: '3466', D: '35', L: '60', L1: '48', L9: '44', F: '58', T: '12', BCD_E: '46', W: '27', H: '25', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 55', FlangeAngleDeg: 30 },
    { Modelo: '25-5B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '46', Carga_Din_C: '1710', Carga_Est_Co: '4439', D: '40', L: '60', L1: '48', L9: '48', F: '64', T: '12', BCD_E: '52', W: '31', H: '27', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 55', FlangeAngleDeg: 30 },
    { Modelo: '25-6B2', Nominal: '25', Passo: '6', Dia_Esfera: '3.969', PCD: '25.8', RD: '21.744', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '48', Carga_Din_C: '2308', Carga_Est_Co: '5523', D: '42', L: '68', L1: '56', L9: '52', F: '68', T: '12', BCD_E: '55', W: '32', H: '28', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 55', FlangeAngleDeg: 30 },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '60', Carga_Din_C: '4810', Carga_Est_Co: '11199', D: '57', L: '98', L1: '82', L9: '68', F: '91', T: '16', BCD_E: '73', W: '44', H: '37', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 56', FlangeAngleDeg: 30 },
    { Modelo: '40-10C1', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '3.5x1', RecircCode: 'C1', Rigidez_K: '51', Carga_Din_C: '3932', Carga_Est_Co: '9841', D: '65', L: '82', L1: '64', L9: '78', F: '106', T: '18', BCD_E: '85', W: '52', H: '42', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 56', FlangeAngleDeg: 30 },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '82', Carga_Din_C: '5980', Carga_Est_Co: '14900', D: '65', L: '104', L1: '86', L9: '78', F: '106', T: '18', BCD_E: '85', W: '52', H: '42', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 56', FlangeAngleDeg: 30 },
    { Modelo: '50-10B3', Nominal: '50', Passo: '10', Dia_Esfera: '6.350', PCD: '51.4', RD: '44.91', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '129', Carga_Din_C: '8394', Carga_Est_Co: '26505', D: '78', L: '134', L1: '116', L9: '94', F: '119', T: '18', BCD_E: '98', W: '62', H: '48', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 57', FlangeAngleDeg: 30 },
    { Modelo: '63-20B3', Nominal: '63', Passo: '20', Dia_Esfera: '12.700', PCD: '66', RD: '53.16', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '210', Carga_Din_C: '30715', Carga_Est_Co: '90887', D: '117', L: '244', L1: '212', L9: '125', F: '157', T: '32', BCD_E: '137', W: '82', H: '70', X: '11', Y: '17.5', Z: '11', S: '30', Series: 'FSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 57', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 58–60 — FSW (Precision Ground)
  FSW: [
    { Modelo: '12-5B1', Nominal: '12', Passo: '5', Dia_Esfera: '2.381', PCD: '12.25', RD: '9.792', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '15', Carga_Din_C: '440', Carga_Est_Co: '740', D: '24', L: '32', L1: '24', L9: '28', F: '40', T: '8', BCD_E: '31', W: '18', H: '15', X: '4.5', Y: '8', Z: '4.5', S: '10', Series: 'FSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 58', FlangeAngleDeg: 30 },
    { Modelo: '15-10A1', Nominal: '15', Passo: '10', Dia_Esfera: '3.175', PCD: '15.6', RD: '12.324', Circuitos: '1.5x1', RecircCode: 'A1', Rigidez_K: '12', Carga_Din_C: '470', Carga_Est_Co: '780', D: '30', L: '35', L1: '25', L9: '36', F: '50', T: '10', BCD_E: '39', W: '22', H: '18', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 58', FlangeAngleDeg: 30 },
    { Modelo: '16-5B1', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '16', Carga_Din_C: '763', Carga_Est_Co: '1400', D: '30', L: '42', L1: '32', L9: '34', F: '49', T: '10', BCD_E: '39', W: '23', H: '19', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 58', FlangeAngleDeg: 30 },
    { Modelo: '20-5B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '39', Carga_Din_C: '1520', Carga_Est_Co: '3466', D: '34', L: '55', L1: '44', L9: '40', F: '57', T: '11', BCD_E: '45', W: '25', H: '21', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 58', FlangeAngleDeg: 30 },
    { Modelo: '25-5B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '46', Carga_Din_C: '1710', Carga_Est_Co: '4439', D: '40', L: '55', L1: '43', L9: '46', F: '63', T: '12', BCD_E: '51', W: '28', H: '24', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 58', FlangeAngleDeg: 30 },
    { Modelo: '25-10B2', Nominal: '25', Passo: '10', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '45', Carga_Din_C: '2890', Carga_Est_Co: '6550', D: '43', L: '84', L1: '72', L9: '50', F: '67', T: '12', BCD_E: '55', W: '32', H: '28', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'FSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 58', FlangeAngleDeg: 30 },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '60', Carga_Din_C: '4810', Carga_Est_Co: '11199', D: '54', L: '95', L1: '79', L9: '62', F: '88', T: '16', BCD_E: '70', W: '40', H: '33', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 59', FlangeAngleDeg: 30 },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '78', Carga_Din_C: '5510', Carga_Est_Co: '14900', D: '63', L: '96', L1: '78', L9: '72', F: '104', T: '18', BCD_E: '84', W: '48', H: '38', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 59', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 61–63 — FDV (Precision Ground Double Nut)
  FDV: [
    { Modelo: '16-5B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '62', Carga_Din_C: '1385', Carga_Est_Co: '2799', D: '31', L: '108', L1: '96', L9: '40', F: '54', T: '12', BCD_E: '41', W: '27', H: '22', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FDV', ManufacturingType: 'ground', CatalogPage: 'Pág. 61', FlangeAngleDeg: 30 },
    { Modelo: '20-5B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '74', Carga_Din_C: '1520', Carga_Est_Co: '3466', D: '35', L: '108', L1: '96', L9: '44', F: '58', T: '12', BCD_E: '46', W: '27', H: '25', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FDV', ManufacturingType: 'ground', CatalogPage: 'Pág. 61', FlangeAngleDeg: 30 },
    { Modelo: '25-5B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '88', Carga_Din_C: '1710', Carga_Est_Co: '4439', D: '40', L: '108', L1: '96', L9: '48', F: '64', T: '12', BCD_E: '52', W: '31', H: '27', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FDV', ManufacturingType: 'ground', CatalogPage: 'Pág. 61', FlangeAngleDeg: 30 },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '115', Carga_Din_C: '4810', Carga_Est_Co: '11199', D: '57', L: '176', L1: '160', L9: '68', F: '91', T: '16', BCD_E: '73', W: '44', H: '37', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FDV', ManufacturingType: 'ground', CatalogPage: 'Pág. 62', FlangeAngleDeg: 30 },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '145', Carga_Din_C: '5980', Carga_Est_Co: '14900', D: '65', L: '188', L1: '170', L9: '78', F: '106', T: '18', BCD_E: '85', W: '52', H: '42', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FDV', ManufacturingType: 'ground', CatalogPage: 'Pág. 62', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 64–66 — FDW (Precision Ground Double Nut)
  FDW: [
    { Modelo: '16-5B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '58', Carga_Din_C: '1385', Carga_Est_Co: '2799', D: '30', L: '88', L1: '78', L9: '34', F: '49', T: '10', BCD_E: '39', W: '23', H: '19', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FDW', ManufacturingType: 'ground', CatalogPage: 'Pág. 64', FlangeAngleDeg: 30 },
    { Modelo: '20-5B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '72', Carga_Din_C: '1520', Carga_Est_Co: '3466', D: '34', L: '95', L1: '84', L9: '40', F: '57', T: '11', BCD_E: '45', W: '25', H: '21', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FDW', ManufacturingType: 'ground', CatalogPage: 'Pág. 64', FlangeAngleDeg: 30 },
    { Modelo: '25-5B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '88', Carga_Din_C: '1710', Carga_Est_Co: '4439', D: '40', L: '96', L1: '84', L9: '46', F: '63', T: '12', BCD_E: '51', W: '28', H: '24', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FDW', ManufacturingType: 'ground', CatalogPage: 'Pág. 64', FlangeAngleDeg: 30 },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '115', Carga_Din_C: '4810', Carga_Est_Co: '11199', D: '54', L: '145', L1: '129', L9: '62', F: '88', T: '16', BCD_E: '70', W: '40', H: '33', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FDW', ManufacturingType: 'ground', CatalogPage: 'Pág. 64', FlangeAngleDeg: 30 },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '142', Carga_Din_C: '5510', Carga_Est_Co: '14900', D: '63', L: '163', L1: '145', L9: '72', F: '104', T: '18', BCD_E: '84', W: '48', H: '38', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FDW', ManufacturingType: 'ground', CatalogPage: 'Pág. 65', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 67–69 — FSI (Internal Recirculation Cap)
  FSI: [
    { Modelo: '6-1.0T3', Nominal: '6', Passo: '1', Dia_Esfera: '0.8', PCD: '6.1', RD: '5.261', Circuitos: '1x3', RecircCode: 'T3', Rigidez_K: '8', Carga_Din_C: '66', Carga_Est_Co: '111', D: '12', L: '15', L1: '11.5', L9: '16', F: '24', T: '3.5', BCD_E: '18', X: '3.4', Series: 'FSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 67 / 88', FlangeAngleDeg: 30 },
    { Modelo: '8-1.5T3', Nominal: '8', Passo: '1.5', Dia_Esfera: '1.2', PCD: '8.1', RD: '6.865', Circuitos: '1x3', RecircCode: 'T3', Rigidez_K: '11', Carga_Din_C: '148', Carga_Est_Co: '256', D: '16', L: '16', L1: '12', L9: '19', F: '28', T: '4', BCD_E: '22', X: '3.4', Series: 'FSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 67 / 89', FlangeAngleDeg: 30 },
    { Modelo: '10-2T3', Nominal: '10', Passo: '2', Dia_Esfera: '1.5', PCD: '10.15', RD: '8.652', Circuitos: '1x3', RecircCode: 'T3', Rigidez_K: '14', Carga_Din_C: '220', Carga_Est_Co: '413', D: '18', L: '20', L1: '16', L9: '22', F: '32', T: '4', BCD_E: '25', X: '4.5', Series: 'FSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 67 / 92', FlangeAngleDeg: 30 },
    { Modelo: '14-4T3', Nominal: '14', Passo: '4', Dia_Esfera: '2.381', PCD: '14.25', RD: '11.792', Circuitos: '1x3', RecircCode: 'T3', Rigidez_K: '21', Carga_Din_C: '530', Carga_Est_Co: '980', D: '25', L: '30', L1: '22', L9: '32', F: '43', T: '8', BCD_E: '34', X: '4.5', Series: 'FSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 67', FlangeAngleDeg: 30 },
    { Modelo: '16-5T4', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '32', Carga_Din_C: '1180', Carga_Est_Co: '2240', D: '28', L: '40', L1: '30', L9: '40', F: '48', T: '10', BCD_E: '38', X: '5.5', Series: 'FSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 67', FlangeAngleDeg: 30 },
    { Modelo: '20-5T4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '38', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '42', L1: '32', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Series: 'FSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 68', FlangeAngleDeg: 30 },
    { Modelo: '25-5T4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '46', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '42', L1: '32', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Series: 'FSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 68', FlangeAngleDeg: 30 },
    { Modelo: '32-5T4', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '56', Carga_Din_C: '1650', Carga_Est_Co: '4580', D: '50', L: '44', L1: '32', L9: '62', F: '80', T: '12', BCD_E: '65', X: '9', Series: 'FSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 68', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 70–71 — RSI (Round Single Internal)
  RSI: [
    { Modelo: '14-4T3', Nominal: '14', Passo: '4', Dia_Esfera: '2.381', PCD: '14.25', RD: '11.792', Circuitos: '1x3', RecircCode: 'T3', Rigidez_K: '21', Carga_Din_C: '530', Carga_Est_Co: '980', D: '25', L: '30', L1: '30', F: '25', T: '0', BCD_E: '0', X: '0', Series: 'RSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 70' },
    { Modelo: '16-5T4', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '32', Carga_Din_C: '1180', Carga_Est_Co: '2240', D: '28', L: '40', L1: '40', F: '28', T: '0', BCD_E: '0', X: '0', Series: 'RSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 70' },
    { Modelo: '20-5T4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '38', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '42', L1: '42', F: '36', T: '0', BCD_E: '0', X: '0', Series: 'RSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 70' },
    { Modelo: '25-5T4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '46', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '42', L1: '42', F: '40', T: '0', BCD_E: '0', X: '0', Series: 'RSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 70' },
    { Modelo: '32-5T4', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '56', Carga_Din_C: '1650', Carga_Est_Co: '4580', D: '50', L: '44', L1: '44', F: '50', T: '0', BCD_E: '0', X: '0', Series: 'RSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 71' }
  ],

  // PÁGINAS 72–73 — FDI (Double Internal Cap)
  FDI: [
    { Modelo: '16-5T4', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '62', Carga_Din_C: '1180', Carga_Est_Co: '2240', D: '28', L: '72', L1: '62', L9: '40', F: '48', T: '10', BCD_E: '38', X: '5.5', Series: 'FDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 72', FlangeAngleDeg: 30 },
    { Modelo: '20-5T4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '74', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '76', L1: '66', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Series: 'FDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 72', FlangeAngleDeg: 30 },
    { Modelo: '25-5T4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '88', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '76', L1: '66', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Series: 'FDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 72', FlangeAngleDeg: 30 },
    { Modelo: '32-5T4', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '108', Carga_Din_C: '1650', Carga_Est_Co: '4580', D: '50', L: '80', L1: '68', L9: '62', F: '80', T: '12', BCD_E: '65', X: '9', Series: 'FDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 73', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 74–75 — RDI (Round Double Internal)
  RDI: [
    { Modelo: '16-5T4', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '62', Carga_Din_C: '1180', Carga_Est_Co: '2240', D: '28', L: '72', L1: '72', F: '28', T: '0', BCD_E: '0', X: '0', Series: 'RDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 74' },
    { Modelo: '20-5T4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '74', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '76', L1: '76', F: '36', T: '0', BCD_E: '0', X: '0', Series: 'RDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 74' },
    { Modelo: '25-5T4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '88', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '76', L1: '76', F: '40', T: '0', BCD_E: '0', X: '0', Series: 'RDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 74' }
  ],

  // PÁGINAS 76–77 — PFDW - Type 1
  'PFDW-T1': [
    { Modelo: '20-5B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '72', Carga_Din_C: '1520', Carga_Est_Co: '3466', D: '34', L: '96', L1: '85', L9: '40', F: '57', T: '11', BCD_E: '45', W: '25', H: '21', X: '5.5', Series: 'PFDW-T1', ManufacturingType: 'ground', CatalogPage: 'Pág. 76', FlangeAngleDeg: 30 },
    { Modelo: '25-5B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '88', Carga_Din_C: '1710', Carga_Est_Co: '4439', D: '40', L: '96', L1: '84', L9: '46', F: '63', T: '12', BCD_E: '51', W: '28', H: '24', X: '5.5', Series: 'PFDW-T1', ManufacturingType: 'ground', CatalogPage: 'Pág. 76', FlangeAngleDeg: 30 },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '115', Carga_Din_C: '4810', Carga_Est_Co: '11199', D: '54', L: '146', L1: '130', L9: '62', F: '88', T: '16', BCD_E: '70', W: '40', H: '33', X: '9', Series: 'PFDW-T1', ManufacturingType: 'ground', CatalogPage: 'Pág. 76', FlangeAngleDeg: 30 },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '142', Carga_Din_C: '5510', Carga_Est_Co: '14900', D: '63', L: '164', L1: '146', L9: '72', F: '104', T: '18', BCD_E: '84', W: '48', H: '38', X: '11', Series: 'PFDW-T1', ManufacturingType: 'ground', CatalogPage: 'Pág. 77', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 78–79 — PFDW - Type 2
  'PFDW-T2': [
    { Modelo: '25-20S2', Nominal: '25', Passo: '20', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '52', Carga_Din_C: '1980', Carga_Est_Co: '4250', D: '43', L: '112', L1: '100', L9: '50', F: '67', T: '12', BCD_E: '55', X: '6.6', Series: 'PFDW-T2', ManufacturingType: 'ground', CatalogPage: 'Pág. 78', FlangeAngleDeg: 30 },
    { Modelo: '32-20S2', Nominal: '32', Passo: '20', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '68', Carga_Din_C: '3420', Carga_Est_Co: '7680', D: '54', L: '124', L1: '108', L9: '62', F: '88', T: '16', BCD_E: '70', X: '9', Series: 'PFDW-T2', ManufacturingType: 'ground', CatalogPage: 'Pág. 78', FlangeAngleDeg: 30 },
    { Modelo: '40-20S2', Nominal: '40', Passo: '20', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '85', Carga_Din_C: '3950', Carga_Est_Co: '10200', D: '63', L: '128', L1: '110', L9: '72', F: '104', T: '18', BCD_E: '84', X: '11', Series: 'PFDW-T2', ManufacturingType: 'ground', CatalogPage: 'Pág. 79', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 80–81 — PFDI
  PFDI: [
    { Modelo: '20-5T4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '74', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '78', L1: '68', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Series: 'PFDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 80', FlangeAngleDeg: 30 },
    { Modelo: '25-5T4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '88', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '78', L1: '68', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Series: 'PFDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 80', FlangeAngleDeg: 30 },
    { Modelo: '32-5T4', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '108', Carga_Din_C: '1650', Carga_Est_Co: '4580', D: '50', L: '82', L1: '70', L9: '62', F: '80', T: '12', BCD_E: '65', X: '9', Series: 'PFDI', ManufacturingType: 'ground', CatalogPage: 'Pág. 81', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 82–84 — OFSW
  OFSW: [
    { Modelo: '16-5B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '55', Carga_Din_C: '1380', Carga_Est_Co: '2780', D: '30', L: '68', L1: '58', L9: '34', F: '50', T: '10', BCD_E: '40', W: '23', H: '19', X: '4.5', Series: 'OFSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 82', FlangeAngleDeg: 30 },
    { Modelo: '20-5B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '68', Carga_Din_C: '1550', Carga_Est_Co: '3550', D: '34', L: '70', L1: '58', L9: '40', F: '57', T: '12', BCD_E: '45', W: '25', H: '21', X: '5.5', Series: 'OFSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 82', FlangeAngleDeg: 30 },
    { Modelo: '25-5B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '82', Carga_Din_C: '1780', Carga_Est_Co: '4680', D: '40', L: '72', L1: '60', L9: '46', F: '63', T: '12', BCD_E: '51', W: '28', H: '24', X: '5.5', Series: 'OFSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 83', FlangeAngleDeg: 30 },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '110', Carga_Din_C: '5060', Carga_Est_Co: '11900', D: '54', L: '115', L1: '99', L9: '62', F: '88', T: '16', BCD_E: '70', W: '40', H: '33', X: '9', Series: 'OFSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 83', FlangeAngleDeg: 30 },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '135', Carga_Din_C: '5840', Carga_Est_Co: '14550', D: '65', L: '125', L1: '107', L9: '72', F: '104', T: '18', BCD_E: '84', W: '48', H: '38', X: '11', Series: 'OFSW', ManufacturingType: 'ground', CatalogPage: 'Pág. 84', FlangeAngleDeg: 30 }
  ],

  // PÁGINA 85 — OFSI
  OFSI: [
    { Modelo: '16-5T4', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '55', Carga_Din_C: '1180', Carga_Est_Co: '2240', D: '28', L: '58', L1: '48', L9: '40', F: '48', T: '10', BCD_E: '38', X: '5.5', Series: 'OFSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 85', FlangeAngleDeg: 30 },
    { Modelo: '20-5T4', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '68', Carga_Din_C: '1320', Carga_Est_Co: '2770', D: '36', L: '62', L1: '52', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Series: 'OFSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 85', FlangeAngleDeg: 30 },
    { Modelo: '25-5T4', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '82', Carga_Din_C: '1490', Carga_Est_Co: '3550', D: '40', L: '64', L1: '54', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Series: 'OFSI', ManufacturingType: 'ground', CatalogPage: 'Pág. 85', FlangeAngleDeg: 30 }
  ],

  // PÁGINA 86 — FSH (High Lead Endcap)
  FSH: [
    { Modelo: '15-20S2', Nominal: '15', Passo: '20', Dia_Esfera: '3.175', PCD: '15.6', RD: '12.324', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '21', Carga_Din_C: '950', Carga_Est_Co: '1880', D: '34', L: '50', L1: '40', L9: '41', F: '57', T: '10', BCD_E: '45', X: '5.5', Series: 'FSH', ManufacturingType: 'ground', CatalogPage: 'Pág. 86', FlangeAngleDeg: 30 },
    { Modelo: '20-20S2', Nominal: '20', Passo: '20', Dia_Esfera: '3.969', PCD: '20.8', RD: '16.744', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '28', Carga_Din_C: '1420', Carga_Est_Co: '2950', D: '39', L: '52', L1: '40', L9: '46', F: '62', T: '12', BCD_E: '50', X: '5.5', Series: 'FSH', ManufacturingType: 'ground', CatalogPage: 'Pág. 86', FlangeAngleDeg: 30 },
    { Modelo: '25-25S2', Nominal: '25', Passo: '25', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '35', Carga_Din_C: '1980', Carga_Est_Co: '4250', D: '47', L: '64', L1: '52', L9: '56', F: '74', T: '12', BCD_E: '60', X: '6.6', Series: 'FSH', ManufacturingType: 'ground', CatalogPage: 'Pág. 86', FlangeAngleDeg: 30 },
    { Modelo: '32-32S2', Nominal: '32', Passo: '32', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '46', Carga_Din_C: '3380', Carga_Est_Co: '7540', D: '58', L: '80', L1: '64', L9: '68', F: '92', T: '16', BCD_E: '74', X: '9', Series: 'FSH', ManufacturingType: 'ground', CatalogPage: 'Pág. 86', FlangeAngleDeg: 30 },
    { Modelo: '40-40S2', Nominal: '40', Passo: '40', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '58', Carga_Din_C: '3890', Carga_Est_Co: '9800', D: '70', L: '96', L1: '78', L9: '82', F: '110', T: '18', BCD_E: '90', X: '11', Series: 'FSH', ManufacturingType: 'ground', CatalogPage: 'Pág. 86', FlangeAngleDeg: 30 }
  ],

  // PÁGINA 87 — DFSV (Double Start)
  DFSV: [
    { Modelo: '16-10B2', Nominal: '16', Passo: '10', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '38', Carga_Din_C: '1450', Carga_Est_Co: '2900', D: '31', L: '62', L1: '50', L9: '40', F: '54', T: '12', BCD_E: '41', W: '27', H: '22', X: '5.5', Series: 'DFSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 87', FlangeAngleDeg: 30 },
    { Modelo: '20-10B2', Nominal: '20', Passo: '10', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '46', Carga_Din_C: '1680', Carga_Est_Co: '3850', D: '35', L: '64', L1: '52', L9: '44', F: '58', T: '12', BCD_E: '46', W: '27', H: '25', X: '5.5', Series: 'DFSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 87', FlangeAngleDeg: 30 },
    { Modelo: '25-10B2', Nominal: '25', Passo: '10', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '55', Carga_Din_C: '3020', Carga_Est_Co: '6850', D: '42', L: '88', L1: '76', L9: '52', F: '68', T: '12', BCD_E: '55', W: '32', H: '28', X: '6.6', Series: 'DFSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 87', FlangeAngleDeg: 30 },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '68', Carga_Din_C: '5280', Carga_Est_Co: '12500', D: '57', L: '102', L1: '86', L9: '68', F: '91', T: '16', BCD_E: '73', W: '44', H: '37', X: '9', Series: 'DFSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 87', FlangeAngleDeg: 30 },
    { Modelo: '40-20B2', Nominal: '40', Passo: '20', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '88', Carga_Din_C: '6250', Carga_Est_Co: '15800', D: '65', L: '124', L1: '106', L9: '78', F: '106', T: '18', BCD_E: '85', W: '52', H: '42', X: '11', Series: 'DFSV', ManufacturingType: 'ground', CatalogPage: 'Pág. 87', FlangeAngleDeg: 30 }
  ],

  // PÁGINAS 155–168 — FUSOS LAMINADOS (ROLLED BALLSCREWS)
  'ROLLED-FSZ': [
    { Modelo: 'R8-2B1-FSZ', Nominal: '8', Passo: '2', Dia_Esfera: '1.2', PCD: '8.2', RD: '6.938', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '9', Carga_Din_C: '110', Carga_Est_Co: '195', D: '16', L: '26', L1: '20', L9: '21', F: '29', T: '6', BCD_E: '22', X: '3.4', Series: 'ROLLED-FSZ', ManufacturingType: 'rolled', CatalogPage: 'Pág. 155', FlangeAngleDeg: 30 },
    { Modelo: 'R10-2B1-FSZ', Nominal: '10', Passo: '2', Dia_Esfera: '1.5', PCD: '10.2', RD: '8.638', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '12', Carga_Din_C: '165', Carga_Est_Co: '310', D: '20', L: '28', L1: '22', L9: '26', F: '35', T: '6', BCD_E: '27', X: '4.5', Series: 'ROLLED-FSZ', ManufacturingType: 'rolled', CatalogPage: 'Pág. 155', FlangeAngleDeg: 30 },
    { Modelo: 'R12-4B1-FSZ', Nominal: '12', Passo: '4', Dia_Esfera: '2.381', PCD: '12.25', RD: '9.792', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '15', Carga_Din_C: '390', Carga_Est_Co: '680', D: '24', L: '34', L1: '26', L9: '30', F: '40', T: '8', BCD_E: '32', X: '4.5', Series: 'ROLLED-FSZ', ManufacturingType: 'rolled', CatalogPage: 'Pág. 155', FlangeAngleDeg: 30 },
    { Modelo: 'R16-5B1-FSZ', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '19', Carga_Din_C: '690', Carga_Est_Co: '1280', D: '28', L: '40', L1: '30', L9: '38', F: '48', T: '10', BCD_E: '38', X: '5.5', Series: 'ROLLED-FSZ', ManufacturingType: 'rolled', CatalogPage: 'Pág. 155', FlangeAngleDeg: 30 }
  ],
  'ROLLED-FSC': [
    { Modelo: 'R16-5K4-FSC', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '29', Carga_Din_C: '1060', Carga_Est_Co: '2050', D: '28', L: '46', L1: '36', L9: '40', F: '48', T: '10', BCD_E: '38', X: '5.5', Series: 'ROLLED-FSC', ManufacturingType: 'rolled', CatalogPage: 'Pág. 156', FlangeAngleDeg: 30 },
    { Modelo: 'R20-5K4-FSC', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '35', Carga_Din_C: '1190', Carga_Est_Co: '2520', D: '36', L: '47', L1: '37', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Series: 'ROLLED-FSC', ManufacturingType: 'rolled', CatalogPage: 'Pág. 156', FlangeAngleDeg: 30 },
    { Modelo: 'R25-5K4-FSC', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '42', Carga_Din_C: '1340', Carga_Est_Co: '3220', D: '40', L: '48', L1: '38', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Series: 'ROLLED-FSC', ManufacturingType: 'rolled', CatalogPage: 'Pág. 156', FlangeAngleDeg: 30 },
    { Modelo: 'R32-10K4-FSC', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '52', Carga_Din_C: '3580', Carga_Est_Co: '8100', D: '50', L: '77', L1: '63', L9: '62', F: '80', T: '14', BCD_E: '65', X: '9', Series: 'ROLLED-FSC', ManufacturingType: 'rolled', CatalogPage: 'Pág. 156', FlangeAngleDeg: 30 }
  ],
  'ROLLED-FST': [
    { Modelo: 'R16-5T3-FST', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1x3', RecircCode: 'T3', Rigidez_K: '22', Carga_Din_C: '820', Carga_Est_Co: '1540', D: '28', L: '40', L1: '30', L9: '40', F: '48', T: '10', BCD_E: '38', X: '5.5', Series: 'ROLLED-FST', ManufacturingType: 'rolled', CatalogPage: 'Pág. 157', FlangeAngleDeg: 30 },
    { Modelo: 'R20-5T4-FST', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '35', Carga_Din_C: '1190', Carga_Est_Co: '2520', D: '36', L: '47', L1: '37', L9: '44', F: '58', T: '10', BCD_E: '47', X: '6.6', Series: 'ROLLED-FST', ManufacturingType: 'rolled', CatalogPage: 'Pág. 157', FlangeAngleDeg: 30 },
    { Modelo: 'R25-5T4-FST', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '1x4', RecircCode: 'T4', Rigidez_K: '42', Carga_Din_C: '1340', Carga_Est_Co: '3220', D: '40', L: '47', L1: '37', L9: '48', F: '62', T: '10', BCD_E: '51', X: '6.6', Series: 'ROLLED-FST', ManufacturingType: 'rolled', CatalogPage: 'Pág. 157', FlangeAngleDeg: 30 }
  ],
  'ROLLED-FSW': [
    { Modelo: 'R16-5B1-FSW', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '16', Carga_Din_C: '690', Carga_Est_Co: '1280', D: '30', L: '42', L1: '32', L9: '34', F: '49', T: '10', BCD_E: '39', W: '23', H: '19', X: '5.5', Series: 'ROLLED-FSW', ManufacturingType: 'rolled', CatalogPage: 'Pág. 158', FlangeAngleDeg: 30 },
    { Modelo: 'R20-5B2-FSW', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '35', Carga_Din_C: '1370', Carga_Est_Co: '3120', D: '34', L: '55', L1: '44', L9: '40', F: '57', T: '11', BCD_E: '45', W: '25', H: '21', X: '5.5', Series: 'ROLLED-FSW', ManufacturingType: 'rolled', CatalogPage: 'Pág. 158', FlangeAngleDeg: 30 },
    { Modelo: 'R25-5B2-FSW', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '42', Carga_Din_C: '1540', Carga_Est_Co: '4000', D: '40', L: '55', L1: '43', L9: '46', F: '63', T: '12', BCD_E: '51', W: '28', H: '24', X: '5.5', Series: 'ROLLED-FSW', ManufacturingType: 'rolled', CatalogPage: 'Pág. 158', FlangeAngleDeg: 30 },
    { Modelo: 'R32-10B2-FSW', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '55', Carga_Din_C: '4330', Carga_Est_Co: '10100', D: '54', L: '95', L1: '79', L9: '62', F: '88', T: '16', BCD_E: '70', W: '40', H: '33', X: '9', Series: 'ROLLED-FSW', ManufacturingType: 'rolled', CatalogPage: 'Pág. 158', FlangeAngleDeg: 30 },
    { Modelo: 'R40-10B2-FSW', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '70', Carga_Din_C: '4960', Carga_Est_Co: '13400', D: '63', L: '96', L1: '78', L9: '72', F: '104', T: '18', BCD_E: '84', W: '48', H: '38', X: '11', Series: 'ROLLED-FSW', ManufacturingType: 'rolled', CatalogPage: 'Pág. 158', FlangeAngleDeg: 30 }
  ],
  'ROLLED-FSV': [
    { Modelo: 'R16-5B1-FSV', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '16', Carga_Din_C: '690', Carga_Est_Co: '1280', D: '31', L: '45', L1: '33', L9: '40', F: '54', T: '12', BCD_E: '41', W: '27', H: '22', X: '5.5', Series: 'ROLLED-FSV', ManufacturingType: 'rolled', CatalogPage: 'Pág. 162', FlangeAngleDeg: 30 },
    { Modelo: 'R20-5B2-FSV', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '35', Carga_Din_C: '1370', Carga_Est_Co: '3120', D: '35', L: '60', L1: '48', L9: '44', F: '58', T: '12', BCD_E: '46', W: '27', H: '25', X: '5.5', Series: 'ROLLED-FSV', ManufacturingType: 'rolled', CatalogPage: 'Pág. 162', FlangeAngleDeg: 30 },
    { Modelo: 'R25-5B2-FSV', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '42', Carga_Din_C: '1540', Carga_Est_Co: '4000', D: '40', L: '60', L1: '48', L9: '48', F: '64', T: '12', BCD_E: '52', W: '31', H: '27', X: '5.5', Series: 'ROLLED-FSV', ManufacturingType: 'rolled', CatalogPage: 'Pág. 162', FlangeAngleDeg: 30 },
    { Modelo: 'R32-10B2-FSV', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '55', Carga_Din_C: '4330', Carga_Est_Co: '10100', D: '57', L: '98', L1: '82', L9: '68', F: '91', T: '16', BCD_E: '73', W: '44', H: '37', X: '9', Series: 'ROLLED-FSV', ManufacturingType: 'rolled', CatalogPage: 'Pág. 162', FlangeAngleDeg: 30 }
  ],
  'ROLLED-FSH': [
    { Modelo: '2R12-10S2-DFSH', Nominal: '12', Passo: '10', Dia_Esfera: '2.381', PCD: '12.25', RD: '9.792', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '15', Carga_Din_C: '520', Carga_Est_Co: '960', D: '25', L: '40', L1: '30', L9: '32', F: '43', T: '10', BCD_E: '34', X: '4.5', Series: 'ROLLED-FSH', ManufacturingType: 'rolled', CatalogPage: 'Pág. 164', FlangeAngleDeg: 30 },
    { Modelo: '2R16-16S2-DFSH', Nominal: '16', Passo: '16', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '20', Carga_Din_C: '880', Carga_Est_Co: '1760', D: '32', L: '48', L1: '38', L9: '38', F: '53', T: '10', BCD_E: '42', X: '4.5', Series: 'ROLLED-FSH', ManufacturingType: 'rolled', CatalogPage: 'Pág. 164', FlangeAngleDeg: 30 },
    { Modelo: '2R20-20S2-DFSH', Nominal: '20', Passo: '20', Dia_Esfera: '3.969', PCD: '20.8', RD: '16.744', Circuitos: '1.8x2', RecircCode: 'S2', Rigidez_K: '26', Carga_Din_C: '1280', Carga_Est_Co: '2650', D: '39', L: '52', L1: '40', L9: '46', F: '62', T: '12', BCD_E: '50', X: '5.5', Series: 'ROLLED-FSH', ManufacturingType: 'rolled', CatalogPage: 'Pág. 164', FlangeAngleDeg: 30 },
    { Modelo: '4R15-20S4-QFSH', Nominal: '15', Passo: '20', Dia_Esfera: '3.175', PCD: '15.6', RD: '12.324', Circuitos: '1.8x4', RecircCode: 'S4', Rigidez_K: '34', Carga_Din_C: '1540', Carga_Est_Co: '3320', D: '34', L: '50', L1: '40', L9: '41', F: '57', T: '10', BCD_E: '45', X: '5.5', Series: 'ROLLED-FSH', ManufacturingType: 'rolled', CatalogPage: 'Pág. 165', FlangeAngleDeg: 30 }
  ],
  'ROLLED-VTHREAD': [
    { Modelo: 'R8-2.5T3-RSI', Nominal: '8', Passo: '2.5', Dia_Esfera: '1.5', PCD: '8.2', RD: '6.65', Circuitos: '1x3', RecircCode: 'T3', Rigidez_K: '10', Carga_Din_C: '165', Carga_Est_Co: '275', D: '17.5', L: '23.5', L1: '16', F: '17.5', T: '7.5', BCD_E: '0', Q: 'M15×1', Series: 'ROLLED-VTHREAD', ManufacturingType: 'rolled', CatalogPage: 'Pág. 167' },
    { Modelo: 'R10-2.5T3-RSI', Nominal: '10', Passo: '2.5', Dia_Esfera: '1.5', PCD: '10.2', RD: '8.65', Circuitos: '1x3', RecircCode: 'T3', Rigidez_K: '12', Carga_Din_C: '190', Carga_Est_Co: '350', D: '19.5', L: '23.5', L1: '16', F: '19.5', T: '7.5', BCD_E: '0', Q: 'M17×1', Series: 'ROLLED-VTHREAD', ManufacturingType: 'rolled', CatalogPage: 'Pág. 167' },
    { Modelo: 'R12-4B1-RSB', Nominal: '12', Passo: '4', Dia_Esfera: '2.381', PCD: '12.25', RD: '9.792', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '15', Carga_Din_C: '390', Carga_Est_Co: '680', D: '25.5', L: '34', L1: '24', F: '25.5', T: '10', BCD_E: '0', Q: 'M20×1', Series: 'ROLLED-VTHREAD', ManufacturingType: 'rolled', CatalogPage: 'Pág. 168' },
    { Modelo: 'R16-5B1-RSB', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '18', Carga_Din_C: '690', Carga_Est_Co: '1280', D: '32', L: '42', L1: '30', F: '32', T: '12', BCD_E: '0', Q: 'M26×1.5', Series: 'ROLLED-VTHREAD', ManufacturingType: 'rolled', CatalogPage: 'Pág. 168' }
  ],

  // PÁGINA 171 — HIWIN E2 SELF-LUBRICANT BALLSCREWS
  'E2-SERIES': [
    { Modelo: 'R16-5B1-FSWE2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', RecircCode: 'B1', Rigidez_K: '16', Carga_Din_C: '763', Carga_Est_Co: '1400', D: '30', L: '58', L1: '48', L9: '34', F: '49', T: '10', BCD_E: '39', W: '23', H: '19', X: '5.5', Series: 'E2-SERIES', ManufacturingType: 'e2', CatalogPage: 'Pág. 171–173', FlangeAngleDeg: 30 },
    { Modelo: 'R20-5B2-FSWE2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '39', Carga_Din_C: '1520', Carga_Est_Co: '3466', D: '34', L: '72', L1: '61', L9: '40', F: '57', T: '11', BCD_E: '45', W: '25', H: '21', X: '5.5', Series: 'E2-SERIES', ManufacturingType: 'e2', CatalogPage: 'Pág. 171–173', FlangeAngleDeg: 30 },
    { Modelo: 'R25-10B2-FSWE2', Nominal: '25', Passo: '10', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '45', Carga_Din_C: '2890', Carga_Est_Co: '6550', D: '43', L: '102', L1: '90', L9: '50', F: '67', T: '12', BCD_E: '55', W: '32', H: '28', X: '6.6', Series: 'E2-SERIES', ManufacturingType: 'e2', CatalogPage: 'Pág. 171–173', FlangeAngleDeg: 30 },
    { Modelo: 'R32-10B2-FDWE2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '115', Carga_Din_C: '4810', Carga_Est_Co: '11199', D: '54', L: '165', L1: '149', L9: '62', F: '88', T: '16', BCD_E: '70', W: '40', H: '33', X: '9', Series: 'E2-SERIES', ManufacturingType: 'e2', CatalogPage: 'Pág. 171–173', FlangeAngleDeg: 30 },
    { Modelo: 'R40-10B2-FDWE2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '142', Carga_Din_C: '5510', Carga_Est_Co: '14900', D: '63', L: '185', L1: '167', L9: '72', F: '104', T: '18', BCD_E: '84', W: '48', H: '38', X: '11', Series: 'E2-SERIES', ManufacturingType: 'e2', CatalogPage: 'Pág. 171–173', FlangeAngleDeg: 30 },
    { Modelo: 'R50-10B2-PFDWE2', Nominal: '50', Passo: '10', Dia_Esfera: '6.350', PCD: '51.4', RD: '44.91', Circuitos: '2.5x2', RecircCode: 'B2', Rigidez_K: '175', Carga_Din_C: '6490', Carga_Est_Co: '19100', D: '75', L: '195', L1: '177', L9: '85', F: '115', T: '18', BCD_E: '95', W: '56', H: '44', X: '11', Series: 'E2-SERIES', ManufacturingType: 'e2', CatalogPage: 'Pág. 171–173', FlangeAngleDeg: 30 }
  ],

  /**
   * ==========================================================================
   * PÁGINA 181 — EXTERNAL RETURN TYPE HEAVY LOAD BALLSCREW (FSV) - 22 MODELOS EXATOS DO PRINT
   * ==========================================================================
   */
  'FSV-HL': [
    { Modelo: 'R40-10B3', Nominal: '40', Passo: '10', Dia_Esfera: '7.144', PCD: '41.6', RD: '34.29', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '135', Carga_Din_C: '14150', Carga_Din_C_kN: '138', Carga_Est_Co: '44530', Carga_Est_Co_kN: '436', Allowable_Axial_Load_kN: '42.2', D: '66', L: '135', L1: '117', F: '100', T: '18', BCD_E: '82', X: '9', H: '46', W: '54', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R45-10B3', Nominal: '45', Passo: '10', Dia_Esfera: '7.144', PCD: '46.6', RD: '39.29', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '148', Carga_Din_C: '14840', Carga_Din_C_kN: '145', Carga_Est_Co: '49830', Carga_Est_Co_kN: '488', Allowable_Axial_Load_kN: '48.6', D: '70', L: '143', L1: '125', F: '104', T: '18', BCD_E: '87', X: '9', H: '47', W: '57', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R45-12B3', Nominal: '45', Passo: '12', Dia_Esfera: '7.144', PCD: '46.6', RD: '39.29', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '152', Carga_Din_C: '17050', Carga_Din_C_kN: '167', Carga_Est_Co: '55000', Carga_Est_Co_kN: '539', Allowable_Axial_Load_kN: '48.6', D: '72', L: '155', L1: '133', F: '104', T: '22', BCD_E: '89', X: '9', H: '47', W: '57', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R50-10B3', Nominal: '50', Passo: '10', Dia_Esfera: '7.144', PCD: '51.6', RD: '44.29', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '162', Carga_Din_C: '15470', Carga_Din_C_kN: '151', Carga_Est_Co: '55090', Carga_Est_Co_kN: '539', Allowable_Axial_Load_kN: '55.3', D: '75', L: '143', L1: '125', F: '109', T: '18', BCD_E: '92', X: '9', H: '49', W: '59', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R50-12B3', Nominal: '50', Passo: '12', Dia_Esfera: '7.938', PCD: '51.8', RD: '43.68', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '170', Carga_Din_C: '17930', Carga_Din_C_kN: '175', Carga_Est_Co: '61480', Carga_Est_Co_kN: '602', Allowable_Axial_Load_kN: '60', D: '77', L: '152', L1: '134', F: '114', T: '18', BCD_E: '96', X: '9', H: '52', W: '62', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R50-16B3', Nominal: '50', Passo: '16', Dia_Esfera: '12.7', PCD: '53.0', RD: '40.05', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '185', Carga_Din_C: '33680', Carga_Din_C_kN: '330', Carga_Est_Co: '99140', Carga_Est_Co_kN: '971', Allowable_Axial_Load_kN: '84.9', D: '95', L: '223', L1: '195', F: '129', T: '28', BCD_E: '112', X: '9', H: '61', W: '66', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R55-10B3', Nominal: '55', Passo: '10', Dia_Esfera: '7.144', PCD: '56.6', RD: '49.29', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '175', Carga_Din_C: '16050', Carga_Din_C_kN: '157', Carga_Est_Co: '60360', Carga_Est_Co_kN: '591', Allowable_Axial_Load_kN: '61.7', D: '80', L: '143', L1: '125', F: '114', T: '18', BCD_E: '97', X: '9', H: '52', W: '67', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R55-12B3', Nominal: '55', Passo: '12', Dia_Esfera: '7.938', PCD: '56.8', RD: '48.68', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '182', Carga_Din_C: '18740', Carga_Din_C_kN: '183', Carga_Est_Co: '67960', Carga_Est_Co_kN: '666', Allowable_Axial_Load_kN: '67.3', D: '82', L: '160', L1: '138', F: '114', T: '22', BCD_E: '97', X: '9', H: '54', W: '69', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R55-16B3', Nominal: '55', Passo: '16', Dia_Esfera: '12.7', PCD: '58.0', RD: '45.05', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '198', Carga_Din_C: '35040', Carga_Din_C_kN: '343', Carga_Est_Co: '107630', Carga_Est_Co_kN: '1054', Allowable_Axial_Load_kN: '96.2', D: '99', L: '223', L1: '195', F: '133', T: '28', BCD_E: '116', X: '9', H: '71', W: '70', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R63-12B3', Nominal: '63', Passo: '12', Dia_Esfera: '7.938', PCD: '64.8', RD: '56.68', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '202', Carga_Din_C: '19790', Carga_Din_C_kN: '193', Carga_Est_Co: '77710', Carga_Est_Co_kN: '761', Allowable_Axial_Load_kN: '79.1', D: '92', L: '171', L1: '149', F: '126', T: '22', BCD_E: '109', X: '9', H: '59', W: '70', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R63-16B3', Nominal: '63', Passo: '16', Dia_Esfera: '12.7', PCD: '66.0', RD: '53.16', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '215', Carga_Din_C: '37610', Carga_Din_C_kN: '368', Carga_Est_Co: '124230', Carga_Est_Co_kN: '1217', Allowable_Axial_Load_kN: '114.9', D: '105', L: '213', L1: '185', F: '139', T: '28', BCD_E: '122', X: '9', H: '73', W: '82', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R63-16C3', Nominal: '63', Passo: '16', Dia_Esfera: '12.7', PCD: '66.0', RD: '53.16', Circuitos: '3.5x3', RecircCode: 'C3', Rigidez_K: '295', Carga_Din_C: '50230', Carga_Din_C_kN: '492', Carga_Est_Co: '173920', Carga_Est_Co_kN: '1704', Allowable_Axial_Load_kN: '161.1', D: '105', L: '271', L1: '243', F: '139', T: '28', BCD_E: '122', X: '9', H: '73', W: '82', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R63-20B3', Nominal: '63', Passo: '20', Dia_Esfera: '15.875', PCD: '67.0', RD: '50.80', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '225', Carga_Din_C: '50290', Carga_Din_C_kN: '492', Carga_Est_Co: '155030', Carga_Est_Co_kN: '1519', Allowable_Axial_Load_kN: '136.5', D: '117', L: '243', L1: '211', F: '157', T: '32', BCD_E: '137', X: '11', H: '80', W: '81', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-16B3', Nominal: '80', Passo: '16', Dia_Esfera: '9.525', PCD: '82.2', RD: '72.466', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '248', Carga_Din_C: '28550', Carga_Din_C_kN: '279', Carga_Est_Co: '121130', Carga_Est_Co_kN: '1187', Allowable_Axial_Load_kN: '121.7', D: '116', L: '200', L1: '172', F: '150', T: '28', BCD_E: '133', X: '9', H: '72', W: '94', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-16B3-12.7', Nominal: '80', Passo: '16', Dia_Esfera: '12.7', PCD: '83.0', RD: '70.05', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '265', Carga_Din_C: '41820', Carga_Din_C_kN: '409', Carga_Est_Co: '157530', Carga_Est_Co_kN: '1543', Allowable_Axial_Load_kN: '153.9', D: '120', L: '218', L1: '186', F: '158', T: '32', BCD_E: '139', X: '9', H: '81', W: '98', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-20B3', Nominal: '80', Passo: '20', Dia_Esfera: '15.875', PCD: '84.0', RD: '67.80', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '280', Carga_Din_C: '56060', Carga_Din_C_kN: '549', Carga_Est_Co: '194320', Carga_Est_Co_kN: '1904', Allowable_Axial_Load_kN: '183.4', D: '130', L: '270', L1: '238', F: '170', T: '32', BCD_E: '150', X: '11', H: '89.5', W: '96', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-20C3', Nominal: '80', Passo: '20', Dia_Esfera: '15.875', PCD: '84.0', RD: '67.80', Circuitos: '3.5x3', RecircCode: 'C3', Rigidez_K: '380', Carga_Din_C: '74870', Carga_Din_C_kN: '733', Carga_Est_Co: '272050', Carga_Est_Co_kN: '2666', Allowable_Axial_Load_kN: '257.3', D: '130', L: '333', L1: '301', F: '170', T: '32', BCD_E: '150', X: '11', H: '89.5', W: '96', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-25B3', Nominal: '80', Passo: '25', Dia_Esfera: '19.05', PCD: '85.0', RD: '65.50', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '295', Carga_Din_C: '72920', Carga_Din_C_kN: '714', Carga_Est_Co: '241490', Carga_Est_Co_kN: '2366', Allowable_Axial_Load_kN: '208', D: '145', L: '338', L1: '298', F: '185', T: '40', BCD_E: '165', X: '11', H: '102', W: '100', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R100-16B3', Nominal: '100', Passo: '16', Dia_Esfera: '12.7', PCD: '103.0', RD: '90.05', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '315', Carga_Din_C: '46230', Carga_Din_C_kN: '453', Carga_Est_Co: '198970', Carga_Est_Co_kN: '1949', Allowable_Axial_Load_kN: '201.3', D: '145', L: '227', L1: '195', F: '185', T: '32', BCD_E: '165', X: '11', H: '91', W: '117', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R100-20C3', Nominal: '100', Passo: '20', Dia_Esfera: '15.875', PCD: '104.0', RD: '87.80', Circuitos: '3.5x3', RecircCode: 'C3', Rigidez_K: '425', Carga_Din_C: '83460', Carga_Din_C_kN: '817', Carga_Est_Co: '344600', Carga_Est_Co_kN: '3377', Allowable_Axial_Load_kN: '337.8', D: '145', L: '320', L1: '288', F: '185', T: '32', BCD_E: '165', X: '11', H: '98', W: '113', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R100-25B3', Nominal: '100', Passo: '25', Dia_Esfera: '19.05', PCD: '105.0', RD: '85.50', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '345', Carga_Din_C: '80480', Carga_Din_C_kN: '788', Carga_Est_Co: '298050', Carga_Est_Co_kN: '2920', Allowable_Axial_Load_kN: '278.1', D: '159', L: '338', L1: '298', F: '199', T: '40', BCD_E: '179', X: '11', H: '109', W: '118', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R100-25C3', Nominal: '100', Passo: '25', Dia_Esfera: '19.05', PCD: '105.0', RD: '85.50', Circuitos: '3.5x3', RecircCode: 'C3', Rigidez_K: '465', Carga_Din_C: '107490', Carga_Din_C_kN: '1053', Carga_Est_Co: '417280', Carga_Est_Co_kN: '4089', Allowable_Axial_Load_kN: '390.1', D: '159', L: '413', L1: '373', F: '199', T: '40', BCD_E: '179', X: '11', H: '109', W: '118', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R120-25B3', Nominal: '120', Passo: '25', Dia_Esfera: '19.05', PCD: '125.0', RD: '105.50', Circuitos: '2.5x3', RecircCode: 'B3', Rigidez_K: '395', Carga_Din_C: '86740', Carga_Din_C_kN: '850', Carga_Est_Co: '354400', Carga_Est_Co_kN: '3473', Allowable_Axial_Load_kN: '348.6', D: '173', L: '316', L1: '276', F: '213', T: '40', BCD_E: '193', X: '11', H: '111', W: '135', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 },
    { Modelo: 'R120-25C3', Nominal: '120', Passo: '25', Dia_Esfera: '19.05', PCD: '125.0', RD: '105.50', Circuitos: '3.5x3', RecircCode: 'C3', Rigidez_K: '530', Carga_Din_C: '115850', Carga_Din_C_kN: '1135', Carga_Est_Co: '496160', Carga_Est_Co_kN: '4862', Allowable_Axial_Load_kN: '486.4', D: '173', L: '400', L1: '360', F: '213', T: '40', BCD_E: '193', X: '11', H: '111', W: '135', Series: 'FSV-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 181', FlangeAngleDeg: 22.5 }
  ],

  /**
   * ==========================================================================
   * PÁGINA 182 — CASSETTE RETURN TYPE HEAVY LOAD BALLSCREW (FSC - SUPER S)
   * ==========================================================================
   */
  'FSC-HL': [
    { Modelo: 'R50-30K4', Nominal: '50', Passo: '30', Dia_Esfera: '12.7', PCD: '53.0', RD: '40.05', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '125', Carga_Din_C: '24040', Carga_Din_C_kN: '235.8', Carga_Est_Co: '64680', Carga_Est_Co_kN: '634.3', Allowable_Axial_Load_kN: '63.4', D: '90', L: '166', L1: '138', F: '130', T: '28', BCD_E: '110', X: '11', B: '100', Series: 'FSC-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 182', FlangeAngleDeg: 22.5 },
    { Modelo: 'R50-36K4', Nominal: '50', Passo: '36', Dia_Esfera: '12.7', PCD: '53.0', RD: '40.05', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '122', Carga_Din_C: '23640', Carga_Din_C_kN: '231.8', Carga_Est_Co: '64670', Carga_Est_Co_kN: '634.2', Allowable_Axial_Load_kN: '63.4', D: '90', L: '193', L1: '165', F: '130', T: '28', BCD_E: '110', X: '11', B: '100', Series: 'FSC-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 182', FlangeAngleDeg: 22.5 },
    { Modelo: 'R63-30K4', Nominal: '63', Passo: '30', Dia_Esfera: '15.875', PCD: '67.0', RD: '50.80', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '158', Carga_Din_C: '35510', Carga_Din_C_kN: '348.2', Carga_Est_Co: '99460', Carga_Est_Co_kN: '975.4', Allowable_Axial_Load_kN: '97.5', D: '115', L: '172', L1: '140', F: '161', T: '32', BCD_E: '139', X: '13.5', B: '124', Series: 'FSC-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 182', FlangeAngleDeg: 22.5 },
    { Modelo: 'R63-40K4', Nominal: '63', Passo: '40', Dia_Esfera: '15.875', PCD: '67.0', RD: '50.80', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '155', Carga_Din_C: '34990', Carga_Din_C_kN: '343.1', Carga_Est_Co: '98820', Carga_Est_Co_kN: '969.1', Allowable_Axial_Load_kN: '96.9', D: '115', L: '212', L1: '180', F: '161', T: '32', BCD_E: '139', X: '13.5', B: '124', Series: 'FSC-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 182', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-50K4', Nominal: '80', Passo: '50', Dia_Esfera: '19.05', PCD: '85.0', RD: '65.50', Circuitos: '1x4', RecircCode: 'K4', Rigidez_K: '210', Carga_Din_C: '66220', Carga_Din_C_kN: '649.4', Carga_Est_Co: '220000', Carga_Est_Co_kN: '2157.5', Allowable_Axial_Load_kN: '215.7', D: '145', L: '266', L1: '226', F: '205', T: '40', BCD_E: '175', X: '17.5', B: '165', Series: 'FSC-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 182', FlangeAngleDeg: 22.5 }
  ],

  /**
   * ==========================================================================
   * PÁGINAS 183 E 184 — EXTERNAL TYPE HEAVY LOAD BALLSCREW (FSP - RD SERIES)
   * ==========================================================================
   */
  'FSP-HL': [
    { Modelo: 'R36-16X2', Nominal: '36', Passo: '16', Dia_Esfera: '9.525', PCD: '38.2', RD: '28.46', Circuitos: '2.8x2', RecircCode: 'X2', Rigidez_K: '112', Carga_Din_C: '15900', Carga_Din_C_kN: '155.9', Carga_Est_Co: '41700', Carga_Est_Co_kN: '408.9', Allowable_Axial_Load_kN: '40.9', D: '65', L: '137', L1: '117', F: '100', T: '20', BCD_E: '82', X: '9', B: '76', H: '73', W: '71', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 183', FlangeAngleDeg: 22.5 },
    { Modelo: 'R40-12X2', Nominal: '40', Passo: '12', Dia_Esfera: '7.938', PCD: '41.8', RD: '33.68', Circuitos: '2.8x2', RecircCode: 'X2', Rigidez_K: '118', Carga_Din_C: '13200', Carga_Din_C_kN: '129.4', Carga_Est_Co: '37900', Carga_Est_Co_kN: '371.7', Allowable_Axial_Load_kN: '37.2', D: '66', L: '113', L1: '95', F: '100', T: '18', BCD_E: '82', X: '9', B: '76', H: '72', W: '71', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 183', FlangeAngleDeg: 22.5 },
    { Modelo: 'R40-16X2', Nominal: '40', Passo: '16', Dia_Esfera: '9.525', PCD: '42.2', RD: '32.46', Circuitos: '2.8x2', RecircCode: 'X2', Rigidez_K: '125', Carga_Din_C: '17100', Carga_Din_C_kN: '167.7', Carga_Est_Co: '47100', Carga_Est_Co_kN: '461.9', Allowable_Axial_Load_kN: '46.2', D: '70', L: '140', L1: '120', F: '104', T: '20', BCD_E: '87', X: '9', B: '80', H: '77', W: '76', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 183', FlangeAngleDeg: 22.5 },
    { Modelo: 'R40-16Y2', Nominal: '40', Passo: '16', Dia_Esfera: '9.525', PCD: '42.2', RD: '32.46', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '165', Carga_Din_C: '22000', Carga_Din_C_kN: '215.7', Carga_Est_Co: '63700', Carga_Est_Co_kN: '624.7', Allowable_Axial_Load_kN: '62.5', D: '70', L: '172', L1: '152', F: '104', T: '20', BCD_E: '87', X: '9', B: '80', H: '77', W: '76', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 183', FlangeAngleDeg: 22.5 },
    { Modelo: 'R50-16X2', Nominal: '50', Passo: '16', Dia_Esfera: '12.7', PCD: '53.0', RD: '40.05', Circuitos: '2.8x2', RecircCode: 'X2', Rigidez_K: '158', Carga_Din_C: '26400', Carga_Din_C_kN: '258.9', Carga_Est_Co: '73600', Carga_Est_Co_kN: '721.8', Allowable_Axial_Load_kN: '72.2', D: '95', L: '152', L1: '124', F: '129', T: '28', BCD_E: '112', X: '9', B: '100', H: '102', W: '101', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 183', FlangeAngleDeg: 22.5 },
    { Modelo: 'R50-16Y2', Nominal: '50', Passo: '16', Dia_Esfera: '12.7', PCD: '53.0', RD: '40.05', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '210', Carga_Din_C: '34200', Carga_Din_C_kN: '335.4', Carga_Est_Co: '100000', Carga_Est_Co_kN: '980.7', Allowable_Axial_Load_kN: '98.1', D: '95', L: '184', L1: '156', F: '129', T: '28', BCD_E: '112', X: '9', B: '100', H: '102', W: '101', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 183', FlangeAngleDeg: 22.5 },
    { Modelo: 'R63-20Y2', Nominal: '63', Passo: '20', Dia_Esfera: '15.875', PCD: '67.0', RD: '50.80', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '265', Carga_Din_C: '50500', Carga_Din_C_kN: '495.2', Carga_Est_Co: '157000', Carga_Est_Co_kN: '1539.6', Allowable_Axial_Load_kN: '154.0', D: '117', L: '234', L1: '202', F: '157', T: '32', BCD_E: '137', X: '11', B: '125', H: '126', W: '124', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 184', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-20Y2', Nominal: '80', Passo: '20', Dia_Esfera: '15.875', PCD: '84.0', RD: '67.80', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '320', Carga_Din_C: '56800', Carga_Din_C_kN: '557.0', Carga_Est_Co: '200000', Carga_Est_Co_kN: '1961.3', Allowable_Axial_Load_kN: '196.1', D: '130', L: '230', L1: '198', F: '170', T: '32', BCD_E: '150', X: '11', B: '138', H: '140', W: '138', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 184', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-25Y2', Nominal: '80', Passo: '25', Dia_Esfera: '19.05', PCD: '85.0', RD: '65.50', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '345', Carga_Din_C: '73600', Carga_Din_C_kN: '721.8', Carga_Est_Co: '245000', Carga_Est_Co_kN: '2402.6', Allowable_Axial_Load_kN: '240.3', D: '145', L: '293', L1: '253', F: '185', T: '40', BCD_E: '165', X: '11', B: '150', H: '155', W: '152', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 184', FlangeAngleDeg: 22.5 },
    { Modelo: 'R100-25Y2', Nominal: '100', Passo: '25', Dia_Esfera: '19.05', PCD: '105.0', RD: '85.50', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '410', Carga_Din_C: '81600', Carga_Din_C_kN: '800.2', Carga_Est_Co: '306000', Carga_Est_Co_kN: '3000.8', Allowable_Axial_Load_kN: '300.1', D: '159', L: '295', L1: '255', F: '199', T: '40', BCD_E: '179', X: '11', B: '165', H: '168', W: '166', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 184', FlangeAngleDeg: 15 },
    { Modelo: 'R120-25Z2', Nominal: '120', Passo: '25', Dia_Esfera: '19.05', PCD: '125.0', RD: '105.50', Circuitos: '4.8x2', RecircCode: 'Z2', Rigidez_K: '540', Carga_Din_C: '108000', Carga_Din_C_kN: '1059.1', Carga_Est_Co: '454000', Carga_Est_Co_kN: '4452.2', Allowable_Axial_Load_kN: '445.2', D: '173', L: '345', L1: '305', F: '213', T: '40', BCD_E: '193', X: '11', B: '180', H: '182', W: '180', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 184', FlangeAngleDeg: 15 },
    { Modelo: 'R125-25Z2', Nominal: '125', Passo: '25', Dia_Esfera: '19.05', PCD: '130.0', RD: '110.50', Circuitos: '4.8x2', RecircCode: 'Z2', Rigidez_K: '560', Carga_Din_C: '110000', Carga_Din_C_kN: '1078.7', Carga_Est_Co: '472000', Carga_Est_Co_kN: '4628.7', Allowable_Axial_Load_kN: '462.9', D: '185', L: '345', L1: '305', F: '240', T: '40', BCD_E: '210', X: '18', B: '195', H: '192', W: '190', Series: 'FSP-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 184', FlangeAngleDeg: 15 }
  ],

  /**
   * ==========================================================================
   * PÁGINA 185 — EXTERNAL TYPE HEAVY LOAD BALLSCREW (FSS - RD SERIES)
   * ==========================================================================
   */
  'FSS-HL': [
    { Modelo: 'R40-20X2', Nominal: '40', Passo: '20', Dia_Esfera: '9.525', PCD: '42.2', RD: '32.46', Circuitos: '2.8x2', RecircCode: 'X2', Rigidez_K: '122', Carga_Din_C: '16900', Carga_Din_C_kN: '165.7', Carga_Est_Co: '47100', Carga_Est_Co_kN: '461.9', Allowable_Axial_Load_kN: '46.2', D: '78', L: '165', L1: '145', F: '112', T: '20', BCD_E: '95', X: '9', B: '86', Series: 'FSS-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 185', FlangeAngleDeg: 22.5 },
    { Modelo: 'R50-20X2', Nominal: '50', Passo: '20', Dia_Esfera: '12.7', PCD: '53.0', RD: '40.05', Circuitos: '2.8x2', RecircCode: 'X2', Rigidez_K: '155', Carga_Din_C: '26300', Carga_Din_C_kN: '257.9', Carga_Est_Co: '74200', Carga_Est_Co_kN: '727.7', Allowable_Axial_Load_kN: '72.8', D: '102', L: '175', L1: '147', F: '140', T: '28', BCD_E: '119', X: '11', B: '108', Series: 'FSS-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 185', FlangeAngleDeg: 22.5 },
    { Modelo: 'R50-20Y2', Nominal: '50', Passo: '20', Dia_Esfera: '12.7', PCD: '53.0', RD: '40.05', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '205', Carga_Din_C: '33900', Carga_Din_C_kN: '332.4', Carga_Est_Co: '100000', Carga_Est_Co_kN: '980.7', Allowable_Axial_Load_kN: '98.1', D: '102', L: '215', L1: '187', F: '140', T: '28', BCD_E: '119', X: '11', B: '108', Series: 'FSS-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 185', FlangeAngleDeg: 22.5 },
    { Modelo: 'R63-20X2', Nominal: '63', Passo: '20', Dia_Esfera: '15.875', PCD: '67.0', RD: '50.80', Circuitos: '2.8x2', RecircCode: 'X2', Rigidez_K: '198', Carga_Din_C: '39200', Carga_Din_C_kN: '384.4', Carga_Est_Co: '116000', Carga_Est_Co_kN: '1137.6', Allowable_Axial_Load_kN: '113.8', D: '128', L: '188', L1: '156', F: '168', T: '32', BCD_E: '147', X: '11', B: '132', Series: 'FSS-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 185', FlangeAngleDeg: 22.5 },
    { Modelo: 'R63-20Y2', Nominal: '63', Passo: '20', Dia_Esfera: '15.875', PCD: '67.0', RD: '50.80', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '262', Carga_Din_C: '50500', Carga_Din_C_kN: '495.2', Carga_Est_Co: '157000', Carga_Est_Co_kN: '1539.6', Allowable_Axial_Load_kN: '154.0', D: '128', L: '228', L1: '196', F: '168', T: '32', BCD_E: '147', X: '11', B: '132', Series: 'FSS-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 185', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-20X2', Nominal: '80', Passo: '20', Dia_Esfera: '15.875', PCD: '84.0', RD: '67.80', Circuitos: '2.8x2', RecircCode: 'X2', Rigidez_K: '240', Carga_Din_C: '44200', Carga_Din_C_kN: '433.5', Carga_Est_Co: '148000', Carga_Est_Co_kN: '1451.4', Allowable_Axial_Load_kN: '145.1', D: '143', L: '188', L1: '156', F: '185', T: '32', BCD_E: '163', X: '11', B: '148', Series: 'FSS-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 185', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-20Y2', Nominal: '80', Passo: '20', Dia_Esfera: '15.875', PCD: '84.0', RD: '67.80', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '318', Carga_Din_C: '56800', Carga_Din_C_kN: '557.0', Carga_Est_Co: '200000', Carga_Est_Co_kN: '1961.3', Allowable_Axial_Load_kN: '196.1', D: '143', L: '228', L1: '196', F: '185', T: '32', BCD_E: '163', X: '11', B: '148', Series: 'FSS-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 185', FlangeAngleDeg: 22.5 },
    { Modelo: 'R80-25Y2', Nominal: '80', Passo: '25', Dia_Esfera: '19.05', PCD: '85.0', RD: '65.50', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '342', Carga_Din_C: '73600', Carga_Din_C_kN: '721.8', Carga_Est_Co: '245000', Carga_Est_Co_kN: '2402.6', Allowable_Axial_Load_kN: '240.3', D: '158', L: '285', L1: '245', F: '200', T: '40', BCD_E: '179', X: '13.5', B: '160', Series: 'FSS-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 185', FlangeAngleDeg: 22.5 },
    { Modelo: 'R100-25Y2', Nominal: '100', Passo: '25', Dia_Esfera: '19.05', PCD: '105.0', RD: '85.50', Circuitos: '3.8x2', RecircCode: 'Y2', Rigidez_K: '405', Carga_Din_C: '81600', Carga_Din_C_kN: '800.2', Carga_Est_Co: '306000', Carga_Est_Co_kN: '3000.8', Allowable_Axial_Load_kN: '300.1', D: '175', L: '295', L1: '255', F: '215', T: '40', BCD_E: '195', X: '13.5', B: '175', Series: 'FSS-HL', ManufacturingType: 'heavy_load', CatalogPage: 'Pág. 185', FlangeAngleDeg: 15 }
  ]
};
