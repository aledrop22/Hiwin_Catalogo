import { BallScrewNut } from '../types';
import { COMPLETE_HIWIN_NUT_DATABASE, ORDERED_CATALOG_SERIES } from './hiwinCatalogCompleteData';

export interface SeriesMeta {
  id: string;
  name: string;
  category: string;
  bodyType: 'flanged' | 'round' | 'square';
  construction: 'single' | 'double' | 'offset' | 'double-start';
  recirculation: string;
  description: string;
  usageExample: string;
  badge: string;
  catalogPages?: string;
  groupName?: string;
  manufacturingType?: 'ground' | 'rolled' | 'e2' | 'heavy_load';
  formulaMeaning?: string;
}

/**
 * Catálogo Completo Oficial de Séries HIWIN na ordem exata dos prints enviados
 * (Páginas 40-41, 154, 171, 178-185 do catálogo S99TE22-2009)
 */
export const HIWIN_SERIES_CATALOG: SeriesMeta[] = ORDERED_CATALOG_SERIES.map(item => ({
  id: item.id,
  name: item.name,
  category: `${item.groupName} • ${item.catalogPages}`,
  bodyType: item.flangeType,
  construction: item.nutType,
  recirculation: item.formulaMeaning,
  description: item.description,
  usageExample: item.formulaMeaning,
  badge: item.catalogPages,
  catalogPages: item.catalogPages,
  groupName: item.groupName,
  manufacturingType: item.manufacturingType,
  formulaMeaning: item.formulaMeaning
}));

export const LEGACY_HIWIN_SERIES_CATALOG: SeriesMeta[] = [
  // 1. FSW
  {
    id: 'FSW',
    name: 'Série FSW',
    category: 'Flangeada Simples (Tubo Embutido)',
    bodyType: 'flanged',
    construction: 'single',
    recirculation: 'Dentro do diâmetro da castanha',
    description: 'Flange, castanha simples, recirculador dentro do diâmetro da castanha.',
    usageExample: 'Usada em aplicações gerais, fácil fixação devido à flange e perfil compacto sem tubos salientes.',
    badge: 'Uso Geral'
  },
  // 2. FSV
  {
    id: 'FSV',
    name: 'Série FSV',
    category: 'Flangeada Simples (Tubo Saliente)',
    bodyType: 'flanged',
    construction: 'single',
    recirculation: 'Acima do diâmetro da castanha',
    description: 'Flange no final, castanha simples, recirculador acima do diâmetro da castanha.',
    usageExample: 'Modelo clássico mais utilizado na indústria mundial; alta capacidade de carga e suavidade de rolamento.',
    badge: 'Mais Utilizada'
  },
  // 3. FSI
  {
    id: 'FSI',
    name: 'Série FSI',
    category: 'Flangeada Simples (Defletor Interno)',
    bodyType: 'flanged',
    construction: 'single',
    recirculation: 'Recirculador interno',
    description: 'Flange, castanha simples, recirculador interno (defletores).',
    usageExample: 'Formato padrão DIN 69051 Forma B; acabamento externo 100% limpo e alta intercambialidade.',
    badge: 'Norma DIN'
  },
  // 4. FSB
  {
    id: 'FSB',
    name: 'Série FSB',
    category: 'Flangeada Simples (Interligado)',
    bodyType: 'flanged',
    construction: 'single',
    recirculation: 'Recirculador interligado',
    description: 'Flange no final, castanha simples, recirculador interligado.',
    usageExample: 'Aplicações onde o flange deve estar na extremidade terminal com esferas em circuito interligado contínuo.',
    badge: 'Flange Terminal'
  },
  // 5. FSC
  {
    id: 'FSC',
    name: 'Série FSC',
    category: 'Flangeada Simples (Série Super S)',
    bodyType: 'flanged',
    construction: 'single',
    recirculation: 'Recirculação patenteada Super S',
    description: 'Castanha simples, com flange, série Super S.',
    usageExample: 'Operações de alta velocidade com baixo nível de ruído (-4dB) e menor variação de torque dinâmico.',
    badge: 'Super S Silent'
  },
  // 6. FSH
  {
    id: 'FSH',
    name: 'Série FSH',
    category: 'Flangeada Passo Grande (Tampão)',
    bodyType: 'flanged',
    construction: 'single',
    recirculation: 'Tampão (End-cap / Plug)',
    description: 'Passo grande, flange, castanha simples, tampão.',
    usageExample: 'Para fusos de passo longo (High Lead), onde tampas recirculadoras frontais guiam esferas de grande avanço.',
    badge: 'Passo Grande'
  },
  // 7. FDI
  {
    id: 'FDI',
    name: 'Série FDI',
    category: 'Flangeada Dupla (Defletor Interno)',
    bodyType: 'flanged',
    construction: 'double',
    recirculation: 'Recirculador interno',
    description: 'Flange, castanha dupla, recirculador interno.',
    usageExample: 'Castanha dupla com anel de pré-carga interno para eliminação total de folga axial e alta precisão de posicionamento.',
    badge: 'Dupla Folga Zero'
  },
  // 8. FDV
  {
    id: 'FDV',
    name: 'Série FDV',
    category: 'Flangeada Dupla (Tubo Saliente)',
    bodyType: 'flanged',
    construction: 'double',
    recirculation: 'Tubo acima do diâmetro da castanha',
    description: 'Flange, castanha dupla, tubo acima do diâmetro da castanha.',
    usageExample: 'Aplicações severas de usinagem e prensas com pré-carga e altíssima capacidade de carga dinâmica e estática.',
    badge: 'Carga Pesada'
  },
  // 9. FDW
  {
    id: 'FDW',
    name: 'Série FDW',
    category: 'Flangeada Dupla (Tubo Embutido)',
    bodyType: 'flanged',
    construction: 'double',
    recirculation: 'Tubo dentro do diâmetro da castanha',
    description: 'Flange, castanha dupla, tubo dentro do diâmetro da castanha.',
    usageExample: 'Castanha dupla com pré-carga axial para espaços radiais compactos onde tubos não podem ser salientes.',
    badge: 'Dupla Compacta'
  },
  // 10. RSI
  {
    id: 'RSI',
    name: 'Série RSI',
    category: 'Cilíndrica Simples (Defletor Interno)',
    bodyType: 'round',
    construction: 'single',
    recirculation: 'Recirculador interno',
    description: 'Cilíndrica, castanha simples, recirculador interno.',
    usageExample: 'Montagem em furo cilíndrico H7 com porca trava; sem flange nem BCD, padrão DIN 69051 Forma R.',
    badge: 'Sem Flange'
  },
  // 11. RSV
  {
    id: 'RSV',
    name: 'Série RSV',
    category: 'Cilíndrica Simples (Tubo Saliente)',
    bodyType: 'round',
    construction: 'single',
    recirculation: 'Acima do diâmetro da castanha',
    description: 'Sem flange, castanha simples, recirculador acima do diâmetro da castanha.',
    usageExample: 'Usada quando não há necessidade de flange, montagem compacta com tubo externo saliente.',
    badge: 'Redonda Externa'
  },
  // 12. RSB
  {
    id: 'RSB',
    name: 'Série RSB',
    category: 'Cilíndrica Simples (Interligada)',
    bodyType: 'round',
    construction: 'single',
    recirculation: 'Recirculador interligado',
    description: 'Sem flange, castanha simples, recirculador interligado.',
    usageExample: 'Castanha redonda compacta com sistema de retorno contínuo de esferas interligado.',
    badge: 'Redonda Interligada'
  },
  // 13. RDI
  {
    id: 'RDI',
    name: 'Série RDI',
    category: 'Cilíndrica Dupla (Defletor Interno)',
    bodyType: 'round',
    construction: 'double',
    recirculation: 'Recirculador interno',
    description: 'Cilíndrica, castanha dupla, recirculador interno.',
    usageExample: 'Dupla pré-carregada sem flange para montagens mecânicas internas de ultra rigidez.',
    badge: 'Redonda Dupla'
  },
  // 14. SSV
  {
    id: 'SSV',
    name: 'Série SSV',
    category: 'Quadrada Simples (Interligada)',
    bodyType: 'square',
    construction: 'single',
    recirculation: 'Recirculador interligado',
    description: 'Castanha quadrada, simples, recirculador interligado.',
    usageExample: 'Corpo quadrado para aparafusamento direto em superfícies planas sem necessidade de mancal cilíndrico de suporte.',
    badge: 'Corpo Quadrado'
  },
  // 15. OFSW
  {
    id: 'OFSW',
    name: 'Série OFSW',
    category: 'Flangeada Offset (Tubo Embutido)',
    bodyType: 'flanged',
    construction: 'offset',
    recirculation: 'Tubo dentro do diâmetro da castanha',
    description: 'Deslocamento da pré-carga, flange, castanha simples, tubo dentro do diâmetro da castanha.',
    usageExample: 'Pré-carga obtida por deslocamento do passo no meio da castanha (Offset Lead Preload), eliminando anel espaçador.',
    badge: 'Pré-Carga Offset'
  },
  // 16. OFSI
  {
    id: 'OFSI',
    name: 'Série OFSI',
    category: 'Flangeada Offset (Defletor Interno)',
    bodyType: 'flanged',
    construction: 'offset',
    recirculation: 'Recirculador interno',
    description: 'Deslocamento da pré-carga, flange, castanha simples, recirculador interno.',
    usageExample: 'Pré-carga por deslocamento de passo com defletores internos DIN 69051; máxima compacidade axial e folga zero.',
    badge: 'Offset DIN'
  },
  // 17. DFSV
  {
    id: 'DFSV',
    name: 'Série DFSV',
    category: 'Flangeada Partida Dupla (Double Start)',
    bodyType: 'flanged',
    construction: 'double-start',
    recirculation: 'Tubo acima do diâmetro da castanha',
    description: 'Partida dupla, flange, castanha simples, tubo acima do diâmetro da castanha.',
    usageExample: 'Para aplicações que exigem partida dupla e alta capacidade de carga com avanço acelerado por rotação.',
    badge: 'Partida Dupla'
  },
  // 18. PFD
  {
    id: 'PFD',
    name: 'Série PFD',
    category: 'Passo Longo / Alta Velocidade',
    bodyType: 'flanged',
    construction: 'single',
    recirculation: 'Recirculação frontal de alta velocidade',
    description: 'Castanha de passo longo com recirculação frontal para velocidades superiores a 60 m/min.',
    usageExample: 'Eixos lineares de alta dinâmica em robótica e corte a laser.',
    badge: 'Alta Velocidade'
  }
];

// Dados completos e robustos de modelos para cada uma das séries adicionadas
export const BUILTIN_SERIES_CATALOGS: Record<string, BallScrewNut[]> = {
  ...COMPLETE_HIWIN_NUT_DATABASE,
  ' RSV': COMPLETE_HIWIN_NUT_DATABASE.FSW,
  // RSV: Sem flange, simples, tubo externo
  RSV: [
    { Modelo: '16-05B1', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', Rigidez_K: '18', Carga_Din_C: '780', Carga_Est_Co: '1420', D: '28', L: '42', F: '28', T: '0', BCD_E: '0', W: '27', H: '22', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSV' },
    { Modelo: '16-05B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '35', Carga_Din_C: '1410', Carga_Est_Co: '2840', D: '28', L: '55', F: '28', T: '0', BCD_E: '0', W: '27', H: '22', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSV' },
    { Modelo: '20-05B1', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x1', Rigidez_K: '22', Carga_Din_C: '870', Carga_Est_Co: '1810', D: '32', L: '45', F: '32', T: '0', BCD_E: '0', W: '27', H: '25', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSV' },
    { Modelo: '20-05B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '42', Carga_Din_C: '1580', Carga_Est_Co: '3620', D: '32', L: '58', F: '32', T: '0', BCD_E: '0', W: '27', H: '25', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSV' },
    { Modelo: '25-05B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', Rigidez_K: '52', Carga_Din_C: '1820', Carga_Est_Co: '4780', D: '38', L: '60', F: '38', T: '0', BCD_E: '0', W: '32', H: '28', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSV' },
    { Modelo: '25-10B2', Nominal: '25', Passo: '10', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '2.5x2', Rigidez_K: '50', Carga_Din_C: '2950', Carga_Est_Co: '6680', D: '42', L: '86', F: '42', T: '0', BCD_E: '0', W: '36', H: '31', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSV' },
    { Modelo: '32-05B2', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '2.5x2', Rigidez_K: '62', Carga_Din_C: '2050', Carga_Est_Co: '6180', D: '45', L: '62', F: '45', T: '0', BCD_E: '0', W: '38', H: '30', X: '0', Y: '0', Z: '0', S: '15', Series: 'RSV' },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '2.5x2', Rigidez_K: '65', Carga_Din_C: '5160', Carga_Est_Co: '12150', D: '52', L: '95', F: '52', T: '0', BCD_E: '0', W: '44', H: '37', X: '0', Y: '0', Z: '0', S: '15', Series: 'RSV' },
    { Modelo: '40-05B2', Nominal: '40', Passo: '5', Dia_Esfera: '3.175', PCD: '40.6', RD: '37.324', Circuitos: '2.5x2', Rigidez_K: '72', Carga_Din_C: '2250', Carga_Est_Co: '7750', D: '55', L: '64', F: '55', T: '0', BCD_E: '0', W: '46', H: '34', X: '0', Y: '0', Z: '0', S: '15', Series: 'RSV' },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '82', Carga_Din_C: '5960', Carga_Est_Co: '14850', D: '65', L: '100', F: '65', T: '0', BCD_E: '0', W: '52', H: '42', X: '0', Y: '0', Z: '0', S: '15', Series: 'RSV' },
    { Modelo: '50-10B2', Nominal: '50', Passo: '10', Dia_Esfera: '6.350', PCD: '51.4', RD: '44.910', Circuitos: '2.5x2', Rigidez_K: '98', Carga_Din_C: '6620', Carga_Est_Co: '19500', D: '72', L: '104', F: '72', T: '0', BCD_E: '0', W: '62', H: '48', X: '0', Y: '0', Z: '0', S: '15', Series: 'RSV' }
  ],

  // RSB: Sem flange, simples, recirculador interligado
  RSB: [
    { Modelo: '16-05B1', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', Rigidez_K: '18', Carga_Din_C: '770', Carga_Est_Co: '1410', D: '28', L: '42', F: '28', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSB' },
    { Modelo: '16-05B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '35', Carga_Din_C: '1400', Carga_Est_Co: '2820', D: '28', L: '52', F: '28', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSB' },
    { Modelo: '20-05B1', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x1', Rigidez_K: '22', Carga_Din_C: '860', Carga_Est_Co: '1800', D: '32', L: '44', F: '32', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSB' },
    { Modelo: '20-05B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '42', Carga_Din_C: '1560', Carga_Est_Co: '3600', D: '32', L: '54', F: '32', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSB' },
    { Modelo: '25-05B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', Rigidez_K: '52', Carga_Din_C: '1800', Carga_Est_Co: '4750', D: '38', L: '56', F: '38', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '12', Series: 'RSB' },
    { Modelo: '32-05B2', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '2.5x2', Rigidez_K: '62', Carga_Din_C: '2020', Carga_Est_Co: '6150', D: '45', L: '58', F: '45', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '15', Series: 'RSB' },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '2.5x2', Rigidez_K: '65', Carga_Din_C: '5120', Carga_Est_Co: '12050', D: '52', L: '90', F: '52', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '15', Series: 'RSB' },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '82', Carga_Din_C: '5920', Carga_Est_Co: '14800', D: '65', L: '93', F: '65', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '15', Series: 'RSB' }
  ],

  // FSB: Flange no final, simples, recirculador interligado
  FSB: [
    { Modelo: '16-05B1', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', Rigidez_K: '18', Carga_Din_C: '780', Carga_Est_Co: '1430', D: '30', L: '44', F: '50', T: '10', BCD_E: '40', W: '0', H: '0', X: '4.5', Y: '8', Z: '4.5', S: '12', Series: 'FSB' },
    { Modelo: '16-05B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '35', Carga_Din_C: '1410', Carga_Est_Co: '2840', D: '30', L: '56', F: '50', T: '10', BCD_E: '40', W: '0', H: '0', X: '4.5', Y: '8', Z: '4.5', S: '12', Series: 'FSB' },
    { Modelo: '20-05B1', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x1', Rigidez_K: '22', Carga_Din_C: '870', Carga_Est_Co: '1810', D: '34', L: '45', F: '57', T: '12', BCD_E: '45', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSB' },
    { Modelo: '20-05B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '42', Carga_Din_C: '1580', Carga_Est_Co: '3620', D: '34', L: '58', F: '57', T: '12', BCD_E: '45', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSB' },
    { Modelo: '25-05B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', Rigidez_K: '52', Carga_Din_C: '1820', Carga_Est_Co: '4780', D: '40', L: '60', F: '63', T: '12', BCD_E: '51', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSB' },
    { Modelo: '32-05B2', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '2.5x2', Rigidez_K: '62', Carga_Din_C: '2050', Carga_Est_Co: '6180', D: '46', L: '62', F: '72', T: '12', BCD_E: '58', W: '0', H: '0', X: '6.6', Y: '11', Z: '6.5', S: '15', Series: 'FSB' },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '2.5x2', Rigidez_K: '65', Carga_Din_C: '5160', Carga_Est_Co: '12150', D: '54', L: '95', F: '88', T: '16', BCD_E: '70', W: '0', H: '0', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FSB' },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '82', Carga_Din_C: '5960', Carga_Est_Co: '14850', D: '65', L: '100', F: '104', T: '18', BCD_E: '84', W: '0', H: '0', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSB' }
  ],

  // SSV: Castanha quadrada, simples, recirculador interligado
  SSV: [
    { Modelo: '16-05B1', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', Rigidez_K: '18', Carga_Din_C: '780', Carga_Est_Co: '1420', D: '34', L: '42', F: '42', T: '0', BCD_E: '0', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'SSV' },
    { Modelo: '16-05B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '35', Carga_Din_C: '1410', Carga_Est_Co: '2840', D: '34', L: '52', F: '42', T: '0', BCD_E: '0', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'SSV' },
    { Modelo: '20-05B1', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x1', Rigidez_K: '22', Carga_Din_C: '870', Carga_Est_Co: '1810', D: '40', L: '44', F: '48', T: '0', BCD_E: '0', W: '0', H: '0', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'SSV' },
    { Modelo: '20-05B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '42', Carga_Din_C: '1580', Carga_Est_Co: '3620', D: '40', L: '54', F: '48', T: '0', BCD_E: '0', W: '0', H: '0', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'SSV' },
    { Modelo: '25-05B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', Rigidez_K: '52', Carga_Din_C: '1820', Carga_Est_Co: '4780', D: '48', L: '56', F: '56', T: '0', BCD_E: '0', W: '0', H: '0', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'SSV' },
    { Modelo: '32-05B2', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '2.5x2', Rigidez_K: '62', Carga_Din_C: '2050', Carga_Est_Co: '6180', D: '58', L: '58', F: '66', T: '0', BCD_E: '0', W: '0', H: '0', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'SSV' },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '82', Carga_Din_C: '5960', Carga_Est_Co: '14850', D: '75', L: '95', F: '85', T: '0', BCD_E: '0', W: '0', H: '0', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'SSV' }
  ],

  // FDW: Flange, castanha dupla, tubo dentro do diâmetro
  FDW: [
    { Modelo: '16-05B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '58', Carga_Din_C: '1380', Carga_Est_Co: '2780', D: '30', L: '88', F: '50', T: '10', BCD_E: '40', W: '23', H: '19', X: '4.5', Y: '8', Z: '4.5', S: '12', Series: 'FDW' },
    { Modelo: '20-05B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '72', Carga_Din_C: '1550', Carga_Est_Co: '3550', D: '34', L: '92', F: '57', T: '12', BCD_E: '45', W: '25', H: '21', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FDW' },
    { Modelo: '25-05B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', Rigidez_K: '88', Carga_Din_C: '1780', Carga_Est_Co: '4680', D: '40', L: '96', F: '63', T: '12', BCD_E: '51', W: '28', H: '24', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FDW' },
    { Modelo: '25-10B2', Nominal: '25', Passo: '10', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '2.5x2', Rigidez_K: '85', Carga_Din_C: '2890', Carga_Est_Co: '6550', D: '44', L: '132', F: '67', T: '12', BCD_E: '55', W: '32', H: '28', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FDW' },
    { Modelo: '32-05B2', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '2.5x2', Rigidez_K: '108', Carga_Din_C: '2010', Carga_Est_Co: '6050', D: '46', L: '102', F: '72', T: '12', BCD_E: '58', W: '34', H: '27', X: '6.6', Y: '11', Z: '6.5', S: '15', Series: 'FDW' },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '2.5x2', Rigidez_K: '115', Carga_Din_C: '5060', Carga_Est_Co: '11900', D: '54', L: '152', F: '88', T: '16', BCD_E: '70', W: '40', H: '33', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FDW' },
    { Modelo: '40-05B2', Nominal: '40', Passo: '5', Dia_Esfera: '3.175', PCD: '40.6', RD: '37.324', Circuitos: '2.5x2', Rigidez_K: '128', Carga_Din_C: '2210', Carga_Est_Co: '7600', D: '56', L: '106', F: '90', T: '16', BCD_E: '72', W: '44', H: '33', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FDW' },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '142', Carga_Din_C: '5840', Carga_Est_Co: '14550', D: '65', L: '164', F: '104', T: '18', BCD_E: '84', W: '48', H: '38', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FDW' },
    { Modelo: '50-10B2', Nominal: '50', Passo: '10', Dia_Esfera: '6.350', PCD: '51.4', RD: '44.910', Circuitos: '2.5x2', Rigidez_K: '175', Carga_Din_C: '6490', Carga_Est_Co: '19100', D: '75', L: '172', F: '115', T: '18', BCD_E: '95', W: '56', H: '44', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FDW' }
  ],

  // RDI: Cilíndrica, castanha dupla, defletor interno
  RDI: [
    { Modelo: '16-05B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '58', Carga_Din_C: '1380', Carga_Est_Co: '2780', D: '28', L: '84', F: '28', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '12', Series: 'RDI' },
    { Modelo: '20-05B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '72', Carga_Din_C: '1550', Carga_Est_Co: '3550', D: '32', L: '88', F: '32', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '12', Series: 'RDI' },
    { Modelo: '25-05B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', Rigidez_K: '88', Carga_Din_C: '1780', Carga_Est_Co: '4680', D: '38', L: '92', F: '38', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '12', Series: 'RDI' },
    { Modelo: '25-10B2', Nominal: '25', Passo: '10', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '2.5x2', Rigidez_K: '85', Carga_Din_C: '2890', Carga_Est_Co: '6550', D: '42', L: '128', F: '42', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '12', Series: 'RDI' },
    { Modelo: '32-05B2', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '2.5x2', Rigidez_K: '108', Carga_Din_C: '2010', Carga_Est_Co: '6050', D: '45', L: '98', F: '45', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '15', Series: 'RDI' },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '2.5x2', Rigidez_K: '115', Carga_Din_C: '5060', Carga_Est_Co: '11900', D: '52', L: '148', F: '52', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '15', Series: 'RDI' },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '142', Carga_Din_C: '5840', Carga_Est_Co: '14550', D: '65', L: '158', F: '65', T: '0', BCD_E: '0', W: '0', H: '0', X: '0', Y: '0', Z: '0', S: '15', Series: 'RDI' }
  ],

  // OFSW: Deslocamento de pré-carga, flange, castanha simples, tubo dentro do diâmetro
  OFSW: [
    { Modelo: '16-05B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '55', Carga_Din_C: '1380', Carga_Est_Co: '2780', D: '30', L: '68', F: '50', T: '10', BCD_E: '40', W: '23', H: '19', X: '4.5', Y: '8', Z: '4.5', S: '12', Series: 'OFSW' },
    { Modelo: '20-05B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '68', Carga_Din_C: '1550', Carga_Est_Co: '3550', D: '34', L: '70', F: '57', T: '12', BCD_E: '45', W: '25', H: '21', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'OFSW' },
    { Modelo: '25-05B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', Rigidez_K: '82', Carga_Din_C: '1780', Carga_Est_Co: '4680', D: '40', L: '72', F: '63', T: '12', BCD_E: '51', W: '28', H: '24', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'OFSW' },
    { Modelo: '32-05B2', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '2.5x2', Rigidez_K: '102', Carga_Din_C: '2010', Carga_Est_Co: '6050', D: '46', L: '76', F: '72', T: '12', BCD_E: '58', W: '34', H: '27', X: '6.6', Y: '11', Z: '6.5', S: '15', Series: 'OFSW' },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '2.5x2', Rigidez_K: '110', Carga_Din_C: '5060', Carga_Est_Co: '11900', D: '54', L: '115', F: '88', T: '16', BCD_E: '70', W: '40', H: '33', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'OFSW' },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '135', Carga_Din_C: '5840', Carga_Est_Co: '14550', D: '65', L: '125', F: '104', T: '18', BCD_E: '84', W: '48', H: '38', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'OFSW' }
  ],

  // OFSI: Deslocamento de pré-carga, flange, castanha simples, defletor interno DIN 69051
  OFSI: [
    { Modelo: '16-05B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '55', Carga_Din_C: '1380', Carga_Est_Co: '2780', D: '28', L: '58', F: '48', T: '10', BCD_E: '38', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'OFSI' },
    { Modelo: '20-05B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '68', Carga_Din_C: '1550', Carga_Est_Co: '3550', D: '36', L: '62', F: '58', T: '12', BCD_E: '47', W: '0', H: '0', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'OFSI' },
    { Modelo: '25-05B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', Rigidez_K: '82', Carga_Din_C: '1780', Carga_Est_Co: '4680', D: '40', L: '64', F: '62', T: '12', BCD_E: '51', W: '0', H: '0', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'OFSI' },
    { Modelo: '32-05B2', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '2.5x2', Rigidez_K: '102', Carga_Din_C: '2010', Carga_Est_Co: '6050', D: '50', L: '68', F: '80', T: '12', BCD_E: '65', W: '0', H: '0', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'OFSI' },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '2.5x2', Rigidez_K: '110', Carga_Din_C: '5060', Carga_Est_Co: '11900', D: '53', L: '110', F: '80', T: '12', BCD_E: '65', W: '0', H: '0', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'OFSI' },
    { Modelo: '40-05B2', Nominal: '40', Passo: '5', Dia_Esfera: '3.175', PCD: '40.6', RD: '37.324', Circuitos: '2.5x2', Rigidez_K: '120', Carga_Din_C: '2210', Carga_Est_Co: '7600', D: '63', L: '72', F: '93', T: '14', BCD_E: '78', W: '0', H: '0', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'OFSI' },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '135', Carga_Din_C: '5840', Carga_Est_Co: '14550', D: '63', L: '120', F: '93', T: '14', BCD_E: '78', W: '0', H: '0', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'OFSI' }
  ],

  // FSH: Passo grande, flange, simples, tampão (High Lead)
  FSH: [
    { Modelo: '20-20B1', Nominal: '20', Passo: '20', Dia_Esfera: '3.969', PCD: '20.8', RD: '16.744', Circuitos: '1.5x1', Rigidez_K: '24', Carga_Din_C: '1120', Carga_Est_Co: '2150', D: '36', L: '52', F: '62', T: '12', BCD_E: '49', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSH' },
    { Modelo: '25-25B1', Nominal: '25', Passo: '25', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '1.5x1', Rigidez_K: '32', Carga_Din_C: '1750', Carga_Est_Co: '3650', D: '44', L: '62', F: '74', T: '12', BCD_E: '58', W: '0', H: '0', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'FSH' },
    { Modelo: '32-32B1', Nominal: '32', Passo: '32', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '1.5x1', Rigidez_K: '45', Carga_Din_C: '2980', Carga_Est_Co: '6500', D: '56', L: '78', F: '92', T: '16', BCD_E: '74', W: '0', H: '0', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FSH' },
    { Modelo: '40-40B1', Nominal: '40', Passo: '40', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '1.5x1', Rigidez_K: '58', Carga_Din_C: '3520', Carga_Est_Co: '8900', D: '68', L: '95', F: '112', T: '18', BCD_E: '90', W: '0', H: '0', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSH' },
    { Modelo: '50-50B1', Nominal: '50', Passo: '50', Dia_Esfera: '7.938', PCD: '51.8', RD: '43.680', Circuitos: '1.5x1', Rigidez_K: '75', Carga_Din_C: '5450', Carga_Est_Co: '14200', D: '85', L: '118', F: '135', T: '22', BCD_E: '110', W: '0', H: '0', X: '14', Y: '20', Z: '13', S: '20', Series: 'FSH' }
  ],

  // DFSV: Partida dupla (Double Start), flange, tubo saliente
  DFSV: [
    { Modelo: '16-10B2', Nominal: '16', Passo: '10', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '38', Carga_Din_C: '1450', Carga_Est_Co: '2900', D: '31', L: '62', F: '54', T: '12', BCD_E: '41', W: '27', H: '22', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'DFSV' },
    { Modelo: '20-10B2', Nominal: '20', Passo: '10', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '46', Carga_Din_C: '1680', Carga_Est_Co: '3850', D: '35', L: '64', F: '58', T: '12', BCD_E: '46', W: '27', H: '25', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'DFSV' },
    { Modelo: '25-10B2', Nominal: '25', Passo: '10', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '2.5x2', Rigidez_K: '55', Carga_Din_C: '3020', Carga_Est_Co: '6850', D: '42', L: '88', F: '68', T: '12', BCD_E: '55', W: '32', H: '28', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'DFSV' },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '2.5x2', Rigidez_K: '68', Carga_Din_C: '5280', Carga_Est_Co: '12500', D: '57', L: '102', F: '91', T: '16', BCD_E: '73', W: '44', H: '37', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'DFSV' },
    { Modelo: '40-20B2', Nominal: '40', Passo: '20', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '88', Carga_Din_C: '6250', Carga_Est_Co: '15800', D: '65', L: '124', F: '106', T: '18', BCD_E: '85', W: '52', H: '42', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'DFSV' }
  ],

  // FSC: Castanha simples com flange, série Super S (Silenciosa)
  FSC: [
    { Modelo: '16-05B1', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x1', Rigidez_K: '18', Carga_Din_C: '790', Carga_Est_Co: '1450', D: '30', L: '46', F: '52', T: '10', BCD_E: '40', W: '0', H: '0', X: '4.5', Y: '8', Z: '4.5', S: '12', Series: 'FSC' },
    { Modelo: '16-05B2', Nominal: '16', Passo: '5', Dia_Esfera: '3.175', PCD: '16.6', RD: '13.324', Circuitos: '2.5x2', Rigidez_K: '36', Carga_Din_C: '1420', Carga_Est_Co: '2860', D: '30', L: '58', F: '52', T: '10', BCD_E: '40', W: '0', H: '0', X: '4.5', Y: '8', Z: '4.5', S: '12', Series: 'FSC' },
    { Modelo: '20-05B1', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x1', Rigidez_K: '23', Carga_Din_C: '880', Carga_Est_Co: '1840', D: '34', L: '47', F: '58', T: '12', BCD_E: '46', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSC' },
    { Modelo: '20-05B2', Nominal: '20', Passo: '5', Dia_Esfera: '3.175', PCD: '20.6', RD: '17.324', Circuitos: '2.5x2', Rigidez_K: '44', Carga_Din_C: '1600', Carga_Est_Co: '3660', D: '34', L: '60', F: '58', T: '12', BCD_E: '46', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSC' },
    { Modelo: '25-05B2', Nominal: '25', Passo: '5', Dia_Esfera: '3.175', PCD: '25.6', RD: '22.324', Circuitos: '2.5x2', Rigidez_K: '54', Carga_Din_C: '1850', Carga_Est_Co: '4850', D: '40', L: '62', F: '64', T: '12', BCD_E: '52', W: '0', H: '0', X: '5.5', Y: '9.5', Z: '5.5', S: '12', Series: 'FSC' },
    { Modelo: '25-10B2', Nominal: '25', Passo: '10', Dia_Esfera: '4.763', PCD: '26.0', RD: '21.132', Circuitos: '2.5x2', Rigidez_K: '52', Carga_Din_C: '2980', Carga_Est_Co: '6750', D: '44', L: '88', F: '70', T: '12', BCD_E: '57', W: '0', H: '0', X: '6.6', Y: '11', Z: '6.5', S: '12', Series: 'FSC' },
    { Modelo: '32-05B2', Nominal: '32', Passo: '5', Dia_Esfera: '3.175', PCD: '32.6', RD: '29.324', Circuitos: '2.5x2', Rigidez_K: '64', Carga_Din_C: '2080', Carga_Est_Co: '6250', D: '46', L: '64', F: '74', T: '12', BCD_E: '60', W: '0', H: '0', X: '6.6', Y: '11', Z: '6.5', S: '15', Series: 'FSC' },
    { Modelo: '32-10B2', Nominal: '32', Passo: '10', Dia_Esfera: '6.350', PCD: '33.4', RD: '26.910', Circuitos: '2.5x2', Rigidez_K: '68', Carga_Din_C: '5220', Carga_Est_Co: '12300', D: '54', L: '98', F: '90', T: '16', BCD_E: '72', W: '0', H: '0', X: '9', Y: '14', Z: '8.5', S: '15', Series: 'FSC' },
    { Modelo: '40-10B2', Nominal: '40', Passo: '10', Dia_Esfera: '6.350', PCD: '41.4', RD: '34.910', Circuitos: '2.5x2', Rigidez_K: '85', Carga_Din_C: '6020', Carga_Est_Co: '15050', D: '65', L: '105', F: '106', T: '18', BCD_E: '85', W: '0', H: '0', X: '11', Y: '17.5', Z: '11', S: '15', Series: 'FSC' }
  ]
};
